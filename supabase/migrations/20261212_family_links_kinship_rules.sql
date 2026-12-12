-- 1) "मेरो परिवार": a household list. Anybody can be put there by name only (हजुरबुबा, फुपू … who live in the same house);
--    the relation word is worked out by the kinship engine, nothing is stored about it.
create table if not exists public.family_links (
  person_id uuid not null references public.people(id) on delete cascade,
  member_id uuid not null references public.people(id) on delete cascade,
  added_by uuid references auth.users(id) on delete set null,
  added_at timestamptz not null default now(),
  primary key (person_id, member_id),
  check (person_id <> member_id));
alter table public.family_links enable row level security;
revoke all on public.family_links from anon, authenticated;

create or replace function public.get_family_links() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '[]'::jsonb
    else coalesce((select jsonb_agg(jsonb_build_object('a', person_id, 'b', member_id)) from family_links), '[]'::jsonb) end $$;

-- the owner of the profile, a steward of an unclaimed one, or an admin of its tree may change the list
create or replace function public.set_family_link(p_person uuid, p_member uuid, p_on boolean default true) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'अनुमति छैन'; end if;
  if p_person = p_member then raise exception 'आफैंलाई थप्न मिल्दैन'; end if;
  if not (exists (select 1 from profiles where id = auth.uid() and suspended_at is null and position_person_id = p_person)
          or public.can_manage(p_person) or public.can_steward(p_person)) then raise exception 'अनुमति छैन'; end if;
  if not exists (select 1 from people where id = p_member) then raise exception 'व्यक्ति भेटिएन'; end if;
  if p_on then insert into family_links(person_id, member_id, added_by) values (p_person, p_member, auth.uid()) on conflict do nothing;
  else delete from family_links where person_id = p_person and member_id = p_member; end if;
end $$;

-- 2) Kinship rules written by an admin. A rule with a `path` (steps f m s d h w from the viewer: "ffd" = बुबाको बुबाको छोरी)
--    changes that word for every pair with that path; a rule with from/to changes it for that one pair (to, as seen by from).
create table if not exists public.kinship_rules (
  id uuid primary key default gen_random_uuid(),
  path text check (path ~ '^[fmsdhw]{1,12}$'),
  from_id uuid references public.people(id) on delete cascade,
  to_id uuid references public.people(id) on delete cascade,
  term text not null check (char_length(btrim(term)) between 1 and 60),
  set_by uuid references auth.users(id) on delete set null,
  set_at timestamptz not null default now(),
  check ((path is not null and from_id is null and to_id is null) or (path is null and from_id is not null and to_id is not null and from_id <> to_id)));
create unique index if not exists kinship_rules_path_u on public.kinship_rules(path) where path is not null;
create unique index if not exists kinship_rules_pair_u on public.kinship_rules(from_id, to_id) where path is null;
alter table public.kinship_rules enable row level security;
revoke all on public.kinship_rules from anon, authenticated;

create or replace function public.get_kinship_rules() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '[]'::jsonb
    else coalesce((select jsonb_agg(jsonb_build_object('id', id, 'path', path, 'from', from_id, 'to', to_id, 'term', term) order by set_at) from kinship_rules), '[]'::jsonb) end $$;

create or replace function public.admin_set_kinship_rule(p_term text, p_path text default null, p_from uuid default null, p_to uuid default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  p_term := btrim(coalesce(p_term, ''));
  if p_term = '' then raise exception 'साइनो शब्द लेख्नुहोस्'; end if;
  if p_path is not null then
    insert into kinship_rules(path, term, set_by) values (p_path, p_term, auth.uid())
      on conflict (path) where path is not null do update set term = excluded.term, set_by = excluded.set_by, set_at = now();
  else
    if p_from is null or p_to is null then raise exception 'दुवै व्यक्ति चाहिन्छ'; end if;
    insert into kinship_rules(from_id, to_id, term, set_by) values (p_from, p_to, p_term, auth.uid())
      on conflict (from_id, to_id) where path is null do update set term = excluded.term, set_by = excluded.set_by, set_at = now();
  end if;
end $$;

create or replace function public.admin_delete_kinship_rule(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  delete from kinship_rules where id = p_id;
end $$;

revoke all on function public.get_family_links(), public.set_family_link(uuid, uuid, boolean), public.get_kinship_rules(),
  public.admin_set_kinship_rule(text, text, uuid, uuid), public.admin_delete_kinship_rule(uuid) from public, anon;
grant execute on function public.get_family_links(), public.set_family_link(uuid, uuid, boolean), public.get_kinship_rules(),
  public.admin_set_kinship_rule(text, text, uuid, uuid), public.admin_delete_kinship_rule(uuid) to authenticated;
