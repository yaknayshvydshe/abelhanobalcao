import { plans, type PlanId } from '../config/pricing'

export type Tenant = {
  readonly storeId: string
  readonly plan: PlanId
  readonly dailyRequests: number
  readonly monthlyRequests: number
  readonly monthlySpendCents: number
}

export type LimitState = {
  readonly ok: boolean
  readonly reason?: 'quota_daily' | 'quota_monthly' | 'rate_minute' | 'spend_ceiling'
  readonly retryAfter?: number
}

const perMinute: Record<PlanId, number> = {
  free: 5,
  starter: 30,
  pro: 120,
  business: 300,
}

const spendCeilingCents: Record<PlanId, number> = {
  free: 0,
  starter: 5000,
  pro: 25000,
  business: 90000,
}

const today = (): string => {
  const now = new Date()
  const utcMinus3 = new Date(now.getTime() - 3 * 60 * 60 * 1000)
  return utcMinus3.toISOString().slice(0, 10)
}

const state = new Map<string, { day: string; requests: number; tokens: number; minute: number; minuteBucket: number }>()

const bucket = (): { day: string; minute: number } => {
  const now = Date.now()
  return { day: today(), minute: Math.floor(now / 60_000) }
}

const getState = (storeId: string) => {
  const current = state.get(storeId)
  const clock = bucket()

  if (!current || current.day !== clock.day) {
    const fresh = { day: clock.day, requests: 0, tokens: 0, minute: 0, minuteBucket: clock.minute }
    state.set(storeId, fresh)
    return fresh
  }

  if (current.minuteBucket !== clock.minute) {
    current.minute = 0
    current.minuteBucket = clock.minute
  }

  return current
}

export function check(tenant: Tenant): LimitState {
  const plan = plans.find((item) => item.id === tenant.plan)
  if (!plan) return { ok: false, reason: 'quota_daily' }

  const entry = getState(tenant.storeId)

  if (entry.minute >= perMinute[tenant.plan]) {
    return { ok: false, reason: 'rate_minute', retryAfter: 60 - (Math.floor(Date.now() / 1000) % 60) }
  }

  if (plan.tokensPerDay !== null && entry.tokens >= plan.tokensPerDay) {
    return { ok: false, reason: 'quota_daily', retryAfter: 3600 }
  }

  if (plan.tokensPerMonth !== null && entry.tokens >= plan.tokensPerMonth) {
    return { ok: false, reason: 'quota_monthly', retryAfter: 86_400 }
  }

  if (plan.requestsPerDay !== null && entry.requests >= plan.requestsPerDay + tenant.dailyRequests) {
    return { ok: false, reason: 'quota_daily', retryAfter: 3600 }
  }

  if (plan.requestsPerMonth !== null && entry.requests >= plan.requestsPerMonth) {
    return { ok: false, reason: 'quota_monthly', retryAfter: 86_400 }
  }

  // Teto 0 significa sem teto: no free o freio e a cota de token.
  const ceiling = spendCeilingCents[tenant.plan]
  if (ceiling > 0 && tenant.monthlySpendCents >= ceiling) {
    return { ok: false, reason: 'spend_ceiling' }
  }

  return { ok: true }
}

export function take(tenant: Tenant, tokensUsed = 0): { used: number; limit: number } {
  const entry = getState(tenant.storeId)
  entry.requests += 1
  entry.tokens += Math.max(0, Math.round(tokensUsed))
  entry.minute += 1

  const plan = plans.find((item) => item.id === tenant.plan)
  const limit = plan?.requestsPerDay ?? plan?.requestsPerMonth ?? 0

  return { used: entry.requests, limit }
}

export function reset(storeId: string): void {
  state.delete(storeId)
}
