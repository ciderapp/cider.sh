export interface ReleaseHighlight {
  name: string
  desc: string
}

export interface ReleaseSummary {
  version: string
  shortDesc: string
  lastUpdated: number
  thumbnail?: string
}

export interface Release extends ReleaseSummary {
  longDesc: string
  highlights: ReleaseHighlight[]
}
