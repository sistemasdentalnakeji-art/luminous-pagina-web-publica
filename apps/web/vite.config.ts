import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createServer, defineConfig, type Plugin } from 'vite'
import { readFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { SITE_URL } from './src/config/site.js'

const root = fileURLToPath(new URL('.', import.meta.url))
const BASE = (process.env.PAGES_BASE ?? '').replace(/\/$/, '')

/** %SITE_URL% en index.html, y al compilar sitemap.xml, robots.txt y llms.txt desde routes.ts y clinic.ts (así no se desactualizan). */
function seoFiles(): Plugin {
  return {
    name: 'seo-files',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL + BASE),
    async generateBundle() {
      // Un servidor de Vite solo para leer los módulos TS con los alias del proyecto.
      const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' })
      try {
        const { ALL_ROUTES, blogHref } = await vite.ssrLoadModule('/src/config/routes.ts')
        const { clinic, services } = await vite.ssrLoadModule('/src/content/clinic.ts')
        const blogKeys = (lang: string) => {
          const data = JSON.parse(readFileSync(`${root}src/content/blog.${lang}.json`, 'utf8'))
          return [...data.categories, ...data.articles].map((x: { key: string }) => blogHref(lang, x.key))
        }
        const paths = [...new Set<string>([...ALL_ROUTES.map((r: { path: string }) => r.path), ...blogKeys('en'), ...blogKeys('es')].filter(Boolean))]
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
  }
}

export default defineConfig({
  base: process.env.PAGES_BASE ?? '/', // GitHub Pages sirve el sitio bajo /luminous-dental/
  plugins: [react(), tailwindcss(), seoFiles()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
