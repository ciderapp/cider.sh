import type { Feature } from '~/data/features'

export interface AndroidShot {
  name: string
  label: string
  light?: string
  alt: string
}

export const androidTaproomUrl = 'https://taproom.cider.sh/android'

export const androidPagePath = '/downloads/android'

export const nowPlayingShot: AndroidShot = { name: 'now-playing', label: 'Now Playing', alt: 'Now Playing, with the artwork filling the screen' }

export const androidShots: AndroidShot[] = [
  { name: 'home-dark', light: 'home-light', label: 'Home', alt: 'Home, with top picks and recently played' },
  { name: 'new-dark', light: 'new-light', label: 'New', alt: 'New, with the latest releases' },
  nowPlayingShot,
  { name: 'album', label: 'Album', alt: 'An album page, coloured to match its artwork' },
  { name: 'radio-dark', light: 'radio-light', label: 'Radio', alt: 'Radio stations' },
]

export const androidNeeds = 'You’ll need Android 10 or later and an Apple Music subscription.'

export const androidFeatures: Feature[] = [
  {
    key: 'presence',
    title: 'Discord and scrobbling',
    text: 'Show what you’re playing on Discord and scrobble every track to Last.fm. You wouldn’t normally get either of those from Apple Music on a phone.',
  },
  {
    key: 'native',
    title: 'Made for Android',
    text: 'It’s a native Android app, so it takes your Material You colours and comes in both light and dark mode. On a tablet you get the sidebar layout, and it works with Android Auto in the car.',
  },
  {
    key: 'connect',
    title: 'Cider Connect',
    text: 'You don’t need Cider on your computer at all. If you do have it though, Cider Connect lets each copy of Cider control the other’s playback.',
  },
  {
    key: 'lyrics',
    title: 'Lyrics',
    text: 'Sing along with word-by-word or line-synced lyrics from Apple Music, Musixmatch and others, and get a translation if you want one.',
  },
  {
    key: 'playback',
    title: 'Smooth playback',
    text: 'Crossfade, gapless playback and AutoMix take you from one song to the next, with Sound Check keeping every track at the same volume.',
  },
  {
    key: 'motion',
    title: 'Motion artwork',
    text: 'Animated album covers play right in the app, and the player pulses to the beat.',
  },
]

export const questPoints: Feature[] = [
  {
    key: 'windows',
    title: 'Windows you can place',
    text: 'Lyrics and Playing Next open in their own windows, so you can put them anywhere and make them any size.',
  },
  {
    key: 'immersive',
    title: 'Immersive mode',
    text: 'Switch it on from within the app and Cider lays out its panels around your room through passthrough. Grab any one of them and they all move together.',
  },
  {
    key: 'headsets',
    title: 'Supported headsets',
    text: 'Cider runs on Quest 2, Quest Pro, Quest 3 and Quest 3S, as well as Steam Frame. For Immersive mode you’ll need the VR build.',
  },
]
