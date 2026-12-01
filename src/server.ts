import Fastify from 'fastify'
import fastifyStatic from '@fastify/static'
import { fileURLToPath } from 'node:url'
import { aiRoutes } from './ai/middleware'

const app = Fastify({ logger: { level: process.env.LOG_LEVEL ?? 'info' } })

await app.register(fastifyStatic, {
  root: fileURLToPath(new URL('../dist', import.meta.url)),
  prefix: '/',
  wildcard: false,
})

app.setNotFoundHandler(async (request, reply) => {
  if (request.url.startsWith('/api/')) {
    return reply.code(404).send({ error: 'not_found' })
  }

  const [, locale, page] = request.url.split('/')
  if ((locale === 'pt' || locale === 'en') && page) {
    return reply.sendFile(`${locale}/index.html`)
  }

  return reply.code(404).sendFile('404.html')
})

await app.register(aiRoutes)

const port = Number(process.env.PORT ?? 8791)

await app.listen({ port, host: '0.0.0.0' })
