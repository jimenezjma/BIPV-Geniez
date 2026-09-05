# Sistema visual Geniez

Dirección aprobada: arquitectura editorial, fondo cálido claro, verde del logo y grafito. La vista inicial enfrenta una declaración tipográfica con un esquema de envolvente fotovoltaica explícitamente conceptual. No representa una obra real.

## Tokens y tipografía

Fuente de verdad: `src/styles/global.css`, con estilos de lectura en `src/styles/content.css`. `src/layouts/Layout.astro` importa Manrope Variable y Newsreader Variable mediante `@fontsource-variable`; ambas se sirven autoalojadas. Manrope es la fuente de interfaz y cuerpo (`--font`); Newsreader se usa en énfasis `em`, cifra de trayectoria y frase del pie (`--serif`).

| Token | Valor | Uso |
| --- | --- | --- |
| `--paper` | `#f6f5ef` | Fondo cálido |
| `--ink` | `#23362f` | Texto principal |
| `--green` | `#174d3c` | Acciones y énfasis |
| `--muted` | `#526359` | Texto secundario |
| `--line` | `#ccd2c7` | Separadores |
| `--sage` | `#e6eadc` | Secciones y superficies de apoyo |
| `--white` | `#fff` | Blanco disponible |

Cuerpo de 16 px con interlineado 1.7; párrafos hasta 65ch. H1 global fluido de 3 a 5.75rem y H2 de 2 a 3.2rem, ambos con peso 450 y espaciado negativo; las cabeceras interiores y el hero tienen ajustes propios. Contenedor de hasta 1240 px con 48 px de margen lateral inicial. Secciones con 90 px de espacio vertical, líneas de 1 px y bloques amplios sin acumulación de tarjetas.

## Componentes y modos de ruta

Todas las rutas comparten `Layout.astro`: logo existente, cabecera, navegación, enlace para saltar al contenido y pie. Persuade y Read describen la composición; no son variantes ni propiedades del layout.

- **Persuade — inicio y páginas de oferta:** hero o cabecera interior, ofertas separadas por líneas, bloques `.split`, fases numeradas y banda `.cta-band` verde. `SolarDiagram` presenta una envolvente solar geométrica conceptual con leyenda. `ArticleList` muestra artículos como filas con categoría, título y flecha.
- **Read — artículos:** `.page-head` con categoría, título, descripción, autor y fecha; `.prose-wrap` centrada de hasta 790 px y `.prose` con tamaño 1.03rem e interlineado 1.85. Imagen de portada opcional y CTA relacionada al final. Las tablas permiten desplazamiento horizontal y las citas usan fondo salvia.

Acciones `.button` rectangulares, altura mínima 52 px, con variantes `outline` y `light`; `.text-link` subrayada por borde y altura mínima 44 px. Campos transparentes con borde fino, sin redondeo y altura mínima 48 px; textarea de al menos 140 px. El consentimiento usa una casilla de 18 px. Mensajes de formulario en superficie salvia, con variante de error en tonos tierra. FAQ y menú de soluciones usan `details`/`summary`.

## Adaptación y movimiento

- **Hasta 1100 px:** márgenes laterales de 28 px y espacios más compactos en cabecera, hero y contacto.
- **Hasta 800 px:** cabecera de 84 px con menú desplegable, secciones de 60 px, CTA apilada y contacto en una columna; hero y formulario conservan dos columnas.
- **Hasta 580 px:** márgenes laterales de 20 px; hero, ofertas, bloques divididos, formulario, proyectos y galería pasan a una columna. El pie conserva dos columnas en su bloque superior, con el logo ocupando ambas.

Foco visible de 3 px con separación de 5 px. El menú expone `aria-expanded`; Escape cierra desplegables y devuelve el foco al botón móvil cuando corresponde. Movimiento discreto: transición de fondo de botones de 0.2 s y revelado del diagrama de 0.8 s desde 1100 px. `prefers-reduced-motion` elimina animaciones, transiciones y desplazamiento suave.

## Continuidad

Reutilizar las clases y componentes existentes al extender rutas; ajustar los tokens compartidos en sus fuentes de verdad. Imágenes reales solo si su procedencia y atribución están confirmadas. Mantener la leyenda conceptual del diagrama: no representa un proyecto ejecutado. La trayectoria arquitectónica pertenece a los fundadores, conforme a `PRODUCT.md`; no convertirla en antigüedad de la empresa ni experiencia fotovoltaica.
