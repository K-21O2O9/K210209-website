const ORIGIN_PATTERN = /^https:\/\/(?:[a-z0-9-]+\.)?k210209-studios\.online$|^https:\/\/[a-z0-9-]+\.k210209-studios\.workers\.dev$/i;
function response(body: unknown, status: number, origin: string | null) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Vary": "Origin"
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
  // Presence collection has been intentionally disabled. Keep legacy clients compatible
  // without persisting session, account, IP, or activity data.
  return response({ ok: true, tracking: false }, 200, origin);
});
