// Textos del hub de Beneficios (/en/benefits · /es/beneficios) y de la página de Convenios (/en/agreements · /es/convenios). Las páginas de Seguros y Financiamiento
// siguen leyendo content/insurers.ts y content/financing.ts. Todo texto nuevo es POR APROBAR. Sin datos de Dental Nakeji.
import type { IconName } from '@/components/Icon'
import type { RouteKey } from '@/config/routes'
import type { L10n } from '@/lib/lang'

interface Card { to: RouteKey; icon: IconName; title: string; text: string; cta: string }

const en = {
  hub: {
    title: 'Benefits',
    lead: 'We care about your budget, too. Check your insurance, look into financing, and see the partner benefits for our patients.',
    cardsLabel: 'Benefits',
    cards: [
      { to: 'insurance', icon: 'shield', title: 'Insurance', text: 'See the plans on our list and how our team checks your coverage with you before treatment.', cta: 'See insurance' },
      { to: 'financing', icon: 'card', title: 'Financing', text: 'Meet the financing companies on our list and see how each one works at our office.', cta: 'See financing' },
      { to: 'agreements', icon: 'star', title: 'Agreements', text: 'Partner benefits for our patients, including SAHARA Las Vegas for guests visiting from out of town.', cta: 'See agreements' },
    ] as Card[],
  },
  agreements: {
    lead: 'Partner benefits for patients of Luminous Dental.',
    name: 'SAHARA Las Vegas',
  },
  // Puntos del encabezado (sin cifras; POR APROBAR)
  points: [
    { icon: 'shield', title: 'Coverage, explained', text: 'We go over your insurance plan with you before treatment.' },
    { icon: 'card', title: 'Ways to pay', text: 'Apply with a financing company and plan your care around your budget.' },
    { icon: 'star', title: 'Partner benefits', text: 'Benefits for our patients, like our partnership with SAHARA Las Vegas.' },
  ] as { icon: IconName; title: string; text: string }[],
  how: 'How it works',
  hubSteps: [
    { title: 'Pick a benefit', text: 'Start with insurance, financing, or our partner benefit, whichever fits you best.' },
    { title: 'Talk with our team', text: 'Call or text us. We\'ll go over your plan or your options with you before any treatment.' },
    { title: 'Book your visit', text: 'Choose a day and time on our online booking page.' },
  ],
  financingSteps: [
    { title: 'Ask our team', text: 'Let us know you\'re interested in financing, and we\'ll point you to the right company.' },
    { title: 'Apply with the company', text: 'The financing company reviews your application and decides on approval and terms.' },
    { title: 'Schedule your treatment', text: 'Once you know your options, we plan your visit together.' },
  ],
}
const es: typeof en = {
  hub: {
    title: 'Beneficios',
    lead: 'Cuidar tu sonrisa también es cuidar tu bolsillo. Revisa tu seguro, conoce el financiamiento y mira los convenios para nuestros pacientes.',
    cardsLabel: 'Beneficios',
    cards: [
      { to: 'insurance', icon: 'shield', title: 'Seguros', text: 'Mira los planes de nuestra lista y cómo nuestro equipo revisa tu cobertura contigo antes del tratamiento.', cta: 'Ver seguros' },
      { to: 'financing', icon: 'card', title: 'Financiamiento', text: 'Conoce las empresas de financiamiento de nuestra lista y cómo funciona cada una en nuestro consultorio.', cta: 'Ver financiamiento' },
      { to: 'agreements', icon: 'star', title: 'Convenios', text: 'Convenios para nuestros pacientes, incluido SAHARA Las Vegas para quienes nos visitan de fuera de la ciudad.', cta: 'Ver convenios' },
    ],
  },
  agreements: {
    lead: 'Convenios para los pacientes de Luminous Dental.',
    name: 'SAHARA Las Vegas',
  },
  points: [
    { icon: 'shield', title: 'Tu cobertura, explicada', text: 'Revisamos contigo tu plan de seguro antes del tratamiento.' },
    { icon: 'card', title: 'Formas de pago', text: 'Solicita con una empresa de financiamiento y planea tu atención según tu presupuesto.' },
    { icon: 'star', title: 'Beneficios de convenio', text: 'Beneficios para nuestros pacientes, como el convenio con SAHARA Las Vegas.' },
  ],
  how: 'Cómo funciona',
  hubSteps: [
    { title: 'Elige un beneficio', text: 'Empieza por seguros, financiamiento o convenios, lo que más te convenga.' },
    { title: 'Habla con nuestro equipo', text: 'Llámanos o escríbenos. Revisamos contigo tu plan o tus opciones antes de cualquier tratamiento.' },
    { title: 'Reserva tu visita', text: 'Elige un día y una hora en nuestra página de reservas en línea.' },
  ],
  financingSteps: [
    { title: 'Pregunta a nuestro equipo', text: 'Dinos que te interesa el financiamiento y te orientamos sobre la empresa que te conviene.' },
    { title: 'Solicítalo con la empresa', text: 'La empresa de financiamiento revisa tu solicitud y decide la aprobación y las condiciones.' },
    { title: 'Agenda tu tratamiento', text: 'Cuando conozcas tus opciones, planeamos tu visita juntos.' },
  ],
}
export const benefitsHubText: L10n<typeof en> = { en, es }
