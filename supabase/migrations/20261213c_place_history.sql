-- Residence history: past rows in person_places carry from_year / to_year (BS). The current row (to_year null) may carry from_year ("since").
create or replace function public.get_place_history() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '[]'::jsonb else coalesce((
    select jsonb_agg(jsonb_build_object('id', x.id, 'p', x.person_id, 'k', x.kind, 'key', x.place_key, 'label', x.label, 'from', x.from_year, 'to', x.to_year, 'cur', x.to_year is null) order by x.from_year nulls first, x.to_year nulls last)
    from person_places x
    where (x.to_year is not null or x.from_year is not null)
      and not x.hidden
      and (public.can_set_place(x.person_id) or not exists (select 1 from person_places h where h.person_id = x.person_id and h.hidden and h.to_year is null))
  ), '[]'::jsonb) end $$;

create or replace function public.add_place_history(p_person uuid, p_kind text, p_key text, p_label text, p_from integer, p_to integer) returns void
language plpgsql security definer set search_path = public as $$
declare k text := nullif(btrim(coalesce(p_key, '')), ''); l text := nullif(btrim(coalesce(p_label, '')), '');
begin
  if not public.can_set_place(p_person) then raise exception 'अनुमति छैन'; end if;
  if p_kind <> 'residence' then raise exception 'इतिहास बसोबासको मात्र'; end if;
  if p_to is null then raise exception 'सम्म कुन वर्ष (BS) लेख्नुहोस्'; end if;
  if p_from is not null and p_from > p_to then raise exception 'सुरु वर्ष अन्त्य वर्षभन्दा पछि हुन सक्दैन'; end if;
  if p_to < 1900 or p_to > 2200 or (p_from is not null and p_from < 1900) then raise exception 'वर्ष BS मा लेख्नुहोस् (जस्तै २०६०)'; end if;
  if k is null and l is null then raise exception 'ठाउँ चाहिन्छ'; end if;
  insert into person_places(person_id, kind, place_key, label, from_year, to_year, updated_by) values (p_person, p_kind, k, l, p_from, p_to, auth.uid());
end $$;

create or replace function public.delete_place_history(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
declare pid uuid;
begin
  select person_id into pid from person_places where id = p_id and to_year is not null;
  if pid is null or not public.can_set_place(pid) then raise exception 'अनुमति छैन'; end if;
  delete from person_places where id = p_id;
end $$;

create or replace function public.set_place_since(p_person uuid, p_kind text, p_from integer) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.can_set_place(p_person) then raise exception 'अनुमति छैन'; end if;
  if p_from is not null and (p_from < 1900 or p_from > 2200) then raise exception 'वर्ष BS मा लेख्नुहोस्'; end if;
  update person_places set from_year = p_from, updated_by = auth.uid(), updated_at = now() where person_id = p_person and kind = p_kind and to_year is null;
  if not found then raise exception 'पहिले हालको ठाउँ तोक्नुहोस्'; end if;
end $$;

revoke all on function public.get_place_history(), public.add_place_history(uuid, text, text, text, integer, integer), public.delete_place_history(uuid), public.set_place_since(uuid, text, integer) from public, anon;
grant execute on function public.get_place_history(), public.add_place_history(uuid, text, text, text, integer, integer), public.delete_place_history(uuid), public.set_place_since(uuid, text, integer) to authenticated;
