-- Audit 2026-12: SEC-02 invite_preview, SEC-03 get_place_history, SEC-11 review_request grants.

-- SEC-02: the invite preview (open to anyone holding a valid token) no longer lists hidden people,
-- and shows a birth year only when the person's own privacy allows it and they are an adult.
do $$
declare d text;
begin
  d := pg_get_functiondef('public.invite_preview(text)'::regprocedure);
  d := replace(d,
    $a$from (select * from people where id in (select id from base) and not (id = any(lk)) order by created_at limit 250) p$a$,
    $b$from (select * from people where id in (select id from base) and not (id = any(lk)) and not coalesce(hidden, false) order by created_at limit 250) p$b$);
  d := replace(d,
    $a$'birth_bs', nullif(left(coalesce(p.birth_bs, ''), 4), '')$a$,
    $b$'birth_bs', case when coalesce(p.privacy->>'birth_bs', 'all') = 'all' and left(coalesce(p.birth_bs, ''), 4) ~ '^[0-9]{4}$'
                        and left(p.birth_bs, 4)::int <= extract(year from now())::int + 57 - 18 then left(p.birth_bs, 4) end$b$);
  if position('not coalesce(hidden, false)' in d) = 0 or position('privacy->>''birth_bs''' in d) = 0 then
    raise exception 'invite_preview definition changed; migration not applied';
  end if;
  execute d;
end $$;

-- SEC-03: residence history honours privacy.places = 'me' (only the person, their steward and admins see it).
create or replace function public.get_place_history() returns jsonb
language sql stable security definer set search_path = public as $$
  select case when auth.uid() is null then '[]'::jsonb else coalesce((
    select jsonb_agg(jsonb_build_object('id', x.id, 'p', x.person_id, 'k', x.kind, 'key', x.place_key, 'label', x.label, 'from', x.from_year, 'to', x.to_year, 'cur', x.to_year is null) order by x.from_year nulls first, x.to_year nulls last)
    from person_places x
    where (x.to_year is not null or x.from_year is not null)
      and not x.hidden
      and (public.can_set_place(x.person_id) or not exists (select 1 from person_places h where h.person_id = x.person_id and h.hidden and h.to_year is null))
      and (public.can_set_place(x.person_id) or coalesce((select pp.privacy->>'places' from people pp where pp.id = x.person_id), 'all') <> 'me')
  ), '[]'::jsonb) end $$;

-- SEC-11: review_request checks permission inside, but it never needed to be callable by anonymous visitors.
revoke all on function public.review_request(uuid, boolean, text) from public, anon;
grant execute on function public.review_request(uuid, boolean, text) to authenticated;
