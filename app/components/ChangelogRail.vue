<script setup lang="ts">
import type { ReleaseSummary } from '#shared/types/changelog'

const props = defineProps<{
  releases: ReleaseSummary[]
  dates: Map<string, number>
  current: string
}>()

const groups = computed(() => groupByMajor(props.releases))
const query = ref('')
const list = useTemplateRef('list')

function date(version: string) {
  const day = props.dates.get(version)
  return day === undefined ? undefined : formatReleaseDate(day, true)
}

async function search() {
  const words = query.value.trim()
  if (words) await navigateTo({ path: '/changelogs', query: { q: words } })
}

onMounted(() => {
  const here = list.value?.querySelector<HTMLElement>('[aria-current]')
  if (list.value && here) list.value.scrollTop = here.offsetTop - list.value.clientHeight / 2
})
</script>

<template>
  <div class="changelog-rail">
    <ChangelogSearch v-model="query" class="changelog-rail-search" placeholder="Search" @submit="search" />
    <nav ref="list" class="changelog-rail-releases" aria-label="Releases">
      <div v-for="group in groups" :key="group.major" class="changelog-rail-group">
        <p :id="`changelog-rail-${group.major}`" class="changelog-rail-major">Cider {{ group.major }}</p>
        <ul role="list" :aria-labelledby="`changelog-rail-${group.major}`">
          <li v-for="release in group.releases" :key="release.version">
            <NuxtLink
              class="changelog-rail-link"
              :to="`/changelogs/${release.version}`"
              :aria-current="release.version === current ? 'page' : undefined"
            >
              {{ release.version }}
              <span v-if="date(release.version)" class="changelog-rail-date">{{ date(release.version) }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.changelog-rail {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-height: calc(100dvh - var(--header) - 64px);
}

.changelog-rail-search {
  flex: none;
  min-height: 44px;
  padding-inline: 14px 4px;
}

.changelog-rail-releases {
  position: relative;
  display: grid;
  gap: 20px;
  min-height: 0;
  margin: -4px;
  padding: 4px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}

.changelog-rail-major {
  padding-inline: 12px;
  color: var(--ink-3);
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 500;
  line-height: 28px;
}

.changelog-rail-link {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  min-height: 32px;
  padding-inline: 12px;
  border-radius: 10px;
  color: var(--ink-2);
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  transition:
    background-color var(--t-response),
    color var(--t-response);
}

.changelog-rail-link[aria-current] {
  background: var(--fill);
  color: var(--ink);
  font-weight: 600;
}

@media (hover: hover) and (pointer: fine) {
  .changelog-rail-link:hover {
    background: var(--fill);
    color: var(--ink);
    transition-duration: 0s;
  }
}

@media (pointer: coarse) {
  .changelog-rail-link {
    min-height: 44px;
  }
}

.changelog-rail-date {
  color: var(--ink-3);
  font-size: 13px;
  font-weight: 400;
  white-space: nowrap;
}

.changelog-rail-link[aria-current] .changelog-rail-date {
  color: var(--ink-2);
}
</style>
