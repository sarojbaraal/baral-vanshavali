-- Audit SEC-16: an invite lasts 1 to 30 days (the app uses the 14-day default).
do $$
declare d text;
begin
  d := pg_get_functiondef('public.create_invite(uuid,text[],integer)'::regprocedure);
  d := replace(d, $a$  delete from invites where person_id = p_person and used_at is null;$a$,
    $b$  if p_days is null or p_days < 1 or p_days > 30 then raise exception 'अवधि १ देखि ३० दिनको हुनुपर्छ'; end if;
  delete from invites where person_id = p_person and used_at is null;$b$);
  if position('p_days > 30' in d) = 0 then raise exception 'create_invite definition changed; not applied'; end if;
  execute d;
end $$;
