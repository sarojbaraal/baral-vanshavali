-- people.tree_id / people.copied_from were added without being classified (found by supabase/tests/privacy_coverage.sql).
-- tree_id is harmless and the app needs it for the tree switcher -> public. copied_from is internal bookkeeping -> admin only.
create or replace function public.people_public_cols() returns text[]
language sql immutable set search_path to 'public' as $$
  select array['id','name','gender','father_id','mother_id','spouse_id','more_spouse_ids','is_living','birth_bs','birth_exact','birth_time','birth_place','death_bs','death_exact','death_place','death_tithi','death_reason','marriage_bs','marriage_exact','divorce_bs','divorce_exact','marital_status','maiden_name','married_name','education','occupation','organization','facebook','photo_url','ai_summary','ai_tags','bio','bio_ai','bio_at','highlights','created_at','tree_id'] $$;
create or replace function public.people_admin_cols() returns text[]
language sql immutable set search_path to 'public' as $$
  select array['hidden','copied_from'] $$;
