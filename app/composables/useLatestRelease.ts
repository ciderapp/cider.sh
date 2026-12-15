import type { Release } from '#shared/types/changelog'

const PATIENCE_MS = 2000

export function useLatestRelease() {
  return useAsyncData('latest-release', async () => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const late = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('Rise took too long to name the latest release')), PATIENCE_MS)
    })
    try {
      return await Promise.race([$fetch<Release>('/api/changelogs/latest'), late])
    }
    finally {
      clearTimeout(timer)
    }
  }, { pick: ['version', 'shortDesc'] })
}
