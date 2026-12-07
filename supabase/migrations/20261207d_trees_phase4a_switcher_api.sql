-- Branch-admin plan, phase 4a: what the app needs to show one tree at a time.
--  * get_people adds tree_id to every row (also the masked ones)
--  * my_trees_info(): the trees the caller can open (a super admin: all), with is_admin and a head count
do $mig$
declare d text; n text;
begin
  d := pg_get_functiondef('public.get_people(text,uuid)'::regprocedure);
  n := replace(d, E'    end order by p.created_at)\n    from people p', E'    end || jsonb_build_object(''tree_id'', p.tree_id) order by p.created_at)\n    from people p');
  assert n <> d, 'get_people: tail anchor not found';
  execute n;
end $mig$;

create or replace function public.my_trees_info() returns jsonb
language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', t.id, 'name', t.name, 'is_home', t.is_home,
      'is_admin', public.is_admin() or exists (select 1 from tree_admins a where a.tree_id = t.id and a.user_id = auth.uid()),
      'count', (select count(*) from people p where p.tree_id = t.id and not p.hidden)) order by t.is_home desc, t.created_at), '[]'::jsonb)
  from trees t
  where auth.uid() is not null and (public.is_admin() or t.id = any(public.my_tree_ids())) $$;
revoke all on function public.my_trees_info() from public, anon;
grant execute on function public.my_trees_info() to authenticated;
