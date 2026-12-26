// Bloques extra de la página de servicio (09-12-2026, para el tráfico de Google Ads):
// franja de confianza (financiamiento, seguro, emergencias, dirección), «cómo es el proceso» en 4 pasos, preguntas frecuentes y el doctor.
// Los pasos y preguntas salen de content/serviceExtras.ts; un servicio sin entrada ahí solo muestra la franja y el doctor.
import { Icon } from '@/components/Icon'
import { ServiceFaqHelp } from '@/components/ServiceDetails'
import { hrefOf } from '@/config/routes'
import { clinic } from '@/content/clinic'
import { serviceExtras, serviceExtrasText } from '@/content/serviceExtras'
import { useLang } from '@/lib/lang'
import { Link } from '@/lib/router'
import '@/styles/service-extras.css'

export function ServiceTrust() {
  const lang = useLang()
  const t = serviceExtrasText[lang]
  return (
    <section className="wrap svc-trust" aria-label={t.trustLabel}>
      <ul>
        <li><Link href={hrefOf('financing', lang)}><Icon name="card" size={20} />{t.financing}</Link></li>
        <li><Link href={hrefOf('insurance', lang)}><Icon name="shield" size={20} />{t.insurance}</Link></li>
        <li><Icon name="clock" size={20} />{t.emergency}</li>
        <li><a href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={20} />{t.location}</a></li>
      </ul>
    </section>
  )
}

export function ServiceSteps({ id }: { id: string }) {
  const lang = useLang()
  const x = serviceExtras[id]?.[lang]
  if (!x) return null
  return (
    <section className="sec wrap svc-steps" aria-labelledby="svc-steps-h">
      <h2 className="h2" id="svc-steps-h">{x.stepsTitle}</h2>
      <ol>
        {x.steps.map((s, i) => (
          <li key={i} className="ln-frame">
            <span className="svc-steps__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function ServiceFaq({ id }: { id: string }) {
  const lang = useLang()
  const x = serviceExtras[id]?.[lang]
  if (!x) return null
  return (
    <section className="sec wrap svc-faq" aria-labelledby="svc-faq-h">
      <div className="svc-faq__side">
        <h2 className="h2" id="svc-faq-h">{x.faqTitle.split(/(All-on-\d)/).map((w, i) => (i % 2 ? <span className="nw" key={i}>{w}</span> : w))}</h2>
        <ServiceFaqHelp />
      </div>
      <div>
        {x.faq.map((f, i) => (
          <details key={i} className="ln-frame" open={i === 0}>
            <summary><span>{f.q}</span><Icon name="chevronDown" size={20} /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function ServiceDoctor() {
  const lang = useLang()
  const t = serviceExtrasText[lang]
  return (
    <section className="sec wrap" aria-labelledby="svc-doc-h">
      <div className="svc-doc ln-frame">
        <img src={`${import.meta.env.BASE_URL}dr-hahn.jpg`} width={320} height={320} alt={t.doctorAlt} loading="lazy" decoding="async" />
        <div>
          <p className="pill">{t.doctorPill}</p>
          <h2 className="h2" id="svc-doc-h">{clinic.doctor.name}</h2>
          <p className="svc-doc__role">{t.doctorRole}</p>
          <p>{t.doctorText}</p>
          <Link className="btn btn-ghost" href={hrefOf('about', lang)}>{t.doctorCta}</Link>
        </div>
      </div>
    </section>
  )
}
