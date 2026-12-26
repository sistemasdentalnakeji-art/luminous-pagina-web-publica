// Formulario corto de las páginas de Google Ads. Se muestra solo si leadForm.enabled (content/leadForm.ts). Sin campo libre: así nadie escribe datos médicos.
import { useState, type FormEvent } from 'react'
import { clinic } from '@/content/clinic'
import { leadForm, leadFormText } from '@/content/leadForm'
import { serviceHero } from '@/content/serviceHero'
import { servicesOf } from '@/content/services'
import { useLang } from '@/lib/lang'
import '@/styles/lead-form.css'

export function LeadForm({ service }: { service: string }) {
  const lang = useLang()
  const t = leadFormText[lang]
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [bad, setBad] = useState({ name: false, phone: false })
  const options = servicesOf(lang).filter((s) => s.id in serviceHero)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const digits = (data.phone ?? '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
    const next = { name: !data.name?.trim(), phone: digits.length !== 10 }
    setBad(next)
    if (next.name || next.phone) {
      form.querySelector<HTMLInputElement>(next.name ? '[name=name]' : '[name=phone]')?.focus()
      return
    }
    setState('sending')
    try {
      const r = await fetch(leadForm.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, phone: digits, lang, page: location.pathname }) })
      // Un sitio estático puede contestar 200 con HTML: solo cuenta como enviada si el servidor lo confirma.
      const ok = r.ok && ((await r.json()) as { ok?: boolean }).ok === true
      setState(ok ? 'ok' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'ok') return <div className="lead" id="callback" role="status"><h2>{t.okTitle}</h2><p>{t.ok}</p></div>
  return (
    <form className="lead" id="callback" onSubmit={submit} noValidate aria-labelledby="lead-h">
      <h2 id="lead-h">{t.title}</h2>
      <p>{t.lead}</p>
      <label>{t.name}<input name="name" autoComplete="name" maxLength={80} aria-invalid={bad.name} aria-describedby={bad.name ? 'lead-name-e' : undefined} />{bad.name && <span className="lead__err" id="lead-name-e">{t.badName}</span>}</label>
      <label>{t.phone}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="(702) 555-0123" aria-invalid={bad.phone} aria-describedby={bad.phone ? 'lead-phone-e' : undefined} />{bad.phone && <span className="lead__err" id="lead-phone-e">{t.badPhone}</span>}</label>
      <label>{t.service}
        <select name="service" defaultValue={service}>
          {options.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          <option value="unsure">{t.unsure}</option>
        </select>
      </label>
      {leadForm.smsEnabled && (
        <fieldset>
          <legend>{t.reply}</legend>
          <label><input type="radio" name="reply" value="call" defaultChecked /><span>{t.byCall}</span></label>
          <label><input type="radio" name="reply" value="text" /><span>{t.byText}</span></label>
        </fieldset>
      )}
      <input className="lead__hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
      {state === 'error' && <p className="lead__err" role="alert">{t.error} <a href={clinic.phone.href}>{clinic.phone.label}</a>.</p>}
      <p className="lead__small">{t.consent}</p>
      <a className="lead__book" href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer">{t.book}<span className="sr-only"> {t.newTab}</span></a>
    </form>
  )
}
