<script setup lang="ts">
const description = 'An Apple Music app for Windows, macOS, Linux and Android, built around audio, customisation, integrations and speed.'

useSeoMeta({
  description,
  ogTitle: 'Cider',
  ogDescription: description,
})

const organization = `${siteUrl}/#organization`

const embed = {
  component: {
    // container > section (text and the mark) > row of link buttons
    type: 17,
    components: [
      {
        type: 9,
        components: [{ type: 10, content: '## Cider\nThe Apple Music app a few of us wanted to use.\nFor Windows, macOS, Linux and Android. $8.49, once.' }],
        accessory: { type: 11, media: { url: `${siteUrl}/icon.png` }, description: 'The Cider mark' },
      },
      {
        type: 1,
        components: [
          { type: 2, style: 5, label: 'Download', url: `${siteUrl}/downloads` },
          { type: 2, style: 5, label: 'Android', url: `${siteUrl}/downloads/android` },
          { type: 2, style: 5, label: 'Changelog', url: `${siteUrl}/changelogs` },
          { type: 2, style: 5, label: 'Discord', url: 'https://discord.gg/applemusic' },
        ],
      },
    ],
  },
}

useHead({
  script: [
    { id: 'discord:component-embed', type: 'application/json', innerHTML: JSON.stringify(embed) },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': organization,
            'name': 'Cider Collective',
            'url': siteUrl,
            'logo': `${siteUrl}/icon.png`,
            'sameAs': ['https://github.com/ciderapp', 'https://twitter.com/UseCider', 'https://discord.gg/applemusic'],
          },
          {
            '@type': 'SoftwareApplication',
            'name': 'Cider',
            'url': siteUrl,
            'image': `${siteUrl}/og.jpg`,
            'description': description,
            'applicationCategory': 'MultimediaApplication',
            'operatingSystem': 'Windows, macOS, Linux, Android',
            'offers': { '@type': 'Offer', 'price': '8.49', 'priceCurrency': 'USD', 'url': `${siteUrl}/downloads` },
            'publisher': { '@id': organization },
          },
        ],
      }),
    },
  ],
})
</script>

<template>
  <main id="main">
    <HomeHero />
    <HomeFeatures />
    <HomeAndroid />
    <HomeJoin />
  </main>
</template>
