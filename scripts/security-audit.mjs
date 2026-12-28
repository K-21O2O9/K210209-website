import assert from "node:assert/strict";
import { readdir, readFile, writeFile, unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else files.push(path);
  }
  return files;
}

async function read(path) {
  return readFile(join(root, path), "utf8");
}

const headers = await read("_headers");
const siteWorker = await read("workers/k210209-website.js");
const gameWorker = await read("workers/k210209-game-isolation.js");
const index = await read("index.html");
const emailRelay = await read("email/Code.gs");
const adminDashboard = await read("supabase/functions/admin-dashboard/index.ts");
const adminRole = await read("supabase/functions/admin-role/index.ts");
const sitePresence = await read("supabase/functions/site-presence/index.ts");
const submitIdea = await read("supabase/functions/submit-game-idea/index.ts");
const databaseHardening = await read("supabase/migrations/20261213125145_security_policy_and_index_cleanup.sql");

assert.match(headers, /Strict-Transport-Security/);
assert.match(headers, /X-Content-Type-Options: nosniff/);
assert.match(headers, /Referrer-Policy: strict-origin-when-cross-origin/);
assert.match(headers, /Permissions-Policy:/);
assert.match(headers, /Cross-Origin-Resource-Policy: same-site/);
assert.match(headers, /Origin-Agent-Cluster: \\?1/);
assert.match(headers, /object-src 'none'/);
assert.doesNotMatch(headers, /unsafe-eval/);

assert.match(siteWorker, /Content-Security-Policy/);
assert.match(siteWorker, /X-Content-Type-Options/);
assert.match(siteWorker, /X-Frame-Options/);
assert.match(siteWorker, /https:\/\/esm\.sh/);
assert.match(siteWorker, /GAME_ISOLATION_ORIGIN/);
assert.match(siteWorker, /frame-src.*GAME_ISOLATION_ORIGIN/);
assert.ok(siteWorker.includes('GAME_ISOLATION_ORIGIN = "https://k210209-game-isolation.k210209-studios.workers.dev"'));
assert.doesNotMatch(siteWorker, /k210209identity/);
assert.match(gameWorker, /frame-ancestors.*k210209-website\.k210209-studios\.workers\.dev/);

assert.match(gameWorker, /const MAX_HTML_BYTES = 2 \* 1024 \* 1024/);
assert.match(gameWorker, /AbortSignal\.timeout\(12000\)/);
assert.match(gameWorker, /reader\.read\(\)/);
assert.match(gameWorker, /entries\.length > 50/);
assert.match(gameWorker, /new TextDecoder\("utf-8", \{ fatal: true \}\)/);
assert.match(gameWorker, /https:\/\/esm\.sh/);
assert.ok(gameWorker.includes('https://raw.githubusercontent.com/K-21O2O9/K210209-website/main/'));
assert.match(gameWorker, /GAME_ASSET_PATH/);
assert.match(gameWorker, /redirect: "follow"/);
assert.match(gameWorker, /if \(!isGamePage\)/);
assert.ok(!gameWorker.includes('const UPSTREAM = "https://k210209-studios.online"'));

assert.match(index, /if \(!GLOBAL_USER \|\| !isMasterAdmin\(GLOBAL_USER\.id\)\)/);
assert.match(index, /data-approve-idea/);
assert.match(index, /approveAdminGameIdea\(button\.dataset\.approveIdea\)/);
assert.doesNotMatch(index, /onclick=["\'](?:approve|reject)GameIdea/);
assert.match(index, /trustedStudioWorker/);
assert.ok(index.includes('GAME_ISOLATION_ORIGIN = "https://k210209-game-isolation.k210209-studios.workers.dev"'));
assert.match(index, /LOCAL_GAME_PATHS\.has\(requestedUrl\.pathname\)/);
assert.match(index, /function switchView\(viewName, pushState = true\)/);
assert.ok(index.includes('if (!GLOBAL_USER && !["home", "about", "profile", "demo"].includes(viewName))'));
assert.ok(index.includes('if (GLOBAL_USER && viewName === "demo") viewName = "home";'));
assert.match(index, /function syncDemoExperience\(user\)/);
assert.match(index, /function sanitizeTutorialHTML\(sourceHTML\)/);
assert.match(index, /sanitizeTutorialHTML\(tutorialHTML\)/);
assert.match(index, /parsed\.querySelectorAll\("script, iframe, object, embed, base, meta, link, form, input, button, style, svg, math"\)/);
assert.doesNotMatch(index, /window\.GLOBAL_USER/);
assert.match(index, /const allowed=!!currentUser/);
assert.ok(index.includes('Explore Demo'));
assert.match(index, /collectLocalGameState\(/);
assert.match(index, /encodeGameState\(/);
assert.match(index, /sandbox="allow-scripts allow-same-origin/);
assert.doesNotMatch(gameWorker, /new Set\(\["bb_loadout", "sb_url", "sb_key"\]\)/);
assert.match(index, /endsWith\("/);

assert.match(emailRelay, /MAX_REQUEST_CHARS = 8192/);
assert.match(emailRelay, /typeof value !== "string"/);
assert.match(emailRelay, /const STUDIO_INBOX = "k210209\.studios@gmail\.com"/);
assert.doesNotMatch(emailRelay, /data\.to\b|data\.recipient\b/);

const allFiles = await walk(root);
const htmlFiles = allFiles.filter((path) => path.toLowerCase().endsWith(".html"));
let checkedScripts = 0;
let counter = 0;

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map(match => match[0]);
  for (const tag of imageTags) assert.match(tag, /\balt\s*=/i, `Image without alt text in ${relative(root, file)}: ${tag}`);
  const newTabLinks = [...html.matchAll(/<a\b[^>]*\btarget\s*=\s*["']_blank["'][^>]*>/gi)].map(match => match[0]);
  for (const tag of newTabLinks) assert.match(tag, /\brel\s*=\s*["'][^"']*(?:noopener|noreferrer)/i, `Unsafe new-tab link in ${relative(root, file)}: ${tag}`);
  const frames = [...html.matchAll(/<iframe\b[^>]*>/gi)].map(match => match[0]);
  for (const tag of frames) assert.match(tag, /\btitle\s*=/i, `Iframe without title in ${relative(root, file)}: ${tag}`);
  const scripts = html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi);
  for (const match of scripts) {
    const attrs = match[1] || "";
    if (/\bsrc\s*=/.test(attrs) || /type\s*=\s*["'](?:importmap|application\/json|application\/ld\+json)["']/i.test(attrs)) continue;
    const extension = /type\s*=\s*["']module["']/i.test(attrs) ? ".mjs" : ".js";
    const tempPath = join(tmpdir(), `k210209-inline-${process.pid}-${counter++}${extension}`);
    try {
      await writeFile(tempPath, match[2], "utf8");
      const result = spawnSync(process.execPath, ["--check", tempPath], { encoding: "utf8" });
      assert.equal(result.status, 0, `JavaScript syntax error in ${relative(root, file)}: ${result.stderr || result.stdout}`);
      checkedScripts++;
    } finally {
      await unlink(tempPath).catch(() => {});
    }
  }
}

const workerCheck = spawnSync(process.execPath, ["--check", join(root, "workers/k210209-game-isolation.js")], { encoding: "utf8" });
assert.equal(workerCheck.status, 0, `Game isolation Worker syntax error: ${workerCheck.stderr || workerCheck.stdout}`);
console.log(`Security audit passed. Checked ${htmlFiles.length} HTML documents, ${checkedScripts} inline scripts, image alt text, iframe titles, external-link isolation, security headers, and the isolation Worker.`);
