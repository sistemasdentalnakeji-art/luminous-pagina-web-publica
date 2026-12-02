// Textos de la figura animada (figureText.en / figureText.es): el nombre accesible de su botón de pausa. Los textos NUEVOS esperan la aprobación del dueño.
import type { L10n } from '@/lib/lang'

const en = {
  pauseNamed: 'Pause {name} animation', // NUEVO, para aprobación: cada tarjeta del carrusel de la home tiene su propio nombre
  playNamed: 'Play {name} animation', // NUEVO, para aprobación
}
const es: typeof en = {
  pauseNamed: 'Pausar la animación de {name}',
  playNamed: 'Reproducir la animación de {name}',
}
export const figureText: L10n<typeof en> = { en, es }
