<script setup lang="ts">
import type { ReleaseHighlight } from '#shared/types/changelog'

defineProps<{ highlights: ReleaseHighlight[] }>()
</script>

<template>
  <dl class="changelog-highlights">
    <div v-for="highlight in highlights" :key="highlight.name" class="changelog-highlights-item reveal">
      <dt class="changelog-highlights-name">{{ highlight.name }}</dt>
      <dd class="changelog-highlights-text">{{ highlight.desc }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.changelog-highlights {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
  gap: 24px 32px;
}

.changelog-highlights-item {
  padding-top: 14px;
  box-shadow: inset 0 1px 0 var(--fill-hover);
}

.changelog-highlights-name {
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 500;
  line-height: 22px;
}

.changelog-highlights-text {
  margin-top: 4px;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 22px;
  text-wrap: pretty;
}
</style>
