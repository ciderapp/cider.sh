<script setup lang="ts">
import type { NoteBlock } from '#shared/utils/release-notes'

defineProps<{ blocks: NoteBlock[] }>()
</script>

<template>
  <div class="changelog-notes">
    <template v-for="(block, index) in blocks" :key="index">
      <component :is="`h${block.depth}`" v-if="block.kind === 'heading'" :id="block.id" class="changelog-notes-heading reveal" :data-depth="block.depth">
        <ChangelogInline :parts="block.inline" />
      </component>
      <p v-else-if="block.kind === 'paragraph'" class="changelog-notes-text reveal">
        <ChangelogInline :parts="block.inline" />
      </p>
      <ChangelogNotesList v-else class="changelog-notes-bullets reveal" :items="block.items" />
    </template>
  </div>
</template>

<style scoped>
.changelog-notes {
  color: var(--ink-2);
  font-size: 17px;
  line-height: 28px;
}

.changelog-notes-heading {
  color: var(--ink);
  font-family: var(--font-display);
  font-weight: 600;
  scroll-margin-top: calc(var(--header) + 40px);
  text-wrap: balance;
}

.changelog-notes-heading[data-depth='2'] {
  margin-top: 56px;
  padding-top: 32px;
  box-shadow: inset 0 1px 0 var(--fill-hover);
  font-size: clamp(24px, 2.2vw, 30px);
  letter-spacing: -0.025em;
  line-height: 1.15;
}

.changelog-notes-heading[data-depth='3'] {
  margin-top: 40px;
  font-size: 20px;
  letter-spacing: -0.015em;
  line-height: 26px;
}

.changelog-notes-heading[data-depth='4'] {
  margin-top: 28px;
  font-size: 16px;
  line-height: 24px;
}

.changelog-notes-heading:first-child {
  margin-top: 0;
}

.changelog-notes-text {
  max-width: 70ch;
  margin-top: 16px;
  text-wrap: pretty;
}

.changelog-notes-text:first-child {
  margin-top: 0;
}

.changelog-notes-bullets {
  margin-top: 16px;
}

.changelog-notes-bullets:first-child {
  margin-top: 0;
}
</style>
