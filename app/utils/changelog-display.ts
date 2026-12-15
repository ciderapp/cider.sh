import type { ReleaseSummary } from '#shared/types/changelog'
import type { Range } from '#shared/utils/fuzzy'

export interface Segment {
  text: string
  marked: boolean
}

export interface ReleaseGroup {
  major: string
  releases: ReleaseSummary[]
}

const LEAD_CHARS = 30

export function markSegments(text: string, ranges: Range[]): Segment[] {
  const first = ranges[0]?.[0] ?? 0
  const from = first > LEAD_CHARS ? text.lastIndexOf(' ', first - LEAD_CHARS) + 1 : 0
  const segments: Segment[] = from ? [{ text: '…', marked: false }] : []
  let done = from
  for (const [start, end] of ranges) {
    if (start > done) segments.push({ text: text.slice(done, start), marked: false })
    segments.push({ text: text.slice(start, end), marked: true })
    done = end
  }
  if (done < text.length) segments.push({ text: text.slice(done), marked: false })
  return segments
}

export function groupByMajor(releases: ReleaseSummary[]): ReleaseGroup[] {
  const groups = new Map<string, ReleaseSummary[]>()
  for (const release of releases) {
    const major = release.version.split('.')[0] ?? release.version
    const group = groups.get(major)
    if (group) group.push(release)
    else groups.set(major, [release])
  }
  return Array.from(groups, ([major, grouped]) => ({ major, releases: grouped }))
}
