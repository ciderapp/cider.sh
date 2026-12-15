<script setup lang="ts">
import type { StageLobe } from '~/components/StageLight.vue'
import { androidNeeds, androidPagePath, androidShots, nowPlayingShot } from '~/data/android'

const sizes = '(width >= 81.25rem) 260px, (width < 42.5rem) 136px, 20vw'

const lobes: StageLobe[] = [
  { tone: 'phones-floor', size: '44% 20%', at: '50% 96%', strength: 0.4 },
  { tone: 'phones-left', size: '18% 36%', at: '27% 58%', strength: 0.4 },
  { tone: 'phones-right', size: '18% 36%', at: '73% 58%', strength: 0.4 },
  { tone: 'phones-centre', size: '22% 46%', at: '50% 44%', strength: 0.5 },
]

const fan = useTemplateRef<HTMLElement>('fan')
const armed = ref(false)
const open = ref(false)
const pointed = ref(-1)
let observer: IntersectionObserver | undefined

const caption = computed(() => androidShots[pointed.value]?.label ?? nowPlayingShot.label)

onMounted(() => {
  const element = fan.value
  if (!element) return
  const linked = CSS.supports('animation-timeline: view()')
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (linked || still || element.getBoundingClientRect().top < innerHeight * 0.6) {
    open.value = true
    return
  }
  armed.value = true
  observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(entry => entry.isIntersecting)) return
      open.value = true
      observer?.disconnect()
    },
    { rootMargin: '0px 0px -38% 0px' },
  )
  observer.observe(element)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="android" class="home-android" aria-labelledby="home-android-title">
    <SectionHead
      id="home-android-title"
      lede="We built it natively for phones, tablets and headsets, and it’s now in&nbsp;beta."
      :fact="androidNeeds"
    >
      <template #title>
        Cider, now on Android.
      </template>
      <p class="home-android-more">
        <TextLink :href="androidPagePath">
          See Cider for Android
        </TextLink>
      </p>
    </SectionHead>

    <div
      ref="fan"
      class="home-android-fan"
      :data-armed="armed || undefined"
      :data-open="open || undefined"
    >
      <StageLight class="home-android-light" :lobes="lobes" />
      <figure
        v-for="(shot, index) in androidShots"
        :key="shot.name"
        class="home-android-card glaze"
        :data-place="index - 2"
        @pointerenter="pointed = index"
        @pointerleave="pointed = -1"
      >
        <PhoneScreen :shot="shot" :sizes="sizes" />
        <span class="home-android-shade" aria-hidden="true" />
      </figure>
      <p class="home-android-caption" aria-hidden="true">
        {{ caption }}
      </p>
    </div>
  </section>
</template>

<style scoped>
@property --hand-open {
  syntax: '<number>';
  inherits: true;
  initial-value: 1;
}

.home-android {
  --card: clamp(136px, 20vw, 260px);
  --step: 7deg;
  overflow-x: clip;
  scroll-margin-top: var(--header);
  padding-top: var(--section-break);
}

@media (width >= 40rem) {
  .home-android {
    --step: 12deg;
  }
}

.home-android-more {
  margin-top: 16px;
  font: var(--type-body);
}

.home-android-fan {
  position: relative;
  height: calc(var(--card) * 2.226 * 1.25);
  margin-top: 48px;
}

.home-android-fan[data-armed]:not([data-open]) {
  --hand-open: 0.1;
}

@media (width >= 64rem) {
  .home-android-fan {
    margin-top: 64px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .home-android-fan {
      animation: home-android-open linear both;
      animation-timeline: view();
      animation-range: entry 15% cover 45%;
    }
  }
}

@keyframes home-android-open {
  from {
    --hand-open: 0.1;
  }

  to {
    --hand-open: 1;
  }
}

.home-android-light {
  inset: -20% auto -10% calc(50% - var(--card) * 2.2);
  width: calc(var(--card) * 4.4);
  opacity: 0.8;
}

@media (width >= 40rem) {
  .home-android-light {
    left: calc(50% - var(--card) * 3.3);
    width: calc(var(--card) * 6.6);
  }
}

.home-android-card {
  --place: 0;
  --shade: 0;
  --stagger: 0s;
  --turn: calc(var(--place) * var(--step));
  --screen-radius: calc(var(--card) * 0.11);
  position: absolute;
  top: 0;
  left: 50%;
  z-index: calc(3 - max(var(--place), var(--place) * -1));
  width: var(--card);
  margin-left: calc(var(--card) / -2);
  padding: calc(var(--card) * 0.022);
  border-radius: calc(var(--card) * 0.13);
  background: #1c1c1e;
  box-shadow:
    0 2px 6px light-dark(rgb(0 0 0 / 0.1), rgb(0 0 0 / 0.35)),
    0 28px 70px light-dark(rgb(0 0 0 / 0.18), rgb(0 0 0 / 0.45));
  transform-origin: 50% 200%;
  rotate: calc(var(--turn) * var(--hand-open));
}

.home-android-card[data-place='-2'] {
  --place: -2;
  --shade: 0.42;
  --stagger: 90ms;
}

.home-android-card[data-place='-1'] {
  --place: -1;
  --shade: 0.26;
  --stagger: 40ms;
}

.home-android-card[data-place='1'] {
  --place: 1;
  --shade: 0.26;
  --stagger: 40ms;
}

.home-android-card[data-place='2'] {
  --place: 2;
  --shade: 0.42;
  --stagger: 90ms;
}

@media (prefers-reduced-motion: no-preference) {
  .home-android-card {
    transition: transform 260ms var(--ease-out);
  }

  .home-android-fan[data-armed] .home-android-card {
    transition:
      rotate var(--t-ceremony) var(--ease-out) var(--stagger),
      transform 260ms var(--ease-out);
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .home-android-fan[data-open] .home-android-card:hover {
    transform: translateY(calc(var(--card) * -0.08));
  }
}

.home-android-shade {
  position: absolute;
  inset: calc(var(--card) * 0.022);
  border-radius: var(--screen-radius);
  background: var(--paper);
  opacity: var(--shade);
  pointer-events: none;
  transition: opacity var(--t-state) ease;
}

@media (hover: hover) and (pointer: fine) {
  .home-android-card:hover .home-android-shade {
    opacity: 0;
    transition-duration: 0s;
  }
}

.home-android-caption {
  position: absolute;
  top: calc(var(--card) * 2.172 + 24px);
  left: 50%;
  z-index: 4;
  width: calc(var(--card) * 1.5);
  margin-left: calc(var(--card) * -0.75);
  color: var(--ink-3);
  font: var(--type-small);
  text-align: center;
  text-wrap: balance;
  pointer-events: none;
}
</style>
