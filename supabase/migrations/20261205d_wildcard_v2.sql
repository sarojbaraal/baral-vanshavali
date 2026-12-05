-- "वाइल्ड कार्ड": any approved member may suggest a missing fact for any person they can see.
-- Members: becomes an ordinary pending change request that an admin / moderator reviews. Admin / moderator: applied at once.
-- Only five harmless fields, only while the field is still empty, and a daily limit per member.
drop function if exists public.submit_wildcard(uuid, text, text);
create or replace function public.submit_wildcard(p_person uuid, p_field text, p_value text, p_exact boolean default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare pr profiles; rs text[]; r text; own uuid; v text := btrim(coalesce(p_value, '')); pe people; rid uuid; vis boolean; mine uuid; pl jsonb; ex text;
begin
  if auth.uid() is null then raise exception 'लगइन आवश्यक छ'; end if;
  select * into pr from profiles where id = auth.uid();
  if not found or pr.suspended_at is not null then raise exception 'अनुमति छैन'; end if;
  rs := coalesce(pr.roles, '{}') || array[pr.role];
  r := (select x from unnest(array['admin','moderator','premium','general']) x where x = any(rs) limit 1);
  if r is null then raise exception 'अनुमति छैन'; end if;
  if p_field not in ('birth_bs', 'death_bs', 'birth_place', 'education', 'occupation') then raise exception 'यो जानकारी यहाँबाट थप्न मिल्दैन'; end if;
  if v = '' or length(v) > 120 then raise exception 'जानकारी खाली वा धेरै लामो छ'; end if;
  if p_field in ('birth_bs', 'death_bs') and v !~ '^[0-9]{4}(-[0-9]{2}(-[0-9]{2})?)?$' then raise exception 'मिति २०४५ वा २०४५-०५-१२ ढाँचामा हुनुपर्छ'; end if;
  select * into pe from people where id = p_person and hidden = false;
  if not found then raise exception 'व्यक्ति फेला परेन'; end if;
  if p_field = 'death_bs' and pe.is_living is not false then raise exception 'जीवित व्यक्तिको मृत्यु मिति थप्न मिल्दैन'; end if;
  ex := case p_field when 'birth_bs' then 'birth_exact' when 'death_bs' then 'death_exact' end;
  pl := jsonb_build_object(p_field, v) || case when ex is not null and p_exact is not null then jsonb_build_object(ex, p_exact) else '{}'::jsonb end;
  -- a member's own still-pending answer for the same fact is replaced (going back to correct it)
  select id into mine from change_requests where requested_by = auth.uid() and person_id = p_person and status = 'pending' and note = 'वाइल्ड कार्ड' and payload ? p_field limit 1;
  if mine is not null then
    update change_requests set payload = pl where id = mine;
    return jsonb_build_object('id', mine, 'applied', false, 'corrected', true);
  end if;
  if (to_jsonb(pe) ->> p_field) is not null and btrim(to_jsonb(pe) ->> p_field) <> '' then
    -- already filled: only the same person's own earlier (approved) wildcard answer may be corrected
    if not exists (select 1 from change_requests where requested_by = auth.uid() and person_id = p_person and status = 'approved' and note = 'वाइल्ड कार्ड'
                   and payload ->> p_field = to_jsonb(pe) ->> p_field) then
      raise exception 'यो जानकारी पहिले नै भरिएको छ';
    end if;
  end if;
  if r not in ('admin', 'moderator') then
    own := pr.position_person_id;
    vis := p_person = any(vis_ids(pr, own, r)) or p_person = any(coalesce(scope_ids(auth.uid()), '{}'));
    if not vis then raise exception 'यो व्यक्ति तपाईंको पहुँचभन्दा बाहिर छ'; end if;
  end if;
  -- admin / moderator: no daily limit and the answer is applied at once (no review). Everyone else: pending request + daily limit.
  if r in ('admin', 'moderator') then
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
end $$;
revoke all on function public.submit_wildcard(uuid, text, text, boolean) from public, anon;
grant execute on function public.submit_wildcard(uuid, text, text, boolean) to authenticated;
