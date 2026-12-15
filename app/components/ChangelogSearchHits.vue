<script setup lang="ts">
import type { Hit } from '#shared/utils/fuzzy'
import type { SearchEntry, SearchKind } from '#shared/utils/release-notes'

const props = defineProps<{
  hits?: Hit<SearchEntry>[] | undefined
  query: string
  limit: number
  failed: boolean
  retrying: boolean
}>()

const emit = defineEmits<{
  leave: []
  retry: []
}>()

const list = useTemplateRef('list')

const LABEL: Record<SearchKind, string> = { release: 'Release', summary: 'Summary', highlight: 'Highlight', section: 'Section', change: '' }

const status = computed(() => {
  if (props.failed) return 'Search is not available right now. The releases are still listed if you clear the search.'
  if (!props.hits) return 'Searching every release…'
  if (!props.hits.length) return `Nothing in the changelog matches “${props.query.trim()}”.`
  if (props.hits.length === props.limit) return `The ${props.limit} closest matches`
  return props.hits.length === 1 ? '1 match' : `${props.hits.length} matches`
})

function trail(entry: SearchEntry): string[] {
  if (entry.kind === 'release') return [LABEL.release]
  const within = entry.section || LABEL[entry.kind]
  return within ? [`Cider ${entry.version}`, within] : [`Cider ${entry.version}`]
}

function focusAt(index: number) {
  list.value?.querySelectorAll('a')[index]?.focus()
}

defineExpose({ focusFirst: () => focusAt(0) })
</script>

<template>
  <section class="changelog-search-hits" aria-label="Search results">
    <p class="changelog-search-hits-status" role="status">{{ status }}</p>
    <button v-if="failed || retrying" class="changelog-search-hits-retry btn" type="button" @click="emit('retry')">Try again</button>
    <ol v-if="hits?.length" ref="list" class="changelog-search-hits-list" role="list">
      <li v-for="(hit, index) in hits" :key="`${hit.item.version} ${hit.item.kind} ${index}`" class="changelog-search-hits-item">
        <NuxtLink
          class="changelog-search-hits-link"
          :to="{ path: `/changelogs/${hit.item.version}`, hash: hit.item.anchor ? `#${hit.item.anchor}` : '' }"
          @keydown.down.prevent="focusAt(index + 1)"
          @keydown.up.prevent="index ? focusAt(index - 1) : emit('leave')"
        >
          <span class="changelog-search-hits-trail">
            <span v-for="step in trail(hit.item)" :key="step" class="changelog-search-hits-step">{{ step }}</span>
          </span>
          <span class="changelog-search-hits-text">
            <template v-for="(segment, at) in markSegments(hit.item.text, hit.ranges)" :key="at">
              <mark v-if="segment.marked" class="changelog-search-hits-mark">{{ segment.text }}</mark>
              <template v-else>{{ segment.text }}</template>
            </template>
          </span>
        </NuxtLink>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.changelog-search-hits-status {
  color: var(--ink-3);
  font-size: 15px;
  line-height: 22px;
}

.changelog-search-hits-retry {
  margin-top: 16px;
}

.changelog-search-hits-list {
  margin-top: 12px;
}

.changelog-search-hits-item {
  box-shadow: inset 0 1px 0 var(--fill);
}

.changelog-search-hits-link {
  display: grid;
  gap: 6px;
  padding-block: 18px;
  border-radius: 6px;
}

.changelog-search-hits-trail {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  color: var(--ink-3);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.changelog-search-hits-step:first-child {
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.changelog-search-hits-step + .changelog-search-hits-step::before {
  content: '·';
  margin-right: 10px;
}

.changelog-search-hits-text {
  display: -webkit-box;
  overflow: hidden;
  max-width: 96ch;
  color: var(--ink-2);
  font-size: 16px;
  line-height: 24px;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  transition: color var(--t-response);
}

@media (hover: hover) and (pointer: fine) {
  .changelog-search-hits-link:hover .changelog-search-hits-text {
    color: var(--ink);
    transition-duration: 0s;
  }
}

.changelog-search-hits-mark {
  border-radius: 4px;
  background: color-mix(in srgb, var(--key) 22%, transparent);
  color: var(--ink);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--key) 22%, transparent);
}
</style>
