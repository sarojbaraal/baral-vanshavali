-- Trees are views opened from a root person (single person graph): no person is moved or copied into a tree.
-- Super admin creates / renames / re-roots / deletes a tree (e.g. a second "पौडेल" tree); my_trees_info now also returns the root.
do $mig$
declare d text; n text;
begin
  d := pg_get_functiondef('public.my_trees_info()'::regprocedure);
  n := replace(d, '''is_home'', t.is_home,', '''is_home'', t.is_home, ''root_person_id'', t.root_person_id,');
  assert n <> d, 'my_trees_info anchor not found';
  execute n;
end $mig$;

create or replace function public.admin_create_tree(p_name text, p_root uuid default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare v uuid;
begin
  if not public.is_admin() then raise exception 'सुपर एडमिनले मात्र रुख बनाउन सक्छ'; end if;
  if length(btrim(coalesce(p_name, ''))) < 1 then raise exception 'रुखको नाम चाहिन्छ'; end if;
  if p_root is not null and not exists (select 1 from people where id = p_root) then raise exception 'मूल व्यक्ति भेटिएन'; end if;
  insert into trees(name, root_person_id, created_by) values (btrim(p_name), p_root, auth.uid()) returning id into v;
  return v;
end $$;

create or replace function public.admin_update_tree(p_id uuid, p_name text, p_root uuid default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'सुपर एडमिनले मात्र रुख बदल्न सक्छ'; end if;
  if length(btrim(coalesce(p_name, ''))) < 1 then raise exception 'रुखको नाम चाहिन्छ'; end if;
  if p_root is not null and not exists (select 1 from people where id = p_root) then raise exception 'मूल व्यक्ति भेटिएन'; end if;
  update trees set name = btrim(p_name), root_person_id = p_root where id = p_id;
  if not found then raise exception 'रुख भेटिएन'; end if;
end $$;

create or replace function public.admin_delete_tree(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'सुपर एडमिनले मात्र रुख हटाउन सक्छ'; end if;
  if exists (select 1 from trees where id = p_id and is_home) then raise exception 'मुख्य रुख हटाउन मिल्दैन'; end if;
  if exists (select 1 from people where tree_id = p_id) then raise exception 'यो रुखमा मानिस बाँकी छन्, हटाउन मिल्दैन'; end if;
  delete from trees where id = p_id;
end $$;

revoke all on function public.admin_create_tree(text, uuid), public.admin_update_tree(uuid, text, uuid), public.admin_delete_tree(uuid) from public, anon;
grant execute on function public.admin_create_tree(text, uuid), public.admin_update_tree(uuid, text, uuid), public.admin_delete_tree(uuid) to authenticated;
