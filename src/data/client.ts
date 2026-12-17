// Dados do cliente confirmados em 17/12/2026.
export const client = {
  instagram: {
    href: 'https://instagram.com/abelhanobalcao',
    display: '@abelhanobalcao',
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
  hours: {
    pt: 'seg. a sex., 08h às 18h',
    es: 'lun. a vie., 08h a 18h',
    schema: 'Mo-Fr 08:00-18:00',
  },
  diagnosisTime: { pt: '3 dias', es: '3 días' },
  repairTime: { pt: '3 dias', es: '3 días' },
  cnpj: '42.942.063/0001-07',
} as const

export type ClientData = typeof client
