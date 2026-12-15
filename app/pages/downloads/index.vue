<script setup lang="ts">
import { androidLine, downloadsHead, itch, microsoftStore, supporter, taproom } from '~/data/downloads'

const description = 'Get the desktop client for Windows, macOS, and Linux.'

useSeoMeta({
  title: 'Download Cider',
  description,
  ogTitle: 'Download Cider',
  ogDescription: description,
})
</script>

<template>
  <main id="main" class="downloads">
    <header class="wrap">
      <h1 class="downloads-title">
        <span class="downloads-title-line">{{ downloadsHead.title[0] }}</span>
        {{ downloadsHead.title[1] }}
      </h1>
      <p class="downloads-lede">{{ downloadsHead.lede }}</p>
    </header>

    <div class="wrap">
      <div class="downloads-grid">
        <article class="downloads-way downloads-way-first glaze" aria-labelledby="downloads-taproom-title">
          <div class="downloads-way-head">
            <h2 id="downloads-taproom-title" class="downloads-name">{{ taproom.name }}</h2>
            <p class="downloads-note downloads-note-key">{{ taproom.label }}</p>
          </div>
          <p class="downloads-text">{{ taproom.text }}</p>
          <div class="downloads-way-foot">
            <a class="btn btn-primary btn-large" :href="taproom.href" target="_blank" rel="noopener">{{ taproom.action }}</a>
            <p class="downloads-price">{{ taproom.price }}, {{ taproom.terms }}</p>
            <ul class="downloads-platforms" role="list" aria-label="Available on">
              <li v-for="platform in taproom.platforms" :key="platform.name" class="downloads-platform">
                <span :class="platform.icon" role="img" :aria-label="platform.name" />
              </li>
            </ul>
          </div>
        </article>

        <article class="downloads-way" aria-labelledby="downloads-itch-title">
          <div class="downloads-way-head">
            <h2 id="downloads-itch-title" class="downloads-name">{{ itch.name }}</h2>
          </div>
          <p class="downloads-text">{{ itch.text }}</p>
          <div class="downloads-way-foot">
            <a class="btn btn-large" :href="itch.href" target="_blank" rel="noopener">{{ itch.action }}</a>
          </div>
        </article>

        <article class="downloads-way" aria-labelledby="downloads-microsoft-title">
          <div class="downloads-way-head">
            <h2 id="downloads-microsoft-title" class="downloads-name">{{ microsoftStore.name }}</h2>
            <p class="downloads-note">{{ microsoftStore.note }}</p>
          </div>
          <p class="downloads-text">{{ microsoftStore.text }}</p>
          <div class="downloads-way-foot">
            <a class="downloads-badge" :href="microsoftStore.href" target="_blank" rel="noopener" :aria-label="microsoftStore.action">
              <img class="downloads-badge-image only-dark" :src="microsoftStore.badgeOnDark" alt="" width="161" height="44" decoding="async">
              <img class="downloads-badge-image only-light" :src="microsoftStore.badgeOnLight" alt="" width="161" height="44" decoding="async">
            </a>
          </div>
        </article>

        <section class="downloads-supporter" aria-labelledby="downloads-supporter-title">
          <div class="downloads-supporter-about">
            <h2 id="downloads-supporter-title" class="downloads-name">{{ supporter.name }}</h2>
            <p class="downloads-text">{{ supporter.lede }}</p>
            <p class="downloads-supporter-fact">{{ supporter.fact }}</p>
          </div>
          <dl class="downloads-tiers">
            <div v-for="tier in supporter.tiers" :key="tier.amount" class="downloads-tier">
              <dt class="downloads-tier-amount">
                {{ tier.amount }}
                <span class="downloads-tier-more">{{ tier.more }}</span>
              </dt>
              <dd class="downloads-text">{{ tier.gets }}</dd>
            </div>
          </dl>
          <ul class="downloads-supporter-links" role="list" aria-label="Where to become a supporter">
            <li v-for="link in supporter.links" :key="link.label">
              <a class="btn" :href="link.href" target="_blank" rel="noopener">{{ link.label }}</a>
            </li>
          </ul>
        </section>
      </div>
    </div>

    <p class="wrap downloads-android">
      {{ androidLine.before }}
      <TextLink class="downloads-android-link" :href="androidLine.href">{{ androidLine.link }}</TextLink>
      {{ androidLine.after }}
    </p>
  </main>
</template>

<style scoped>
.downloads {
  --pad: 24px;
  padding-block: 40px 64px;
}

@media (width >= 64rem) {
  .downloads {
    --pad: 28px;
    padding-top: 56px;
  }
}

.downloads-title {
  color: var(--ink);
  font: var(--type-head);
  letter-spacing: var(--type-head-track);
}

.downloads-title-line {
  display: block;
}

@media (width >= 64rem) {
  .downloads-title-line {
    display: inline;
  }
}

.downloads-lede {
  margin-top: 12px;
  color: var(--ink-2);
  font: var(--type-body);
  text-wrap: pretty;
}

.downloads-grid {
  display: grid;
  gap: 16px;
  margin-top: 32px;
}

@media (width >= 48rem) {
  .downloads-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (width >= 64rem) {
  .downloads-grid {
    grid-template-columns: minmax(0, 4fr) minmax(0, 3fr) minmax(0, 3fr);
    margin-top: 40px;
  }
}

.downloads-way {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: var(--pad);
  border-radius: var(--radius-panel);
  box-shadow: inset 0 0 0 1px var(--line);
}

.downloads-way-first {
  background: var(--raise);
  box-shadow: none;
}

@media (width >= 48rem) and (width < 64rem) {
  .downloads-way-first {
    grid-column: 1 / -1;
  }
}

.downloads-way-head {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  align-items: baseline;
  justify-content: space-between;
}

.downloads-name {
  color: var(--ink);
  font: 600 24px/28px var(--font-display);
  letter-spacing: -0.02em;
}

.downloads-note {
  color: var(--ink-3);
  font: var(--type-small);
}

.downloads-note-key {
  color: var(--key-text);
}

.downloads-text {
  color: var(--ink-2);
  font: var(--type-body);
  text-wrap: pretty;
}

.downloads-way-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
  align-items: center;
  margin-top: auto;
  padding-top: 12px;
}

.downloads-price {
  color: var(--ink-2);
  font: var(--type-body);
  font-variant-numeric: tabular-nums;
}

.downloads-platforms {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-inline-start: auto;
  color: var(--ink-3);
  font-size: 16px;
}

.downloads-platform {
  display: grid;
}

.downloads-badge {
  display: block;
  border-radius: var(--radius-small);
  transition: transform 160ms var(--ease-out);
}

@media (prefers-reduced-motion: no-preference) {
  .downloads-badge:active {
    transform: scale(0.97);
  }
}

.downloads-badge-image {
  width: auto;
  height: 46px;
}

.downloads-supporter {
  display: grid;
  gap: 24px 16px;
  grid-column: 1 / -1;
  margin-top: 16px;
  padding: var(--pad) var(--pad) 0;
  box-shadow: inset 0 1px 0 var(--line);
}

@media (width >= 64rem) {
  .downloads-supporter {
    grid-template-columns: subgrid;
    padding-inline: 0;
  }
}

.downloads-supporter-about {
  display: grid;
  gap: 12px;
  align-content: start;
}

.downloads-supporter-fact {
  color: var(--ink-3);
  font: var(--type-small);
}

.downloads-tiers {
  display: grid;
  gap: 24px 16px;
}

@media (width >= 48rem) {
  .downloads-tiers {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (width >= 64rem) {
  .downloads-supporter-about,
  .downloads-tier {
    padding-inline: var(--pad);
  }

  .downloads-tiers {
    grid-template-columns: subgrid;
    grid-column: 2 / -1;
  }
}

.downloads-tier {
  display: grid;
  gap: 12px;
  align-content: start;
}

.downloads-tier-amount {
  display: flex;
  gap: 8px;
  align-items: baseline;
  color: var(--ink);
  font: 600 24px/28px var(--font-display);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}

.downloads-tier-more {
  color: var(--ink-3);
  font: var(--type-small);
  letter-spacing: normal;
}

.downloads-supporter-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (width >= 64rem) {
  .downloads-supporter-links {
    grid-column: 2 / -1;
    padding-inline: var(--pad);
  }
}

.downloads-android {
  margin-top: 56px;
  color: var(--ink-3);
  font: var(--type-small);
  text-align: center;
}

@media (pointer: coarse) {
  .downloads-android-link {
    padding-block: 13px;
  }
}
</style>
