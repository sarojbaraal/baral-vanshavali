-- मूलथलो as a tree: a place can come "from" any earlier place (one place → many branches). Null parent = follows the previous place in order.
alter table public.heritage_places add column if not exists parent_id uuid references public.heritage_places(id) on delete set null;
-- get_heritage_places now returns 'parent'; admin_save_heritage_place takes p_parent (see applied migration heritage_parent)
