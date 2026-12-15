const beforePaint = `(function(){var d=document.documentElement,t=null;try{t=localStorage.getItem('theme')}catch(e){}d.classList.add(t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')})()`

const moved = { statusCode: 301 } as const

const oldLocales = Object.fromEntries(['es', 'fr', 'de', 'ja', 'ko', 'zh', 'ru', 'it', 'tr', 'pl', 'nl'].flatMap(code => [
  [`/${code}`, { redirect: { to: '/', ...moved } }],
  [`/${code}/**`, { redirect: { to: '/**', ...moved } }],
]))

const strictOptions = { noUnusedLocals: true, noUnusedParameters: true, noFallthroughCasesInSwitch: true, exactOptionalPropertyTypes: true }

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@unocss/nuxt'],
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  // UnoCSS turns inlining off unless told not to; inlined, the styles cost no extra request before first paint
  features: { inlineStyles: true },
  unocss: { disableNuxtInlineStyle: false },
  typescript: { strict: true, tsConfig: { compilerOptions: strictOptions } },
  nitro: { typescript: { tsConfig: { compilerOptions: strictOptions } } },
  runtimeConfig: { riseApiUrl: 'https://rise.cider.sh' },
  routeRules: {
    '/changelogs': { prerender: false },
    '/changelogs/**': { prerender: false },
    // old release notes link to the previous site's paths
    '/changelogs/client-releases/**': { redirect: { to: '/changelogs/**', statusCode: 301 } },
    '/about': { redirect: { to: '/', ...moved } },
    '/learn-more': { redirect: { to: '/', ...moved } },
    '/downloads/client': { redirect: { to: '/downloads', ...moved } },
    '/downloads/remote': { redirect: { to: '/downloads', ...moved } },
    '/remote': { redirect: { to: '/downloads', ...moved } },
    '/android': { redirect: { to: '/downloads/android', ...moved } },
    '/marketplace': { redirect: 'https://marketplace.cider.sh' },
    '/taproom': { redirect: 'https://taproom.cider.sh' },
    '/o': { redirect: '/api/v1/open' },
    '/p': { redirect: '/api/v1/play' },
    ...oldLocales,
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Cider',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      meta: [
        { name: 'color-scheme', content: 'light dark' },
        { name: 'robots', content: 'index, follow, noai, noimageai' },
        { name: 'tdm-reservation', content: '1' },
        { name: 'theme-color', content: '#f6f5f4', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#121212', media: '(prefers-color-scheme: dark)' },
      ],
      script: [{ innerHTML: beforePaint, tagPosition: 'head' }],
      link: [
        { rel: 'preload', href: '/fonts/host-grotesk.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/figtree.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/homemade-apple.woff2', as: 'font', type: 'font/woff2', crossorigin: '', media: '(width >= 64rem)' },
        { rel: 'icon', type: 'image/png', href: '/icon.png' },
      ],
    },
  },
})
