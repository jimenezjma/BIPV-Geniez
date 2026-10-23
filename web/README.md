# geniez.co

Web de Geniez BIPV Energy. Astro 7, desplegada en Cloudflare Workers con static assets.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Genera la web en `dist/` |
| `node scripts/serve.mjs` | Sirve `dist/client` en `localhost:4400` con URLs limpias, como Cloudflare |
| `npx astro check` | Revisión de tipos |
| `npx wrangler deploy` | Publica en Cloudflare (requiere `npx wrangler login` la primera vez) |

## Estructura

- `src/pages/`: una página por sección. `/identidad` es el documento de identidad visual (noindex).
- `src/components/`: cabecera, cierre, banda «Hablemos», hero con el nombre fijo, año solar, informe del proceso, preguntas.
- `src/content/proyectos/`: un proyecto por carpeta (`index.md` + imágenes).
- `src/content/articulos/`: artículos de Conocimiento.
- `src/data/`: contacto, navegación, soluciones y datos del estudio.
- `src/styles/global.css`: tokens de color, tipografía y movimiento.
- `public/_redirects`: redirecciones 301 desde las URLs de la web anterior.

## Subir un proyecto

1. Crea `src/content/proyectos/<nombre-del-proyecto>/` con las fotos.
2. Copia el `index.md` de `vivienda-energia-cero-cucuta` y cambia los datos. El esquema está en `src/content.config.ts`; si falta un campo obligatorio, el build falla y dice cuál.
3. `estado` puede ser `Estudio`, `En obra` o `Construido`. Solo datos reales.

## Subir un artículo

Añade un `.md` en `src/content/articulos/` con `titulo`, `titular` (máximo 40 caracteres), `resumen`, `fecha`, `portada` y `portada_alt`. En la fase 2, los dueños podrán editar estos mismos archivos desde un CMS.
