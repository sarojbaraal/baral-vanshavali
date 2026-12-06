-- Branch-admin plan, phase 2b: reads and the remaining entry points become tree-aware.
-- get_people returns only the caller's trees (a locked/masked card of another tree would still leak ids and the tree shape).
-- A super admin still gets everything; "view as <person>" shows only that person's tree.
-- With a single tree nothing changes for the existing members.
--
-- The three function bodies below are patched in place with replace() on their live definition and each replacement is
-- asserted, so the migration fails loudly instead of silently doing nothing if the live definition has drifted.

do $mig$
declare d text; n text;
begin
  -- ---------- get_people ----------
  d := pg_get_functiondef('public.get_people(text,uuid)'::regprocedure);
  n := replace(d, E'use_grants boolean;\nbegin', E'use_grants boolean; trees uuid[];\nbegin');
  assert n <> d, 'get_people: declare anchor not found'; d := n;
  n := replace(d, E'  adm := r = ''admin'';\n',
    E'  adm := r = ''admin'';\n' ||
    E'  -- rows outside the caller''s trees are not sent at all (null = every tree, only for a super admin who is not previewing)\n' ||
    E'  trees := case when real_admin and p_as_person is null then null\n' ||
    E'                 when real_admin then array[(select tree_id from people where id = p_as_person)]\n' ||
    E'                 else public.tree_ids(pr.id) end;\n');
  assert n <> d, 'get_people: adm anchor not found'; d := n;
  n := replace(d, E'where adm or not p.hidden), ''[]''::jsonb);', E'where (adm or not p.hidden) and (trees is null or p.tree_id = any(trees))), ''[]''::jsonb);');
  assert n <> d, 'get_people: where anchor not found'; d := n;
  execute d;

  -- ---------- submit_wildcard: tree check, and a branch admin applies directly inside their own tree ----------
  d := pg_get_functiondef('public.submit_wildcard(uuid,text,text,boolean)'::regprocedure);
  n := replace(d, E'  if not found then raise exception ''व्यक्ति फेला परेन''; end if;\n  if p_field = ''death_bs''',
    E'  if not found then raise exception ''व्यक्ति फेला परेन''; end if;\n' ||
    E'  if not public.is_admin() and not (pe.tree_id = any(public.my_tree_ids())) then raise exception ''यो व्यक्ति तपाईंको पहुँचभन्दा बाहिर छ''; end if;\n' ||
    E'  if p_field = ''death_bs''');
  assert n <> d, 'submit_wildcard: person anchor not found'; d := n;
  n := replace(d, E'  if r not in (''admin'', ''moderator'') then\n    own :=', E'  if r not in (''admin'', ''moderator'') and not public.is_tree_admin(pe.tree_id) then\n    own :=');
  assert n <> d, 'submit_wildcard: vis anchor not found'; d := n;
  n := replace(d, E'  if r in (''admin'', ''moderator'') then\n    insert into change_requests', E'  if r in (''admin'', ''moderator'') or public.is_tree_admin(pe.tree_id) then\n    insert into change_requests');
  assert n <> d, 'submit_wildcard: staff anchor not found'; d := n;
  execute d;

  -- ---------- mail_directory: only people of the caller's trees, plus the super admins ----------
  d := pg_get_functiondef('public.mail_directory()'::regprocedure);
  n := replace(d, E'from profiles p where p.id <> auth.uid() and public.mail_active(p.id) and (staff or public.mail_staff(p.id))',
    E'from profiles p where p.id <> auth.uid() and public.mail_active(p.id) and (staff or public.mail_staff(p.id))\n' ||
    E'      and (public.tree_ids(p.id) && public.my_tree_ids() or p.role = ''admin'' or ''admin'' = any(coalesce(p.roles, ''{}'')))');
  assert n <> d, 'mail_directory: anchor not found'; d := n;
  execute d;
end $mig$;

-- the old self-service "pick any person as my position" RPC is not used by the app any more (sign-up goes through submit_identity
-- and an admin / an invite sets the position); leaving it open would let a new user claim a person of any tree
revoke execute on function public.set_my_position(uuid, uuid) from public, anon, authenticated;

-- ---------- person-docs: read only documents of your own trees (path = <person-uuid>/<file>.pdf; 'new/…' is the uploader's) ----------
create or replace function public.doc_visible(p_name text) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select public.is_admin()
      or (split_part(p_name, '/', 1) ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
          and exists (select 1 from people p where p.id = split_part(p_name, '/', 1)::uuid and p.tree_id = any(public.my_tree_ids())))
      or exists (select 1 from storage.objects o where o.bucket_id = 'person-docs' and o.name = p_name and o.owner = auth.uid()) $$;
revoke all on function public.doc_visible(text) from public, anon;
grant execute on function public.doc_visible(text) to authenticated;

drop policy if exists "person-docs read" on storage.objects;
create policy "person-docs read" on storage.objects for select to authenticated
  using (bucket_id = 'person-docs' and public.doc_visible(name) and exists (
    select 1 from public.profiles pr where pr.id = auth.uid() and pr.suspended_at is null
       and (pr.role in ('admin', 'member') or cardinality(coalesce(pr.roles, '{}')) > 0)));
