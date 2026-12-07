-- Single person graph, step 1 (additive: nothing calls this yet, so nobody's access changes).
-- lineage_ids(own, role) = the people a member sees in full, derived from the line of fathers instead of the surname string:
--   own vansh (everyone below the topmost father-chain ancestor, plus their spouses)
--   + for a woman: her husband's whole vansh (her own home after marriage)
--   + the mother's father's whole vansh (maternal vansh)
--   + premium / moderator: married daughters' descendants in full (as today)
--   + the immediate family (imm_ids)
create or replace function public.lineage_ids(own uuid, r text)
returns uuid[] language sql stable security definer set search_path to 'public' as $$
  with recursive
  me as (select * from people where id = own),
  seed(p) as (
    select own where own is not null
    union select s from me, unnest(array[me.spouse_id] || coalesce(me.more_spouse_ids, '{}')) s where me.gender = 'F' and s is not null
    union select mf.id from me join people m on m.id = me.mother_id join people mf on mf.id = m.father_id),
  up(root, cur, d) as (
    select p, p, 0 from seed
    union all select up.root, pe.father_id, up.d + 1 from up join people pe on pe.id = up.cur where pe.father_id is not null and up.d < 60),
  tops as (select distinct on (root) cur as top from up order by root, d desc),
  dn(id) as (select top from tops union select c.id from dn join people c on c.father_id = dn.id),
  dd(id) as (
    select id from people where id in (select id from dn) and gender = 'F' and r in ('premium', 'moderator')
    union select c.id from dd join people c on c.father_id = dd.id or c.mother_id = dd.id),
  core as (select id from dn union select id from dd)
  select coalesce(array(
    select id from core
    union select s from people p join core on core.id = p.id, unnest(array[p.spouse_id] || coalesce(p.more_spouse_ids, '{}')) s where s is not null
    union select unnest(public.imm_ids(own))), '{}') $$;
revoke all on function public.lineage_ids(uuid, text) from public, anon, authenticated;
