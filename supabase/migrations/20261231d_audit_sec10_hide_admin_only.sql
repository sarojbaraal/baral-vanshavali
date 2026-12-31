-- Audit SEC-10: hiding a person is for the super admin and the tree's admins; a tree moderator may not.
create or replace function public.admin_set_hidden(p_id uuid, p_hidden boolean) returns void
language plpgsql security definer set search_path to 'public' as $$
begin
  if not (public.is_admin() or exists (
    select 1 from people p join tree_admins ta on ta.tree_id = p.tree_id and ta.kind = 'admin'
     where p.id = p_id and ta.user_id = auth.uid())) then raise exception 'अनुमति छैन'; end if;
  update people set hidden = coalesce(p_hidden, false) where id = p_id;
  if not found then raise exception 'व्यक्ति फेला परेन'; end if;
end $$;
