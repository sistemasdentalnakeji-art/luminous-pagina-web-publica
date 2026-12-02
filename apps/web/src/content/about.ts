import { clinic, clinicText } from '@/content/clinic'
import { financers } from '@/content/financing'
import type { L10n, Lang } from '@/lib/lang'

// r18-G (28-11-2026): rediseño. Orden: héroe, creemos, valores, de un vistazo, historia (oculta) y equipo (r20: se quitaron visítanos, seguros y cierre).
// About rehecha por tercera vez (26-11-2026, ronda 3, Diseñador UI-UX 2): héroe editorial con la frase aprobada y la foto del Dr. Hahn, fila de datos reales,
// una creencia en grande, tres valores con presencia y cierre con botón a cita. Textos nuevos POR APROBAR.
// Regla: lo que aún no está confirmado se omite (la página NO escribe «POR CONFIRMAR»). Para que crezca, añade un elemento al arreglo en los dos idiomas.
// POR CONFIRMAR: cómo y cuándo empezó la clínica (año, fundador), misión y visión escritas por la clínica, más integrantes del equipo y sus fotos, años de la clínica,
// y si la lista de 24 aseguradoras aplica a Luminous (por eso la fila de datos habla de financiamiento y NO cuenta aseguradoras).

// Trazos de los íconos (viewBox 24, línea).
const tooth = ['M7 4c-2 0-3.5 1.6-3.5 4 0 2 1 3 1.5 5s.7 7 2.5 7c1.5 0 1.5-4 4.5-4s3 4 4.5 4c1.8 0 2-5 2.5-7s1.5-3 1.5-5c0-2.4-1.5-4-3.5-4-2 0-3 1-5 1S9 4 7 4z']
const heart = ['M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z']
const house = ['M3 11l9-7 9 7v9H3zM10 20v-6h4v6']

export type Icon = readonly string[]

const en = {
  pill: 'About us',
  title: ['Your teeth should', 'last a lifetime.'],
  lead: 'A general and cosmetic dental office in Las Vegas, focused on helping you keep your natural teeth.',
  experience: 'Experience', years: '4 years', training: 'Training', school: 'UNLV', language: 'Language',
  photoAlt: 'Dr. Christian Hahn, general dentist, in a white coat',
  factsLabel: 'Luminous Dental at a glance',
  emergencyLabel: 'dental emergencies, any day, any hour',
  cityLabel: 'Open in Google Maps',
  financeLabel: 'financing partners, plus help checking your insurance',
  believe: 'What we believe',
  believeText: 'Nothing works quite like your natural teeth. That\'s why every plan starts with helping you keep them as long as possible.',
  valuesHeading: 'What we stand for',
  values: ['We help you keep your own teeth', 'Care that puts you at ease', 'Your dental care, all in one office'],
  newTab: '(opens in a new tab)',
  // r18-G: textos de la maqueta aprobada; lo demás sale de clinic.ts.
  historyHeading: 'How we started',
  teamHeading: 'Our team',
  teamIntro: 'Meet the team that welcomes and cares for you at Luminous Dental.',
}
const es: typeof en = {
  pill: 'Nosotros',
  title: ['Tus dientes deben', 'durar toda la vida.'],
  lead: 'Un consultorio dental general y estético en Las Vegas, pensado para conservar tus dientes naturales.',
  experience: 'Experiencia', years: '4 años', training: 'Formación', school: 'UNLV', language: 'Idioma',
  photoAlt: 'El Dr. Christian Hahn, dentista general, con bata blanca',
  factsLabel: 'Luminous Dental de un vistazo',
  emergencyLabel: 'emergencias dentales, cualquier día, a cualquier hora',
  cityLabel: 'Abrir en Google Maps',
  financeLabel: 'aliados de financiamiento, y te ayudamos a revisar tu seguro',
  believe: 'Lo que creemos',
  believeText: 'Nada funciona como tus dientes naturales. Por eso, en cada plan, lo primero es ayudarte a conservarlos el mayor tiempo posible.',
  valuesHeading: 'Lo que nos importa',
  values: ['Te ayudamos a conservar tus propios dientes', 'Atención en la que te sientes en confianza', 'Tu atención dental, en un solo consultorio'],
  newTab: '(se abre en una pestaña nueva)',
  historyHeading: 'Cómo empezamos',
  teamHeading: 'Nuestro equipo',
  teamIntro: 'Conoce al equipo que te recibe y te atiende en Luminous Dental.',
}

const make = (lang: Lang) => {
  const w = ({ en, es } as const)[lang], doc = clinicText[lang].doctor
  return {
    pill: w.pill,
    title: w.title,
    lead: w.lead,
    newTab: w.newTab,
    doctor: {
      name: clinic.doctor.name,
      role: doc.role,
      bio: doc.bio,
      photo: { src: 'dr-hahn.jpg', alt: w.photoAlt, width: 734, height: 737 },
      facts: [
        { label: w.experience, value: w.years },
        { label: w.training, value: w.school },
        { label: w.language, value: doc.languages.join(', ') },
      ],
    },
    // Fila de datos reales: cada valor sale de clinic.ts / financing.ts. `href` solo en la ciudad (abre el mapa).
    factsLabel: w.factsLabel,
    facts: [
      { value: '24/7', label: w.emergencyLabel, href: null as string | null, sr: '' },
      { value: clinic.address.city, label: `${clinic.address.street}, ${clinic.address.state}`, href: clinic.mapsUrl as string | null, sr: w.cityLabel },
      { value: String(financers.length), label: w.financeLabel, href: null as string | null, sr: '' },
    ],
    believe: { heading: w.believe, text: w.believeText },
    values: { heading: w.valuesHeading, items: w.values.map((title, n) => ({ title, icon: ([tooth, heart, house] as Icon[])[n] })) },
    // POR CONFIRMAR: cómo y cuándo empezó la clínica. Mientras 'text' esté vacío, la sección «Cómo empezamos» NO se muestra.
    history: { heading: w.historyHeading, text: '' },
    // Equipo: solo el Dr. Hahn. POR CONFIRMAR: más integrantes (nombre, cargo y foto); al tenerlos, súmalos a este arreglo.
    team: { heading: w.teamHeading, intro: w.teamIntro },
  }
}

export const about: L10n<ReturnType<typeof make>> = { en: make('en'), es: make('es') }
