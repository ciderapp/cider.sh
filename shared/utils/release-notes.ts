import type { Release, ReleaseSummary } from '../types/changelog'

export type Inline =
  | { kind: 'text', text: string }
  | { kind: 'code', text: string }
  | { kind: 'strong', children: Inline[] }
  | { kind: 'em', children: Inline[] }
  | { kind: 'link', href: string, children: Inline[] }

export interface NoteItem {
  inline: Inline[]
  children: NoteItem[]
}

export type NoteBlock =
  | { kind: 'heading', depth: 2 | 3 | 4, id: string, inline: Inline[] }
  | { kind: 'paragraph', inline: Inline[] }
  | { kind: 'list', items: NoteItem[] }

export type SearchKind = 'release' | 'summary' | 'highlight' | 'section' | 'change'

export interface SearchEntry {
  version: string
  kind: SearchKind
  text: string
  section: string
  anchor: string
}

const INLINE = /`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*(\S(?:[^*]*\S)?)\*|(?<!\w)_(\S(?:[^_]*\S)?)_(?!\w)/g
const HEADING = /^(#{1,6})\s+(.+?)\s*$/
const ITEM = /^(\s*)[-*+]\s+(.*)$/

const SAFE_HREF = /^(?:https?:\/\/|mailto:|\/(?!\/))/

export function parseInline(source: string): Inline[] {
  const parts: Inline[] = []
  let done = 0
  for (const match of source.matchAll(INLINE)) {
    if (match.index > done) parts.push({ kind: 'text', text: source.slice(done, match.index) })
    const [whole, code, strong, label, href, star, underscore] = match
    const stressed = star ?? underscore
    if (code !== undefined) parts.push({ kind: 'code', text: code })
    else if (strong !== undefined) parts.push({ kind: 'strong', children: parseInline(strong) })
    else if (label !== undefined && href !== undefined && SAFE_HREF.test(href)) parts.push({ kind: 'link', href, children: parseInline(label) })
    else if (label !== undefined) parts.push(...parseInline(label))
    else if (stressed !== undefined) parts.push({ kind: 'em', children: parseInline(stressed) })
    done = match.index + whole.length
  }
  if (done < source.length) parts.push({ kind: 'text', text: source.slice(done) })
  return parts
}

export function plainText(inline: Inline[]): string {
  return inline.map(part => 'text' in part ? part.text : plainText(part.children)).join('')
}

function slug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section'
}

// the first "# Cider x.y.z" repeats the page title; later ones are point releases
export function parseNotes(markdown: string, version: string): NoteBlock[] {
  const blocks: NoteBlock[] = []
  const taken = new Map<string, number>()
  let paragraph: string[] = []
  let lists: { indent: number, items: NoteItem[] }[] = []
  let open: { item: NoteItem, source: string } | undefined
  let afterBlank = false

  function closeParagraph() {
    if (paragraph.length) blocks.push({ kind: 'paragraph', inline: parseInline(paragraph.join(' ')) })
    paragraph = []
  }

  function closeList() {
    lists = []
    open = undefined
  }

  function addItem(indent: number, source: string) {
    while (lists.length > 1 && indent < (lists.at(-1)?.indent ?? 0)) lists.pop()
    let list = lists.at(-1)
    if (!list) {
      list = { indent, items: [] }
      blocks.push({ kind: 'list', items: list.items })
      lists.push(list)
    }
    else if (indent > list.indent) {
      const parent = list.items.at(-1)
      if (parent) {
        list = { indent, items: parent.children }
        lists.push(list)
      }
    }
    open = { item: { inline: parseInline(source), children: [] }, source }
    list.items.push(open.item)
  }

  for (const line of markdown.replace(/\r\n?/g, '\n').split('\n')) {
    const heading = HEADING.exec(line)
    const item = ITEM.exec(line)
    if (heading?.[1] && heading[2]) {
      closeParagraph()
      closeList()
      const hashes = heading[1].length
      const inline = parseInline(heading[2])
      const text = plainText(inline)
      if (hashes > 1 || blocks.length || text !== `Cider ${version}`) {
        const base = slug(text)
        const seen = taken.get(base) ?? 0
        taken.set(base, seen + 1)
        blocks.push({ kind: 'heading', depth: hashes <= 2 ? 2 : hashes === 3 ? 3 : 4, id: seen ? `${base}-${seen + 1}` : base, inline })
      }
    }
    else if (item) {
      closeParagraph()
      addItem((item[1] ?? '').length, item[2] ?? '')
    }
    else if (!line.trim()) {
      closeParagraph()
    }
    else if (open && !afterBlank) {
      open.source += ` ${line.trim()}`
      open.item.inline = parseInline(open.source)
    }
    else {
      closeList()
      paragraph.push(line.trim())
    }
    afterBlank = !line.trim()
  }
  closeParagraph()
  return blocks
}

export function searchEntries(release: Release): SearchEntry[] {
  const { version } = release
  const entries: SearchEntry[] = [
    { version, kind: 'release', text: `Cider ${version}`, section: '', anchor: '' },
    { version, kind: 'summary', text: release.shortDesc, section: '', anchor: '' },
    ...release.highlights.map((highlight): SearchEntry => ({ version, kind: 'highlight', text: `${highlight.name}: ${highlight.desc}`, section: '', anchor: '' })),
  ]
  let section = ''
  let anchor = ''

  function addItems(items: NoteItem[]) {
    for (const item of items) {
      entries.push({ version, kind: 'change', text: plainText(item.inline), section, anchor })
      addItems(item.children)
    }
  }

  for (const block of parseNotes(release.longDesc, version)) {
    if (block.kind === 'heading') {
      section = plainText(block.inline)
      anchor = block.id
      entries.push({ version, kind: 'section', text: section, section: '', anchor })
    }
    else if (block.kind === 'paragraph') {
      entries.push({ version, kind: 'change', text: plainText(block.inline), section, anchor })
    }
    else {
      addItems(block.items)
    }
  }
  return entries
}

export function isReleaseVersion(text: string): boolean {
  return /^\d+(?:\.\d+)*$/.test(text)
}

// Date.parse reads any other spelling as local time
function dayStamp(day: string): number {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day)
  if (!parts) throw new Error(`release date "${day}" is not written as YYYY-MM-DD`)
  return Date.UTC(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))
}

// Rise stamps the last edit of the notes, not the release, so only a stamp no other entry shares is trusted
export function releaseDates(releases: ReleaseSummary[], known: Record<string, string | null>): Map<string, number> {
  const uses = new Map<number, number>()
  for (const release of releases) uses.set(release.lastUpdated, (uses.get(release.lastUpdated) ?? 0) + 1)
  const dates = new Map<string, number>()
  for (const release of releases) {
    const day = known[release.version]
    if (day === null) continue
    if (day !== undefined) dates.set(release.version, dayStamp(day))
    else if (uses.get(release.lastUpdated) === 1) dates.set(release.version, release.lastUpdated)
  }
  return dates
}

const DAY = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })
const SHORT_DAY = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })

export function formatReleaseDate(stamp: number, short = false): string {
  return (short ? SHORT_DAY : DAY).format(stamp)
}
