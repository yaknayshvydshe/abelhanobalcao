import type { FastifyInstance } from 'fastify'
import {
  checkInput,
  findModule,
  hasSku,
  maxTokensFor,
  modules,
  PROMPT_BASE,
} from '../config/modules'
import { plans, type PlanId } from '../config/pricing'
import { chat, currentModel, stream, type ChatMessage } from './gateway'
import { messagesFor } from './prompts'
import { check, take, type Tenant } from './tenants'

type SearchBody = { q?: unknown }

const isPlan = (value: unknown): value is PlanId =>
  typeof value === 'string' && plans.some((plan) => plan.id === value)

const STORE_ID = /^[A-Za-z0-9_-]{8,64}$/

const parseMessages = (value: unknown): ChatMessage[] | null => {
  if (!Array.isArray(value) || value.length === 0) return null

  const parsed: ChatMessage[] = []
  for (const item of value) {
    if (typeof item !== 'object' || item === null) return null
    const { role, content } = item as { role?: unknown; content?: unknown }
    if (role !== 'system' && role !== 'user' && role !== 'assistant') return null
    if (typeof content !== 'string' || content.length === 0) return null
    parsed.push({ role, content })
  }

  return parsed
}

/**
 * Identidade da loja em qualquer rota que gaste token.
 * Ordem: header x-store-id (o que o navegador manda), depois query ou corpo.
 * Plano ausente cai em free — nunca em um plano pago por omissao.
 */
const tenantOfRequest = (request: {
  headers: Record<string, unknown>
  query?: unknown
  body?: unknown
}): Tenant | null => {
  const header = request.headers['x-store-id']
  const query = (request.query ?? {}) as { storeId?: unknown; plan?: unknown }
  const body = (request.body ?? {}) as { storeId?: unknown; plan?: unknown }

  const rawId =
    (typeof header === 'string' && header) ||
    (typeof query.storeId === 'string' && query.storeId) ||
    (typeof body.storeId === 'string' && body.storeId) ||
    ''

  if (!STORE_ID.test(rawId)) return null

  const rawPlan = query.plan ?? body.plan
  const plan: PlanId = isPlan(rawPlan) ? rawPlan : 'free'

  return { storeId: rawId, plan, dailyRequests: 0, monthlyRequests: 0, monthlySpendCents: 0 }
}

/** Resposta unica de cota: o cliente precisa saber se estourou e onde assinar. */
const quotaReply = (
  reason: string,
  detail: { limit: number; used: number; retryAfter?: number },
): Record<string, unknown> => ({
  error: reason,
  code: reason,
  message:
    reason === 'quota_monthly'
      ? 'Voce atingiu o limite do plano neste mes. Assine em pricing.html.'
      : 'Sua licenca gratuita diaria esgotou. Assine em pricing.html.',
  limit: detail.limit,
  used: detail.used,
  retryAfter: detail.retryAfter ?? null,
})

const tokensOf = (usage?: { readonly prompt?: number; readonly completion?: number }): number =>
  (usage?.prompt ?? 0) + (usage?.completion ?? 0)

/** Aproximacao para streaming, que nao devolve usage: ~4 caracteres por token. */
const estimateTokens = (chars: number): number => Math.max(1, Math.ceil(chars / 4))

const SEARCH_SYSTEM =
  'Voce e um agente de descoberta local. Responda SOMENTE JSON valido, sem markdown, no formato {"groups":[{"category":"Supermercados","items":[{"name":"Carrefour","distance":"1,2 km","tag":"mercado"}]}]}. Traga 3 categorias com 3 itens cada, variando conforme a pergunta.'

const extractGroups = (raw: string): unknown[] => {
  const clean = raw.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '')
  const start = clean.indexOf('{')
  const end = clean.lastIndexOf('}')
  if (start < 0 || end <= start) return []

  try {
    const parsed = JSON.parse(clean.slice(start, end + 1)) as { groups?: unknown }
    return Array.isArray(parsed.groups) ? parsed.groups : []
  } catch {
    return []
  }
}

export async function aiRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/ai/model', async () => ({
    model: process.env.MODEL_LABEL ?? 'bee-flash-lite',
    route: currentModel(),
  }))

  /** Catalogo publico: o que cada modulo pede e quais SKUs aceita. Sem token gasto. */
  app.get('/api/ai/modules', async () => ({
    base: PROMPT_BASE,
    modules: modules.map((module) => ({
      id: module.id,
      label: module.label,
      required: module.required,
      skus: module.skus,
    })),
  }))

  /**
   * Executa um modulo. O `max_tokens` efetivo e o menor entre o do modulo e o
   * teto de saida do plano: o catalogo pede 2500, o Starter entrega 2000.
   */
  app.post('/api/ai/modules/:id', async (request, reply) => {
    const { id } = request.params as { id?: unknown }
    if (typeof id !== 'string') {
      return reply.code(422).send({ error: 'invalid_payload', field: 'id' })
    }

    const tenant = tenantOfRequest(request)
    if (!tenant) return reply.code(422).send({ error: 'invalid_payload', field: 'x-store-id' })

    const module = findModule(id)
    if (!module) return reply.code(404).send({ error: 'unknown_module', id })

    const plan = plans.find((item) => item.id === tenant.plan)
    const limit = plan?.tokensPerDay ?? plan?.tokensPerMonth ?? 0

    const gate = check(tenant)
    if (!gate.ok) {
      if (gate.retryAfter) reply.header('retry-after', String(gate.retryAfter))
      return reply.code(429).send(quotaReply(gate.reason ?? 'quota_daily', { limit, used: limit, retryAfter: gate.retryAfter }))
    }

    const body = (request.body ?? {}) as { input?: unknown; sku?: unknown }

    const checked = checkInput(module, body.input)
    if (!checked.ok) {
      return reply.code(422).send({
        error: 'invalid_payload',
        missing: checked.missing,
        invalid: checked.invalid,
      })
    }

    const sku = body.sku
    if (sku !== undefined && (typeof sku !== 'string' || !hasSku(module, sku))) {
      return reply.code(422).send({ error: 'invalid_sku', skus: module.skus })
    }

    const messages = messagesFor(module, checked.input)
    if (!messages) return reply.code(500).send({ error: 'prompt_base_missing', base: PROMPT_BASE })

    const result = await chat(messages, {
      maxTokens: maxTokensFor(module, plan?.tokensOut ?? 0),
      temperature: module.temperature,
    })

    if (!result.ok) {
      if (result.retryAfter) reply.header('retry-after', String(result.retryAfter))
      return reply.code(result.status).send({ error: result.code })
    }

    const counter = take(tenant, tokensOf(result.usage))
    reply.header('x-ratelimit-limit', String(counter.limit))
    reply.header('x-ratelimit-remaining', String(Math.max(0, counter.limit - counter.used)))

    return reply.send({
      module: module.id,
      sku: typeof sku === 'string' ? sku : null,
      text: result.text,
      model: result.model,
      usage: result.usage,
      used: counter.used,
      limit: counter.limit,
    })
  })

  /** Busca estruturada: espera a resposta inteira e devolve os grupos. */
  app.get('/api/ai/search', async (request, reply) => {
    const { q } = request.query as SearchBody
    if (typeof q !== 'string' || q.trim().length === 0) {
      return reply.code(422).send({ error: 'invalid_payload', field: 'q' })
    }

    const tenant = tenantOfRequest(request)
    if (!tenant) return reply.code(422).send({ error: 'invalid_payload', field: 'x-store-id' })

    const plan = plans.find((item) => item.id === tenant.plan)
    const limit = plan?.tokensPerDay ?? plan?.tokensPerMonth ?? 0

    const gate = check(tenant)
    if (!gate.ok) {
      if (gate.retryAfter) reply.header('retry-after', String(gate.retryAfter))
      return reply.code(429).send(quotaReply(gate.reason ?? 'quota_daily', { limit, used: limit, retryAfter: gate.retryAfter }))
    }

    const result = await chat(
      [
        { role: 'system', content: SEARCH_SYSTEM },
        { role: 'user', content: q },
      ],
      { maxTokens: 900, temperature: 0 },
    )

    if (!result.ok) return reply.code(result.status).send({ error: result.code })

    const counter = take(tenant, tokensOf(result.usage))
    reply.header('x-ratelimit-limit', String(counter.limit))
    reply.header('x-ratelimit-remaining', String(Math.max(0, counter.limit - counter.used)))

    const groups = extractGroups(result.text)
    if (groups.length === 0) {
      return reply.code(502).send({ error: 'invalid_model_output', raw: result.text.slice(0, 400) })
    }

    return reply.send({ query: q, model: result.model, groups, used: counter.used, limit: counter.limit })
  })

  /** Chat em streaming SSE: cada evento carrega um delta de texto. */
  app.get('/api/ai/stream', async (request, reply) => {
    const { q } = request.query as SearchBody
    if (typeof q !== 'string' || q.trim().length === 0) {
      return reply.code(422).send({ error: 'invalid_payload', field: 'q' })
    }

    const tenant = tenantOfRequest(request)
    if (!tenant) return reply.code(422).send({ error: 'invalid_payload', field: 'x-store-id' })

    const plan = plans.find((item) => item.id === tenant.plan)
    const limit = plan?.tokensPerDay ?? plan?.tokensPerMonth ?? 0

    // A conferencia tem de ser ANTES de abrir o SSE: depois do writeHead nao ha como enviar 429.
    const gate = check(tenant)
    if (!gate.ok) {
      if (gate.retryAfter) reply.header('retry-after', String(gate.retryAfter))
      return reply.code(429).send(quotaReply(gate.reason ?? 'quota_daily', { limit, used: limit, retryAfter: gate.retryAfter }))
    }

    reply.raw.writeHead(200, {
      'content-type': 'text/event-stream; charset=utf-8',
      'cache-control': 'no-cache, no-transform',
      connection: 'keep-alive',
      'x-accel-buffering': 'no',
    })

    const send = (event: string, data: unknown) => {
      reply.raw.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
    }

    let outChars = 0

    try {
      send('start', { model: currentModel() })

      for await (const delta of stream(
        [
          { role: 'system', content: SEARCH_SYSTEM },
          { role: 'user', content: q },
        ],
        { maxTokens: 900, temperature: 0 },
      )) {
        outChars += delta.length
        send('delta', { text: delta })
      }

      const counter = take(tenant, estimateTokens(q.length + outChars))
      send('done', { ok: true, used: counter.used, limit: counter.limit })
    } catch (error) {
      send('error', { code: error instanceof Error ? error.message : 'stream_failed' })
    } finally {
      reply.raw.end()
    }
  })

  app.get('/api/ai/limits', async (request, reply) => {
    const tenant = tenantOfRequest(request)
    if (!tenant) return reply.code(422).send({ error: 'invalid_payload', field: 'x-store-id' })

    const plan = plans.find((item) => item.id === tenant.plan)
    const gate = check(tenant)

    return reply.send({
      plan: tenant.plan,
      limit: plan?.tokensPerDay ?? plan?.tokensPerMonth ?? 0,
      tokensOut: plan?.tokensOut ?? 0,
      remaining: gate.ok ? (plan?.tokensPerDay ?? plan?.tokensPerMonth ?? 0) : 0,
      blocked: !gate.ok,
      reason: gate.reason ?? null,
    })
  })

  app.post('/api/ai/chat', async (request, reply) => {
    const body = (request.body ?? {}) as { messages?: unknown }
    const messages = parseMessages(body.messages)
    if (!messages) return reply.code(422).send({ error: 'invalid_payload', field: 'messages' })

    const tenant = tenantOfRequest(request)
    if (!tenant) return reply.code(422).send({ error: 'invalid_payload', field: 'x-store-id' })

    const plan = plans.find((item) => item.id === tenant.plan)
    const limit = plan?.tokensPerDay ?? plan?.tokensPerMonth ?? 0

    const gate = check(tenant)
    if (!gate.ok) {
      if (gate.retryAfter) reply.header('retry-after', String(gate.retryAfter))
      return reply.code(429).send(quotaReply(gate.reason ?? 'quota_daily', { limit, used: limit, retryAfter: gate.retryAfter }))
    }

    const result = await chat(messages)
    if (!result.ok) {
      if (result.retryAfter) reply.header('retry-after', String(result.retryAfter))
      return reply.code(result.status).send({ error: result.code })
    }

    const counter = take(tenant, tokensOf(result.usage))
    reply.header('x-ratelimit-limit', String(counter.limit))
    reply.header('x-ratelimit-remaining', String(Math.max(0, counter.limit - counter.used)))

    return reply.send({ text: result.text, model: result.model, usage: result.usage, used: counter.used, limit: counter.limit })
  })
}
