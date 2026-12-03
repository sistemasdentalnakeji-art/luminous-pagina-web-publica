// Fila de tarjetas que corre sola y se puede deslizar (copiada de components/ui/Marquee.tsx de Dental Nakeji).
import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ')

interface MarqueeProps {
  label: string
  items: ReactNode[]
  /** Hacia dónde se mueven las tarjetas. */
  direction: 'ltr' | 'rtl'
  /** Segundos que tarda cada tarjeta en recorrer su propio ancho: más alto = más lento. */
  secondsPerCard?: number
  className?: string
  /** Detiene el movimiento automático (la fila aún se puede deslizar). */
  paused?: boolean
}

// Cada grupo repite las tarjetas para llenar pantallas anchas aunque haya pocas; el segundo grupo es el que cierra el ciclo sin salto.
const REPEATS = 2
const RESUME_MS = 1500
const MOBILE = '(max-width: 767px)'

/**
 * Fila de tarjetas que corre sola moviendo scrollLeft (así el dedo puede deslizarla en ambos sentidos). Se detiene con el
 * cursor, el foco, el toque y fuera de pantalla; al soltar sigue tras 1,5 s. En celular va al doble de rápido. Con movimiento
 * reducido o "Pausar animaciones" no corre sola pero sí se desliza. Solo la primera copia es accesible.
 */
export function Marquee({ label, items, direction, secondsPerCard = 11, className, paused = false }: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(paused)
  useEffect(() => { pausedRef.current = paused }, [paused])
  useEffect(() => {
    const el = ref.current
    const first = el?.querySelector<HTMLElement>('.marquee__item')
    if (!el || !first) return
    const mobile = window.matchMedia(MOBILE)
    let pos = 0
    let holdUntil = 0
    let hold = 0 // toque, cursor o foco activos
    let visible = false
    let last = 0
    let raf = 0
    let at = NaN // última posición de scrollLeft conocida (la que escribimos o la que dejó el usuario)
    const dpr = window.devicePixelRatio || 1
    const rm = matchMedia('(prefers-reduced-motion: reduce)')
    let reduced = rm.matches
    const onReduced = (e: MediaQueryListEvent) => { reduced = e.matches }
    rm.addEventListener('change', onReduced)
    // r30: nada de leer layout (scrollLeft, scrollWidth, matchMedia) en cada cuadro: con animaciones de transform corriendo, cada lectura obliga a recalcular estilos (60 veces por
    // segundo por fila) y en una tablet era el costo que quedaba de la fila de reseñas. Los tamaños se miden al volver a la vista y al cambiar el tamaño; el scrollLeft del usuario se lee en el evento scroll.
    let speed = 0 // px/s
    let half = 0 // media pista
    let client = 0
    const measure = () => {
      const gap = parseFloat(getComputedStyle(el).getPropertyValue('--marquee-gap')) || 0
      speed = ((first.offsetWidth + gap) / secondsPerCard) * (mobile.matches ? 2 : 1)
      half = el.scrollWidth / 2
      client = el.clientWidth
    }
    // Rango [low, low + half): al salir por un lado se salta media pista, que se ve igual.
    const low = () => Math.max(0, (half - client) / 2)
    const fix = (v: number) => {
      if (half <= client) return v
      const lo = low()
      return v < lo ? v + half : v >= lo + half ? v - half : v
    }
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(now - last, 64) / 1000
      last = now
      if (hold || now < holdUntil || reduced || pausedRef.current) return
      pos += (direction === 'ltr' ? -speed : speed) * dt
      // A ~14-28 px/s el desplazamiento cambia de píxel físico cada 20-70 ms: solo se escribe scrollLeft cuando cambia (antes, 60 veces por segundo en cada fila). El navegador redondea al píxel físico, así que se ve igual.
      let step = Math.round(pos * dpr) / dpr
      if (step === at) return
      const w = fix(step)
      pos += w - step
      step = w
      at = step
      el.scrollLeft = step
    }
    // Lo movió el usuario (dedo, rueda, teclado): se respeta y se espera antes de seguir; y se salta media pista al salir por un lado.
    const onScroll = () => {
      const v = el.scrollLeft
      if (Math.abs(v - at) > 2) {
        pos = at = v
        holdUntil = performance.now() + RESUME_MS
      }
      const w = fix(v)
      if (w !== v) el.scrollLeft = pos = at = w
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (!visible) return
      measure()
      last = performance.now()
      pos = at = el.scrollLeft
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    measure()
    el.scrollLeft = pos = at = low()
    const press = () => { hold++ }
    const release = () => {
      hold = Math.max(0, hold - 1)
      holdUntil = performance.now() + RESUME_MS
    }
    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') press() }
    const leave = (e: PointerEvent) => { if (e.pointerType === 'mouse') release() }
    el.addEventListener('touchstart', press, { passive: true })
    el.addEventListener('touchend', release)
    el.addEventListener('touchcancel', release)
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('focusin', press)
    el.addEventListener('focusout', release)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      el.removeEventListener('touchstart', press)
      el.removeEventListener('touchend', release)
      el.removeEventListener('touchcancel', release)
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('focusin', press)
      el.removeEventListener('focusout', release)
      el.removeEventListener('scroll', onScroll)
      rm.removeEventListener('change', onReduced)
    }
  }, [direction, secondsPerCard])

  return (
    <div ref={ref} className={cx('marquee', `marquee--${direction}`, className)} role="region" aria-label={label} tabIndex={0}>
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <ul key={group} className="marquee__group">
            {Array.from({ length: REPEATS }, (_, copy) =>
              items.map((item, index) => {
                const hidden = group > 0 || copy > 0
                return (
                  <li
                    key={`${copy}-${index}`}
                    className="marquee__item"
                    aria-hidden={hidden || undefined}
                    inert={hidden || undefined}
                  >
                    {item}
                  </li>
                )
              }),
            )}
          </ul>
        ))}
      </div>
    </div>
  )
}
