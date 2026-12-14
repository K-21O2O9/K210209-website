create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create or replace function private.is_user_banned(p_user_id uuid)
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if p_user_id is distinct from (select auth.uid()) then
    return false;
  end if;
  return exists (
    select 1
    from public.user_restrictions ur
    where ur.user_id = p_user_id
      and ur.restriction_type = 'ban'
      and (ur.expires_at is null or ur.expires_at > now())
  );
end;
$$;

revoke all on function private.is_user_banned(uuid) from public, anon;
grant execute on function private.is_user_banned(uuid) to authenticated;

drop policy if exists deny_banned_accounts on public.forum_messages;
create policy deny_banned_accounts on public.forum_messages
  as restrictive for all to authenticated
  using (not private.is_user_banned((select auth.uid())))
  with check (not private.is_user_banned((select auth.uid())));

drop policy if exists deny_banned_accounts on public.game_ideas;
create policy deny_banned_accounts on public.game_ideas
  as restrictive for all to authenticated
  using (not private.is_user_banned((select auth.uid())))
  with check (not private.is_user_banned((select auth.uid())));

drop policy if exists deny_banned_accounts on public.admin_roles;
create policy deny_banned_accounts on public.admin_roles
  as restrictive for all to authenticated
  using (not private.is_user_banned((select auth.uid())))
  with check (not private.is_user_banned((select auth.uid())));

drop policy if exists deny_banned_accounts on public.user_restrictions;
create policy deny_banned_accounts on public.user_restrictions
  as restrictive for all to authenticated
  using (not private.is_user_banned((select auth.uid())))
  with check (not private.is_user_banned((select auth.uid())));

drop policy if exists deny_banned_accounts on storage.objects;
create policy deny_banned_accounts on storage.objects
  as restrictive for all to authenticated
  using (not private.is_user_banned((select auth.uid())))
  with check (not private.is_user_banned((select auth.uid())));
