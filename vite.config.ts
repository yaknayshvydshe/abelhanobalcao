import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url))

const caseRedirect: Plugin = {
  name: 'case-redirect',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = (req.url ?? '').split('?')[0]
      if (path === '/case' || path === '/case/' || path === '/case.html') {
        res.statusCode = 302
        res.setHeader('Location', '/pt/')
        res.end()
        return
      }
      next()
    })
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = (req.url ?? '').split('?')[0]
      if (path === '/case' || path === '/case/' || path === '/case.html') {
        res.statusCode = 302
        res.setHeader('Location', '/pt/')
        res.end()
        return
      }
      next()
    })
  },
}

export default defineConfig({
  plugins: [react(), caseRedirect],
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
