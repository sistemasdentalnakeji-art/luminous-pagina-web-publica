import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createServer, defineConfig, type Plugin } from 'vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { SITE_URL } from './src/config/site.js'

const root = fileURLToPath(new URL('.', import.meta.url))
const BASE = (process.env.PAGES_BASE ?? '').replace(/\/$/, '')

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const h24 = (t: string) => { const m = /(\d+):(\d+)\s*([AP])M/i.exec(t); if (!m) throw new Error(`horario: no entiendo «${t}»`); return `${String((+m[1] % 12) + (m[3].toUpperCase() === 'P' ? 12 : 0)).padStart(2, '0')}:${m[2]}` }
/** clinicText.en.hours (por ejemplo «Wednesday – Saturday», «8:00 AM – 4:00 PM») → openingHoursSpecification de schema.org; las filas «Closed» se omiten. */
function openingHours(rows: { days: string; time: string }[]): string {
  const spec = rows.filter((r) => !/closed/i.test(r.time)).map((r) => {
    const [a, b = a] = r.days.split(/\s*–\s*/), [open, close] = r.time.split(/\s*–\s*/)
    if (!WEEK.includes(a) || !WEEK.includes(b)) throw new Error(`horario: no entiendo «${r.days}»`)
    return { '@type': 'OpeningHoursSpecification', dayOfWeek: WEEK.slice(WEEK.indexOf(a), WEEK.indexOf(b) + 1), opens: h24(open), closes: h24(close) }
  })
  return JSON.stringify(spec)
}

interface Item { key: string; name?: string; title?: string; description?: string; excerpt?: string }
interface Page { path: string; lang: string; title: string; description: string; other: string; hero?: string }

/** HTML de una ruta: el index.html armado con su propio title, description, canonical, hreflang, Open Graph y <html lang>. Los textos del cuerpo los pone React al cargar (SPA). */
function pageHtml(tpl: string, p: Page, site: string): string {
  const [en, es] = p.lang === 'en' ? [p.path, p.other] : [p.other, p.path]
  const links = [['alternate', 'en', en], ['alternate', 'es-MX', es], ['alternate', 'x-default', en], ['canonical', '', p.path]]
    .map(([rel, hl, path]) => `<link rel="${rel}"${hl ? ` hreflang="${hl}"` : ''} href="${site}${path}" data-hreflang="" />`)
    .join('\n    ')
  const set = (re: RegExp, to: string) => { if (!re.test(tpl)) throw new Error(`prerender: falta ${re} en index.html`); tpl = tpl.replace(re, (_m, g = '') => to.replace('$1', () => g)) }
  set(/<html lang="[^"]*"/, `<html lang="${p.lang === 'es' ? 'es-MX' : 'en'}"`)
  set(/<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`)
  for (const [attr, key, value] of [['name', 'description', p.description], ['property', 'og:title', p.title], ['property', 'og:description', p.description], ['property', 'og:url', site + p.path], ['name', 'twitter:title', p.title], ['name', 'twitter:description', p.description]])
    set(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*`), `$1${esc(value)}`)
  // La foto de portada la pinta React; sin esto el navegador la descubre recién cuando termina el JavaScript.
  set(/<\/head>/, `  ${links}${p.hero ? `\n    ${p.hero}` : ''}
  </head>`)
  return tpl
}

/** %SITE_URL% en index.html, y al compilar sitemap.xml, robots.txt y llms.txt desde routes.ts y clinic.ts (así no se desactualizan). */
function seoFiles(): Plugin {
  let outDir = ''
  let pages: Page[] = []
  let notFound = ''
  let hoursLd = '[]'
  return {
    name: 'seo-files',
    configResolved: (c) => { outDir = join(c.root, c.build.outDir) },
    // Los comentarios del HTML son notas internas: no se publican.
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL + BASE).replace(/<!--[\s\S]*?-->\s*/g, ''),
    async generateBundle() {
      // Un servidor de Vite solo para leer los módulos TS con los alias del proyecto.
      const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' })
      try {
        const { ALL_ROUTES, blogHref, blogTitle, counterpart, notFoundTitle } = await vite.ssrLoadModule('/src/config/routes.ts')
        const { clinic, clinicText, services } = await vite.ssrLoadModule('/src/content/clinic.ts')
        hoursLd = openingHours(clinicText.en.hours)
        const { HERO_SIZES, servicePhotos } = await vite.ssrLoadModule('/src/content/servicePhotos.ts')
        const img = (dir: string, file: string) => `${BASE}/images/servicios/${dir}${file}.webp`
        const heroOf = (key: string) => { const f = servicePhotos[key.replace('service:', '')]?.file; return f && key.startsWith('service:') ? `<link rel="preload" as="image" fetchpriority="high" imagesrcset="${img('640/', f)} 640w, ${img('1280/', f)} 1280w, ${img('', f)} 2000w" imagesizes="${HERO_SIZES}" />` : undefined }
        const { home } = await vite.ssrLoadModule('/src/content/home.ts') // la descripción del inicio (el resto está en routes.ts)
        // Páginas del blog (categorías y artículos): mismo título y descripción que pone BlogRoute al navegar.
        const blogPages = (lang: string): Page[] => {
          const data = JSON.parse(readFileSync(`${root}src/content/blog.${lang}.json`, 'utf8'))
          const one = (kind: 'category' | 'article', x: Item) => {
            const path = blogHref(lang, x.key) as string
            return { path, lang, title: blogTitle(lang, kind, x.name ?? x.title), description: (x.description ?? x.excerpt) as string, other: counterpart(path) }
          }
          return [...data.categories.map((x: Item) => one('category', x)), ...data.articles.map((x: Item) => one('article', x))]
        }
        const routePages: Page[] = ALL_ROUTES.map((r: { key: string; path: string; lang: string; title: string; description?: string }) => ({ path: r.path, lang: r.lang, title: r.title, description: r.description ?? home[r.lang].seo.description, other: counterpart(r.path), hero: heroOf(r.key) }))
        const seen = new Set<string>()
        pages = [...routePages, ...blogPages('en'), ...blogPages('es')].filter((p) => p.path && !seen.has(p.path) && seen.add(p.path))
        const empty = pages.filter((p) => !p.title || !p.description)
        if (empty.length) throw new Error(`prerender: sin título o descripción: ${empty.map((p) => p.path).join(', ')}`)
        notFound = notFoundTitle.en
        const paths = pages.map((p) => p.path)
        const emit = (fileName: string, source: string) => this.emitFile({ type: 'asset', fileName, source })
        const site = SITE_URL + BASE
        emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`)
        // Se permite todo; los motores que importan se nombran para que no dependan del comodín.
        emit('robots.txt', `${['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot'].map((ua) => `User-agent: ${ua}\nAllow: /\n`).join('\n')}\nSitemap: ${site}/sitemap.xml\n`)
        const a = clinic.address
        emit('llms.txt', `# ${clinic.name}\n\n> ${clinic.tagline}. Dentist: ${clinic.doctor.name}. Website in English and Spanish.\n\n- Address: ${a.street}, ${a.city}, ${a.state}\n- Phone: ${clinic.phone.label}\n- Email: ${clinic.email}\n- Book online: ${clinic.bookingUrl}\n- Facebook: ${clinic.social.facebook}\n- Instagram: ${clinic.social.instagram}\n\n## Services\n\n${services.map((s: { name: string }) => `- ${s.name}`).join('\n')}\n\n## Site\n\n- [English](${site}/en)\n- [Español](${site}/es)\n- [Sitemap](${site}/sitemap.xml)\n`)
      } finally {
        await vite.close()
      }
    },
    // Un HTML por ruta (dist/<ruta>/index.html) y 404.html con noindex; lo demás de la SPA no cambia.
    writeBundle() {
      const tpl = readFileSync(join(outDir, 'index.html'), 'utf8').replace('"openingHoursSpecification": []', () => `"openingHoursSpecification": ${hoursLd}`)
      const site = SITE_URL + BASE
      const write = (file: string, html: string) => { mkdirSync(dirname(join(outDir, file)), { recursive: true }); writeFileSync(join(outDir, file), html) }
      for (const p of pages) write(`${p.path.slice(1)}/index.html`, pageHtml(tpl, p, site))
      const nf = readFileSync(join(outDir, 'index.html'), 'utf8')
        .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '') // el 404 no es un negocio
        .replace(/<title>[^<]*<\/title>/, `<title>${esc(notFound)}</title>
    <meta name="robots" content="noindex" />`)
        .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(notFound)}`)
        .replace(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(notFound)}`)
        .replace(/\s*<meta property="og:url"[^>]*>/, '')
      write('404.html', nf)
    },
  }
}

export default defineConfig({
  base: process.env.PAGES_BASE ?? '/', // GitHub Pages sirve el sitio bajo /luminous-dental/
  plugins: [react(), tailwindcss(), seoFiles()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
