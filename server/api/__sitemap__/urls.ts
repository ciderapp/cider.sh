import { serverQueryContent } from "#content/server";
import { LEGAL_DOC_PATHS } from "../../../shared/legal-routes";

type SitemapUrlEntry = {
  loc: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
};

function realLastmod(value: unknown): string | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value === "number" && Number.isFinite(value) && value > 0) {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
  }
  if (typeof value === "string" && value.trim()) {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
  }
  return undefined;
}

export default defineSitemapEventHandler(async (e) => {
  const urls: SitemapUrlEntry[] = [];

  // Always emit legal docs. serverQueryContent fails on the Cloudflare Pages
  // worker (same gap that 404s /legal/privacy), so do not depend on it.
  for (const loc of LEGAL_DOC_PATHS) {
    urls.push({ loc, changefreq: "weekly", priority: 0.8 });
  }

  try {
    const contentList = (await serverQueryContent(e).find()) as Array<{
      _path?: string;
      date?: unknown;
      lastmod?: unknown;
      updatedAt?: unknown;
    }>;

    const already = new Set(urls.map((entry) => entry.loc));
    for (const doc of contentList) {
      if (!doc._path) continue;
      const lastmod = realLastmod(doc.date ?? doc.lastmod ?? doc.updatedAt);
      if (already.has(doc._path)) {
        if (lastmod) {
          const existing = urls.find((entry) => entry.loc === doc._path);
          if (existing) existing.lastmod = lastmod;
        }
        continue;
      }
      const entry: SitemapUrlEntry = {
        loc: doc._path,
        changefreq: "weekly",
        priority: 0.8,
      };
      // Only emit lastmod when the document itself has a real date. Do not use now().
      if (lastmod) entry.lastmod = lastmod;
      urls.push(entry);
      already.add(doc._path);
    }
  } catch (contentError) {
    console.warn("Failed to load content URLs for sitemap:", contentError);
  }

  try {
    const changelogsResponse = await $fetch<{
      changelogs?: Array<{ version?: string; lastUpdated?: unknown }>;
    }>(riseChangelogUrl("list"));

    urls.push({
      loc: "/changelogs",
      changefreq: "weekly",
      priority: 0.9,
    });

    for (const changelog of changelogsResponse?.changelogs ?? []) {
      if (!changelog.version) continue;
      const entry: SitemapUrlEntry = {
        loc: `/changelogs/${changelog.version}`,
        changefreq: "monthly",
        priority: 0.7,
      };
      const lastmod = realLastmod(changelog.lastUpdated);
      if (lastmod) entry.lastmod = lastmod;
      urls.push(entry);
    }
  } catch (apiError) {
    console.warn("Failed to fetch changelog URLs for sitemap:", apiError);
  }

  return urls;
});
