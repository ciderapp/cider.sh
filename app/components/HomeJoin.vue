<script setup lang="ts">
import type { StageLobe } from '~/components/StageLight.vue'

withDefaults(defineProps<{
  quiet?: string
  bright?: string
  primaryLabel?: string
  primaryHref?: string
  primaryExternal?: boolean
  bare?: boolean
}>(), {
  bright: 'Drink up!',
  primaryLabel: 'Download',
  primaryHref: '/downloads',
})

const alt = 'A playlist in Cider: the cover and title above the track list, with the queue at the side.'

const lobes: StageLobe[] = [
  { tone: 'dusk-side', size: '17% 30%', at: '26% 70%', strength: 0.45 },
  { tone: 'dusk-side', size: '17% 30%', at: '74% 70%', strength: 0.45 },
  { tone: 'dusk-halo', size: '36% 60%', at: '50% 70%', strength: 0.55 },
  { tone: 'dusk-core', size: '26% 50%', at: '50% 90%', strength: 0.6 },
]
</script>

<template>
  <section id="join" class="home-join" aria-labelledby="home-join-title" :data-bare="bare || undefined">
    <div class="wrap home-join-copy">
      <img class="home-join-icon" src="/icon.png" alt="" width="64" height="64" decoding="async" loading="lazy">

      <h2 id="home-join-title" class="home-join-title">
        <span v-if="quiet" class="home-join-line">{{ quiet }}</span>
        <span class="home-join-line">{{ bright }}</span>
      </h2>

      <div class="home-join-actions">
        <NuxtLink
          class="btn btn-primary btn-large"
          :to="primaryHref"
          :target="primaryExternal ? '_blank' : null"
        >
          {{ primaryLabel }}
        </NuxtLink>
        <span class="home-join-note">
          <slot name="terms">$8.49, once</slot>
        </span>
      </div>

      <p class="home-join-discord">
        <TextLink href="https://discord.gg/applemusic" external>
          Join the Discord
        </TextLink>
      </p>

      <p class="home-join-sign">
        See you inside,
        <span class="home-join-signature">Cider Collective</span>
      </p>
    </div>

    <div v-if="!bare" class="home-join-stage">
      <StageLight class="home-join-light" :lobes="lobes" />
      <div class="home-join-window">
        <HeroShot name="playlist-dark" light="playlist-light" :alt="alt" />
      </div>
      <ShotCrop class="home-join-crop glaze" name="playlist-dark" light="playlist-light" :alt="alt" sizes="200vw" />
    </div>
  </section>
</template>

<style scoped>
.home-join {
  --shot: min(1240px, 78vw);
  overflow: clip;
  scroll-margin-top: var(--header);
  padding-top: var(--section-break);
}

.home-join[data-bare] {
  padding-bottom: var(--section-break);
}

.home-join-copy {
  display: grid;
  justify-items: center;
  text-align: center;
}

.home-join-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  box-shadow:
    0 10px 24px rgb(250 45 72 / 0.28),
    0 2px 6px rgb(0 0 0 / 0.3);
}

.home-join-title {
  margin-top: 32px;
  color: var(--ink);
  font: var(--type-head);
  letter-spacing: var(--type-head-track);
  text-wrap: balance;
}

.home-join-line {
  display: block;
  text-wrap: balance;
}

.home-join-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
  justify-content: center;
  margin-top: 32px;
}

.home-join-note {
  color: var(--ink-3);
  font-size: 15px;
  font-variant-numeric: tabular-nums;
}

.home-join-discord {
  margin-top: 16px;
  font-size: 15px;
  line-height: 24px;
}

.home-join-sign {
  display: grid;
  justify-items: center;
  gap: 2px;
  margin-top: 48px;
  color: var(--ink-3);
  font: var(--type-small);
}

.home-join-signature {
  color: var(--ink-2);
  font-family: var(--font-script);
  font-size: 26px;
  line-height: 1.5;
  rotate: -2deg;
}

.home-join-stage {
  position: relative;
  margin-top: 48px;
}

@media (width >= 48rem) {
  .home-join-stage {
    display: grid;
    justify-content: center;
    height: calc(var(--shot) * 0.345);
    margin-top: 64px;
  }
}

.home-join-light {
  inset: -30% auto 0 calc(50% - var(--shot) * 1.1);
  width: calc(var(--shot) * 2.2);
  opacity: 0.86;
  transition:
    opacity var(--t-state) ease,
    scale 600ms var(--ease-out);
}

@media (hover: hover) and (pointer: fine) {
  .home-join:has(.home-join-actions .btn:hover) .home-join-light {
    opacity: 1;
  }
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .home-join:has(.home-join-actions .btn:hover) .home-join-light {
    scale: 1.05;
  }
}

.home-join-window {
  --tint: #9db0cc;
  position: relative;
  display: none;
  width: var(--shot);
}

@media (width >= 48rem) {
  .home-join-window {
    display: block;
  }
}

.home-join-crop {
  --tint: #9db0cc;
  --x0: 344;
  --x1: 1300;
  --y0: 0;
  --y1: 596;
  display: block;
  margin-inline: var(--gutter);
  border-radius: var(--radius-shot) var(--radius-shot) 0 0;
}

@media (width >= 48rem) {
  .home-join-crop {
    display: none;
  }
}
</style>
