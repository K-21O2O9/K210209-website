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

function jsonResponse(body: unknown, status: number, origin: string | null) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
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

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "HttpError";
  }
}

async function readJsonObject(request: Request, maxBytes: number): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") || "";
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    throw new HttpError(415, "Content-Type must be application/json.");
  }
  const declaredLength = request.headers.get("content-length");
  if (declaredLength !== null) {
    const length = Number(declaredLength);
    if (!Number.isFinite(length) || length < 0) throw new HttpError(400, "Invalid Content-Length.");
    if (length > maxBytes) throw new HttpError(413, "Request body is too large.");
  }
  if (!request.body) throw new HttpError(400, "Request body is required.");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel("Request body limit exceeded.").catch(() => {});
        throw new HttpError(413, "Request body is too large.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new HttpError(400, "Request body must contain valid JSON.");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new HttpError(400, "Request body must be a JSON object.");
  }
  return parsed as Record<string, unknown>;
}

function allowedOrigin(origin: string | null) {
  return !origin || ORIGIN_PATTERN.test(origin);
}

function bearerToken(request: Request) {
  return (request.headers.get("Authorization") || "").match(/^Bearer\s+(.+)$/i)?.[1] || null;
}

async function rateLimit(service: ReturnType<typeof createClient>, key: string, identityLimit: number) {
  const { data, error } = await service.rpc("api_rate_limit", {
    p_scope: "admin",
    p_key_hash: await sha256(key),
    p_window_seconds: 60,
    p_identity_limit: identityLimit,
    p_global_limit: 1000,
  });
  if (error) throw error;
  return data === true;
}


Deno.serve(async (request: Request) => {
  const origin = request.headers.get("Origin");
  if (!allowedOrigin(origin)) return jsonResponse({ error: "Origin not allowed." }, 403, null);
  if (request.method === "OPTIONS") return jsonResponse({}, 204, origin);
  if (request.method !== "POST") return jsonResponse({ error: "Method not allowed." }, 405, origin);

  try {
    const { publishableKey, secretKey } = getKeys();
    const service = createClient(PROJECT_URL, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const ipKey = request.headers.get("cf-connecting-ip") || "unknown";
    if (!await rateLimit(service, ipKey, 120)) {
      return jsonResponse({ error: "Too many requests. Retry shortly." }, 429, origin);
    }

    const token = bearerToken(request);
    if (!token || token === publishableKey || token === Deno.env.get("SUPABASE_ANON_KEY")) {
      return jsonResponse({ error: "Sign in to continue." }, 401, origin);
    }
    const authClient = createClient(PROJECT_URL, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !authData.user) {
      return jsonResponse({ error: "Invalid or expired session." }, 401, origin);
    }

    // Both verified studio-owner identities are permanent master administrators.
    // Repair their role row automatically so database RLS policies also recognize them.
    const ownerEmails = new Set(["kingk210209@gmail.com", "k210209.studios@gmail.com"]);
    const email = String(authData.user.email || "").trim().toLowerCase();
    let role: string | null = null;

    if (ownerEmails.has(email)) {
      const { error: upsertError } = await service
        .from("admin_roles")
        .upsert({ user_id: authData.user.id, role: "master" }, { onConflict: "user_id" });
      if (upsertError) throw upsertError;
      role = "master";
    } else {
      const { data, error } = await service
        .from("admin_roles")
        .select("role")
        .eq("user_id", authData.user.id)
        .maybeSingle();
      if (error) throw error;
      role = data?.role === "admin" || data?.role === "master" ? data.role : null;
    }
    if (!await rateLimit(service, authData.user.id, 60)) {
      return jsonResponse({ error: "Too many role checks. Retry shortly." }, 429, origin);
    }
    return jsonResponse({ role, isAdmin: role === "admin" || role === "master", isMaster: role === "master" }, 200, origin);
  } catch (error) {
    if (error instanceof HttpError) return jsonResponse({ error: error.message }, error.status, origin);
    console.error("[admin-role] Request failed:", error);
    return jsonResponse({ error: "Your account role could not be verified." }, 500, origin);
  }
});
