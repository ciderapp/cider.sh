<script setup lang="ts">
export interface ContentsHeading {
  id: string
  text: string
  depth: 2 | 3
}

const props = defineProps<{ headings: ContentsHeading[] }>()

const LINE_PX = 120

const active = ref(props.headings[0]?.id ?? '')
const marker = ref<{ translate: string, scale: string }>()
const list = useTemplateRef('list')
let observer: IntersectionObserver | undefined

function placeMarker() {
  const link = list.value?.querySelector<HTMLElement>('[aria-current]')
  marker.value = link ? { translate: `0 ${link.offsetTop}px`, scale: `1 ${link.offsetHeight}` } : undefined
}

function findActive() {
  let reached = props.headings[0]?.id ?? ''
  for (const heading of props.headings) {
    const element = document.getElementById(heading.id)
    if (element && element.getBoundingClientRect().top <= LINE_PX + 1) reached = heading.id
  }
  active.value = reached
}

watch(active, placeMarker, { flush: 'post' })

onMounted(() => {
  observer = new IntersectionObserver(findActive, { rootMargin: `-${LINE_PX}px 0px 0px 0px`, threshold: [0, 1] })
  for (const heading of props.headings) {
    const element = document.getElementById(heading.id)
    if (element) observer.observe(element)
  }
  placeMarker()
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <nav class="changelog-contents" aria-labelledby="changelog-contents-title">
    <p id="changelog-contents-title" class="changelog-contents-title">On this page</p>
    <div ref="list" class="changelog-contents-scroll">
      <span v-if="marker" class="changelog-contents-marker" :style="marker" aria-hidden="true" />
      <ul class="changelog-contents-list" role="list">
        <li v-for="heading in headings" :key="heading.id">
          <a
            class="changelog-contents-link"
            :href="`#${heading.id}`"
            :data-depth="heading.depth"
            :aria-current="active === heading.id ? 'location' : undefined"
          >
            {{ heading.text }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.changelog-contents {
  display: flex;
  flex-direction: column;
  max-height: calc(100dvh - var(--header) - 64px);
}

.changelog-contents-title {
  flex: none;
  color: var(--ink-3);
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 500;
  line-height: 28px;
}

.changelog-contents-scroll {
  position: relative;
  min-height: 0;
  margin-top: 6px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}

.changelog-contents-list {
  box-shadow: inset 1px 0 0 var(--fill-hover);
}

.changelog-contents-marker {
  position: absolute;
  top: 0;
  left: 0;
  width: 1px;
  height: 1px;
  background: var(--ink);
  transform-origin: top;
}

@media (prefers-reduced-motion: no-preference) {
  .changelog-contents-marker {
    transition:
      translate 260ms var(--ease-out),
      scale 260ms var(--ease-out);
  }
}

.changelog-contents-link {
  display: block;
  padding: 5px 0 5px 16px;
  color: var(--ink-3);
  font-size: 14px;
  line-height: 20px;
  outline-offset: -2px;
  transition: color var(--t-state);
}

.changelog-contents-link[data-depth='3'] {
  padding-left: 30px;
}

.changelog-contents-link[aria-current] {
  color: var(--ink);
}

@media (hover: hover) and (pointer: fine) {
  .changelog-contents-link:hover {
    color: var(--ink);
    transition-duration: 0s;
  }
}

@media (pointer: coarse) {
  .changelog-contents-link {
    padding-block: 12px;
  }
}
</style>
