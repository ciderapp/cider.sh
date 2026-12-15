import type { SearchEntry, SearchKind } from '#shared/utils/release-notes'

const WEIGHT: Record<SearchKind, number> = { release: 1.5, section: 1.3, summary: 1.25, highlight: 1.15, change: 1 }

export function useChangelogSearch() {
  const limit = 40
  const { data: entries, status, execute } = useLazyAsyncData(
    'changelog-search',
    () => $fetch<SearchEntry[]>('/api/changelogs/search'),
    { server: false, immediate: false },
  )
  const index = computed(() => entries.value ? buildIndex(entries.value, entry => entry.text, entry => WEIGHT[entry.kind]) : undefined)
  const failed = computed(() => status.value === 'error')
  const retrying = ref(false)

  // execute never rejects: a failure lands in status
  function load() {
    if (status.value === 'idle') void execute()
  }

  async function retry() {
    if (status.value !== 'error') return
    retrying.value = true
    await execute()
    retrying.value = false
  }

  function find(query: string) {
    return index.value ? searchIndex(index.value, query, limit) : undefined
  }

  return { load, retry, retrying, find, failed, limit }
}
