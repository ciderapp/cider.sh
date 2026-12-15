<script setup lang="ts">
import { android, downloadsHead, itch, premier, taproom } from '~/data/downloads'

const description = 'Get Cider for Windows, macOS, Linux and Android.'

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

        <article class="downloads-way" aria-labelledby="downloads-android-title">
          <div class="downloads-way-head">
            <h2 id="downloads-android-title" class="downloads-name">{{ android.name }}</h2>
            <p class="downloads-note">{{ android.note }}</p>
          </div>
          <p class="downloads-text">{{ android.text }}</p>
          <div class="downloads-way-foot">
            <a class="btn btn-large" :href="android.href" target="_blank" rel="noopener">{{ android.action }}</a>
            <TextLink class="downloads-more" :href="android.morePath">{{ android.more }}</TextLink>
          </div>
        </article>

        <section class="downloads-premier" aria-labelledby="downloads-premier-title">
          <div class="downloads-premier-about">
            <h2 id="downloads-premier-title" class="downloads-name">{{ premier.name }}</h2>
            <p class="downloads-text">{{ premier.lede }}</p>
            <p class="downloads-premier-fact">{{ premier.fact }}</p>
          </div>
          <dl class="downloads-plans">
            <div v-for="plan in premier.plans" :key="plan.amount" class="downloads-plan">
              <dt class="downloads-plan-amount">
                {{ plan.amount }}
                <span class="downloads-plan-per">{{ plan.per }}</span>
              </dt>
              <dd class="downloads-text">{{ plan.gets }}</dd>
            </div>
          </dl>
          <div class="downloads-premier-join">
            <a class="btn" :href="premier.href" target="_blank" rel="noopener">{{ premier.action }}</a>
          </div>
        </section>
      </div>
    </div>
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

@media (pointer: coarse) {
  .downloads-more {
    padding-block: 13px;
  }
}

.downloads-premier {
  display: grid;
  gap: 24px 16px;
  grid-column: 1 / -1;
  margin-top: 16px;
  padding: var(--pad) var(--pad) 0;
  box-shadow: inset 0 1px 0 var(--line);
}

@media (width >= 64rem) {
  .downloads-premier {
    grid-template-columns: subgrid;
    padding-inline: 0;
  }
}

.downloads-premier-about {
  display: grid;
  gap: 12px;
  align-content: start;
}

.downloads-premier-fact {
  color: var(--ink-3);
  font: var(--type-small);
}

.downloads-plans {
  display: grid;
  gap: 24px 16px;
}

@media (width >= 48rem) {
  .downloads-plans {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (width >= 64rem) {
  .downloads-premier-about,
  .downloads-plan {
    padding-inline: var(--pad);
  }

  .downloads-plans {
    grid-template-columns: subgrid;
    grid-column: 2 / -1;
  }
}

.downloads-plan {
  display: grid;
  gap: 12px;
  align-content: start;
}

.downloads-plan-amount {
  display: flex;
  gap: 8px;
  align-items: baseline;
  color: var(--ink);
  font: 600 24px/28px var(--font-display);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}

.downloads-plan-per {
  color: var(--ink-3);
  font: var(--type-small);
  letter-spacing: normal;
}

.downloads-premier-join {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (width >= 64rem) {
  .downloads-premier-join {
    grid-column: 2 / -1;
    padding-inline: var(--pad);
  }
}
</style>
