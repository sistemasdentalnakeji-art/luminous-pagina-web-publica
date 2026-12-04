import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/fonts.css'
import '@/styles/tokens.css'
import '@/styles/site.css'
import '@/styles/featured.css'
import '@/styles/icon-aura.css' // ícono con aura (menú, hub de Servicios, destacados, Beneficios)
import '@/styles/titles.css'
import '@/styles/hero.css'
import '@/styles/insurance.css'
import '@/styles/benefits.css'
import '@/styles/benefits-hub.css'
import '@/styles/reviews.css'
import '@/styles/location-map.css'
import '@/styles/floating-contact.css'
import '@/styles/footer-city.css'
import '@/styles/book-visit-footer.css'
import '@/styles/line-frames.css' // estilo «sin tarjetas, con líneas» común (clase .lines)
import '@/styles/home.css' // lo específico del inicio (solo bajo .home)
import '@/styles/a11y-targets.css' // zonas táctiles >= 44 px
import App from '@/app/App'
import { pauseOffscreen, warmMenuIcon } from '@/lib/perf'

warmMenuIcon()
pauseOffscreen() // lo que se anima sin parar se pausa fuera de pantalla

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
