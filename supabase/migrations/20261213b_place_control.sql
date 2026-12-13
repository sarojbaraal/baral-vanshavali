-- Admin-defined local places (a village / tole / ward area under a district) and how finely ordinary members see places.
create table if not exists public.custom_places (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 60),
  parent_key text not null check (char_length(parent_key) <= 80),
  aliases text[] not null default '{}',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now());
create unique index if not exists custom_places_name on public.custom_places(lower(btrim(name)));
alter table public.custom_places enable row level security;
revoke all on public.custom_places from anon, authenticated;

-- one row: the finest level ordinary members may see ('district' or 'city' = town / local place). Staff always see the finest.
create table if not exists public.place_config (
  id integer primary key check (id = 1),
  living_level text not null default 'district' check (living_level in ('district', 'city')),
  birth_level text not null default 'city' check (birth_level in ('district', 'city')));
insert into public.place_config(id) values (1) on conflict do nothing;
alter table public.place_config enable row level security;
revoke all on public.place_config from anon, authenticated;

create or replace function public.get_custom_places() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '[]'::jsonb else coalesce((select jsonb_agg(jsonb_build_object('id', id, 'name', name, 'parent', parent_key, 'alias', aliases) order by name) from custom_places), '[]'::jsonb) end $$;

create or replace function public.admin_add_custom_place(p_name text, p_parent text, p_aliases text[] default '{}') returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  if nullif(btrim(p_name), '') is null or nullif(btrim(p_parent), '') is null then raise exception 'नाम र जिल्ला चाहिन्छ'; end if;
  insert into custom_places(name, parent_key, aliases, created_by) values (btrim(p_name), btrim(p_parent), coalesce(p_aliases, '{}'), auth.uid())
  on conflict (lower(btrim(name))) do update set parent_key = excluded.parent_key, aliases = excluded.aliases;
end $$;

create or replace function public.admin_delete_custom_place(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  delete from custom_places where id = p_id;
end $$;

create or replace function public.get_place_config() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '{}'::jsonb else (select jsonb_build_object('living', living_level, 'birth', birth_level) from place_config where id = 1) end $$;

create or replace function public.admin_set_place_config(p_living text, p_birth text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  update place_config set living_level = p_living, birth_level = p_birth where id = 1;
end $$;

revoke all on function public.get_custom_places(), public.admin_add_custom_place(text, text, text[]), public.admin_delete_custom_place(uuid), public.get_place_config(), public.admin_set_place_config(text, text) from public, anon;
grant execute on function public.get_custom_places(), public.admin_add_custom_place(text, text, text[]), public.admin_delete_custom_place(uuid), public.get_place_config(), public.admin_set_place_config(text, text) to authenticated;
