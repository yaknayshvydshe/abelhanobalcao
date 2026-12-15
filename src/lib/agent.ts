import type { Locale } from '@/i18n/types'

export type AgentRole = 'user' | 'assistant'
export type GeoMap = { lat: number; lon: number; label: string }
export type WebResult = { title: string; url: string; snippet: string; source?: string }
export type AgentMessage = {
  role: AgentRole
  text: string
  ascii?: boolean
  sources?: WebResult[]
  map?: GeoMap | null
  attribution?: string
}
export type AgentReply = {
  text: string
  ascii: boolean
  sources: WebResult[]
  map: GeoMap | null
  attribution: string
}

export type SearchResponse = {
  query: string
  results: WebResult[]
  map: GeoMap | null
  attribution: string
}

export type NearbyResult = {
  city: string | null
  lat: number | null
  lon: number | null
  label: string | null
  attribution: string
}

export type VoiceSession = {
  token: string
  model: string
  wsUrl: string
  expiresAt: string
  sessionSeconds: number
  instructions: string
  tools?: unknown[]
}

const base = (import.meta.env.VITE_AGENT_API_URL ?? 'https://abelhanobalcao-voice.pc-job.workers.dev').replace(
  /\/$/,
  '',
)

const sessionId =
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `session-${Math.random().toString(36).slice(2)}`

export function safeHttpUrl(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null
  try {
    const url = new URL(value.trim())
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null
  } catch {
    return null
  }
}

const parseMap = (value: unknown): GeoMap | null => {
  if (!value || typeof value !== 'object') return null
  const record = value as Record<string, unknown>
  const lat = Number(record.lat)
  const lon = Number(record.lon)
  const label = typeof record.label === 'string' ? record.label.trim() : ''
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || !label) return null
  return { lat, lon, label: label.slice(0, 180) }
}

const parseResults = (value: unknown): WebResult[] => {
  if (!Array.isArray(value)) return []
  const out: WebResult[] = []
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const record = item as Record<string, unknown>
    const title = typeof record.title === 'string' ? record.title.trim() : ''
    const url = safeHttpUrl(record.url)
    const snippet = typeof record.snippet === 'string' ? record.snippet.trim() : ''
    if (!title || !url) continue
    out.push({
      title,
      url,
      snippet,
      ...(typeof record.source === 'string' ? { source: record.source } : {}),
    })
    if (out.length >= 8) break
  }
  return out
}

export async function sendAgentMessage(
  message: string,
  history: readonly AgentMessage[],
  lang: Locale,
): Promise<AgentReply> {
  const response = await fetch(`${base}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      message,
      history: history.map(({ role, text }) => ({ role, text })),
      lang,
      sessionId,
    }),
  })

  const data = (await response.json().catch(() => null)) as
    | {
        reply?: string
        easterEgg?: boolean
        sources?: unknown
        map?: unknown
        attribution?: string
        error?: string
      }
    | null
  if (!response.ok || !data?.reply) {
    throw new Error(data?.error || 'chat_unavailable')
  }

  return {
    text: data.reply,
    ascii: Boolean(data.easterEgg),
    sources: parseResults(data.sources),
    map: parseMap(data.map),
    attribution: data.attribution || '© OpenStreetMap contributors',
  }
}

export async function searchWeb(query: string, lang: Locale): Promise<SearchResponse> {
  const response = await fetch(`${base}/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, lang }),
  })

  const data = (await response.json().catch(() => null)) as
    | {
        query?: string
        results?: unknown
        map?: unknown
        attribution?: string
        error?: string
      }
    | null
  if (!response.ok || !data || !Array.isArray(data.results)) {
    throw new Error(data?.error || 'search_unavailable')
  }

  return {
    query: data.query || query,
    results: parseResults(data.results),
    map: parseMap(data.map),
    attribution: data.attribution || '© OpenStreetMap contributors',
  }
}

export async function nearbySearch(lang: Locale): Promise<NearbyResult> {
  const response = await fetch(`${base}/nearby`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ lang }),
  })

  const data = (await response.json().catch(() => null)) as
    | {
        city?: string | null
        lat?: number | null
        lon?: number | null
        label?: string | null
        attribution?: string
        error?: string
      }
    | null
  if (!response.ok || !data) {
    throw new Error(data?.error || 'nearby_unavailable')
  }

  const lat = Number(data.lat)
  const lon = Number(data.lon)

  return {
    city: typeof data.city === 'string' && data.city.trim() ? data.city.trim() : null,
    lat: Number.isFinite(lat) ? lat : null,
    lon: Number.isFinite(lon) ? lon : null,
    label: typeof data.label === 'string' && data.label.trim() ? data.label.trim() : null,
    attribution: data.attribution || '© OpenStreetMap contributors',
  }
}

export async function getVoiceSession(lang: Locale): Promise<VoiceSession> {
  const response = await fetch(`${base}/voice/token?lang=${lang}`, {
    headers: { Accept: 'application/json' },
  })

  const data = (await response.json().catch(() => null)) as VoiceSession | { error?: string } | null
  if (!response.ok || !data || !('wsUrl' in data) || !data.wsUrl) {
    throw new Error((data && 'error' in data && data.error) || 'voice_unavailable')
  }

  return data
}
