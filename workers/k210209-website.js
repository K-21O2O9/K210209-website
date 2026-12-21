const SUPABASE_ORIGIN = "https://qzubciaxoknwddcfuzuj.supabase.co";
const WORKER_APP_ORIGINS = "https://*.k210209-studios.workers.dev";
const GAME_ISOLATION_ORIGIN = "https://k210209-game-isolation.k210209-studios.workers.dev";

const BASE_HEADERS = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
  "X-Permitted-Cross-Domain-Policies": "none",
  "X-Frame-Options": "SAMEORIGIN",
  "X-DNS-Prefetch-Control": "off",
  "X-Download-Options": "noopen"
};

const SITE_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' https: data: blob:",
  `connect-src 'self' ${SUPABASE_ORIGIN} wss://qzubciaxoknwddcfuzuj.supabase.co`,
  `frame-src 'self' https: ${WORKER_APP_ORIGINS} ${GAME_ISOLATION_ORIGIN} https://horizon-rush-v2.onrender.com https://drive.google.com`,
  "media-src 'self' https: data: blob:",
  `form-action 'self' ${SUPABASE_ORIGIN}`,
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests"
].join("; ");

const GAME_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com https://cdn.tailwindcss.com https://esm.sh",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com",
  "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com data:",
  "img-src 'self' https: data: blob:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://esm.sh",
  `frame-src 'self' ${WORKER_APP_ORIGINS} ${GAME_ISOLATION_ORIGIN}`,
  "media-src 'self' https: data: blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests"
].join("; ");

const LEGAL_CSP = [
  "default-src 'self'",
  "script-src 'none'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' https: data:",
  "connect-src 'none'",
  "frame-src 'none'",
  "form-action 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests"
].join("; ");

const SYLLABUS_FILES = new Set([
  "physics-Olevel-2026-2028.pdf",
  "maths-Olevel-2025-2027.pdf",
  "Addmaths-Olevel-2025-2027.pdf",
  "chemistry-Olevel-2026-2028.pdf",
  "biology-Olevel-2026-2028.pdf",
  "computer-Olevel-2026-2028.pdf"
]);

const GAME_PATHS = new Set([
  "/DWF1.html",
  "/Blood-bound.html",
  "/borrowed.html",
  "/horizon_rush.html",
  "/neon.html",
  "/beta/Forge3D.html",
  "/beta/Soniko.html"
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Proxy the approved syllabus PDFs through this site origin. GitHub Raw
    // sends anti-framing headers, so embedding its URL directly is blocked.
    // Keeping this allowlist prevents the endpoint becoming an open proxy.
    const syllabusFile = url.pathname.startsWith("/Syllabus/") ? url.pathname.slice("/Syllabus/".length) : "";
    if (syllabusFile && !syllabusFile.includes("/") && SYLLABUS_FILES.has(syllabusFile) && ["GET", "HEAD"].includes(request.method)) {
      const upstreamUrl = `https://raw.githubusercontent.com/K-21O2O9/K210209-website/main/Syllabus/${encodeURIComponent(syllabusFile)}`;
      const upstreamHeaders = new Headers();
      const range = request.headers.get("Range");
      if (range) upstreamHeaders.set("Range", range);
      const upstream = await fetch(upstreamUrl, { method: request.method, headers: upstreamHeaders });
      const pdfHeaders = new Headers({
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${syllabusFile}"`,
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
        "X-Content-Type-Options": "nosniff",
        "Accept-Ranges": "bytes"
      });
      for (const name of ["Content-Length", "Content-Range", "ETag", "Last-Modified"]) {
        const value = upstream.headers.get(name);
        if (value) pdfHeaders.set(name, value);
      }
      return new Response(request.method === "HEAD" ? null : upstream.body, {
        status: upstream.status,
        statusText: upstream.statusText,
        headers: pdfHeaders
      });
    }

    const response = await env.ASSETS.fetch(request);
    let body = response.body;

    // Keep the Scoundrel web edition discoverable even while static asset
    // propagation catches up after a repository update. This is idempotent:
    // the link is only inserted when the deployed asset bundle lacks it.
    if ((url.pathname === "/" || url.pathname === "/index.html") && response.ok) {
      let html = await response.text();
      if (!html.includes("https://scoundrel.k210209-studios.workers.dev")) {
        html = html.replace(
          '<a href="Scoundrel.apk" class="download-btn" download>Download APK</a>',
          '<a href="https://scoundrel.k210209-studios.workers.dev" class="download-btn">Play Web Version</a>\n            <a href="Scoundrel.apk" class="download-btn" download>Download APK</a>'
        );
      }
      body = html;
    }

    const headers = new Headers(response.headers);

    for (const [name, value] of Object.entries(BASE_HEADERS)) {
      headers.set(name, value);
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      headers.set("Content-Security-Policy", SITE_CSP);
      headers.set("Cache-Control", "no-store");
    } else if (url.pathname === "/legal.html") {
      headers.set("Content-Security-Policy", LEGAL_CSP);
      headers.set("X-Frame-Options", "DENY");
    } else if (GAME_PATHS.has(url.pathname)) {
      headers.set("Content-Security-Policy", GAME_CSP);
    }

    return new Response(body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};
