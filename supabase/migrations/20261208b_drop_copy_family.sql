-- The copy approach is replaced by the single person graph (decision 2026-12-08): no more copies of people.
-- people.copied_from stays (empty, admin-only column) so the removal of the old copies stays auditable via trees_copy_backup.
drop function if exists public.copy_family(uuid, text);
drop function if exists public.family_rings(uuid);
