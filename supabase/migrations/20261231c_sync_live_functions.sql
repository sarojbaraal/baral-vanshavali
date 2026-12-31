-- Audit SEC-13: the live definitions of three functions, copied from the database on 2026-12-31 so a fresh replay of these files matches live.
-- live has only the 9-argument version; the older 8-argument overload made named calls ambiguous
drop function if exists public.admin_save_heritage_place(uuid, integer, text, text, double precision, double precision, text, text);

CREATE OR REPLACE FUNCTION public.admin_save_heritage_place(p_id uuid, p_seq integer, p_name text, p_key text, p_lat double precision, p_lon double precision, p_era text, p_note text, p_parent uuid DEFAULT NULL::uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare k text := nullif(btrim(coalesce(p_key, '')), '');
begin
  if not public.is_admin() then raise exception 'अनुमति छैन'; end if;
  if nullif(btrim(coalesce(p_name, '')), '') is null then raise exception 'नाम चाहिन्छ'; end if;
  if k is null and (p_lat is null or p_lon is null) then raise exception 'सूचीबाट ठाउँ छान्नुहोस् वा अक्षांश/देशान्तर दिनुहोस्'; end if;
  if p_parent is not null and p_parent = p_id then raise exception 'आफ्नै अघिल्लो ठाउँ आफू हुन सक्दैन'; end if;
  if p_id is null then
    insert into heritage_places(seq, name, place_key, lat, lon, era, note, parent_id, created_by)
    values (coalesce(p_seq, 0), btrim(p_name), k, case when k is null then p_lat end, case when k is null then p_lon end,
            nullif(btrim(coalesce(p_era, '')), ''), nullif(btrim(coalesce(p_note, '')), ''), p_parent, auth.uid());
  else
    update heritage_places set seq = coalesce(p_seq, seq), name = btrim(p_name), place_key = k, lat = case when k is null then p_lat end, lon = case when k is null then p_lon end,
      era = nullif(btrim(coalesce(p_era, '')), ''), note = nullif(btrim(coalesce(p_note, '')), ''), parent_id = p_parent, updated_at = now() where id = p_id;
  end if;
end $function$
;

CREATE OR REPLACE FUNCTION public.get_heritage_places()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select case when auth.uid() is null then '[]'::jsonb else coalesce((select jsonb_agg(jsonb_build_object('id', id, 'seq', seq, 'name', name, 'key', place_key, 'lat', lat, 'lon', lon, 'era', era, 'note', note, 'parent', parent_id) order by seq, name) from heritage_places), '[]'::jsonb) end $function$
;

CREATE OR REPLACE FUNCTION public.submit_wildcard(p_person uuid, p_field text, p_value text, p_exact boolean DEFAULT NULL::boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare pr profiles; rs text[]; r text; own uuid; v text := btrim(coalesce(p_value, '')); pe people; rid uuid; vis boolean; mine uuid; pl jsonb; ex text;
begin
  if auth.uid() is null then raise exception 'लगइन आवश्यक छ'; end if;
  select * into pr from profiles where id = auth.uid();
  if not found or pr.suspended_at is not null then raise exception 'अनुमति छैन'; end if;
  rs := coalesce(pr.roles, '{}') || array[pr.role];
  r := (select x from unnest(array['admin','moderator','premium','general']) x where x = any(rs) limit 1);
  if r is null then raise exception 'अनुमति छैन'; end if;
  if p_field not in ('birth_bs', 'death_bs', 'birth_place', 'education', 'occupation', 'address') then raise exception 'यो जानकारी यहाँबाट थप्न मिल्दैन'; end if;
  if v = '' or length(v) > 120 then raise exception 'जानकारी खाली वा धेरै लामो छ'; end if;
  if p_field in ('birth_bs', 'death_bs') and v !~ '^[0-9]{4}(-[0-9]{2}(-[0-9]{2})?)?$' then raise exception 'मिति २०४५ वा २०४५-०५-१२ ढाँचामा हुनुपर्छ'; end if;
  select * into pe from people where id = p_person and hidden = false;
  if not found then raise exception 'व्यक्ति फेला परेन'; end if;
  if not public.is_admin() and not (pe.tree_id = any(public.my_tree_ids())) then raise exception 'यो व्यक्ति तपाईंको पहुँचभन्दा बाहिर छ'; end if;
  if p_field = 'death_bs' and pe.is_living is not false then raise exception 'जीवित व्यक्तिको मृत्यु मिति थप्न मिल्दैन'; end if;
  ex := case p_field when 'birth_bs' then 'birth_exact' when 'death_bs' then 'death_exact' end;
  pl := jsonb_build_object(p_field, v) || case when ex is not null and p_exact is not null then jsonb_build_object(ex, p_exact) else '{}'::jsonb end;
  select id into mine from change_requests where requested_by = auth.uid() and person_id = p_person and status = 'pending' and note = 'वाइल्ड कार्ड' and payload ? p_field limit 1;
  if mine is not null then
    update change_requests set payload = pl where id = mine;
    return jsonb_build_object('id', mine, 'applied', false, 'corrected', true);
  end if;
  if (to_jsonb(pe) ->> p_field) is not null and btrim(to_jsonb(pe) ->> p_field) <> '' then
    if not exists (select 1 from change_requests where requested_by = auth.uid() and person_id = p_person and status = 'approved' and note = 'वाइल्ड कार्ड'
                   and payload ->> p_field = to_jsonb(pe) ->> p_field) then
      raise exception 'यो जानकारी पहिले नै भरिएको छ';
    end if;
  end if;
  if r not in ('admin', 'moderator') and public.branch_role(p_person) is null then
    own := pr.position_person_id;
    vis := p_person = any(vis_ids(pr, own, r)) or p_person = any(coalesce(scope_ids(auth.uid()), '{}'));
    if not vis then raise exception 'यो व्यक्ति तपाईंको पहुँचभन्दा बाहिर छ'; end if;
  end if;
  if r in ('admin', 'moderator') or public.branch_role(p_person) is not null then
    insert into change_requests(requested_by, action, person_id, payload, note, status)
    values (auth.uid(), 'update', p_person, pl, 'वाइल्ड कार्ड', 'pending') returning id into rid;
    perform set_config('app.auto_approve', 'on', true);
    perform review_request(rid, true);
    perform set_config('app.auto_approve', 'off', true);
    return jsonb_build_object('id', rid, 'applied', true);
  end if;
  if exists (select 1 from change_requests where person_id = p_person and status = 'pending' and action = 'update' and payload ? p_field) then
    raise exception 'यो जानकारीको अनुरोध पहिले नै समीक्षाको पर्खाइमा छ';
  end if;
  if (select count(*) from change_requests where requested_by = auth.uid() and note like 'वाइल्ड कार्ड%' and created_at > now() - interval '24 hours') >= 20 then
    raise exception 'आजका लागि सीमा पुग्यो, भोलि फेरि प्रयास गर्नुहोस्';
  end if;
  insert into change_requests(requested_by, action, person_id, payload, note, status)
  values (auth.uid(), 'update', p_person, pl, 'वाइल्ड कार्ड', 'pending') returning id into rid;
  return jsonb_build_object('id', rid, 'applied', false);
end $function$
;
