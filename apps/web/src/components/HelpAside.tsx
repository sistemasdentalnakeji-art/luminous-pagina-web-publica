import { Icon } from '@/components/Icon'
import { clinic } from '@/content/clinic'
import { faq } from '@/content/faq'
import { useLang } from '@/lib/lang'
import '@/styles/help.css'

/** Bloque de apoyo al final de FAQ, Términos y Aviso de privacidad: título, frase y botones de llamar y reservar. Botones y aviso de pestaña salen de content/faq.ts. */
export function HelpAside({ id, title, text }: { id: string; title: string; text: string }) {
  const t = faq[useLang()]
  return (
    <aside className="faq-help" aria-labelledby={id}>
      <div><h2 id={id}>{title}</h2><p>{text}</p></div>
      <div className="faq-help__cta">
        <a className="btn" href={clinic.phone.href}><Icon name="phone" size={20} />{t.call} {clinic.phone.label}</a>
        <a className="btn btn-ghost" href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer">{t.book}<span className="sr-only"> {t.newTab}</span></a>
      </div>
    </aside>
  )
}
