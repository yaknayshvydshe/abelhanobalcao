import { TTL_GEO, cached } from './cache.js'

const TIMEOUT_MS = 5000
const MAX_QUERY_LENGTH = 200
const DEFAULT_UA = 'abelhanobalcao/1.0 (+https://www.abelhanobalcao.com.br)'
const NOMINATIM_INTERVAL_MS = 1100

const clean = (value, max) =>
  String(value ?? '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)

const geocodeLang = (lang) => (lang === 'es' ? 'es' : 'pt-BR')

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const fetchJson = async (url, env, headers = {}) => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/json',
        'User-Agent': env.GEOCODE_UA || DEFAULT_UA,
        ...headers,
      },
      signal: controller.signal,
    })
    if (!response.ok) return null
    return await response.json().catch(() => null)
  } finally {
    clearTimeout(timer)
  }
}

// Nominatim público pede no máximo 1 requisição por segundo por aplicação.
let nominatimChain = Promise.resolve()
let lastNominatimAt = 0

function scheduleNominatim(task) {
  const run = nominatimChain.then(async () => {
    const wait = Math.max(0, lastNominatimAt + NOMINATIM_INTERVAL_MS - Date.now())
    if (wait > 0) await sleep(wait)
    lastNominatimAt = Date.now()
    return task()
  })
  nominatimChain = run.catch(() => undefined)
  return run
}

function buildLabel(parts, fallback = '') {
  const unique = []
  for (const part of parts) {
    const value = clean(part, 90)
    if (value && !unique.some((item) => item.toLowerCase() === value.toLowerCase())) {
      unique.push(value)
    }
  }
  return clean(unique.length ? unique.join(', ') : fallback, 180)
}

const nominatim = (query, lang, env) =>
  scheduleNominatim(async () => {
    const url = new URL('https://nominatim.openstreetmap.org/search')
    url.searchParams.set('q', query)
    url.searchParams.set('format', 'jsonv2')
    url.searchParams.set('limit', '1')
    url.searchParams.set('addressdetails', '1')
    url.searchParams.set('accept-language', geocodeLang(lang))

    const data = await fetchJson(url.toString(), env, {
      'Accept-Language': geocodeLang(lang),
    }).catch(() => null)
    const item = Array.isArray(data) ? data[0] : null
    if (!item) return null

    const lat = Number(item.lat)
    const lon = Number(item.lon)
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null

    const address = item.address || {}
    const city = clean(
      address.city ||
        address.town ||
        address.village ||
        address.municipality ||
        address.hamlet ||
        address.county ||
        '',
      80,
    )
    const state = clean(address.state || address.region || '', 80)
    const country = clean(address.country || '', 80)

    const label = buildLabel([city, state, country], item.display_name)
    return {
      lat,
      lon,
      label,
      city: city || label.split(',')[0].trim(),
    }
  })

async function photon(query, env) {
  const url = new URL('https://photon.komoot.io/api/')
  url.searchParams.set('q', query)
  url.searchParams.set('limit', '1')

  const data = await fetchJson(url.toString(), env)
  const feature = data?.features?.[0]
  const coordinates = feature?.geometry?.coordinates
  if (!Array.isArray(coordinates) || coordinates.length < 2) return null

  const lon = Number(coordinates[0])
  const lat = Number(coordinates[1])
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null

  const props = feature.properties || {}
  const city = clean(props.city || props.town || props.village || props.county || '', 80)
  const name = clean(props.name || '', 80)
  const base = city || name
  if (!base) return null

  const state = clean(props.state || '', 80)
  const country = clean(props.country || '', 80)
  const label = buildLabel([base, name, state, country], base)

  return {
    lat,
    lon,
    label,
    city: base,
  }
}

export async function geocode(query, lang, env) {
  const text = clean(query, MAX_QUERY_LENGTH)
  if (!text) return null

  const safeLang = lang === 'es' ? 'es' : 'pt'
  return cached(
    `geo:v1:${safeLang}:${text.toLowerCase()}`,
    TTL_GEO,
    async () => {
      try {
        const hit = await nominatim(text, safeLang, env)
        if (hit) return hit
      } catch {
        // Tenta o fallback Photon.
      }

      try {
        return await photon(text, env)
      } catch {
        return null
      }
    },
    (value) => Boolean(value),
  )
}

export function cityFromRequest(request) {
  const cf = request?.cf
  if (!cf || typeof cf !== 'object') return null

  const city = clean(cf.city || '', 100)
  if (!city) return null

  return buildLabel([city, cf.region, cf.country])
}

export function extractPlaceFromQuery(query) {
  const text = clean(query, MAX_QUERY_LENGTH)
  if (!text) return ''

  const match = text.match(
    /\b(?:em|no|na|en|el|la)\s+([\p{L}][\p{L}'’.\-\s]{1,48}(?:,\s*[\p{L}]{2})?)\s*[?!.]*$/iu,
  )
  let candidate = match ? match[1].trim() : ''

  if (!candidate) {
    const comma = text.match(/,\s*([\p{L}][\p{L}'’.\-\s]{1,48})\s*[?!.]*$/u)
    if (comma) candidate = comma[1].trim()
  }

  candidate = candidate
    .replace(/\s+(?:e|y)\s+regi[aã]o\b.*$/iu, '')
    .replace(/\s+/g, ' ')
    .trim()

  if (!candidate || candidate.length < 2) return ''
  if (/^(mim|aqui|voc[eê]|mi|aqu[ií]|m[ií]|n[oó]s|nosotros)$/i.test(candidate)) return ''

  return candidate.slice(0, 80)
}

export async function resolveMap(query, request, lang, env) {
  const text = clean(query, MAX_QUERY_LENGTH)
  const candidate = extractPlaceFromQuery(text)

  if (candidate) {
    const hit = await geocode(candidate, lang, env).catch(() => null)
    if (hit) return { lat: hit.lat, lon: hit.lon, label: hit.label }
  }

  if (text.length >= 2) {
    const hit = await geocode(text, lang, env).catch(() => null)
    if (hit) return { lat: hit.lat, lon: hit.lon, label: hit.label }
  }

  const city = cityFromRequest(request)
  if (!city) return null

  const hit = await geocode(city, lang, env).catch(() => null)
  return hit ? { lat: hit.lat, lon: hit.lon, label: hit.label } : null
}
