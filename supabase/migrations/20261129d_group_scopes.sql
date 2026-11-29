-- Group access: "every member whose position is inside the branch of GROUP ROOT sees the branch of ROOT".
-- Live rule (not a snapshot): a member who signs up later inside that branch gets it automatically.
create table if not exists public.access_group_scopes (
  id uuid primary key default gen_random_uuid(),
  group_root_person_id uuid not null references public.people(id) on delete cascade,
  root_person_id uuid not null references public.people(id) on delete cascade,
  mode text not null check (mode in ('down', 'couple')),
  note text check (note is null or char_length(note) <= 300),
  expires_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (group_root_person_id, root_person_id, mode)
);
alter table public.access_group_scopes enable row level security;
revoke all on public.access_group_scopes from public, anon, authenticated;
alter table public.access_scope_log add column if not exists group_root_person_id uuid references public.people(id) on delete set null;

create or replace function public.scope_ids(uid uuid) returns uuid[]
language sql stable security definer set search_path = public as $$
  select coalesce(array(
    select x from (
      select s.root_person_id r, s.mode m from public.access_scopes s
        where s.user_id = uid and (s.expires_at is null or s.expires_at > now())
      union all
      select g.root_person_id, g.mode from public.access_group_scopes g
        where (g.expires_at is null or g.expires_at > now())
          and (select position_person_id from public.profiles where id = uid) = any(public.down_ids(array[g.group_root_person_id]))
    ) q, lateral unnest(public.scope_ids_for(q.r, q.m)) x
    where x is not null), '{}') $$;

create or replace function public.admin_group_scope_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', g.id, 'group_name', gp.name, 'group_id', g.group_root_person_id, 'root_name', p.name, 'root_id', g.root_person_id,
      'mode', g.mode, 'note', g.note, 'expires_at', g.expires_at, 'created_at', g.created_at,
      'count', public.scope_count(g.root_person_id, g.mode),
      'members', (select count(*) from profiles m where m.suspended_at is null and m.position_person_id = any(public.down_ids(array[g.group_root_person_id]))),
      'expired', g.expires_at is not null and g.expires_at <= now()) order by g.created_at)
    from access_group_scopes g join people gp on gp.id = g.group_root_person_id join people p on p.id = g.root_person_id), '[]'::jsonb);
end $$;

create or replace function public.admin_group_scope_set(p_group uuid, p_root uuid, p_mode text, p_expires timestamptz default null, p_note text default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare sid uuid;
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  if p_mode not in ('down', 'couple') then raise exception 'अमान्य प्रकार'; end if;
  if not exists (select 1 from people where id = p_group) or not exists (select 1 from people where id = p_root) then raise exception 'व्यक्ति फेला परेन'; end if;
  insert into access_group_scopes(group_root_person_id, root_person_id, mode, expires_at, note, created_by)
    values (p_group, p_root, p_mode, p_expires, nullif(left(trim(coalesce(p_note, '')), 300), ''), auth.uid())
  on conflict (group_root_person_id, root_person_id, mode) do update set expires_at = excluded.expires_at, note = excluded.note, created_by = auth.uid()
  returning id into sid;
  insert into access_scope_log(kind, user_id, root_person_id, mode, actor_id, group_root_person_id) values ('grant', null, p_root, p_mode, auth.uid(), p_group);
  return sid;
end $$;

create or replace function public.admin_group_scope_delete(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare s access_group_scopes;
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  delete from access_group_scopes where id = p_id returning * into s;
  if found then
    insert into access_scope_log(kind, user_id, root_person_id, mode, actor_id, group_root_person_id) values ('revoke', null, s.root_person_id, s.mode, auth.uid(), s.group_root_person_id);
  end if;
end $$;

-- before saving: how many members the group has now, and how many people the grant covers
create or replace function public.admin_group_scope_preview(p_group uuid, p_root uuid, p_mode text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  return jsonb_build_object(
    'members', (select count(*) from profiles m where m.suspended_at is null and m.position_person_id = any(public.down_ids(array[p_group]))),
    'member_names', coalesce((select jsonb_agg(n) from (select coalesce(m.full_name, m.email) n from profiles m
        where m.suspended_at is null and m.position_person_id = any(public.down_ids(array[p_group])) order by 1 limit 10) q), '[]'::jsonb),
    'total', (select count(*) from people q where q.id = any(public.scope_ids_for(p_root, p_mode)) and not q.hidden));
end $$;

-- history now also names the group
create or replace function public.admin_scope_log() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('kind', l.kind,
      'user_name', coalesce(u.full_name, u.email, case when l.group_root_person_id is not null then 'शाखा: ' || gp.name end),
      'root_name', p.name, 'mode', l.mode, 'by', coalesce(a.full_name, a.email), 'at', l.at) order by l.at desc)
    from (select * from access_scope_log order by at desc limit 30) l
    left join profiles u on u.id = l.user_id left join people p on p.id = l.root_person_id
    left join people gp on gp.id = l.group_root_person_id left join profiles a on a.id = l.actor_id), '[]'::jsonb);
end $$;

revoke all on function public.admin_group_scope_list(), public.admin_group_scope_set(uuid, uuid, text, timestamptz, text),
  public.admin_group_scope_delete(uuid), public.admin_group_scope_preview(uuid, uuid, text) from public, anon;
grant execute on function public.admin_group_scope_list(), public.admin_group_scope_set(uuid, uuid, text, timestamptz, text),
  public.admin_group_scope_delete(uuid), public.admin_group_scope_preview(uuid, uuid, text) to authenticated;
