<script setup lang="ts">
const { data: release } = await useLatestRelease()
</script>

<template>
  <NuxtLink v-if="release" class="release-announcement glaze" :to="`/changelogs/${release.version}`">
    <span class="release-announcement-tag">New release</span>
    <span class="release-announcement-name">Cider {{ release.version }}</span>
    <span class="release-announcement-summary">{{ release.shortDesc }}</span>
    <span class="release-announcement-more">Read changelog</span>
    <span class="release-announcement-arrow i-cider:arrow-right" aria-hidden="true" />
  </NuxtLink>
</template>

<style scoped>
.release-announcement {
  --tint: var(--key);
  --hl: var(--t-response);
  display: inline-flex;
  gap: 10px;
  align-items: center;
  max-width: 100%;
  min-height: 36px;
  padding-inline: 5px 12px;
  border-radius: var(--pill);
  background: var(--fill);
  color: var(--ink-2);
  font-size: 14px;
  line-height: 20px;
  text-align: start;
  transition:
    background-color var(--hl),
    opacity 200ms ease;
}

@media (hover: hover) and (pointer: fine) {
  .release-announcement:hover {
    --hl: 0s;
    background: var(--fill-hover);
  }
}

@media (pointer: coarse) {
  .release-announcement {
    min-height: 44px;
    padding-inline: 9px 16px;
  }
}

.release-announcement-tag {
  flex: none;
  padding: 3px 10px;
  border-radius: var(--pill);
  background: color-mix(in srgb, var(--key) 16%, transparent);
  color: light-dark(color-mix(in oklab, var(--key), black 28%), color-mix(in oklab, var(--key), white 38%));
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 500;
}

.release-announcement-name {
  flex: none;
  color: var(--ink);
  font-family: var(--font-display);
  font-weight: 500;
}

.release-announcement-summary {
  display: none;
  min-width: 0;
  max-width: 46ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@media (width >= 48rem) {
  .release-announcement-summary {
    display: block;
  }
}

.release-announcement-more {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (width >= 64rem) {
  .release-announcement-more {
    position: static;
    flex: none;
    width: auto;
    height: auto;
    clip-path: none;
    color: var(--ink);
    font-family: var(--font-display);
    font-weight: 500;
  }
}

.release-announcement-arrow {
  flex: none;
  color: var(--ink);
  font-size: 16px;
  transition: transform var(--t-response) var(--ease-out);
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .release-announcement:hover .release-announcement-arrow {
    transform: translateX(2px);
  }
}
</style>
