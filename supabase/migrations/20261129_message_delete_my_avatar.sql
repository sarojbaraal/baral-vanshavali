-- (1) Admin can delete contact / problem messages (replies go with them). (2) my_avatar(): the signed-in member's own photo + gender,
-- so public pages (home, history) can draw the avatar picture instead of the first letter without loading the whole people list.
create or replace function public.delete_messages(p_ids uuid[]) returns integer
language plpgsql security definer set search_path = public as $$
declare n integer;
begin
  if not (public.is_admin() and public.mail_staff(auth.uid())) then raise exception 'एडमिनले मात्र मेट्न सक्छ'; end if;
  if coalesce(array_length(p_ids, 1), 0) = 0 or array_length(p_ids, 1) > 500 then raise exception 'अमान्य सूची'; end if;
  delete from site_messages where id = any(p_ids);
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.delete_messages(uuid[]) from public, anon;
grant execute on function public.delete_messages(uuid[]) to authenticated;

create or replace function public.my_avatar() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('photo_url', p.photo_url, 'gender', p.gender)
  from profiles pr join people p on p.id = pr.position_person_id
  where pr.id = auth.uid() and pr.suspended_at is null $$;
revoke all on function public.my_avatar() from public, anon;
grant execute on function public.my_avatar() to authenticated;
