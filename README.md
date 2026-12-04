# Luminous Dental · sitio web

Sitio de https://luminousdentallv.com en inglés y español (React 19 + Vite 8 + TypeScript + Tailwind 4). Las citas se agendan en Adit (enlace externo).

## Qué hay en cada carpeta
| Ruta | Qué es |
|---|---|
| `src/pages` | Un archivo por página (Inicio, Seguros, Blog, etc.) |
| `src/components` | Piezas que se repiten en varias páginas |
| `src/content` | Todos los textos y datos, en inglés y español |
| `src/config` | Rutas, dominio y reseñas |
| `src/features/figure` | La figura 3D de muelas del Inicio |
| `src/lib` | Funciones de apoyo (idioma, carga de páginas, blog) |
| `src/styles` | CSS (`tokens.css` = colores y letras) |
| `public` | Imágenes y logos tal como se publican |
| `vercel.json` | Encabezados de seguridad, caché y redirecciones de Vercel |

`dist` es la página ya armada para publicar. La crea `npm run build`, se puede borrar cuando se quiera y no se sube a git.

## Atajos (`package.json`)
| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre la página en tu computadora para verla mientras se edita |
| `npm run typecheck` | Revisa que el código TypeScript no tenga errores |
| `npm run lint` | Revisa el código con oxlint (errores y malas prácticas) |
| `npm run build` | Arma la versión final en `dist` |
| `npm run preview` | Muestra esa versión final en local (correr `build` antes) |

## Cómo correrla en local
```bash
npm install
npm run dev
```
Antes de entregar un cambio: `npm run typecheck`, `npm run build` y `npm run lint`.

## Cómo se publica
- Se sube a una rama de versión llamada `webpage-V<n>.<día>.<mes>.<año de 2 cifras>` (por ejemplo `webpage-V1.29.10.26`; n = número de versión del día). `main` no se toca.
- Vercel publica solo la rama que esté como Production Branch; las demás ramas generan vistas previas para revisar antes.
- Después de publicar se revisa la vista previa o el sitio (rutas, 404, idioma, consola).

## Documentación
Lo esencial para quien entra nuevo:
- **Dos idiomas:** inglés bajo `/en/` (principal) y español bajo `/es/`. Cada página tiene una clave en `config/routes.ts`; el código busca por clave, nunca escribe una dirección a mano. Los textos de cada idioma van en `content/` con la misma estructura (TypeScript avisa si falta algo en español). Un texto fijo dentro de un componente no debe existir.
- **Agregar una página:** instrucciones al inicio de `config/routes.ts`.
- **Citas:** no hay formulario propio; los botones llevan a Adit.
- **Seguros:** los logos usados son los `.png` de `public/insurers/png`. La lista debe confirmarla la clínica.
- **Rendimiento:** la página se arma como sitio estático con un HTML por ruta (título, descripción, canonical e idiomas propios); las páginas pesadas se cargan aparte. Cuidar las animaciones: dos a la vez en celular o tablet pueden trabar.
- **Seguridad:** `vercel.json` define los encabezados (CSP incluida) y las redirecciones de direcciones viejas. No subir contraseñas ni claves; los archivos `.env*` están ignorados.
- **Calidad antes de publicar:** typecheck, build y lint sin errores, y revisar en 375, 768 y 1440 px en ambos idiomas.
