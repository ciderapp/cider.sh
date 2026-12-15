<script setup lang="ts">
import type { Inline } from '#shared/utils/release-notes'

defineProps<{ parts: Inline[] }>()
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <template v-if="part.kind === 'text'">{{ part.text }}</template>
    <code v-else-if="part.kind === 'code'" class="changelog-inline-code">{{ part.text }}</code>
    <strong v-else-if="part.kind === 'strong'" class="changelog-inline-strong"><ChangelogInline :parts="part.children" /></strong>
    <em v-else-if="part.kind === 'em'" class="changelog-inline-em"><ChangelogInline :parts="part.children" /></em>
    <TextLink v-else :href="part.href" :external="part.href.startsWith('http')"><ChangelogInline :parts="part.children" /></TextLink>
  </template>
</template>

<style scoped>
.changelog-inline-code {
  padding: 0.14em 0.4em;
  border-radius: 6px;
  background: var(--fill);
  color: var(--ink);
  font-family: var(--font-mono);
  font-size: 0.86em;
  overflow-wrap: anywhere;
}

.changelog-inline-strong {
  color: var(--ink);
  font-weight: 600;
}

.changelog-inline-em {
  font-style: italic;
}
</style>
