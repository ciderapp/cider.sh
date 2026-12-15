const PAGES = ['/', '/downloads', '/downloads/android', '/changelogs']

export default defineEventHandler(async (event) => {
  const releases = await fetchReleaseList().catch((error: unknown) => {
    throw createError({ statusCode: 502, statusMessage: 'Rise did not answer', cause: error })
  })
  const urls = [
    ...PAGES.map(path => `<url><loc>${siteUrl}${path}</loc></url>`),
    ...releases.filter(release => isReleaseVersion(release.version)).map(release => `<url><loc>${siteUrl}/changelogs/${release.version}</loc><lastmod>${new Date(release.lastUpdated).toISOString()}</lastmod></url>`),
  ]
  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
})
