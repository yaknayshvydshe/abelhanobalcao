import type { SiteCopy } from '@/i18n/types'

export const siteEn: SiteCopy = {
  nav: { api: 'API', pricing: 'pricing', docs: 'docs', app: 'dashboard', signIn: 'sign in' },
  strip: {
    text: 'Beeletronic API — LLM for catalogue copy. Try it for R$ 9.90 in the first month.',
    cta: 'see pricing',
  },
  api: {
    eyebrow: 'beeletronic api',
    title: 'An LLM that writes catalogue copy, not prices.',
    lead:
      'Three task endpoints for fashion and footwear e-commerce in Brazilian Portuguese. You send the product, you get description, SEO and reply. Price always comes from your payload — the model never invents a number.',
    problemTitle: 'The problem',
    problem: [
      "Large catalogues with supplier-copied descriptions don't rank and don't convert.",
      'Writing by hand is expensive and does not scale to thousands of SKUs.',
      'Generic LLM output produces the same text as your competitor, with an invented price in the middle.',
    ],
    endpointsTitle: 'Three endpoints, one task each',
    endpoints: [
      { name: 'POST /v1/describe', summary: 'Product description from attributes, material and measurements.' },
      { name: 'POST /v1/seo', summary: 'Title, meta description and alt text, inside each field limit.' },
      { name: 'POST /v1/reply', summary: 'Review and WhatsApp replies, in the workspace tone.' },
    ],
    curlTitle: 'One call',
    curl: `curl https://api.beeletronic.com/v1/describe \\
  -H "Authorization: Bearer bee_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "product": {
      "name": "Running shoe",
      "material": "mesh",
      "price_cents": 34990
    },
    "tone": "direct"
  }'`,
    ctaTitle: 'Start with Starter',
    ctaBody: 'R$ 9.90 in the first month, R$ 29.00 after. 1,000 requests per month and 5 keys.',
    cta: 'see pricing',
  },
  pricing: {
    eyebrow: 'pricing',
    title: 'Four plans, no setup fee.',
    lead: 'Quota by request and by output token. A cache hit spends a request, not a token.',
    perMonth: '/mo',
    perDay: '/day',
    free: 'free',
    trialNote: 'first month; then {price}',
    quota: 'Requests',
    tokens: 'Output tokens/mo',
    models: 'Models',
    keys: 'Keys',
    compareTitle: 'Comparison',
    compareNote:
      'Every plan includes the three endpoints, prompt cache and 90 days of usage history. Batch and webhook start at Pro.',
    faqTitle: 'Frequently asked',
    faq: [
      {
        q: 'Can the model get the price wrong?',
        a: 'No, because it never generates one. The value comes from your payload and is echoed back; any number in the generated text is stripped in review.',
      },
      {
        q: 'What happens when I exceed the quota?',
        a: 'The request returns 429 with Retry-After and the X-RateLimit-Limit, X-RateLimit-Remaining and X-RateLimit-Reset headers. There is no automatic overage charge.',
      },
      {
        q: 'Can I change plans mid-month?',
        a: 'Yes. The quota is recalculated on the next cycle and the amount is prorated for the remaining period.',
      },
      {
        q: 'Do you train models on my catalogue?',
        a: 'No. Submitted content is processed to generate the response and never enters training.',
      },
    ],
    lgpdTitle: 'Data protection',
    lgpd:
      'Catalogue data is processed as customer content under contract performance as the legal basis. Do not send third-party personal data in the payload. Deletion requests are handled within 15 days through support e-mail.',
  },
  docs: {
    eyebrow: 'documentation',
    title: 'From zero to the first call.',
    lead: 'Key authentication, three endpoints, predictable errors and an explicit limit.',
    quickstartTitle: 'Quickstart',
    quickstart: [
      'Create an account at /entrar and receive the magic link by e-mail.',
      'In the dashboard, generate a key at /app and copy it — it is shown once.',
      'Send the first call to /v1/describe with the Authorization header.',
    ],
    authTitle: 'Authentication',
    authBody:
      'Every call uses Authorization: Bearer bee_live_<32 hex>. The key is stored as SHA-256; the plain text exists only at creation time. Lookup by 13-character prefix, hash comparison, scopes per key.',
    authCode: `Authorization: Bearer bee_live_4f9c2a7e1b8d3f60c5a9e2d7b4f1a8c3

# scopes per key: describe, seo, reply
# outside the scope -> 403 scope_missing`,
    endpointsTitle: 'Endpoints',
    errorsTitle: 'Errors',
    errors: [
      { code: '401', name: 'unauthorized', body: 'Missing, revoked key or hash mismatch.' },
      { code: '403', name: 'scope_missing', body: 'The key does not carry the scope of the called endpoint.' },
      { code: '422', name: 'invalid_payload', body: 'Required field missing or of the wrong type.' },
      { code: '429', name: 'quota_exceeded', body: 'Daily or monthly quota exceeded. Check Retry-After.' },
    ],
    limitsTitle: 'Limits',
    limits: [
      '50 requests per day on Free; 1,000 to 50,000 per month on paid plans.',
      'Output token ceiling separated per plan.',
      'Prompt cache spends a request, not a token.',
      'A revoked key stops working immediately; rotation gives 24h of overlap.',
    ],
    sdkTitle: 'SDK',
    sdkCode: `import { Beeletronic } from '@beeletronic/sdk'

const bee = new Beeletronic({ key: process.env.BEE_KEY })

const { text } = await bee.describe({
  product: { name: 'Running shoe', material: 'mesh', price_cents: 34990 },
  tone: 'direct',
})`,
  },
  app: {
    eyebrow: 'dashboard',
    title: 'Keys, usage and invoices.',
    lead: 'The whole workspace on one screen. Demo data in this phase.',
    keysTitle: 'Keys',
    usageTitle: 'Monthly usage',
    planTitle: 'Plan',
    invoicesTitle: 'Invoices',
    labels: {
      name: 'name',
      prefix: 'prefix',
      created: 'created',
      status: 'status',
      active: 'active',
      revoked: 'revoked',
      requests: 'requests',
      tokens: 'output tokens',
      plan: 'plan',
      renews: 'renews on',
      trial: 'trial until',
      invoice: 'invoice',
      amount: 'amount',
      date: 'date',
      open: 'open',
    },
  },
  signIn: {
    eyebrow: 'sign in',
    title: 'One link, no password.',
    lead: 'Enter the account e-mail. We send a single-use link, valid for 15 minutes.',
    label: 'E-mail',
    placeholder: 'you@store.com',
    submit: 'send link',
    sentTitle: 'Link sent.',
    sentBody: 'If an account exists for this e-mail, the link arrives shortly. Check spam.',
    back: 'use another e-mail',
    mockNote: 'Phase 1: no e-mail is actually sent. Real delivery lands with the Worker and Resend.',
  },
  chat: {
    classic: 'Use the classic chat',
    title: 'Explore anything',
    placeholder: 'Describe the product, the review or the question…',
    model: 'MiMo 7B',
    attach: 'Attach file',
    mic: 'Dictate',
    send: 'Send',
    chips: [
      'Describe a product',
      'Generate title and meta description',
      'Answer a review',
      'Surprise me',
    ],
    foot: 'Looking for other models?',
    footLink: 'Open the classic chat',
    demo: 'Interface ready. The MiMo gateway lands in the next phase.',
  },
  footerNote: 'Beeletronic API · LLM for fashion and footwear catalogues.',
}
