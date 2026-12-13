/**
 * K210209 Studios — free moderation email relay.
 *
 * Deploy as a Google Apps Script web app:
 *   Execute as: Me
 *   Who has access: Anyone
 *
 * This endpoint can ONLY email the fixed studio inbox. It has a global
 * daily cap and cooldown to reduce abuse. Do not add a client-supplied
 * recipient field or expose any Gmail credentials in website code.
 */

const STUDIO_INBOX = "k210209.studios@gmail.com";
const MAX_ALERTS_PER_DAY = 20;
const MIN_SECONDS_BETWEEN_ALERTS = 30;
const MAX_REQUEST_CHARS = 8192;

function doGet() {
  return jsonResponse({ ok: true, service: "K210209 Studios email relay" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) {
    return jsonResponse({ ok: false, error: "busy" });
  }

  try {
    const raw = e && e.postData && typeof e.postData.contents === "string" ? e.postData.contents : "{}";
    if (raw.length > MAX_REQUEST_CHARS) {
      return jsonResponse({ ok: false, error: "request_too_large" });
    }
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return jsonResponse({ ok: false, error: "invalid_request" });
    }

    if (!data || data.action !== "moderation-alert") {
      return jsonResponse({ ok: false, error: "unsupported_action" });
    }

    const now = Date.now();
    const props = PropertiesService.getScriptProperties();
    const dayKey = Utilities.formatDate(new Date(now), "UTC", "yyyy-MM-dd");
    const storedDay = props.getProperty("alert_day");
    let count = Number(props.getProperty("alert_count") || "0");

    if (storedDay !== dayKey) {
      count = 0;
      props.setProperty("alert_day", dayKey);
      props.setProperty("alert_count", "0");
    }

    const lastSent = Number(props.getProperty("last_sent_ms") || "0");
    if (now - lastSent < MIN_SECONDS_BETWEEN_ALERTS * 1000) {
      return jsonResponse({ ok: false, error: "cooldown" });
    }
    if (count >= MAX_ALERTS_PER_DAY) {
      return jsonResponse({ ok: false, error: "daily_limit" });
    }
    if (MailApp.getRemainingDailyQuota() < 1) {
      return jsonResponse({ ok: false, error: "gmail_quota_exhausted" });
    }

    const playerName = cleanText(data.playerName, 100) || "Unknown player";
    const playerEmail = cleanText(data.playerEmail, 254);
    const original = cleanText(data.originalMessage, 3000);
    const censored = cleanText(data.censoredMessage, 3000);

    if (!original) {
      return jsonResponse({ ok: false, error: "missing_message" });
    }

    const timestamp = new Date(now).toISOString();
    const subject = "[K210209 Studios] Automated moderation alert";
    const body = [
      "A forum message was flagged by the website moderation filter.",
      "",
      "Player: " + playerName,
      "Account email: " + (playerEmail || "Not available"),
      "Time (UTC): " + timestamp,
      "",
      "Original message:",
      original,
      "",
      "Filtered message:",
      censored || "[No filtered text supplied]"
    ].join("\n");

    const htmlBody = [
      "<h2>K210209 Studios — Moderation alert</h2>",
      "<p>A forum message was flagged by the website moderation filter.</p>",
      "<p><b>Player:</b> " + escapeHtml(playerName) + "<br>",
      "<b>Account email:</b> " + escapeHtml(playerEmail || "Not available") + "<br>",
      "<b>Time (UTC):</b> " + escapeHtml(timestamp) + "</p>",
      "<h3>Original message</h3><pre style=\"white-space:pre-wrap\">" + escapeHtml(original) + "</pre>",
      "<h3>Filtered message</h3><pre style=\"white-space:pre-wrap\">" + escapeHtml(censored || "[No filtered text supplied]") + "</pre>"
    ].join("");

    MailApp.sendEmail({
      to: STUDIO_INBOX,
      subject: subject,
      body: body,
      htmlBody: htmlBody,
      name: "K210209 Studios"
    });

    props.setProperty("alert_count", String(count + 1));
    props.setProperty("last_sent_ms", String(now));
    return jsonResponse({ ok: true });
  } catch (err) {
    console.error("K210209 email relay error: " + String(err && err.message || err));
    return jsonResponse({ ok: false, error: "send_failed" });
  } finally {
    lock.releaseLock();
  }
}

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, maxLength);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch];
  });
}

function jsonResponse(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
