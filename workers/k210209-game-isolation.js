const UPSTREAM = "https://raw.githubusercontent.com/K-21O2O9/K210209-website/main/";
const MAX_HTML_BYTES = 2 * 1024 * 1024;
const GAME_PAGES = new Set([
  "/DWF1.html",
  "/Blood-bound.html",
  "/borrowed.html",
  "/horizon_rush.html",
  "/neon.html",
]);

// Only public static assets required by the games may be proxied.
const GAME_ASSET_PATH = /\.(?:css|js|mjs|json|map|wasm|png|jpe?g|gif|webp|avif|svg|ico|mp3|wav|ogg|m4a|mp4|webm|woff2?|ttf|otf|glb|gltf|bin|txt|xml|webmanifest|ktx2|basis|hdr|exr|obj|mtl|fbx)$/i;

const SECURITY_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
  "X-Permitted-Cross-Domain-Policies": "none",
  "X-DNS-Prefetch-Control": "off",
  "Cache-Control": "no-store",
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com https://esm.sh",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
    "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com data:",
    "img-src 'self' https: data: blob:",
    "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://esm.sh",
    "media-src 'self' https: data: blob:",
    "frame-src 'self' https://*.k210209-studios.workers.dev",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors https://k210209-studios.online https://www.k210209-studios.online https://k210209-website.k210209-studios.workers.dev",
    "upgrade-insecure-requests"
  ].join("; ")
};

const STATE_BOOTSTRAP = `<script>
(() => {
  try {
    const hash = location.hash;
    if (!hash || hash.length > 90000) return;
    const match = hash.match(/(?:^#|&)__k210209_state=([A-Za-z0-9_-]+)/);
    if (!match || match[1].length > 88000) return;

    const token = match[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = token + "=".repeat((4 - token.length % 4) % 4);
    const bytes = Uint8Array.from(atob(padded), character => character.charCodeAt(0));
    if (bytes.byteLength > 65536) return;

    const data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (!data || typeof data !== "object" || Array.isArray(data)) return;
    const entries = Object.entries(data);
    if (entries.length > 50) return;

    const file = location.pathname.split("/").pop();
    const allowed = file === "DWF1.html"
      ? new Set(["dimWarfareBest_v6.1", "dimWarfareSkins_v6.1", "dimWarfareEquip_v6.1", "dimWarfareUsername"])
      : file === "Blood-bound.html"
        ? new Set(["bb_loadout"])
        : new Set();

    for (const [key, value] of entries) {
      if (typeof key !== "string" || key.length > 100 || typeof value !== "string" || value.length > 12000) continue;
      const permitted = allowed.has(key) ||
        (file === "Blood-bound.html" && /^sim_event_[A-Za-z0-9_-]{1,64}$/.test(key));
      if (permitted) localStorage.setItem(key, value);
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
  // These game documents are intentionally embedded by the studio website.
  headers.delete("X-Frame-Options");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
}

async function readLimitedHtml(response) {
  const declaredLength = Number(response.headers.get("content-length") || 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_HTML_BYTES) {
    throw new Error("Upstream HTML exceeds the size limit.");
  }
  if (!response.body) return "";

  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_HTML_BYTES) {
        await reader.cancel("HTML response exceeded the size limit.");
        throw new Error("Upstream HTML exceeds the size limit.");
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
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") {
      return withHeaders(new Response("Method not allowed", { status: 405 }), {
        "Allow": "GET, HEAD"
      });
    }

    const isGamePage = GAME_PAGES.has(url.pathname);
    const isSafeGameAsset = GAME_ASSET_PATH.test(url.pathname) &&
      !url.pathname.split("/").some(segment => !segment || segment.startsWith("."));

    if (!isGamePage && !isSafeGameAsset) {
      return withHeaders(new Response("Not found", { status: 404 }));
    }

    // Fetch immutable game source directly from GitHub. Fetching the public
    // site domain from a Worker in the same zone can recurse through the
    // website Worker or inherit redirects and access rules.
    const upstreamUrl = new URL(url.pathname.replace(/^\\/+/, ""), UPSTREAM);
    upstreamUrl.search = url.search;
    const forwardedHeaders = new Headers();
    const accept = request.headers.get("accept");
    const range = request.headers.get("range");
    if (accept) forwardedHeaders.set("Accept", accept);
    if (range) forwardedHeaders.set("Range", range);

    let upstream;
    try {
      upstream = await fetch(upstreamUrl.toString(), {
        method: request.method,
        headers: forwardedHeaders,
        redirect: "follow",
        signal: AbortSignal.timeout(12000)
      });
    } catch (error) {
      console.error("[K210209 game isolation] Upstream request failed:", error);
      return withHeaders(new Response("Game temporarily unavailable", { status: 502 }));
    }

    if (!upstream.ok) {
      console.error("[K210209 game isolation] Upstream returned:", upstream.status, upstreamUrl.pathname);
      return withHeaders(new Response("Game source unavailable", { status: upstream.status }));
    }

    if (!isGamePage) {
      // Preserve the original MIME type and byte stream for relative assets.
      return withHeaders(new Response(upstream.body, {
        status: upstream.status,
        statusText: upstream.statusText,
        headers: upstream.headers
      }));
    }

    const contentType = upstream.headers.get("content-type") || "";
    if (!/^text\\/(?:html|plain)(?:\\s*;|$)/i.test(contentType)) {
      return withHeaders(new Response("Unexpected game document type", { status: 502 }));
    }

    if (request.method === "HEAD") {
      return withHeaders(new Response(null, {
        status: upstream.status,
        headers: { "Content-Type": "text/html; charset=utf-8" }
      }));
    }

    let html;
    try {
      html = await readLimitedHtml(upstream);
    } catch (error) {
      console.error("[K210209 game isolation] Upstream document rejected:", error);
      return withHeaders(new Response("Game document is too large or invalid.", { status: 502 }));
    }

    if (!/<head(?:\\s[^>]*)?>/i.test(html) || !/<\\/head>/i.test(html)) {
      return withHeaders(new Response("Game document could not be safely initialized", { status: 502 }));
    }

    if (url.pathname === "/DWF1.html" || url.pathname === "/Blood-bound.html") {
      html = html.replace(/<head((?:\\s[^>]*)?)>/i, (_match, attributes) => `<head${attributes}>${STATE_BOOTSTRAP}`);
    }

    const response = new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" }
    });
    return withHeaders(response);
  }
};
