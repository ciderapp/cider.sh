import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function read(relativePath) {
  return readFileSync(join(root, relativePath), "utf8");
}

test("legal docs are prerendered and /legal redirects to privacy", () => {
  const routes = read("shared/legal-routes.ts");
  const config = read("nuxt.config.ts");
  const sitemap = read("server/api/__sitemap__/urls.ts");

  assert.match(routes, /\/legal\/privacy/);
  assert.match(routes, /\/legal\/conduct/);
  assert.match(routes, /\/legal\/bot-privacy/);
  assert.match(routes, /prerender:\s*true/);
  assert.match(routes, /redirect:\s*"\/legal\/privacy"/);

  assert.match(config, /legalRouteRules/);
  assert.match(config, /LEGAL_PRERENDER_PATHS/);
  assert.match(sitemap, /LEGAL_DOC_PATHS/);
  assert.match(routes, /LEGAL_I18N_PREFIXES/);
});

test("in-repo links to legal docs use /legal/privacy, /legal/conduct, or /legal/bot-privacy", () => {
  const footer = read("app/components/site/Footer.vue");
  const privacy = read("content/legal/privacy.md");
  const bot = read("content/legal/bot-privacy.md");
  const conductPointer = read("CODE_OF_CONDUCT.md");

  assert.match(footer, /to:\s*"\/legal\/privacy"/);
  assert.match(privacy, /\/legal\/bot-privacy/);
  assert.match(bot, /https:\/\/cider\.sh\/legal\/bot-privacy/);
  assert.match(conductPointer, /https:\/\/cider\.sh\/legal\/conduct/);
});
