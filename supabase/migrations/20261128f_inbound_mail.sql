-- Inbound e-mail for the staff dashboard: the inbound-sync edge function reads the family Zoho mailbox over IMAP
-- (read-only, nothing is marked read or deleted there) and stores plain-text copies here; admins and moderators read and
-- answer them in the dashboard. Attachments are NOT stored (only their names/sizes are listed); HTML is reduced to text.
create table if not exists public.mail_inbound (
  id uuid primary key default gen_random_uuid(),
  message_id text not null unique,
  from_name text,
  from_email text not null,
  to_text text,
  subject text,
  body text not null default '',
  in_reply_to text,
  attach jsonb not null default '[]'::jsonb,
  received_at timestamptz not null,
  status text not null default 'new' check (status in ('new', 'read', 'done')),
  created_at timestamptz not null default now()
);
create index if not exists mail_inbound_received on public.mail_inbound(received_at desc);
create index if not exists mail_inbound_from on public.mail_inbound(from_email);

create table if not exists public.mail_inbound_state (
  id int primary key default 1 check (id = 1),
  uidvalidity bigint,
  last_uid bigint not null default 0,
  synced_at timestamptz,
  last_error text
);
insert into public.mail_inbound_state(id) values (1) on conflict do nothing;
alter table public.mail_inbound enable row level security;
alter table public.mail_inbound_state enable row level security;
revoke all on public.mail_inbound, public.mail_inbound_state from public, anon, authenticated;

-- a reply belongs either to a form message or to an inbound e-mail
alter table public.site_message_replies alter column message_id drop not null;
alter table public.site_message_replies add column if not exists inbound_id uuid references public.mail_inbound(id) on delete cascade;
alter table public.site_message_replies drop constraint if exists site_message_replies_one_parent;
alter table public.site_message_replies add constraint site_message_replies_one_parent check (num_nonnulls(message_id, inbound_id) = 1);
create index if not exists site_message_replies_inbound on public.site_message_replies(inbound_id, created_at);

create or replace function public.inbound_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.mail_staff(auth.uid()) then raise exception 'अनुमति छैन'; end if;
  return jsonb_build_object(
    'synced_at', (select synced_at from mail_inbound_state), 'error', (select last_error from mail_inbound_state),
    'rows', coalesce((select jsonb_agg(jsonb_build_object('id', m.id, 'from_name', m.from_name, 'from_email', m.from_email,
        'subject', m.subject, 'body', m.body, 'attach', m.attach, 'at', m.received_at, 'status', m.status,
        'replies', coalesce((select jsonb_agg(jsonb_build_object('id', r.id, 'body', r.body, 'status', r.status, 'at', r.created_at,
                    'by', coalesce(nullif(p.full_name, ''), split_part(p.email, '@', 1))) order by r.created_at)
                  from site_message_replies r left join profiles p on p.id = r.sender_id where r.inbound_id = m.id), '[]'::jsonb))
        order by m.received_at desc) from (select * from mail_inbound order by received_at desc limit 200) m), '[]'::jsonb));
end $$;

create or replace function public.inbound_set_status(p_id uuid, p_status text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.mail_staff(auth.uid()) then raise exception 'अनुमति छैन'; end if;
  if p_status not in ('new', 'read', 'done') then raise exception 'अमान्य स्थिति'; end if;
  update mail_inbound set status = p_status where id = p_id;
end $$;
revoke all on function public.inbound_list(), public.inbound_set_status(uuid, text) from public, anon;
grant execute on function public.inbound_list(), public.inbound_set_status(uuid, text) to authenticated;
