-- Main downloads (whole-tree JPG / SVG / PDF / Excel) need an admin's approval for everybody but admins.
-- Profile print sheets are not covered. The grant lasts a number of days chosen by the admin.
create table if not exists public.download_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  reason text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  expires_at timestamptz);
create unique index if not exists download_requests_one_pending on public.download_requests(user_id) where status = 'pending';
alter table public.download_requests enable row level security;
revoke all on public.download_requests from anon, authenticated;

create or replace function public.my_download_access() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare r download_requests;
begin
  if auth.uid() is null then return jsonb_build_object('allowed', false, 'status', null); end if;
  if public.is_admin() then return jsonb_build_object('allowed', true, 'status', 'admin'); end if;
  select * into r from download_requests where user_id = auth.uid() and status = 'approved' and expires_at > now() order by expires_at desc limit 1;
  if found then return jsonb_build_object('allowed', true, 'status', 'approved', 'expires_at', r.expires_at); end if;
  select * into r from download_requests where user_id = auth.uid() order by created_at desc limit 1;
  if not found then return jsonb_build_object('allowed', false, 'status', null); end if;
  return jsonb_build_object('allowed', false, 'status', case when r.status = 'approved' then 'expired' else r.status end);
end $$;

create or replace function public.request_download(p_reason text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'लगइन आवश्यक छ'; end if;
  if exists (select 1 from download_requests where user_id = auth.uid() and status = 'pending') then raise exception 'अनुरोध पहिले नै पर्खाइमा छ'; end if;
  insert into download_requests(user_id, reason) values (auth.uid(), nullif(btrim(coalesce(p_reason, '')), ''));
end $$;

create or replace function public.admin_download_requests() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', d.id, 'status', d.status, 'reason', d.reason, 'created_at', d.created_at,
      'expires_at', d.expires_at, 'user_id', d.user_id, 'user_name', coalesce(u.full_name, u.email)) order by (d.status = 'pending') desc, d.created_at desc)
    from (select * from download_requests order by created_at desc limit 200) d join profiles u on u.id = d.user_id), '[]'::jsonb);
end $$;

create or replace function public.review_download_request(p_id uuid, p_approve boolean, p_days integer default 7) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  update download_requests set status = case when p_approve then 'approved' else 'rejected' end, reviewed_by = auth.uid(), reviewed_at = now(),
    expires_at = case when p_approve then now() + make_interval(days => greatest(1, least(coalesce(p_days, 7), 365))) end
  where id = p_id and status = 'pending';
  if not found then raise exception 'अनुरोध फेला परेन वा पहिले नै समीक्षा भइसक्यो'; end if;
end $$;

-- take an approval back before it runs out
create or replace function public.admin_revoke_download(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  update download_requests set expires_at = now() where id = p_id and status = 'approved';
end $$;

revoke all on function public.my_download_access(), public.request_download(text), public.admin_download_requests(),
  public.review_download_request(uuid, boolean, integer), public.admin_revoke_download(uuid) from public, anon;
grant execute on function public.my_download_access(), public.request_download(text), public.admin_download_requests(),
  public.review_download_request(uuid, boolean, integer), public.admin_revoke_download(uuid) to authenticated;
