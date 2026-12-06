-- Branch-admin plan, phase 3a: the ring of every person of a tree (measurement only — nothing is enforced yet).
--   ring 0  the patriline: the tree's root person and everyone descended through fathers (sons AND daughters), full detail
--   ring 1  the spouses of ring 0, the parents and the siblings of those spouses (names only)
--   ring 2  the spouses of the ring-1 siblings (names only)
--   ring 3  children and grandchildren (2 generations) of ring-0 daughters who married out, i.e. whose father is not ring 0 (names only)
--   ring 9  everything else in the tree: outside the limit (kept, never deleted; to be shown read-only)
-- A person gets the lowest ring that applies. Internal helper: not callable from the API.
create or replace function public.tree_rings(p_tree uuid) returns table(person_id uuid, ring int)
language sql stable security definer set search_path to 'public' as $$
  with recursive
  t as (select id, father_id, mother_id, spouse_id, more_spouse_ids, gender from people where tree_id = p_tree),
  r0 as (
    select tr.root_person_id as id from trees tr where tr.id = p_tree and tr.root_person_id is not null
    union
    select c.id from t c join r0 on c.father_id = r0.id),
  sp as (  -- undirected spouse pairs
    select id a, spouse_id b from t where spouse_id is not null
    union select id, s from t, unnest(coalesce(more_spouse_ids, '{}')) s
    union select spouse_id, id from t where spouse_id is not null
    union select s, id from t, unnest(coalesce(more_spouse_ids, '{}')) s),
  r1s as (select distinct sp.b id from sp join r0 on sp.a = r0.id where sp.b not in (select id from r0)),
  r1p as (select distinct x.pid id from r1s join t on t.id = r1s.id, lateral (values (t.father_id), (t.mother_id)) x(pid) where x.pid is not null),
  r1b as (  -- siblings of the ring-1 spouses (same father or mother)
    select distinct s.id from t s join r1s on r1s.id <> s.id
      join t me on me.id = r1s.id and ((s.father_id is not null and s.father_id = me.father_id) or (s.mother_id is not null and s.mother_id = me.mother_id))),
  r1 as (select id from r1s union select id from r1p union select id from r1b),
  r2 as (select distinct sp.b id from sp join r1b on sp.a = r1b.id),
  out1 as (  -- ring-0 daughters who married out: their children and grandchildren
    select c.id, 1 d from t c join t m on c.mother_id = m.id
      where m.id in (select id from r0) and m.gender = 'F' and (c.father_id is null or c.father_id not in (select id from r0))
    union all select g.id, o.d + 1 from t g join out1 o on (g.father_id = o.id or g.mother_id = o.id) where o.d < 2),
  r3 as (select id from out1)
  select t.id, case when t.id in (select id from r0) then 0
                    when t.id in (select id from r1) then 1
                    when t.id in (select id from r2) then 2
                    when t.id in (select id from r3) then 3 else 9 end
    from t $$;
revoke all on function public.tree_rings(uuid) from public, anon, authenticated;
