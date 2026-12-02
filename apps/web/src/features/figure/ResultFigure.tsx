import { useEffect, useId, useRef, useState } from 'react'
import { figureText } from '@/content/figure'
import { useLang } from '@/lib/lang'
import { dynSvg, sceneState, setScope, setView } from './engine.js'
import { dwellOf, makeGlide } from './glide.js'
import { useMotionPaused } from '@/lib/motion'
import { type ServiceId, indexOf, projection, resultSvg, services } from './scene'
import './figure.css'

const FPS = 30 // la figura avanza en pasos de 1/30 s: cada cuadro de una vuelta es siempre el mismo y su dibujo se puede guardar


/**
 * Un servicio flotando sobre su molde transparente, que reproduce toda su animación en bucle (cada paso, del inicio al resultado; `DWELL`/`DWELL_LAST` en glide.js: 3.5 s por paso y 5 s en el resultado; la pieza nueva cae y se asienta),
 * sin controles de pasos y sin tarjeta. Solo corre mientras está en pantalla (y, en un carrusel, mientras su diapositiva es la visible);
 * con movimiento reducido se queda quieta en el último paso. Un botón Pausa/Reproducir detiene el bucle (WCAG 2.2.2).
 */
export default function ResultFigure({ id, name }: { id: ServiceId; name: string }) {
  const T = figureText[useLang()]
  const ref = useRef<HTMLDivElement>(null)
  const uid = 'res' + useId().replace(/:/g, '')
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(false)
  const allPaused = useMotionPaused()
  useEffect(() => { pausedRef.current = paused || allPaused }, [paused, allPaused]) // lo lee el bucle de animación; no se escribe mientras se dibuja
  const [still, setStill] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.innerHTML = resultSvg(id, uid)
    const dyn = el.querySelector('[data-dyn]')!
    const idx = indexOf(id)
    const last = services[idx].steps.length - 1
    const dwell = (i: number) => dwellOf(i, last)
    const total = services[idx].steps.reduce((a, _, i) => a + dwell(i), 0)
    const frames = Math.round(total * FPS) // cuadros de una vuelta completa
    const stepAt = (c: number) => {
      let x = c
      for (let i = 0; i <= last; i++) {
        if (x < dwell(i)) return i
        x -= dwell(i)
      }
      return last
    }
    const g = makeGlide(last)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    setStill(reduce.matches)
    const P = projection().P
    let n = 0, acc = 0, prev = 0, frame = 0, visible = false, shown = -1
    const cache = new Map<string, string>() // dibujo de cada cuadro (por t y sentido): la segunda vuelta no vuelve a calcularlo
    const draw = () => {
      if (g.t === shown) return
      shown = g.t
      const key = g.t + (g.dir < 0 ? '<' : '>')
      let svg = cache.get(key)
      if (svg === undefined) {
        setView(P) // el motor tiene una sola cámara y un solo prefijo de ids; todas las figuras de la home usan esta cámara
        setScope(uid)
        svg = dynSvg(sceneState(idx, g.t, g.dir))
        cache.set(key, svg)
      }
      dyn.innerHTML = svg
    }
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (now - prev < 33) return // unos 30 fps bastan para una figura tranquila
      const dt = prev ? Math.min((now - prev) / 1000, 0.1) : 0
      prev = now
      if (pausedRef.current) return
      acc += dt * FPS
      const steps = Math.floor(acc + 1e-6) // pasos enteros de 1/30 s; el resto se guarda para el siguiente cuadro
      acc -= steps
      for (let k = 0; k < steps; k++) {
        n = (n + 1) % frames
        g.aim(stepAt(n / FPS))
        g.tick(1 / FPS)
      }
      draw()
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      cache.clear() // fuera de vista no se guarda nada
    }
    const start = () => {
      if (frame || reduce.matches) return
      prev = 0
      n = 0
      acc = 0
      g.snap(0)
      draw()
      frame = requestAnimationFrame(tick)
    }
    const onMotion = () => {
      setStill(reduce.matches)
      if (reduce.matches) {
        stop()
        g.snap(last)
        draw()
      } else if (visible) start()
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1] // el aviso más reciente
        visible = entry.isIntersecting
        el.toggleAttribute('data-live', visible)
        if (visible) start()
        else {
          stop()
          g.snap(last)
          draw() // fuera de vista descansa en el resultado
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    reduce.addEventListener('change', onMotion)
    return () => {
      stop()
      io.disconnect()
      reduce.removeEventListener('change', onMotion)
    }
  }, [id, uid])

  return (
    <div className="result-wrap">
      <div className="brk-card result-fig" ref={ref} data-paused={paused || allPaused ? '' : undefined} />
      {!still && (
        <button type="button" className="result-pause" aria-label={(paused ? T.playNamed : T.pauseNamed).replace('{name}', name)} onClick={() => setPaused((p) => !p)}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d={paused ? 'M6 3l11 7-11 7z' : 'M5 3h3.4v14H5zM11.6 3H15v14h-3.4z'} />
          </svg>
        </button>
      )}
    </div>
  )
}
