import { Icon } from '@/components/Icon'
import { useSeenOnce } from '@/components/NeonLogo'
import { RevealText } from '@/components/RevealText'
import { clinic } from '@/content/clinic'
import { bookVisitText } from '@/content/bookVisit'
import { useLang } from '@/lib/lang'

const STAR = 'M50 0C54 30 70 46 100 50C70 54 54 70 50 100C46 70 30 54 0 50C30 46 46 30 50 0Z' // la estrella de cuatro puntas del logo
/** Estrella-acento del título de reserva (Inicio y Contacto); estilos .bv__* en book-visit-footer.css. */
export function BookStar() {
  return (
      <span className="bv__sky" aria-hidden="true">
        {(['lo', 'hi'] as const).map((k) => (
          <svg key={k} className={`bv__glow bv__glow--${k}`} viewBox="-10 -10 120 120" focusable="false"><path d={STAR} fill="#8fe3e8" /></svg>
        ))}
        <svg className="bv__star" viewBox="-10 -10 120 120" focusable="false">
          <defs><linearGradient id="bv-star" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#8fe3e8" /><stop offset="1" stopColor="#34bfcc" /></linearGradient></defs>
          <path d={STAR} fill="url(#bv-star)" />
        </svg>
      </span>
  )
}

/**
 * Reserva (Inicio y final de Términos y Privacidad). Título, frase y dos botones: el de la agenda de Adit (clinic.bookingUrl, pestaña nueva con aviso para lector; protagonista)
 * y la llamada como alternativa. Entrada escalonada una vez al llegar a pantalla (título por RevealText; frase y botones por .bv--in en book-visit-footer.css). Sin formulario ni tarjetas.
 */
export function BookVisit() {
  const lang = useLang()
  const t = bookVisitText[lang]
  const [ref, seen] = useSeenOnce<HTMLDivElement>(0.3)
  return (
    <section className="wrap appt-sec" id={t.id} aria-labelledby="appt-h">
      <div ref={ref} className={seen ? 'bv bv--in' : 'bv'}>
        <div className="bv__copy">
          <RevealText className="h2" id="appt-h" accent={t.accent}>{t.heading}</RevealText>
          <p>{t.text}</p>
          <div className="bv__acts">
            <a className="btn bv__book" href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer"><Icon name="calendar" size={22} />{t.cta}<Icon name="arrowRight" size={20} /><span className="sr-only"> {t.newTab}</span></a>
            <a className="btn btn-ghost bv__call" href={clinic.phone.href}><Icon name="phone" size={19} />{t.callPrefix} <span className="nw">{clinic.phone.label}</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}
