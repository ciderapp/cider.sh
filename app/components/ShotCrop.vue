<script setup lang="ts">
const props = defineProps<{
  name: string
  light?: string
  alt: string
  sizes: string
}>()

const set = (name: string, type: string) => `/screens/${name}-1998.${type} 1998w, /screens/${name}-3996.${type} 3996w`

const variants = computed(() =>
  props.light
    ? [{ name: props.name, only: 'only-dark' }, { name: props.light, only: 'only-light' }]
    : [{ name: props.name, only: undefined }],
)
</script>

<template>
  <div class="shot-crop">
    <div class="shot-crop-frame">
      <picture v-for="variant in variants" :key="variant.name" :class="variant.only">
        <source type="image/avif" :srcset="set(variant.name, 'avif')" :sizes="sizes">
        <source type="image/webp" :srcset="set(variant.name, 'webp')" :sizes="sizes">
        <img
          class="shot-crop-image"
          :src="`/screens/${variant.name}-1998.webp`"
          :alt="alt"
          width="3996"
          height="1996"
          decoding="async"
          loading="lazy"
        >
      </picture>
    </div>
  </div>
</template>

<style scoped>
.shot-crop {
  overflow: hidden;
}

.shot-crop-frame {
  position: relative;
  aspect-ratio: calc(var(--x1) - var(--x0)) / calc(var(--y1) - var(--y0));
}

.shot-crop-image {
  position: absolute;
  top: calc(var(--y0) / (var(--y1) - var(--y0)) * -100%);
  left: calc(var(--x0) / (var(--x1) - var(--x0)) * -100%);
  width: calc(1998 / (var(--x1) - var(--x0)) * 100%);
  max-width: none;
  height: auto;
}
</style>
