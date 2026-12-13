const UPSTREAM = "https://k210209-website.k210209-studios.workers.dev";
const GAME_PAGES = new Set([
  "/DWF1.html",
  "/Blood-bound.html",
  "/borrowed.html",
  "/horizon_rush.html",
  "/neon.html",
]);

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cache-Control": "no-store",
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
    "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com data:",
    "img-src 'self' https: data: blob:",
    "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
    "media-src 'self' https: data: blob:",
    "frame-src 'self' https://*.k210209-studios.workers.dev",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors https://k210209-website.k210209-studios.workers.dev",
    "upgrade-insecure-requests"
  ].join("; ")
};

const STATE_BOOTSTRAP = `<script>
(() => {
  try {
    const match = location.hash.match(/(?:^#|&)__k210209_state=([A-Za-z0-9_-]+)/);
    if (!match) return;
    const token = match[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = token + "=".repeat((4 - token.length % 4) % 4);
    const bytes = Uint8Array.from(atob(padded), character => character.charCodeAt(0));
    const data = JSON.parse(new TextDecoder().decode(bytes));
    const file = location.pathname.split("/").pop();
    const allowed = file === "DWF1.html"
      ? new Set(["dimWarfareBest_v6.1", "dimWarfareSkins_v6.1", "dimWarfareEquip_v6.1", "dimWarfareUsername"])
      : file === "Blood-bound.html"
        ? new Set(["bb_loadout", "sb_url", "sb_key"])
        : new Set();
    for (const [key, value] of Object.entries(data || {})) {
      const permitted = allowed.has(key) || (file === "Blood-bound.html" && key.startsWith("sim_event_"));
      if (permitted && typeof value === "string" && value.length <= 12000) {
        localStorage.setItem(key, value);
      }
    }
    history.replaceState(null, "", location.pathname + location.search);
  } catch (error) {
    console.warn("[K210209 game isolation] Progress migration skipped:", error);
  }
})();
</script>`;

function withHeaders(response, extra = {}) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  for (const [name, value] of Object.entries(extra)) headers.set(name, value);
  headers.delete("X-Frame-Options");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") {
      return withHeaders(new Response("Method not allowed", { status: 405 }), {
        "Allow": "GET, HEAD"
      });
    }

    if (!GAME_PAGES.has(url.pathname)) {
      return withHeaders(new Response("Not found", { status: 404 }));
    }

    const upstreamUrl = new URL(url.pathname, UPSTREAM);
    let upstream;
    try {
      upstream = await fetch(upstreamUrl.toString(), {
        method: request.method,
        headers: { "Accept": "text/html" },
        redirect: "manual"
      });
    } catch (error) {
      console.error("[K210209 game isolation] Upstream request failed:", error);
      return withHeaders(new Response("Game temporarily unavailable", { status: 502 }));
    }

    if (!upstream.ok) {
      return withHeaders(new Response("Game unavailable", { status: upstream.status }));
    }

    if (request.method === "HEAD") return withHeaders(new Response(null, { status: 200 }));

    let html = await upstream.text();
    if (!/<head(?:\s[^>]*)?>/i.test(html) || !/<\/head>/i.test(html)) {
      return withHeaders(new Response("Game document could not be safely initialized", { status: 502 }));
    }

    if (url.pathname === "/DWF1.html" || url.pathname === "/Blood-bound.html") {
      html = html.replace(/<head((?:\s[^>]*)?)>/i, (_match, attributes) => `<head${attributes}>${STATE_BOOTSTRAP}`);
    }

    const headers = new Headers(upstream.headers);
    headers.set("Content-Type", "text/html; charset=utf-8");
    const response = new Response(html, { status: 200, headers });
    return withHeaders(response);
  }
};
