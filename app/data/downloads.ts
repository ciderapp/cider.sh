import { androidPagePath, androidTaproomUrl } from './android'

export const downloadsHead = {
  title: ['Bring your Apple Music.', 'We built the rest.'],
  lede: 'You get the same Cider from Taproom or itch.io, so buy it wherever you like.',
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

export const android = {
  name: 'Cider for Android',
  note: 'In beta',
  text: 'Apple Music on your Android phone, complete with the look and feel of Cider on your computer.',
  action: 'Get Cider for Android',
  href: androidTaproomUrl,
  more: 'See what’s in it',
  morePath: androidPagePath,
}

export const premier = {
  name: 'Cider Premier',
  lede: 'Get the features and fixes we’re working on as soon as we push them, instead of waiting for the next release, and use Cider Connect before everyone else.',
  fact: 'Premier is added to your Cider license, so you’ll need one of those too. Cancel any time.',
  plans: [
    { amount: '$4.99', per: 'a month', gets: 'Billed every month.' },
    { amount: '$49.99', per: 'a year', gets: 'Billed once a year, which saves you $9.89.' },
  ],
  action: 'Join Premier',
  href: 'https://taproom.cider.sh/premier',
}
