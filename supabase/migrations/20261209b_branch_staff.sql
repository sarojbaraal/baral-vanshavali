-- Branch (रुख) staff: a branch admin / branch moderator is a person who helps manage ONE tree = the root person's descendants + spouses.
-- admin: edits directly in the branch, approves requests (except deletes), asks the super admin to add/remove staff.
-- moderator: approves requests and edits in the branch, cannot delete. Super admin alone grants / removes (after a request).
alter table public.tree_admins add column if not exists kind text not null default 'admin';
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'tree_admins_kind_check') then
    alter table public.tree_admins add constraint tree_admins_kind_check check (kind in ('admin', 'moderator'));
  end if;
end $$;

create or replace function public.tree_branch_ids(p_tree uuid) returns uuid[]
language sql stable security definer set search_path = public as $$
  with recursive d as (
    select root_person_id id from trees where id = p_tree and root_person_id is not null
    union
    select c.id from people c join d on c.father_id = d.id or c.mother_id = d.id)
  select coalesce(array_agg(distinct x), '{}') from (
    select id x from d
    union select s from d join people p on p.id = d.id, lateral unnest(array[p.spouse_id] || coalesce(p.more_spouse_ids, '{}')) s where s is not null) q $$;

create or replace function public.branch_role(p_person uuid) returns text
language sql stable security definer set search_path = public as $$
  select case when bool_or(a.kind = 'admin') then 'admin' when bool_or(a.kind = 'moderator') then 'moderator' end
  from tree_admins a where a.user_id = auth.uid() and p_person = any(public.tree_branch_ids(a.tree_id)) $$;

create or replace function public.is_tree_admin(p_tree uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select p_tree is not null and exists (select 1 from tree_admins where user_id = auth.uid() and tree_id = p_tree and kind = 'admin') $$;

-- patch the four functions that used the old tree_id based check
do $mig$
declare d text; n text;
begin
  d := pg_get_functiondef('public.review_request(uuid,boolean,text)'::regprocedure);
  n := replace(d, 'coalesce(is_tree_admin(r.tree_id), false)', 'coalesce(branch_role(r.person_id) is not null, false)');
  assert n <> d, 'review_request anchor 1';
  d := n;
  n := replace(d, E'  if approve then\n    ids := array[', E'  if approve and r.action = ''delete'' and not coalesce(is_admin(), false) and not coalesce(is_staff(), false)\n     and coalesce(current_setting(''app.auto_approve'', true), '''') <> ''on'' then\n    raise exception ''हटाउने अनुरोध सुपर एडमिनले मात्र स्वीकार गर्छ'';\n  end if;\n  if approve then\n    ids := array[');
  assert n <> d, 'review_request anchor 2';
  execute n;

  d := pg_get_functiondef('public.submit_request(jsonb)'::regprocedure);
  n := replace(d, 'if tid is not null and not is_admin() and is_tree_admin(tid) then', 'if not is_admin() and branch_role(anchor) is not null then');
  assert n <> d, 'submit_request anchor';
  execute n;

  d := pg_get_functiondef('public.submit_wildcard(uuid,text,text,boolean)'::regprocedure);
  n := replace(d, 'and not public.is_tree_admin(pe.tree_id) then', 'and public.branch_role(p_person) is null then');
  assert n <> d, 'wildcard anchor 1';
  d := n;
  n := replace(d, 'or public.is_tree_admin(pe.tree_id) then', 'or public.branch_role(p_person) is not null then');
  assert n <> d, 'wildcard anchor 2';
  execute n;
end $mig$;

create or replace function public.can_see_profile(p_uid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.is_admin()
    or (public.is_staff() and exists (select 1 from unnest(public.tree_ids(p_uid)) t where t = any(public.tree_ids(auth.uid()))))
    or exists (select 1 from tree_admins a join profiles pp on pp.id = p_uid
               where a.user_id = auth.uid() and pp.position_person_id = any(public.tree_branch_ids(a.tree_id))) $$;

create table if not exists public.tree_staff_requests (
  id uuid primary key default gen_random_uuid(),
  tree_id uuid not null references public.trees(id) on delete cascade,
  target_user uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('admin', 'moderator')),
  action text not null default 'add' check (action in ('add', 'remove')),
  note text,
  requested_by uuid references auth.users(id) on delete set null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  decided_by uuid, decided_at timestamptz);
alter table public.tree_staff_requests enable row level security;
revoke all on public.tree_staff_requests from anon, authenticated;

-- super admin
create or replace function public.admin_tree_staff_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('tree_id', a.tree_id, 'tree_name', t.name, 'user_id', a.user_id,
      'name', coalesce(pr.full_name, pr.email), 'email', pr.email, 'kind', a.kind) order by t.created_at, a.kind, pr.full_name)
    from tree_admins a join trees t on t.id = a.tree_id left join profiles pr on pr.id = a.user_id), '[]'::jsonb);
end $$;

create or replace function public.admin_tree_staff_set(p_tree uuid, p_user uuid, p_kind text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  if p_kind not in ('admin', 'moderator') then raise exception 'भूमिका मिलेन'; end if;
  if not exists (select 1 from trees where id = p_tree) then raise exception 'रुख भेटिएन'; end if;
  if not exists (select 1 from profiles where id = p_user and suspended_at is null) then raise exception 'सदस्य भेटिएन वा निलम्बित छ'; end if;
  delete from tree_admins where tree_id = p_tree and user_id = p_user;
  insert into tree_admins(user_id, tree_id, kind, created_by) values (p_user, p_tree, p_kind, auth.uid());
end $$;

create or replace function public.admin_tree_staff_remove(p_tree uuid, p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  delete from tree_admins where tree_id = p_tree and user_id = p_user;
end $$;

create or replace function public.admin_tree_staff_requests() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'tree_name', t.name, 'tree_id', q.tree_id, 'target_user', q.target_user,
      'target_name', coalesce(tp.full_name, tp.email), 'kind', q.kind, 'action', q.action, 'note', q.note,
      'by_name', coalesce(rp.full_name, rp.email), 'created_at', q.created_at) order by q.created_at)
    from tree_staff_requests q join trees t on t.id = q.tree_id join profiles tp on tp.id = q.target_user
    left join profiles rp on rp.id = q.requested_by where q.status = 'pending'), '[]'::jsonb);
end $$;

create or replace function public.admin_tree_staff_decide(p_id uuid, p_approve boolean) returns void
language plpgsql security definer set search_path = public as $$
declare q tree_staff_requests;
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  select * into q from tree_staff_requests where id = p_id and status = 'pending';
  if not found then raise exception 'अनुरोध भेटिएन वा पहिले नै निर्णय भइसक्यो'; end if;
  if p_approve then
    if q.action = 'add' then perform public.admin_tree_staff_set(q.tree_id, q.target_user, q.kind);
    else delete from tree_admins where tree_id = q.tree_id and user_id = q.target_user; end if;
  end if;
  update tree_staff_requests set status = case when p_approve then 'approved' else 'rejected' end, decided_by = auth.uid(), decided_at = now() where id = p_id;
end $$;

-- branch admin
create or replace function public.tree_staff_request(p_tree uuid, p_user uuid, p_kind text, p_action text default 'add', p_note text default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare v uuid; pp uuid;
begin
  if not public.is_tree_admin(p_tree) then raise exception 'अनुमति छैन: यो रुखको एडमिन तपाईं होइन'; end if;
  if p_kind not in ('admin', 'moderator') or p_action not in ('add', 'remove') then raise exception 'अनुरोध मिलेन'; end if;
  select position_person_id into pp from profiles where id = p_user and suspended_at is null;
  if not found then raise exception 'सदस्य भेटिएन'; end if;
  if p_action = 'add' and not (pp = any(public.tree_branch_ids(p_tree))) then raise exception 'यो सदस्य तपाईंको शाखाको होइन'; end if;
  if p_action = 'remove' and not exists (select 1 from tree_admins where tree_id = p_tree and user_id = p_user) then raise exception 'यो सदस्य यस रुखको सहयोगी होइन'; end if;
  if exists (select 1 from tree_staff_requests where tree_id = p_tree and target_user = p_user and kind = p_kind and action = p_action and status = 'pending') then
    raise exception 'यो अनुरोध पहिले नै पर्खाइमा छ'; end if;
  insert into tree_staff_requests(tree_id, target_user, kind, action, note, requested_by)
    values (p_tree, p_user, p_kind, p_action, nullif(btrim(coalesce(p_note, '')), ''), auth.uid()) returning id into v;
  return v;
end $$;

create or replace function public.my_branch_staff() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'tree_id', t.id, 'tree_name', t.name,
    'staff', coalesce((select jsonb_agg(jsonb_build_object('user_id', a2.user_id, 'name', coalesce(p2.full_name, p2.email), 'kind', a2.kind) order by a2.kind, p2.full_name)
                       from tree_admins a2 left join profiles p2 on p2.id = a2.user_id where a2.tree_id = t.id), '[]'::jsonb),
    'requests', coalesce((select jsonb_agg(jsonb_build_object('id', r.id, 'name', coalesce(p3.full_name, p3.email), 'kind', r.kind, 'action', r.action, 'status', r.status, 'note', r.note, 'created_at', r.created_at) order by r.created_at desc)
                          from (select * from tree_staff_requests where tree_id = t.id order by created_at desc limit 20) r left join profiles p3 on p3.id = r.target_user), '[]'::jsonb),
    'candidates', coalesce((select jsonb_agg(jsonb_build_object('user_id', p4.id, 'name', coalesce(p4.full_name, p4.email)) order by p4.full_name)
                            from profiles p4 where p4.suspended_at is null and p4.id <> auth.uid() and p4.position_person_id = any(public.tree_branch_ids(t.id))), '[]'::jsonb)
  )), '[]'::jsonb)
  from trees t join tree_admins a on a.tree_id = t.id and a.user_id = auth.uid() and a.kind = 'admin' $$;

revoke all on function public.tree_branch_ids(uuid), public.branch_role(uuid), public.admin_tree_staff_list(), public.admin_tree_staff_set(uuid, uuid, text),
  public.admin_tree_staff_remove(uuid, uuid), public.admin_tree_staff_requests(), public.admin_tree_staff_decide(uuid, boolean),
  public.tree_staff_request(uuid, uuid, text, text, text), public.my_branch_staff() from public, anon;
-- tree_branch_ids / branch_role are internal helpers (called from the security-definer functions above), not granted
grant execute on function public.admin_tree_staff_list(), public.admin_tree_staff_set(uuid, uuid, text),
  public.admin_tree_staff_remove(uuid, uuid), public.admin_tree_staff_requests(), public.admin_tree_staff_decide(uuid, boolean),
  public.tree_staff_request(uuid, uuid, text, text, text), public.my_branch_staff() to authenticated;
