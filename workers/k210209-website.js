export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    const headers = new Headers(response.headers);

    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()");
    headers.set("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    headers.set("X-Permitted-Cross-Domain-Policies", "none");

    if (url.pathname === "/" || url.pathname === "/index.html") {
      headers.set("Content-Security-Policy", [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' https: data: blob:",
        "connect-src 'self' https://qzubciaxoknwddcfuzuj.supabase.co wss://qzubciaxoknwddcfuzuj.supabase.co",
        "frame-src 'self' https://*.k210209-studios.workers.dev",
        "media-src 'self' https: data: blob:",
        "form-action 'self' https://qzubciaxoknwddcfuzuj.supabase.co",
        "object-src 'none'",
        "base-uri 'self'",
        "frame-ancestors 'self'",
        "upgrade-insecure-requests"
      ].join("; "));
    } else if (url.pathname === "/legal.html") {
      headers.set("Content-Security-Policy", [
        "default-src 'self'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' https: data:",
        "object-src 'none'",
        "base-uri 'self'",
        "frame-ancestors 'self'",
        "upgrade-insecure-requests"
      ].join("; "));
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
  }
};
