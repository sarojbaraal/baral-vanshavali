-- Generation numbers: the super admin marks any person as "generation N"; every other number follows from the parent/child/spouse links.
create table if not exists public.generation_anchors (
  person_id uuid primary key references public.people(id) on delete cascade,
  gen integer not null check (gen between -60 and 300),
  set_by uuid references auth.users(id) on delete set null,
  set_at timestamptz not null default now());
alter table public.generation_anchors enable row level security;
revoke all on public.generation_anchors from anon, authenticated;

create or replace function public.get_generation_anchors() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '[]'::jsonb
    else coalesce((select jsonb_agg(jsonb_build_object('id', person_id, 'gen', gen) order by gen) from generation_anchors), '[]'::jsonb) end $$;

create or replace function public.admin_set_generation(p_person uuid, p_gen integer default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  if not exists (select 1 from people where id = p_person) then raise exception 'व्यक्ति भेटिएन'; end if;
  if p_gen is null then delete from generation_anchors where person_id = p_person;
  else insert into generation_anchors(person_id, gen, set_by) values (p_person, p_gen, auth.uid())
       on conflict (person_id) do update set gen = excluded.gen, set_by = excluded.set_by, set_at = now(); end if;
end $$;

revoke all on function public.get_generation_anchors(), public.admin_set_generation(uuid, integer) from public, anon;
grant execute on function public.get_generation_anchors(), public.admin_set_generation(uuid, integer) to authenticated;

-- the first Baral generation counts from जयतु बराल
insert into public.generation_anchors(person_id, gen)
  select id, 1 from public.people where name = 'जयतु बराल' and father_id is not null
  on conflict do nothing;
