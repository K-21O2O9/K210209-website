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

function reply(body: unknown, status: number, origin: string | null) {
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

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("Origin");
  if (origin && !ORIGIN_PATTERN.test(origin)) return reply({ error: "Origin not allowed." }, 403, null);
  if (request.method === "OPTIONS") return reply({}, 204, origin);
  if (request.method !== "POST") return reply({ error: "Method not allowed." }, 405, origin);

  try {
    const { publishableKey, secretKey } = keys();
    const token = (request.headers.get("Authorization") || "").match(/^Bearer\s+(.+)$/i)?.[1];
    if (!token || token === publishableKey || token === Deno.env.get("SUPABASE_ANON_KEY")) {
      return reply({ error: "Sign in to continue." }, 401, origin);
    }

    const authClient = createClient(PROJECT_URL, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !authData.user) return reply({ error: "Invalid or expired session." }, 401, origin);

    const service = createClient(PROJECT_URL, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data, error } = await service
      .from("admin_roles")
      .select("role")
      .eq("user_id", authData.user.id)
      .maybeSingle();

    if (error) throw error;
    const role = data?.role === "master" || data?.role === "admin" ? data.role : null;

    const { data: allowed, error: limitError } = await service.rpc("api_rate_limit", {
      p_scope: "admin",
      p_key_hash: await sha256(authData.user.id),
      p_window_seconds: 60,
      p_identity_limit: 60,
      p_global_limit: 1000,
    });
    if (limitError) throw limitError;
    if (allowed !== true) return reply({ error: "Too many role checks. Retry shortly." }, 429, origin);

    return reply({ role, isAdmin: role === "admin" || role === "master", isMaster: role === "master" }, 200, origin);
  } catch (error) {
    console.error("[admin-role] Request failed:", error);
    return reply({ error: "Your account role could not be verified." }, 500, origin);
  }
});
