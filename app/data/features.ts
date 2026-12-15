export interface Feature {
  key: string
  title: string
  text: string
}

export interface Pillar extends Feature {
  key: 'audio' | 'customisability' | 'integrations' | 'speed'
}

export const pillars: Pillar[] = [
  {
    key: 'audio',
    title: 'Audio',
    text: 'Cider sounds better the moment you open it, with audio processing we tune ourselves. If you want to go further, there’s a whole lab of effects to shape the sound, Automix to take you from one song to the next like a DJ and Dolby Atmos for your speakers or headphones.',
  },
  {
    key: 'customisability',
    title: 'Customisability',
    text: 'Make it yours right down to the last detail. Rearrange the window, restyle the player, reshape Immersive and the mini player, set your own colours, and if that’s still not quite enough, go ahead and write your own CSS or pick up themes and plugins from the Marketplace.',
  },
  {
    key: 'integrations',
    title: 'Integrations',
    text: 'Cider works the way you already do with music. You can join a Listening Party with friends, show what you’re playing on Discord, send your history to the scrobblers you’re already using, and use Cider Connect to control Cider on one device from another.',
  },
  {
    key: 'speed',
    title: 'Fast as f*ck',
    text: 'Cider is built to be quick and light. It only does the work that it has to, so your longest playlists will scroll with ease and it won’t get in the way of anything else you’re running.',
  },
]

export const audioCredit = 'Maikiwi'

export const dolbyNote = 'Dolby and Dolby Atmos are trademarks of Dolby Laboratories.'
