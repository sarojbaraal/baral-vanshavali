-- Branch-admin plan, phase 2a: change requests, invites and request-reading become tree-aware.
-- With a single tree (बराल) nothing changes for anyone: every user resolves to the home tree.
--   * change_requests.tree_id (set by trigger from the ids in the request)
--   * review_request: admin | auto | someone else's request — but a moderator only inside their own trees, and a branch
--     admin (tree_admins) inside theirs; approving re-checks that every id belongs to the request's tree.
--   * submit_request: refuses ids from different trees or from a tree the caller is not in; a branch admin's own edits are
--     applied directly, but a delete stays a request (someone else must approve it).
--   * create_invite / claim_invite / can_steward understand branch admins; claim_invite joins the invitee to the tree.
--   * change_requests / profiles SELECT no longer let a moderator read other trees.

-- ---------- helpers ----------
create or replace function public.tree_ids(p_uid uuid default auth.uid()) returns uuid[]
language plpgsql stable security definer set search_path to 'public' as $$
declare a uuid[];
begin
  select coalesce(array_agg(distinct t), '{}') into a from (
    select tree_id t from tree_members where user_id = p_uid
    union select tree_id from tree_admins where user_id = p_uid
    union select p.tree_id from profiles pr join people p on p.id = pr.position_person_id where pr.id = p_uid) x;
  -- a user who has not been placed anywhere yet (fresh sign-up) is a member of the home tree, as before
  if cardinality(a) = 0 then a := array[home_tree_id()]; end if;
  return a;
end $$;

create or replace function public.my_tree_ids() returns uuid[]
language sql stable security definer set search_path to 'public' as $$ select public.tree_ids(auth.uid()) $$;

create or replace function public.is_tree_admin(p_tree uuid) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select p_tree is not null and exists (select 1 from tree_admins where user_id = auth.uid() and tree_id = p_tree) $$;

-- may the caller read this user's profile row (email etc.)?  staff only inside their own trees; branch admin inside theirs
create or replace function public.can_see_profile(p_uid uuid) returns boolean
language sql stable security definer set search_path to 'public' as $$
  select public.is_admin() or exists (
    select 1 from unnest(public.tree_ids(p_uid)) t
     where t = any(public.tree_ids(auth.uid())) and (public.is_staff() or public.is_tree_admin(t))) $$;

revoke all on function public.is_tree_admin(uuid), public.my_tree_ids(), public.can_see_profile(uuid) from public, anon;
grant execute on function public.is_tree_admin(uuid), public.my_tree_ids(), public.can_see_profile(uuid) to authenticated;
revoke all on function public.tree_ids(uuid) from public, anon, authenticated;

-- ---------- change_requests.tree_id ----------
alter table public.change_requests add column if not exists tree_id uuid references public.trees(id);
update public.change_requests set tree_id = coalesce(
    (select p.tree_id from public.people p
      where p.id = coalesce(change_requests.person_id, nullif(change_requests.payload->>'father_id','')::uuid,
                            nullif(change_requests.payload->>'mother_id','')::uuid, nullif(change_requests.payload->>'spouse_id','')::uuid,
                            nullif(change_requests.payload->>'add_spouse_id','')::uuid)),
    public.home_tree_id())
 where tree_id is null;
create index if not exists change_requests_tree on public.change_requests (tree_id, status);

create or replace function public.cr_set_tree() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if new.tree_id is null then
    select p.tree_id into new.tree_id from people p
     where p.id = coalesce(new.person_id, nullif(new.payload->>'father_id','')::uuid, nullif(new.payload->>'mother_id','')::uuid,
                           nullif(new.payload->>'spouse_id','')::uuid, nullif(new.payload->>'add_spouse_id','')::uuid);
  end if;
  if new.tree_id is null then new.tree_id := (public.tree_ids(new.requested_by))[1]; end if;
  return new;
end $$;
drop trigger if exists cr_set_tree on public.change_requests;
create trigger cr_set_tree before insert on public.change_requests for each row execute function public.cr_set_tree();
revoke all on function public.cr_set_tree() from public, anon, authenticated;

-- a person created while a request is being approved joins that request's tree
create or replace function public.people_set_tree() returns trigger
language plpgsql security definer set search_path to 'public' as $$
begin
  if new.tree_id is null then new.tree_id := nullif(current_setting('app.review_tree', true), '')::uuid; end if;
  if new.tree_id is null then
    select p.tree_id into new.tree_id from people p
     where p.id in (new.father_id, new.mother_id, new.spouse_id) and p.tree_id is not null limit 1;
  end if;
  if new.tree_id is null then new.tree_id := home_tree_id(); end if;
  return new;
end $$;

-- ---------- review_request: keep the old body as the core, put the tree rules in front ----------
alter function public.review_request(uuid, boolean, text) rename to review_request_core;
revoke all on function public.review_request_core(uuid, boolean, text) from public, anon, authenticated;

create or replace function public.review_request(req uuid, approve boolean, reason text default null)
returns void language plpgsql security definer set search_path to 'public' as $$
declare r change_requests; ids uuid[]; ok boolean; prev text;
begin
  select * into r from change_requests where id = req and status = 'pending';
  if not found then raise exception 'अनुरोध फेला परेन वा पहिले नै समीक्षा भइसक्यो'; end if;
  -- every term is coalesced: an unset app.auto_approve is NULL, and (false OR NULL OR false) is NULL, which "if not ok" lets through
  ok := coalesce(is_admin(), false)
        or coalesce(current_setting('app.auto_approve', true) = 'on', false)
        or (r.requested_by is distinct from auth.uid()
            and (coalesce(is_tree_admin(r.tree_id), false)
                 or (coalesce(is_staff(), false) and coalesce(r.tree_id = any(my_tree_ids()), false))));
  if not coalesce(ok, false) then raise exception 'अनुमति छैन'; end if;
  if approve then
    ids := array[r.person_id, nullif(r.payload->>'father_id','')::uuid, nullif(r.payload->>'mother_id','')::uuid,
                 nullif(r.payload->>'spouse_id','')::uuid, nullif(r.payload->>'add_spouse_id','')::uuid];
    perform assert_same_tree(ids);
    if r.tree_id is not null and exists (select 1 from people where id = any(ids) and tree_id <> r.tree_id) then
      raise exception 'अनुरोधका व्यक्ति यो रुखका होइनन्';
    end if;
  end if;
  prev := coalesce(current_setting('app.auto_approve', true), '');
  perform set_config('app.auto_approve', 'on', true);          -- authorised above
  perform set_config('app.review_tree', coalesce(r.tree_id::text, ''), true);
  perform review_request_core(req, approve, reason);
  perform set_config('app.auto_approve', prev, true);
  perform set_config('app.review_tree', '', true);
end $$;
grant execute on function public.review_request(uuid, boolean, text) to authenticated;

-- ---------- submit_request ----------
create or replace function public.submit_request(p_rows jsonb)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare x jsonb; anchor uuid; mode text; rid uuid; out jsonb := '[]'::jsonb; d jsonb; ids uuid[]; tid uuid;
begin
  if auth.uid() is null then raise exception 'लगइन आवश्यक छ'; end if;
  for x in select * from jsonb_array_elements(p_rows) loop
    d := coalesce(x->'payload', '{}'::jsonb);
    ids := array[nullif(x->>'person_id', '')::uuid, nullif(d->>'father_id', '')::uuid, nullif(d->>'mother_id', '')::uuid,
                 nullif(d->>'spouse_id', '')::uuid, nullif(d->>'add_spouse_id', '')::uuid];
    anchor := coalesce(ids[1], ids[2], ids[3], ids[4], ids[5]);
    tid := assert_same_tree(ids);                             -- raises if the ids sit in different trees
    if tid is not null and not is_admin() and not (tid = any(my_tree_ids())) then
      raise exception 'अनुमति छैन: यो व्यक्ति तपाईंको रुखमा छैन';
    end if;
    if tid is not null and not is_admin() and is_tree_admin(tid) then
      mode := case when x->>'action' = 'delete' then 'pending' else 'direct' end;
    else
      mode := request_mode(anchor);
    end if;
    insert into change_requests(requested_by, action, person_id, payload, note, status)
    values (auth.uid(), x->>'action', nullif(x->>'person_id', '')::uuid, d, nullif(x->>'note', ''), 'pending')
    returning id into rid;
    if mode = 'direct' then
      perform set_config('app.auto_approve', 'on', true);
      perform review_request(rid, true);
      perform set_config('app.auto_approve', 'off', true);
    end if;
    out := out || jsonb_build_array(jsonb_build_object('id', rid, 'applied', mode = 'direct'));
  end loop;
  return out;
end $$;

-- ---------- invites ----------
create or replace function public.create_invite(p_person uuid, p_roles text[] default array['general'::text], p_days integer default 14)
returns text language plpgsql security definer set search_path to 'public' as $$
declare t text;
begin
  if not (is_admin() or exists (select 1 from people p join tree_admins ta on ta.tree_id = p.tree_id and ta.can_invite
                                 where p.id = p_person and ta.user_id = auth.uid())) then
    raise exception 'admin मात्र';
  end if;
  if not exists (select 1 from people where id = p_person) then raise exception 'व्यक्ति फेला परेन'; end if;
  if cardinality(p_roles) = 0 or not (p_roles <@ array['general','premium','moderator']) then raise exception 'अमान्य भूमिका'; end if;
  if not is_admin() and 'moderator' = any(p_roles) then raise exception 'moderator भूमिका एडमिनले मात्र दिन सक्छ'; end if;
  delete from invites where person_id = p_person and used_at is null;   -- एक व्यक्तिको एउटै सक्रिय लिंक
  t := replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '');
  insert into invites(token, person_id, roles, created_by, expires_at) values (t, p_person, p_roles, auth.uid(), now() + make_interval(days => p_days));
  return t;
end $$;

create or replace function public.claim_invite(p_token text)
returns text language plpgsql security definer set search_path to 'public' as $$
declare i invites; u record;
begin
  if auth.uid() is null then raise exception 'पहिले लगइन गर्नुहोस्'; end if;
  select * into i from invites where token = p_token and used_at is null and expires_at > now() for update;
  if not found then raise exception 'निम्तो लिंक अमान्य छ, म्याद सकिएको छ वा पहिले नै प्रयोग भइसकेको छ'; end if;
  select email, raw_user_meta_data as m, raw_app_meta_data as a into u from auth.users where id = auth.uid();
  update profiles set position_person_id = i.person_id, position_parent_id = null, position_grand_id = null,
    roles = case when cardinality(roles) = 0 then i.roles else roles end,
    role = case when role = 'pending' then 'member' else role end
  where id = auth.uid();
  update people set email = coalesce(u.email, email),
    login_provider = coalesce(u.a->>'provider', login_provider),
    avatar_url = coalesce(u.m->>'avatar_url', u.m->>'picture', avatar_url)
  where id = i.person_id;
  insert into tree_members (user_id, tree_id, person_id)
    select auth.uid(), p.tree_id, i.person_id from people p where p.id = i.person_id
  on conflict (user_id, tree_id) do update set person_id = excluded.person_id;
  update invites set used_by = auth.uid(), used_at = now() where id = i.id;
  return (select name from people where id = i.person_id);
end $$;

-- ---------- privacy stewardship: a branch admin may steward people of their tree (not members who have their own login) ----------
create or replace function public.can_steward(p_person uuid)
returns boolean language plpgsql stable security definer set search_path to 'public' as $$
declare pr profiles;
begin
  select * into pr from profiles where id = auth.uid() and suspended_at is null;
  if not found or not exists (select 1 from people where id = p_person) then return false; end if;
  if exists (select 1 from profiles where position_person_id = p_person) then return false; end if;
  if pr.role = 'admin' or 'admin' = any(coalesce(pr.roles, '{}')) then return true; end if;
  if exists (select 1 from people p join tree_admins ta on ta.tree_id = p.tree_id
              where p.id = p_person and ta.user_id = auth.uid()) then return true; end if;
  return ('moderator' = any(coalesce(pr.roles, '{}')) or pr.role = 'moderator')
         and pr.position_person_id is not null
         and p_person = any (public.near_subjects(pr.position_person_id));
end $$;

-- ---------- policies ----------
drop policy if exists "read requests" on public.change_requests;
create policy "read requests" on public.change_requests for select to authenticated
  using (requested_by = auth.uid() or public.is_admin()
         or (tree_id is not null and (public.is_tree_admin(tree_id) or (public.is_staff() and tree_id = any(public.my_tree_ids())))));

drop policy if exists "own profile or staff" on public.profiles;
create policy "own profile or staff" on public.profiles for select to authenticated
  using (id = auth.uid() or public.can_see_profile(id));
