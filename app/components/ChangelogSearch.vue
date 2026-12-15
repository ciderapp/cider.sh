<script setup lang="ts">
const query = defineModel<string>({ required: true })

withDefaults(defineProps<{
  placeholder?: string
}>(), { placeholder: 'Search every release' })

const emit = defineEmits<{
  submit: []
  down: []
  reach: []
}>()

const field = useTemplateRef('field')

function focus() {
  field.value?.focus()
}

function clear() {
  query.value = ''
  focus()
}

function onKey(event: KeyboardEvent) {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return
  const target = event.target
  if (target instanceof HTMLElement && (target.isContentEditable || /^(?:INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return
  // the rail's copy of the field is hidden on a narrow screen
  if (!field.value?.offsetParent) return
  event.preventDefault()
  focus()
}

onMounted(() => addEventListener('keydown', onKey))
onBeforeUnmount(() => removeEventListener('keydown', onKey))

defineExpose({ focus })
</script>

<template>
  <form class="changelog-search glaze" role="search" action="/changelogs" @submit.prevent="emit('submit')">
    <span class="changelog-search-icon i-cider:search" aria-hidden="true" />
    <label class="visually-hidden" for="changelog-search-field">Search the changelog</label>
    <input
      id="changelog-search-field"
      ref="field"
      v-model="query"
      class="changelog-search-field"
      type="search"
      name="q"
      :placeholder="placeholder"
      autocomplete="off"
      autocapitalize="off"
      spellcheck="false"
      enterkeyhint="search"
      @focus="emit('reach')"
      @keydown.down.prevent="emit('down')"
      @keydown.esc="clear"
    >
    <button v-if="query" class="changelog-search-clear" type="button" aria-label="Clear the search" @click="clear">
      <span class="i-cider:close" aria-hidden="true" />
    </button>
    <kbd v-else class="changelog-search-key" aria-hidden="true">/</kbd>
  </form>
</template>

<style scoped>
.changelog-search {
  --tint: var(--ink);
  display: flex;
  gap: 10px;
  align-items: center;
  min-height: 52px;
  padding-inline: 18px 8px;
  border-radius: var(--pill);
  background: color-mix(in srgb, var(--paper), var(--ink) 3%);
  cursor: text;
}

.changelog-search:has(.changelog-search-field:focus-visible) {
  outline: 2px solid var(--key);
  outline-offset: 2px;
}

.changelog-search-icon {
  color: var(--ink-3);
  font-size: 20px;
}

.changelog-search-field {
  position: relative;
  z-index: 2;
  flex: 1;
  min-width: 0;
  height: 44px;
  background: none;
  color: var(--ink);
  font-size: 16px;
}

.changelog-search-field:focus-visible {
  outline: none;
}

.changelog-search-field::placeholder {
  color: var(--ink-3);
}

.changelog-search-field::-webkit-search-cancel-button {
  display: none;
}

.changelog-search-clear {
  position: relative;
  z-index: 2;
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--ink-2);
  font-size: 18px;
  cursor: pointer;
  transition: background-color var(--t-response);
}

@media (hover: hover) and (pointer: fine) {
  .changelog-search-clear:hover {
    background: var(--fill-hover);
    color: var(--ink);
    transition-duration: 0s;
  }
}

@media (pointer: coarse) {
  .changelog-search-clear {
    width: 44px;
    height: 44px;
  }
}

.changelog-search-key {
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  margin-right: 8px;
  border-radius: 7px;
  background: var(--fill);
  color: var(--ink-3);
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 500;
}

@media (pointer: coarse) {
  .changelog-search-key {
    display: none;
  }
}
</style>
