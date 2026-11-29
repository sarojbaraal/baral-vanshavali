-- Moderator sees every name (except people an admin has hidden). Contact details are unchanged: they still follow each
-- person's own privacy settings and the field rules, so only names / the tree shape open up.
do $$
declare d text;
begin
  d := pg_get_functiondef('public.vis_ids(profiles,uuid,text)'::regprocedure);
  d := replace(d, E'begin\n  vp :=', E'begin\n  if r = ''moderator'' then return array(select id from people where not hidden); end if;\n  vp :=');
  if d not like '%r = ''moderator''%' then raise exception 'vis_ids was not patched'; end if;
  execute d;
end $$;
