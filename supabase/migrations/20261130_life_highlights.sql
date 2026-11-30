-- 20261130_life_highlights.sql
-- "जीवन-विवरण": a short list of facts written for the life summary / biography (hobby, art & music, publications,
-- social roles, honours, contributions). Each entry is {k: kind, t: text (<=200), y: year (optional), u: https link (optional)}.
-- Visible like the other public fields; the owner can hide it with the privacy key 'highlights' (all / near / family / me).
alter table public.people add column if not exists highlights jsonb not null default '[]'::jsonb;

create or replace function public.clean_highlights(h jsonb) returns jsonb
language sql immutable set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object('k', s.k, 't', s.t, 'y', nullif(s.y, ''), 'u', nullif(s.u, ''))) order by s.n), '[]'::jsonb)
  from (
    select x.n,
           case when x.e->>'k' in ('hobby','art','pub','social','award','contrib') then x.e->>'k' else 'other' end as k,
           left(btrim(coalesce(x.e->>'t', '')), 200) as t,
           left(btrim(coalesce(x.e->>'y', '')), 9) as y,
           case when coalesce(x.e->>'u', '') ~* '^https?://' then left(btrim(x.e->>'u'), 300) else '' end as u
      from jsonb_array_elements(case when jsonb_typeof(h) = 'array' then h else '[]'::jsonb end) with ordinality as x(e, n)
     where btrim(coalesce(x.e->>'t', '')) <> ''
     order by x.n limit 20) s $$;
revoke all on function public.clean_highlights(jsonb) from public, anon, authenticated;

do $$
declare d text; n int := 0;
begin
  -- columns every signed-in member who can see the person receives
  d := pg_get_functiondef('public.people_public_cols()'::regprocedure);
  if position('''highlights''' in d) = 0 then
    if position('''bio_at'',' in d) = 0 then raise exception 'people_public_cols not as expected'; end if;
    execute replace(d, '''bio_at'',', '''bio_at'',''highlights'',');
  end if;

  -- the owner may hide it (privacy key)
  d := pg_get_functiondef('public.privacy_clean(jsonb)'::regprocedure);
  if position('''highlights''' in d) = 0 then
    if position('''organization'',''facebook''' in d) = 0 then raise exception 'privacy_clean not as expected'; end if;
    execute replace(d, '''organization'',''facebook''', '''organization'',''highlights'',''facebook''');
  end if;

  -- approving an add / update request saves it
  d := pg_get_functiondef('public.review_request(uuid,boolean,text)'::regprocedure);
  if position('highlights' in d) = 0 then
    if position('marital_status, organization, documents)' in d) = 0
       or position('nullif(d->>''organization'',''''), coalesce(docs, ''[]''::jsonb))' in d) = 0
       or position('documents    = case when d ? ''documents''    then coalesce(docs, ''[]''::jsonb)   else documents end' in d) = 0
    then raise exception 'review_request not as expected'; end if;
    d := replace(d, 'marital_status, organization, documents)', 'marital_status, organization, documents, highlights)');
    d := replace(d, 'nullif(d->>''organization'',''''), coalesce(docs, ''[]''::jsonb))', 'nullif(d->>''organization'',''''), coalesce(docs, ''[]''::jsonb), clean_highlights(d->''highlights''))');
    d := replace(d, 'documents    = case when d ? ''documents''    then coalesce(docs, ''[]''::jsonb)   else documents end',
                    'documents    = case when d ? ''documents''    then coalesce(docs, ''[]''::jsonb)   else documents end,' || chr(10) ||
                    '        highlights   = case when d ? ''highlights''   then clean_highlights(d->''highlights'') else highlights end');
    execute d;
  end if;
end $$;
