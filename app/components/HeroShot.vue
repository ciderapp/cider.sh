<script setup lang="ts">
const props = withDefaults(defineProps<{
  name: string
  light?: string
  alt: string
  priority?: boolean
  sizes?: string
  width?: number
  height?: number
}>(), { width: 3996, height: 1996 })

const sizes = computed(() => props.sizes ?? '(width >= 80rem) 1240px, 78vw')
const widths = computed(() => (props.width > 2000 ? [props.width / 4, props.width / 2, props.width] : [props.width / 2, props.width]))
const set = (name: string, type: string) => widths.value.map(width => `/screens/${name}-${width}.${type} ${width}w`).join(', ')

const variants = computed(() =>
  props.light
    ? [
        { name: props.name, only: 'only-dark', system: 'not (prefers-color-scheme: light)' },
        { name: props.light, only: 'only-light', system: '(prefers-color-scheme: light)' },
      ]
    : [{ name: props.name, only: undefined, system: undefined }],
)

if (props.priority) {
  useHead({
    link: variants.value.map(variant => ({
      rel: 'preload',
      as: 'image',
      type: 'image/avif',
      imagesrcset: set(variant.name, 'avif'),
      imagesizes: sizes.value,
      fetchpriority: 'high',
      media: variant.system,
    })),
  })
}
</script>

<template>
  <figure class="hero-shot glaze" :style="{ aspectRatio: `${width} / ${height}` }">
    <picture v-for="variant in variants" :key="variant.name" :class="variant.only">
      <source type="image/avif" :srcset="set(variant.name, 'avif')" :sizes="sizes">
      <source type="image/webp" :srcset="set(variant.name, 'webp')" :sizes="sizes">
      <img
        class="hero-shot-image"
        :src="`/screens/${variant.name}-${widths.at(-2)}.webp`"
        :alt="alt"
        :width="width"
        :height="height"
        decoding="async"
        loading="lazy"
        :fetchpriority="priority ? 'high' : 'low'"
      >
    </picture>
  </figure>
</template>

<style scoped>
.hero-shot {
  overflow: hidden;
  border-radius: var(--radius-shot);
  background: color-mix(in srgb, var(--paper), white 4%);
  box-shadow:
    0 2px 6px light-dark(rgb(0 0 0 / 0.08), rgb(0 0 0 / 0.3)),
    0 32px 90px light-dark(rgb(0 0 0 / 0.18), rgb(0 0 0 / 0.55));
}

.hero-shot-image {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
