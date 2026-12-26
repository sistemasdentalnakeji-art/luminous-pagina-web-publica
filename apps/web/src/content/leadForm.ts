// Formulario corto «Request a callback» (26-12-2026). APAGADO en producción hasta que la clínica confirme:
//  · a dónde llegan las solicitudes y con qué servicio se envían (nombre + teléfono + tratamiento son datos de paciente: HIPAA)
//  · que el (702) 805-8688 recibe mensajes de texto → entonces smsEnabled = true
// Para ver la maqueta: VITE_LEAD_PREVIEW=1 npm run build
import type { L10n } from '@/lib/lang'

const preview = import.meta.env.VITE_LEAD_PREVIEW === '1'
export const leadForm = { enabled: preview, smsEnabled: preview, endpoint: '/api/lead' }

export const leadFormText: L10n<Record<'title' | 'lead' | 'name' | 'phone' | 'service' | 'reply' | 'byCall' | 'byText' | 'send' | 'sending' | 'consent' | 'okTitle' | 'ok' | 'error' | 'unsure' | 'badName' | 'badPhone' | 'cta' | 'book' | 'newTab', string>> = {
  en: {
    cta: 'Request a callback', book: 'Rather pick a time yourself? Book online', newTab: '(opens in a new tab)', title: 'Request a callback', lead: 'Leave your number and our team will contact you.',
    name: 'Your name', phone: 'Phone number', service: 'What are you interested in?', unsure: 'Not sure yet',
    reply: 'How should we contact you?', byCall: 'Call me', byText: 'Text me',
    send: 'Request my callback', sending: 'Sending…',
    consent: 'By sending this, you agree that Luminous Dental may contact you about your request. Please leave out medical details.',
    okTitle: 'Thank you!', ok: 'We received your request and will contact you during office hours.',
    error: 'We could not send your request. Please call us at', badName: 'Please enter your name.', badPhone: 'Please enter a 10-digit phone number.',
  },
  es: {
    cta: 'Pide que te llamemos', book: '¿Prefieres elegir la hora? Agenda en línea', newTab: '(se abre en una pestaña nueva)', title: 'Pide que te llamemos', lead: 'Deja tu número y nuestro equipo se comunica contigo.',
    name: 'Tu nombre', phone: 'Teléfono', service: '¿Qué te interesa?', unsure: 'Todavía no lo sé',
    reply: '¿Cómo te contactamos?', byCall: 'Llámenme', byText: 'Mensaje de texto',
    send: 'Pedir la llamada', sending: 'Enviando…',
    consent: 'Al enviar, aceptas que Luminous Dental se comunique contigo por tu solicitud. No escribas datos médicos.',
    okTitle: '¡Gracias!', ok: 'Recibimos tu solicitud y te contactaremos en horario de oficina.',
    error: 'No pudimos enviar tu solicitud. Llámanos al', badName: 'Escribe tu nombre.', badPhone: 'Escribe un teléfono de 10 dígitos.',
  },
}
