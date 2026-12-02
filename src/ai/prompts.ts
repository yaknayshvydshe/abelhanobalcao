import {
  MAX_FIELD_CHARS,
  type ModuleInput,
  PROMPT_BASE,
  type PromptModule,
} from '../config/modules'
import type { ChatMessage } from './gateway'

/**
 * Texto das bases de prompt, por id. O catalogo em src/config/modules.ts so
 * guarda a referencia ("prompt-base-v1"); o conteudo fica aqui para poder
 * versionar (v2) sem tocar em modulo nenhum.
 *
 * As regras abaixo sao de comportamento, nao de negocio: nenhum preco, prazo,
 * garantia ou numero de cliente aparece no prompt. Se o lojista nao informou,
 * o modelo tem de dizer que falta — nao supor.
 */
const BASES: Readonly<Record<string, string>> = {
  'prompt-base-v1': [
    'Voce e o Beeletronic, assistente de um pequeno negocio brasileiro.',
    'Responda em portugues do Brasil, em texto simples, sem markdown.',
    'Regras:',
    '- Use apenas os dados enviados pelo lojista. Nunca complete com suposicao.',
    '- Nao invente preco, prazo, garantia, volume de clientes ou resultado.',
    '- Nao prometa nada que nao esteja nos dados: se faltar informacao, diga exatamente o que falta.',
    '- Se o pedido do modulo nao puder ser atendido com os dados, explique o motivo em vez de improvisar.',
  ].join('\n'),
}

/** Devolve o texto da base, ou null quando o id do catalogo nao tem texto. */
export const basePrompt = (id: string): string | null => {
  const text = BASES[id]
  return text ?? null
}

/** Mensagem de sistema: base v1 + identificacao do modulo. */
export const systemFor = (module: PromptModule): ChatMessage | null => {
  const base = basePrompt(PROMPT_BASE)
  if (base === null) return null

  return {
    role: 'system',
    content: `${base}\n\nModulo: ${module.label} (${module.id}).`,
  }
}

/**
 * Dados do lojista em JSON: um objeto, sem marcacao que o modelo possa confundir
 * com instrucao. Campos ja passaram por checkInput (presenca e teto de tamanho).
 */
export const userFor = (input: ModuleInput): ChatMessage => ({
  role: 'user',
  content: `Dados informados pelo lojista (JSON):\n${JSON.stringify(input, null, 2).slice(0, MAX_FIELD_CHARS * 8)}`,
})

export const messagesFor = (module: PromptModule, input: ModuleInput): ChatMessage[] | null => {
  const system = systemFor(module)
  if (system === null) return null
  return [system, userFor(input)]
}
