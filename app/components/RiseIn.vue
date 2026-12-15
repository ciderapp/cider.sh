<script setup lang="ts">
const box = useTemplateRef('box')
const armed = ref(false)
const seen = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  const element = box.value
  if (!element) return
  if (element.getBoundingClientRect().top < innerHeight) {
    seen.value = true
    return
  }
  armed.value = true
  observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(entry => entry.isIntersecting)) return
      seen.value = true
      observer?.disconnect()
    },
    { rootMargin: '0px 0px -12% 0px' },
  )
  observer.observe(element)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="box" class="rise-in" :data-armed="armed || undefined" :data-seen="seen || undefined">
    <slot />
  </div>
</template>

<style scoped>
.rise-in {
  transition:
    opacity 540ms ease,
    transform 540ms var(--ease-arrive);
}

.rise-in[data-armed]:not([data-seen]) {
  opacity: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .rise-in[data-armed]:not([data-seen]) {
    transform: translateY(12px);
  }
}
</style>
