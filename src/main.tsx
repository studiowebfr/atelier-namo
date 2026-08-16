import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import bricolageUrl from './assets/fonts/BricolageGrotesque-var.woff2?url'

// Preload de la police display utilisée dans le Hero, au-dessus de la ligne
// de flottaison — voir brief SEO/PERFORMANCE.
const preload = document.createElement('link')
preload.rel = 'preload'
preload.as = 'font'
preload.type = 'font/woff2'
preload.href = bricolageUrl
preload.crossOrigin = 'anonymous'
document.head.appendChild(preload)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
