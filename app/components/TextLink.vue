<script setup lang="ts">
defineProps<{
  href: string
  external?: boolean
}>()
</script>

<template>
  <NuxtLink
    class="text-link"
    :to="href"
    :target="external ? '_blank' : null"
  >
    <slot />
  </NuxtLink>
</template>

<style scoped>
.text-link {
  --hl: var(--t-response);
  border-radius: 4px;
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--ink-3);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 0.22em;
  transition: text-decoration-color var(--hl);
}

@media (hover: hover) and (pointer: fine) {
  .text-link:hover {
    --hl: 0s;
    text-decoration-color: var(--ink);
  }
}
</style>
