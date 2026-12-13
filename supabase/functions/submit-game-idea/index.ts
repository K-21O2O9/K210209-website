import { createClient } from "npm:@supabase/supabase-js@2.120.0";

const PROJECT_URL = Deno.env.get("SUPABASE_URL")!;
const ORIGIN_PATTERN = /^https:\/\/[a-z0-9-]+\.k210209-studios\.workers\.dev$/i;

function getKeys() {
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
    const { publishableKey, secretKey } = getKeys();
    const rawBody = await request.text();
    if (rawBody.length > 6144) return reply({ error: "Request body is too large." }, 413, origin);
    const body = (() => { try { return JSON.parse(rawBody); } catch { return null; } })();
    const name = String(body?.user_name || "").trim();
    const idea = String(body?.idea || "").trim();

    if (name.length < 1 || name.length > 80) return reply({ error: "Name must be between 1 and 80 characters." }, 400, origin);
    if (idea.length < 1 || idea.length > 5000) return reply({ error: "Idea must be between 1 and 5,000 characters." }, 400, origin);

    let userId: string | null = null;
    const authorization = request.headers.get("Authorization") || "";
    const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
    if (token && token !== publishableKey && token !== Deno.env.get("SUPABASE_ANON_KEY")) {
      const authClient = createClient(PROJECT_URL, publishableKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      });
      const { data, error } = await authClient.auth.getUser(token);
      if (error || !data.user) return reply({ error: "Invalid or expired session." }, 401, origin);
      userId = data.user.id;
    }

    const service = createClient(PROJECT_URL, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const clientIp = request.headers.get("cf-connecting-ip") || "unknown";
    const ipHash = await sha256(clientIp);
    const { data: allowed, error: limitError } = await service.rpc("api_rate_limit", {
      p_scope: "ideas",
      p_key_hash: ipHash,
      p_window_seconds: 600,
      p_identity_limit: 3,
      p_global_limit: 250,
    });

    if (limitError) {
      console.error("[submit-game-idea] Rate-limit check failed:", limitError);
      return reply({ error: "Idea submission is temporarily unavailable." }, 503, origin);
    }
    if (allowed !== true) return reply({ error: "Submission limit reached. Please try again later." }, 429, origin);

    const { error } = await service.from("game_ideas").insert({
      user_id: userId,
      user_name: name,
      idea,
      approved: false,
    });
    if (error) {
      console.error("[submit-game-idea] Insert failed:", error);
      return reply({ error: "Your idea could not be submitted right now." }, 500, origin);
    }
    return reply({ ok: true }, 200, origin);
  } catch (error) {
    console.error("[submit-game-idea] Request failed:", error);
    return reply({ error: "Idea submission is temporarily unavailable." }, 503, origin);
  }
});
