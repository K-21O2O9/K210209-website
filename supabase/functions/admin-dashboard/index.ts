import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const PROJECT_URL = Deno.env.get("SUPABASE_URL")!;
const ORIGIN_PATTERN = /^https:\/\/[a-z0-9-]+\.k210209-studios\.workers\.dev$/i;

function keys() {
  const publishable = Deno.env.get("SUPABASE_PUBLISHABLE_KEYS");
  const secret = Deno.env.get("SUPABASE_SECRET_KEYS");
  const publishableKey = publishable ? JSON.parse(publishable).default : Deno.env.get("SUPABASE_ANON_KEY");
  const secretKey = secret ? JSON.parse(secret).default : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!PROJECT_URL || !publishableKey || !secretKey) throw new Error("Required Supabase function keys are not configured.");
  return { publishableKey, secretKey };
}

function response(body: unknown, status: number, origin: string | null) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  });
  if (origin && ORIGIN_PATTERN.test(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Headers", "authorization, x-client-info, apikey, content-type");
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  }
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers });
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("Origin");
  if (origin && !ORIGIN_PATTERN.test(origin)) return response({ error: "Origin not allowed." }, 403, null);
  if (request.method === "OPTIONS") return response({}, 204, origin);
  if (request.method !== "POST") return response({ error: "Method not allowed." }, 405, origin);

  try {
    const { publishableKey, secretKey } = keys();
    const authorization = request.headers.get("Authorization") || "";
    const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
    if (!token || token === publishableKey || token === Deno.env.get("SUPABASE_ANON_KEY")) {
      return response({ error: "Authentication required." }, 401, origin);
    }

    const authClient = createClient(PROJECT_URL, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !authData.user) return response({ error: "Invalid or expired session." }, 401, origin);

    const service = createClient(PROJECT_URL, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });

    const { data: roleData, error: roleError } = await service
      .from("admin_roles")
      .select("role")
      .eq("user_id", authData.user.id)
      .maybeSingle();

    if (roleError) throw roleError;
    if (roleData?.role !== "master") return response({ error: "Master administrator access required." }, 403, origin);

    const { data: rateAllowed, error: rateError } = await service.rpc("api_rate_limit", {
      p_scope: "admin",
      p_key_hash: await crypto.subtle.digest("SHA-256", new TextEncoder().encode(authData.user.id)).then((digest) =>
        Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("")
      ),
      p_window_seconds: 60,
      p_identity_limit: 30,
      p_global_limit: 500,
    });
    if (rateError) throw rateError;
    if (rateAllowed !== true) return response({ error: "Dashboard refresh limit reached. Retry shortly." }, 429, origin);

    const users = [];
    const pageSize = 1000;
    for (let page = 1; page <= 100; page++) {
      const { data, error } = await service.auth.admin.listUsers({ page, perPage: pageSize });
      if (error) throw error;
      const batch = data?.users || [];
      for (const user of batch) {
        users.push({
          id: user.id,
          email: user.email || null,
          name: user.user_metadata?.full_name || user.user_metadata?.name || "Anonymous",
          last_sign_in_at: user.last_sign_in_at || null,
        });
      }
      if (batch.length < pageSize) break;
    }

    const { data: adminRoles, error: adminRolesError } = await service
      .from("admin_roles")
      .select("user_id,role");
    if (adminRolesError) throw adminRolesError;

    const { data: presence, error: presenceError } = await service
      .from("site_presence")
      .select("session_id,user_id,last_seen,app_id,external_user_id,auth_source")
      .gte("last_seen", new Date(Date.now() - 90_000).toISOString())
      .order("last_seen", { ascending: false });

    if (presenceError) throw presenceError;

    const userMap = new Map(users.map((user) => [user.id, user]));
    const visitors = (presence || []).map((entry) => {
      const user = entry.user_id ? userMap.get(entry.user_id) : null;
      return {
        ...entry,
        email: user?.email || null,
        name: user?.name || null,
      };
    });

    return response({
      users: users.map(({ id, email, name }) => ({ id, email, name })),
      adminRoles: adminRoles || [],
      totalSignedIn: users.filter((user) => user.last_sign_in_at).length,
      visitors,
      generatedAt: new Date().toISOString(),
    }, 200, origin);
  } catch (error) {
    console.error("[admin-dashboard] Request failed:", error);
    return response({ error: "The administrator dashboard could not be loaded." }, 500, origin);
  }
});
