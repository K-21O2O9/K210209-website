(() => {
  "use strict";
  if (window.__K210209_ECOSYSTEM_PRESENCE__) return;
  window.__K210209_ECOSYSTEM_PRESENCE__ = true;

  const script = document.currentScript;
  const appId = String(script?.dataset?.app || "").trim().toLowerCase();
  if (!appId || !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(appId)) return;

  const SUPABASE_URL = "https://qzubciaxoknwddcfuzuj.supabase.co";
  const SUPABASE_KEY = "sb_publishable_hsbz2xf7ODsb36VNb-gJ-w__22nrY4r";
  const storageKey = "k210209_ecosystem_presence_" + appId;
  let sessionId = "";

  try {
    sessionId = localStorage.getItem(storageKey) || "";
    if (!sessionId) {
      sessionId = (crypto.randomUUID ? crypto.randomUUID() : "v-" + Date.now() + "-" + Math.random().toString(36).slice(2));
      localStorage.setItem(storageKey, sessionId);
    }
  } catch (_) {
    sessionId = "v-" + Date.now() + "-" + Math.random().toString(36).slice(2);
  }

  let inFlight = false;
  async function heartbeat() {
    if (inFlight || document.visibilityState !== "visible") return;
    inFlight = true;
    try {
      const response = await fetch(SUPABASE_URL + "/rest/v1/rpc/site_presence_ping", {
        method: "POST",
        headers: {
          "apikey": SUPABASE_KEY,
          "Authorization": "Bearer " + SUPABASE_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ p_session_id: sessionId, p_app_id: appId }),
        cache: "no-store",
        keepalive: true
      });
      if (!response.ok) console.warn("[K210209 presence] Heartbeat rejected:", response.status);
    } catch (error) {
      console.warn("[K210209 presence] Heartbeat unavailable:", error?.message || error);
    } finally {
      inFlight = false;
    }
  }

  heartbeat();
  const timer = window.setInterval(heartbeat, 25000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") heartbeat();
  });
  window.addEventListener("pagehide", () => window.clearInterval(timer), { once: true });
})();