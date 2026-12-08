-- Names-only "माइत / ससुराली" block. get_people_scoped adds kin_names to a person in scope whose parent(s) are outside the caller's scope
-- (typically a woman married into the family): a plain list of {name, relation, gender} of her parents and siblings that the
-- caller cannot open. No ids, no links, no other fields; hidden people are left out. People the caller CAN see stay normal links.
create or replace function public.kin_out(p_person uuid, keep uuid[]) returns jsonb
language sql stable security definer set search_path to 'public' as $$
  select jsonb_agg(jsonb_build_object('n', k.name, 'r',
           case when k.id = px.father_id then 'father' when k.id = px.mother_id then 'mother'
                when k.gender = 'F' then 'sister' when k.gender = 'M' then 'brother' else 'sibling' end, 'g', k.gender)
         order by case when k.id = px.father_id then 0 when k.id = px.mother_id then 1 else 2 end, k.created_at)
  from people px
  join people k on (k.id in (px.father_id, px.mother_id)
                    or (k.id <> px.id and ((px.father_id is not null and k.father_id = px.father_id) or (px.mother_id is not null and k.mother_id = px.mother_id))))
  where px.id = p_person and not k.hidden and k.id <> all(keep) $$;
revoke all on function public.kin_out(uuid, uuid[]) from public, anon, authenticated;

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
        then to_jsonb(array(select x::uuid from jsonb_array_elements_text(e->'more_spouse_ids') x where x::uuid = any(keep))) else e->'more_spouse_ids' end,
      'kin_names', case when ((e->>'father_id') is not null and (e->>'father_id')::uuid <> all(keep))
                          or ((e->>'mother_id') is not null and (e->>'mother_id')::uuid <> all(keep))
                        then public.kin_out((e->>'id')::uuid, keep) end
    ) order by o)
    from jsonb_array_elements(res) with ordinality t(e, o)
    where (e->>'id')::uuid = any(keep)), '[]'::jsonb);
end $$;
