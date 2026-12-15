<script setup lang="ts">
import type { Release, ReleaseSummary } from '#shared/types/changelog'
import type { ContentsHeading } from '~/components/ChangelogContents.vue'
import { knownReleaseDates } from '~/data/release-dates'

definePageMeta({
  middleware: async (to) => {
    if (to.params.version !== 'latest') return
    try {
      const latest = await $fetch<Release>('/api/changelogs/latest')
      return navigateTo({ path: `/changelogs/${latest.version}`, query: to.query, hash: to.hash }, { redirectCode: 302, replace: true })
    }
    catch (error: unknown) {
      return abortNavigation(createError({ statusCode: 502, statusMessage: 'The changelog is not available right now', cause: error }))
    }
  },
})

const route = useRoute()
const version = typeof route.params.version === 'string' ? route.params.version : ''

if (!isReleaseVersion(version)) {
  throw createError({ statusCode: 404, statusMessage: `There is no changelog for Cider ${version}`, fatal: true })
}

const [{ data: release, error }, { data: releases }] = await Promise.all([
  useAsyncData(`changelog-release-${version}`, () => $fetch<Release>(`/api/changelogs/${version}`)),
  useAsyncData('changelog-list', () => $fetch<ReleaseSummary[]>('/api/changelogs/list')),
])

if (error.value || !release.value) {
  const missing = error.value?.statusCode === 404
  throw createError({
    statusCode: missing ? 404 : 502,
    statusMessage: missing ? `There is no changelog for Cider ${version}` : 'The changelog is not available right now',
    fatal: true,
  })
}

const embedded = computed(() => route.query.embedded === 'true')

const notes = computed(() => release.value ? parseNotes(release.value.longDesc, release.value.version) : [])
const headings = computed(() => notes.value.flatMap((block): ContentsHeading[] =>
  block.kind === 'heading' && block.depth !== 4 ? [{ id: block.id, text: plainText(block.inline), depth: block.depth }] : [],
))

const dates = computed(() => releaseDates(releases.value ?? [], knownReleaseDates))
const date = computed(() => {
  const day = dates.value.get(version)
  return day === undefined ? undefined : formatReleaseDate(day)
})

const place = computed(() => releases.value?.findIndex(entry => entry.version === version) ?? -1)
const newer = computed(() => place.value > 0 ? releases.value?.[place.value - 1] : undefined)
const older = computed(() => place.value >= 0 ? releases.value?.[place.value + 1] : undefined)

useSeoMeta({
  title: () => `Cider ${version} changelog`,
  description: () => release.value?.shortDesc,
  ogTitle: () => `Cider ${version}`,
  ogDescription: () => release.value?.shortDesc,
  ogImage: () => release.value?.thumbnail,
})
</script>

<template>
  <main v-if="release" id="main" class="release">
    <div class="release-frame wrap" :data-embedded="embedded || undefined">
      <ChangelogRail v-if="releases && !embedded" class="release-rail" :releases="releases" :dates="dates" :current="version" />

      <article class="release-article">
        <NuxtLink v-if="!embedded" class="release-back" to="/changelogs">
          <span class="i-cider:chevron-left" aria-hidden="true" />
          All releases
        </NuxtLink>
        <p v-if="date && !embedded" class="release-date">{{ date }}</p>
        <h1 class="release-title">Cider {{ release.version }}</h1>

        <template v-if="!embedded">
          <p class="release-summary">{{ release.shortDesc }}</p>
          <img
            v-if="release.thumbnail"
            class="release-banner"
            :src="release.thumbnail"
            alt=""
            width="1280"
            height="720"
            decoding="async"
          >
          <ChangelogHighlights v-if="release.highlights.length" class="release-highlights" :highlights="release.highlights" />
        </template>

        <ChangelogNotes class="release-notes" :blocks="notes" />

        <nav v-if="!embedded && (newer || older)" class="release-pager reveal" aria-label="Other releases">
          <NuxtLink v-if="newer" class="release-step glaze" :to="`/changelogs/${newer.version}`">
            <span class="release-step-label">Newer</span>
            <span class="release-step-name">Cider {{ newer.version }}</span>
          </NuxtLink>
          <NuxtLink v-if="older" class="release-step release-step-older glaze" :to="`/changelogs/${older.version}`">
            <span class="release-step-label">Older</span>
            <span class="release-step-name">Cider {{ older.version }}</span>
          </NuxtLink>
        </nav>
      </article>

      <ChangelogContents v-if="headings.length > 1 && !embedded" class="release-contents" :headings="headings" />
    </div>
  </main>
</template>

<style scoped>
.release {
  padding-block: clamp(32px, 6vh, 72px) clamp(56px, 9vh, 112px);
}

.release-frame {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 64px;
  align-items: start;
}

.release-frame[data-embedded] {
  grid-template-columns: minmax(0, 1fr);
}

@media (width >= 64rem) {
  .release-frame {
    grid-template-columns: minmax(0, 1fr) 220px;
  }
}

@media (width >= 80rem) {
  .release-frame {
    grid-template-columns: 220px minmax(0, 1fr) 220px;
  }
}

.release-rail,
.release-contents {
  position: sticky;
  top: calc(var(--header) + 32px);
  display: none;
}

@media (prefers-reduced-motion: no-preference) {
  .release-rail,
  .release-contents {
    animation: release-sides 600ms ease 200ms backwards;
  }
}

@keyframes release-sides {
  from {
    opacity: 0;
  }
}

@media (width >= 64rem) {
  .release-contents {
    display: flex;
  }
}

@media (width >= 80rem) {
  .release-rail {
    display: flex;
  }
}

.release-article {
  width: 100%;
  max-width: 760px;
  margin-inline: auto;
}

@media (prefers-reduced-motion: no-preference) {
  .release-article {
    animation: arrive 700ms var(--ease-out) backwards;
  }
}

.release-back {
  --hl: var(--t-response);
  display: inline-flex;
  gap: 4px;
  align-items: center;
  min-height: 32px;
  margin-left: -4px;
  border-radius: 6px;
  color: var(--ink-3);
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 500;
  transition: color var(--hl);
}

@media (hover: hover) and (pointer: fine) {
  .release-back:hover {
    --hl: 0s;
    color: var(--ink);
  }
}

@media (pointer: coarse) {
  .release-back {
    min-height: 44px;
  }
}

.release-date {
  margin-top: 28px;
  color: var(--ink-3);
  font-size: 15px;
  line-height: 22px;
}

.release-title {
  margin-top: 8px;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(40px, 5vw, 68px);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.035em;
  line-height: 1;
}

.release-summary {
  margin-top: 20px;
  color: var(--ink-2);
  font: var(--type-statement);
  letter-spacing: var(--type-statement-track);
  text-wrap: pretty;
}

.release-banner {
  width: 100%;
  height: auto;
  margin-top: 36px;
  border-radius: 20px;
  background: var(--fill);
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.release-highlights {
  margin-top: 40px;
}

.release-notes {
  margin-top: 56px;
}

.release-pager {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 72px;
}

.release-step {
  --tint: var(--ink);
  --hl: var(--t-response);
  display: grid;
  gap: 2px;
  padding: 18px 22px;
  border-radius: 20px;
  background: color-mix(in srgb, var(--paper), var(--ink) 3%);
  transition: background-color var(--hl);
}

@media (hover: hover) and (pointer: fine) {
  .release-step:hover {
    --hl: 0s;
    background: color-mix(in srgb, var(--paper), var(--ink) 7%);
  }
}

.release-step-older {
  grid-column: 2;
  justify-items: end;
  text-align: end;
}

.release-step-label {
  color: var(--ink-3);
  font-size: 14px;
  line-height: 20px;
}

.release-step-name {
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 24px;
}
</style>
