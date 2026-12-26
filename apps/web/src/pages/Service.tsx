// Página de servicio, las mismas secciones en el mismo orden que la plantilla de Dental Nakeji:
// 1. Hero (migas de pan, título, subtítulo, 3 puntos, botones) · 2. Sobre el tratamiento (título en forma de pregunta, párrafo, botón al blog,
// y a la derecha la figura animada de ese servicio (ResultFigure, como en destacados) si la tiene; sin figura = sin caja vacía) · 3. Formulario de cita con el servicio elegido.
import { lazy, Suspense } from 'react'
import { Icon } from '@/components/Icon'
import { blogHref, hrefOf } from '@/config/routes'
import { ServiceBeforeAfter } from '@/components/ServiceBeforeAfter'
import { BookVisit } from '@/components/BookVisit'
import { ServiceCompare, ServiceCost, ServiceFit, ServiceInsurers, ServiceRelated, ServiceVisit } from '@/components/ServiceDetails'
import { LeadForm } from '@/components/LeadForm'
import { Reviews } from '@/components/Reviews'
import { ServiceDoctor, ServiceFaq, ServiceSteps, ServiceTrust } from '@/components/ServiceExtras'
import { beforeAfter } from '@/content/beforeAfter'
import { clinic } from '@/content/clinic'
import { leadForm, leadFormText } from '@/content/leadForm'
import { serviceHero } from '@/content/serviceHero'
import { HERO_SIZES, servicePhotos } from '@/content/servicePhotos'
import { type ServicePage, serviceText } from '@/content/services'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/lang'
import { Link } from '@/lib/router'
import '@/styles/service-photo.css'
import '@/styles/services-lines.css'

const ResultFigure = lazy(() => import('@/features/figure/ResultFigure')) // la misma figura animada flotante de los destacados del inicio (r11)

export default function Service({ page }: { page: ServicePage }) {
  const lang = useLang()
  const T = serviceText[lang]
  const blogLink = page.blogKey ? blogHref(lang, page.blogKey) : undefined
  const hasText = Boolean(page.about || blogLink)
  const photo = servicePhotos[page.id]
  const hero = serviceHero[page.id]?.[lang] // páginas de Google Ads: título con la ciudad
  const lead = Boolean(hero) && leadForm.enabled
  const points = hero?.points ?? page.highlights
  const sub = hero?.sub ?? page.subtitle
  const src = (dir: string) => `${import.meta.env.BASE_URL}images/servicios/${dir}${photo?.file}.webp`
  return (
    <div className={hero ? 'lines svx svx--ads' : 'lines svx'}>
      <section className={`service-hero wrap${photo ? ' service-hero--photo' : ''}${lead ? ' service-hero--lead' : ''}`} aria-labelledby="service-h">
        {photo && (
          <div className="service-hero__bg">
            <img
              src={src('')} srcSet={`${src('640/')} 640w, ${src('1280/')} 1280w, ${src('')} 2000w`} sizes={HERO_SIZES}
              width="2000" height="1125" alt={photo.alt[lang]} fetchPriority="high" decoding="async" style={photo.position ? { objectPosition: photo.position } : undefined}
            />
            <div className="service-hero__scrim" aria-hidden="true" />
          </div>
        )}
        <div>
          <nav className="crumbs" aria-label={T.crumbs}>
            <ol>
              <li><Link href={hrefOf('services', lang)}>{ui[lang].services}</Link></li>
              <li aria-current="page">{page.name}</li>
            </ol>
          </nav>
          <h1 id="service-h">{(hero?.title ?? page.title).split(/(All-on-\d)/).map((x, i) => (i % 2 ? <span className="nw" key={i}>{x}</span> : x))}</h1>
          {sub ? <p className="service-hero__sub">{sub}</p> : points.length === 0 && <p className="service-hero__sub">{T.noText}</p>}
          {points.length > 0 && (
            <ul className="service-hero__list">
              {points.map((h, i) => <li key={i}><Icon name="check" size={18} />{h}</li>)}
            </ul>
          )}
          <div className={lead ? 'hero-cta hero-cta--lead' : 'hero-cta'}>
            {lead ? <a className="btn hero-cta__lead" href="#callback">{leadFormText[lang].cta}</a> : <Link className="btn" href={clinic.bookingUrl}>{T.book}</Link>}
            <a className="btn btn-ghost" href={clinic.phone.href}>{hero ? <>{ui[lang].call}<span className="nw">{'\u00a0' + clinic.phone.label}</span></> : T.call}</a>
            {hero && leadForm.smsEnabled && <a className="btn btn-ghost" href={clinic.phone.href.replace('tel:', 'sms:')}>{ui[lang].text}</a>}
          </div>
        </div>
        {lead && <LeadForm key={page.id} service={page.id} />}
      </section>
      <ServiceTrust />
      {(hasText || page.figure) && (
        <section className="sec wrap" aria-labelledby={page.about ? 'service-about-h' : undefined} aria-label={page.about ? undefined : T.aboutEyebrow}>
          <div className={`service-about ln-frame${hasText && page.figure ? '' : ' service-about--solo'}`}>
            {hasText && (
              <div>
                {page.about && (
                  <>
                    <p className="pill">{T.aboutEyebrow}</p>
                    <h2 className="h2" id="service-about-h">{page.about.title}</h2>
                    <p className="service-about__text">{page.about.text}</p>
                  </>
                )}
                {blogLink && <Link className="btn btn-ghost" href={blogLink}>{T.blogCta}</Link>}
              </div>
            )}
            {page.figure && (
              <div className="service-spot">
                <Suspense fallback={<div className="fig-hold" aria-hidden="true" />}><ResultFigure id={page.figure} name={page.name} /></Suspense>
              </div>
            )}
          </div>
        </section>
      )}
      <ServiceFit id={page.id} />
      <ServiceSteps id={page.id} />
      <ServiceCompare id={page.id} />
      {beforeAfter[page.id] && <ServiceBeforeAfter id="service-ba" cases={beforeAfter[page.id]} />}
      <ServiceCost id={page.id} />
      {hero && <ServiceInsurers />}
      <Reviews />
      <ServiceFaq id={page.id} />
      <ServiceDoctor />
      <ServiceRelated id={page.id} />
      {hero ? <ServiceVisit /> : <BookVisit />}
    </div>
  )
}
