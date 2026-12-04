// La cámara fija del modelo y el marcado de una escena terminada, para ResultFigure. El motor (engine.js) es un solo módulo, cargado una vez para todas las figuras de la página.
import { SERVICES, W, dynSvg, fitProjection, floatShadowSvg, iso, sceneState, setScope, setView, staticSvg } from './engine.js'

export type ServiceId = 'braces' | 'implants' | 'bridges' | 'crowns' | 'whitening'
export const services = SERVICES as { id: string; tab: string; steps: string[] }[]
export const indexOf = (id: ServiceId) => Math.max(0, services.findIndex((s) => s.id === id))

const WIDTH = 640
const PAD = 8
const AZ = 40
// El modelo flotando sobre su molde transparente.
const TRAY = [[-78, -34, -6], [78, -34, -6], [-78, 52, -6], [78, 52, -6], [-62, 10, 40], [62, 10, 40], [0, 52, 40]]

let cache: { P: object; height: number } | undefined
/** El ancho decide la escala; el alto se recorta al dibujo. */
export function projection() {
  if (cache) return cache
  setView({ azimuth: AZ })
  const world = TRAY.map(([u, w, z]) => [...W([u, w]), z])
  const opts = { pad: PAD, azimuth: AZ, elevation: 36 }
  const first = fitProjection(world, WIDTH, 2000, opts)
  const ys = world.map((p) => iso(p, first)[1])
  const height = Math.ceil(Math.max(...ys) - Math.min(...ys) + 2 * PAD)
  cache = { P: { ...fitProjection(world, WIDTH, height, opts), width: WIDTH, height }, height }
  return cache
}

/** La escena terminada (último paso) de un servicio, flotando sobre su molde, con una sombra suave y sin controles. El grupo [data-dyn] es lo que cambia mientras se reproduce. */
export function resultSvg(id: ServiceId, scope: string) {
  const { P, height } = projection()
  setView(P)
  setScope(scope)
  const idx = indexOf(id)
  const last = services[idx].steps.length - 1
  const open = `<svg xmlns="http://www.w3.org/2000/svg" class="iso-svg" viewBox="0 0 ${WIDTH} ${height}" aria-hidden="true" focusable="false">`
  // Dos capas: la sombra queda quieta y el modelo va en una caja HTML que sube y baja (el navegador mueve la caja sin volver a pintar el dibujo). 4 unidades del dibujo = `--bob` de su altura.
  return `${open}<g class="brk-shadow-g">${floatShadowSvg()}</g></svg><div class="brk-bob" style="--bob:${(-400 / height).toFixed(4)}%">${open}<g>${staticSvg()}</g><g data-dyn>${dynSvg(sceneState(idx, last))}</g></svg></div>`
}
