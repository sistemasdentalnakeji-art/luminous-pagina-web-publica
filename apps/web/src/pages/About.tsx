import { about as aboutText, type Icon } from '@/content/about'
import { useLang } from '@/lib/lang'
import { SoftBlurIn } from '@/components/SoftBlurIn'
import '@/styles/about.css'
import '@/styles/soft-blur.css'

// r18-G (28-11), r20 (30-11): héroe de la clínica, creemos, valores, de un vistazo, historia (oculta sin texto) y equipo. Sin servicios, pasos, visítanos, seguros ni cierre.
/** Icono de línea (decorativo). */
function Glyph({ icon }: { icon: Icon }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{icon.map((d) => <path key={d} d={d} />)}</svg>
}

export default function About() {
  const lang = useLang()
  const t = aboutText[lang]
  const dr = t.doctor

  return (
    <div className="about lines">
      <header className="wrap ab-hero">
        <p className="pill">{t.pill}</p>
        <h1>
          {t.title.map((l, n) => <span key={l} className={n ? 'ab-ln ab-ln--em' : 'ab-ln'}>{l}</span>)}
        </h1>
        <p className="ab-lead">{t.lead}</p>
      </header>

      <section className="wrap ab-believe" aria-labelledby="believe-h">
        <h2 className="ab-believe__h" id="believe-h">{t.believe.heading}</h2>
        <p className="ab-believe__q">{t.believe.text}</p>
      </section>

      <section className="wrap ab-vals" aria-labelledby="vals-h">
        <h2 className="h2" id="vals-h"><SoftBlurIn>{t.values.heading}</SoftBlurIn></h2>
        <ul>
          {t.values.items.map((v) => (
            <li key={v.title}><span className="ab-vals__ico"><Glyph icon={v.icon} /></span><h3>{v.title}</h3></li>
          ))}
        </ul>
      </section>

      <section className="wrap ab-facts" aria-label={t.factsLabel}>
        <ul className="ln-frame">
          {t.facts.map((f) => {
            const body = (
              <>
                <span className="ab-facts__v">{f.value}</span>
                <span className="ab-facts__l">{f.label}{f.sr && <span className="sr-only"> · {f.sr} {t.newTab}</span>}</span>
              </>
            )
            return <li key={f.value}>{f.href ? <a href={f.href} target="_blank" rel="noopener noreferrer">{body}</a> : <div>{body}</div>}</li>
          })}
        </ul>
      </section>

      {t.history.text && (
        <section className="wrap ab-hist" aria-labelledby="hist-h">
          <h2 className="h2" id="hist-h"><SoftBlurIn>{t.history.heading}</SoftBlurIn></h2>
          <p>{t.history.text}</p>
        </section>
      )}

      <section className="wrap ab-team" aria-labelledby="team-h">
        <h2 className="h2" id="team-h"><SoftBlurIn>{t.team.heading}</SoftBlurIn></h2>
        <p className="ab-team__intro">{t.team.intro}</p>
        <ul>
          <li className="ab-card">
            <figure className="ab-card__photo">
              <img src={`${import.meta.env.BASE_URL}${dr.photo.src}`} alt={dr.photo.alt} width={dr.photo.width} height={dr.photo.height} loading="lazy" />
            </figure>
            <h3>{dr.name}</h3>
            <p className="ab-card__role">{dr.role}</p>
            <dl>
              {dr.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
            <p className="ab-card__bio">{dr.bio}</p>
          </li>
        </ul>
      </section>



    </div>
  )
}
