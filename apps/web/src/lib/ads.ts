// Google Ads: etiqueta de Google (AW-18266278922) y dos conversiones por clic (07-12-2026).
//  · Clic en cualquier enlace a la agenda de Adit (booking.adit.com) → «Book online click (Adit)»
//  · Clic en cualquier enlace tel: → «Phone call click (website)»
// Se carga desde main.tsx. Como el sitio es SPA, cada cambio de ruta manda un page_view.
// La CSP de vercel.json permite los dominios de Google que usa la etiqueta.

const TAG = 'AW-18266278922'
const LABELS = { book: '5jkmCJD2sscdEIqYhYZE', call: '8Pb1CMP_sscdEIqYhYZE' } as const

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window { dataLayer: unknown[]; gtag?: Gtag }
}

function kindOf(href: string | null): keyof typeof LABELS | null {
  if (!href) return null
  const h = href.toLowerCase()
  if (h.startsWith('tel:')) return 'call'
  if (h.includes('booking.adit.com')) return 'book'
  return null
}

export function initAds(): void {
  if (typeof window === 'undefined' || window.gtag) return

  window.dataLayer = window.dataLayer || []
  // gtag necesita el objeto `arguments`, no un arreglo
  window.gtag = function gtag() { window.dataLayer.push(arguments) } as Gtag
  window.gtag('js', new Date())
  window.gtag('config', TAG)

  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${TAG}`
  document.head.appendChild(s)

  // Conversiones: un clic cuenta una vez por página
  const sent = new Set<string>()
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href]')
    const k = kindOf(a?.getAttribute('href') ?? null)
    if (!k || sent.has(k + location.pathname)) return
    sent.add(k + location.pathname)
    window.gtag?.('event', 'conversion', { send_to: `${TAG}/${LABELS[k]}`, transport_type: 'beacon' })
  }, true)

  // page_view en cada cambio de ruta de la SPA
  let last = location.pathname
  const onRoute = () => {
    if (location.pathname === last) return
    last = location.pathname
    window.gtag?.('event', 'page_view', { page_location: location.href, page_path: location.pathname, page_title: document.title })
  }
  for (const m of ['pushState', 'replaceState'] as const) {
    const orig = history[m]
    history[m] = function (this: History, ...args: Parameters<History['pushState']>) {
      const r = orig.apply(this, args)
      setTimeout(onRoute, 0)
      return r
    }
  }
  window.addEventListener('popstate', onRoute)
}
