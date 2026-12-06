-- Phase 0 of the branch-admin plan: close the storage gaps that exist even with a single tree.
--  * profile-photos UPDATE let any signed-in user overwrite any photo (policy only checked bucket_id).
--  * profile-photos INSERT accepted any signed-in user (even a pending one) and any file name.
-- The app only ever INSERTs `<person-uuid|new>-<epoch-ms>.webp` (no upsert), so both tightenings are invisible to normal use.

drop policy if exists "photos update" on storage.objects;
create policy "photos update" on storage.objects for update to authenticated
  using (bucket_id = 'profile-photos' and (owner = auth.uid() or public.is_admin()))
  with check (bucket_id = 'profile-photos' and (owner = auth.uid() or public.is_admin()));

drop policy if exists "photos upload" on storage.objects;
create policy "photos upload" on storage.objects for insert to authenticated
  with check (
    bucket_id = 'profile-photos'
    and name ~ '^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|new)-[0-9]{10,14}\.webp$'
    and exists (
      select 1 from public.profiles pr
       where pr.id = auth.uid() and pr.suspended_at is null
         and (pr.role in ('admin', 'member') or cardinality(coalesce(pr.roles, '{}')) > 0)));
