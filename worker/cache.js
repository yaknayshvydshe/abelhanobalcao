export const TTL_SEARCH = 10 * 60
export const TTL_GEO = 30 * 60

// caches.default não funciona em *.workers.dev; o cache em memória cobre o
// isolate como fallback e também acelera hits do Cache API quando disponível.
const MEMORY_LIMIT = 250
const memory = new Map()
const pending = new Map()

const edgeCache = () => {
  try {
    return typeof caches !== 'undefined' && caches.default ? caches.default : null
  } catch {
    return null
  }
}

const readMemory = (key) => {
  const entry = memory.get(key)
  if (!entry) return undefined
  if (entry.expiresAt <= Date.now()) {
    memory.delete(key)
    return undefined
  }
  memory.delete(key)
  memory.set(key, entry)
  return entry.value
}

const writeMemory = (key, value, expiresAt) => {
  memory.delete(key)
  memory.set(key, { value, expiresAt })
  while (memory.size > MEMORY_LIMIT) {
    const oldest = memory.keys().next().value
    if (oldest === undefined) break
    memory.delete(oldest)
  }
}

export async function cached(key, ttl, fn, shouldCache = (value) => value != null) {
  const cachedValue = readMemory(key)
  if (cachedValue !== undefined) return cachedValue

  const inflight = pending.get(key)
  if (inflight) return inflight

  const task = (async () => {
    let cache = edgeCache()
    let cacheKey = null

    if (cache) {
      try {
        cacheKey = new Request(`https://cache.internal/${encodeURIComponent(key)}`)
        const hit = await cache.match(cacheKey)
        if (hit) {
          const value = await hit.json()
          const expiresAt = Number(hit.headers.get('X-Cache-Expires'))
          if (shouldCache(value) && Number.isFinite(expiresAt) && expiresAt > Date.now()) {
            writeMemory(key, value, expiresAt)
          }
          return value
        }
      } catch {
        cache = null
      }
    }

    const value = await fn()
    const expiresAt = Date.now() + ttl * 1000

    if (cache && cacheKey && shouldCache(value)) {
      try {
        await cache.put(
          cacheKey,
          new Response(JSON.stringify(value), {
            headers: {
              'Content-Type': 'application/json',
              'Cache-Control': `max-age=${ttl}`,
              'X-Cache-Expires': String(expiresAt),
            },
          }),
        )
      } catch {
        // Cache API indisponível (ex.: *.workers.dev ou dev local): usa só a memória.
      }
    }

    if (shouldCache(value)) writeMemory(key, value, expiresAt)

    return value
  })()

  pending.set(key, task)
  try {
    return await task
  } finally {
    if (pending.get(key) === task) pending.delete(key)
  }
}
