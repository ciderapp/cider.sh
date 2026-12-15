<script setup lang="ts">
import type { AndroidShot } from '~/data/android'

const props = defineProps<{
  shot: AndroidShot
  sizes: string
  eager?: boolean
}>()

const variants = computed(() =>
  props.shot.light
    ? [{ name: props.shot.name, only: 'only-dark' }, { name: props.shot.light, only: 'only-light' }]
    : [{ name: props.shot.name, only: undefined }],
)

const sourceSet = (name: string, type: string) => `/android/${name}-720.${type} 720w, /android/${name}-1344.${type} 1344w`
</script>

<template>
  <picture v-for="variant in variants" :key="variant.name" :class="variant.only">
    <source type="image/avif" :srcset="sourceSet(variant.name, 'avif')" :sizes="sizes">
    <img
      class="phone-screen"
      :src="`/android/${variant.name}-720.webp`"
      :srcset="sourceSet(variant.name, 'webp')"
      :sizes="sizes"
      :alt="shot.alt"
      width="720"
      height="1603"
      decoding="async"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
    >
  </picture>
</template>

<style scoped>
.phone-screen {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--screen-radius, 0);
}
</style>
