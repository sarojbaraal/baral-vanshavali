-- Single person graph, step 2: visibility is derived from the line of fathers (lineage_ids), not from the surname string.
-- vis_ids keeps its signature, so get_people, request_mode and every other caller change together; the old body is kept as
-- vis_ids_legacy (fallback for a member with no position at all, and an instant rollback: rename the two back).
--   moderator now sees only their own scope (decision 2026-12-08), as a premium member does; before: every non-hidden person
--   a sample of "view as" checks showed: no loss for any real account other than the moderator; the surname-only groupings
--   (sons-in-law of Baral daughters who share a surname with an unrelated vansh) are no longer shown as the same vansh.
alter function public.vis_ids(profiles, uuid, text) rename to vis_ids_legacy;
revoke all on function public.vis_ids_legacy(profiles, uuid, text) from public, anon, authenticated;

create function public.vis_ids(pr profiles, own uuid, r text) returns uuid[]
language plpgsql stable security definer set search_path to 'public' as $$
declare vp uuid := coalesce(own, pr.position_parent_id, pr.position_grand_id);
begin
  if vp is null then
    -- nothing to derive a line from: a moderator gets nothing, anyone else keeps the old behaviour
    return case when r = 'moderator' then '{}'::uuid[] else public.vis_ids_legacy(pr, own, r) end;
  end if;
  return public.lineage_ids(vp, case when r = 'moderator' then 'premium' else r end);
end $$;
revoke all on function public.vis_ids(profiles, uuid, text) from public, anon, authenticated;
