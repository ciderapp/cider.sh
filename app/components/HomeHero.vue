<script setup lang="ts">
import { heroShots } from '~/data/shots'

const front = ref(1)
const leaving = ref(-1)
const crossing = ref(-1)
const under = ref(false)
let swapping = 0
let dropping = 0
const hero = useTemplateRef('hero')
const lights = useTemplateRef('lights')
const slots = useTemplateRef('slots')

function position(index: number) {
  const count = heroShots.length
  const turn = (index - front.value + count) % count
  return turn === count - 1 ? -1 : turn
}

function bring(index: number) {
  if (index === front.value) return
  clearTimeout(swapping)
  clearTimeout(dropping)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    leaving.value = front.value
    crossing.value = heroShots.findIndex((_, slot) => slot !== index && slot !== front.value)
    under.value = false
    dropping = window.setTimeout(() => {
      under.value = true
    }, 425)
  }
  front.value = index
  swapping = window.setTimeout(() => {
    leaving.value = -1
    crossing.value = -1
    swapping = 0
  }, 900)
}

const lean = { x: 0, y: 0 }
const target = { x: 0, y: 0 }
let frame = 0

function place(element: HTMLElement | null | undefined, depth: number) {
  if (element) element.style.translate = `${(lean.x * depth).toFixed(2)}px ${(lean.y * depth).toFixed(2)}px`
}

function settle() {
  lean.x += (target.x - lean.x) * 0.09
  lean.y += (target.y - lean.y) * 0.09
  place(lights.value, -26)
  slots.value?.forEach((slot, index) => place(slot, position(index) === 0 ? 6 : 15))
  const resting = Math.abs(target.x - lean.x) < 0.002 && Math.abs(target.y - lean.y) < 0.002
  frame = resting ? 0 : requestAnimationFrame(settle)
}

function follow(event: PointerEvent) {
  target.x = (event.clientX / innerWidth) * 2 - 1
  target.y = (event.clientY / innerHeight) * 2 - 1
  if (!frame) frame = requestAnimationFrame(settle)
}

function release() {
  target.x = 0
  target.y = 0
  if (!frame) frame = requestAnimationFrame(settle)
}

onMounted(() => {
  const section = hero.value
  const pointer = matchMedia('(hover: hover) and (pointer: fine)').matches
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!section || !pointer || still) return
  section.addEventListener('pointermove', follow, { passive: true })
  section.addEventListener('pointerleave', release, { passive: true })
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearTimeout(swapping)
  clearTimeout(dropping)
})
</script>

<template>
  <section ref="hero" class="home-hero" :data-front="heroShots[front]?.name">
    <HeroCopy />

    <div class="home-hero-stage">
      <div ref="lights" class="home-hero-lights" aria-hidden="true">
        <div
          v-for="(shot, index) in heroShots"
          :key="shot.name"
          class="home-hero-light"
          :data-shot="shot.name"
          :data-on="front === index || undefined"
        />
      </div>

      <div
        v-for="(shot, index) in heroShots"
        :key="shot.name"
        ref="slots"
        class="home-hero-slot"
        :data-pos="position(index)"
        :data-leaving="leaving === index ? (under ? 'under' : 'over') : undefined"
        :data-crossing="crossing === index || undefined"
      >
        <HeroShot class="home-hero-shot" :name="shot.name" :light="shot.light" :alt="shot.alt" :priority="index === 1" />
        <span v-if="index === 1" class="home-hero-beam" aria-hidden="true" />
        <button
          v-if="Math.abs(position(index)) === 1"
          class="home-hero-pick"
          type="button"
          :aria-label="`Bring the ${shot.label} screenshot to the front`"
          @click="bring(index)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  --shot: min(1240px, 78vw);
  --tint: #e07aa0;
  position: relative;
  overflow-x: clip;
}

.home-hero[data-front='artist-dark'] {
  --tint: #b8b2a0;
}

.home-hero[data-front='home-dark'] {
  --tint: #f07a90;
}

.home-hero-stage {
  position: relative;
  z-index: 0;
  display: grid;
  justify-content: center;
  margin-top: clamp(32px, 5vh, 56px);
}

.home-hero-lights {
  position: absolute;
  top: -70%;
  bottom: -15%;
  left: calc(50% - var(--shot) * 1.2);
  width: calc(var(--shot) * 2.4);
  mask-image: linear-gradient(black 78%, transparent);
  opacity: 0.86;
  pointer-events: none;
  transition:
    opacity 400ms ease,
    scale 600ms var(--ease-out);
  animation: home-hero-fade 1400ms ease 200ms backwards;
}

.home-hero-lights::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('/noise.png');
  mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, black 55%, transparent);
  opacity: 0.03;
}

@media (hover: hover) and (pointer: fine) {
  .home-hero:has(.hero-copy-actions .btn:hover) .home-hero-lights {
    opacity: 1;
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .home-hero:has(.hero-copy-actions .btn:hover) .home-hero-lights {
    scale: 1.05;
  }
}

.home-hero-light {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 16% 7% at 50% 38% in oklab, rgb(var(--spill) / 0.46), rgb(var(--spill) / 0.3) 22%, rgb(var(--spill) / 0.15) 46%, rgb(var(--spill) / 0.05) 72%, transparent),
    radial-gradient(ellipse 26% 36% at 50% 52% in oklab, rgb(var(--core) / 0.6), rgb(var(--core) / 0.4) 22%, rgb(var(--core) / 0.2) 46%, rgb(var(--core) / 0.06) 72%, transparent),
    radial-gradient(ellipse 36% 32% at 50% 36% in oklab, rgb(var(--halo) / 0.55), rgb(var(--halo) / 0.36) 22%, rgb(var(--halo) / 0.18) 46%, rgb(var(--halo) / 0.06) 72%, transparent),
    radial-gradient(ellipse 17% 30% at 26% 62% in oklab, rgb(var(--side) / 0.45), rgb(var(--side) / 0.3) 22%, rgb(var(--side) / 0.14) 46%, rgb(var(--side) / 0.05) 72%, transparent),
    radial-gradient(ellipse 17% 30% at 74% 62% in oklab, rgb(var(--side) / 0.45), rgb(var(--side) / 0.3) 22%, rgb(var(--side) / 0.14) 46%, rgb(var(--side) / 0.05) 72%, transparent),
    radial-gradient(ellipse 40% 22% at 50% 98% in oklab, rgb(var(--floor) / 0.4), rgb(var(--floor) / 0.26) 22%, rgb(var(--floor) / 0.12) 46%, rgb(var(--floor) / 0.04) 72%, transparent);
  opacity: 0;
  transition: opacity 700ms ease;
}

.home-hero-light[data-on] {
  opacity: 1;
}

.home-hero-light[data-shot='artist-dark'] {
  --spill: 222 214 196;
  --core: 132 120 98;
  --halo: 62 76 66;
  --side: 70 84 80;
  --floor: 44 42 36;
}

.home-hero-light[data-shot='album-dark'] {
  --spill: 240 170 200;
  --core: 196 58 112;
  --halo: 104 30 72;
  --side: 60 48 110;
  --floor: 52 16 38;
}

.home-hero-light[data-shot='home-dark'] {
  --spill: 255 170 180;
  --core: 230 70 100;
  --halo: 120 60 150;
  --side: 60 90 170;
  --floor: 80 30 45;
}

.home-hero-slot {
  position: relative;
  z-index: 3;
  grid-area: 1 / 1;
  width: var(--shot);
}

.home-hero-slot::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
  border-radius: var(--radius-shot);
  background: var(--paper);
  opacity: 0;
  pointer-events: none;
  transition: opacity 600ms ease;
}

.home-hero-slot[data-pos='-1']::after,
.home-hero-slot[data-pos='1']::after {
  opacity: 0.46;
}

@media (hover: hover) and (pointer: fine) {
  .home-hero-slot[data-pos='-1']:hover::after,
  .home-hero-slot[data-pos='1']:hover::after {
    opacity: 0.22;
    transition-duration: 200ms;
  }
}

.home-hero-slot[data-pos='-1'] {
  z-index: 2;
  transform: translateX(-20%) scale(0.86);
}

.home-hero-slot[data-pos='1'] {
  z-index: 2;
  transform: translateX(20%) scale(0.86);
}

/* stays on top until script drops it at the midpoint of the swap */
.home-hero-slot[data-leaving='over'] {
  z-index: 4;
}

.home-hero-slot[data-crossing] {
  z-index: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .home-hero-slot {
    transition: transform 850ms var(--ease-in-out);
  }

  .home-hero-slot[data-leaving] {
    animation: home-hero-leave 850ms ease;
  }
}

.home-hero-shot,
.home-hero-slot::after {
  animation: home-hero-fade 500ms ease 300ms backwards;
}

@media (prefers-reduced-motion: no-preference) {
  .home-hero-slot:nth-child(3) .home-hero-shot {
    animation: home-hero-rise 900ms var(--ease-out) 300ms backwards;
  }

  .home-hero-slot:nth-child(2) .home-hero-shot,
  .home-hero-slot:nth-child(4) .home-hero-shot,
  .home-hero-slot:nth-child(2)::after,
  .home-hero-slot:nth-child(4)::after {
    animation: home-hero-fan 1000ms var(--ease-out) 520ms backwards;
  }
}

.home-hero-beam {
  position: absolute;
  inset: 0;
  z-index: 2;
  padding: 1.5px;
  border-radius: var(--radius-shot);
  background: conic-gradient(from var(--beam), transparent 0 76%, color-mix(in srgb, var(--tint), white 45%) 90%, transparent);
  mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: 0;
  pointer-events: none;
}

@media (prefers-reduced-motion: no-preference) {
  .home-hero-beam {
    animation: home-hero-beam 1700ms var(--ease-in-out) 1000ms;
  }
}

.home-hero-pick {
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: var(--radius-shot);
  cursor: pointer;
}

@keyframes home-hero-fade {
  from {
    opacity: 0;
  }
}

@keyframes home-hero-rise {
  from {
    opacity: 0;
    transform: translateY(12%);
  }
}

@keyframes home-hero-fan {
  from {
    opacity: 0;
    transform: translateY(8%) scale(0.84);
  }
}

@keyframes home-hero-leave {
  0%,
  38% {
    opacity: 1;
  }

  48%,
  52% {
    opacity: 0;
  }

  64%,
  100% {
    opacity: 1;
  }
}

@keyframes home-hero-beam {
  0% {
    --beam: 190deg;
    opacity: 0;
  }

  18% {
    opacity: 1;
  }

  78% {
    opacity: 1;
  }

  100% {
    --beam: 460deg;
    opacity: 0;
  }
}
</style>
