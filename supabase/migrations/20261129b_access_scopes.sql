-- Access scopes: the admin gives one member sight of a branch without changing their role.
--   mode 'down'   : the root person and every descendant (with spouses)
--   mode 'couple' : the root person and his / her spouse(s) only
-- Names and public-level facts only: a person's own privacy settings still decide the details (same as view_grants).
create table if not exists public.access_scopes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  root_person_id uuid not null references public.people(id) on delete cascade,
  mode text not null check (mode in ('down', 'couple')),
  note text check (note is null or char_length(note) <= 300),
  expires_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (user_id, root_person_id, mode)
);
alter table public.access_scopes enable row level security;
revoke all on public.access_scopes from public, anon, authenticated;

-- admin-only history of grants / revokes (privacy_log is shown to the person's owner, so it is not used here)
create table if not exists public.access_scope_log (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('grant', 'revoke')),
  user_id uuid references public.profiles(id) on delete set null,
  root_person_id uuid references public.people(id) on delete set null,
  mode text,
  actor_id uuid references public.profiles(id) on delete set null,
  at timestamptz not null default now()
);
alter table public.access_scope_log enable row level security;
revoke all on public.access_scope_log from public, anon, authenticated;

create or replace function public.scope_ids(uid uuid) returns uuid[]
language sql stable security definer set search_path = public as $$
  select coalesce(array(
    select x from public.access_scopes s,
      lateral unnest(case s.mode
        when 'down' then public.down_ids(array[s.root_person_id])
        else array[s.root_person_id] || coalesce((select array[p.spouse_id] || coalesce(p.more_spouse_ids, '{}') from people p where p.id = s.root_person_id), '{}')
      end) x
    where s.user_id = uid and (s.expires_at is null or s.expires_at > now()) and x is not null), '{}') $$;
revoke all on function public.scope_ids(uuid) from public, anon, authenticated;

-- get_people: scope people become visible (same place as view_grants)
do $$
declare d text;
begin
  d := pg_get_functiondef('public.get_people(text,uuid)'::regprocedure);
  d := replace(d, 'vis := vis || array(select person_id from view_grants where user_id = pr.id);',
                  'vis := vis || array(select person_id from view_grants where user_id = pr.id) || public.scope_ids(pr.id);');
  if d not like '%scope_ids%' then raise exception 'get_people was not patched'; end if;
  execute d;
end $$;

create or replace function public.scope_ids_for(p_root uuid, p_mode text) returns uuid[]
language sql stable security definer set search_path = public as $$
  select case p_mode
    when 'down' then public.down_ids(array[p_root])
    else array[p_root] || coalesce((select array[p.spouse_id] || coalesce(p.more_spouse_ids, '{}') from people p where p.id = p_root), '{}') end $$;
create or replace function public.scope_count(p_root uuid, p_mode text) returns integer
language sql stable security definer set search_path = public as $$
  select cardinality(public.scope_ids_for(p_root, p_mode)) $$;

revoke all on function public.scope_count(uuid, text), public.scope_ids_for(uuid, text) from public, anon, authenticated;

create or replace function public.admin_scope_list() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', s.id, 'user_id', s.user_id, 'user_name', coalesce(u.full_name, u.email), 'root_id', s.root_person_id, 'root_name', p.name,
      'mode', s.mode, 'note', s.note, 'expires_at', s.expires_at, 'created_at', s.created_at,
      'count', public.scope_count(s.root_person_id, s.mode), 'expired', s.expires_at is not null and s.expires_at <= now())
      order by u.full_name, s.created_at)
    from access_scopes s join profiles u on u.id = s.user_id join people p on p.id = s.root_person_id), '[]'::jsonb);
end $$;

create or replace function public.admin_scope_set(p_user uuid, p_root uuid, p_mode text, p_expires timestamptz default null, p_note text default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare sid uuid;
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  if p_mode not in ('down', 'couple') then raise exception 'अमान्य प्रकार'; end if;
  if not exists (select 1 from profiles where id = p_user) or not exists (select 1 from people where id = p_root) then raise exception 'सदस्य वा व्यक्ति फेला परेन'; end if;
  insert into access_scopes(user_id, root_person_id, mode, expires_at, note, created_by)
    values (p_user, p_root, p_mode, p_expires, nullif(left(trim(coalesce(p_note, '')), 300), ''), auth.uid())
  on conflict (user_id, root_person_id, mode) do update set expires_at = excluded.expires_at, note = excluded.note, created_by = auth.uid()
  returning id into sid;
  insert into access_scope_log(kind, user_id, root_person_id, mode, actor_id) values ('grant', p_user, p_root, p_mode, auth.uid());
  return sid;
end $$;

create or replace function public.admin_scope_delete(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare s access_scopes;
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  delete from access_scopes where id = p_id returning * into s;
  if found then
    insert into access_scope_log(kind, user_id, root_person_id, mode, actor_id) values ('revoke', s.user_id, s.root_person_id, s.mode, auth.uid());
  end if;
end $$;

create or replace function public.admin_scope_log() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('kind', l.kind, 'user_name', coalesce(u.full_name, u.email), 'root_name', p.name, 'mode', l.mode,
      'by', coalesce(a.full_name, a.email), 'at', l.at) order by l.at desc)
    from (select * from access_scope_log order by at desc limit 30) l
    left join profiles u on u.id = l.user_id left join people p on p.id = l.root_person_id left join profiles a on a.id = l.actor_id), '[]'::jsonb);
end $$;

-- how many people this grant makes newly visible to that member (before saving)
create or replace function public.admin_scope_preview(p_user uuid, p_root uuid, p_mode text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare pr profiles; ids uuid[]; seen uuid[]; r text;
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  select * into pr from profiles where id = p_user;
  if not found then raise exception 'सदस्य फेला परेन'; end if;
  r := case when 'moderator' = any(coalesce(pr.roles, '{}')) or 'premium' = any(coalesce(pr.roles, '{}')) then 'premium' else 'general' end;
  ids := array(select x from unnest(public.scope_ids_for(p_root, p_mode)) x join people q on q.id = x where not q.hidden);
  seen := public.vis_ids(pr, pr.position_person_id, r) || array(select person_id from view_grants where user_id = p_user) || public.scope_ids(p_user);
  return jsonb_build_object('total', cardinality(ids),
    'new', (select count(*) from unnest(ids) x where not (x = any(seen))),
    'names', coalesce((select jsonb_agg(q.name order by q.created_at) from (select pp.name, pp.created_at from people pp where pp.id = any(ids) and not (pp.id = any(seen)) order by pp.created_at limit 12) q), '[]'::jsonb));
end $$;

-- definitions explorer: who counts as family / near / branch for one person
create or replace function public.admin_rule_explain(p_person uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare fam uuid[]; nr uuid[]; br uuid[]; f uuid; ff uuid;
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र'; end if;
  fam := public.imm_ids(p_person);
  nr := public.near_subjects(p_person);
  select father_id into f from people where id = p_person;
  select father_id into ff from people where id = f;
  br := public.down_ids(array[coalesce(ff, f, p_person)]);
  return jsonb_build_object(
    'family', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name) order by created_at), '[]'::jsonb) from people where id = any(fam) and not hidden),
    'near_count', (select count(*) from people where id = any(nr) and not hidden),
    'near', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name) order by created_at), '[]'::jsonb) from (select * from people where id = any(nr) and not hidden order by created_at limit 60) q),
    'branch_root', (select name from people where id = coalesce(ff, f, p_person)),
    'branch_count', (select count(*) from people where id = any(br) and not hidden),
    'branch', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name) order by created_at), '[]'::jsonb) from (select * from people where id = any(br) and not hidden order by created_at limit 60) q));
end $$;

revoke all on function public.admin_scope_list(), public.admin_scope_set(uuid, uuid, text, timestamptz, text), public.admin_scope_delete(uuid),
  public.admin_scope_preview(uuid, uuid, text), public.admin_rule_explain(uuid), public.admin_scope_log() from public, anon;
grant execute on function public.admin_scope_list(), public.admin_scope_set(uuid, uuid, text, timestamptz, text), public.admin_scope_delete(uuid),
  public.admin_scope_preview(uuid, uuid, text), public.admin_rule_explain(uuid), public.admin_scope_log() to authenticated;
