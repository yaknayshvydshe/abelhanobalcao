import Fastify from 'fastify'
import fastifyStatic from '@fastify/static'
import { fileURLToPath } from 'node:url'
import { generateRoutes } from './ai/generate'
import { aiRoutes } from './ai/middleware'

const app = Fastify({
  logger: { level: process.env.LOG_LEVEL ?? 'info' },
  // Atras do proxy do Fly/Vercel: sem isto, request.ip e sempre 127.0.0.1
  // e o limite por IP do /api/generate nao separa ninguem.
  trustProxy: true,
})

await app.register(fastifyStatic, {
  root: fileURLToPath(new URL('../dist', import.meta.url)),
  prefix: '/',
})

app.setNotFoundHandler(async (request, reply) => {
  if (request.url.startsWith('/api/')) {
    return reply.code(404).send({ error: 'not_found' })
  }

  const [, locale, page] = request.url.split('/')
  if ((locale === 'pt' || locale === 'es') && page) {
    return reply.sendFile(`${locale}/index.html`)
  }

  return reply.code(404).sendFile('404.html')
})

await app.register(aiRoutes)
await app.register(generateRoutes)

const port = Number(process.env.PORT ?? 8791)

await app.listen({ port, host: '0.0.0.0' })
