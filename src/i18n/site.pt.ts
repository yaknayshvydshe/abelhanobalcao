import type { SiteCopy } from './types'

export const sitePt: SiteCopy = {
  chat: {
    upcycling: {
      title: 'Upcycling de eletrônicos',
      conceptTitle: 'Conceito',
      concept:
        'Upcycling é reaproveitar equipamentos eletrônicos descartados ou parados, transformando-os em algo útil em vez de enviá-los ao lixo. Na tecnologia, esse processo reduz o descarte global de resíduos como celulares e laptops.',
      advantagesTitle: 'Vantagens',
      advantages: [
        'Contenção de gastos e desperdícios, evitando que equipamentos antigos ainda úteis sejam descartados.',
        'Economia de recursos naturais, já que reaproveitar componentes reduz a necessidade de matéria-prima nova.',
        'Redução de resíduos enviados a aterros.',
        'Geração de renda e oportunidades, com itens em bom estado vendidos a preço acessível.',
      ],
      examplesTitle: 'Exemplos de reaproveitamento no Abelha no Balcão',
      examples: [
        'Notebooks antigos e parados, com foco em software, configuração e adaptação.',
        'iPhones antigos, dando prioridade à marca Apple.',
        'Reparos básicos de hardware, incluindo solda simples, quando possível.',
      ],
    },
    placeholder: 'Escreva sua pergunta…',
    send: 'Enviar',
    voice: 'Falar',
    voiceTitle: 'Conversa por voz',
    voiceHint: 'Toque em falar e faça sua pergunta.',
    voiceConnecting: 'Conectando…',
    voiceListening: 'Ouvindo…',
    voiceSpeaking: 'Falando…',
    voiceError: 'A voz está em ativação. Use o chat por texto.',
    voiceStop: 'Encerrar',
    voiceTranscript: 'Conversa',
    you: 'Você',
    chatError: 'Não consegui responder agora. Tente novamente.',
    chatLoading: 'Respondendo…',
    searching: 'Pesquisando…',
    locating: 'Localizando…',
    sources: 'Fontes',
    openMap: 'Abrir no OpenStreetMap',
    voiceConsentTitle: 'Antes de falar',
    voiceConsentBody:
      'Você está interagindo com uma IA. O áudio do microfone é processado em tempo real pelo Gemini Live (Google) para gerar a resposta. A Abelha não armazena gravações.',
    voiceConsentNote:
      'Ao continuar, você consente com o processamento de áudio conforme a Política de Privacidade e a LGPD. Você pode encerrar a voz a qualquer momento.',
    voiceConsentLegal: 'Ler termos e privacidade',
    voiceConsentCancel: 'Cancelar',
    voiceConsentContinue: 'Continuar',
  },
}
