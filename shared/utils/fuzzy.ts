export type Range = [start: number, end: number]

export interface Hit<T> {
  item: T
  score: number
  ranges: Range[]
}

interface Word {
  start: number
  text: string
}

interface Indexed<T> {
  item: T
  folded: string
  words: Word[]
  weight: number
}

export type SearchIndex<T> = Indexed<T>[]

interface TermMatch {
  score: number
  ranges: Range[]
}

const WORD = /[a-z0-9]+(?:[.'’][a-z0-9]+)*/g

// same length as the input, so an offset into one is an offset into the other
export function foldText(text: string): string {
  let folded = ''
  for (let index = 0; index < text.length; index++) {
    folded += text.charAt(index).normalize('NFD').charAt(0).toLowerCase().charAt(0)
  }
  return folded
}

export function buildIndex<T>(items: T[], text: (item: T) => string, weight: (item: T) => number): SearchIndex<T> {
  return items.map((item) => {
    const folded = foldText(text(item))
    const words = Array.from(folded.matchAll(WORD), match => ({ start: match.index, text: match[0] }))
    return { item, folded, words, weight: weight(item) }
  })
}

function isWordChar(char: string): boolean {
  return /[a-z0-9]/.test(char)
}

function inWord(folded: string, at: number): boolean {
  const char = folded.charAt(at)
  if (isWordChar(char)) return true
  return /[.'’]/.test(char) && isWordChar(folded.charAt(at - 1)) && isWordChar(folded.charAt(at + 1))
}

function matchAsTyped(folded: string, term: string): TermMatch | undefined {
  let best: TermMatch | undefined
  for (let at = folded.indexOf(term); at !== -1; at = folded.indexOf(term, at + 1)) {
    const end = at + term.length
    const starts = at === 0 || !inWord(folded, at - 1)
    const ends = end === folded.length || !inWord(folded, end)
    const score = starts && ends ? 100 : starts ? 85 : 60
    if (!best || score > best.score) best = { score, ranges: [[at, end]] }
    if (score === 100) break
  }
  return best
}

// edit distance, with a swap of two neighbours counted once
function slips(a: string, b: string): number {
  let twoBack: number[] = []
  let previous = Array.from({ length: b.length + 1 }, (_, column) => column)
  for (let row = 1; row <= a.length; row++) {
    const current = [row]
    for (let column = 1; column <= b.length; column++) {
      const same = a.charAt(row - 1) === b.charAt(column - 1)
      let cost = Math.min(
        (previous[column] ?? 0) + 1,
        (current[column - 1] ?? 0) + 1,
        (previous[column - 1] ?? 0) + (same ? 0 : 1),
      )
      const swapped = row > 1 && column > 1 && a.charAt(row - 1) === b.charAt(column - 2) && a.charAt(row - 2) === b.charAt(column - 1)
      if (swapped) cost = Math.min(cost, (twoBack[column - 2] ?? 0) + 1)
      current.push(cost)
    }
    twoBack = previous
    previous = current
  }
  return previous[b.length] ?? 0
}

// "cant" for "can't"
function matchUnpunctuated(words: Word[], term: string): TermMatch | undefined {
  const word = words.find(word => /['’]/.test(word.text) && word.text.replace(/['’]/g, '') === term)
  return word && { score: 90, ranges: [[word.start, word.start + word.text.length]] }
}

// the term's letters in order inside one word: "dscrd" in "discord"
function matchLetters(word: Word, term: string): TermMatch | undefined {
  if (term.length < 3 || word.text.charAt(0) !== term.charAt(0)) return undefined
  const ranges: Range[] = []
  let from = 0
  for (const letter of term) {
    const at = word.text.indexOf(letter, from)
    if (at === -1) return undefined
    ranges.push([word.start + at, word.start + at + 1])
    from = at + 1
  }
  return { score: 30 + 20 * term.length / from, ranges }
}

function matchLoosely(words: Word[], term: string): TermMatch | undefined {
  const allowed = term.length < 4 ? 0 : term.length < 8 ? 1 : 2
  let best: TermMatch | undefined
  for (const word of words) {
    const candidates: (TermMatch | undefined)[] = [matchLetters(word, term)]
    if (allowed && Math.abs(word.text.length - term.length) <= allowed) {
      const count = slips(term, word.text)
      if (count <= allowed) candidates.push({ score: 70 - 15 * count, ranges: [[word.start, word.start + word.text.length]] })
    }
    if (term.length >= 6 && word.text.length > term.length && word.text.charAt(0) === term.charAt(0)) {
      const count = slips(term, word.text.slice(0, term.length))
      if (count <= allowed) candidates.push({ score: 55 - 15 * count, ranges: [[word.start, word.start + term.length]] })
    }
    for (const candidate of candidates) {
      if (candidate && (!best || candidate.score > best.score)) best = candidate
    }
  }
  return best
}

function mergeRanges(ranges: Range[]): Range[] {
  const merged: Range[] = []
  for (const [start, end] of ranges.toSorted((a, b) => a[0] - b[0])) {
    const last = merged.at(-1)
    if (last && start <= last[1]) last[1] = Math.max(last[1], end)
    else merged.push([start, end])
  }
  return merged
}

type Matcher<T> = (entry: Indexed<T>) => TermMatch | undefined

// one matcher per term, chosen against the whole index
function matcherFor<T>(index: SearchIndex<T>, term: string): Matcher<T> {
  const asTyped: Matcher<T> = entry => matchAsTyped(entry.folded, term)
  if (index.some(entry => entry.words.some(word => word.text.startsWith(term)))) return asTyped
  const unpunctuated: Matcher<T> = entry => matchUnpunctuated(entry.words, term)
  if (index.some(unpunctuated)) return unpunctuated
  const loosely: Matcher<T> = entry => matchLoosely(entry.words, term)
  if (index.some(loosely)) return loosely
  // what is left is a term that only turns up inside longer words
  return asTyped
}

export function searchIndex<T>(index: SearchIndex<T>, query: string, limit: number): Hit<T>[] {
  const terms = Array.from(foldText(query).matchAll(WORD), match => match[0])
  if (terms.join('').length < 2) return []
  const matchers = terms.map(term => matcherFor(index, term))
  const phrase = terms.join(' ')
  const hits: Hit<T>[] = []
  for (const entry of index) {
    let score = terms.length > 1 && entry.folded.includes(phrase) ? 40 : 0
    const ranges: Range[] = []
    let missed = false
    for (const matcher of matchers) {
      const match = matcher(entry)
      if (!match) {
        missed = true
        break
      }
      score += match.score
      ranges.push(...match.ranges)
    }
    if (!missed) hits.push({ item: entry.item, score: score * entry.weight, ranges: mergeRanges(ranges) })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit)
}
