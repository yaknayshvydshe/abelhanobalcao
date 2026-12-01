import { createHash } from 'node:crypto'
import type { PlanId } from '../config/pricing'

const GATEWAY_URL = process.env.LITELLM_URL ?? 'http://localhost:4000'
const MASTER_KEY = process.env.LITELLM_MASTER_KEY ?? ''

/** Rota do gateway por plano. O fallback entre elas fica no config.yaml do LiteLLM. */
const route: Record<PlanId, string> = {
  free: 'bee-free',
  starter: 'bee-free-cloud',
  pro: 'bee-pro',
  business: 'bee-pro',
}

/**
 * Chave virtual por loja, derivada do id. Determinística: a mesma loja sempre
 * recebe a mesma chave, sem precisar de tabela local nesta fase.
 */
export function virtualKey(storeId: string): string {
  return 'sk-bee-' + createHash('sha256').update(storeId + MASTER_KEY).digest('hex').slice(0, 32)
}

export type ChatMessage = { readonly role: 'system' | 'user' | 'assistant'; readonly content: string }

export type ChatResult =
  | { readonly ok: true; readonly text: string; readonly model: string }
  | { readonly ok: false; readonly status: 429 | 503; readonly code: string; readonly retryAfter?: number }

type LiteLLMResponse = {
  choices?: { message?: { content?: string } }[]
  model?: string
}

export async function chat(
  storeId: string,
  plan: PlanId,
  messages: readonly ChatMessage[],
  signal?: AbortSignal,
  opts?: { maxTokens?: number; temperature?: number },
): Promise<ChatResult> {
  const started = Date.now()

  try {
    const response = await fetch(`${GATEWAY_URL}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${process.env.LITELLM_KEY ?? process.env.LITELLM_MASTER_KEY ?? virtualKey(storeId)}`,
      },
      body: JSON.stringify({
        model: route[plan],
        messages,
        max_tokens: opts?.maxTokens ?? 400,
        temperature: opts?.temperature ?? 0.4,
      }),
      signal,
    })

    if (response.status === 429) {
      const retryAfter = Number(response.headers.get('retry-after') ?? '60')
      return { ok: false, status: 429, code: 'model_rate_limited', retryAfter }
    }

    if (!response.ok) {
      return { ok: false, status: 503, code: `gateway_${response.status}` }
    }

    const body = (await response.json()) as LiteLLMResponse
    const text = body.choices?.[0]?.message?.content ?? ''

    console.log(
      JSON.stringify({
        event: 'ai_call',
        storeId,
        plan,
        route: route[plan],
        model: body.model,
        ms: Date.now() - started,
        chars: text.length,
      }),
    )

    return { ok: true, text, model: body.model ?? route[plan] }
  } catch {
    return { ok: false, status: 503, code: 'gateway_unreachable' }
  }
}
