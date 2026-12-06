-- Branch-admin plan, phase 3b: build a new tree by COPYING a family out of an existing tree. Nothing is moved or removed:
-- the original records stay exactly as they are (so no relation is broken); the copy is a separate set of rows in a new tree,
-- linked back through people.copied_from (no foreign key, so a later clean-up of either side never cascades).
-- Ring rules follow tree_rings(): ring 0 (the root's patriline) is copied in full, rings 1-3 as names only.
-- Account-linked fields (email, login provider, avatar) and the documents list are not copied.
alter table public.people add column if not exists copied_from uuid;
create index if not exists people_copied_from on public.people (copied_from) where copied_from is not null;

-- the rings around a root person, independent of any tree (tree_rings is this restricted to one tree)
create or replace function public.family_rings(p_root uuid) returns table(person_id uuid, ring int)
language sql stable security definer set search_path to 'public' as $$
  with recursive
  t as (select id, father_id, mother_id, spouse_id, more_spouse_ids, gender from people),
  r0 as (select p_root as id union select c.id from t c join r0 on c.father_id = r0.id),
  sp as (
    select id a, spouse_id b from t where spouse_id is not null
    union select id, s from t, unnest(coalesce(more_spouse_ids, '{}')) s
    union select spouse_id, id from t where spouse_id is not null
    union select s, id from t, unnest(coalesce(more_spouse_ids, '{}')) s),
  r1s as (select distinct sp.b id from sp join r0 on sp.a = r0.id where sp.b not in (select id from r0)),
  r1p as (select distinct x.pid id from r1s join t on t.id = r1s.id, lateral (values (t.father_id), (t.mother_id)) x(pid) where x.pid is not null),
  r1b as (
    select distinct s.id from t s join r1s on r1s.id <> s.id
      join t me on me.id = r1s.id and ((s.father_id is not null and s.father_id = me.father_id) or (s.mother_id is not null and s.mother_id = me.mother_id))),
  r1 as (select id from r1s union select id from r1p union select id from r1b),
  r2 as (select distinct sp.b id from sp join r1b on sp.a = r1b.id),
  out1 as (
    select c.id, 1 d from t c join t m on c.mother_id = m.id
      where m.id in (select id from r0) and m.gender = 'F' and (c.father_id is null or c.father_id not in (select id from r0))
    union all select g.id, o.d + 1 from t g join out1 o on (g.father_id = o.id or g.mother_id = o.id) where o.d < 2),
  r3 as (select id from out1)
  select t.id, case when t.id in (select id from r0) then 0 when t.id in (select id from r1) then 1
                    when t.id in (select id from r2) then 2 when t.id in (select id from r3) then 3 else 9 end
    from t where t.id in (select id from r0 union select id from r1 union select id from r2 union select id from r3) $$;
revoke all on function public.family_rings(uuid) from public, anon, authenticated;

create or replace function public.copy_family(p_root uuid, p_name text) returns jsonb
language plpgsql security definer set search_path to 'public' as $$
declare tid uuid; n0 int; n1 int; new_root uuid;
begin
  if not public.is_admin() then raise exception 'admin मात्र'; end if;
  if nullif(btrim(p_name), '') is null then raise exception 'रुखको नाम चाहिन्छ'; end if;
  if not exists (select 1 from people where id = p_root) then raise exception 'मूल व्यक्ति फेला परेन'; end if;
  if exists (select 1 from people where copied_from = p_root) then raise exception 'यो व्यक्तिको प्रतिलिपि पहिल्यै बनेको छ'; end if;

  create temp table _cf on commit drop as
    select r.person_id old_id, gen_random_uuid() new_id, r.ring from public.family_rings(p_root) r;

  insert into trees (name, created_by) values (btrim(p_name), auth.uid()) returning id into tid;

  -- ring 0: everything except account-linked fields and links (links are filled in below)
  insert into people
    select (jsonb_populate_record(null::people,
      (to_jsonb(p) - 'email' - 'login_provider' - 'avatar_url')
      || jsonb_build_object('id', c.new_id, 'tree_id', tid, 'copied_from', p.id, 'created_at', now(), 'documents', '[]'::jsonb,
                            'father_id', null, 'mother_id', null, 'spouse_id', null, 'more_spouse_ids', '[]'::jsonb))).*
    from _cf c join people p on p.id = c.old_id where c.ring = 0;
  -- rings 1-3: names only
  insert into people (id, tree_id, copied_from, name, gender, is_living, birth_bs, death_bs, maiden_name, married_name, marital_status)
    select c.new_id, tid, p.id, p.name, p.gender, p.is_living, p.birth_bs, p.death_bs, p.maiden_name, p.married_name, p.marital_status
    from _cf c join people p on p.id = c.old_id where c.ring > 0;

  -- links, only between copied people
  update people n set
    father_id = (select c2.new_id from _cf c2 where c2.old_id = o.father_id),
    mother_id = (select c2.new_id from _cf c2 where c2.old_id = o.mother_id),
    spouse_id = (select c2.new_id from _cf c2 where c2.old_id = o.spouse_id),
    more_spouse_ids = coalesce((select array_agg(c2.new_id) from _cf c2 where c2.old_id = any(coalesce(o.more_spouse_ids, '{}'))), '{}')
  from people o join _cf c on c.old_id = o.id
  where n.id = c.new_id;

  select new_id into new_root from _cf where old_id = p_root;
  update trees set root_person_id = new_root where id = tid;
  select count(*) filter (where ring = 0), count(*) filter (where ring > 0) into n0, n1 from _cf;
  return jsonb_build_object('tree_id', tid, 'ring0', n0, 'ring1_3', n1);
end $$;
revoke all on function public.copy_family(uuid, text) from public, anon;
grant execute on function public.copy_family(uuid, text) to authenticated;
