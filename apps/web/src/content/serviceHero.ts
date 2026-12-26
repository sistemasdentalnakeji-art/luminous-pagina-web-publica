// Primera pantalla de las páginas que reciben Google Ads (26-12-2026): título con la ciudad y una frase que dice qué ofrece la clínica.
// Solo hechos que ya están en el sitio (financiamiento, examen y plan por escrito). Precio «desde» y consulta gratis: FALTA que la clínica los confirme. Textos NUEVOS, POR APROBAR.
import type { L10n } from '@/lib/lang'

export const serviceHero: Record<string, L10n<{ title: string; sub: string; points: string[] }>> = {
  'all-on-4-implants': {
    en: { title: 'All-on-4 Implants in Las Vegas', sub: 'A full arch of fixed teeth on four implants, with monthly payment options.', points: ['Teeth that stay in place', 'A written plan with the cost', 'Ask about Sunbit, Cherry and more'] },
    es: { title: 'Implantes All-on-4 en Las Vegas', sub: 'Una arcada completa de dientes fijos sobre cuatro implantes, con opciones de pago mensual.', points: ['Dientes que no se mueven', 'Un plan por escrito con el costo', 'Pregunta por Sunbit, Cherry y más'] },
  },
  'dental-implants': {
    en: { title: 'Dental Implants in Las Vegas', sub: 'Replace one tooth or several, with monthly payment options.', points: ['Single, multiple or full arch', 'A written plan with the cost', 'Ask about Sunbit, Cherry and more'] },
    es: { title: 'Implantes dentales en Las Vegas', sub: 'Reemplaza un diente o varios, con opciones de pago mensual.', points: ['Uno, varios o arcada completa', 'Un plan por escrito con el costo', 'Pregunta por Sunbit, Cherry y más'] },
  },
  'porcelain-veneers-and-crowns': {
    en: { title: 'Veneers & Crowns in Las Vegas', sub: 'Change the shape and color of your smile, with monthly payment options.', points: ['Porcelain veneers and crowns', 'A plan made for your smile', 'Ask about Sunbit, Cherry and more'] },
    es: { title: 'Carillas y coronas en Las Vegas', sub: 'Cambia la forma y el color de tu sonrisa, con opciones de pago mensual.', points: ['Carillas y coronas de porcelana', 'Un plan hecho para tu sonrisa', 'Pregunta por Sunbit, Cherry y más'] },
  },
}
