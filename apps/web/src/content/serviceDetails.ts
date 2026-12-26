// Bloques de detalle de las páginas de Google Ads (26-12-2026): ¿es para ti?, comparación de opciones y qué cambia el costo.
// Información general, sin precios, garantías ni promesas de resultado. Textos NUEVOS, POR APROBAR con la clínica (Dr. Hahn).
import type { L10n } from '@/lib/lang'

export type ServiceDetail = {
  fitTitle: string
  fit: string[]
  check: string[]
  cmpTitle: string
  cmpLead: string
  cols: [string, string, string]
  rows: { t: string; c: [string, string, string] }[]
  cost: { t: string; d: string }[]
}

export const serviceDetails: Record<string, L10n<ServiceDetail>> = {
  'all-on-4-implants': {
    en: {
      fitTitle: 'Is All-on-4 right for you?',
      fit: ['Most teeth in your upper or lower arch are missing', 'Several teeth are loose or cannot be saved', 'Your denture moves, or you do not want one you take out', 'You want to replace a full arch, not one tooth at a time'],
      check: ['The amount and condition of your jawbone', 'The health of your gums and remaining teeth', 'Your bite', 'Your health history, medicines and smoking'],
      cmpTitle: 'Compare your full-arch options',
      cmpLead: 'Three common ways to replace a full arch of teeth. Your exam shows which ones fit your case.',
      cols: ['All-on-4', 'All-on-6', 'Removable denture'],
      rows: [
        { t: 'What holds it', c: ['4 implants in the jawbone', '6 implants in the jawbone', 'It rests on your gums'] },
        { t: 'Do you take it out?', c: ['No, it stays fixed', 'No, it stays fixed', 'Yes, to clean it'] },
        { t: 'Implant surgery', c: ['Yes', 'Yes', 'No'] },
        { t: 'Daily care', c: ['Brush and clean under the bridge', 'Brush and clean under the bridge', 'Take it out and clean it every day'] },
        { t: 'Often considered when', c: ['You want fixed teeth for a full arch', 'Your bone and bite call for more support', 'You prefer no surgery, or implants do not fit your case'] },
      ],
      cost: [
        { t: 'One arch or two', d: 'Upper, lower or both.' },
        { t: 'Your bone and gums', d: 'Some mouths need other care before implants.' },
        { t: 'Teeth to remove', d: 'If you still have teeth that cannot be saved.' },
        { t: 'The final teeth', d: 'The material and design of your prosthesis.' },
      ],
    },
    es: {
      fitTitle: '¿El All-on-4 es para ti?',
      fit: ['Te faltan la mayoría de los dientes de arriba o de abajo', 'Tienes varios dientes flojos o que no se pueden salvar', 'Tu dentadura se mueve, o no quieres una que se quite', 'Quieres reemplazar una arcada completa, no diente por diente'],
      check: ['La cantidad y el estado de tu hueso', 'La salud de tus encías y de los dientes que quedan', 'Tu mordida', 'Tu historial de salud, medicinas y si fumas'],
      cmpTitle: 'Compara tus opciones de arcada completa',
      cmpLead: 'Tres formas comunes de reemplazar una arcada completa. Tu examen muestra cuáles se adaptan a tu caso.',
      cols: ['All-on-4', 'All-on-6', 'Dentadura removible'],
      rows: [
        { t: 'Qué la sostiene', c: ['4 implantes en el hueso', '6 implantes en el hueso', 'Se apoya en la encía'] },
        { t: '¿Se quita?', c: ['No, queda fija', 'No, queda fija', 'Sí, para limpiarla'] },
        { t: 'Cirugía de implantes', c: ['Sí', 'Sí', 'No'] },
        { t: 'Cuidado diario', c: ['Cepillar y limpiar debajo del puente', 'Cepillar y limpiar debajo del puente', 'Quitarla y limpiarla todos los días'] },
        { t: 'Suele considerarse cuando', c: ['Quieres dientes fijos en toda la arcada', 'Tu hueso y tu mordida piden más soporte', 'Prefieres evitar cirugía o los implantes no son para tu caso'] },
      ],
      cost: [
        { t: 'Una arcada o dos', d: 'Arriba, abajo o ambas.' },
        { t: 'Tu hueso y encías', d: 'Algunos casos necesitan otra atención antes de los implantes.' },
        { t: 'Dientes por retirar', d: 'Si aún tienes dientes que no se pueden salvar.' },
        { t: 'Los dientes finales', d: 'El material y el diseño de tu prótesis.' },
      ],
    },
  },
  'dental-implants': {
    en: {
      fitTitle: 'Is a dental implant right for you?',
      fit: ['You are missing one tooth or several', 'You have a tooth that cannot be saved', 'You want a tooth that stays fixed', 'You would rather not use the teeth next to the gap as support'],
      check: ['The amount and condition of your jawbone', 'The health of your gums', 'The space and your bite', 'Your health history, medicines and smoking'],
      cmpTitle: 'Compare your options for a missing tooth',
      cmpLead: 'Three common ways to fill the gap. Your exam shows which ones fit your case.',
      cols: ['Dental implant', 'Dental bridge', 'Partial denture'],
      rows: [
        { t: 'What holds it', c: ['An implant in the jawbone', 'The teeth next to the gap', 'Your gums and nearby teeth'] },
        { t: 'Do you take it out?', c: ['No, it stays fixed', 'No, it stays fixed', 'Yes, to clean it'] },
        { t: 'Implant surgery', c: ['Yes', 'No', 'No'] },
        { t: 'The teeth next to it', c: ['Usually left as they are', 'Reshaped to hold the bridge', 'Help keep it in place'] },
        { t: 'Daily care', c: ['Brush and floss', 'Brush and clean under the bridge', 'Take it out and clean it every day'] },
      ],
      cost: [
        { t: 'How many teeth', d: 'One, several or a full arch.' },
        { t: 'Your bone and gums', d: 'Some mouths need other care before implants.' },
        { t: 'What goes on top', d: 'A crown, a bridge or a denture.' },
        { t: 'Tooth removal', d: 'If the damaged tooth is still there.' },
      ],
    },
    es: {
      fitTitle: '¿Un implante dental es para ti?',
      fit: ['Te falta un diente o varios', 'Tienes un diente que no se puede salvar', 'Quieres un diente que quede fijo', 'Prefieres no usar los dientes vecinos como apoyo'],
      check: ['La cantidad y el estado de tu hueso', 'La salud de tus encías', 'El espacio y tu mordida', 'Tu historial de salud, medicinas y si fumas'],
      cmpTitle: 'Compara tus opciones para un diente perdido',
      cmpLead: 'Tres formas comunes de llenar el espacio. Tu examen muestra cuáles se adaptan a tu caso.',
      cols: ['Implante dental', 'Puente dental', 'Dentadura parcial'],
      rows: [
        { t: 'Qué lo sostiene', c: ['Un implante en el hueso', 'Los dientes vecinos', 'La encía y los dientes cercanos'] },
        { t: '¿Se quita?', c: ['No, queda fijo', 'No, queda fijo', 'Sí, para limpiarla'] },
        { t: 'Cirugía de implantes', c: ['Sí', 'No', 'No'] },
        { t: 'Los dientes vecinos', c: ['Normalmente no se tocan', 'Se tallan para sostener el puente', 'Ayudan a sujetarla'] },
        { t: 'Cuidado diario', c: ['Cepillo e hilo dental', 'Cepillar y limpiar debajo del puente', 'Quitarla y limpiarla todos los días'] },
      ],
      cost: [
        { t: 'Cuántos dientes', d: 'Uno, varios o la arcada completa.' },
        { t: 'Tu hueso y encías', d: 'Algunos casos necesitan otra atención antes de los implantes.' },
        { t: 'Lo que va encima', d: 'Una corona, un puente o una dentadura.' },
        { t: 'Extracción', d: 'Si el diente dañado sigue ahí.' },
      ],
    },
  },
  'porcelain-veneers-and-crowns': {
    en: {
      fitTitle: 'Are veneers or crowns right for you?',
      fit: ['You want to change the color or shape of your teeth', 'Your front teeth are chipped, worn or uneven', 'You have small gaps you would like to close', 'A tooth is damaged and needs full coverage'],
      check: ['Cavities and the health of your gums', 'How much healthy tooth there is', 'Your bite and whether you grind your teeth', 'The color and shape you would like'],
      cmpTitle: 'Veneers, crowns or bonding?',
      cmpLead: 'Three common ways to change how a tooth looks. Your consultation shows which ones fit your teeth.',
      cols: ['Porcelain veneers', 'Porcelain crowns', 'Cosmetic bonding'],
      rows: [
        { t: 'What it covers', c: ['The front of the tooth', 'The whole tooth', 'The part that needs repair'] },
        { t: 'Material', c: ['Porcelain', 'Porcelain', 'Tooth-colored resin'] },
        { t: 'Often used for', c: ['Color and shape of healthy teeth', 'Damaged or weakened teeth', 'Small chips, cracks and gaps'] },
        { t: 'Preparing the tooth', c: ['Usually a thin layer in front', 'The tooth is reshaped all around', 'Usually little or none'] },
        { t: 'Daily care', c: ['Brush and floss', 'Brush and floss', 'Brush, floss and watch for stains'] },
      ],
      cost: [
        { t: 'How many teeth', d: 'One tooth, a few or your full smile.' },
        { t: 'Veneers or crowns', d: 'Some smiles combine both.' },
        { t: 'Care needed first', d: 'Cavities and gums are treated before veneers.' },
        { t: 'Material and design', d: 'The porcelain, the shape and the color you choose.' },
      ],
    },
    es: {
      fitTitle: '¿Las carillas o coronas son para ti?',
      fit: ['Quieres cambiar el color o la forma de tus dientes', 'Tus dientes de enfrente están astillados, gastados o disparejos', 'Tienes espacios pequeños que quieres cerrar', 'Un diente está dañado y necesita cubrirse completo'],
      check: ['Caries y la salud de tus encías', 'Cuánto diente sano hay', 'Tu mordida y si aprietas los dientes', 'El color y la forma que te gustaría'],
      cmpTitle: '¿Carillas, coronas o resina?',
      cmpLead: 'Tres formas comunes de cambiar cómo se ve un diente. Tu consulta muestra cuáles se adaptan a tus dientes.',
      cols: ['Carillas de porcelana', 'Coronas de porcelana', 'Resina estética'],
      rows: [
        { t: 'Qué cubre', c: ['El frente del diente', 'Todo el diente', 'La parte que se repara'] },
        { t: 'Material', c: ['Porcelana', 'Porcelana', 'Resina del color del diente'] },
        { t: 'Suele usarse para', c: ['Color y forma de dientes sanos', 'Dientes dañados o debilitados', 'Astillas, grietas y espacios pequeños'] },
        { t: 'Preparación del diente', c: ['Normalmente una capa delgada al frente', 'Se talla todo alrededor', 'Normalmente poca o ninguna'] },
        { t: 'Cuidado diario', c: ['Cepillo e hilo dental', 'Cepillo e hilo dental', 'Cepillo, hilo y cuidado con las manchas'] },
      ],
      cost: [
        { t: 'Cuántos dientes', d: 'Uno, algunos o toda la sonrisa.' },
        { t: 'Carillas o coronas', d: 'Algunas sonrisas combinan las dos.' },
        { t: 'Atención previa', d: 'Las caries y encías se tratan antes de las carillas.' },
        { t: 'Material y diseño', d: 'La porcelana, la forma y el color que elijas.' },
      ],
    },
  },
}

/** Textos fijos de estos bloques. */
export const serviceDetailsText = {
  en: {
    fitPill: 'Is it for you?', fitH: 'It may fit you if', checkH: 'What we check first', fitNote: 'Only an exam can confirm it. If this is not your best option, we go over the others with you.', fitAlt: 'Treatment room at Luminous Dental with a patient in the dental chair',
    cmpPill: 'Your options',
    costPill: 'Cost and payment', costTitle: 'What your price depends on', costLead: 'We do not guess a price before seeing your mouth. After your exam you get a written plan with the cost.',
    payTitle: 'Pay over time', payText: 'Ask us about these financing companies. Each one sets its own approval and terms.', insTitle: 'Have dental insurance?', insText: 'Tell us your plan and we help you check your coverage.', insCta: 'See insurance plans', payCta: 'See financing options',
    faqHelpT: 'Have another question?', faqHelp: 'Call us and we will go over it with you.',
    relTitle: 'Other treatments to look at', relCta: 'See treatment',
    visitPill: 'Visit us', visitTitle: 'Book your visit', visitText: 'Pick your service and a time that works for you, or give us a call.', visitCta: 'Book online', hours: 'Hours', address: 'Address', directions: 'Get directions', visitAlt: 'Front desk at Luminous Dental in Las Vegas', newTab: '(opens in a new tab)',
  },
  es: {
    fitPill: '¿Es para ti?', fitH: 'Puede ser para ti si', checkH: 'Lo que revisamos primero', fitNote: 'Solo un examen puede confirmarlo. Si no es tu mejor opción, revisamos las demás contigo.', fitAlt: 'Sala de tratamiento de Luminous Dental con una paciente en el sillón dental',
    cmpPill: 'Tus opciones',
    costPill: 'Costo y pago', costTitle: 'De qué depende tu precio', costLead: 'No adivinamos un precio sin ver tu boca. Después del examen recibes un plan por escrito con el costo.',
    payTitle: 'Paga a plazos', payText: 'Pregúntanos por estas empresas de financiamiento. Cada una define su aprobación y condiciones.', insTitle: '¿Tienes seguro dental?', insText: 'Dinos cuál es tu plan y te ayudamos a revisar tu cobertura.', insCta: 'Ver planes de seguro', payCta: 'Ver financiamiento',
    faqHelpT: '¿Tienes otra pregunta?', faqHelp: 'Llámanos y la revisamos contigo.',
    relTitle: 'Otros tratamientos que puedes ver', relCta: 'Ver tratamiento',
    visitPill: 'Visítanos', visitTitle: 'Agenda tu visita', visitText: 'Elige tu servicio y la hora que te quede bien, o llámanos.', visitCta: 'Agendar en línea', hours: 'Horario', address: 'Dirección', directions: 'Cómo llegar', visitAlt: 'Recepción de Luminous Dental en Las Vegas', newTab: '(se abre en una pestaña nueva)',
  },
} as const
