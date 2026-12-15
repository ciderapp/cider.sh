<script setup lang="ts">
const dark = ref(true)

onMounted(() => {
  dark.value = !document.documentElement.classList.contains('light')
})

const { morphing } = useSunMoon(dark)

function fetchOtherCaptures() {
  const hidden = [...document.querySelectorAll<HTMLImageElement>('.only-light img, .only-dark img')].filter(image => !image.offsetParent)
  hidden.forEach((image) => {
    image.loading = 'eager'
  })
  return hidden
}

async function switchTheme() {
  const root = document.documentElement
  const next = dark.value ? 'light' : 'dark'
  const decoded = Promise.allSettled(fetchOtherCaptures().map(image => image.decode()))
  await Promise.race([decoded, new Promise(resolve => setTimeout(resolve, 600))])

  const apply = () => {
    root.classList.remove('light', 'dark')
    root.classList.add(next)
    dark.value = next === 'dark'
  }
  if ('startViewTransition' in document) document.startViewTransition(apply)
  else apply()
  localStorage.setItem('theme', next)
}
</script>

<template>
  <button
    class="theme-toggle btn glaze"
    type="button"
    aria-label="Switch between light and dark"
    @pointerenter="fetchOtherCaptures"
    @focus="fetchOtherCaptures"
    @click="switchTheme"
  >
    <svg class="theme-toggle-icon" :class="{ morphing }" viewBox="0 0 20 20" aria-hidden="true">
      <path class="theme-toggle-moon" d="M16.2 12.4A6.6 6.6 0 0 1 7.6 3.8a6.6 6.6 0 1 0 8.6 8.6Z" />
      <g class="theme-toggle-sun">
        <circle cx="10" cy="10" r="3.4" />
        <path d="M10 2.2v1.6M10 16.2v1.6M2.2 10h1.6M16.2 10h1.6M4.5 4.5l1.1 1.1M14.4 14.4l1.1 1.1M4.5 15.5l1.1-1.1M14.4 5.6l1.1-1.1" />
      </g>
      <g class="theme-toggle-morph">
        <path ref="disk" />
        <line v-for="i in 8" :key="i" ref="rays" />
      </g>
    </svg>
  </button>
</template>

<style scoped>
.theme-toggle {
  width: 36px;
  padding: 0;
  font-size: 18px;
  view-transition-name: theme-toggle;
}

@media (pointer: coarse) {
  .theme-toggle {
    width: 44px;
  }
}

.theme-toggle-icon {
  position: relative;
  z-index: 2;
  width: 1em;
  height: 1em;
  overflow: visible;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.theme-toggle-sun,
.theme-toggle-morph,
:root.dark .theme-toggle-moon {
  display: none;
}

:root.dark .theme-toggle-sun {
  display: inline;
}

.theme-toggle-icon.morphing .theme-toggle-moon,
.theme-toggle-icon.morphing .theme-toggle-sun {
  display: none;
}

.theme-toggle-icon.morphing .theme-toggle-morph {
  display: inline;
}
</style>
