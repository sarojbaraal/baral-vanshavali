-- Structured places per person (birth / residence / origin). A place is a key into the gazetteer kept in the app
-- (lib/vansh/places.ts) — or, when nothing matches, a hand-written label that an admin can match later.
-- from_year/to_year are there for a residence history later; today one current row per (person, kind).
create table if not exists public.person_places (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references public.people(id) on delete cascade,
  kind text not null check (kind in ('birth', 'residence', 'origin')),
  place_key text check (char_length(place_key) <= 80),
  label text check (char_length(label) <= 120),
  hidden boolean not null default false,
  from_year integer,
  to_year integer,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now(),
  check (place_key is not null or label is not null or hidden));
create unique index if not exists person_places_current on public.person_places(person_id, kind) where to_year is null;
alter table public.person_places enable row level security;
revoke all on public.person_places from anon, authenticated;

create or replace function public.can_set_place(p_person uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
    exists (select 1 from profiles where id = auth.uid() and suspended_at is null and position_person_id = p_person)
    or public.can_manage(p_person) or public.can_steward(p_person)) $$;

-- everybody signed in gets the rows; a row that its person chose to hide is returned WITHOUT its place (only the fact that it is hidden)
create or replace function public.get_person_places() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '[]'::jsonb else coalesce((
    select jsonb_agg(jsonb_build_object('p', person_id, 'k', kind, 'key', case when hidden and not public.can_set_place(person_id) then null else place_key end,
      'label', case when hidden and not public.can_set_place(person_id) then null else label end, 'hidden', hidden))
    from person_places where to_year is null), '[]'::jsonb) end $$;

create or replace function public.set_person_place(p_person uuid, p_kind text, p_key text default null, p_label text default null, p_hidden boolean default false) returns void
language plpgsql security definer set search_path = public as $$
declare k text := nullif(btrim(coalesce(p_key, '')), ''); l text := nullif(btrim(coalesce(p_label, '')), '');
begin
  if not public.can_set_place(p_person) then raise exception 'अनुमति छैन'; end if;
  if p_kind not in ('birth', 'residence', 'origin') then raise exception 'अमान्य किसिम'; end if;
  if k is null and l is null and not coalesce(p_hidden, false) then
    delete from person_places where person_id = p_person and kind = p_kind and to_year is null;
    return;
  end if;
  update person_places set place_key = k, label = l, hidden = coalesce(p_hidden, false), updated_by = auth.uid(), updated_at = now()
    where person_id = p_person and kind = p_kind and to_year is null;
  if not found then
    insert into person_places(person_id, kind, place_key, label, hidden, updated_by) values (p_person, p_kind, k, l, coalesce(p_hidden, false), auth.uid());
  end if;
end $$;

revoke all on function public.can_set_place(uuid), public.get_person_places(), public.set_person_place(uuid, text, text, text, boolean) from public, anon;
grant execute on function public.can_set_place(uuid), public.get_person_places(), public.set_person_place(uuid, text, text, text, boolean) to authenticated;
