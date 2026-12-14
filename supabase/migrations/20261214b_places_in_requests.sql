-- Addresses (permanent / current / birth + past stays) travel inside a change request (payload.places) and are written
-- only when a reviewer approves. apply_places_payload is internal: no grants, called from review_request_core only.
create or replace function public.apply_places_payload(p_person uuid, p jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare k text; e jsonb; s jsonb; kk text; ll text; fy int; ty int; la float8; lo float8; n int := 0;
begin
  if p is null or jsonb_typeof(p) <> 'object' then return; end if;
  foreach k in array array['permanent','residence','birth'] loop
    if p ? k and jsonb_typeof(p->k) = 'object' then
      e := p->k;
      kk := nullif(left(btrim(coalesce(e->>'key','')), 120), '');
      ll := nullif(left(btrim(coalesce(e->>'label','')), 300), '');
      la := case when (e->>'lat') ~ '^-?[0-9]{1,3}(\.[0-9]+)?$' then (e->>'lat')::float8 end;
      lo := case when (e->>'lon') ~ '^-?[0-9]{1,3}(\.[0-9]+)?$' then (e->>'lon')::float8 end;
      if (la is null) <> (lo is null) or la not between -90 and 90 or lo not between -180 and 180 then la := null; lo := null; end if;
      fy := case when (e->>'from') ~ '^[0-9]{4}$' and (e->>'from')::int between 1900 and 2200 then (e->>'from')::int end;
      if kk is null and ll is null and not coalesce((e->>'hidden')::boolean, false) then
        delete from person_places where person_id = p_person and kind = k and to_year is null;
      else
        update person_places set place_key = kk, label = ll, hidden = coalesce((e->>'hidden')::boolean, false), lat = la, lon = lo,
               from_year = fy, updated_by = auth.uid(), updated_at = now()
         where person_id = p_person and kind = k and to_year is null;
        if not found then
          insert into person_places(person_id, kind, place_key, label, hidden, lat, lon, from_year, updated_by)
          values (p_person, k, kk, ll, coalesce((e->>'hidden')::boolean, false), la, lo, fy, auth.uid());
        end if;
      end if;
    end if;
  end loop;
  if p ? 'stays' and jsonb_typeof(p->'stays') = 'array' then
    delete from person_places where person_id = p_person and kind = 'residence' and to_year is not null;
    for s in select * from jsonb_array_elements(p->'stays') loop
      n := n + 1; exit when n > 30;
      kk := nullif(left(btrim(coalesce(s->>'key','')), 120), '');
      ll := nullif(left(btrim(coalesce(s->>'label','')), 300), '');
      fy := case when (s->>'from') ~ '^[0-9]{4}$' then (s->>'from')::int end;
      ty := case when (s->>'to') ~ '^[0-9]{4}$' then (s->>'to')::int end;
      continue when ty is null or ty < 1900 or ty > 2200 or (fy is not null and (fy < 1900 or fy > ty)) or (kk is null and ll is null);
      insert into person_places(person_id, kind, place_key, label, from_year, to_year, updated_by)
      values (p_person, 'residence', kk, ll, fy, ty, auth.uid());
    end loop;
  end if;
end $$;
revoke all on function public.apply_places_payload(uuid, jsonb) from public, anon, authenticated;

-- hook it into review_request_core (patch the live definition: apply the places payload just before the request is marked approved)
do $do$
declare def text;
begin
  def := pg_get_functiondef('public.review_request_core(uuid,boolean,text)'::regprocedure);
  if position('apply_places_payload' in def) = 0 then
    def := replace(def, E'    update change_requests set status=''approved''',
      E'    if r.action in (''add'',''update'') and d ? ''places'' then perform public.apply_places_payload(pid, d->''places''); end if;\n    update change_requests set status=''approved''');
    if position('apply_places_payload' in def) = 0 then raise exception 'patch point not found'; end if;
    execute def;
  end if;
end $do$;
