import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const PROJECT_URL = Deno.env.get("SUPABASE_URL")!;
const ORIGIN_PATTERN = /^https:\/\/(?:[a-z0-9-]+\.k210209-studios\.workers\.dev|k210209-studios\.online)$/i;
const OWNER_EMAILS = new Set(["kingk210209@gmail.com", "k210209.studios@gmail.com"]);

function response(body: unknown, status: number, origin: string | null) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Vary": "Origin",
  });
  if (origin && ORIGIN_PATTERN.test(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Headers", "authorization, x-client-info, apikey, content-type");
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Max-Age", "600");
  }
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers });
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("Origin");
  if (origin && !ORIGIN_PATTERN.test(origin)) return response({ error: "Origin not allowed." }, 403, null);
  if (request.method === "OPTIONS") return response({}, 204, origin);
  if (request.method !== "POST") return response({ error: "Method not allowed." }, 405, origin);

  try {
    const publishable = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
    const secret = Deno.env.get("SUPABASE_SECRET_KEYS");
    const publishableKey = publishable ? JSON.parse(publishable).default : Deno.env.get("SUPABASE_ANON_KEY");
    const secretKey = secret ? JSON.parse(secret).default : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!PROJECT_URL || !publishableKey || !secretKey) throw new Error("Required Supabase function keys are not configured.");

    const token = (request.headers.get("Authorization") || "").match(/^Bearer\s+(.+)$/i)?.[1];
    if (!token || token === publishableKey || token === Deno.env.get("SUPABASE_ANON_KEY")) {
      return response({ error: "Authentication required." }, 401, origin);
    }

    const authClient = createClient(PROJECT_URL, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !authData.user) return response({ error: "Invalid or expired session." }, 401, origin);

    const callerEmail = String(authData.user.email || "").trim().toLowerCase();
    const isOwner = OWNER_EMAILS.has(callerEmail);
    const service = createClient(PROJECT_URL, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });

    let body: Record<string, unknown> = {};
    try {
      const raw = await request.text();
      if (raw.length > 12000) return response({ error: "Request is too large." }, 413, origin);
      body = raw ? JSON.parse(raw) : {};
    } catch {
      return response({ error: "Invalid JSON request." }, 400, origin);
    }

    const action = String(body.action || "");
    if (action === "status") {
      const { data, error } = await service
        .from("user_restrictions")
        .select("id")
        .eq("user_id", authData.user.id)
        .eq("restriction_type", "ban")
        .or("expires_at.is.null,expires_at.gt." + new Date().toISOString())
        .limit(1);
      if (error) throw error;
      return response({ banned: Boolean(data?.length), email: callerEmail }, 200, origin);
    }

    if (!isOwner) return response({ error: "Master administrator access required." }, 403, origin);
    if (action !== "ban" && action !== "unban") return response({ error: "Unsupported action." }, 400, origin);

    const targetId = String(body.userId || "");
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(targetId)) {
      return response({ error: "A valid account must be selected." }, 400, origin);
    }
    if (targetId === authData.user.id) return response({ error: "You cannot ban or unban your own administrator account." }, 400, origin);

    const { data: targetResult, error: targetError } = await service.auth.admin.getUserById(targetId);
    if (targetError || !targetResult?.user) return response({ error: "The selected account could not be found." }, 404, origin);
    const targetEmail = String(targetResult.user.email || "").trim().toLowerCase();
    if (OWNER_EMAILS.has(targetEmail)) return response({ error: "Studio master-owner accounts are protected." }, 403, origin);

    if (action === "ban") {
      const { error: clearError } = await service.from("user_restrictions")
        .delete().eq("user_id", targetId).eq("restriction_type", "ban");
      if (clearError) throw clearError;
      const { error: insertError } = await service.from("user_restrictions").insert({
        user_id: targetId, restriction_type: "ban", expires_at: null,
      });
      if (insertError) throw insertError;
      // Also stop future sign-ins at Supabase Auth. The database ban remains the
      // authoritative app-access check for any already-issued session.
      const { error: authBanError } = await service.auth.admin.updateUserById(targetId, { ban_duration: "876000h" });
      if (authBanError) throw authBanError;
      return response({ success: true, banned: true, email: targetEmail }, 200, origin);
    }

    // Remove the Auth sign-in ban first. If this fails, the database restriction
    // stays in place and the account remains blocked.
    const { error: authUnbanError } = await service.auth.admin.updateUserById(targetId, { ban_duration: "none" });
    if (authUnbanError) throw authUnbanError;
    const { error: removeError } = await service.from("user_restrictions")
      .delete().eq("user_id", targetId).eq("restriction_type", "ban");
    if (removeError) throw removeError;
    return response({ success: true, banned: false, email: targetEmail }, 200, origin);
  } catch (error) {
    console.error("[account-restrictions] Request failed:", error);
    return response({ error: "The account restriction request could not be completed." }, 500, request.headers.get("Origin"));
  }
});
