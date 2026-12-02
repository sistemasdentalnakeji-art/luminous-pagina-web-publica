# Luminous Dental · sitio web

Sitio de https://luminousdentallv.com en inglés y español (React 19 + Vite 8 + TypeScript + Tailwind 4). Las citas se agendan en Adit (enlace externo).

## Dónde está cada cosa
| Ruta | Qué es |
|---|---|
| `apps/web` | La página |
| `apps/web/src/content` | Todos los textos y datos (ES/EN) |
| `apps/web/src/config` | Rutas, dominio y reseñas |
| `apps/web/src/styles` | CSS (`tokens.css` = colores y letras) |
| `apps/web/public` | Imágenes y logos |
| `vercel.json` | Encabezados de seguridad, caché y rutas de Vercel |

## Cómo verla
```bash
npm install
npm run dev
```
Revisar tipos y compilar: `npm run typecheck` y `npm run build` (salida en `apps/web/dist`).
