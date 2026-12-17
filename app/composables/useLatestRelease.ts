interface LatestRelease {
  version: string;
  shortDesc: string;
}

/**
 * Latest Cider release from Rise, shared by the header's release strip.
 * Resolves to null when Rise is unreachable so the strip just hides.
 *
 * The header lives in the layout and never remounts, so on a prerendered page
 * the build-time payload would stay on screen until the next deploy. Those
 * pages refetch once the app is ready.
 */
export function useLatestRelease() {
  const nuxtApp = useNuxtApp();
  const release = useAsyncData(
    "latest-release",
    async () => {
      try {
        const response = await $fetch<LatestRelease>("/api/changelogs/latest");
        return { version: response.version, shortDesc: response.shortDesc };
      } catch (error) {
        console.error("Failed to fetch latest release:", error);
        return null;
      }
    },
    payloadDuringHydration()
  );

  if (import.meta.client && nuxtApp.payload.prerenderedAt) {
    onNuxtReady(() => release.refresh());
  }

  return release;
}
