<script setup lang="ts">
import { androidFeatures, androidNeeds, androidShots, androidTaproomUrl, nowPlayingShot, questPoints } from '~/data/android'

const description = 'Apple Music on your Android phone and Meta Quest & Steam Frame. In beta for pre-orders and supporters.'

useSeoMeta({
  title: 'Cider for Android',
  description,
  ogTitle: 'Cider for Android',
  ogDescription: description,
})

const gallery = androidShots.filter(shot => shot !== nowPlayingShot)

const video = useTemplateRef('video')
const still = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  const element = video.value
  if (!element) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    still.value = true
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0]
      if (!entry) return
      if (entry.isIntersecting) void play(element)
      else element.pause()
    },
    { threshold: 0.4 },
  )
  observer.observe(element)
})

onBeforeUnmount(() => observer?.disconnect())

async function play(element: HTMLVideoElement) {
  try {
    await element.play()
  }
  catch (error: unknown) {
    if (!(error instanceof DOMException)) throw error
    if (error.name === 'NotAllowedError') {
      still.value = true
      observer?.disconnect()
    }
    else if (error.name !== 'AbortError') {
      throw error
    }
  }
}

const row = useTemplateRef('row')
const rowArmed = ref(false)
const rowSeen = ref(false)
let rowObserver: IntersectionObserver | undefined

onMounted(() => {
  const element = row.value
  if (!element) return
  if (element.getBoundingClientRect().top < innerHeight * 0.75) {
    rowSeen.value = true
    return
  }
  rowArmed.value = true
  rowObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some(entry => entry.isIntersecting)) return
      rowSeen.value = true
      rowObserver?.disconnect()
    },
    { rootMargin: '0px 0px -22% 0px' },
  )
  rowObserver.observe(element)
})

onBeforeUnmount(() => rowObserver?.disconnect())
</script>

<template>
  <main id="main" class="android">
    <section class="wrap android-hero" aria-labelledby="android-title">
      <div class="android-hero-copy">
        <p class="android-hero-status">In beta for pre-orders and supporters.</p>

        <h1 id="android-title" class="android-title">Cider, now on Android.</h1>

        <p class="android-lead">
          Apple Music on your Android phone, complete with the look and feel of Cider on your computer.
        </p>

        <a class="btn btn-primary btn-large" :href="androidTaproomUrl" target="_blank" rel="noopener">Get Cider for Android</a>
        <p class="android-hero-note">It’s on Taproom while it’s in beta, and it’ll come to Google Play once it’s out.</p>
        <p class="android-hero-needs">{{ androidNeeds }}</p>
      </div>

      <figure class="android-phone android-hero-phone glaze">
        <PhoneScreen :shot="nowPlayingShot" sizes="(width >= 64rem) 340px, 64vw" eager />
      </figure>
    </section>

    <section class="wrap android-section" aria-labelledby="android-features-title">
      <h2 id="android-features-title" class="android-heading">
        <span class="android-heading-line">The Cider you know.</span>
        Discord and scrobbling included.
      </h2>

      <ul class="android-features android-block" role="list">
        <li v-for="feature in androidFeatures" :key="feature.key" class="android-feature">
          <h3 class="android-feature-title">{{ feature.title }}</h3>
          <p class="android-feature-text">{{ feature.text }}</p>
        </li>
      </ul>

      <ul
        ref="row"
        class="android-gallery android-block"
        role="list"
        aria-label="More of the app"
        :data-armed="rowArmed || undefined"
        :data-seen="rowSeen || undefined"
      >
        <li v-for="shot in gallery" :key="shot.name" class="android-gallery-item">
          <figure class="android-phone glaze">
            <PhoneScreen :shot="shot" sizes="(width >= 48rem) 300px, 44vw" />
          </figure>
        </li>
      </ul>
    </section>

    <section class="android-section" aria-labelledby="android-quest-title">
      <SectionHead
        id="android-quest-title"
        lede="On Quest and Frame, Cider opens as a panel you can resize, with the player floating along the bottom."
      >
        <template #title>
          Also on Meta Quest &amp; Steam Frame.
        </template>
      </SectionHead>

      <div class="wrap">
        <figure class="android-quest-frame android-block glaze">
          <video
            ref="video"
            class="android-quest-video"
            width="1600"
            height="900"
            poster="/android/quest-poster.webp"
            preload="metadata"
            muted
            loop
            playsinline
            :controls="still"
            aria-label="Cider as a panel on Meta Quest: browsing an album, playing music, and moving the window"
          >
            <source src="/android/quest.webm" type="video/webm">
            <source src="/android/quest.mp4" type="video/mp4">
          </video>
        </figure>

        <ul class="android-features android-block" role="list">
          <li v-for="point in questPoints" :key="point.key" class="android-feature">
            <h3 class="android-feature-title">{{ point.title }}</h3>
            <p class="android-feature-text">{{ point.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <HomeJoin
      bright="Cider to go."
      primary-label="Get Cider for Android"
      :primary-href="androidTaproomUrl"
      primary-external
      bare
    >
      <template #terms>
        On Taproom now. On Google Play once it’s out of beta.
      </template>
    </HomeJoin>
  </main>
</template>

<style scoped>
.android-hero {
  display: grid;
  gap: 48px;
  align-items: center;
  padding-top: 48px;
}

@media (width >= 64rem) {
  .android-hero {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 64px;
    padding-top: 64px;
  }
}

.android-hero-copy {
  display: grid;
  justify-items: start;
}

@media (prefers-reduced-motion: no-preference) {
  .android-hero-copy {
    animation: android-settle 900ms var(--ease-out) backwards;
  }
}

@keyframes android-settle {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

.android-hero-status {
  color: var(--ink-3);
  font: var(--type-small);
}

.android-title {
  margin-top: 16px;
  color: var(--ink);
  font: var(--type-title);
  letter-spacing: var(--type-title-track);
  text-wrap: balance;
}

.android-lead {
  max-width: 34ch;
  margin-block: 24px 32px;
  color: var(--ink-2);
  font: var(--type-statement);
  letter-spacing: var(--type-statement-track);
  text-wrap: pretty;
}

.android-hero-note {
  margin-top: 16px;
  color: var(--ink-3);
  font: var(--type-small);
}

.android-hero-needs {
  max-width: 46ch;
  margin-top: 32px;
  padding-top: 16px;
  box-shadow: inset 0 1px 0 var(--line);
  color: var(--ink-3);
  font: var(--type-body);
  text-wrap: pretty;
}

.android-phone {
  --screen-radius: 11.4% / 5.05%;
  padding: 2.2%;
  border-radius: 13% / 5.84%;
  background: #0a0a0a;
  box-shadow:
    0 2px 6px light-dark(rgb(0 0 0 / 0.1), rgb(0 0 0 / 0.35)),
    0 28px 70px light-dark(rgb(0 0 0 / 0.2), rgb(0 0 0 / 0.55));
}

.android-hero-phone {
  justify-self: center;
  width: min(64vw, 340px);
  animation: android-fade 600ms ease 120ms backwards;
}

@media (prefers-reduced-motion: no-preference) {
  .android-hero-phone {
    animation: android-rise 1100ms var(--ease-out) 120ms backwards;
  }
}

@keyframes android-fade {
  from {
    opacity: 0;
  }
}

@keyframes android-rise {
  from {
    opacity: 0;
    transform: translateY(56px) scale(0.96);
  }
}

.android-section {
  padding-top: var(--section-break);
}

.android-heading {
  color: var(--ink);
  font: var(--type-head);
  letter-spacing: var(--type-head-track);
  text-wrap: balance;
}

.android-heading-line {
  display: block;
}

.android-block {
  margin-top: 48px;
}

@media (width >= 64rem) {
  .android-block {
    margin-top: 64px;
  }
}

.android-features {
  display: grid;
  gap: 32px 24px;
}

@media (width >= 40rem) {
  .android-features {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (width >= 64rem) {
  .android-features {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.android-feature {
  padding-top: 20px;
  box-shadow: inset 0 1px 0 var(--line);
}

.android-feature-title {
  color: var(--ink);
  font: 600 19px/28px var(--font-display);
}

.android-feature-text {
  max-width: 56ch;
  margin-top: 8px;
  color: var(--ink-2);
  font: var(--type-body);
  text-wrap: pretty;
}

.android-gallery {
  --drop: 24px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

@media (width >= 48rem) {
  .android-gallery {
    --drop: clamp(24px, 4vw, 56px);
    grid-template-columns: repeat(4, minmax(0, 1fr));
    padding-inline: clamp(0px, 4vw, 64px);
    padding-bottom: var(--drop);
  }
}

.android-gallery-item {
  transition:
    opacity 600ms ease,
    translate 1000ms var(--ease-out);
}

.android-gallery-item:nth-child(2) {
  transition-delay: 80ms;
}

.android-gallery-item:nth-child(3) {
  transition-delay: 150ms;
}

.android-gallery-item:nth-child(4) {
  transition-delay: 210ms;
}

@media (width >= 48rem) {
  .android-gallery-item:nth-child(even) {
    translate: 0 var(--drop);
  }
}

.android-gallery[data-armed]:not([data-seen]) .android-gallery-item {
  opacity: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .android-gallery[data-armed]:not([data-seen]) .android-gallery-item {
    translate: 0 calc(var(--drop) / 2 + 28px);
  }
}

.android-quest-frame {
  overflow: hidden;
  border-radius: var(--radius-shot);
  background: #0a0a0a;
  box-shadow: 0 32px 90px light-dark(rgb(0 0 0 / 0.18), rgb(0 0 0 / 0.55));
}

.android-quest-video {
  display: block;
  width: 100%;
  height: auto;
}
</style>
