drop policy if exists "Admins can insert restrictions" on public.user_restrictions;
create policy "Admins can insert restrictions" on public.user_restrictions
for insert to authenticated
with check (
  exists (
    select 1 from public.admin_roles ar
    where ar.user_id = (select auth.uid())
      and ar.role in ('admin', 'master')
      and (restriction_type <> 'ban' or ar.role = 'master')
  )
);

drop policy if exists "Admins can delete restrictions" on public.user_restrictions;
create policy "Admins can delete restrictions" on public.user_restrictions
for delete to authenticated
using (
  exists (
    select 1 from public.admin_roles ar
    where ar.user_id = (select auth.uid())
      and ar.role in ('admin', 'master')
      and (restriction_type <> 'ban' or ar.role = 'master')
  )
);

drop policy if exists "Admins can update restrictions" on public.user_restrictions;
create policy "Admins can update restrictions" on public.user_restrictions
for update to authenticated
using (
  exists (
    select 1 from public.admin_roles ar
    where ar.user_id = (select auth.uid())
      and ar.role in ('admin', 'master')
      and (restriction_type <> 'ban' or ar.role = 'master')
  )
)
with check (
  exists (
    select 1 from public.admin_roles ar
    where ar.user_id = (select auth.uid())
      and ar.role in ('admin', 'master')
      and (restriction_type <> 'ban' or ar.role = 'master')
  )
);
