import type { Locale } from '@/i18n/types'

export type AgentRole = 'user' | 'assistant'
export type AgentMessage = { role: AgentRole; text: string; ascii?: boolean }
export type AgentReply = { text: string; ascii: boolean }

export type AgentLocation = { latitude: number; longitude: number }

export type Place = {
  name: string
  address: string
  rating: number | null
  reviews: number | null
  type: string
  phone: string
  latitude: number | null
  longitude: number | null
  mapsUrl: string | null
  thumbnail: string
  openState: string
}

export type NearbyResult = { query: string; places: Place[] }

export type WebResult = { title: string; url: string; snippet: string }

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

export async function sendAgentMessage(
  message: string,
  history: readonly AgentMessage[],
  lang: Locale,
  location?: AgentLocation,
): Promise<AgentReply> {
  const response = await fetch(`${base}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      message,
      history: history.map(({ role, text }) => ({ role, text })),
      lang,
      sessionId,
      ...(location ? { location } : {}),
    }),
  })

  const data = (await response.json().catch(() => null)) as
    | { reply?: string; easterEgg?: boolean; error?: string }
    | null
  if (!response.ok || !data?.reply) {
    throw new Error(data?.error || 'chat_unavailable')
  }

  return { text: data.reply, ascii: Boolean(data.easterEgg) }
}

export async function searchWeb(
  query: string,
  lang: Locale,
): Promise<{ query: string; results: WebResult[] }> {
  const response = await fetch(`${base}/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, lang }),
  })

  const data = (await response.json().catch(() => null)) as
    | { query: string; results: WebResult[]; error?: string }
    | null
  if (!response.ok || !data || !Array.isArray(data.results)) {
    throw new Error(data?.error || 'search_unavailable')
  }

  return { query: data.query, results: data.results }
}

export async function nearbySearch(
  query: string,
  location: AgentLocation,
  lang: Locale,
): Promise<NearbyResult> {
  const response = await fetch(`${base}/nearby`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, location, lang }),
  })

  const data = (await response.json().catch(() => null)) as
    | (NearbyResult & { error?: string })
    | null
  if (!response.ok || !data || !Array.isArray(data.places)) {
    throw new Error(data?.error || 'nearby_unavailable')
  }

  return { query: data.query, places: data.places }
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
