-- Who receives archive papers sent from the public history page: the first active admin. Members only.
create or replace function public.archive_recipient() returns uuid
language sql stable security definer set search_path = public as $$
  select p.id from profiles p where p.role = 'admin' and p.suspended_at is null order by p.created_at nulls last, p.id limit 1
$$;
revoke all on function public.archive_recipient() from public, anon;
grant execute on function public.archive_recipient() to authenticated;
