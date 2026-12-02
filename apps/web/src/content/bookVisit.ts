// Sección «Book your visit» (components/BookVisit.tsx), en dos idiomas: título, frase y los dos botones.
// Sin formulario (dueña, r8b), sin calendario ni estado «abierto/cerrado». Teléfono y agenda salen de content/clinic.ts. r23 (30-11): sin seguros ni financiamiento.
import type { L10n } from '@/lib/lang'

const en = {
  id: 'appointment', // se conserva para que /contact#appointment y la barra del celular sigan encontrando la sección
  heading: 'Book your visit',
  accent: 'visit',
  text: 'Pick your service and a time that works for you on our online booking page.',
  cta: 'Book online',
  newTab: '(opens in a new tab)',
  callPrefix: 'Call', // + teléfono: la alternativa a reservar en línea
}

const es: typeof en = {
  id: 'appointment',
  heading: 'Reserva tu visita',
  accent: 'visita',
  text: 'Elige tu servicio y el horario que más te convenga en nuestra página de reservas en línea.',
  cta: 'Reserva en línea',
  newTab: '(se abre en una pestaña nueva)',
  callPrefix: 'Llama',
}

export const bookVisitText: L10n<typeof en> = { en, es }
