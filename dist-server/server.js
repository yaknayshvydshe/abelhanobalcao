// src/server.ts
import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { fileURLToPath } from "node:url";

// src/config/pricing.ts
var PRICE_TRIAL_CENTS = 990;
var PRICE_STARTER_CENTS = 2900;
var PRICE_PRO_CENTS = 9900;
var PRICE_BUSINESS_CENTS = 29900;
var plans = [
  {
    id: "free",
    cents: 0,
    requestsPerMonth: null,
    requestsPerDay: 50,
    tokensOut: 400,
    models: "8B",
    keys: 1
  },
  {
    id: "starter",
    cents: PRICE_STARTER_CENTS,
    trialCents: PRICE_TRIAL_CENTS,
    requestsPerMonth: 1e3,
    requestsPerDay: null,
    tokensOut: 2e3,
    models: "8B + 70B",
    keys: 5
  },
  {
    id: "pro",
    cents: PRICE_PRO_CENTS,
    requestsPerMonth: 1e4,
    requestsPerDay: null,
    tokensOut: 2e4,
    models: "70B",
    keys: 10,
    batch: true,
    webhook: true
  },
  {
    id: "business",
    cents: PRICE_BUSINESS_CENTS,
    requestsPerMonth: 5e4,
    requestsPerDay: null,
    tokensOut: 1e5,
    models: "70B",
    keys: 25,
    batch: true,
    webhook: true,
    support: true
  }
];

// src/ai/gateway.ts
import { createHash } from "node:crypto";
var GATEWAY_URL = process.env.LITELLM_URL ?? "http://litellm:4000";
var MASTER_KEY = process.env.LITELLM_MASTER_KEY ?? "";
var route = {
  free: "bee-free",
  starter: "bee-free-cloud",
  pro: "bee-pro",
  business: "bee-pro"
};
function virtualKey(storeId) {
  return "sk-bee-" + createHash("sha256").update(storeId + MASTER_KEY).digest("hex").slice(0, 32);
}
async function chat(storeId, plan, messages, signal) {
  const started = Date.now();
  try {
    const response = await fetch(`${GATEWAY_URL}/v1/chat/completions`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${virtualKey(storeId)}`
      },
      body: JSON.stringify({
        model: route[plan],
        messages,
        max_tokens: 400,
        temperature: 0.4
      }),
      signal
    });
    if (response.status === 429) {
      const retryAfter = Number(response.headers.get("retry-after") ?? "60");
      return { ok: false, status: 429, code: "model_rate_limited", retryAfter };
    }
    if (!response.ok) {
      return { ok: false, status: 503, code: `gateway_${response.status}` };
    }
    const body = await response.json();
    const text = body.choices?.[0]?.message?.content ?? "";
    console.log(
      JSON.stringify({
        event: "ai_call",
        storeId,
        plan,
        route: route[plan],
        model: body.model,
        ms: Date.now() - started,
        chars: text.length
      })
    );
    return { ok: true, text, model: body.model ?? route[plan] };
  } catch {
    return { ok: false, status: 503, code: "gateway_unreachable" };
  }
}

// src/ai/tenants.ts
var perMinute = {
  free: 5,
  starter: 30,
  pro: 120,
  business: 300
};
var spendCeilingCents = {
  free: 0,
  starter: 5e3,
  pro: 25e3,
  business: 9e4
};
var today = () => {
  const now = /* @__PURE__ */ new Date();
  const utcMinus3 = new Date(now.getTime() - 3 * 60 * 60 * 1e3);
  return utcMinus3.toISOString().slice(0, 10);
};
var state = /* @__PURE__ */ new Map();
var bucket = () => {
  const now = Date.now();
  return { day: today(), minute: Math.floor(now / 6e4) };
};
var getState = (storeId) => {
  const current = state.get(storeId);
  const clock = bucket();
  if (!current || current.day !== clock.day) {
    const fresh = { day: clock.day, requests: 0, minute: 0, minuteBucket: clock.minute };
    state.set(storeId, fresh);
    return fresh;
  }
  if (current.minuteBucket !== clock.minute) {
    current.minute = 0;
    current.minuteBucket = clock.minute;
  }
  return current;
};
function check(tenant) {
  const plan = plans.find((item) => item.id === tenant.plan);
  if (!plan) return { ok: false, reason: "quota_daily" };
  const entry = getState(tenant.storeId);
  if (entry.minute >= perMinute[tenant.plan]) {
    return { ok: false, reason: "rate_minute", retryAfter: 60 - Math.floor(Date.now() / 1e3) % 60 };
  }
  if (plan.requestsPerDay !== null && entry.requests >= plan.requestsPerDay + tenant.dailyRequests) {
    return { ok: false, reason: "quota_daily", retryAfter: 3600 };
  }
  if (plan.requestsPerMonth !== null && entry.requests >= plan.requestsPerMonth) {
    return { ok: false, reason: "quota_monthly", retryAfter: 86400 };
  }
  if (tenant.monthlySpendCents >= spendCeilingCents[tenant.plan]) {
    return { ok: false, reason: "spend_ceiling" };
  }
  return { ok: true };
}
function take(tenant) {
  const entry = getState(tenant.storeId);
  entry.requests += 1;
  entry.minute += 1;
  const plan = plans.find((item) => item.id === tenant.plan);
  const limit = plan?.requestsPerDay ?? plan?.requestsPerMonth ?? 0;
  return { used: entry.requests, limit };
}

// src/ai/middleware.ts
var isPlan = (value) => typeof value === "string" && plans.some((plan) => plan.id === value);
var parseMessages = (value) => {
  if (!Array.isArray(value) || value.length === 0) return null;
  const parsed = [];
  for (const item of value) {
    if (typeof item !== "object" || item === null) return null;
    const { role, content } = item;
    if (role !== "system" && role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || content.length === 0) return null;
    parsed.push({ role, content });
  }
  return parsed;
};
var tenantFrom = (body) => {
  if (typeof body.storeId !== "string" || body.storeId.length === 0) return null;
  if (!isPlan(body.plan)) return null;
  return {
    storeId: body.storeId,
    plan: body.plan,
    dailyRequests: 0,
    monthlyRequests: 0,
    monthlySpendCents: 0
  };
};
var limitBody = (reason, used, limit, retryAfter) => ({
  error: reason,
  used,
  limit,
  ...retryAfter ? { retryAfter } : {}
});
async function aiRoutes(app2) {
  app2.post("/api/ai/chat", async (request, reply) => {
    const body = request.body ?? {};
    const tenant = tenantFrom(body);
    const messages = parseMessages(body.messages);
    if (!tenant) {
      return reply.code(422).send({ error: "invalid_payload", field: "storeId ou plan" });
    }
    if (!messages) {
      return reply.code(422).send({ error: "invalid_payload", field: "messages" });
    }
    const gate = check(tenant);
    if (!gate.ok) {
      const status = gate.reason === "rate_minute" ? 429 : 429;
      reply.header("retry-after", String(gate.retryAfter ?? 60));
      reply.header("x-ratelimit-limit", String(plans.find((p) => p.id === tenant.plan)?.requestsPerDay ?? 0));
      return reply.code(status).send(limitBody(gate.reason ?? "quota_daily", 0, 0, gate.retryAfter));
    }
    const result = await chat(tenant.storeId, tenant.plan, messages, AbortSignal.timeout(45e3));
    if (!result.ok) {
      if (result.status === 429) {
        reply.header("retry-after", String(result.retryAfter ?? 60));
      }
      return reply.code(result.status).send({ error: result.code, retryAfter: result.retryAfter });
    }
    const counter = take(tenant);
    reply.header("x-ratelimit-limit", String(counter.limit));
    reply.header("x-ratelimit-remaining", String(Math.max(0, counter.limit - counter.used)));
    return reply.send({ text: result.text, model: result.model, used: counter.used, limit: counter.limit });
  });
  app2.get("/api/ai/limits", async (request, reply) => {
    const query = request.query;
    const tenant = tenantFrom({ storeId: query.storeId, plan: query.plan });
    if (!tenant) {
      return reply.code(422).send({ error: "invalid_payload", field: "storeId ou plan" });
    }
    const plan = plans.find((item) => item.id === tenant.plan);
    const gate = check(tenant);
    return reply.send({
      plan: tenant.plan,
      limit: plan?.requestsPerDay ?? plan?.requestsPerMonth ?? 0,
      tokensOut: plan?.tokensOut ?? 0,
      remaining: gate.ok ? plan?.requestsPerDay ?? plan?.requestsPerMonth ?? 0 : 0,
      blocked: !gate.ok,
      reason: gate.reason ?? null
    });
  });
}

// src/server.ts
var app = Fastify({ logger: { level: process.env.LOG_LEVEL ?? "info" } });
await app.register(fastifyStatic, {
  root: fileURLToPath(new URL("../dist", import.meta.url)),
  prefix: "/",
  wildcard: false
});
app.setNotFoundHandler(async (request, reply) => {
  if (request.url.startsWith("/api/")) {
    return reply.code(404).send({ error: "not_found" });
  }
  const [, locale, page] = request.url.split("/");
  if ((locale === "pt" || locale === "en") && page) {
    return reply.sendFile(`${locale}/index.html`);
  }
  return reply.code(404).sendFile("404.html");
});
await app.register(aiRoutes);
var port = Number(process.env.PORT ?? 8787);
await app.listen({ port, host: "0.0.0.0" });
