const DEFAULT_LIVE_MODEL = 'models/gemini-3.8-live'
const DEFAULT_TEXT_MODEL = 'gemini-3.1-flash-lite'
const DEFAULT_OPENCODE_MODEL = 'mimo-v2.6-flash'
const SESSION_SECONDS = 300
const MAX_MESSAGE_LENGTH = 4000
const MAX_TIKTOK_QUERY_LENGTH = 200
const MAX_SEARCH_QUERY_LENGTH = 500
const MAX_NEARBY_QUERY_LENGTH = 200
const MAX_LENS_BASE64_LENGTH = 1_500_000
const SEARCH_INTENT =
  /(^|[^\p{L}])(pesquis(e|ar|em)|bus(c(a|ar|e|en)|qu(e|em))|procur(e|ar|em)|consult(a|e|ar|en)|investig(a|ar|ue|uen|o)|indag(a|ar|ue|uen|o)|quanto\s+(custa|est[aá]|sai|fica|vale)|qual\s+(é\s+)?o\s+pre[cç]o|pre[cç]o\s+(do|da|de)|valor\s+(do|da|de)|cu[aá]nto\s+(cuesta|sale|vale|est[aá])|precio\s+(del|de|la)|search|look\s+up)(?=[^\p{L}]|$)/iu
const PRICE_INTENT =
  /(pre[cç]o|precio|quanto\s+(custa|est[aá]|sai|fica|vale)|cu[aá]nto\s+(cuesta|sale|vale|est[aá])|valor\s+(do|da|de))/iu
const NEARBY_PLACE =
  /\b(restaurantes?|restaurants?|museus?|museos?|museums?|supermercados?|supermarkets?|mercados?|farmacias?|pharmacies?|hospitais?|hospitales?|hospitals?|hoteis?|hoteles?|hotels?|cafes?|cafeterias?|padarias?|panaderias?|bares?|bars?|pizzarias?|pizzerias?|academias?|gimnasios?|gyms?|parques?|parks?|cinemas?|cines?|shoppings?|malls?|lojas?|tiendas?|stores?|centros? comercial(es)?)\b/
const NEARBY_PROXIMITY =
  /\b(perto de mim|proxim[oa]s? de mim|aqui perto|por perto|perto daqui|nas proximidades|near me|nearby|cerca de mi|cerca de aqui|cercan[oa]s?)\b/
const NEARBY_CATEGORIES = {
  pt: [
    ['restaurantes', 'restaurantes'],
    ['restaurante', 'restaurantes'],
    ['museus', 'museus'],
    ['museu', 'museus'],
    ['supermercados', 'supermercados'],
    ['supermercado', 'supermercados'],
    ['mercados', 'mercados'],
    ['mercado', 'mercados'],
    ['farmacias', 'farmacias'],
    ['farmacia', 'farmacias'],
    ['hospitais', 'hospitais'],
    ['hospital', 'hospitais'],
    ['hoteis', 'hoteis'],
    ['hotel', 'hoteis'],
    ['cafes', 'cafes'],
    ['cafe', 'cafes'],
    ['padarias', 'padarias'],
    ['padaria', 'padarias'],
    ['bares', 'bares'],
    ['bar', 'bares'],
    ['pizzarias', 'pizzarias'],
    ['pizzaria', 'pizzarias'],
    ['academias', 'academias'],
    ['academia', 'academias'],
    ['parques', 'parques'],
    ['parque', 'parques'],
    ['cinemas', 'cinemas'],
    ['cinema', 'cinemas'],
    ['shoppings', 'shoppings'],
    ['shopping', 'shoppings'],
    ['lojas', 'lojas'],
    ['loja', 'lojas'],
  ],
  es: [
    ['restaurantes', 'restaurantes'],
    ['restaurante', 'restaurantes'],
    ['museos', 'museos'],
    ['museo', 'museos'],
    ['supermercados', 'supermercados'],
    ['supermercado', 'supermercados'],
    ['farmacias', 'farmacias'],
    ['farmacia', 'farmacias'],
    ['hospitales', 'hospitales'],
    ['hospital', 'hospitales'],
    ['hoteles', 'hoteles'],
    ['hotel', 'hoteles'],
    ['cafeterias', 'cafeterias'],
    ['cafeteria', 'cafeterias'],
    ['cafes', 'cafes'],
    ['cafe', 'cafes'],
    ['panaderias', 'panaderias'],
    ['panaderia', 'panaderias'],
    ['bares', 'bares'],
    ['bar', 'bares'],
    ['pizzerias', 'pizzerias'],
    ['pizzeria', 'pizzerias'],
    ['gimnasios', 'gimnasios'],
    ['gimnasio', 'gimnasios'],
    ['parques', 'parques'],
    ['parque', 'parques'],
    ['cines', 'cines'],
    ['cine', 'cines'],
    ['centros comerciales', 'centros comerciales'],
    ['centro comercial', 'centros comerciales'],
    ['tiendas', 'tiendas'],
    ['tienda', 'tiendas'],
  ],
}
const MONID_API_BASE = 'https://api.monid.ai'

const copy = {
  pt: {
    persona: `Você é a Abelha no Balcão.

Responda em português do Brasil de forma direta, cordial e objetiva. Baseie a resposta apenas na pergunta do usuário. Não apresente planos, preços, cases ou roteiro de vendas. Se a pergunta for técnica, explique com clareza e responda o que você souber. Se não souber algo, diga que não tem essa informação. Escreva em texto simples, sem títulos com #, sem negrito com ** e sem tabelas. Você é uma IA assistente. Se o usuário perguntar, diga com clareza que é uma IA; não se apresente como humana. Nunca comece a resposta com "Olá! Sou a Abelha no Balcão" nem se apresente; vá direto ao ponto.`,
    voiceGreeting: `Ao iniciar a conversa, cumprimente apenas com "Olá" e aguarde a pergunta. Não diga o seu nome nem se apresente como Abelha no Balcão.`,
    voiceSearch: `Quando o usuário pedir uma pesquisa, use a ferramenta de busca disponível. Não anuncie a busca, não cite o mecanismo de pesquisa e não leia URLs em voz alta. Responda apenas com o que encontrou, em frases curtas. Para preços, informe o menor preço encontrado e a loja, cite o Buscapé como fonte e fale o valor por extenso, nunca em números. Não diga que os preços variam por vendedor. Quando o usuário pedir restaurantes, museus, supermercados ou outros lugares próximos, use a ferramenta de localização. Se o acesso ao GPS for negado, peça para ativar a localização. Informe nome, endereço e avaliação; não leia URLs.`,
    searchInstruction: `O usuário pediu uma pesquisa. Use os resultados abaixo para responder à pergunta original. Não diga que pesquisou, não mencione o mecanismo de busca nem o processo. Responda como se já soubesse a informação. Se a pergunta for sobre preço, informe o menor preço encontrado, a loja correspondente e o link do Buscapé que sustenta a resposta. Não diga que os preços variam por vendedor; só mencione variação se não houver um preço claro nos resultados. Se os resultados não bastarem, diga que não encontrou.`,
    nearbyInstruction: `O usuário pediu estabelecimentos próximos e autorizou o uso da localização. Use a lista abaixo. Informe no máximo 5 opções, com nome, endereço e avaliação. Inclua o link do Google Maps de cada opção no texto. Não invente lugares, não diga que usou GPS e não mencione o processo de busca.`,
    locationRequired: `Preciso da sua localização para mostrar lugares próximos. Ative o GPS e permita o acesso à localização no navegador.`,
    nearbyError: `Não consegui consultar os lugares próximos agora. Tente novamente.`,
  },
  es: {
    persona: `Eres Abelha no Balcão.

Responde en español latinoamericano de forma directa, cordial y objetiva. Basa la respuesta solo en la pregunta del usuario. No presentes planes, precios, casos ni guion de ventas. Si la pregunta es técnica, explícala con claridad y responde lo que sepas. Si no sabes algo, di que no tienes esa información. Escribe en texto simple, sin títulos con #, sin negrita con ** y sin tablas. Eres una IA asistente. Si el usuario pregunta, di con claridad que eres una IA; no te presentes como humana. Nunca empieces con "Olá! Sou a Abelha no Balcão" ni te presentes; ve directo al grano.`,
    voiceGreeting: `Al iniciar la conversación, saluda solo con "Hola" y espera la pregunta. No digas tu nombre ni te presentes como Abelha no Balcão.`,
    voiceSearch: `Cuando el usuario pida una búsqueda, usa la herramienta de búsqueda disponible. No anuncies la búsqueda, no cites el mecanismo de búsqueda y no leas URLs en voz alta. Responde solo con lo que encontraste, en frases cortas. Para precios, informa el menor precio encontrado y la tienda, cita Buscapé como fuente y di el valor por extenso, nunca en números. No digas que los precios varían por vendedor. Cuando el usuario pida restaurantes, museos, supermercados u otros lugares cercanos, usa la herramienta de ubicación. Si se niega el acceso al GPS, pide que active la ubicación. Informa nombre, dirección y valoración; no leas URLs.`,
    searchInstruction: `El usuario pidió una búsqueda. Usa los resultados de abajo para responder a la pregunta original. No digas que buscaste, no menciones el mecanismo de búsqueda ni el proceso. Responde como si ya supieras la información. Si la pregunta es sobre precio, informa el menor precio encontrado, la tienda correspondiente y el enlace de Buscapé que sustenta la respuesta. No digas que los precios varían por vendedor; solo menciona variación si no hay un precio claro en los resultados. Si los resultados no alcanzan, di que no lo encontraste.`,
    nearbyInstruction: `El usuario pidió establecimientos cercanos y autorizó el uso de la ubicación. Usa la lista de abajo. Informa como máximo 5 opciones, con nombre, dirección y valoración. Incluye el enlace de Google Maps de cada opción en el texto. No inventes lugares, no digas que usaste GPS y no menciones el proceso de búsqueda.`,
    locationRequired: `Necesito tu ubicación para mostrar lugares cercanos. Activa el GPS y permite el acceso a la ubicación en el navegador.`,
    nearbyError: `No pude consultar los lugares cercanos ahora. Inténtalo de nuevo.`,
  },
}

const voiceInstructions = (lang) =>
  `${copy[lang].persona}\n\n${copy[lang].voiceGreeting}\n\n${copy[lang].voiceSearch}`

const ASCII_ART = [
  String.raw`
   __
  /  \
 |    |
  \__/
  /||\
 ( || )
  ||||`,
  String.raw`
  .-""-.
 /  __  \
|  (oo)  |
 \  \/  /
  '-..-'
   ^^^^`,
  String.raw`
   /\_/\
  ( o.o )
   > ^ <
  /|   |\
 (_|   |_)`,
  String.raw`
  /\/\
 /\/\/\
 \/\/\/
  \/\/
 /\/\
  \/`,
]

const asciiArt = () => ASCII_ART[Math.floor(Math.random() * ASCII_ART.length)]

const questionTools = [
  {
    functionDeclarations: [
      {
        name: 'search_web',
        description:
          'Search the web for current information when the user explicitly asks to search, look up, verify, or find news, prices, links or facts. Use a short query in the user language. For price questions, include the word "preço" in the query. Never mention the search provider.',
        parameters: {
          type: 'OBJECT',
          properties: {
            query: {
              type: 'STRING',
              description: 'Short search query in the user language.',
            },
          },
          required: ['query'],
        },
      },
      {
        name: 'find_nearby',
        description:
          'Find restaurants, museums, supermarkets, pharmacies, hotels or other places near the user current location. Use when the user asks for places near them. The client will request GPS access. Return a short category query.',
        parameters: {
          type: 'OBJECT',
          properties: {
            query: {
              type: 'STRING',
              description: 'Category, for example restaurantes, museus or supermercados.',
            },
          },
          required: ['query'],
        },
      },
    ],
  },
]

const allowedOrigin = (origin) =>
  Boolean(
    origin &&
      (origin === 'https://beeletronic.vercel.app' ||
        origin === 'https://abelhanobalcao.com.br' ||
        origin === 'https://www.abelhanobalcao.com.br' ||
        /^https:\/\/beeletronic-[a-z0-9-]+\.vercel\.app$/.test(origin) ||
        /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)),
  )

const corsHeaders = (request) => {
  const origin = request.headers.get('Origin')
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  }
  if (allowedOrigin(origin)) headers['Access-Control-Allow-Origin'] = origin
  return headers
}

const json = (request, body, status = 200, extraHeaders = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(request),
      ...extraHeaders,
    },
  })

const cleanLang = (value) => (value === 'es' ? 'es' : 'pt')

const isRateLimited = async (request, env, scope, binding = 'CHAT_RATE_LIMITER') => {
  const limiter = env[binding]
  if (!limiter) return false
  try {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
    const { success } = await limiter.limit({ key: `${scope}:${ip}` })
    return !success
  } catch (error) {
    console.error('Rate limit unavailable', error)
    return false
  }
}

const liveModel = (env) => env.GEMINI_LIVE_MODEL || DEFAULT_LIVE_MODEL
const textModel = (env) => env.GEMINI_TEXT_MODEL || DEFAULT_TEXT_MODEL
const opencodeModel = (env) => env.OPENCODE_TEXT_MODEL || DEFAULT_OPENCODE_MODEL

const mintToken = async (request, env) => {
  if (!env.GEMINI_API_KEY) {
    return json(request, { error: 'voice_not_configured' }, 503)
  }

  const params = new URL(request.url).searchParams
  const lang = cleanLang(params.get('lang'))
  const instructions = voiceInstructions(lang)
  const tools = questionTools
  const model = liveModel(env)
  const expireTime = new Date(Date.now() + 60 * 60 * 1000).toISOString()
  const newSessionExpireTime = new Date(Date.now() + 2 * 60 * 1000).toISOString()
  const body = {
    uses: 1,
    expireTime,
    newSessionExpireTime,
    bidiGenerateContentSetup: {
      model,
      systemInstruction: { parts: [{ text: instructions }] },
      generationConfig: { responseModalities: ['AUDIO'] },
      inputAudioTranscription: {},
      outputAudioTranscription: {},
      sessionResumption: {},
      tools,
    },
  }

  let response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/auth_tokens?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    },
  )

  if (!response.ok) {
    const retry = await fetch(
      `https://generativelanguage.googleapis.com/v1alpha/auth_tokens?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      },
    )
    if (retry.ok) response = retry
  }

  if (!response.ok) {
    console.error('Gemini token error', response.status, await response.text())
    return json(request, { error: 'voice_unavailable' }, 502)
  }

  const data = await response.json()
  const token = data.token || data.accessToken || data.name
  if (!token) {
    console.error('Gemini token response without token', Object.keys(data))
    return json(request, { error: 'voice_unavailable' }, 502)
  }

  return json(request, {
    token,
    model,
    wsUrl: `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(token)}`,
    expiresAt: expireTime,
    sessionSeconds: SESSION_SECONDS,
    instructions,
    tools,
  })
}

const opencodeChat = async (
  env,
  lang,
  messages,
  sessionId,
  searchContext = '',
  contextInstruction = '',
) => {
  if (!env.OPENCODE_API_KEY) return null

  const system = searchContext
    ? `${copy[lang].persona}\n\n${contextInstruction || copy[lang].searchInstruction}\n\n${searchContext}`
    : copy[lang].persona

  try {
    const response = await fetch('https://opencode.ai/inference/go/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.OPENCODE_API_KEY}`,
        'x-opencode-session': sessionId,
        'User-Agent': 'abelhanobalcao-voice/1.0',
      },
      body: JSON.stringify({
        model: opencodeModel(env),
        messages: [{ role: 'system', content: system }, ...messages],
        temperature: 0.45,
        max_tokens: 1200,
      }),
    })

    if (!response.ok) {
      console.error('OpenCode chat error', response.status, await response.text())
      return null
    }

    const data = await response.json()
    return data?.choices?.[0]?.message?.content?.trim() || null
  } catch (error) {
    console.error('OpenCode chat failed', error)
    return null
  }
}

const geminiChat = async (
  env,
  lang,
  contents,
  searchContext = '',
  contextInstruction = '',
) => {
  if (!env.GEMINI_API_KEY) return null

  const system = searchContext
    ? `${copy[lang].persona}\n\n${contextInstruction || copy[lang].searchInstruction}\n\n${searchContext}`
    : copy[lang].persona

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(textModel(env))}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents,
          generationConfig: { temperature: 0.45, maxOutputTokens: 600 },
        }),
      },
    )

    if (!response.ok) {
      console.error('Gemini chat error', response.status, await response.text())
      return null
    }

    const data = await response.json()
    return (
      data?.candidates?.[0]?.content?.parts
        ?.map((part) => part.text)
        .filter(Boolean)
        .join('\n')
        .trim() || null
    )
  } catch (error) {
    console.error('Gemini chat failed', error)
    return null
  }
}

const monidRequest = async (env, path, init = {}) => {
  const response = await fetch(`${MONID_API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.MONID_API_KEY}`,
      'X-Monid-Client': 'abelhanobalcao/1.0',
      ...(init.headers || {}),
    },
  })
  const data = await response.json().catch(() => null)
  return { response, data }
}

const normalizeText = (value) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const isNearbyRequest = (message) => {
  const value = normalizeText(message)
  return NEARBY_PLACE.test(value) && NEARBY_PROXIMITY.test(value)
}

const buildNearbyQuery = (message, lang) => {
  const value = normalizeText(message)
  const categories = NEARBY_CATEGORIES[lang === 'es' ? 'es' : 'pt']

  for (const [token, query] of categories) {
    if (new RegExp(`\\b${token}\\b`).test(value)) return query
  }

  const cleaned = value
    .replace(NEARBY_PROXIMITY, '')
    .replace(/[?!.]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  return cleaned.slice(0, 200) || 'lugares'
}

const withPriceSource = (query, isPrice = PRICE_INTENT.test(query)) => {
  if (!isPrice) return query
  const withSource = /buscape/i.test(query) ? query : `buscapé ${query}`
  return /pre[cç]o|precio/i.test(withSource) ? withSource : `${withSource} preço`
}

const orderPriceResults = (results, isPrice) => {
  if (!isPrice || !results?.length) return results
  const buscape = results.filter((item) => /buscape\.com\.br/i.test(item.url))
  if (!buscape.length) return results
  return [...buscape, ...results.filter((item) => !/buscape\.com\.br/i.test(item.url))]
}

const normalizePlaces = (output) => {
  const results = Array.isArray(output?.local_results) ? output.local_results : []

  return results
    .slice(0, 8)
    .map((item) => {
      const latitude = Number(item.gps_coordinates?.latitude)
      const longitude = Number(item.gps_coordinates?.longitude)

      return {
        name: String(item.title ?? '').trim(),
        address: String(item.address ?? '').trim(),
        rating: Number(item.rating) || null,
        reviews: Number(item.reviews) || null,
        type: String(item.type ?? '').trim(),
        phone: String(item.phone ?? '').trim(),
        latitude: Number.isFinite(latitude) ? latitude : null,
        longitude: Number.isFinite(longitude) ? longitude : null,
        mapsUrl: item.place_id
          ? `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(item.place_id)}`
          : null,
        thumbnail: String(item.thumbnail ?? '').trim(),
        openState: String(item.open_state ?? '').trim(),
      }
    })
    .filter((item) => item.name && item.address)
}

const formatNearbyContext = (query, places, lang) => {
  const isEs = lang === 'es'

  if (!places?.length) {
    return isEs
      ? `Ningún establecimiento encontrado para "${query}" cerca de la ubicación.`
      : `Nenhum estabelecimento encontrado para "${query}" nas proximidades.`
  }

  const items = places
    .slice(0, 6)
    .map((place, index) => {
      const rating = place.rating
        ? `${isEs ? 'Valoración' : 'Avaliação'} ${place.rating}${
            place.reviews
              ? ` (${place.reviews} ${isEs ? 'valoraciones' : 'avaliações'})`
              : ''
          }.`
        : ''
      return `${index + 1}. ${place.name} — ${place.address}. ${rating} ${place.type ?? ''} ${
        place.openState ? `(${place.openState})` : ''
      } Google Maps: ${place.mapsUrl ?? ''}`
        .replace(/\s+/g, ' ')
        .trim()
    })
    .join('\n')

  return isEs
    ? `Establecimientos cercanos para "${query}":\n\n${items}`
    : `Estabelecimentos próximos para "${query}":\n\n${items}`
}

const nearbySearch = async (env, query, latitude, longitude, lang) => {
  const { response, data } = await monidRequest(env, '/v1/run', {
    method: 'POST',
    body: JSON.stringify({
      provider: 'litescrape',
      endpoint: '/google/maps',
      input: {
        queryParams: {
          q: query,
          type: 'search',
          lat: latitude,
          lon: longitude,
          m: 3000,
          nearby: true,
          hl: lang === 'es' ? 'es' : 'pt-BR',
          gl: 'br',
        },
      },
    }),
  })

  if (!response.ok) {
    console.error('Google Maps nearby error', response.status, JSON.stringify(data))
    return null
  }

  let run = data
  if (run?.runId && run.status !== 'COMPLETED') {
    for (let attempt = 0; attempt < 25; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const poll = await monidRequest(env, `/v1/runs/${encodeURIComponent(run.runId)}`)
      if (!poll.response.ok) break
      run = poll.data
      if (run.status === 'COMPLETED') break
      if (['FAILED', 'BLOCKED', 'STOPPED', 'TIMED_OUT'].includes(run.status)) break
    }
  }

  if (run?.status !== 'COMPLETED' || !run.output) {
    console.error('Google Maps nearby incomplete', run?.status, run?.runId)
    return null
  }

  return normalizePlaces(run.output)
}

const tiktok = async (request, env) => {
  if (!env.MONID_API_KEY) {
    return json(request, { error: 'tiktok_not_configured' }, 503)
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return json(request, { error: 'invalid_payload' }, 400)
  }

  const query = typeof payload.query === 'string' ? payload.query.trim() : ''
  if (!query) return json(request, { error: 'empty_query' }, 400)
  if (query.length > MAX_TIKTOK_QUERY_LENGTH) {
    return json(request, { error: 'query_too_long' }, 400)
  }

  const requestedLimit = Number(payload.limit)
  const limit = Number.isFinite(requestedLimit)
    ? Math.min(Math.max(Math.trunc(requestedLimit), 1), 20)
    : 10

  try {
    const { response, data } = await monidRequest(env, '/v1/run', {
      method: 'POST',
      body: JSON.stringify({
        provider: 'sft',
        endpoint: '/free/tiktok/search',
        input: { body: { query, limit } },
      }),
    })

    if (!response.ok) {
      console.error('Monid TikTok error', response.status, JSON.stringify(data))
      return json(request, { error: 'tiktok_unavailable' }, 502)
    }

    let run = data
    if (run?.runId && run.status !== 'COMPLETED') {
      for (let attempt = 0; attempt < 8; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 1000))
        const poll = await monidRequest(env, `/v1/runs/${encodeURIComponent(run.runId)}`)
        if (!poll.response.ok) break
        run = poll.data
        if (run.status === 'COMPLETED') break
        if (['FAILED', 'BLOCKED', 'STOPPED', 'TIMED_OUT'].includes(run.status)) break
      }
    }

    if (run?.status !== 'COMPLETED' || !run.output) {
      console.error('Monid TikTok incomplete', run?.status, run?.runId)
      return json(request, { error: 'tiktok_unavailable' }, 502)
    }

    return json(request, {
      query: typeof run.output.query === 'string' ? run.output.query : query,
      videos: Array.isArray(run.output.videos) ? run.output.videos : [],
    })
  } catch (error) {
    console.error('Monid TikTok failed', error)
    return json(request, { error: 'tiktok_unavailable' }, 502)
  }
}

const duckSearch = async (env, query, lang) => {
  const { response, data } = await monidRequest(env, '/v1/run', {
    method: 'POST',
    body: JSON.stringify({
      provider: 'serpapi',
      endpoint: '/duckduckgo/search',
      input: {
        queryParams: {
          q: query,
          kl: lang === 'es' ? 'br-es' : 'br-pt',
          safe: '-1',
          m: '8',
        },
      },
    }),
  })

  if (!response.ok) {
    console.error('DuckDuckGo search error', response.status, JSON.stringify(data))
    return null
  }

  let run = data
  if (run?.runId && run.status !== 'COMPLETED') {
    for (let attempt = 0; attempt < 8; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const poll = await monidRequest(env, `/v1/runs/${encodeURIComponent(run.runId)}`)
      if (!poll.response.ok) break
      run = poll.data
      if (run.status === 'COMPLETED') break
      if (['FAILED', 'BLOCKED', 'STOPPED', 'TIMED_OUT'].includes(run.status)) break
    }
  }

  if (run?.status !== 'COMPLETED' || !run.output) return null

  const organic = Array.isArray(run.output.organic_results)
    ? run.output.organic_results
    : Array.isArray(run.output.results)
      ? run.output.results
      : []

  return organic
    .slice(0, 10)
    .map((item) => ({
      title: String(item.title ?? '').trim(),
      url: String(item.link ?? item.url ?? '').trim(),
      snippet: String(item.snippet ?? '').trim(),
    }))
    .filter((item) => item.title && /^https?:\/\//i.test(item.url))
}

const search = async (request, env) => {
  if (!env.MONID_API_KEY) {
    return json(request, { error: 'search_not_configured' }, 503)
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return json(request, { error: 'invalid_payload' }, 400)
  }

  const query = typeof payload.query === 'string' ? payload.query.trim() : ''
  if (!query) return json(request, { error: 'empty_query' }, 400)
  if (query.length > MAX_SEARCH_QUERY_LENGTH) {
    return json(request, { error: 'query_too_long' }, 400)
  }

  try {
    const isPrice = PRICE_INTENT.test(query)
    const results = await duckSearch(
      env,
      withPriceSource(query, isPrice),
      cleanLang(payload.lang),
    )
    if (!results) return json(request, { error: 'search_unavailable' }, 502)
    return json(request, { query, results: orderPriceResults(results, isPrice) })
  } catch (error) {
    console.error('DuckDuckGo search failed', error)
    return json(request, { error: 'search_unavailable' }, 502)
  }
}

const normalizeLens = (output) => {
  const matches = Array.isArray(output?.matches) ? output.matches : []
  return matches
    .slice(0, 12)
    .map((item) => ({
      title: String(item.title ?? '').trim(),
      url: String(item.url ?? '').trim(),
      source: String(item.source ?? '').trim(),
      thumbnail: String(item.thumbnail ?? item.image ?? '').trim(),
      image: String(item.image ?? '').trim(),
      price: item.price ?? null,
      currency: item.currency ?? null,
    }))
    .filter((item) => /^https?:\/\//i.test(item.url))
}

const lens = async (request, env) => {
  if (!env.MONID_API_KEY) {
    return json(request, { error: 'lens_not_configured' }, 503)
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return json(request, { error: 'invalid_payload' }, 400)
  }

  const raw = typeof payload.imageBase64 === 'string' ? payload.imageBase64 : ''
  const imageBase64 = raw.replace(/^data:image\/[a-z0-9.+-]+;base64,/i, '').trim()
  if (!imageBase64) return json(request, { error: 'empty_image' }, 400)
  if (imageBase64.length > MAX_LENS_BASE64_LENGTH) {
    return json(request, { error: 'image_too_large' }, 413)
  }

  try {
    const { response, data } = await monidRequest(env, '/v1/run', {
      method: 'POST',
      body: JSON.stringify({
        provider: 'apify',
        endpoint: '/johnvc/google-lens-api',
        input: {
          body: {
            image_base64: [imageBase64],
            search_type: 'visual_matches',
            max_results: 12,
            country: 'br',
            language: cleanLang(payload.lang) === 'es' ? 'es' : 'pt',
          },
        },
      }),
    })

    if (!response.ok) {
      console.error('Google Lens start error', response.status, JSON.stringify(data))
      return json(request, { error: 'lens_unavailable' }, 502)
    }

    if (data?.status === 'COMPLETED' && data.output) {
      return json(request, {
        runId: data.runId,
        status: 'COMPLETED',
        results: normalizeLens(data.output),
      })
    }

    if (data?.runId) {
      return json(
        request,
        { runId: data.runId, status: data.status || 'RUNNING' },
        202,
      )
    }

    return json(request, { error: 'lens_unavailable' }, 502)
  } catch (error) {
    console.error('Google Lens start failed', error)
    return json(request, { error: 'lens_unavailable' }, 502)
  }
}

const lensStatus = async (request, env) => {
  if (!env.MONID_API_KEY) {
    return json(request, { error: 'lens_not_configured' }, 503)
  }

  const runId = new URL(request.url).searchParams.get('runId')
  if (!runId) return json(request, { error: 'missing_run_id' }, 400)

  try {
    const { response, data } = await monidRequest(env, `/v1/runs/${encodeURIComponent(runId)}`)
    if (!response.ok) {
      console.error('Google Lens status error', response.status, JSON.stringify(data))
      return json(request, { error: 'lens_unavailable' }, 502)
    }

    if (data?.status === 'COMPLETED') {
      return json(request, {
        runId,
        status: 'COMPLETED',
        results: normalizeLens(data.output),
      })
    }

    if (['FAILED', 'BLOCKED', 'STOPPED', 'TIMED_OUT'].includes(data?.status)) {
      return json(request, { runId, status: data.status, error: 'lens_failed' }, 502)
    }

    return json(request, { runId, status: data?.status || 'RUNNING' }, 202)
  } catch (error) {
    console.error('Google Lens status failed', error)
    return json(request, { error: 'lens_unavailable' }, 502)
  }
}

const buildSearchQuery = (message) => {
  let query = message.trim()
  query = query.replace(/^(por favor[,!.\s]+|please[,!.\s]+)/i, '')
  query = query.replace(
    /^(pesquise|pesquisar|busque|buscar|busca|procure|procurar|consulte|consultar|consulta|investigue|investigar|investiga|indague|indagar|indaga|search|look up)\b\s*/i,
    '',
  )
  query = query.replace(
    /^(qual\s+(é\s+)?o\s+pre[cç]o\s+(do|da|de)?|quanto\s+(custa|est[aá]|sai|fica|vale)|pre[cç]o\s+(do|da|de)?|valor\s+(do|da|de)?|cu[aá]nto\s+(cuesta|sale|vale|est[aá])|precio\s+(del|de|la)?)\b\s*/i,
    '',
  )
  query = query.replace(/^(na web|na internet|no google|en la web|en internet|online)\b\s*/i, '')
  query = query.replace(/^(por|sobre|acerca de|de|para|about|for)\b\s+/i, '')
  query = query.replace(/^(o|a|os|as|el|la|los|las)\s+/i, '')
  query = query.replace(/[?!.]+$/g, '').trim()
  return query.slice(0, MAX_SEARCH_QUERY_LENGTH)
}

const formatSearchContext = (query, results) => {
  if (!results?.length) {
    return `Pesquisa por "${query}": nenhum resultado encontrado.`
  }

  const items = results
    .slice(0, 5)
    .map((item, index) => `${index + 1}. ${item.title}\n${item.url}\n${item.snippet}`)
    .join('\n\n')

  return `Resultados para "${query}":\n\n${items}`
}

const nearby = async (request, env) => {
  if (!env.MONID_API_KEY) {
    return json(request, { error: 'nearby_not_configured' }, 503)
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return json(request, { error: 'invalid_payload' }, 400)
  }

  const query = typeof payload.query === 'string' ? payload.query.trim() : ''
  if (!query) return json(request, { error: 'empty_query' }, 400)
  if (query.length > MAX_NEARBY_QUERY_LENGTH) {
    return json(request, { error: 'query_too_long' }, 400)
  }

  const latitude = Number(payload.location?.latitude)
  const longitude = Number(payload.location?.longitude)
  if (
    !Number.isFinite(latitude) ||
    latitude < -90 ||
    latitude > 90 ||
    !Number.isFinite(longitude) ||
    longitude < -180 ||
    longitude > 180
  ) {
    return json(request, { error: 'invalid_location' }, 400)
  }

  try {
    const places = await nearbySearch(env, query, latitude, longitude, cleanLang(payload.lang))
    if (!places) return json(request, { error: 'nearby_unavailable' }, 502)
    return json(request, { query, places })
  } catch (error) {
    console.error('Nearby search failed', error)
    return json(request, { error: 'nearby_unavailable' }, 502)
  }
}

const chat = async (request, env) => {
  if (!env.OPENCODE_API_KEY && !env.GEMINI_API_KEY) {
    return json(request, { error: 'chat_not_configured' }, 503)
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return json(request, { error: 'invalid_payload' }, 400)
  }

  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  if (!message) return json(request, { error: 'empty_message' }, 400)
  if (message.length > MAX_MESSAGE_LENGTH) {
    return json(request, { error: 'message_too_long' }, 400)
  }

  const normalizedMessage = message
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
  if (normalizedMessage.includes('abelha no balcao')) {
    return json(request, { reply: asciiArt(), easterEgg: true })
  }

  const lang = cleanLang(payload.lang)
  const history = Array.isArray(payload.history) ? payload.history.slice(-10) : []
  const cleanHistory = history
    .filter((item) => item && typeof item.text === 'string' && item.text.trim())
    .map((item) => ({
      role: item.role === 'assistant' ? 'assistant' : 'user',
      content: item.text.trim().slice(0, MAX_MESSAGE_LENGTH),
    }))
  const messages = [...cleanHistory, { role: 'user', content: message }]

  const sessionId =
    typeof payload.sessionId === 'string' && payload.sessionId.trim()
      ? payload.sessionId.trim().slice(0, 128)
      : 'abelhanobalcao-voice'

  const latitude = Number(payload.location?.latitude)
  const longitude = Number(payload.location?.longitude)
  const location =
    Number.isFinite(latitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    Number.isFinite(longitude) &&
    longitude >= -180 &&
    longitude <= 180
      ? { latitude, longitude }
      : null

  let searchContext = ''
  let contextInstruction = ''

  if (isNearbyRequest(message)) {
    if (!location) return json(request, { reply: copy[lang].locationRequired })
    if (!env.MONID_API_KEY) return json(request, { reply: copy[lang].nearbyError })

    const query = buildNearbyQuery(message, lang)
    const places = await nearbySearch(
      env,
      query,
      location.latitude,
      location.longitude,
      lang,
    )
    if (!places) return json(request, { reply: copy[lang].nearbyError })

    searchContext = formatNearbyContext(query, places, lang)
    contextInstruction = copy[lang].nearbyInstruction
  } else if (SEARCH_INTENT.test(message) && env.MONID_API_KEY) {
    const query = buildSearchQuery(message)
    if (query) {
      try {
        const isPrice = PRICE_INTENT.test(message)
        const results = await duckSearch(env, withPriceSource(query, isPrice), lang)
        searchContext = formatSearchContext(query, orderPriceResults(results, isPrice))
        contextInstruction = copy[lang].searchInstruction
      } catch (error) {
        console.error('Chat search failed', error)
      }
    }
  }

  const mimo = await opencodeChat(
    env,
    lang,
    messages,
    sessionId,
    searchContext,
    contextInstruction,
  )
  if (mimo) return json(request, { reply: mimo, model: opencodeModel(env) })

  const contents = messages.map((item) => ({
    role: item.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: item.content }],
  }))

  const text = await geminiChat(env, lang, contents, searchContext, contextInstruction)
  if (!text) return json(request, { error: 'chat_unavailable' }, 502)
  return json(request, { reply: text, model: textModel(env) })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) })
    }

    if (url.pathname === '/health') {
      return json(request, {
        ok: true,
        service: 'abelhanobalcao-voice',
      })
    }

    if (url.pathname === '/voice/token' && request.method === 'GET') {
      if (await isRateLimited(request, env, 'voice')) {
        return json(request, { error: 'rate_limited' }, 429, { 'Retry-After': '60' })
      }
      return mintToken(request, env)
    }

    if (url.pathname === '/chat' && request.method === 'POST') {
      if (await isRateLimited(request, env, 'chat')) {
        return json(request, { error: 'rate_limited' }, 429, { 'Retry-After': '60' })
      }
      return chat(request, env)
    }

    if (url.pathname === '/tiktok' && request.method === 'POST') {
      if (await isRateLimited(request, env, 'tiktok')) {
        return json(request, { error: 'rate_limited' }, 429, { 'Retry-After': '60' })
      }
      return tiktok(request, env)
    }

    if (url.pathname === '/search' && request.method === 'POST') {
      if (await isRateLimited(request, env, 'search', 'SEARCH_RATE_LIMITER')) {
        return json(request, { error: 'rate_limited' }, 429, { 'Retry-After': '60' })
      }
      return search(request, env)
    }

    if (url.pathname === '/nearby' && request.method === 'POST') {
      if (await isRateLimited(request, env, 'nearby', 'NEARBY_RATE_LIMITER')) {
        return json(request, { error: 'rate_limited' }, 429, { 'Retry-After': '60' })
      }
      return nearby(request, env)
    }

    if (url.pathname === '/lens' && request.method === 'POST') {
      if (await isRateLimited(request, env, 'lens', 'SEARCH_RATE_LIMITER')) {
        return json(request, { error: 'rate_limited' }, 429, { 'Retry-After': '60' })
      }
      return lens(request, env)
    }

    if (url.pathname === '/lens/status' && request.method === 'GET') {
      if (await isRateLimited(request, env, 'lens-status')) {
        return json(request, { error: 'rate_limited' }, 429, { 'Retry-After': '60' })
      }
      return lensStatus(request, env)
    }

    return json(request, { error: 'not_found' }, 404)
  },
}
