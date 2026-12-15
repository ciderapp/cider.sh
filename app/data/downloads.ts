import { androidPagePath } from './android'

export const downloadsHead = {
  title: ['Bring your Apple Music.', 'We built the rest.'],
  lede: 'You get the same Cider from Taproom or itch.io, so buy it wherever you like. The Microsoft Store is a version behind for now.',
}

export const taproom = {
  label: 'Recommended',
  name: 'Taproom',
  text: 'Taproom is our own store. Buy Cider here and you get the new stuff as and when it’s ready, and your money goes directly to the people who make it.',
  action: 'Buy on Taproom',
  href: 'https://taproom.cider.sh/purchase',
  price: '$8.49',
  terms: 'once',
  platforms: [
    { name: 'Windows', icon: 'i-cider:windows' },
    { name: 'macOS', icon: 'i-cider:apple' },
    { name: 'Linux', icon: 'i-cider:linux' },
  ],
}

export const itch = {
  name: 'itch.io',
  text: 'It’s the same Cider you’d get from Taproom, so if you already use itch.io, or Taproom just doesn’t work for you, this is the one for you.',
  action: 'Get it on itch.io',
  href: 'https://cidercollective.itch.io/cider',
}

export const microsoftStore = {
  name: 'Microsoft Store',
  note: 'Currently on 3.1',
  text: 'The Microsoft Store is still on 3.1 while we work on bringing the latest version there. It works, but until it catches up, we’d point you to Taproom or itch.io.',
  action: 'Get it from Microsoft',
  href: 'https://apps.microsoft.com/detail/9PL8WPH0QK9M?mode=direct',
  badgeOnDark: '/badges/store-badge-light.svg',
  badgeOnLight: '/badges/store-badge-dark.svg',
}

export const supporter = {
  name: 'Supporter Edition',
  lede: 'Try new versions and features before everyone else, and tell us what breaks.',
  fact: 'You also get into the supporter channels on Discord, where you can talk to the developers directly.',
  tiers: [
    { amount: '$8.49', more: 'or more', gets: 'Cider Supporter Edition' },
    { amount: '$20', more: 'or more', gets: 'The Cider Alpha Channel, with even more bleeding-edge features' },
  ],
  links: [
    { label: 'Discord', href: 'https://discord.gg/applemusic' },
    { label: 'Patreon', href: 'https://www.patreon.com/cidercollective' },
    { label: 'Open Collective', href: 'https://opencollective.com/ciderapp' },
    { label: 'GitHub Sponsors', href: 'https://github.com/sponsors/ciderapp' },
  ],
}

export const androidLine = {
  before: 'On Android?',
  link: 'Cider for Android',
  after: 'is in beta.',
  href: androidPagePath,
}
