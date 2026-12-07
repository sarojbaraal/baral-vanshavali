-- Single person graph: the Niraula "copy tree" (35 rows made by copy_family on 2026-12-06) is removed.
-- Edits made on the copies are deliberately dropped (owner decision 2026-12-08); every original row is untouched.
-- Durga's account is re-pointed from the copy to her original record. The copies and the requests that pointed at them
-- are saved first in trees_copy_backup so nothing is unrecoverable.

create table if not exists public.trees_copy_backup (
  id bigserial primary key, taken_at timestamptz not null default now(), kind text not null, row jsonb not null);
alter table public.trees_copy_backup enable row level security;
revoke all on public.trees_copy_backup from anon, authenticated;

do $mig$
declare n_copies int; n_people_before int; n_people_after int; md_before text; md_after text; n_orphan int;
begin
  select count(*) into n_copies from people where copied_from is not null;
  select count(*) into n_people_before from people;
  select md5(string_agg(to_jsonb(p)::text, '' order by p.id)) into md_before from people p where p.copied_from is null;

  insert into trees_copy_backup(kind, row) select 'people', to_jsonb(p) from people p where p.copied_from is not null;
  insert into trees_copy_backup(kind, row) select 'change_request', to_jsonb(c) from change_requests c
    where c.person_id in (select id from people where copied_from is not null);
  insert into trees_copy_backup(kind, row) select 'anchor_request', to_jsonb(a) from anchor_requests a
    where a.target_id in (select id from people where copied_from is not null);
  insert into trees_copy_backup(kind, row) select 'profile_position', jsonb_build_object('profile', pr.id, 'position_person_id', pr.position_person_id)
    from profiles pr where pr.position_person_id in (select id from people where copied_from is not null);

  -- accounts attached to a copy move to the original record
  update profiles pr set position_person_id = c.copied_from
    from people c where c.id = pr.position_person_id and c.copied_from is not null;
  assert not exists (select 1 from profiles pr join people c on c.id in (pr.position_person_id, pr.position_parent_id, pr.position_grand_id)
                     where c.copied_from is not null), 'a profile still points at a copy';

  delete from change_requests where person_id in (select id from people where copied_from is not null);
  delete from anchor_requests where target_id in (select id from people where copied_from is not null);
  update trees t set root_person_id = c.copied_from from people c where c.id = t.root_person_id and c.copied_from is not null;

  delete from people where copied_from is not null;

  select count(*) into n_people_after from people;
  select md5(string_agg(to_jsonb(p)::text, '' order by p.id)) into md_after from people p;
  assert n_people_after = n_people_before - n_copies, 'unexpected people count';
  assert md_before = md_after, 'an original row changed';
  select count(*) into n_orphan from tree_members tm where not exists (select 1 from people p where p.id = tm.person_id);
  assert n_orphan = 0, 'tree_members point at missing people';
end $mig$;
