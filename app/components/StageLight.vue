<script lang="ts">
export type StageTone
  = | 'album-spill' | 'album-core' | 'album-halo' | 'album-floor'
    | 'peach-spill' | 'peach-core' | 'peach-halo'
    | 'blue-spill' | 'blue-core' | 'blue-halo' | 'blue-side' | 'blue-floor'
    | 'dusk-core' | 'dusk-halo' | 'dusk-side'
    | 'phones-centre' | 'phones-left' | 'phones-right' | 'phones-floor'

export interface StageLobe {
  tone: StageTone
  size: string
  at: string
  strength: number
}
</script>

<script setup lang="ts">
defineProps<{
  lobes: StageLobe[]
}>()
</script>

<template>
  <div class="stage-light" aria-hidden="true">
    <div class="stage-light-field">
      <span
        v-for="(lobe, index) in lobes"
        :key="index"
        class="stage-light-lobe"
        :data-tone="lobe.tone"
        :style="{ '--size': lobe.size, '--at': lobe.at, '--strength': lobe.strength }"
      />
    </div>
  </div>
</template>

<style scoped>
:where(.stage-light) {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.stage-light-field {
  position: absolute;
  inset: 0;
  mask-image:
    linear-gradient(to right, transparent, black 16%, black 84%, transparent),
    linear-gradient(transparent, black 16%, black 84%, transparent);
  mask-composite: intersect;
}

.stage-light-field::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url('/noise.png');
  opacity: 0.03;
}

.stage-light-lobe {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse var(--size) at var(--at) in oklab,
    rgb(var(--tone) / var(--strength)),
    rgb(var(--tone) / calc(var(--strength) * 0.66)) 22%,
    rgb(var(--tone) / calc(var(--strength) * 0.33)) 46%,
    rgb(var(--tone) / calc(var(--strength) * 0.1)) 72%,
    transparent
  );
}

.stage-light-lobe[data-tone='album-spill'] {
  --tone: 227 187 170;
}

.stage-light-lobe[data-tone='album-core'] {
  --tone: 196 124 88;
}

.stage-light-lobe[data-tone='album-halo'] {
  --tone: 129 79 58;
}

.stage-light-lobe[data-tone='album-floor'] {
  --tone: 102 61 45;
}

.stage-light-lobe[data-tone='peach-spill'] {
  --tone: 250 226 216;
}

.stage-light-lobe[data-tone='peach-core'] {
  --tone: 238 190 170;
}

.stage-light-lobe[data-tone='peach-halo'] {
  --tone: 224 168 160;
}

.stage-light-lobe[data-tone='blue-spill'] {
  --tone: 150 180 250;
}

.stage-light-lobe[data-tone='blue-core'] {
  --tone: 52 84 200;
}

.stage-light-lobe[data-tone='blue-halo'] {
  --tone: 34 40 150;
}

.stage-light-lobe[data-tone='blue-side'] {
  --tone: 62 42 152;
}

.stage-light-lobe[data-tone='blue-floor'] {
  --tone: 22 18 96;
}

.stage-light-lobe[data-tone='dusk-core'] {
  --tone: 104 132 178;
}

.stage-light-lobe[data-tone='dusk-halo'] {
  --tone: 52 76 118;
}

.stage-light-lobe[data-tone='dusk-side'] {
  --tone: 70 82 116;
}

.stage-light-lobe[data-tone='phones-centre'] {
  --tone: 146 136 124;
}

.stage-light-lobe[data-tone='phones-left'] {
  --tone: 236 87 127;
}

.stage-light-lobe[data-tone='phones-right'] {
  --tone: 206 72 70;
}

.stage-light-lobe[data-tone='phones-floor'] {
  --tone: 86 80 72;
}
</style>
