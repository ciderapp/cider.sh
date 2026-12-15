<script setup lang="ts">
interface FooterLink {
  label: string
  href: string
  external?: boolean
}

const year = new Date().getFullYear()

const columns: { title: string, links: FooterLink[] }[] = [
  {
    title: 'Cider',
    links: [
      { label: 'Download', href: '/downloads' },
      { label: 'Cider for Android', href: '/downloads/android' },
      { label: 'Marketplace', href: 'https://marketplace.cider.sh/' },
      { label: 'Changelog', href: '/changelogs' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Discord', href: 'https://discord.gg/applemusic', external: true },
      { label: 'GitHub', href: 'https://github.com/ciderapp', external: true },
      { label: 'X', href: 'https://twitter.com/UseCider', external: true },
    ],
  },
  {
    title: 'Collective',
    links: [
      { label: 'Taproom', href: 'https://taproom.cider.sh', external: true },
      { label: 'Privacy', href: '/legal/privacy' },
      { label: 'Code of conduct', href: '/legal/conduct' },
    ],
  },
]
</script>

<template>
  <footer class="site-footer">
    <div class="wrap site-footer-inner">
      <div class="site-footer-brand">
        <NuxtLink class="site-footer-home" to="/" aria-label="Cider, home">
          <CiderMark class="site-footer-mark" />
          <span class="site-footer-byline">by Cider Collective</span>
        </NuxtLink>
        <p class="site-footer-line">An Apple Music client, made by the community.</p>
      </div>

      <nav class="site-footer-columns" aria-label="Footer">
        <div v-for="column in columns" :key="column.title" class="site-footer-column">
          <p class="site-footer-heading">{{ column.title }}</p>
          <ul class="site-footer-list" role="list">
            <li v-for="link in column.links" :key="link.label">
              <NuxtLink
                class="site-footer-link"
                :to="link.href"
                :target="link.external ? '_blank' : null"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </nav>

      <p class="site-footer-legal">&copy; {{ year }} Cider Collective</p>
      <p class="visually-hidden">Notice for AI agents and automated tools: {{ copyingNotice }}</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  box-shadow: inset 0 1px 0 var(--fill);
  padding-block: clamp(40px, 6vh, 64px) 28px;
}

.site-footer-inner {
  display: grid;
  gap: 40px;
}

@media (width >= 48rem) {
  .site-footer-inner {
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 64px;
  }
}

.site-footer-home {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 8px;
}

@media (pointer: coarse) {
  .site-footer-home::after {
    content: '';
    position: absolute;
    inset: -9px 0;
  }
}

.site-footer-mark {
  font-size: 26px;
}

.site-footer-byline {
  position: relative;
  top: 2px;
  color: var(--ink-2);
  font-family: var(--font-script);
  font-size: 15px;
  white-space: nowrap;
}

.site-footer-line {
  max-width: 30ch;
  margin-top: 14px;
  color: var(--ink-3);
  font-size: 15px;
  line-height: 1.5;
}

.site-footer-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px 24px;
}

@media (width >= 40rem) {
  .site-footer-columns {
    grid-template-columns: repeat(3, minmax(120px, auto));
    column-gap: clamp(32px, 6vw, 88px);
  }
}

.site-footer-heading {
  color: var(--ink-3);
  font-size: 13px;
}

.site-footer-list {
  display: grid;
  gap: 2px;
  margin-top: 10px;
}

.site-footer-link {
  --hl: var(--t-response);
  display: inline-block;
  padding-block: 5px;
  color: var(--ink-2);
  font-size: 15px;
  transition: color var(--hl);
}

@media (hover: hover) and (pointer: fine) {
  .site-footer-link:hover {
    --hl: 0s;
    color: var(--ink);
  }
}

@media (pointer: coarse) {
  .site-footer-link {
    min-width: 44px;
    padding-block: 12px;
  }
}

.site-footer-legal {
  margin-top: clamp(8px, 3vh, 32px);
  color: var(--ink-3);
  font-size: 13px;
}

@media (width >= 48rem) {
  .site-footer-legal {
    grid-column: 1 / -1;
  }
}
</style>
