-- 20261201_highlights_explain.sql
-- Life-summary details: an entry now carries an explanation (d, up to 600 characters) instead of a year, and each kind
-- (hobby, art, pub, social, award, contrib, other) appears at most once per person (the editor offers only the empty ones).
create or replace function public.clean_highlights(h jsonb) returns jsonb
language sql immutable set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object('k', s.k, 't', s.t, 'd', nullif(s.d, ''), 'u', nullif(s.u, ''))) order by s.n), '[]'::jsonb)
  from (
    select n, k, t, d, u
      from (
        select x.n,
               case when x.e->>'k' in ('hobby','art','pub','social','award','contrib') then x.e->>'k' else 'other' end as k,
               left(btrim(coalesce(x.e->>'t', '')), 200) as t,
               left(btrim(coalesce(x.e->>'d', '')), 600) as d,
               case when coalesce(x.e->>'u', '') ~* '^https?://' then left(btrim(x.e->>'u'), 300) else '' end as u,
               row_number() over (partition by case when x.e->>'k' in ('hobby','art','pub','social','award','contrib') then x.e->>'k' else 'other' end order by x.n) as rk
          from jsonb_array_elements(case when jsonb_typeof(h) = 'array' then h else '[]'::jsonb end) with ordinality as x(e, n)
         where btrim(coalesce(x.e->>'t', '')) <> ''
      ) q
     where rk = 1
     order by n limit 7) s $$;
revoke all on function public.clean_highlights(jsonb) from public, anon, authenticated;
