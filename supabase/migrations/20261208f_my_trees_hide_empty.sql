-- A member is not offered an empty tree (the old Niraula copy room): non-admins only get the home tree or trees that have people.
-- Super admins still see every tree (including empty ones) so they can manage them.
do $mig$
declare d text; n text;
begin
  d := pg_get_functiondef('public.my_trees_info()'::regprocedure);
  n := replace(d, 'where auth.uid() is not null and (public.is_admin() or t.id = any(public.my_tree_ids()))',
    'where auth.uid() is not null and (public.is_admin() or (t.id = any(public.my_tree_ids()) and (t.is_home or exists (select 1 from people p where p.tree_id = t.id))))');
  assert n <> d, 'my_trees_info anchor not found';
  execute n;
end $mig$;
