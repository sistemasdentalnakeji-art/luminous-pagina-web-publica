// Texto de la página de inicio, del menú y del pie de Luminous Dental, en dos idiomas: `home.en` y `home.es` (L10n, con la misma forma; useLang() elige el lado). Solo datos: sin componentes ni estilos.
// Enlaces internos: no se escribe el path; se pone la clave de la ruta (`to: 'about'`, más `hash` si lleva ancla) y el componente la resuelve con hrefOf(to, lang) (config/routes.ts). Enlaces externos: `href`.
// Regla: cada dato viene de https://luminousdentallv.com (revisado el 2026-11-17) o dice POR CONFIRMAR. El español (26-11) es traducción nueva, de tú, POR APROBAR.
// No se muestra a propósito: calificación de Google, precios, ofertas, «40 years», «top-rated», «free consultation». El horario y las emergencias 24/7 salen de content/clinic.ts (dueña, 25-11).

import type { IconName } from '@/components/Icon'
import type { RouteKey } from '@/config/routes'
import { clinic } from '@/content/clinic'
import type { L10n } from '@/lib/lang'

const tel = clinic.phone.label // el único lugar donde se escribe el número (content/clinic.ts)

/** Enlace interno por clave de ruta (con ancla opcional) o enlace externo. */
export type Target = { label: string; to: RouteKey; hash?: string } | { label: string; href: string }
type NavItem =
  | { label: string; to: RouteKey; menu?: boolean }
  // Submenú. Con `to` + `overview` (Benefits) la etiqueta lleva a la página principal desde un botón al pie del panel.
  | { label: string; id: string; to: RouteKey; overview: string; items: { label: string; to: RouteKey; icon: IconName }[] }
  | { label: string; items: { label: string; to: RouteKey; icon: IconName }[] }

const en = {
  seo: {
    title: 'Luminous Dental | General & Cosmetic Dentist in Las Vegas', // 57 caracteres
    description:
      "Luminous Dental in Las Vegas: general, cosmetic and orthodontic dental care with Dr. Christian Hahn. Request an appointment today.", // 130 caracteres
  },

  // 1. Encabezado y menú
  header: {
    skipLink: 'Skip to main content',
    // Mismo orden que el menú de Dental Nakeji (mismo dueño). «Services» abre un panel con todos los servicios.
    nav: [
      { label: 'Home', to: 'home' },
      { label: 'Services', to: 'services', menu: true },
      { label: 'Benefits', id: 'benefits', to: 'benefits', overview: 'View all benefits', items: [
        { label: 'Insurance', to: 'insurance', icon: 'shield' },
        { label: 'Financing', to: 'financing', icon: 'card' },
        { label: 'Agreements', to: 'agreements', icon: 'users' },
      ] },
      { label: 'Contact', to: 'contact' },
      { label: 'About', to: 'about' },
      { label: 'FAQ', to: 'faq' },
      // «More»: submenú con lo que no cabe en la barra (icono = nombre de components/Icon.tsx).
      { label: 'More', items: [
        { label: 'Blog', to: 'blog', icon: 'book' },
        { label: 'Terms and Conditions', to: 'terms', icon: 'document' },
        { label: 'Privacy Policy', to: 'privacy', icon: 'lock' },
      ] },
    ] as NavItem[],
    servicesOverview: 'View all services',
    cta: { label: 'Request an appointment', href: clinic.bookingUrl },
    phone: { label: `Call or text ${tel}`, href: clinic.phone.href },
  },

  // 2. Portada (hero)
  hero: {
    // CAMBIO PEDIDO POR LA DUEÑA (20-11-2026): titular del archivo «Luminous Dental - Smile Makeover.html». Reemplaza al aprobado en «Sí 1»
    // («Your teeth should last a lifetime»); el dueño lo debe confirmar. Si no lo confirma, volver a ese titular.
    // 26-11 (B1): titular nuevo (Las Vegas, emergencias 24/7, servicios reales). POR APROBAR; el anterior era «A smile that feels more like you.»
    pill: 'Las Vegas · Emergencies 24/7',
    lines: ['Las Vegas dentists', 'committed to'], // primeras líneas del titular
    emphasis: "your health.", // última línea, en cursiva con el color de acento
    support: 'Our team brings 35 years of experience to every smile in Las Vegas. Dental emergency? Call us any time, day or night.',
    primaryCta: { label: 'Book your appointment', href: clinic.bookingUrl },
    secondaryCta: { label: `Call or text ${tel}`, href: clinic.phone.href },
    // POR CONFIRMAR: «Free virtual consultation» (no existe en clinic.ts) y el texto «start the conversation from home». No se muestran.
  },

  // 2b. Sección estrella (components/FamilyCare.tsx): cómo es tu visita, en 4 pasos con datos reales. Textos NUEVOS, POR APROBAR.
  visit: {
    heading: 'Why patients choose Luminous Dental',
    accent: 'choose',
    steps: [
      { title: 'Emergencies 24/7', text: `We see dental emergencies any day, at any hour. Call or text ${tel} before you come in.` },
      { title: '35 years of experience', text: 'Checkups and cleanings, veneers, implants, Invisalign and braces, from a team with 35 years of experience.' },
      { title: 'Insurance', text: 'Look for your plan among the 24 on our list. Call or text us and we will go over it with you.' },
      { title: 'Financing', text: 'Spread the cost of your care over time with Sunbit, Cherry, PlexPay or iCreditWorks. Each company sets its own approval and terms.' },
    ],
  },

  // 3. Servicios en 3 grupos (id = ancla en la página de servicios)
  services: {
    heading: 'Everyday dental care you can count on',
    accent: 'count on',
    groups: [
      {
        id: 'general', name: 'General Dentistry',
        line: 'Checkups, cleanings, fillings and preventive care to keep your smile healthy at every stage of life.',
      },
      {
        id: 'cosmetic', name: 'Cosmetic Dentistry',
        line: 'Veneers, crowns, bonding, implants, All-on-4 and All-on-6, and whitening to improve how your smile looks and works.',
      },
      {
        id: 'orthodontics', name: 'Orthodontics',
        line: 'Invisalign and braces for a straighter smile and a better bite, for teens and adults.',
      },
    ],
  },

  // 5. Doctor
  doctor: {
    heading: 'Meet Dr. Christian Hahn',
    // NUEVO, para aprobación: empieza con «He is» para no repetir el nombre bajo el título (solo en la página About).
    text: 'He is a general dentist with 4 years of experience. He completed his dental training at the University of Nevada, Las Vegas. He is committed to delivering quality care and a comfortable experience for his patients.',
    language: 'Language: English',
    photoAlt: 'Dr. Christian Hahn, general dentist, in a white coat',
  },

  // 8. Seguros y pacientes de fuera de la ciudad (las reseñas están en content/reviews.ts)
  coverage: {
    insurance: {
      heading: 'U.S. dental insurance',
    },
    outOfTown: {
      heading: 'Coming from out of town?',
      accent: 'out of town?',
      text: "We've partnered with SAHARA Las Vegas to offer exclusive benefits for our patients.",
      cta: {
        label: 'See SAHARA Las Vegas benefits',
        href: clinic.outOfTownUrl,
      },
    },
  },

  // 9. Convenios del inicio (components/Agreements.tsx; reemplaza el bloque de seguros). El dato de SAHARA sale de coverage.outOfTown. Textos NUEVOS, POR APROBAR.
  // El formulario corto (components/LeadForm.tsx) tiene sus textos en content/form.ts.
  agreements: {
    heading: 'Partner benefits for our patients',
    accent: 'patients',
    lead: 'Beyond insurance, we work with partners so you get more out of your visit.',
    partner: 'SAHARA Las Vegas',
    more: { label: 'See all partner benefits', to: 'agreements' as const },
  },

  // 10. Pie de página
  footer: {
    contactHeading: 'Contact',
    address: '1212 S Maryland Pkwy, Las Vegas, NV 89104',
    phone: { label: tel, href: clinic.phone.href },
    email: { label: 'info@luminousdentallv.com', href: 'mailto:info@luminousdentallv.com' },
    social: [
      { label: 'Instagram', href: 'https://www.instagram.com/luminousdentalvegas' },
      { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61554688456073' },
    ],
    // Columnas como el pie de Dental Nakeji. Privacy Policy y Terms se suman cuando sus páginas tengan contenido real.
    servicesHeading: 'Services',
    services: ['porcelain-veneers-and-crowns', 'dental-implants', 'invisalign-and-braces', 'teeth-whitening'], // ids de servicio (content/services.ts)
    benefitsHeading: 'Benefits',
    benefits: [
      { label: 'Insurance', to: 'insurance' },
      { label: 'Financing', to: 'financing' },
      { label: 'Agreements', to: 'agreements' },
    ] as Target[],
    clinicHeading: 'Clinic',
    links: [
      { label: 'About', to: 'about' },
      { label: 'FAQ', to: 'faq' },
      { label: 'Blog', to: 'blog' },
      { label: 'Contact', to: 'contact' },
    ] as Target[],
    legalHeading: 'Legal',
    legalLinks: [
      { label: 'Terms and Conditions', to: 'terms' },
      { label: 'Privacy Policy', to: 'privacy' },
    ] as Target[],
    emergencyLine: 'Emergencies 24/7',
    request: { label: 'Request an appointment', href: clinic.bookingUrl },
    legal: 'Luminous Dental, Las Vegas. All rights reserved.', // el componente agrega el año
    note: 'Individual results may vary.',
    // NUEVO, para aprobación: detiene toda animación decorativa de la página (WCAG 2.2.2).
    motion: { pause: 'Pause animations', play: 'Resume animations' },
  },
}

const es: typeof en = {
  seo: {
    title: 'Luminous Dental | Dentista general y estético en Las Vegas',
    description:
      'Luminous Dental en Las Vegas: atención dental general, estética y de ortodoncia con el Dr. Christian Hahn. Solicita tu cita hoy.',
  },

  header: {
    skipLink: 'Saltar al contenido principal',
    nav: [
      { label: 'Inicio', to: 'home' },
      { label: 'Servicios', to: 'services', menu: true },
      { label: 'Beneficios', id: 'benefits', to: 'benefits', overview: 'Ver todos los beneficios', items: [
        { label: 'Seguros', to: 'insurance', icon: 'shield' },
        { label: 'Financiamiento', to: 'financing', icon: 'card' },
        { label: 'Convenios', to: 'agreements', icon: 'users' },
      ] },
      { label: 'Contacto', to: 'contact' },
      { label: 'Nosotros', to: 'about' },
      { label: 'Preguntas frecuentes', to: 'faq' },
      { label: 'Más', items: [
        { label: 'Blog', to: 'blog', icon: 'book' },
        { label: 'Términos y condiciones', to: 'terms', icon: 'document' },
        { label: 'Aviso de privacidad', to: 'privacy', icon: 'lock' },
      ] },
    ],
    servicesOverview: 'Ver todos los servicios',
    cta: { label: 'Solicita tu cita', href: clinic.bookingUrl },
    phone: { label: `Llama o escribe al ${tel}`, href: clinic.phone.href },
  },

  hero: {
    pill: 'Las Vegas · Emergencias 24/7',
    lines: ['Dentistas en Las Vegas', 'comprometidos'],
    emphasis: 'con tu salud.',
    support: 'Nuestro equipo pone 35 años de experiencia al servicio de cada sonrisa en Las Vegas. ¿Emergencia dental? Llámanos a cualquier hora, de día o de noche.',
    primaryCta: { label: 'Reserva tu cita', href: clinic.bookingUrl },
    secondaryCta: { label: `Llama o escribe al ${tel}`, href: clinic.phone.href },
  },

  visit: {
    heading: 'Por qué los pacientes eligen Luminous Dental',
    accent: 'eligen',
    steps: [
      { title: 'Emergencias 24/7', text: `Atendemos emergencias dentales cualquier día, a cualquier hora. Llama o escribe al ${tel} antes de venir.` },
      { title: '35 años de experiencia', text: 'Revisiones y limpiezas, carillas, implantes, Invisalign y brackets, con un equipo de 35 años de experiencia.' },
      { title: 'Seguros', text: 'Busca tu plan entre los 24 de nuestra lista. Llámanos o escríbenos y lo revisamos contigo.' },
      { title: 'Financiamiento', text: 'Paga tu atención a plazos con Sunbit, Cherry, PlexPay o iCreditWorks. Cada empresa define su aprobación y sus condiciones.' },
    ],
  },

  services: {
    heading: 'Atención dental de todos los días, en la que puedes confiar',
    accent: 'confiar',
    groups: [
      {
        id: 'general', name: 'Odontología general',
        line: 'Revisiones, limpiezas, empastes y cuidado preventivo para mantener sana tu sonrisa en cada etapa de la vida.',
      },
      {
        id: 'cosmetic', name: 'Odontología estética',
        line: 'Carillas, coronas, bonding, implantes, All-on-4 y All-on-6, y blanqueamiento para mejorar cómo se ve y funciona tu sonrisa.',
      },
      {
        id: 'orthodontics', name: 'Ortodoncia',
        line: 'Invisalign y brackets para una sonrisa más recta y una mejor mordida, para adolescentes y adultos.',
      },
    ],
  },

  doctor: {
    heading: 'Conoce al Dr. Christian Hahn',
    text: 'Es dentista general con 4 años de experiencia. Realizó su formación dental en la Universidad de Nevada, Las Vegas. Se compromete a ofrecer atención de calidad y una experiencia cómoda a sus pacientes.',
    language: 'Idioma: inglés',
    photoAlt: 'El Dr. Christian Hahn, dentista general, con bata blanca',
  },

  coverage: {
    insurance: {
      heading: 'Aseguranzas americanas',
    },
    outOfTown: {
      heading: '¿Vienes de fuera de la ciudad?',
      accent: 'ciudad?',
      text: 'Nos asociamos con SAHARA Las Vegas para ofrecer beneficios exclusivos a nuestros pacientes.',
      cta: {
        label: 'Ver los beneficios de SAHARA Las Vegas',
        href: clinic.outOfTownUrl,
      },
    },
  },

  agreements: {
    heading: 'Convenios para nuestros pacientes',
    accent: 'pacientes',
    lead: 'Además de tu seguro, trabajamos con aliados para que aproveches más tu visita.',
    partner: 'SAHARA Las Vegas',
    more: { label: 'Ver todos los convenios', to: 'agreements' as const },
  },

  footer: {
    contactHeading: 'Contacto',
    address: '1212 S Maryland Pkwy, Las Vegas, NV 89104',
    phone: { label: tel, href: clinic.phone.href },
    email: { label: 'info@luminousdentallv.com', href: 'mailto:info@luminousdentallv.com' },
    social: [
      { label: 'Instagram', href: 'https://www.instagram.com/luminousdentalvegas' },
      { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61554688456073' },
    ],
    servicesHeading: 'Servicios',
    services: ['porcelain-veneers-and-crowns', 'dental-implants', 'invisalign-and-braces', 'teeth-whitening'],
    benefitsHeading: 'Beneficios',
    benefits: [
      { label: 'Seguros', to: 'insurance' },
      { label: 'Financiamiento', to: 'financing' },
      { label: 'Convenios', to: 'agreements' },
    ],
    clinicHeading: 'Clínica',
    links: [
      { label: 'Nosotros', to: 'about' },
      { label: 'Preguntas frecuentes', to: 'faq' },
      { label: 'Blog', to: 'blog' },
      { label: 'Contacto', to: 'contact' },
    ],
    legalHeading: 'Legal',
    legalLinks: [
      { label: 'Términos y condiciones', to: 'terms' },
      { label: 'Aviso de privacidad', to: 'privacy' },
    ],
    emergencyLine: 'Emergencias 24/7',
    request: { label: 'Solicita tu cita', href: clinic.bookingUrl },
    legal: 'Luminous Dental, Las Vegas. Todos los derechos reservados.',
    note: 'Los resultados varían de una persona a otra.',
    motion: { pause: 'Pausar animaciones', play: 'Reanudar animaciones' },
  },
}

export const home: L10n<typeof en> = { en, es }

/*
 * FUENTES: qué frase salió de qué página oficial (luminousdentallv.com, revisado el 2026-11-17)
 *
 * Aprobado por el dueño: titular «Your teeth should last a lifetime»; un solo botón
 *   «Request an appointment»; «Call or text (702) 805-8688».
 * Home (/), pie y portada: «Your teeth should last a lifetime.» / «Nothing can truly replace the function of your
 *   natural teeth, so preserving them for as long as possible is our priority.» -> hero.support, why.points[0], footer.tagline.
 *   Bloque de contacto «Request an Appointment Today»; bloque SAHARA «Coming from out of town?» / «...partnered with SAHARA Las Vegas
 *   to offer exclusive benefits for our patients.» -> coverage.outOfTown.
 * Bloques de servicios de la home (/): «Comprehensive dental care for the whole family.» «From routine checkups and professional cleanings
 *   to fillings and preventive treatments, we help keep your smile healthy at every stage of life.» -> services.groups[0].
 *   «Achieve a straighter, healthier smile... improve your smile, bite, and confidence... for teens and adults (el texto oficial dice también children; la dueña lo quitó el 25-11).»
 *   -> services.groups[2] (el texto de ortodoncia es POR CONFIRMAR en el mapa; falta la página oficial).
 *   Blanqueamiento, carillas («natural-looking veneers»), resinas, coronas e implantes -> services.groups[1] y smile.text
 *   (también /porcelain-veneers-crowns/, /cosmetic-bonding/, /dental-implants/, /teeth-whitening/ como figuran en clinic.ts).
 * /about-us/: «Our team is dedicated to providing personalized, comfortable, and high-quality dental care for every patient.»
 *   -> why.points[1]. «Nothing can truly replace...» -> why.points[0].
 * /insurance-financing/: «Our providers are affiliated with most private dental insurance, including:» -> coverage.insurance.
 *   El consejo «confirm your coverage» no sale de la página oficial.
 * Bloque del equipo de la home (/) y clinic.ts doctor.bio: «Dr. Christian Hahn is a general dentist with 4 years of experience. He completed
 *   his dental training at the University of Nevada, Las Vegas... committed to delivering quality care and ensuring a comfortable
 *   experience for his patients.» «Language: English.» -> doctor.
 * Reseñas: ver content/reviews.ts. Pie de página: dirección, teléfono, correo, Instagram y Facebook de clinic.ts.
 *
 * Escrito por el equipo, NO está en el sitio oficial (necesita el visto bueno de la clínica):
 *   hero.support segunda frase, why.points[2] texto («same team»), smile.text («we will talk through the options...»), appointment y mensajes
 *   (el proceso de seguimiento es POR CONFIRMAR), services.groups[2].line («Invisalign and braces»).
 *
 * Omitido a propósito: «TOP-RATED», «over 40 years», «free consultation», ADIT, «Implants 15% off», «most advanced technology»,
 *   «Transform your smile», calificación de Google, precios, fotos, casos, la lista de nombres de seguros (la ortografía oficial tiene
 *   errores y «Principle» hay que revisarlo), el teléfono (725) 291-5588.
 */
