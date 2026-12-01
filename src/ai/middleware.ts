import type { FastifyInstance } from 'fastify'
import { plans, type PlanId } from '../config/pricing'
import { chat, currentModel, stream, type ChatMessage } from './gateway'
import { check, type Tenant } from './tenants'

type SearchBody = { q?: unknown }

const isPlan = (value: unknown): value is PlanId =>
  typeof value === 'string' && plans.some((plan) => plan.id === value)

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

const tenantFrom = (query: { storeId?: string; plan?: string }): Tenant | null => {
  if (typeof query.storeId !== 'string' || query.storeId.length === 0) return null
  if (!isPlan(query.plan)) return null

  return {
    storeId: query.storeId,
    plan: query.plan,
    dailyRequests: 0,
    monthlyRequests: 0,
    monthlySpendCents: 0,
  }
}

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

  /** Busca estruturada: espera a resposta inteira e devolve os grupos. */
  app.get('/api/ai/search', async (request, reply) => {
    const { q } = request.query as SearchBody
    if (typeof q !== 'string' || q.trim().length === 0) {
      return reply.code(422).send({ error: 'invalid_payload', field: 'q' })
    }

    const result = await chat(
      [
        { role: 'system', content: SEARCH_SYSTEM },
        { role: 'user', content: q },
      ],
      { maxTokens: 900, temperature: 0 },
    )

    if (!result.ok) return reply.code(result.status).send({ error: result.code })

    const groups = extractGroups(result.text)
    if (groups.length === 0) {
      return reply.code(502).send({ error: 'invalid_model_output', raw: result.text.slice(0, 400) })
    }

    return reply.send({ query: q, model: result.model, groups })
  })

  /** Chat em streaming SSE: cada evento carrega um delta de texto. */
  app.get('/api/ai/stream', async (request, reply) => {
    const { q } = request.query as SearchBody
    if (typeof q !== 'string' || q.trim().length === 0) {
      return reply.code(422).send({ error: 'invalid_payload', field: 'q' })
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

    try {
      send('start', { model: currentModel() })

      for await (const delta of stream([
        { role: 'system', content: SEARCH_SYSTEM },
        { role: 'user', content: q },
      ], { maxTokens: 900, temperature: 0 })) {
        send('delta', { text: delta })
      }

      send('done', { ok: true })
    } catch (error) {
      send('error', { code: error instanceof Error ? error.message : 'stream_failed' })
    } finally {
      reply.raw.end()
    }
  })

  app.get('/api/ai/limits', async (request, reply) => {
    const tenant = tenantFrom(request.query as { storeId?: string; plan?: string })
    if (!tenant) return reply.code(422).send({ error: 'invalid_payload', field: 'storeId ou plan' })

    const plan = plans.find((item) => item.id === tenant.plan)
    const gate = check(tenant)

    return reply.send({
      plan: tenant.plan,
      limit: plan?.requestsPerDay ?? plan?.requestsPerMonth ?? 0,
      tokensOut: plan?.tokensOut ?? 0,
      remaining: gate.ok ? (plan?.requestsPerDay ?? plan?.requestsPerMonth ?? 0) : 0,
      blocked: !gate.ok,
      reason: gate.reason ?? null,
    })
  })

  app.post('/api/ai/chat', async (request, reply) => {
    const body = (request.body ?? {}) as { messages?: unknown }
    const messages = parseMessages(body.messages)
    if (!messages) return reply.code(422).send({ error: 'invalid_payload', field: 'messages' })

    const result = await chat(messages)
    if (!result.ok) {
      if (result.retryAfter) reply.header('retry-after', String(result.retryAfter))
      return reply.code(result.status).send({ error: result.code })
    }

    return reply.send({ text: result.text, model: result.model, usage: result.usage })
  })
}
