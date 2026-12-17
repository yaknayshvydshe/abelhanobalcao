import { client } from '@/data/client'
import type { SiteCopy } from './types'

export const sitePt: SiteCopy = {
  home: {
    header: {
      whatsappLabel: client.whatsapp.ariaPt,
      logoLabel: 'Início',
    },
    hero: {
      title: 'Notebook, celular, computador, placa.',
      subtitle:
        'Peça reaproveitada quando serve, peça nova quando precisa. Você recebe o orçamento antes de eu abrir.',
      primaryCta: 'Manda foto do que quebrou',
      secondaryCta: 'Ver o que conserto ↓',
      support: `${client.address.cityState} · envio por transportadora para todo o Brasil · garantia de 30 dias por escrito`,
    },
    services: {
      id: 'servicos',
      title: 'O que conserto e o que reaproveito',
      items: [
        {
          label: 'Notebook',
          description: 'tela, teclado, dobradiça, conector de carga, bateria',
          image: {
            src: '/images/pecas/notebook.webp',
            alt: 'MacBook Air dourado aberto sobre uma superfície branca',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'iPhone',
          description: 'tela, bateria, conector, câmera',
          image: {
            src: '/images/pecas/iphone.webp',
            alt: 'iPhone 17 Pro prateado com três câmeras traseiras sobre uma mesa de madeira',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'Computador',
          description: 'fonte, placa, memória, limpeza e troca de pasta térmica',
          image: {
            src: '/images/pecas/desktop.webp',
            alt: 'Mesa de escritório com computador de mesa, monitores, teclado, mouse e notebook',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'Placas',
          description: 'reparo em nível de componente, não troca no escuro',
          image: {
            src: '/images/pecas/motherboard.webp',
            alt: 'Placa-mãe de notebook com processador, chips e conectores sobre fundo branco',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'Carcaças',
          description: 'troca e recuperação de carcaça, tampa e chassi',
          image: {
            src: '/images/pecas/casing.webp',
            alt: 'Carcaça de iPhone 7 dourada aberta, com o interior à vista, sobre uma mesa de madeira',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'Controles remotos',
          description: 'contato de membrana, borracha, solda de botão',
          image: {
            src: '/images/pecas/remote-control.webp',
            alt: 'Vários controles remotos de TV e outros aparelhos enfileirados',
            width: 720,
            height: 540,
          },
        },
      ],
      note: 'Não achou o seu caso? Manda a foto. Se não der, eu digo.',
    },
    steps: {
      title: 'Como funciona',
      items: [
        {
          title: 'Você manda foto ou traz o aparelho',
          text: `WhatsApp com foto resolve na maioria dos casos. Se estiver perto, é ${client.address.display}. Se estiver longe, siga para o passo 2.`,
        },
        {
          title: 'Envio por transportadora',
          text: 'Embalagem rígida com o aparelho travado e proteção nos cantos. Frete de ida por sua conta. Manda o código de rastreio no WhatsApp.',
        },
        {
          title: 'Eu abro, testo e digo o que é',
          text: 'Diagnóstico primeiro. Sem abrir não tem orçamento honesto.',
        },
        {
          title: 'Você recebe o valor e o prazo',
          text: `${client.diagnosisTime.pt} para responder. Aprovado, começa. Recusado, devolvo montado e cobro só o frete de volta.`,
        },
        {
          title: 'Conserto e devolução',
          text: 'Peça reaproveitada quando serve, peça nova quando precisa — sempre avisando qual é o caso. Garantia de 30 dias no serviço e na peça, por escrito.',
        },
        {
          title: 'Devolução por transportadora',
          text: 'Mesma embalagem rígida, com rastreio mandado para você no mesmo dia da postagem.',
        },
      ],
    },
    reasons: {
      title: 'Por que consertar',
      items: [
        {
          strong: 'Peça reaproveitada custa menos que aparelho novo.',
          rest: ' E dura o mesmo.',
        },
        {
          strong: 'Cada placa que volta a rodar é minério que não sai do chão.',
          rest: ' A conta fecha no bolso antes de fechar no discurso.',
        },
        {
          strong: 'Máquina morta aqui vira estoque de peça.',
          rest: ' Desmonto, guardo o que presta, separo o resto por material. Nada sai inteiro pro lixo.',
        },
      ],
    },
    faq: {
      title: 'Perguntas diretas',
      items: [
        {
          question: 'Quanto custa?',
          answer:
            'Depende do modelo e do defeito. Manda a foto que eu respondo com valor. Sem "a partir de".',
        },
        {
          question: 'Quanto tempo fica?',
          answer: `Diagnóstico em ${client.diagnosisTime.pt}, conserto em ${client.repairTime.pt} depois da aprovação. Prazo maior que isso, você é avisado antes.`,
        },
        {
          question: 'A peça é nova ou usada?',
          answer:
            'Reaproveitada quando o estado permite, nova quando não. Você escolhe sabendo qual é qual — nunca troco sem dizer.',
        },
        {
          question: 'Tem garantia?',
          answer:
            '30 dias no serviço e na peça, por escrito na ordem de serviço. Cobre o defeito reparado. Perde se outra oficina mexer, se o lacre estiver violado ou se o aparelho levar queda ou molho.',
        },
        {
          question: `Você atende fora de ${client.address.city}?`,
          answer:
            'Atendo. Recebo por transportadora de qualquer estado. O aparelho vai e volta pelo mesmo caminho, com rastreio nos dois sentidos.',
        },
        {
          question: 'Quem paga o frete?',
          answer:
            'Ida por sua conta. Volta por minha conta quando o defeito é o que foi combinado; se aparecer outro problema que você recusar, a volta é sua.',
        },
        {
          question: 'Como embalo?',
          answer:
            'Caixa rígida, aparelho travado, proteção nos quatro cantos, nada solto dentro. Se chegar com avaria de transporte, eu fotografo antes de abrir.',
        },
        {
          question: 'E se não tiver conserto?',
          answer:
            'Devolvo sem cobrar serviço, só o frete de volta. Se você preferir, descarto aqui e te mando o descarte por foto.',
        },
      ],
    },
    about: {
      title: 'Quem faz',
      paragraphs: [
        `Abel. Conserto hardware há ${client.experience.pt} e assino cada serviço que sai daqui. O nome é trocadilho, a bancada é séria.`,
        'Recebo de fora do estado por transportadora. O processo é o mesmo, o rastreio é seu.',
        'Se quiser falar comigo antes de mandar qualquer coisa, o WhatsApp é o mesmo do botão.',
      ],
      image: {
        src: client.aboutPhoto.src,
        alt: client.aboutPhoto.altPt,
        width: client.aboutPhoto.width,
        height: client.aboutPhoto.height,
      },
    },
    footer: {
      title: 'Abelha no Balcão — conserto de hardware e celulares',
      addressHours: `${client.address.display} · ${client.hours.pt}`,
      whatsappText: client.whatsapp.display,
      emailText: client.email,
      cnpj: `CNPJ ${client.cnpj}`,
    },
  },
  chat: {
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
