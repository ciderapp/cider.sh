<script setup lang="ts">
const route = useRoute()
const embedded = computed(() => route.path.startsWith('/changelogs/') && route.query.embedded === 'true')

const address = computed(() => `${siteUrl}${route.path}`)

useHead({ link: [{ rel: 'canonical', href: address }] })

useSeoMeta({
  ogSiteName: 'Cider',
  ogType: 'website',
  ogUrl: address,
  ogImage: `${siteUrl}/og.jpg`,
  ogImageType: 'image/jpeg',
  ogImageWidth: 2400,
  ogImageHeight: 1260,
  ogImageAlt: 'The Cider wordmark above an album page in Cider, tinted with the colours of its artwork.',
  twitterCard: 'summary_large_image',
  twitterSite: '@UseCider',
})
</script>

<template>
  <SiteHeader v-if="!embedded" />
  <NuxtPage />
  <SiteFooter v-if="!embedded" />
</template>
