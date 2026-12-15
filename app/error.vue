<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const missing = computed(() => props.error.statusCode === 404)

useSeoMeta({
  title: () => missing.value ? 'Page not found' : 'Something went wrong',
  robots: 'noindex',
})

function retry() {
  location.reload()
}
</script>

<template>
  <SiteHeader />
  <main id="main" class="lost">
    <div class="wrap lost-inner">
      <p class="lost-code">{{ error.statusCode }}</p>
      <h1 v-if="missing" class="lost-title">
        <span class="lost-title-quiet">Page not found.</span>
        Nothing’s playing here.
      </h1>
      <h1 v-else class="lost-title">
        <span class="lost-title-quiet">Something went wrong.</span>
        That didn’t load.
      </h1>
      <p class="lost-text">
        {{ missing ? 'The link may be old, or the page may have moved.' : 'Give it a moment and try again.' }}
      </p>
      <div class="lost-actions">
        <button v-if="!missing" class="btn btn-primary btn-large" type="button" @click="retry">Try again</button>
        <a class="btn btn-large" :class="{ 'btn-primary': missing }" href="/">Go home</a>
        <a class="btn btn-large" href="/changelogs">See the changelog</a>
      </div>
    </div>
  </main>
  <SiteFooter />
</template>

<style scoped>
.lost {
  display: grid;
  align-items: center;
  min-height: 72dvh;
  padding-block: clamp(48px, 9vh, 104px) clamp(56px, 9vh, 112px);
}

.lost-inner {
  display: grid;
  justify-items: start;
}

.lost-code {
  color: var(--ink-3);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.lost-title {
  margin-top: 18px;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(42px, 5.6vw, 84px);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1;
}

.lost-title-quiet {
  display: block;
  color: var(--ink-3);
}

.lost-text {
  max-width: 46ch;
  margin-block: 20px 28px;
  color: var(--ink-2);
  font-size: clamp(16px, 1.3vw, 19px);
  line-height: 1.5;
}

.lost-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

@media (prefers-reduced-motion: no-preference) {
  .lost-inner {
    animation: arrive 700ms var(--ease-out) backwards;
  }
}
</style>
