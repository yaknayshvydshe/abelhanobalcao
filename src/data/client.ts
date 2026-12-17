// Dados do cliente confirmados em 17/12/2026.
export const client = {
  whatsapp: {
    href: 'https://wa.me/5545998073797',
    display: 'wa.me/5545998073797',
    displayNumber: '(45) 99807-3797',
    ariaPt: 'Falar no WhatsApp',
    ariaEs: 'Hablar por WhatsApp',
  },
  email: 'abelhashopping@gmail.com',
  address: {
    display: 'Cafelândia - PR, 85415-000',
    cityState: 'Cafelândia - PR',
    city: 'Cafelândia',
    region: 'PR',
    postalCode: '85415-000',
    country: 'BR',
  },
  phoneE164: '+5545998073797',
  hours: {
    pt: 'seg. a sex., 08h às 18h',
    es: 'lun. a vie., 08h a 18h',
    schema: 'Mo-Fr 08:00-18:00',
  },
  diagnosisTime: { pt: '3 dias', es: '3 días' },
  repairTime: { pt: '3 dias', es: '3 días' },
  experience: { pt: '2 anos', es: '2 años' },
  cnpj: '42.942.063/0001-07',
  aboutPhoto: {
    src: '/images/abel-bancada-placeholder.svg',
    width: 1200,
    height: 800,
    altPt:
      'Ilustração neutra com a abelha da marca sobre fundo escuro (imagem temporária até a foto do Abel na bancada)',
    altEs:
      'Ilustración neutra con la abeja de la marca sobre fondo oscuro (imagen temporal hasta la foto de Abel en la mesa de trabajo)',
  },
} as const

export type ClientData = typeof client
