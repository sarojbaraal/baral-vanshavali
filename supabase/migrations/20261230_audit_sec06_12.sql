-- Audit 2026-12: SEC-06 person-docs upload rule, SEC-12 profile-photos delete rule.

-- SEC-06: an upload must use the path the app writes ("<person uuid or new>/<uuid>.pdf"), and one account may hold at most 100 files.
drop policy if exists "person-docs insert" on storage.objects;
create policy "person-docs insert" on storage.objects for insert to authenticated
with check (
  bucket_id = 'person-docs'
  and name ~ '^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|new)/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.pdf$'
  and (select count(*) from storage.objects o where o.bucket_id = 'person-docs' and o.owner = auth.uid()) < 100
  and exists (
    select 1 from profiles pr
    where pr.id = auth.uid() and pr.suspended_at is null
      and (pr.role = any (array['admin', 'member']) or cardinality(coalesce(pr.roles, '{}'::text[])) > 0)
  )
);

-- SEC-12: the uploader (or an admin) may delete a profile photo, so replaced photos can be cleaned up.
drop policy if exists "photos delete" on storage.objects;
create policy "photos delete" on storage.objects for delete to authenticated
using (bucket_id = 'profile-photos' and (owner = auth.uid() or is_admin()));
