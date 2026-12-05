-- Member activity: when a signed-in member opened the app / a person's profile. Admin-only reading, kept 90 days.
-- No table policies on purpose: members can neither read nor write it directly, only through the two functions below.
create table if not exists public.member_activity (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('visit', 'profile')),
  person_id uuid references public.people(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists member_activity_user_idx on public.member_activity (user_id, created_at desc);
create index if not exists member_activity_time_idx on public.member_activity (created_at desc);
alter table public.member_activity enable row level security;
revoke all on public.member_activity from anon, authenticated;

-- a member's own client reports "app opened" / "profile opened"; the same thing within 30 minutes is not stored twice
create or replace function public.log_activity(p_kind text, p_person uuid default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or p_kind not in ('visit', 'profile') then return; end if;
  if exists (select 1 from profiles where id = auth.uid() and suspended_at is not null) then return; end if;
  if exists (select 1 from member_activity where user_id = auth.uid() and kind = p_kind
             and person_id is not distinct from p_person and created_at > now() - interval '30 minutes') then return; end if;
  insert into member_activity(user_id, kind, person_id) values (auth.uid(), p_kind, p_person);
  if random() < 0.02 then delete from member_activity where created_at < now() - interval '90 days'; end if;
end $$;
revoke all on function public.log_activity(text, uuid) from public, anon;
grant execute on function public.log_activity(text, uuid) to authenticated;

-- admin only: per-member summary + the latest events
create or replace function public.admin_activity(p_days integer default 30) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare d integer := least(greatest(coalesce(p_days, 30), 1), 90);
begin
  if not is_admin() then raise exception 'अनुमति छैन'; end if;
  return jsonb_build_object(
    'users', coalesce((select jsonb_agg(x order by x->>'last_seen' desc nulls last) from (
      select jsonb_build_object(
        'user_id', u.id, 'name', coalesce(u.full_name, u.email), 'email', u.email, 'role', u.role,
        'last_login', a.last_sign_in_at,
        'last_seen', (select max(created_at) from member_activity m where m.user_id = u.id),
        'visits', (select count(*) from member_activity m where m.user_id = u.id and m.kind = 'visit' and m.created_at > now() - make_interval(days => d)),
        'profiles', (select count(distinct person_id) from member_activity m where m.user_id = u.id and m.kind = 'profile' and m.created_at > now() - make_interval(days => d))
      ) as x from profiles u left join auth.users a on a.id = u.id) s), '[]'::jsonb),
    'recent', coalesce((select jsonb_agg(jsonb_build_object(
        'at', m.created_at, 'kind', m.kind, 'user_id', m.user_id, 'user_name', coalesce(u.full_name, u.email),
        'person_id', m.person_id, 'person_name', p.name) order by m.created_at desc)
      from (select * from member_activity order by created_at desc limit 300) m
      join profiles u on u.id = m.user_id left join people p on p.id = m.person_id), '[]'::jsonb));
end $$;
revoke all on function public.admin_activity(integer) from public, anon;
grant execute on function public.admin_activity(integer) to authenticated;
