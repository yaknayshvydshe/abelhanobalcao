import type { Project } from '@/types'

export const projects: readonly Project[] = [
  {
    slug: 'new-tenis-store',
    title: 'New Tenis Store',
    year: '2026',
    stack: ['TypeScript', 'Cloudflare Workers', 'D1', 'Mercado Pago', 'Melhor Envio'],
    live: 'https://newtenistore.com.br',
  },
  {
    slug: 'mecanica-alvorada',
    title: 'Mecânica Alvorada',
    year: '2025',
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://oficinalvorada.vercel.app/',
  },
  {
    slug: 'through-the-years',
    title: 'Through the Years',
    year: '2025',
    stack: ['JavaScript', 'CSS Grid', 'Pipeline de mídia'],
    live: 'https://throughtheyears.vercel.app/',
  },
  {
    slug: 'vermelho-celestial',
    title: 'Vermelho Celestial',
    year: '2024',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/yaknayshvydshe/vermelhocelestial',
  },
]
