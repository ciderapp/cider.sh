/**
 * Legal docs are markdown under content/legal and a catch-all page.
 * Cloudflare Pages serves them from the worker unless they are prerendered.
 * @nuxt/content queryContent does not find those docs at worker runtime, so
 * the page throws "Legal document not found" (HTTP 404). Bake the HTML at
 * build time, the same way /about is baked.
 *
 * i18n uses prefix_except_default, so /es/legal/privacy is a real URL.
 * Footer NuxtLinks pick up that prefix. Prerender those too.
 */
export const LEGAL_I18N_PREFIXES = [
  "es",
  "fr",
  "de",
  "ja",
  "ko",
  "zh",
  "ru",
  "it",
  "tr",
  "pl",
  "nl",
] as const;

export const LEGAL_DOC_PATHS = [
  "/legal/privacy",
  "/legal/conduct",
  "/legal/bot-privacy",
] as const;

export const LEGAL_PRERENDER_PATHS = [
  ...LEGAL_DOC_PATHS,
  ...LEGAL_I18N_PREFIXES.flatMap((code) =>
    LEGAL_DOC_PATHS.map((docPath) => `/${code}${docPath}`),
  ),
];

export const legalRouteRules: Record<string, { redirect: string } | { prerender: true }> = {
  "/legal": { redirect: "/legal/privacy" },
};

for (const docPath of LEGAL_PRERENDER_PATHS) {
  legalRouteRules[docPath] = { prerender: true };
}
