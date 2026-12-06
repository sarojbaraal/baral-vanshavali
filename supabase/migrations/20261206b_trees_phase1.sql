-- Branch-admin plan, phase 1: the data model only. Behaviour does not change yet — there is one tree (बराल) and every
-- existing person / member belongs to it. Later phases make the RPCs and get_people tree-aware.
--
-- Rules recorded in the plan doc: a tree is one patriline; people carry exactly one tree_id (the tree that owns the record;
-- married-in people's families are "related records" owned by the same tree); a user can belong to several trees.

create table if not exists public.trees (
  id             uuid primary key default gen_random_uuid(),
  name           text not null check (length(btrim(name)) between 1 and 80),
  root_person_id uuid references public.people(id) on delete set null,
  is_home        boolean not null default false,
  created_by     uuid references auth.users(id) on delete set null,
  created_at     timestamptz not null default now()
);
create unique index if not exists trees_one_home on public.trees ((true)) where is_home;

create table if not exists public.tree_members (
  user_id    uuid not null references auth.users(id) on delete cascade,
  tree_id    uuid not null references public.trees(id) on delete cascade,
  person_id  uuid references public.people(id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (user_id, tree_id)
);
create index if not exists tree_members_tree on public.tree_members (tree_id);

create table if not exists public.tree_admins (
  user_id    uuid not null references auth.users(id) on delete cascade,
  tree_id    uuid not null references public.trees(id) on delete cascade,
  can_invite boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (user_id, tree_id)
);

alter table public.trees        enable row level security;
alter table public.tree_members enable row level security;
alter table public.tree_admins  enable row level security;
revoke all on public.trees, public.tree_members, public.tree_admins from anon, authenticated;

-- the existing family
insert into public.trees (name, root_person_id, is_home)
select 'बराल', (select id from public.people where name = 'जयतु बराल' and gender = 'M' limit 1), true
where not exists (select 1 from public.trees where is_home);

alter table public.people add column if not exists tree_id uuid references public.trees(id);
update public.people set tree_id = (select id from public.trees where is_home) where tree_id is null;
alter table public.people alter column tree_id set not null;
create index if not exists people_tree on public.people (tree_id);

insert into public.tree_members (user_id, tree_id, person_id)
select pr.id, (select id from public.trees where is_home), pr.position_person_id
  from public.profiles pr
on conflict do nothing;

-- helpers (not callable from the API; the security-definer RPCs call them)
create or replace function public.home_tree_id() returns uuid
language sql stable security definer set search_path to 'public' as $$ select id from trees where is_home $$;

-- a new person joins the tree of a relative that is already in the table; otherwise the caller's tree (phase 2 sets it
-- explicitly), otherwise the home tree
create or replace function public.people_set_tree() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if new.tree_id is null then
    select p.tree_id into new.tree_id from people p
     where p.id in (new.father_id, new.mother_id, new.spouse_id) and p.tree_id is not null limit 1;
  end if;
  if new.tree_id is null then new.tree_id := home_tree_id(); end if;
  return new;
end $$;
drop trigger if exists people_set_tree on public.people;
create trigger people_set_tree before insert on public.people for each row execute function public.people_set_tree();

create or replace function public.tree_ids(p_uid uuid default auth.uid()) returns uuid[]
language sql stable security definer set search_path to 'public' as $$
  select coalesce(array_agg(distinct t), '{}') from (
    select tree_id t from tree_members where user_id = p_uid
    union select tree_id from tree_admins where user_id = p_uid) x $$;

create or replace function public.can_manage(p_person uuid) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select public.is_admin() or exists (
    select 1 from people p join tree_admins ta on ta.tree_id = p.tree_id
     where p.id = p_person and ta.user_id = auth.uid()) $$;

-- every id given must sit in one tree (null ids are ignored); used by the writing RPCs from phase 2
create or replace function public.assert_same_tree(p_ids uuid[]) returns uuid
language plpgsql stable security definer set search_path to 'public' as $$
declare t uuid[];
begin
  select coalesce(array_agg(distinct tree_id), '{}') into t from people where id = any(p_ids);
  if cardinality(t) > 1 then raise exception 'यी व्यक्ति फरक रुखका हुन्; जोड्न मिल्दैन'; end if;
  return t[1];
end $$;

revoke all on function public.home_tree_id(), public.people_set_tree(), public.tree_ids(uuid),
                       public.can_manage(uuid), public.assert_same_tree(uuid[]) from public, anon, authenticated;
