<script setup lang="ts">
const team = ['cryptofyre', 'booploops', 'Monochromish']

const platforms = [
  { name: 'Windows', icon: 'i-cider:windows' },
  { name: 'macOS', icon: 'i-cider:apple' },
  { name: 'Linux', icon: 'i-cider:linux' },
  { name: 'Android', icon: 'i-cider:android' },
]
</script>

<template>
  <div class="hero-copy wrap">
    <ReleaseAnnouncement class="hero-copy-release" />
    <h1 class="hero-copy-title">
      <span class="hero-copy-line">Listening to music</span>
      <span class="hero-copy-line">Redefined</span>
    </h1>
    <div class="hero-copy-side">
      <p class="hero-copy-lead">
        The Apple Music app
        <span class="hero-copy-team" tabindex="0">
          <span class="hero-copy-team-phrase">a few of us</span>
          <span class="hero-copy-faces">
            <a
              v-for="name in team"
              :key="name"
              class="hero-copy-face"
              :href="`https://github.com/${name}`"
              :aria-label="`${name} on GitHub`"
            >
              <img
                class="hero-copy-face-image"
                :src="`https://github.com/${name}.png?size=96`"
                alt=""
                width="48"
                height="48"
                loading="lazy"
              >
            </a>
          </span></span>
        wanted to use.
      </p>
      <div class="hero-copy-actions">
        <NuxtLink class="btn btn-primary btn-large" to="/downloads">Download</NuxtLink>
        <span class="hero-copy-note">$8.49, once</span>
      </div>
      <ul class="hero-copy-platforms" role="list" aria-label="Available on">
        <li v-for="platform in platforms" :key="platform.name" class="hero-copy-platform">
          <span :class="platform.icon" role="img" :aria-label="platform.name" :title="platform.name" />
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.hero-copy {
  --dim: 1;
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: clamp(18px, 2.6vh, 28px);
  padding-top: clamp(40px, 7vh, 84px);
  text-align: center;
}

.hero-copy:has(.hero-copy-team:focus-within) {
  --dim: 0.35;
}

@media (hover: hover) and (pointer: fine) {
  .hero-copy:has(.hero-copy-team:hover) {
    --dim: 0.35;
  }
}

.hero-copy-release {
  opacity: var(--dim);
}

.hero-copy-title {
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(42px, 6.2vw, 94px);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 0.96;
  opacity: var(--dim);
  transition: opacity 200ms ease;
}

.hero-copy-line {
  display: block;
}

.hero-copy-line:first-child {
  color: var(--ink-3);
  animation: hero-copy-sung 1200ms ease 150ms backwards;
}

.hero-copy-line:last-child {
  animation: hero-copy-next 1200ms ease 150ms backwards;
}

@keyframes hero-copy-sung {
  0%,
  58% {
    color: var(--ink);
  }
}

@keyframes hero-copy-next {
  0%,
  58% {
    color: var(--ink-3);
  }
}

.hero-copy-side {
  display: grid;
  gap: 22px;
  justify-items: center;
}

.hero-copy-lead {
  color: var(--ink-2);
  font-size: clamp(18px, 1.6vw, 22px);
  line-height: 1.4;
  text-wrap: balance;
}

.hero-copy-team {
  position: relative;
  display: inline;
  border-radius: 4px;
  color: var(--ink);
  cursor: default;
}

.hero-copy-team-phrase {
  text-decoration: underline;
  text-decoration-color: var(--ink-3);
  text-decoration-thickness: 1.5px;
  text-underline-offset: 0.22em;
}

.hero-copy-faces {
  position: absolute;
  bottom: 100%;
  left: 50%;
  display: flex;
  width: max-content;
  padding-bottom: 10px;
  translate: -50% 0;
  visibility: hidden;
  transition: visibility 0s 200ms;
}

.hero-copy-team:focus-within .hero-copy-faces {
  visibility: visible;
  transition-delay: 0s;
}

@media (hover: hover) and (pointer: fine) {
  .hero-copy-team:hover .hero-copy-faces {
    visibility: visible;
    transition-delay: 0s;
  }
}

.hero-copy-face {
  position: relative;
  flex: none;
  margin-inline: -5px;
  border-radius: 50%;
  opacity: 0;
  transition:
    opacity 160ms,
    transform 200ms var(--ease-out);
}

.hero-copy-face:nth-child(1) {
  z-index: 3;
}

.hero-copy-face:nth-child(2) {
  z-index: 2;
  transition-delay: 40ms;
}

.hero-copy-face:nth-child(3) {
  z-index: 1;
  transition-delay: 70ms;
}

.hero-copy-team:focus-within .hero-copy-face {
  opacity: 1;
}

@media (hover: hover) and (pointer: fine) {
  .hero-copy-team:hover .hero-copy-face {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .hero-copy-face {
    transform: translateY(40%) scale(0.9);
  }

  .hero-copy-face:nth-child(1) {
    rotate: -6deg;
  }

  .hero-copy-face:nth-child(3) {
    rotate: 6deg;
  }

  .hero-copy-team:focus-within .hero-copy-face {
    transform: none;
  }
}

@media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) {
  .hero-copy-team:hover .hero-copy-face {
    transform: none;
  }
}

.hero-copy-face-image {
  display: block;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--fill);
  box-shadow:
    0 0 0 3px var(--paper),
    0 8px 20px rgb(0 0 0 / 0.5);
}

.hero-copy-actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.hero-copy-note {
  color: var(--ink-3);
  font-size: 15px;
}

.hero-copy-platforms {
  display: flex;
  gap: 22px;
  color: var(--ink-3);
  font-size: 17px;
  opacity: var(--dim);
  transition: opacity 200ms ease;
}

.hero-copy-platform {
  display: grid;
}
</style>
