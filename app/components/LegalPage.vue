<script setup lang="ts">
defineProps<{
  title: string
  updated?: string
}>()
</script>

<template>
  <main id="main" class="legal-page">
    <article class="wrap">
      <h1 class="legal-page-title">{{ title }}</h1>
      <p v-if="updated" class="legal-page-updated">Last updated: {{ updated }}</p>
      <div class="legal-page-prose">
        <slot />
      </div>
    </article>
  </main>
</template>

<style scoped>
.legal-page {
  padding-block: 64px var(--section-break);
}

@media (width >= 64rem) {
  .legal-page {
    padding-top: 96px;
  }
}

.legal-page-title {
  max-width: 20ch;
  color: var(--ink);
  font: var(--type-title);
  letter-spacing: var(--type-title-track);
  text-wrap: balance;
}

.legal-page-updated {
  margin-top: 16px;
  color: var(--ink-3);
  font: var(--type-small);
}

.legal-page-prose {
  max-width: 68ch;
  margin-top: 48px;
  color: var(--ink-2);
  font: var(--type-body);
  overflow-wrap: break-word;
  text-wrap: pretty;
}

@media (width >= 64rem) {
  .legal-page-prose {
    margin-top: 64px;
  }
}

.legal-page-prose > :deep(* + *) {
  margin-top: 24px;
}

.legal-page-prose > :deep(* + h2) {
  margin-top: 48px;
}

.legal-page-prose > :deep(* + h3) {
  margin-top: 32px;
}

.legal-page-prose > :deep(h2 + *) {
  margin-top: 16px;
}

.legal-page-prose > :deep(h3 + *) {
  margin-top: 12px;
}

.legal-page-prose :deep(:is(h2, h3)) {
  color: var(--ink);
  scroll-margin-top: calc(var(--header) + 24px);
  text-wrap: balance;
}

.legal-page-prose :deep(h2) {
  font: 600 24px/32px var(--font-display);
  letter-spacing: -0.025em;
}

.legal-page-prose :deep(h3) {
  font: 600 19px/28px var(--font-display);
  letter-spacing: -0.015em;
}

.legal-page-prose :deep(:is(ul, ol)) {
  padding-inline-start: 20px;
}

.legal-page-prose :deep(ul) {
  list-style: disc;
}

.legal-page-prose :deep(ol) {
  list-style: decimal;
}

.legal-page-prose :deep(li + li) {
  margin-top: 8px;
}

.legal-page-prose :deep(li::marker) {
  color: var(--ink-3);
}

.legal-page-prose :deep(blockquote) {
  padding-inline-start: 24px;
  box-shadow: inset 1px 0 0 var(--line);
}

.legal-page-prose :deep(strong) {
  color: var(--ink);
  font-weight: 600;
}

.legal-page-prose :deep(code) {
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.86em;
}
</style>
