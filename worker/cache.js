export const TTL_SEARCH = 10 * 60
export const TTL_GEO = 30 * 60

export async function cached(key, ttl, fn, shouldCache = (value) => value != null) {
  let cache = null
  let cacheKey = null

  try {
    cache = caches.default
    cacheKey = new Request(`https://cache.internal/${encodeURIComponent(key)}`)
    const hit = await cache.match(cacheKey)
    if (hit) return await hit.json()
  } catch {
    cache = null
  }

  const value = await fn()

  if (cache && cacheKey && shouldCache(value)) {
    try {
      await cache.put(
        cacheKey,
        new Response(JSON.stringify(value), {
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': `max-age=${ttl}`,
          },
        }),
      )
    } catch {
      // Cache API indisponível (ex.: dev local): segue sem cache.
    }
  }

  return value
}
