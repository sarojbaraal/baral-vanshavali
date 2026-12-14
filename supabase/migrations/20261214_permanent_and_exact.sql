-- स्थायी ठेगाना (permanent address) as a place kind, and an optional exact point (GPS / map pin) that only the person, their stewards and admins can read.
alter table public.person_places drop constraint if exists person_places_kind_check;
alter table public.person_places add constraint person_places_kind_check check (kind in ('birth', 'residence', 'origin', 'permanent'));
alter table public.person_places add column if not exists lat double precision check (lat between -90 and 90);
alter table public.person_places add column if not exists lon double precision check (lon between -180 and 180);

create or replace function public.get_person_places() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '[]'::jsonb else coalesce((
    select jsonb_agg(jsonb_build_object('p', person_id, 'k', kind,
      'key', case when hidden and not public.can_set_place(person_id) then null else place_key end,
      'label', case when hidden and not public.can_set_place(person_id) then null else label end,
      'hidden', hidden,
      'lat', case when public.can_set_place(person_id) then lat end,
      'lon', case when public.can_set_place(person_id) then lon end))
    from person_places where to_year is null), '[]'::jsonb) end $$;

drop function if exists public.set_person_place(uuid, text, text, text, boolean);
create or replace function public.set_person_place(p_person uuid, p_kind text, p_key text default null, p_label text default null, p_hidden boolean default false, p_lat double precision default null, p_lon double precision default null) returns void
language plpgsql security definer set search_path = public as $$
declare k text := nullif(btrim(coalesce(p_key, '')), ''); l text := nullif(btrim(coalesce(p_label, '')), '');
begin
  if not public.can_set_place(p_person) then raise exception 'अनुमति छैन'; end if;
  if p_kind not in ('birth', 'residence', 'origin', 'permanent') then raise exception 'अमान्य किसिम'; end if;
  if (p_lat is null) <> (p_lon is null) then raise exception 'अक्षांश र देशान्तर दुवै चाहिन्छ'; end if;
  if k is null and l is null and not coalesce(p_hidden, false) then
    delete from person_places where person_id = p_person and kind = p_kind and to_year is null;
    return;
  end if;
  update person_places set place_key = k, label = l, hidden = coalesce(p_hidden, false), lat = p_lat, lon = p_lon, updated_by = auth.uid(), updated_at = now()
    where person_id = p_person and kind = p_kind and to_year is null;
  if not found then
    insert into person_places(person_id, kind, place_key, label, hidden, lat, lon, updated_by) values (p_person, p_kind, k, l, coalesce(p_hidden, false), p_lat, p_lon, auth.uid());
  end if;
end $$;

revoke all on function public.get_person_places(), public.set_person_place(uuid, text, text, text, boolean, double precision, double precision) from public, anon;
grant execute on function public.get_person_places(), public.set_person_place(uuid, text, text, text, boolean, double precision, double precision) to authenticated;
