<script setup lang="ts">
import { audioCredit, dolbyNote, pillars } from '~/data/features'

const sizes = (share: number) => `(width >= 86rem) ${Math.round(760 * share)}px, (width >= 64rem) ${Math.round(53 * share)}vw, ${Math.round(92 * share)}vw`

const labAlt = 'The Cider Audio Laboratories panel, with the Adrenaline Processor, both Atmosphere Realizers and the spatial profile switched on.'
const menuAlt = 'The audio menu in Cider: the output device, Dolby Atmos set to Binaural, Audio Lab on, and Crossfade and Automix switched on.'
const layoutAlt = 'An album open in Cider in another layout, with the player in the bar across the top.'
const immersiveAlt = 'Cider in Immersive view: the artwork fills half the window, with large synced lyrics beside it.'
const miniAlt = 'The Cider mini player: a small square window with the artwork, the song title and the playback controls.'
const connectionsAlt = 'The Connections settings in Cider: Discord Rich Presence, and scrobbling to Last.fm, Libre.fm, Maloja and ListenBrainz.'
const partyAlt = 'Starting a Listening Party in Cider: a party name, your name, and who controls playback and the queue.'
const presenceAlt = 'Customising Discord Rich Presence in Cider, with a preview of the card your friends see.'
</script>

<template>
  <div id="features" class="home-features">
    <section
      v-for="pillar in pillars"
      :key="pillar.key"
      class="home-features-spread"
      :aria-labelledby="`home-features-${pillar.key}`"
      :data-flip="pillar.key === 'customisability' || undefined"
      :data-plain="pillar.key === 'speed' || undefined"
    >
      <div class="wrap home-features-grid">
        <div class="home-features-copy">
          <h2 :id="`home-features-${pillar.key}`" class="home-features-title">
            <template v-for="(part, index) in pillar.title.split('*')" :key="index">
              <span v-if="index" class="home-features-star">*</span>{{ part }}
            </template>
          </h2>
          <p class="home-features-lede">
            {{ pillar.text }}
          </p>
          <p v-if="pillar.key === 'audio'" class="home-features-note">
            {{ dolbyNote }}
          </p>
        </div>

        <RiseIn v-if="pillar.key === 'audio'" class="home-features-stage home-features-audio">
          <ShotCrop
            class="home-features-layer home-features-crop home-features-lab glaze"
            name="audio-dark"
            light="audio-light"
            :alt="labAlt"
            :sizes="sizes(0.86 * 1998 / 985)"
          />
          <ShotCrop
            class="home-features-layer home-features-crop home-features-menu glaze"
            name="audiomenu-dark"
            light="audiomenu-light"
            :alt="menuAlt"
            :sizes="sizes(0.32 * 1998 / 278)"
          />
          <p class="home-features-credit">
            Tuned by
            <span class="home-features-signature">{{ audioCredit }}</span>
          </p>
        </RiseIn>

        <RiseIn v-else-if="pillar.key === 'customisability'" class="home-features-stage home-features-looks">
          <HeroShot
            class="home-features-layer home-features-layout"
            name="layout-montara-dark"
            light="layout-montara-light"
            :alt="layoutAlt"
            :sizes="sizes(0.76)"
          />
          <HeroShot
            class="home-features-layer home-features-immersive"
            name="immersive-2"
            :alt="immersiveAlt"
            :sizes="sizes(0.7)"
          />
          <HeroShot
            class="home-features-layer home-features-mini"
            name="mini"
            :alt="miniAlt"
            :sizes="sizes(0.275)"
            :width="938"
            :height="938"
          />
        </RiseIn>

        <RiseIn v-else-if="pillar.key === 'integrations'" class="home-features-stage home-features-links">
          <ShotCrop
            class="home-features-layer home-features-crop home-features-connections glaze"
            name="connections-dark"
            light="connections-light"
            :alt="connectionsAlt"
            :sizes="sizes(0.6 * 1998 / 974)"
          />
          <ShotCrop
            class="home-features-layer home-features-crop home-features-party glaze"
            name="party-dark"
            light="party-light"
            :alt="partyAlt"
            :sizes="sizes(0.36 * 1998 / 438)"
          />
          <ShotCrop
            class="home-features-layer home-features-crop home-features-presence glaze"
            name="presence-dark"
            light="presence-light"
            :alt="presenceAlt"
            :sizes="sizes(0.58 * 1998 / 688)"
          />
        </RiseIn>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-features {
  scroll-margin-top: var(--header);
}

.home-features-spread {
  padding-top: var(--section-break);
}

.home-features-grid {
  display: grid;
  gap: 48px;
}

.home-features-spread[data-plain] .home-features-grid {
  row-gap: 24px;
}

@media (width >= 64rem) {
  .home-features-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 24px;
    align-items: center;
  }
}

@media (width >= 64rem) {
  .home-features-copy {
    grid-area: 1 / 1 / auto / span 5;
    padding-inline-end: 32px;
  }

  .home-features-spread[data-flip] .home-features-copy {
    grid-column: 8 / span 5;
    padding-inline: 32px 0;
  }
}

.home-features-spread[data-plain] .home-features-copy {
  display: contents;
}

.home-features-title {
  --size: clamp(34px, 10.6vw, 56px);
  color: var(--ink);
  font: 600 var(--size) / 1 var(--font-display);
  letter-spacing: var(--type-title-track);
  text-wrap: balance;
}

.home-features-spread[data-plain] .home-features-title {
  --size: clamp(44px, 14vw, 200px);
  grid-column: 1 / -1;
  line-height: 0.92;
  letter-spacing: -0.045em;
}

@media (width >= 64rem) {
  .home-features-title {
    --size: clamp(40px, 4.2vw, 60px);
  }
}

.home-features-star {
  color: var(--key);
}

.home-features-lede {
  max-width: 30ch;
  margin-top: 24px;
  color: var(--ink-2);
  font: var(--type-statement);
  letter-spacing: var(--type-statement-track);
  text-wrap: pretty;
}

.home-features-spread[data-plain] .home-features-lede {
  max-width: 34ch;
  margin-top: 0;
}

@media (width >= 64rem) {
  .home-features-spread[data-plain] .home-features-lede {
    grid-column: 7 / span 5;
    margin-top: 16px;
  }
}

.home-features-note {
  margin-top: 24px;
  color: var(--ink-3);
  font: var(--type-small);
}

.home-features-stage {
  position: relative;
}

@media (width >= 64rem) {
  .home-features-stage {
    grid-area: 1 / 6 / auto / span 7;
  }

  .home-features-spread[data-flip] .home-features-stage {
    grid-column: 1 / span 7;
  }
}

.home-features-audio {
  aspect-ratio: 3 / 2;
}

.home-features-looks {
  aspect-ratio: 20 / 13;
}

.home-features-links {
  aspect-ratio: 100 / 71;
}

.home-features-layer {
  --depth: 0;
  position: absolute;
  z-index: 0;
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .home-features-layer {
      animation: home-features-drift linear both;
      animation-timeline: view();
    }
  }
}

.home-features-crop {
  border-radius: var(--radius-shot);
  box-shadow:
    0 2px 6px light-dark(rgb(0 0 0 / 0.08), rgb(0 0 0 / 0.3)),
    0 32px 90px light-dark(rgb(0 0 0 / 0.18), rgb(0 0 0 / 0.55));
}

.home-features-lab {
  --x0: 506;
  --x1: 1491;
  --y0: 6;
  --y1: 428;
  top: 0;
  left: 14%;
  width: 86%;
}

.home-features-menu {
  --x0: 1201;
  --x1: 1479;
  --y0: 546;
  --y1: 927;
  --depth: 24;
  z-index: 1;
  top: 30%;
  left: 0;
  width: 32%;
}

.home-features-credit {
  position: absolute;
  right: 0;
  bottom: 8%;
  display: flex;
  gap: 10px;
  align-items: baseline;
  color: var(--ink-3);
  font: var(--type-small);
}

.home-features-signature {
  color: var(--ink-2);
  font-family: var(--font-script);
  font-size: clamp(18px, 2vw, 26px);
  line-height: 1.5;
}

.home-features-layout {
  --tint: #c9b86a;
  top: 0;
  left: 24%;
  width: 76%;
}

.home-features-immersive {
  --tint: #8fb0cc;
  --depth: 14;
  z-index: 1;
  bottom: 0;
  left: 0;
  width: 70%;
}

.home-features-mini {
  --tint: #8fb0cc;
  --depth: 28;
  z-index: 2;
  right: 0;
  bottom: 0;
  width: 27.5%;
}

.home-features-connections {
  --x0: 676;
  --x1: 1650;
  --y0: 146;
  --y1: 852;
  top: 0;
  left: 0;
  width: 60%;
}

.home-features-party {
  --x0: 781;
  --x1: 1219;
  --y0: 268;
  --y1: 730;
  --depth: 14;
  z-index: 1;
  top: 8.5%;
  left: 56%;
  width: 36%;
}

.home-features-presence {
  --x0: 656;
  --x1: 1344;
  --y0: 303;
  --y1: 693;
  --depth: 28;
  z-index: 2;
  top: 53.5%;
  left: 22%;
  width: 58%;
}

@keyframes home-features-drift {
  from {
    translate: 0 calc(var(--depth) * 1px);
  }

  to {
    translate: 0 calc(var(--depth) * -1px);
  }
}
</style>
