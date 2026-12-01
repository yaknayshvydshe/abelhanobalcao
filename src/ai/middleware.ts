import type { FastifyInstance } from 'fastify'
import { plans, type PlanId } from '../config/pricing'
import { chat, type ChatMessage } from './gateway'
import { check, take, type Tenant } from './tenants'

type ChatBody = {
  storeId?: unknown
  plan?: unknown
  messages?: unknown
}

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

const tenantFrom = (body: ChatBody): Tenant | null => {
  if (typeof body.storeId !== 'string' || body.storeId.length === 0) return null
  if (!isPlan(body.plan)) return null

  return {
    storeId: body.storeId,
    plan: body.plan,
    dailyRequests: 0,
    monthlyRequests: 0,
    monthlySpendCents: 0,
  }
}

const limitBody = (reason: string, used: number, limit: number, retryAfter?: number) => ({
  error: reason,
  used,
  limit,
  ...(retryAfter ? { retryAfter } : {}),
})

type Place = { name: string; distance: string; tag: string }
type Group = { category: string; items: Place[] }

const demoGroups = (): Group[] => [
  {
    category: 'Supermercados',
    items: [
      { name: 'Carrefour', distance: '1,2 km', tag: 'mercado' },
      { name: 'Assaí Atacadista', distance: '2,4 km', tag: 'atacado' },
      { name: 'Pão de Açúcar', distance: '3,1 km', tag: 'mercado' },
    ],
  },
  {
    category: 'Restaurantes',
    items: [
      { name: "McDonald's", distance: '800 m', tag: 'fast food' },
      { name: 'Burger King', distance: '1,5 km', tag: 'fast food' },
      { name: 'Subway', distance: '2,0 km', tag: 'sanduíche' },
    ],
  },
  {
    category: 'Lojas',
    items: [
      { name: 'Renner', distance: '2,2 km', tag: 'moda' },
      { name: 'Centauro', distance: '2,8 km', tag: 'esporte' },
      { name: 'Drogasil', distance: '600 m', tag: 'farmácia' },
    ],
  },
]

export async function aiRoutes(app: FastifyInstance): Promise<void> {
  app.get('/api/ai/model', async () => ({
    model: process.env.MODEL_LABEL ?? 'bee-flash-lite',
    route: 'bee-free',
  }))

  app.get('/api/ai/search', async (request, reply) => {
    const { q } = request.query as { q?: string }
    if (!q || q.trim().length === 0) {
      return reply.code(422).send({ error: 'invalid_payload', field: 'q' })
    }

    return reply.send({
      query: q,
      demo: true,
      note: 'Resultados de demonstração: marcas reais, distâncias fictícias. A busca geoespacial real exige chave de Google Places ou token do MapKit.',
      groups: demoGroups(),
    })
  })

  app.post('/api/ai/chat', async (request, reply) => {
    const body = (request.body ?? {}) as ChatBody
    const tenant = tenantFrom(body)
    const messages = parseMessages(body.messages)

    if (!tenant) {
      return reply.code(422).send({ error: 'invalid_payload', field: 'storeId ou plan' })
    }

    if (!messages) {
      return reply.code(422).send({ error: 'invalid_payload', field: 'messages' })
    }

    const gate = check(tenant)
    if (!gate.ok) {
      const status = gate.reason === 'rate_minute' ? 429 : 429
      reply.header('retry-after', String(gate.retryAfter ?? 60))
      reply.header('x-ratelimit-limit', String(plans.find((p) => p.id === tenant.plan)?.requestsPerDay ?? 0))
      return reply
        .code(status)
        .send(limitBody(gate.reason ?? 'quota_daily', 0, 0, gate.retryAfter))
    }

    const result = await chat(tenant.storeId, tenant.plan, messages, AbortSignal.timeout(45_000))

    if (!result.ok) {
      if (result.status === 429) {
        reply.header('retry-after', String(result.retryAfter ?? 60))
      }
      return reply.code(result.status).send({ error: result.code, retryAfter: result.retryAfter })
    }

    const counter = take(tenant)
    reply.header('x-ratelimit-limit', String(counter.limit))
    reply.header('x-ratelimit-remaining', String(Math.max(0, counter.limit - counter.used)))

    return reply.send({ text: result.text, model: result.model, used: counter.used, limit: counter.limit })
  })

  app.get('/api/ai/limits', async (request, reply) => {
    const query = request.query as { storeId?: string; plan?: string }
    const tenant = tenantFrom({ storeId: query.storeId, plan: query.plan })

    if (!tenant) {
      return reply.code(422).send({ error: 'invalid_payload', field: 'storeId ou plan' })
    }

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
}
