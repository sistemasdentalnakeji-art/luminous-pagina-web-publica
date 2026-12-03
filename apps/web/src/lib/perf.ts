// Fluidez (r15-F). 1) Una sola regla de «fuera de pantalla» (r15-F): lo que se anima sin parar con CSS se detiene mientras no se ve y sigue donde iba al volver.
// Marca con data-off a los elementos de SEL que están fuera de la ventana; el CSS de site.css pausa su animación y la de sus pseudoelementos e hijos.
// r30: .review-card (la luz del contorno): solo corre en las tarjetas que se ven; con las ~64 copias del carrusel, cada una como capa propia, rehacer las capas en cada paso del desplazamiento costaba más que todo lo demás.
const SEL = '.ba,.aura,.bv__sky,.google-brand,.mac-window,.reviews-rows,.review-card,.hx-pill,.sc__badge,.sc__tab'

export function pauseOffscreen() {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.toggleAttribute('data-off', !e.isIntersecting)), { rootMargin: '60px' })
  // los nodos SVG (la maqueta se rearma con innerHTML) no son HTMLElement y no pueden ser de SEL: se ignoran de inmediato
  const each = (n: Node, f: (el: Element) => void) => {
    if (!(n instanceof HTMLElement)) return
    if (n.matches(SEL)) f(n)
    n.querySelectorAll(SEL).forEach(f)
  }
  const observe = (el: Element) => io.observe(el)
  each(document.body, observe)
  new MutationObserver((ms) => ms.forEach((m) => {
    m.removedNodes.forEach((n) => each(n, (el) => io.unobserve(el))) // al desmontar una página, el observador suelta sus elementos
    m.addedNodes.forEach((n) => each(n, observe))
  })).observe(document.body, { childList: true, subtree: true })
}

// 2) Lo primero que se dibuja al abrir un menú (el degradado cónico de los íconos del panel de Servicios; el degradado de la pestaña activa en el menú del celular)
// cuesta ~100-200 ms la primera vez. Se dibuja antes, una vez y en un momento libre, con piezas casi transparentes que se quitan enseguida; los menús abren con el mismo aspecto.
export function warmMenuIcon() {
  const run = () => {
    const box = document.createElement('div')
    box.setAttribute('aria-hidden', 'true')
    box.style.cssText = 'position:fixed;left:0;top:0;width:300px;opacity:.02;pointer-events:none'
    box.innerHTML = '<span class="dropdown__icon"></span><span class="nav-link is-active" style="display:flex;width:100%"></span>'
    document.body.append(box)
    setTimeout(() => box.remove(), 700)
  }
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 3000 })
  else setTimeout(run, 1500)
}
