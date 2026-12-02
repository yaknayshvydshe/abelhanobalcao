import type { FastifyInstance } from 'fastify'
import { modificadores, preco, skusDoModulo } from '../lib/pricing'
import { montarMensagens, TEMPERATURA } from '../lib/prompts'
import { limitar } from '../lib/rate-limit'
import { GenerateRequest, schemaDoModulo } from '../lib/schemas'
import { chat, type ChatMessage } from './gateway'

const POR_MINUTO = 12
const JANELA_MS = 60_000

const extrairJson = (bruto: string): unknown => {
  const limpo = bruto.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim()
  return JSON.parse(limpo)
}

export async function generateRoutes(app: FastifyInstance): Promise<void> {
  app.post('/api/generate', async (request, reply) => {
    reply.header('cache-control', 'no-store')

    const limite = await limitar(request.ip, POR_MINUTO, JANELA_MS)
    if (!limite.ok) {
      return reply
        .code(429)
        .header('retry-after', String(limite.retryAfter))
        .send({ erro: 'Muitas gerações em pouco tempo. Tente em 1 minuto.' })
    }

    const parsed = GenerateRequest.safeParse(request.body)
    if (!parsed.success) {
      return reply
        .code(422)
        .send({ erro: 'Entrada inválida.', detalhe: parsed.error.flatten() })
    }

    const dados = parsed.data
    const schema = schemaDoModulo(dados.modulo)
    const mensagens: ChatMessage[] = montarMensagens(dados)

    let saida: unknown = null
    let ultimoErro: unknown = null

    for (let tentativa = 0; tentativa < 2; tentativa++) {
      const result = await chat(mensagens, {
        temperature: TEMPERATURA[dados.modulo],
        maxTokens: 2500,
      })

      if (!result.ok) {
        ultimoErro = result.code
        if (result.status === 429) {
          if (result.retryAfter) reply.header('retry-after', String(result.retryAfter))
          return reply.code(429).send({ erro: 'O modelo está no limite. Tente em instantes.' })
        }
        if (tentativa === 0) continue
        break
      }

      try {
        const validado = schema.safeParse(extrairJson(result.text))

        if (validado.success) {
          if (
            validado.data.status === 'proposta' &&
            !skusDoModulo(dados.modulo).includes(validado.data.sku)
          ) {
            ultimoErro = `sku "${validado.data.sku}" não pertence ao módulo`
          } else {
            saida = validado.data
            break
          }
        } else {
          ultimoErro = validado.error.flatten()
        }
      } catch (error) {
        ultimoErro = error instanceof Error ? error.message : 'json invalido'
      }

      if (tentativa === 0) {
        mensagens.push({ role: 'assistant', content: result.text })
        mensagens.push({
          role: 'user',
          content: `Sua saída falhou na validação. Corrija e devolva apenas o JSON completo.\n${JSON.stringify(
            ultimoErro,
          ).slice(0, 1200)}`,
        })
      }
    }

    if (!saida) {
      console.error('[generate] falhou', { modulo: dados.modulo, ultimoErro })
      return reply.code(502).send({
        erro: 'Não consegui montar a resposta agora. Tente de novo ou fale no WhatsApp.',
      })
    }

    const proposta = saida as { status: 'intake' | 'proposta'; confianca: 'alta' | 'media' | 'baixa' }
    const mods = modificadores(dados)

    const resposta = {
      ...(saida as Record<string, unknown>),
      ...(proposta.status === 'proposta'
        ? { preco: preco((saida as { sku: string }).sku, mods), modificadores: mods }
        : {}),
      requer_humano: proposta.confianca === 'baixa',
      gerado_em: new Date().toISOString(),
    }

    void registrar({ ip: request.ip, entrada: dados, saida: resposta }).catch(() => {})

    return reply.send(resposta)
  })
}

/** trocar por insert real (Neon/Postgres) quando houver banco */
async function registrar(payload: unknown): Promise<void> {
  console.info('[generate]', JSON.stringify(payload).slice(0, 4000))
}
