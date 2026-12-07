-- Two-tree behaviour check (phase 5). Run in the SQL editor: it builds a throw-away tree "XX" inside a transaction that is
-- always rolled back, so nothing is saved. The last line raises  RESULT: PASS  or  RESULT: FAIL: <list of failed checks>.
-- Users are picked from the live data (an admin, one home-tree member without a tree role); no ids are hard-coded.
--
-- PENDING (design notes of 2026-12-07, not testable yet — see claude/branch_admin_plan.md "खुला डिजाइन प्रश्न"):
--   P1 a married-in woman sees her birth family's whole tree; other Baral members see only her parents/siblings' names
--   P2 an unrelated member / moderator does not even get the option to open another surname's tree
--   P3 one person = one record (or kept in sync) wherever it is shown
--   P4 a member sees the trees of their own surname, maternal surname and married-into surname together, not as fragments
--   P5 a person from another tree must ask permission to see a branch, but sees their own surname's tree in full
do $t$
declare
  adm uuid; mem uuid; xt uuid; xp uuid; xp2 uuid; hp uuid; ht uuid;
  fails text[] := '{}'; n int; e text;
begin
  select id into adm from profiles where role = 'admin' limit 1;
  select pr.id into mem from profiles pr
    where pr.role = 'member' and pr.position_person_id is not null and pr.id <> adm
      and not exists (select 1 from tree_admins a where a.user_id = pr.id) limit 1;
  select id into ht from trees where is_home;
  select id into hp from people where tree_id = ht and father_id is not null limit 1;
  if adm is null or mem is null or hp is null then raise exception 'RESULT: SETUP FAILED (need an admin, a plain member and a home person)'; end if;

  insert into trees(name) values ('XX-check') returning id into xt;
  insert into people(name, gender, tree_id) values ('XX एक', 'M', xt) returning id into xp;
  insert into people(name, gender, tree_id, father_id) values ('XX दुई', 'F', xt, xp) returning id into xp2;
  update trees set root_person_id = xp where id = xt;
  delete from tree_members where user_id = mem;
  insert into tree_members(user_id, tree_id, person_id) values (mem, xt, xp);
  update profiles set position_person_id = xp where id = mem;

  -- as the plain member, now only in XX
  perform set_config('request.jwt.claims', json_build_object('sub', mem, 'role', 'authenticated')::text, true);
  select count(*) into n from jsonb_array_elements(public.get_people(null, null)::jsonb) x where (x->>'tree_id')::uuid is distinct from xt;
  if n <> 0 then fails := fails || format('get_people returned %s rows of another tree', n); end if;
  select count(*) into n from jsonb_array_elements(public.my_trees_info()) x;
  if n <> 1 then fails := fails || format('my_trees_info returned %s trees, expected 1', n); end if;
  begin perform public.submit_wildcard(hp, 'death_bs', '2080', false); fails := fails || 'wildcard on another tree was not blocked';
  exception when others then if sqlerrm not like '%पहुँचभन्दा बाहिर%' then fails := fails || 'wildcard blocked for the wrong reason: ' || sqlerrm; end if; end;
  if public.doc_visible(hp::text || '/a.pdf') then fails := fails || 'doc of another tree visible'; end if;
  if not public.doc_visible(xp::text || '/a.pdf') then fails := fails || 'doc of own tree not visible'; end if;
  begin perform public.set_facebook(xp, 'https://facebook.com/x'); fails := fails || 'plain member could set_facebook';
  exception when others then null; end;

  -- as a tree admin of XX
  perform set_config('request.jwt.claims', '', true);
  insert into tree_admins(user_id, tree_id) values (mem, xt);
  perform set_config('request.jwt.claims', json_build_object('sub', mem, 'role', 'authenticated')::text, true);
  begin perform public.set_facebook(xp, 'https://facebook.com/x'); exception when others then fails := fails || 'tree admin could not set_facebook in own tree: ' || sqlerrm; end;
  begin perform public.set_facebook(hp, 'https://facebook.com/x'); fails := fails || 'tree admin could set_facebook in another tree';
  exception when others then null; end;
  begin perform public.admin_set_hidden(hp, true); fails := fails || 'tree admin could hide a person of another tree';
  exception when others then null; end;
  begin perform public.assert_same_tree(array[xp, hp]); fails := fails || 'assert_same_tree accepted ids of two trees';
  exception when others then null; end;

  -- as the super admin: sees every tree
  perform set_config('request.jwt.claims', json_build_object('sub', adm, 'role', 'authenticated')::text, true);
  select count(*) into n from jsonb_array_elements(public.my_trees_info()) x;
  if n < 2 then fails := fails || 'super admin does not see every tree'; end if;
  -- the copy approach is gone (single person graph, 2026-12-08): no copies, no copy_family
  select count(*) into n from people where copied_from is not null;
  if n <> 0 then fails := fails || format('%s copied people exist', n); end if;
  if to_regprocedure('public.copy_family(uuid,text)') is not null then fails := fails || 'copy_family still exists'; end if;

  -- column classification (same as privacy_coverage.sql #1)
  select count(*) into n from information_schema.columns c
    where c.table_schema = 'public' and c.table_name = 'people'
      and not (c.column_name = any (public.people_public_cols() || public.people_trusted_cols() || public.people_own_cols() || public.people_admin_cols()));
  if n <> 0 then fails := fails || format('%s unclassified people columns', n); end if;

  raise exception 'RESULT: %', case when cardinality(fails) = 0 then 'PASS' else 'FAIL: ' || array_to_string(fails, '; ') end;
end $t$;
