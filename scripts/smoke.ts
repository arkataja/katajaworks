/**
 * Smoke test: runs the built site in the real Workers runtime (wrangler dev on dist/) and
 * requests every page in every language, then posts to the contact form.
 *   npm run build && npm run smoke      (or npm run verify)
 * Always EMAIL_MODE=console: nothing is sent.
 */
import { spawn } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { join } from "node:path";
import { LANGS, paths, STRINGS } from "../src/i18n.ts";
import { site } from "../src/site.ts";

const ROOT = new URL("..", import.meta.url).pathname;
const STATE = join(ROOT, ".wrangler", "smoke");
const PORT = 8795;
const base = `http://127.0.0.1:${PORT}`;
const config = join(ROOT, "dist", "server", "wrangler.json");
if (!existsSync(config)) throw new Error(`${config} missing – run npm run build first`);

rmSync(STATE, { recursive: true, force: true });
let output = "";
const proc = spawn(
  "npx",
  ["wrangler", "dev", "--config", config, "--port", String(PORT), "--ip", "127.0.0.1", "--persist-to", STATE,
    "--show-interactive-dev-session=false", "--var", "EMAIL_MODE:console"],
  { cwd: ROOT, shell: process.platform === "win32" },
);
proc.stdout!.on("data", (d) => (output += d));
proc.stderr!.on("data", (d) => (output += d));

const problems: string[] = [];
try {
  await waitForServer();

  // Pages: answer directly (no /en → /en/ redirect), in their language, with the switcher.
  for (const lang of LANGS) {
    for (const [page, path] of Object.entries(paths[lang])) {
      const r = await get(path);
      const label = `${path} (${page})`;
      if (r.status !== 200) problems.push(`${label}: ${r.status}, expected 200`);
      else {
        for (const text of [`<html lang="${lang}"`, `hreflang="fi" href="${site.url}${paths.fi[page as "home"]}"`, `href="${paths.en[page as "home"]}" lang="en"`]) {
          if (!r.body.includes(text)) problems.push(`${label}: does not contain ${text}`);
        }
      }
    }
    const home = await get(paths[lang].home);
    if (!home.body.includes(STRINGS[lang].form.send) || !home.body.includes('action="/contact"')) problems.push(`${paths[lang].home}: no contact form`);
  }
  for (const [path, status] of [["/tata-sivua-ei-ole", 404], ["/en/no-such-page", 404], ["/contact", 200], ["/contact?lang=en", 200]] as const) {
    const r = await get(path);
    if (r.status !== status) problems.push(`${path}: ${r.status}, expected ${status}`);
  }

  // The contact form: a filled honeypot looks sent but sends nothing, invalid input shows the
  // error, 3 messages are sent (logged) and the 4th within the minute is refused (CONTACT_LIMIT).
  const sentCount = () => output.split("[dev mode] Contact message").length - 1;
  const f = STRINGS.en.form;
  const post = async (fields: Record<string, string>) => {
    const res = await fetch(`${base}/contact`, {
      method: "POST",
      headers: { Origin: base, "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ lang: "en", name: "Savutesti", email: "smoke@example.fi", message: "Savutestin viesti.", ...fields }),
    });
    return { status: res.status, body: await res.text() };
  };
  const expect = (label: string, r: { status: number; body: string }, status: number, text: string) => {
    if (r.status !== status) problems.push(`POST /contact ${label}: ${r.status}, expected ${status}`);
    else if (!r.body.includes(text)) problems.push(`POST /contact ${label}: does not contain "${text}"`);
  };
  expect("(honeypot)", await post({ website: "http://spam.example" }), 200, f.sentTitle);
  expect("(bad email)", await post({ email: "ei-osoite" }), 400, f.emailError);
  expect("(no message)", await post({ message: "  " }), 400, f.messageError);
  await sleep(300);
  if (sentCount() !== 0) problems.push("POST /contact: the honeypot or an invalid form sent a message");
  for (let i = 1; i <= 3; i++) expect(`#${i}`, await post({}), 200, f.sentTitle);
  expect("#4 (limit)", await post({}), 429, f.tooMany);
  await sleep(300);
  if (sentCount() !== 3) problems.push(`POST /contact: ${sentCount()} messages sent, expected 3`);

  // Uncaught errors are logged by the Worker even when a page still answers.
  const errors = output.replace(/\x1b\[[0-9;]*m/g, "").split("\n").filter((l) => /\b(Error|✘)\b/.test(l));
  problems.push(...errors.slice(0, 5).map((l) => `worker log: ${l.trim()}`));
} catch (e) {
  problems.push((e as Error).message);
} finally {
  proc.kill();
}

if (problems.length) {
  console.error(`✗ smoke test\n${problems.map((p) => `    ${p}`).join("\n")}`);
  process.exit(1);
}
console.log("✓ smoke test passed");

async function get(path: string) {
  const res = await fetch(base + path, { redirect: "manual" });
  return { status: res.status, body: await res.text() };
}
function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
async function waitForServer() {
  for (let i = 0; i < 120; i++) {
    if (proc.exitCode !== null) throw new Error(`wrangler dev exited:\n${output}`);
    try {
      await fetch(`${base}/`, { redirect: "manual" });
      return;
    } catch {
      await sleep(250);
    }
  }
  throw new Error(`wrangler dev did not start in 30 s:\n${output}`);
}
