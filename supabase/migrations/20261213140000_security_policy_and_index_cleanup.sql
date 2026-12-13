BEGIN;

-- Support the site's existing account, moderation, and customer-care query paths.
CREATE INDEX IF NOT EXISTS forum_messages_user_id_idx
  ON public.forum_messages (user_id);
CREATE INDEX IF NOT EXISTS forum_messages_customer_created_idx
  ON public.forum_messages (customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS game_ideas_user_id_idx
  ON public.game_ideas (user_id);
CREATE INDEX IF NOT EXISTS game_ideas_approval_created_idx
  ON public.game_ideas (approved, created_at DESC);
CREATE INDEX IF NOT EXISTS user_restrictions_user_id_idx
  ON public.user_restrictions (user_id);

-- Keep self-service role visibility, but avoid re-evaluating auth.uid() per row.
DROP POLICY IF EXISTS "Admins can view admin_roles" ON public.admin_roles;
CREATE POLICY "Users can view their own admin role"
  ON public.admin_roles
  FOR SELECT
  TO authenticated
  USING (user_id = (SELECT auth.uid()));

-- Combine the public-approved and master-admin SELECT rules into one policy.
DROP POLICY IF EXISTS "Master admins can view all ideas" ON public.game_ideas;
DROP POLICY IF EXISTS "Public can view approved ideas" ON public.game_ideas;
CREATE POLICY "Public and master admins can view ideas"
  ON public.game_ideas
  FOR SELECT
  TO anon, authenticated
  USING (
    approved IS TRUE
    OR EXISTS (
      SELECT 1
      FROM public.admin_roles AS ar
      WHERE ar.user_id = (SELECT auth.uid())
        AND ar.role = 'master'
    )
  );

-- A user may read their own restrictions; admins may read/manage all.
DROP POLICY IF EXISTS "Admins manage restrictions" ON public.user_restrictions;
DROP POLICY IF EXISTS "Users see their own restrictions" ON public.user_restrictions;
CREATE POLICY "Users and admins can read restrictions"
  ON public.user_restrictions
  FOR SELECT
  TO authenticated
  USING (
    user_id = (SELECT auth.uid())
    OR EXISTS (
      SELECT 1
      FROM public.admin_roles AS ar
      WHERE ar.user_id = (SELECT auth.uid())
        AND ar.role IN ('admin', 'master')
    )
  );
CREATE POLICY "Admins can insert restrictions"
  ON public.user_restrictions
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.admin_roles AS ar
      WHERE ar.user_id = (SELECT auth.uid())
        AND ar.role IN ('admin', 'master')
    )
  );
CREATE POLICY "Admins can update restrictions"
  ON public.user_restrictions
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.admin_roles AS ar
      WHERE ar.user_id = (SELECT auth.uid())
        AND ar.role IN ('admin', 'master')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.admin_roles AS ar
      WHERE ar.user_id = (SELECT auth.uid())
        AND ar.role IN ('admin', 'master')
    )
  );
CREATE POLICY "Admins can delete restrictions"
  ON public.user_restrictions
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.admin_roles AS ar
      WHERE ar.user_id = (SELECT auth.uid())
        AND ar.role IN ('admin', 'master')
    )
  );

-- The moderation UI only changes the approved flag. Restrict the SQL privilege
-- to that one column; the existing RLS policy still requires a master admin.
REVOKE UPDATE ON TABLE public.game_ideas FROM PUBLIC, anon, authenticated;
REVOKE UPDATE (approved) ON TABLE public.game_ideas FROM PUBLIC, anon, authenticated;
GRANT UPDATE (approved) ON TABLE public.game_ideas TO authenticated;

COMMIT;
