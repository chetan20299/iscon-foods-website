import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Page-load transition: keep the branded splash until fonts are ready (max 1.5 s), then fade it out.
const fontsReady = Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))])
requestAnimationFrame(() => {
  // Deep links like /#franchise: the target only exists after React renders.
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
})
fontsReady.then(() => {
  const s = document.getElementById('splash')
  if (!s) return
  s.style.opacity = '0'
  s.style.visibility = 'hidden'
  setTimeout(() => s.remove(), 500)
})
