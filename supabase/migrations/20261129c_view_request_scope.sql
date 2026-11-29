-- A member's "view request" can now be approved as a branch grant (access_scopes) instead of one person.
alter table public.view_requests add column if not exists scope_id uuid references public.access_scopes(id) on delete set null;

create or replace function public.admin_view_requests() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not is_admin() then raise exception 'अनुमति छैन'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
    'id', v.id, 'status', v.status, 'reason', v.reason, 'created_at', v.created_at,
    'user_id', v.user_id, 'user_name', coalesce(u.full_name, u.email),
    'person_id', v.person_id, 'person_name', p.name, 'by_scope', v.scope_id is not null) order by v.created_at desc)
    from view_requests v join profiles u on u.id = v.user_id join people p on p.id = v.person_id), '[]'::jsonb);
end $$;

-- approve a view request as a branch grant (instead of one person): 'couple' or 'down', optional expiry in days
create or replace function public.review_view_request_scope(p_id uuid, p_mode text, p_days integer default null) returns void
language plpgsql security definer set search_path = public as $$
declare v view_requests; sid uuid;
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'अनुमति छैन'; end if;
  if p_mode not in ('down', 'couple') then raise exception 'अमान्य प्रकार'; end if;
  if p_days is not null and (p_days < 1 or p_days > 3650) then raise exception 'अमान्य म्याद'; end if;
  select * into v from view_requests where id = p_id and status = 'pending' for update;
  if not found then raise exception 'अनुरोध फेला परेन वा पहिले नै समीक्षा भइसक्यो'; end if;
  insert into access_scopes(user_id, root_person_id, mode, expires_at, note, created_by)
    values (v.user_id, v.person_id, p_mode, case when p_days is null then null else now() + make_interval(days => p_days) end, left(v.reason, 300), auth.uid())
  on conflict (user_id, root_person_id, mode) do update set expires_at = excluded.expires_at, created_by = auth.uid()
  returning id into sid;
  insert into access_scope_log(kind, user_id, root_person_id, mode, actor_id) values ('grant', v.user_id, v.person_id, p_mode, auth.uid());
  update view_requests set status = 'approved', reviewed_by = auth.uid(), reviewed_at = now(), scope_id = sid where id = p_id;
end $$;
revoke all on function public.review_view_request_scope(uuid, text, integer) from public, anon;
grant execute on function public.review_view_request_scope(uuid, text, integer) to authenticated;
