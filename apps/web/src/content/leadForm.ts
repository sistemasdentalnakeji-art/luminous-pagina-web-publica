// Formulario corto de las páginas de Google Ads (26-12-2026). Textos NUEVOS, POR APROBAR.
// mode 'sms': no hay servidor ni datos guardados; arma un mensaje y abre la app de mensajes del visitante. FALTA confirmar que (702) 805-8688 recibe y contesta SMS.
// mode 'api': manda a `endpoint`. Solo cuando la clínica elija un servicio con BAA (nombre + teléfono + tratamiento pueden ser datos de paciente: HIPAA) y diga quién recibe.
import { clinic } from '@/content/clinic'

export const leadForm = {
  enabled: import.meta.env.VITE_LEAD_PREVIEW === '1',
  mode: 'sms' as 'sms' | 'api',
  endpoint: '/api/lead',
}

export const leadFormText = {
  en: {
    cta: 'Request a callback', title: 'Request a callback', lead: 'Tell us what you need and we will get back to you.',
    name: 'Your name', phone: 'Phone number', service: 'What are you interested in?', unsure: 'Not sure yet', time: 'Best time to reach you',
    times: ['Any time', 'Morning', 'Afternoon', 'Evening'],
    sendSms: 'Send by text message', sendApi: 'Request my callback', sending: 'Sending…',
    noteSms: 'Your messages app opens with the text ready. Nothing is saved on this website. Please leave out medical details.',
    noteApi: 'By sending this, you agree that Luminous Dental may contact you about your request. Please leave out medical details.',
    badName: 'Please enter your name.', badPhone: 'Please enter a 10-digit phone number.', error: 'We could not send your request. Please call us at',
    okTitle: 'Thank you', ok: 'We received your request and will contact you.',
    smsTitle: 'Your message is ready', smsLead: 'If your messages app did not open, text this to', copy: 'Copy message', copied: 'Copied', back: 'Edit',
    book: 'Rather pick a time yourself? Book online', newTab: '(opens in a new tab)',
    msg: (n: string, s: string, t: string) => `Hi ${clinic.name}, I'm ${n}. I'm interested in: ${s}. Please call or text me back. Best time: ${t}.`,
  },
  es: {
    cta: 'Pide que te llamemos', title: 'Pide que te llamemos', lead: 'Dinos qué necesitas y nos comunicamos contigo.',
    name: 'Tu nombre', phone: 'Teléfono', service: '¿Qué te interesa?', unsure: 'Aún no sé', time: 'Mejor hora para contactarte',
    times: ['A cualquier hora', 'Mañana', 'Tarde', 'Noche'],
    sendSms: 'Enviar por mensaje de texto', sendApi: 'Pedir la llamada', sending: 'Enviando…',
    noteSms: 'Se abre tu app de mensajes con el texto listo. Este sitio no guarda nada. No escribas datos médicos.',
    noteApi: 'Al enviar, aceptas que Luminous Dental se comunique contigo por tu solicitud. No escribas datos médicos.',
    badName: 'Escribe tu nombre.', badPhone: 'Escribe un teléfono de 10 dígitos.', error: 'No pudimos enviar tu solicitud. Llámanos al',
    okTitle: 'Gracias', ok: 'Recibimos tu solicitud y nos comunicaremos contigo.',
    smsTitle: 'Tu mensaje está listo', smsLead: 'Si no se abrió tu app de mensajes, manda este texto al', copy: 'Copiar mensaje', copied: 'Copiado', back: 'Editar',
    book: '¿Prefieres elegir la hora? Agenda en línea', newTab: '(se abre en una pestaña nueva)',
    msg: (n: string, s: string, t: string) => `Hola ${clinic.name}, soy ${n}. Me interesa: ${s}. Por favor llámenme o escríbanme. Mejor hora: ${t}.`,
  },
}
