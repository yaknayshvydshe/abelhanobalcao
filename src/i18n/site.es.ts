import { client } from '@/data/client'
import type { SiteCopy } from './types'

export const siteEs: SiteCopy = {
  home: {
    header: {
      whatsappLabel: client.whatsapp.ariaEs,
      logoLabel: 'Inicio',
    },
    hero: {
      title: 'Notebook, celular, computadora, placa.',
      subtitle:
        'Pieza reutilizada cuando sirve, pieza nueva cuando hace falta. Te paso el presupuesto antes de abrir.',
      primaryCta: 'Mandame foto de lo que se rompió',
      secondaryCta: 'Ver lo que arreglo ↓',
      support: `${client.address.cityState} · envío por transportadora a todo Brasil · garantía de 30 días por escrito`,
    },
    services: {
      id: 'servicos',
      title: 'Lo que arreglo y lo que reutilizo',
      items: [
        {
          label: 'Notebook',
          description: 'pantalla, teclado, bisagra, conector de carga, batería',
          image: {
            src: '/images/pecas/notebook.webp',
            alt: 'MacBook Air dorado abierto sobre una superficie blanca',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'iPhone',
          description: 'pantalla, batería, conector, cámara',
          image: {
            src: '/images/pecas/iphone.webp',
            alt: 'iPhone 17 Pro plateado con tres cámaras traseras sobre una mesa de madera',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'Computadora',
          description: 'fuente, placa, memoria, limpieza y cambio de pasta térmica',
          image: {
            src: '/images/pecas/desktop.webp',
            alt: 'Mesa de oficina con computadora de escritorio, monitores, teclado, mouse y portátil',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'Placas',
          description: 'reparación a nivel de componente, sin adivinar',
          image: {
            src: '/images/pecas/motherboard.webp',
            alt: 'Placa madre de portátil con procesador, chips y conectores sobre fondo blanco',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'Carcasas',
          description: 'cambio y recuperación de carcasa, tapa y chasis',
          image: {
            src: '/images/pecas/casing.webp',
            alt: 'Carcasa de iPhone 7 dorada abierta, con el interior a la vista, sobre una mesa de madera',
            width: 720,
            height: 540,
          },
        },
        {
          label: 'Controles remotos',
          description: 'contacto de membrana, goma, soldadura de botón',
          image: {
            src: '/images/pecas/remote-control.webp',
            alt: 'Varios controles remotos de televisión y otros aparatos en fila',
            width: 720,
            height: 540,
          },
        },
      ],
      note: '¿No encontraste tu caso? Mandame la foto. Si no se puede, te lo digo.',
    },
    steps: {
      title: 'Cómo funciona',
      items: [
        {
          title: 'Mandás una foto o traés el aparato',
          text: `Con una foto por WhatsApp se resuelve en la mayoría de los casos. Si estás cerca, es ${client.address.display}. Si estás lejos, seguí con el paso 2.`,
        },
        {
          title: 'Envío por transportadora',
          text: 'Embalaje rígido con el aparato inmovilizado y protección en las esquinas. El flete de ida corre por tu cuenta. Mandá el código de rastreo por WhatsApp.',
        },
        {
          title: 'Lo abro, lo pruebo y te digo qué es',
          text: 'Diagnóstico primero. Sin abrir no hay presupuesto honesto.',
        },
        {
          title: 'Recibís el valor y el plazo',
          text: `${client.diagnosisTime.es} para responder. Si aprobás, empiezo. Si lo rechazás, te lo devuelvo armado y te cobro solo el flete de vuelta.`,
        },
        {
          title: 'Reparación y devolución',
          text: 'Pieza reutilizada cuando sirve, pieza nueva cuando hace falta — siempre avisando cuál es el caso. Garantía de 30 días en el servicio y en la pieza, por escrito.',
        },
        {
          title: 'Devolución por transportadora',
          text: 'El mismo embalaje rígido, con el rastreo enviado a vos el mismo día del despacho.',
        },
      ],
    },
    reasons: {
      title: 'Por qué arreglar',
      items: [
        {
          strong: 'Una pieza reutilizada cuesta menos que un aparato nuevo.',
          rest: ' Y dura lo mismo.',
        },
        {
          strong: 'Cada placa que vuelve a andar es mineral que no sale del suelo.',
          rest: ' La cuenta cierra en el bolsillo antes que en el discurso.',
        },
        {
          strong: 'Un aparato muerto acá se vuelve stock de piezas.',
          rest: ' Lo desarmo, guardo lo que sirve, separo el resto por material. Nada sale entero a la basura.',
        },
      ],
    },
    faq: {
      title: 'Preguntas directas',
      items: [
        {
          question: '¿Cuánto cuesta?',
          answer:
            'Depende del modelo y del defecto. Mandame la foto y te respondo con el valor. Sin "a partir de".',
        },
        {
          question: '¿Cuánto tarda?',
          answer: `Diagnóstico en ${client.diagnosisTime.es}, reparación en ${client.repairTime.es} después de la aprobación. Si el plazo es mayor, te aviso antes.`,
        },
        {
          question: '¿La pieza es nueva o usada?',
          answer:
            'Reutilizada cuando el estado lo permite, nueva cuando no. Vos elegís sabiendo cuál es cuál — nunca cambio sin decírtelo.',
        },
        {
          question: '¿Tiene garantía?',
          answer:
            '30 días en el servicio y en la pieza, por escrito en la orden de servicio. Cubre el defecto reparado. Se pierde si otro taller lo toca, si el precinto está violado o si el aparato sufre caída o mojada.',
        },
        {
          question: `¿Atendés fuera de ${client.address.city}?`,
          answer:
            'Sí. Recibo por transportadora de cualquier estado. El aparato va y vuelve por el mismo camino, con rastreo en los dos sentidos.',
        },
        {
          question: '¿Quién paga el flete?',
          answer:
            'La ida corre por tu cuenta. La vuelta corre por mi cuenta cuando el defecto es el acordado; si aparece otro problema que no querés aceptar, la vuelta corre por tu cuenta.',
        },
        {
          question: '¿Cómo lo embalo?',
          answer:
            'Caja rígida, aparato inmovilizado, protección en las cuatro esquinas, nada suelto adentro. Si llega con daño de transporte, lo fotografío antes de abrir.',
        },
        {
          question: '¿Y si no tiene arreglo?',
          answer:
            'Te lo devuelvo sin cobrarte el servicio, solo el flete de vuelta. Si preferís, lo descarto acá y te mando una foto del descarte.',
        },
      ],
    },
    about: {
      title: 'Quién lo hace',
      paragraphs: [
        `Abel. Hace ${client.experience.es} que arreglo hardware y firmo cada servicio que sale de acá. El nombre es un juego de palabras, el taller va en serio.`,
        'Recibo envíos de otros estados por transportadora. El proceso es el mismo, el rastreo es tuyo.',
        'Si querés hablar conmigo antes de mandar cualquier cosa, el WhatsApp es el mismo del botón.',
      ],
      image: {
        src: client.aboutPhoto.src,
        alt: client.aboutPhoto.altEs,
        width: client.aboutPhoto.width,
        height: client.aboutPhoto.height,
      },
    },
    footer: {
      title: 'Abelha no Balcão — arreglo de hardware y celulares',
      addressHours: `${client.address.display} · ${client.hours.es}`,
      whatsappText: client.whatsapp.display,
      emailText: client.email,
      cnpj: `CNPJ ${client.cnpj}`,
    },
  },
  chat: {
    placeholder: 'Escribí tu pregunta…',
    send: 'Enviar',
    voice: 'Hablar',
    voiceTitle: 'Conversación por voz',
    voiceHint: 'Tocá hablar y hacé tu pregunta.',
    voiceConnecting: 'Conectando…',
    voiceListening: 'Escuchando…',
    voiceSpeaking: 'Hablando…',
    voiceError: 'La voz está en activación. Usá el chat de texto.',
    voiceStop: 'Terminar',
    voiceTranscript: 'Conversación',
    you: 'Vos',
    chatError: 'No pude responder ahora. Intentá de nuevo.',
    chatLoading: 'Respondiendo…',
    searching: 'Buscando…',
    locating: 'Localizando…',
    sources: 'Fuentes',
    openMap: 'Abrir en OpenStreetMap',
    voiceConsentTitle: 'Antes de hablar',
    voiceConsentBody:
      'Estás interactuando con una IA. El audio del micrófono se procesa en tiempo real por Gemini Live (Google) para generar la respuesta. Abelha no almacena grabaciones.',
    voiceConsentNote:
      'Al continuar, aceptás el procesamiento de audio conforme a la Política de Privacidad y la LGPD. Podés terminar la voz en cualquier momento.',
    voiceConsentLegal: 'Leer términos y privacidad',
    voiceConsentCancel: 'Cancelar',
    voiceConsentContinue: 'Continuar',
  },
}
