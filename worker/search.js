import { TTL_SEARCH, cached } from './cache.js'

const TIMEOUT_MS = 6000
const MAX_QUERY_LENGTH = 200
const MAX_RESULTS = 8
const MAX_TITLE = 160
const MAX_SNIPPET = 360
const USER_AGENT =
  'Mozilla/5.0 (compatible; abelhanobalcao-bot/1.0; +https://www.abelhanobalcao.com.br)'
const DDG_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

const clean = (value, max) =>
  String(value ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)

const isHttpUrl = (value) => /^https?:\/\//i.test(value)

const fetchTimeout = async (url, init = {}) => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    return await fetch(url, { ...init, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

const normalizeResults = (items) => {
  const seen = new Set()
  const out = []

  for (const item of items) {
    const title = clean(item.title, MAX_TITLE)
    const url = String(item.url ?? '').trim()
    const snippet = clean(item.snippet, MAX_SNIPPET)

    if (!title || !isHttpUrl(url)) continue
    if (seen.has(url)) continue

    seen.add(url)
    out.push({ title, url, snippet, source: item.source })
    if (out.length >= MAX_RESULTS) break
  }

  return out
}

async function searxng(query, lang, env) {
  const bases = String(env.SEARXNG_URLS ?? '')
    .split(',')
    .map((value) => value.trim().replace(/\/+$/, ''))
    .filter(Boolean)

  for (const base of bases) {
    try {
      const url = new URL('/search', `${base}/`)
      url.searchParams.set('q', query)
      url.searchParams.set('format', 'json')
      url.searchParams.set('language', lang === 'es' ? 'es' : 'pt-BR')

      const response = await fetchTimeout(url.toString(), {
        headers: {
          Accept: 'application/json',
          'User-Agent': USER_AGENT,
        },
      })
      if (!response.ok) continue

      const data = await response.json().catch(() => null)
      const rows = Array.isArray(data?.results) ? data.results : []
      const results = normalizeResults(
        rows.map((item) => ({
          title: item?.title,
          url: item?.url,
          snippet: item?.content ?? item?.snippet,
          source: 'searxng',
        })),
      )

      if (results.length) return results
    } catch {
      // Tenta a próxima instância configurada.
    }
  }

  return []
}

function decodeDdgLink(href) {
  const raw = String(href ?? '').trim()
  if (!raw) return ''

  try {
    const url = new URL(raw.startsWith('//') ? `https:${raw}` : raw, 'https://duckduckgo.com')
    const target = url.searchParams.get('uddg')

    if (target) {
      try {
        return /^https?%3A/i.test(target) ? decodeURIComponent(target) : target
      } catch {
        return target
      }
    }

    if (url.hostname.endsWith('duckduckgo.com') && url.pathname.startsWith('/l/')) return ''
    return url.toString()
  } catch {
    return ''
  }
}

async function ddg(query, lang) {
  const response = await fetchTimeout('https://html.duckduckgo.com/html/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'text/html,application/xhtml+xml',
      'Accept-Language': lang === 'es' ? 'es-ES,es;q=0.9' : 'pt-BR,pt;q=0.9',
      'User-Agent': DDG_USER_AGENT,
    },
    body: new URLSearchParams({ q: query, kl: lang === 'es' ? 'br-es' : 'br-pt' }).toString(),
  })

  if (!response.ok) return []

  const parsed = []
  let current = null
  let field = null

  const flush = () => {
    if (!current) return
    if (current.title && current.url) parsed.push(current)
    current = null
    field = null
  }

  const rewriter = new HTMLRewriter()
    .on('a.result__a', {
      element(el) {
        flush()
        current = {
          title: '',
          url: decodeDdgLink(el.getAttribute('href') ?? ''),
          snippet: '',
          source: 'ddg',
        }
        field = 'title'
      },
      text(chunk) {
        if (current && field === 'title') current.title += chunk.text
      },
    })
    .on('a.result__snippet', {
      element(el) {
        if (!current) return
        field = 'snippet'
        el.onEndTag(() => {
          flush()
        })
      },
      text(chunk) {
        if (current && field === 'snippet') current.snippet += chunk.text
      },
    })

  await rewriter.transform(response).text()
  flush()

  return normalizeResults(parsed)
}

export async function webSearch(query, lang, env) {
  const text = clean(query, MAX_QUERY_LENGTH)
  if (!text) return []

  const safeLang = lang === 'es' ? 'es' : 'pt'

  return cached(
    `search:v1:${safeLang}:${text.toLowerCase()}`,
    TTL_SEARCH,
    async () => {
      const fromSearx = await searxng(text, safeLang, env)
      if (fromSearx.length) return fromSearx

      try {
        return await ddg(text, safeLang)
      } catch {
        return []
      }
    },
    (value) => Array.isArray(value) && value.length > 0,
  )
}
