import type { Release, ReleaseHighlight, ReleaseSummary } from '#shared/types/changelog'
import type { SearchEntry } from '#shared/utils/release-notes'

// with swr on, Nitro serves an expired answer of any age while it refreshes
const riseCache = { maxAge: 60, swr: false }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function readSummary(value: unknown): ReleaseSummary {
  if (!isRecord(value) || typeof value.version !== 'string' || typeof value.shortDesc !== 'string' || typeof value.lastUpdated !== 'number') {
    throw new TypeError('Rise sent a changelog entry without a version, a summary or a stamp')
  }
  const summary: ReleaseSummary = { version: value.version, shortDesc: value.shortDesc, lastUpdated: value.lastUpdated }
  if (typeof value.thumbnail === 'string' && value.thumbnail.startsWith('https://')) summary.thumbnail = value.thumbnail
  return summary
}

function readHighlight(value: unknown): ReleaseHighlight {
  if (!isRecord(value) || typeof value.name !== 'string' || typeof value.desc !== 'string') {
    throw new TypeError('Rise sent a highlight without a name or a description')
  }
  return { name: value.name, desc: value.desc }
}

function readRelease(value: unknown): Release {
  if (!isRecord(value) || typeof value.longDesc !== 'string' || !Array.isArray(value.highlights)) {
    throw new TypeError('Rise sent a release without notes or highlights')
  }
  return { ...readSummary(value), longDesc: value.longDesc, highlights: value.highlights.map(readHighlight) }
}

async function askRise(path: string): Promise<unknown> {
  const base = useRuntimeConfig().riseApiUrl.replace(/\/+$/, '')
  return await $fetch<unknown>(`${base}/api/v1/changelogs/${path}`, { timeout: 8000 })
}

export const fetchReleaseList = defineCachedFunction(async (): Promise<ReleaseSummary[]> => {
  const answer = await askRise('list')
  if (!isRecord(answer) || !Array.isArray(answer.changelogs)) throw new TypeError('Rise sent a changelog list without its entries')
  return answer.changelogs.map(readSummary)
}, { name: 'changelog-list', getKey: () => 'all', ...riseCache })

export const fetchRelease = defineCachedFunction(async (version: string): Promise<Release> => {
  return readRelease(await askRise(version))
}, { name: 'changelog-release', getKey: version => version.replaceAll('.', '_'), ...riseCache })

export const fetchSearchEntries = defineCachedFunction(async (): Promise<SearchEntry[]> => {
  const list = await fetchReleaseList()
  const releases = await Promise.all(list.map(summary => fetchRelease(summary.version)))
  return releases.flatMap(searchEntries)
}, { name: 'changelog-search', getKey: () => 'all', ...riseCache })

export function riseStatus(error: unknown): number | undefined {
  return isRecord(error) && typeof error.statusCode === 'number' ? error.statusCode : undefined
}
