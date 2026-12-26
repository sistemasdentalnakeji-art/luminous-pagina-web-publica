// Bloques de detalle de las páginas de Google Ads (textos en content/serviceDetails.ts). Un servicio sin entrada ahí no muestra nada.
import { Icon } from '@/components/Icon'
import { hrefOf } from '@/config/routes'
import { clinic, clinicText } from '@/content/clinic'
import { financers } from '@/content/financing'
import { insurers } from '@/content/insurers'
import { serviceDetails, serviceDetailsText } from '@/content/serviceDetails'
import { servicePhotos } from '@/content/servicePhotos'
import { servicesOf } from '@/content/services'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/lang'
import { Link } from '@/lib/router'
import '@/styles/service-details.css'

const base = import.meta.env.BASE_URL

export function ServiceFit({ id }: { id: string }) {
  const lang = useLang()
  const x = serviceDetails[id]?.[lang]
  const t = serviceDetailsText[lang]
  if (!x) return null
  return (
    <section className="sec wrap" aria-labelledby="svd-fit-h">
      <div className="svd-fit">
        <img src={`${base}images/blog/treatment-room-1280.webp`} srcSet={`${base}images/blog/treatment-room-640.webp 640w, ${base}images/blog/treatment-room-1280.webp 1280w`} sizes="(max-width: 900px) 100vw, 520px" width={1280} height={1022} alt={t.fitAlt} loading="lazy" decoding="async" />
        <div>
          <p className="pill">{t.fitPill}</p>
          <h2 className="h2" id="svd-fit-h">{x.fitTitle}</h2>
          <div className="svd-fit__cols">
            <div><h3>{t.fitH}</h3><ul>{x.fit.map((f) => <li key={f}><Icon name="check" size={18} />{f}</li>)}</ul></div>
            <div><h3>{t.checkH}</h3><ul>{x.check.map((f) => <li key={f}><Icon name="check" size={18} />{f}</li>)}</ul></div>
          </div>
          <p className="svd-note">{t.fitNote}</p>
        </div>
      </div>
    </section>
  )
}

export function ServiceCompare({ id }: { id: string }) {
  const lang = useLang()
  const x = serviceDetails[id]?.[lang]
  if (!x) return null
  return (
    <section className="sec wrap" aria-labelledby="svd-cmp-h">
      <p className="pill">{serviceDetailsText[lang].cmpPill}</p>
      <h2 className="h2" id="svd-cmp-h">{x.cmpTitle}</h2>
      <p className="svd-lead">{x.cmpLead}</p>
      <table className="svd-cmp" role="table">
        <thead role="rowgroup"><tr role="row"><td role="cell" />{x.cols.map((c) => <th key={c} scope="col" role="columnheader">{c}</th>)}</tr></thead>
        <tbody role="rowgroup">{x.rows.map((r) => <tr key={r.t} role="row"><th scope="row" role="rowheader">{r.t}</th>{r.c.map((c, i) => <td key={i} role="cell" data-col={x.cols[i]}>{c}</td>)}</tr>)}</tbody>
      </table>
    </section>
  )
}

export function ServiceCost({ id }: { id: string }) {
  const lang = useLang()
  const x = serviceDetails[id]?.[lang]
  const t = serviceDetailsText[lang]
  if (!x) return null
  return (
    <section className="sec wrap" aria-labelledby="svd-cost-h">
      <div className="svd-cost">
        <div>
          <p className="pill">{t.costPill}</p>
          <h2 className="h2" id="svd-cost-h">{t.costTitle}</h2>
          <p className="svd-lead">{t.costLead}</p>
          <dl>{x.cost.map((c) => <div key={c.t}><dt>{c.t}</dt><dd>{c.d}</dd></div>)}</dl>
        </div>
        <div className="svd-pay">
          <h3>{t.payTitle}</h3>
          <p>{t.payText}</p>
          <ul>{financers.map((f) => <li key={f.slug}><Link href={hrefOf(`financing:${f.slug}`, lang)}><img src={`${base}benefits/${f.logo}`} width={f.w} height={f.h} alt={f.name} loading="lazy" decoding="async" /></Link></li>)}</ul>
          <Link className="svd-link" href={hrefOf('financing', lang)}>{t.payCta}</Link>
        </div>
      </div>
    </section>
  )
}

/** Ayuda junto a las preguntas frecuentes: llena la columna izquierda en escritorio. */
export function ServiceFaqHelp() {
  const lang = useLang()
  const t = serviceDetailsText[lang]
  return (
    <div className="svd-help">
      <h3>{t.faqHelpT}</h3>
      <p>{t.faqHelp}</p>
      <a className="btn btn-ghost" href={clinic.phone.href}><Icon name="phone" size={18} />{ui[lang].call} {clinic.phone.label}</a>
    </div>
  )
}

export function ServiceVisit() {
  const lang = useLang()
  const t = serviceDetailsText[lang]
  const a = clinic.address
  return (
    <section className="sec wrap" aria-labelledby="svd-visit-h" id="book">
      <div className="svd-visit">
        <div>
          <p className="pill">{t.visitPill}</p>
          <h2 className="h2" id="svd-visit-h">{t.visitTitle}</h2>
          <p className="svd-lead">{t.visitText}</p>
          <div className="hero-cta">
            <a className="btn" href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer">{t.visitCta}<span className="sr-only"> {t.newTab}</span></a>
            <a className="btn btn-ghost" href={clinic.phone.href}>{ui[lang].call}{'\u00a0'}{clinic.phone.label}</a>
          </div>
          <div className="svd-visit__info">
            <div>
              <h3>{t.hours}</h3>
              <dl>{clinicText[lang].hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}</dl>
            </div>
            <div>
              <h3>{t.address}</h3>
              <p>{a.street}<br />{a.city}, {a.state} 89104</p>
              <a className="svd-link" href={clinic.mapsUrl} target="_blank" rel="noopener noreferrer">{t.directions}<span className="sr-only"> {t.newTab}</span></a>
            </div>
          </div>
        </div>
        <img src={`${base}images/blog/reception-1280.webp`} srcSet={`${base}images/blog/reception-640.webp 640w, ${base}images/blog/reception-1280.webp 1280w`} sizes="(max-width: 900px) 100vw, 560px" width={1280} height={1162} alt={t.visitAlt} loading="lazy" decoding="async" />
      </div>
    </section>
  )
}

const logos = ['Aetna', 'Cigna', 'Delta Dental', 'Guardian', 'Humana', 'MetLife', 'Principal', 'UnitedHealthcare'] // los más conocidos de content/insurers.ts

/** Logos de seguros: la misma lista que ya se muestra en Inicio y /insurance (la clínica aún debe confirmarla; no decimos «aceptamos»). */
export function ServiceInsurers() {
  const lang = useLang()
  const t = serviceDetailsText[lang]
  return (
    <section className="sec wrap" aria-labelledby="svd-ins-h">
      <div className="svd-ins">
        <div>
          <h2 className="h2" id="svd-ins-h">{t.insTitle}</h2>
          <p className="svd-lead">{t.insText}</p>
          <Link className="btn btn-ghost" href={hrefOf('insurance', lang)}>{t.insCta}</Link>
        </div>
        <ul>{insurers.filter(([n]) => logos.includes(n)).map(([n, f, w, h]) => <li key={n}><img src={`${base}insurers/${f}.webp`} width={w} height={h} alt={n} loading="lazy" decoding="async" /></li>)}</ul>
      </div>
    </section>
  )
}

const related: Record<string, string[]> = {
  'all-on-4-implants': ['dental-implants', 'all-on-6-implants', 'dentures-and-bridges'],
  'dental-implants': ['all-on-4-implants', 'dentures-and-bridges', 'porcelain-veneers-and-crowns'],
  'porcelain-veneers-and-crowns': ['cosmetic-bonding', 'teeth-whitening', 'invisalign-and-braces'],
}

export function ServiceRelated({ id }: { id: string }) {
  const lang = useLang()
  const t = serviceDetailsText[lang]
  const all = servicesOf(lang)
  const items = (related[id] ?? []).flatMap((r) => all.filter((s) => s.id === r))
  if (!items.length) return null
  return (
    <section className="sec wrap" aria-labelledby="svd-rel-h">
      <h2 className="h2" id="svd-rel-h">{t.relTitle}</h2>
      <ul className="svd-rel">
        {items.map((s) => (
          <li key={s.id}>
            <Link href={hrefOf(`service:${s.id}`, lang)}>
              <img src={`${base}images/servicios/640/${servicePhotos[s.id]?.file}.webp`} width={640} height={360} alt="" loading="lazy" decoding="async" />
              <h3>{s.name}</h3>
              <p>{s.subtitle}</p>
              <span className="svd-link">{t.relCta}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
