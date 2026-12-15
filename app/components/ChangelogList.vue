<script setup lang="ts">
import type { ReleaseSummary } from '#shared/types/changelog'

const props = defineProps<{
  releases: ReleaseSummary[]
  dates: Map<string, number>
}>()

const groups = computed(() => groupByMajor(props.releases))

function date(version: string) {
  const day = props.dates.get(version)
  return day === undefined ? undefined : formatReleaseDate(day)
}
</script>

<template>
  <div class="changelog-list">
    <section v-for="group in groups" :key="group.major" class="changelog-list-group" :aria-labelledby="`changelog-list-${group.major}`">
      <h2 :id="`changelog-list-${group.major}`" class="changelog-list-major">Cider {{ group.major }}</h2>
      <ul class="changelog-list-rows" role="list">
        <li v-for="release in group.releases" :key="release.version" class="changelog-list-item reveal">
          <NuxtLink class="changelog-list-row" :to="`/changelogs/${release.version}`">
            <span class="changelog-list-version">{{ release.version }}</span>
            <span class="changelog-list-summary">{{ release.shortDesc }}</span>
            <span v-if="date(release.version)" class="changelog-list-date">{{ date(release.version) }}</span>
            <span class="changelog-list-arrow i-cider:arrow-right" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.changelog-list {
  display: grid;
  gap: clamp(48px, 7vh, 80px);
}

.changelog-list-group {
  display: grid;
  gap: 8px;
}

@media (width >= 64rem) {
  .changelog-list-group {
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 32px;
    align-items: start;
  }
}

.changelog-list-major {
  color: var(--ink);
  font: var(--type-head);
  letter-spacing: var(--type-head-track);
}

@media (width >= 64rem) {
  .changelog-list-major {
    position: sticky;
    top: calc(var(--header) + 20px);
    padding-top: 14px;
  }
}

.changelog-list-item {
  box-shadow: inset 0 1px 0 var(--fill-hover);
}

.changelog-list-row {
  --hl: var(--t-response);
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 6px 20px;
  align-items: baseline;
  padding-block: 20px;
  border-radius: 6px;
}

@media (width >= 48rem) {
  .changelog-list-row {
    grid-template-columns: 92px minmax(0, 1fr) auto 20px;
    padding-block: 22px;
  }
}

@media (hover: hover) and (pointer: fine) {
  .changelog-list-row:hover {
    --hl: 0s;
  }
}

.changelog-list-version {
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
  line-height: 24px;
}

.changelog-list-summary {
  grid-column: 1 / -1;
  max-width: 72ch;
  color: var(--ink-2);
  font-size: 16px;
  line-height: 24px;
  text-wrap: pretty;
  transition: color var(--hl);
}

@media (width >= 48rem) {
  .changelog-list-summary {
    grid-column: auto;
  }
}

@media (hover: hover) and (pointer: fine) {
  .changelog-list-row:hover .changelog-list-summary {
    color: var(--ink);
  }
}

.changelog-list-date {
  grid-column: 1 / -1;
  color: var(--ink-3);
  font-size: 14px;
  line-height: 24px;
  white-space: nowrap;
}

@media (width >= 48rem) {
  .changelog-list-date {
    grid-column: 3;
  }
}

.changelog-list-arrow {
  grid-area: 1 / 2;
  align-self: center;
  color: var(--ink-3);
  font-size: 18px;
  transition:
    color var(--hl),
    transform var(--t-response) var(--ease-out);
}

@media (width >= 48rem) {
  .changelog-list-arrow {
    grid-area: 1 / 4;
  }
}

@media (hover: hover) and (pointer: fine) {
  .changelog-list-row:hover .changelog-list-arrow {
    color: var(--ink);
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .changelog-list-row:hover .changelog-list-arrow {
    transform: translateX(3px);
  }
}
</style>
