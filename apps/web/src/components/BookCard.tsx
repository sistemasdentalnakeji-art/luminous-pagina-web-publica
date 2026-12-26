// Tarjeta de reserva de las páginas de Google Ads (textos en content/bookCard.ts). Sin formulario: la agenda es de Adit y no permite incrustarse.
import { Icon } from '@/components/Icon'
import { bookCardText } from '@/content/bookCard'
import { clinic } from '@/content/clinic'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/lang'
import '@/styles/book-card.css'

export function BookCard() {
  const lang = useLang()
  const t = bookCardText[lang]
  return (
    <aside className="lead" aria-labelledby="lead-h">
      <h2 id="lead-h">{t.title}</h2>
      <p>{t.lead}</p>
      <ol>{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <a className="btn" href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer"><Icon name="calendar" size={20} />{t.cta}<span className="sr-only"> {t.newTab}</span></a>
      <p className="lead__or">{t.or} <a href={clinic.phone.href}>{ui[lang].call}{'\u00a0'}{clinic.phone.label}</a></p>
    </aside>
  )
}
