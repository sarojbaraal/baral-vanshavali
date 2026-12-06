-- Branch-admin plan, phase 2c: the per-person "set_*" RPCs check can_manage(person) (super admin, or admin of that person's tree)
-- instead of is_admin(). set_bio / resolve_bio_draft keep "own position person" as an alternative.
-- (set_person_privacy already goes through can_steward, which is tree-aware since 2a.)
do $mig$
declare d text; n text; r record;
begin
  for r in select * from (values
    ('public.admin_set_hidden(uuid,boolean)','if not is_admin() then raise exception ''admin मात्र''; end if;','if not public.can_manage(p_id) then raise exception ''अनुमति छैन''; end if;'),
    ('public.set_ai_summary(uuid,text,text[])','if not is_admin() then raise exception ''admin मात्र''; end if;','if not public.can_manage(pid) then raise exception ''अनुमति छैन''; end if;'),
    ('public.set_facebook(uuid,text)','if not is_admin() then raise exception ''admin मात्र''; end if;','if not public.can_manage(pid) then raise exception ''अनुमति छैन''; end if;'),
    ('public.set_marital_names(uuid,text,text)','if not is_admin() then raise exception ''admin मात्र''; end if;','if not public.can_manage(pid) then raise exception ''अनुमति छैन''; end if;'),
    ('public.set_bio(uuid,text)','if not (is_admin() or (mine is not null and mine = p_person)) then','if not (public.can_manage(p_person) or (mine is not null and mine = p_person)) then'),
    ('public.resolve_bio_draft(uuid,text)','if not (is_admin() or (mine is not null and mine = p_person)) then','if not (public.can_manage(p_person) or (mine is not null and mine = p_person)) then')
  ) v(fn, a, b) loop
    d := pg_get_functiondef(r.fn::regprocedure);
    n := replace(d, r.a, r.b);
    assert n <> d, r.fn || ': anchor not found';
    execute n;
  end loop;
end $mig$;
