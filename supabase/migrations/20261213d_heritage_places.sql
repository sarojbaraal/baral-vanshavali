-- मूलथलो: ancestral places of the family (kanauj → kumaon → jumla → achham …), set by an admin, read by every signed-in member.
-- A place is either a gazetteer key (a district / country in the app) or a free latitude/longitude (for places outside the gazetteer).
create table if not exists public.heritage_places (
  id uuid primary key default gen_random_uuid(),
  seq integer not null default 0,
  name text not null check (char_length(btrim(name)) between 1 and 80),
  place_key text check (char_length(place_key) <= 80),
  lat double precision check (lat between -90 and 90),
  lon double precision check (lon between -180 and 180),
  era text check (char_length(era) <= 80),
  note text check (char_length(note) <= 600),
  created_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  check (place_key is not null or (lat is not null and lon is not null)));
alter table public.heritage_places enable row level security;
revoke all on public.heritage_places from anon, authenticated;

create or replace function public.get_heritage_places() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '[]'::jsonb else coalesce((select jsonb_agg(jsonb_build_object('id', id, 'seq', seq, 'name', name, 'key', place_key, 'lat', lat, 'lon', lon, 'era', era, 'note', note) order by seq, name) from heritage_places), '[]'::jsonb) end $$;

create or replace function public.admin_save_heritage_place(p_id uuid, p_seq integer, p_name text, p_key text, p_lat double precision, p_lon double precision, p_era text, p_note text) returns void
language plpgsql security definer set search_path = public as $$
declare k text := nullif(btrim(coalesce(p_key, '')), '');
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  if nullif(btrim(coalesce(p_name, '')), '') is null then raise exception 'नाम चाहिन्छ'; end if;
  if k is null and (p_lat is null or p_lon is null) then raise exception 'सूचीबाट ठाउँ छान्नुहोस् वा अक्षांश/देशान्तर दिनुहोस्'; end if;
  if p_id is null then
    insert into heritage_places(seq, name, place_key, lat, lon, era, note, created_by) values (coalesce(p_seq, 0), btrim(p_name), k, case when k is null then p_lat end, case when k is null then p_lon end, nullif(btrim(coalesce(p_era, '')), ''), nullif(btrim(coalesce(p_note, '')), ''), auth.uid());
  else
    update heritage_places set seq = coalesce(p_seq, seq), name = btrim(p_name), place_key = k, lat = case when k is null then p_lat end, lon = case when k is null then p_lon end,
      era = nullif(btrim(coalesce(p_era, '')), ''), note = nullif(btrim(coalesce(p_note, '')), ''), updated_at = now() where id = p_id;
  end if;
end $$;

create or replace function public.admin_delete_heritage_place(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  delete from heritage_places where id = p_id;
end $$;

revoke all on function public.get_heritage_places(), public.admin_save_heritage_place(uuid, integer, text, text, double precision, double precision, text, text), public.admin_delete_heritage_place(uuid) from public, anon;
grant execute on function public.get_heritage_places(), public.admin_save_heritage_place(uuid, integer, text, text, double precision, double precision, text, text), public.admin_delete_heritage_place(uuid) to authenticated;
