// Formulario corto de las páginas de Google Ads (26-12-2026). Textos NUEVOS, POR APROBAR.
// Envío principal: FormSubmit (servicio externo, elegido por el equipo) → correo de la clínica. Hay que activarlo una vez desde ese correo.
// FormSubmit no firma BAA: por eso se pide lo mínimo y no hay campo libre. Si la clínica quiere un servicio con BAA, se cambia `endpoint` aquí y en la CSP de vercel.json.
// Al activarse, FormSubmit manda un alias: conviene poner ese alias en vez del correo para que no quede a la vista.
// Alternativa: enlace que arma un SMS a (702) 805-8688 (no pasa por ningún servidor).
import { clinic } from '@/content/clinic'

export type Reply = 'call' | 'text' | 'email'

export const leadForm = {
  enabled: true,
  endpoint: 'https://formsubmit.co/ajax/contact.luminousdent@gmail.com',
}

export const leadFormText = {
  en: {
    cta: 'Request a callback', title: 'Request a callback', lead: 'Leave your contact and we will get back to you.',
    name: 'Your name', service: 'What are you interested in?', unsure: 'Not sure yet',
    reply: 'How should we contact you?', replies: { call: 'Call', text: 'Text', email: 'Email' } as Record<Reply, string>,
    phone: 'Phone number', email: 'Email address',
    send: 'Send my request', sending: 'Sending…', or: 'Or send it by text message',
    note: 'By sending this, you agree that Luminous Dental may contact you about your request. Please leave out medical details.', privacy: 'Privacy Policy',
    badName: 'Please enter your name.', badPhone: 'Please enter a 10-digit phone number.', badEmail: 'Please enter a valid email address.',
    error: 'We could not send your request. Please call us at',
    okTitle: 'Request sent', ok: 'Thank you. We will contact you during office hours.',
    book: 'Rather pick a time yourself? Book online', newTab: '(opens in a new tab)',
    msg: (n: string, s: string) => `Hi ${clinic.name}, I'm ${n || '…'}. I'm interested in: ${s}. Please contact me.`,
  },
  es: {
    cta: 'Pide que te llamemos', title: 'Pide que te llamemos', lead: 'Deja tu contacto y nos comunicamos contigo.',
    name: 'Tu nombre', service: '¿Qué te interesa?', unsure: 'Aún no sé',
    reply: '¿Cómo te contactamos?', replies: { call: 'Llamada', text: 'SMS', email: 'Correo' } as Record<Reply, string>,
    phone: 'Teléfono', email: 'Correo electrónico',
    send: 'Enviar mi solicitud', sending: 'Enviando…', or: 'O envíala por mensaje de texto',
    note: 'Al enviar, aceptas que Luminous Dental se comunique contigo por tu solicitud. No escribas datos médicos.', privacy: 'Política de privacidad',
    badName: 'Escribe tu nombre.', badPhone: 'Escribe un teléfono de 10 dígitos.', badEmail: 'Escribe un correo válido.',
    error: 'No pudimos enviar tu solicitud. Llámanos al',
    okTitle: 'Solicitud enviada', ok: 'Gracias. Te contactaremos en horario de oficina.',
    book: '¿Prefieres elegir la hora? Agenda en línea', newTab: '(se abre en una pestaña nueva)',
    msg: (n: string, s: string) => `Hola ${clinic.name}, soy ${n || '…'}. Me interesa: ${s}. Por favor contáctenme.`,
  },
}
