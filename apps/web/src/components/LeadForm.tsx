// Formulario corto de las páginas de Google Ads (textos y envío en content/leadForm.ts). Sin campo libre: así nadie escribe datos médicos.
import { useState, type FormEvent } from 'react'
import { hrefOf } from '@/config/routes'
import { clinic } from '@/content/clinic'
import { leadForm, leadFormText, type Reply } from '@/content/leadForm'
import { serviceHero } from '@/content/serviceHero'
import { servicesOf } from '@/content/services'
import { useLang } from '@/lib/lang'
import { Link } from '@/lib/router'
import '@/styles/lead-form.css'

type Bad = 'name' | 'phone' | 'email' | null
const REPLIES: Reply[] = ['call', 'text', 'email']

export function LeadForm({ service }: { service: string }) {
  const lang = useLang()
  const t = leadFormText[lang]
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [reply, setReply] = useState<Reply>('call')
  const [name, setName] = useState('')
  const [interest, setInterest] = useState(service)
  const [bad, setBad] = useState<Bad>(null)
  const options = servicesOf(lang).filter((s) => s.id in serviceHero)
  const interestName = options.find((s) => s.id === interest)?.name ?? t.unsure

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'sending') return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const digits = (data.phone ?? '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
    const email = (data.email ?? '').trim()
    const wrong: Bad = !name.trim() ? 'name' : reply === 'email' ? (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? null : 'email') : digits.length === 10 ? null : 'phone'
    setBad(wrong)
    if (wrong) {
      form.querySelector<HTMLInputElement>(`[name=${wrong}]`)?.focus()
      return
    }
    setState('sending')
    try {
      const contact = reply === 'email' ? { email } : { Phone: `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}` }
      const r = await fetch(leadForm.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: 'New website request', _template: 'table', _captcha: 'false', _honey: data._honey ?? '', Name: name.trim(), 'Contact by': leadFormText.en.replies[reply], ...contact, 'Interested in': interestName, Language: lang === 'es' ? 'Spanish' : 'English', Page: location.pathname }),
      })
      // FormSubmit contesta { success: "true" | "false" }; sin activar contesta "false": no se da por enviada.
      const sent = r.ok && String(((await r.json()) as { success?: unknown }).success) === 'true'
      if (sent) window.gtag?.('event', 'generate_lead')
      setState(sent ? 'ok' : 'error')
    } catch {
      setState('error')
    }
  }

  const err = (k: Exclude<Bad, null>, text: string) => bad === k && <span className="lead__err" id={`lead-${k}-e`}>{text}</span>
  const aria = (k: Exclude<Bad, null>) => ({ 'aria-invalid': bad === k, 'aria-describedby': bad === k ? `lead-${k}-e` : undefined })
  if (state === 'ok') return <div className="lead" id="callback" role="status"><h2>{t.okTitle}</h2><p>{t.ok}</p></div>
  return (
    <form className="lead" id="callback" onSubmit={submit} noValidate aria-labelledby="lead-h">
      <h2 id="lead-h">{t.title}</h2>
      <p>{t.lead}</p>
      <label>{t.name}<input name="name" autoComplete="name" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} {...aria('name')} />{err('name', t.badName)}</label>
      <fieldset>
        <legend>{t.reply}</legend>
        {REPLIES.map((r) => <label key={r}><input type="radio" name="reply" value={r} checked={reply === r} onChange={() => { setReply(r); setBad(null) }} /><span>{t.replies[r]}</span></label>)}
      </fieldset>
      {reply === 'email'
        ? <label key="email">{t.email}<input name="email" type="email" inputMode="email" autoComplete="email" maxLength={100} placeholder="name@email.com" {...aria('email')} />{err('email', t.badEmail)}</label>
        : <label key="phone">{t.phone}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="(702) 555-0123" {...aria('phone')} />{err('phone', t.badPhone)}</label>}
      <label>{t.service}
        <select name="service" value={interest} onChange={(e) => setInterest(e.target.value)}>
          {options.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          <option value="unsure">{t.unsure}</option>
        </select>
      </label>
      <input className="lead__hp" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
      {state === 'error' && <p className="lead__err" role="alert">{t.error} <a href={clinic.phone.href}>{clinic.phone.label}</a>.</p>}
      <p className="lead__small">{t.note} <Link href={hrefOf('privacy', lang)}>{t.privacy}</Link></p>
      <a className="lead__book lead__or" href={`${clinic.phone.href.replace('tel:', 'sms:')}?&body=${encodeURIComponent(t.msg(name.trim(), interestName))}`}>{t.or}</a>
      <a className="lead__book" href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer">{t.book}<span className="sr-only"> {t.newTab}</span></a>
    </form>
  )
}
