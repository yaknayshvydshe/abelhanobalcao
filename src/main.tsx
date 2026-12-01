import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'
import { t } from '@/i18n'
import '@/styles/global.css'

const root = document.getElementById('root')

if (!root) throw new Error('Elemento #root não encontrado')

document.documentElement.lang = t.htmlLang
document.title = t.meta.title

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
