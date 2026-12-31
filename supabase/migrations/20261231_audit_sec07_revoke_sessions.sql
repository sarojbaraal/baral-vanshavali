-- Audit SEC-07 (partial): suspending an account also ends its signed-in sessions at once.
-- The ban (banned_until) already stops sign-in and token refresh; deleting the sessions also makes auth.getUser() fail for edge functions.
-- Not covered: an access token already issued stays valid for PostgREST until it expires (see the Auth "JWT expiry" setting).
create or replace function public.admin_suspend_user(p_user uuid, p_suspend boolean) returns void
language plpgsql security definer set search_path to 'public', 'auth' as $$
begin
  if not is_admin() then raise exception 'अनुमति छैन'; end if;
  if p_user = auth.uid() then raise exception 'आफैंलाई निलम्बन गर्न मिल्दैन'; end if;
  update profiles set suspended_at = case when p_suspend then now() end where id = p_user;
  -- a suspended account also cannot sign in again or refresh its session
  update auth.users set banned_until = case when p_suspend then 'infinity'::timestamptz end where id = p_user;
  -- and its signed-in sessions end now (their refresh tokens go with them); lifting the suspension needs a fresh sign-in
  if p_suspend then delete from auth.sessions where user_id = p_user; end if;
end $$;
