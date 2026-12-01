import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))

const PAGES = new Set(['api', 'precos', 'docs', 'app', 'entrar'])

/**
 * Em produção o Cloudflare resolve /pt/api para /pt/index.html via _redirects.
 * Este plugin faz o dev e o preview se comportarem igual.
 */
const routeFallback = (): Plugin => {
  const rewrite = (req: { url?: string }) => {
    const pathname = (req.url ?? '/').split('?')[0] ?? '/'
    const [, locale, page] = pathname.split('/')
    if ((locale === 'pt' || locale === 'en') && page && PAGES.has(page)) {
      req.url = `/${locale}/index.html`
    }
  }

  return {
    name: 'route-fallback',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        rewrite(req)
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        rewrite(req)
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), routeFallback()],
  resolve: {
    alias: { '@': here('./src') },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        root: here('./index.html'),
        pt: here('./pt/index.html'),
        es: here('./es/index.html'),
      },
      output: {
        manualChunks: { three: ['three'] },
      },
    },
  },
})
