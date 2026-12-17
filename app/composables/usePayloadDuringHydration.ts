/**
 * Reuse the SSR payload only while hydrating, and fetch again on any later
 * call. A component that stays mounted (the header) still needs its own
 * refresh to move past a prerendered payload.
 */
export function payloadDuringHydration() {
  return {
    getCachedData(key: string, nuxtApp: ReturnType<typeof useNuxtApp>, ctx?: { cause?: string }) {
      if (ctx?.cause === "refresh:manual" || ctx?.cause === "refresh:hook") return undefined;
      if (nuxtApp.isHydrating) {
        return nuxtApp.payload.data[key];
      }
      return undefined;
    },
  };
}
