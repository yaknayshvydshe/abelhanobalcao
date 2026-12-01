const GATEWAY_URL = process.env.LITELLM_URL ?? 'http://localhost:4000'
const GATEWAY_KEY = process.env.LITELLM_KEY ?? process.env.LITELLM_MASTER_KEY ?? ''
const DEFAULT_MODEL = process.env.BEE_ROUTE ?? 'bee-free'
const TIMEOUT_MS = Number(process.env.LITELLM_TIMEOUT_MS ?? 60_000)
const MAX_ATTEMPTS = 3

export type ChatRole = 'system' | 'user' | 'assistant'

export type ChatMessage = {
  readonly role: ChatRole
  readonly content: string
}

export type ChatOptions = {
  readonly model?: string
  readonly maxTokens?: number
  readonly temperature?: number
  readonly signal?: AbortSignal
}

export type ChatSuccess = {
  readonly ok: true
  readonly text: string
  readonly model: string
  readonly usage?: { readonly prompt: number; readonly completion: number }
}

export type ChatFailure = {
  readonly ok: false
  readonly status: 429 | 502 | 503
  readonly code: string
  readonly retryAfter?: number
}

export type ChatResult = ChatSuccess | ChatFailure

type CompletionResponse = {
  choices?: { message?: { content?: string }; delta?: { content?: string } }[]
  model?: string
  usage?: { prompt_tokens?: number; completion_tokens?: number }
}

const retryable = (status: number): boolean => status === 429 || status === 503

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms))

const headers = (): HeadersInit => ({
  'content-type': 'application/json',
  authorization: `Bearer ${GATEWAY_KEY}`,
})

const body = (messages: readonly ChatMessage[], options: ChatOptions, stream: boolean): string =>
  JSON.stringify({
    model: options.model ?? DEFAULT_MODEL,
    messages,
    max_tokens: options.maxTokens ?? 400,
    temperature: options.temperature ?? 0.4,
    ...(stream ? { stream: true } : {}),
  })

const toFailure = (status: number, retryAfter?: number): ChatFailure => {
  if (status === 429) return { ok: false, status: 429, code: 'rate_limited', retryAfter }
  return { ok: false, status: 503, code: `gateway_${status}`, retryAfter }
}

export async function chat(
  messages: readonly ChatMessage[],
  options: ChatOptions = {},
): Promise<ChatResult> {
  let last: ChatFailure = { ok: false, status: 503, code: 'gateway_unreachable' }

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(`${GATEWAY_URL}/v1/chat/completions`, {
        method: 'POST',
        headers: headers(),
        body: body(messages, options, false),
        signal: options.signal ?? AbortSignal.timeout(TIMEOUT_MS),
      })

      if (!response.ok) {
        const retryAfter = Number(response.headers.get('retry-after') ?? '0') || undefined
        last = toFailure(response.status, retryAfter)
        if (retryable(response.status) && attempt < MAX_ATTEMPTS) {
          await sleep(Math.min(8000, 400 * 2 ** (attempt - 1)) + Math.random() * 200)
          continue
        }
        return last
      }

      const json = (await response.json()) as CompletionResponse
      const text = json.choices?.[0]?.message?.content ?? ''

      if (text.length === 0) {
        last = { ok: false, status: 502, code: 'empty_completion' }
        if (attempt < MAX_ATTEMPTS) continue
        return last
      }

      return {
        ok: true,
        text,
        model: json.model ?? options.model ?? DEFAULT_MODEL,
        usage: {
          prompt: json.usage?.prompt_tokens ?? 0,
          completion: json.usage?.completion_tokens ?? 0,
        },
      }
    } catch (error) {
      const aborted = error instanceof Error && error.name === 'AbortError'
      last = { ok: false, status: aborted ? 502 : 503, code: aborted ? 'timeout' : 'gateway_unreachable' }
      if (!aborted && attempt < MAX_ATTEMPTS) {
        await sleep(300 * attempt)
        continue
      }
      return last
    }
  }

  return last
}

/** Consome o SSE do LiteLLM e entrega apenas os deltas de texto. */
export async function* stream(
  messages: readonly ChatMessage[],
  options: ChatOptions = {},
): AsyncGenerator<string, void, void> {
  const response = await fetch(`${GATEWAY_URL}/v1/chat/completions`, {
    method: 'POST',
    headers: headers(),
    body: body(messages, options, true),
    signal: options.signal ?? AbortSignal.timeout(TIMEOUT_MS * 3),
  })

  if (!response.ok || !response.body) {
    throw new Error(`gateway_${response.status}`)
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed.startsWith('data:')) continue

      const payload = trimmed.slice(5).trim()
      if (payload === '[DONE]') return

      try {
        const parsed = JSON.parse(payload) as CompletionResponse
        const delta = parsed.choices?.[0]?.delta?.content ?? ''
        if (delta.length > 0) yield delta
      } catch {
        return
      }
    }
  }
}

export const currentModel = (): string => DEFAULT_MODEL
