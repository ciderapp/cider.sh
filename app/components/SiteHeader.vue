<script setup lang="ts">
const tabs = [
  { label: 'Changelog', to: '/changelogs' },
  { label: 'Marketplace', to: 'https://marketplace.cider.sh/' },
]

const scrolled = ref(false)
const menu = useTemplateRef('menu')

function closeMenu() {
  menu.value?.hidePopover()
}

function onScroll() {
  if (scrollY > 8) scrolled.value = true
  else if (scrollY < 2) scrolled.value = false
}

onMounted(() => {
  onScroll()
  addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="site-header" :data-scrolled="scrolled || undefined">
    <a class="site-header-skip btn btn-primary" href="#main">Skip to content</a>
    <div class="site-header-row wrap">
      <NuxtLink class="site-header-home" to="/" aria-label="Cider, home">
        <CiderMark class="site-header-mark" />
        <span class="site-header-byline">by Cider Collective</span>
      </NuxtLink>

      <nav class="site-header-tabs" aria-label="Main">
        <NuxtLink v-for="tab in tabs" :key="tab.to" class="site-header-tab" :to="tab.to">
          {{ tab.label }}
        </NuxtLink>
      </nav>

      <div class="site-header-actions">
        <ThemeToggle />
        <a class="site-header-account btn glaze" href="https://taproom.cider.sh">Sign in</a>
        <NuxtLink class="btn btn-primary" to="/downloads">Download</NuxtLink>
        <button class="site-header-menu btn glaze" type="button" popovertarget="site-menu" aria-label="Menu">
          <span class="i-cider:menu" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav id="site-menu" ref="menu" class="site-header-sheet glaze" popover aria-label="Main">
      <NuxtLink v-for="tab in tabs" :key="tab.to" class="site-header-sheet-link" :to="tab.to" @click="closeMenu">
        {{ tab.label }}
      </NuxtLink>
      <a class="site-header-sheet-link" href="https://taproom.cider.sh" @click="closeMenu">Sign in</a>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--paper);
}

.site-header::after {
  content: '';
  position: absolute;
  inset: 0;
  box-shadow:
    inset 0 -1px 0 0 light-dark(color-mix(in oklab, var(--tint) 10%, rgb(0 0 0 / 11%)), color-mix(in srgb, transparent, var(--glaze-light) 45%)),
    inset 0 -6px 5px -5px light-dark(rgb(255 255 255 / 90%), color-mix(in srgb, transparent, var(--glaze-light) 80%)),
    0 0.5px 0 0 light-dark(rgb(0 0 0 / 4%), rgb(0 0 0 / 40%));
  opacity: 0;
  pointer-events: none;
  transition: opacity 300ms ease;
}

.site-header[data-scrolled]::after {
  opacity: 1;
}

@media (prefers-contrast: more) {
  .site-header::after {
    box-shadow: inset 0 -1px 0 0 var(--ink-3);
  }
}

.site-header-skip {
  position: absolute;
  top: calc((var(--header) - 36px) / 2);
  left: var(--gutter);
  z-index: 1;
}

.site-header-skip:not(:focus) {
  clip-path: inset(50%);
}

.site-header-row {
  display: flex;
  align-items: center;
  height: var(--header);
}

.site-header-home {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--ink);
}

@media (pointer: coarse) {
  .site-header-home::after {
    content: '';
    position: absolute;
    inset: -9px;
  }
}

.site-header-mark {
  font-size: 26px;
}

.site-header-byline {
  display: none;
  position: relative;
  top: 2px;
  margin-left: 2px;
  color: var(--ink-2);
  font-family: var(--font-script);
  font-size: 15px;
  line-height: 1;
  white-space: nowrap;
}

@media (width >= 64rem) {
  .site-header-byline {
    display: block;
  }
}

.site-header-tabs {
  display: none;
  gap: 2px;
  margin-left: 20px;
}

@media (width >= 48rem) {
  .site-header-tabs {
    display: flex;
  }
}

.site-header-tab {
  display: grid;
  place-items: center;
  height: 32px;
  padding-inline: 12px;
  border-radius: var(--pill);
  color: var(--ink-2);
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 500;
  transition:
    background-color var(--t-response),
    color var(--t-response);
}

@media (hover: hover) and (pointer: fine) {
  .site-header-tab:hover {
    background: var(--fill);
    color: var(--ink);
    transition-duration: 0s;
  }
}

@media (pointer: coarse) {
  .site-header-tab {
    height: 44px;
  }
}

.site-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}

.site-header-account {
  display: none;
}

@media (width >= 48rem) {
  .site-header-account {
    display: inline-flex;
  }
}

.site-header-menu {
  width: 36px;
  padding: 0;
  font-size: 20px;
}

@media (pointer: coarse) {
  .site-header-menu {
    width: 44px;
  }
}

@media (width >= 48rem) {
  .site-header-menu {
    display: none;
  }
}

.site-header-sheet {
  inset: calc(var(--header) + 4px) var(--gutter) auto;
  width: auto;
  margin: 0;
  padding: 8px;
  border-radius: 20px;
  background: color-mix(in srgb, var(--paper), white 5%);
  box-shadow: 0 16px 40px light-dark(rgb(0 0 0 / 0.14), rgb(0 0 0 / 0.4));
}

.site-header-sheet:popover-open {
  display: grid;
}

.site-header-sheet-link {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  min-height: 44px;
  padding-inline: 14px;
  border-radius: 14px;
  color: var(--ink-2);
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 500;
}

@media (hover: hover) and (pointer: fine) {
  .site-header-sheet-link:hover {
    background: var(--fill);
    color: var(--ink);
  }
}
</style>
