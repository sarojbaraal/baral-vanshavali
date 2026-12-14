-- Owner-controlled audience for the precise side of a person's places (the written address / tol / house, GPS point and the whole
-- route birth → stays → home). Same four levels as the other private fields (all / near / family / me); not chosen = near.
-- Staff of the person (owner, steward, can_manage, admin) always see it. District / town level for the stats map stays under the admin's
-- precision setting — this only governs the street-level text and the personal route.

do $do$
declare def text;
begin
  def := pg_get_functiondef('public.privacy_clean(jsonb)'::regprocedure);
  if position('''places''' in def) = 0 then
    def := replace(def, '''highlights'',''facebook'']', '''highlights'',''facebook'',''places'']');
    if position('''places''' in def) = 0 then raise exception 'patch point not found'; end if;
    execute def;
  end if;
end $do$;

create or replace function public.get_person_places() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare own uuid; fam uuid[] := '{}'; nr uuid[] := '{}';
begin
  if auth.uid() is null then return '[]'::jsonb; end if;
  select position_person_id into own from profiles where id = auth.uid() and suspended_at is null;
  if own is not null then fam := public.imm_ids(own); nr := public.near_subjects(own); end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('p', pp.person_id, 'k', pp.kind,
      'key', case when pp.hidden and not s.st then null else pp.place_key end,
      'label', case when (pp.hidden or not s.seeing) and not s.st then null else pp.label end,
      'hidden', pp.hidden,
      'lat', case when s.st then pp.lat end,
      'lon', case when s.st then pp.lon end))
    from person_places pp
    join people pe on pe.id = pp.person_id
    cross join lateral (select public.can_set_place(pp.person_id) as st,
      case coalesce(pe.privacy ->> 'places', 'near')
        when 'all' then true when 'near' then pp.person_id = any(nr) when 'family' then pp.person_id = any(fam) else false end as seeing) s
    where pp.to_year is null), '[]'::jsonb);
end $$;

-- the whole route of one person, only when the viewer is allowed to see the precise places
create or replace function public.get_person_route(p_person uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare own uuid; lvl text; ok boolean; st boolean; rows jsonb;
begin
  if auth.uid() is null then return jsonb_build_object('allowed', false); end if;
  select position_person_id into own from profiles where id = auth.uid() and suspended_at is null;
  if not found then return jsonb_build_object('allowed', false); end if;
  st := public.can_set_place(p_person);
  ok := st;
  if not ok then
    select coalesce(privacy ->> 'places', 'near') into lvl from people where id = p_person;
    ok := case lvl when 'all' then true
                   when 'near' then own is not null and p_person = any(public.near_subjects(own))
                   when 'family' then own is not null and p_person = any(public.imm_ids(own))
                   else false end;
  end if;
  if not ok then return jsonb_build_object('allowed', false, 'level', lvl); end if;
  select coalesce(jsonb_agg(jsonb_build_object('k', kind, 'key', place_key, 'label', label, 'from', from_year, 'to', to_year,
           'cur', to_year is null, 'lat', case when st then lat end, 'lon', case when st then lon end)
         order by case kind when 'birth' then 0 when 'residence' then 1 else 2 end, coalesce(to_year, 9999), from_year), '[]'::jsonb)
    into rows from person_places where person_id = p_person and (st or not hidden);
  return jsonb_build_object('allowed', true, 'rows', rows);
end $$;
revoke all on function public.get_person_route(uuid) from public, anon;
grant execute on function public.get_person_route(uuid) to authenticated;
