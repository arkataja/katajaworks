/**
 * Builds and deploys to Cloudflare, refusing settings that must never reach production.
 *   npm run deploy
 */
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "../src/site.ts";

const ROOT = new URL("..", import.meta.url).pathname;
const run = (args: string[]) => {
  const r = spawnSync("npx", args, { stdio: "inherit", cwd: ROOT, shell: process.platform === "win32" });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

const vars = JSON.parse(readFileSync(join(ROOT, "wrangler.jsonc"), "utf8").replace(/^\s*\/\/.*$/gm, "")).vars ?? {};
const problems: string[] = [];
if (vars.EMAIL_MODE !== "resend") problems.push(`wrangler.jsonc: EMAIL_MODE is "${vars.EMAIL_MODE}", must be "resend" (console mode sends nothing)`);
for (const [key, value] of Object.entries({ "wrangler.jsonc EMAIL_FROM_ADDRESS": vars.EMAIL_FROM_ADDRESS, "src/site.ts url": site.url, "src/site.ts email": site.email })) {
  if (!value || /example\./.test(String(value))) problems.push(`${key} is a placeholder ("${value ?? ""}")`);
}
// Optional until the company is registered: the footer leaves the line out when it is unset.
if (!site.businessId) console.warn("Note: src/site.ts businessId (Y-tunnus) is not set; the footer shows none.");
if (problems.length) {
  console.error(`Not deploying:\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  process.exit(1);
}

run(["astro", "build"]);
run(["wrangler", "deploy", "--config", "dist/server/wrangler.json"]);
