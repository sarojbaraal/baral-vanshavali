-- Opt-in "own vansh only" view (single person graph, step 3). get_people stays exactly as it is.
-- get_people_scoped = get_people minus the locked "••••••" cards: people outside the caller's scope are not sent at all,
-- and links (father / mother / spouse / more_spouses) that would point at an unsent person are cleared, so the chart never
-- has a dangling parent. A super admin (every row unlocked) gets the same as get_people. The client switches to it with ?scoped=1.
create or replace function public.get_people_scoped(p_role text default null, p_as_person uuid default null)
returns jsonb language plpgsql stable security definer set search_path to 'public' as $$
declare res jsonb := public.get_people(p_role, p_as_person); keep uuid[];
begin
  keep := array(select (e->>'id')::uuid from jsonb_array_elements(res) e where coalesce((e->>'is_locked')::boolean, false) is false);
  return coalesce((
    select jsonb_agg(e || jsonb_build_object(
      'father_id', case when (e->>'father_id')::uuid = any(keep) then e->'father_id' else 'null'::jsonb end,
      'mother_id', case when (e->>'mother_id')::uuid = any(keep) then e->'mother_id' else 'null'::jsonb end,
      'spouse_id', case when (e->>'spouse_id')::uuid = any(keep) then e->'spouse_id' else 'null'::jsonb end,
      'more_spouse_ids', case when jsonb_typeof(e->'more_spouse_ids') = 'array'
        then to_jsonb(array(select x::uuid from jsonb_array_elements_text(e->'more_spouse_ids') x where x::uuid = any(keep))) else e->'more_spouse_ids' end
    ) order by o)
    from jsonb_array_elements(res) with ordinality t(e, o)
    where (e->>'id')::uuid = any(keep)), '[]'::jsonb);
end $$;
revoke all on function public.get_people_scoped(text, uuid) from public, anon;
grant execute on function public.get_people_scoped(text, uuid) to authenticated;
