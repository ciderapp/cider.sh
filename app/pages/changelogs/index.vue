<script setup lang="ts">
import type { Release, ReleaseSummary } from '#shared/types/changelog'
import { knownReleaseDates } from '~/data/release-dates'

const description = 'Every release of Cider and what changed in it, with search across all of them.'

useSeoMeta({
  title: 'Cider changelog',
  description,
  ogTitle: 'Cider changelog',
  ogDescription: description,
})

const route = useRoute()
const router = useRouter()

const { data, refresh } = await useAsyncData('changelog-index', async () => {
  const [releases, latest] = await Promise.all([
    $fetch<ReleaseSummary[]>('/api/changelogs/list'),
    $fetch<Release>('/api/changelogs/latest'),
  ])
  return { releases, latest }
})

const event = useRequestEvent()
if (event && !data.value) setResponseStatus(event, 503)

const dates = computed(() => releaseDates(data.value?.releases ?? [], knownReleaseDates))
const earlier = computed(() => data.value?.releases.filter(release => release.version !== data.value?.latest.version) ?? [])
const latestDate = computed(() => {
  const day = dates.value.get(data.value?.latest.version ?? '')
  return day === undefined ? undefined : formatReleaseDate(day)
})

function asked(): string {
  return typeof route.query.q === 'string' ? route.query.q : ''
}

const query = ref(asked())
const searching = computed(() => query.value.trim().length >= 2)
const { load, retry, retrying, find, failed, limit } = useChangelogSearch()
const hits = computed(() => searching.value ? find(query.value) : undefined)

const fresh = ref(true)

const field = useTemplateRef('field')
const results = useTemplateRef('results')
let writing: ReturnType<typeof setTimeout> | undefined
let written = asked()

async function write() {
  clearTimeout(writing)
  const words = query.value.trim()
  if (router.currentRoute.value.path !== route.path || words === asked()) return
  written = words
  await router.replace({ query: words ? { q: words } : {} })
}

watch(query, (typed) => {
  fresh.value = false
  if (typed.trim()) load()
  clearTimeout(writing)
  // a replace that a newer navigation overtakes resolves, it does not reject
  writing = setTimeout(() => void write(), 300)
})

// our own write lands late and must not overwrite what was typed since
watch(asked, (words) => {
  if (words === written) return
  written = words
  query.value = words
})

async function openFirst() {
  const first = hits.value?.[0]?.item
  if (!first) return
  await write()
  await navigateTo({ path: `/changelogs/${first.version}`, hash: first.anchor ? `#${first.anchor}` : '' })
}

onMounted(() => {
  if (searching.value) load()
})

// a write still pending would start its own navigation and cancel this one
onBeforeRouteLeave(() => clearTimeout(writing))
onBeforeUnmount(() => clearTimeout(writing))
</script>

<template>
  <main id="main" class="changelog">
    <div class="wrap">
      <header class="changelog-head">
        <h1 class="changelog-title">
          <span class="changelog-title-quiet">We ship a lot.</span>
          Here is all of it.
        </h1>
        <ChangelogSearch
          ref="field"
          v-model="query"
          class="changelog-find"
          @reach="load"
          @down="results?.focusFirst()"
          @submit="openFirst"
        />
      </header>

      <ChangelogSearchHits
        v-if="searching"
        ref="results"
        class="changelog-body"
        :hits="hits"
        :query="query"
        :limit="limit"
        :failed="failed"
        :retrying="retrying"
        @leave="field?.focus()"
        @retry="retry"
        @pointerdown="write"
        @focusin="write"
      />
      <div v-else-if="data" class="changelog-body changelog-browse" :data-fresh="fresh || undefined">
        <ChangelogLatest :release="data.latest" :date="latestDate" />
        <ChangelogList class="changelog-earlier" :releases="earlier" :dates="dates" />
      </div>
      <div v-else class="changelog-body changelog-down">
        <p class="changelog-down-text">The changelog is not loading right now. Nothing is wrong on your side.</p>
        <button class="btn" type="button" @click="refresh()">Try again</button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.changelog {
  min-height: 80dvh;
  padding-block: clamp(48px, 9vh, 104px) clamp(56px, 9vh, 112px);
}

.changelog-head {
  display: grid;
  gap: 28px;
}

@media (width >= 64rem) {
  .changelog-head {
    grid-template-columns: minmax(0, 1fr) minmax(300px, 400px);
    gap: 40px;
    align-items: end;
  }
}

.changelog-title {
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(42px, 5.6vw, 84px);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .changelog-title {
    animation: arrive 700ms var(--ease-out) backwards;
  }
}

.changelog-title-quiet {
  display: block;
  color: var(--ink-3);
}

@media (prefers-reduced-motion: no-preference) {
  .changelog-find {
    animation: arrive 700ms var(--ease-out) 90ms backwards;
  }
}

@media (width >= 64rem) {
  .changelog-find {
    margin-bottom: 8px;
  }
}

.changelog-body {
  margin-top: clamp(36px, 6vh, 64px);
}

@media (prefers-reduced-motion: no-preference) {
  .changelog-browse[data-fresh] {
    animation: arrive 800ms var(--ease-out) 180ms backwards;
  }
}

.changelog-earlier {
  margin-top: clamp(56px, 9vh, 104px);
}

.changelog-down {
  display: grid;
  gap: 16px;
  justify-items: start;
}

.changelog-down-text {
  color: var(--ink-2);
  font: var(--type-statement);
  letter-spacing: var(--type-statement-track);
}
</style>
