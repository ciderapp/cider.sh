<script setup lang="ts">
import type { NoteItem } from '#shared/utils/release-notes'

defineProps<{ items: NoteItem[] }>()
</script>

<template>
  <ul class="changelog-notes-list" role="list">
    <li v-for="(item, index) in items" :key="index" class="changelog-notes-item">
      <ChangelogInline :parts="item.inline" />
      <ChangelogNotesList v-if="item.children.length" class="changelog-notes-nested" :items="item.children" />
    </li>
  </ul>
</template>

<style scoped>
.changelog-notes-list {
  display: grid;
  gap: 10px;
  max-width: 70ch;
}

.changelog-notes-nested {
  margin-top: 10px;
}

.changelog-notes-item {
  position: relative;
  padding-left: 22px;
  text-wrap: pretty;
}

.changelog-notes-item::before {
  content: '';
  position: absolute;
  top: 0.68em;
  left: 4px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--ink-3);
}
</style>
