import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const privacy = readFileSync(join(root, "content/legal/privacy.md"), "utf8");
const bot = readFileSync(join(root, "content/legal/bot-privacy.md"), "utf8");

test("privacy copy has no em dashes", () => {
  assert.doesNotMatch(privacy, /\u2014/);
  assert.doesNotMatch(bot, /\u2014/);
});

test("Saki sections stay public-facing: hosted language model, starboard, no Saki-ML or Ollama", () => {
  assert.match(bot, /language model hosted on computers Cider controls/);
  assert.match(bot, /starboard/i);
  assert.doesNotMatch(privacy, /Saki-ML/i);
  assert.doesNotMatch(privacy, /Ollama/i);
  assert.doesNotMatch(bot, /Saki-ML/i);
  assert.doesNotMatch(bot, /Ollama/i);
});

test("product privacy names store categories, Stripe, and processors without internals", () => {
  assert.match(privacy, /our store/);
  assert.match(privacy, /Stripe/);
  assert.match(privacy, /email/i);
  assert.match(privacy, /license/i);
  assert.match(privacy, /Resend/);
  assert.match(privacy, /Cloudflare/);
  assert.doesNotMatch(privacy, /CloudFront/);
  assert.doesNotMatch(privacy, /\bRise\b/);
  assert.doesNotMatch(privacy, /Taproom/);
});

test("learn-more FAQ does not claim a no-data-collection policy", () => {
  const learnMore = readFileSync(join(root, "app/pages/learn-more.vue"), "utf8");
  assert.doesNotMatch(learnMore, /strict no data collection/i);
  assert.match(learnMore, /\/legal\/privacy/);
});

test("legal pages use support@cider.sh and do not mention privacy@cider.sh", () => {
  assert.match(privacy, /support@cider\.sh/);
  assert.match(bot, /support@cider\.sh/);
  assert.doesNotMatch(privacy, /privacy@cider\.sh/);
  assert.doesNotMatch(bot, /privacy@cider\.sh/);
});
