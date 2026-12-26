// Formulario corto de las páginas de Google Ads. Se muestra solo si leadForm.enabled. Sin campo libre: así nadie escribe datos médicos.
import { useState, type FormEvent } from 'react'
import { clinic } from '@/content/clinic'
import { leadForm, leadFormText } from '@/content/leadForm'
import { serviceHero } from '@/content/serviceHero'
import { servicesOf } from '@/content/services'
import { useLang } from '@/lib/lang'
import '@/styles/lead-form.css'

const sms = leadForm.mode === 'sms'
const smsNumber = clinic.phone.href.replace('tel:', '')

export function LeadForm({ service }: { service: string }) {
  const lang = useLang()
  const t = leadFormText[lang]
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [bad, setBad] = useState({ name: false, phone: false })
  const options = servicesOf(lang).filter((s) => s.id in serviceHero)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const name = data.name?.trim() ?? ''
    const digits = (data.phone ?? '').replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
    const next = { name: !name, phone: !sms && digits.length !== 10 }
    setBad(next)
    if (next.name || next.phone) {
      form.querySelector<HTMLInputElement>(next.name ? '[name=name]' : '[name=phone]')?.focus()
      return
    }
    if (sms) {
      const text = t.msg(name, options.find((s) => s.id === data.service)?.name ?? t.unsure, data.time)
      setMessage(text)
      setCopied(false)
      window.location.href = `sms:${smsNumber}?&body=${encodeURIComponent(text)}` // «?&» lo entienden iPhone y Android
      return
    }
    setState('sending')
    try {
      const r = await fetch(leadForm.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, phone: digits, lang, page: location.pathname }) })
      // Un sitio estático puede contestar 200 con HTML: solo cuenta como enviada si el servidor lo confirma.
      setState(r.ok && ((await r.json()) as { ok?: boolean }).ok === true ? 'ok' : 'error')
    } catch {
      setState('error')
    }
  }

  const book = <a className="lead__book" href={clinic.bookingUrl} target="_blank" rel="noopener noreferrer">{t.book}<span className="sr-only"> {t.newTab}</span></a>
  if (state === 'ok') return <div className="lead" id="callback" role="status"><h2>{t.okTitle}</h2><p>{t.ok}</p></div>
  return (
    <form className="lead" id="callback" onSubmit={submit} noValidate aria-labelledby="lead-h">
      <h2 id="lead-h">{message ? t.smsTitle : t.title}</h2>
      {message && (
        <div className="lead__sms" role="status">
          <p>{t.smsLead} <strong className="nw">{clinic.phone.label}</strong>:</p>
          <blockquote>{message}</blockquote>
          <button className="btn" type="button" onClick={() => navigator.clipboard?.writeText(message).then(() => setCopied(true), () => {})}>{copied ? t.copied : t.copy}</button>
          <button className="lead__edit" type="button" onClick={() => setMessage('')}>{t.back}</button>
        </div>
      )}
      <div className="lead__fields" hidden={Boolean(message)}>
        <p>{t.lead}</p>
        <label>{t.name}<input name="name" autoComplete="name" maxLength={60} aria-invalid={bad.name} aria-describedby={bad.name ? 'lead-name-e' : undefined} />{bad.name && <span className="lead__err" id="lead-name-e">{t.badName}</span>}</label>
        {!sms && <label>{t.phone}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="(702) 555-0123" aria-invalid={bad.phone} aria-describedby={bad.phone ? 'lead-phone-e' : undefined} />{bad.phone && <span className="lead__err" id="lead-phone-e">{t.badPhone}</span>}</label>}
        <label>{t.service}
          <select name="service" defaultValue={service}>
            {options.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            <option value="unsure">{t.unsure}</option>
          </select>
        </label>
        <label>{t.time}<select name="time">{t.times.map((x) => <option key={x}>{x}</option>)}</select></label>
        {!sms && <input className="lead__hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />}
        <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? t.sending : sms ? t.sendSms : t.sendApi}</button>
        {state === 'error' && <p className="lead__err" role="alert">{t.error} <a href={clinic.phone.href}>{clinic.phone.label}</a>.</p>}
        <p className="lead__small">{sms ? t.noteSms : t.noteApi}</p>
      </div>
      {book}
    </form>
  )
}
