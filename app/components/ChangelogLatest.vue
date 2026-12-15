<script setup lang="ts">
import type { Release } from '#shared/types/changelog'

defineProps<{
  release: Release
  date?: string | undefined
}>()
</script>

<template>
  <article class="changelog-latest glaze" aria-labelledby="changelog-latest-name">
    <div class="changelog-latest-light" aria-hidden="true" />
    <div class="changelog-latest-copy">
      <p class="changelog-latest-meta">
        <span class="changelog-latest-tag">Latest</span>
        <span v-if="date">{{ date }}</span>
      </p>
      <h2 id="changelog-latest-name" class="changelog-latest-name">Cider {{ release.version }}</h2>
      <p class="changelog-latest-summary">{{ release.shortDesc }}</p>
      <ChangelogHighlights class="changelog-latest-highlights" :highlights="release.highlights" />
      <NuxtLink class="btn btn-primary btn-large changelog-latest-action" :to="`/changelogs/${release.version}`">
        Read the release notes
      </NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.changelog-latest {
  --tint: var(--key);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(28px, 4vw, 56px);
  border-radius: clamp(26px, 3vw, 36px);
  box-shadow: 0 32px 96px light-dark(rgb(0 0 0 / 0.08), rgb(0 0 0 / 0.45));
}

.changelog-latest-light {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: radial-gradient(
    ellipse 60% 90% at 88% 0% in oklab,
    light-dark(rgb(250 45 72 / 0.16), rgb(250 45 72 / 0.28)),
    light-dark(rgb(250 45 72 / 0.07), rgb(250 45 72 / 0.12)) 42%,
    light-dark(rgb(196 28 110 / 0.03), rgb(196 28 110 / 0.05)) 74%,
    transparent
  );
  pointer-events: none;
}

.changelog-latest-light::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('/noise.png');
  opacity: 0.03;
}

.changelog-latest-copy {
  position: relative;
  z-index: 2;
  display: grid;
  justify-items: start;
}

.changelog-latest-meta {
  display: flex;
  gap: 12px;
  align-items: center;
  color: var(--ink-3);
  font-size: 15px;
}

.changelog-latest-tag {
  padding: 6px 11px;
  border-radius: var(--pill);
  background: color-mix(in srgb, var(--key) 16%, transparent);
  color: light-dark(color-mix(in oklab, var(--key), black 28%), color-mix(in oklab, var(--key), white 38%));
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
}

.changelog-latest-name {
  margin-top: 18px;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(34px, 4.4vw, 60px);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.035em;
  line-height: 1;
}

.changelog-latest-summary {
  max-width: 58ch;
  margin-top: 16px;
  color: var(--ink-2);
  font-size: clamp(16px, 1.3vw, 19px);
  line-height: 1.5;
  text-wrap: pretty;
}

.changelog-latest-highlights {
  width: 100%;
  margin-top: clamp(28px, 4vh, 44px);
}

.changelog-latest-action {
  margin-top: clamp(28px, 4vh, 40px);
}
</style>
