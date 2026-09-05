# Geniez BIPV Energy — Web V1

Astro estático, TypeScript, CSS, Pages CMS y Cloudflare Pages. Formulario independiente en Pages Functions con Turnstile y Resend.

## Desarrollo

Node 24 LTS. `npm ci`, `npm run dev`. Para comprobación completa: `npm run build`, `npm test`, `npm run test:site`. `npm run pages:dev` sirve la compilación con la función local. Astro dev por sí solo no ejecuta Pages Functions.

Copiar `.env.example` a `.env` para configuración pública y `.dev.vars.example` a `.dev.vars` para secretos locales. No subirlos. Para probar Turnstile localmente usar las claves oficiales de prueba y el hostname/acción que devuelve el servicio; nunca las claves de prueba en producción. Las pruebas unitarias simulan los proveedores, sin enviar correos reales.

## Contenido y CMS

Conectar un repositorio GitHub del cliente a la aplicación alojada Pages CMS. La configuración `.pages.yml` presenta Artículos, Experiencia, Ofertas y Configuración general. Conceder acceso solo al repositorio necesario e invitar al editor. No es necesario instalar Pages CMS en Cloudflare.

Artículos y casos se guardan en Markdown, el resto en JSON. Crear primero en `draft`, completar contenido y pasar a `published` después de revisión. Borradores no generan rutas, listados ni sitemap. Guardar en main inicia la compilación de Pages; comprobar su resultado antes de dar por publicado el cambio. Un build fallido conserva el despliegue anterior. El editor debe consultar el estado en Cloudflare/GitHub.

La V1 no programa publicaciones por fecha: la fecha es editorial, el campo status controla la publicación. No cambiar un slug publicado sin agregar su redirección. Los medios de CMS se guardan en public/media; subir imágenes comprimidas (recomendado WebP, ancho hasta 1600 px) y completar su descripción. No subir documentos confidenciales: public/media es público, incluso si el artículo está en borrador.

La plantilla de caso es un borrador interno, no una obra real. La galería no se publica hasta tener material atribuible. Las métricas requieren base (estimated/measured), unidad, período y fuente en el cuerpo. En paneles, la lista vacía de modelos oculta el catálogo; añadir solo documentación verificada.

## Publicación en Cloudflare Pages

1. Crear/conectar el repositorio GitHub. Importarlo en Pages con producción `main`, Node 24, comando `npm run build`, salida `dist`. Esta aplicación no usa SSR ni adaptador de Astro.
2. Definir `PUBLIC_TURNSTILE_SITE_KEY`. Crear el widget para los hostnames reales; la aplicación usa acción `contact`. Configurar por separado los previews y su origen si se necesitan envíos allí.
3. Configurar en Pages los secretos `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_TO` y `CONTACT_FROM`. El FROM debe pertenecer a un dominio verificado en Resend; el destinatario no se toma del CMS. `ALLOWED_ORIGIN` debe coincidir exactamente con el origen servido, en producción `https://geniez.co`.
4. Configurar `PUBLIC_GOOGLE_SITE_VERIFICATION` y `PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN` si se utilizarán esos servicios. No contiene claves privadas.
5. Revisar artículos, privacidad y contactos con Geniez. Establecer `PUBLIC_LAUNCH_APPROVED=true` solo después. Hasta entonces robots y meta mantienen el sitio en noindex. Configurar esta variable solo en producción; los builds de otras ramas también quedan en noindex. El hostname pages.dev lleva X-Robots-Tag.
6. Añadir `geniez.co` como dominio personalizado y conectar DNS tras revisar staging. Establecer www → apex desde Cloudflare y no alterar MX o registros de correo existentes. Exportar la configuración anterior antes del cambio para permitir reversión.
7. Verificar recepción de una solicitud real en CONTACT_TO con permiso del responsable; comprobar respuesta, móvil, rutas, redirecciones y HTTPS. Enviar sitemap a Search Console. Revisar errores de función y estado de compilaciones.

No se desplegó ni se cambió DNS como parte del desarrollo local. El proyecto necesita cuentas y secretos reales antes de su lanzamiento. No se ha confirmado revisión editorial del cliente ni recepción real.

## API

POST /api/contacto acepta JSON: name, email, phone?, company?, location, interest (consultoria/paneles/otro), message, consent=true, token y website vacío (honeypot). Responde `{ok, message}`. Valida origen, método, tamaño, datos, consentimiento y verificación de Turnstile (success, hostname, action) antes de Resend. Devuelve éxito únicamente con aceptación y recibo del proveedor; no garantiza llegada a bandeja principal. No expone mensajes internos ni registra datos personales. Sin almacenamiento comercial ni suscripción automática.

Las validaciones del navegador son auxiliares; el servidor decide. Si hay error se conserva el formulario y se ofrece WhatsApp. Las solicitudes de correo se escapan al enviarse como texto plano. Secretos y destinatarios solo en Cloudflare. Configurar alertas de errores de proveedor desde el panel al activar la producción.

## Contenido pendiente y procedencia

Los textos comerciales se adaptaron del brochure de consultoría y del plan aprobado. Contactos y equipo se toman del brochure: requieren confirmación. Los tres artículos se prepararon para revisión técnica; no se presentan como aprobados. El artículo BIPV/BAPV incluye una fuente primaria externa.

Logo: `assets/LOGO GENIEZ BIPV Energy SAS PNG.png`, aportado por el usuario. Diagrama: SVG geométrico original de envolvente, etiquetado conceptual; no es una obra, render de proyecto ni promesa de desempeño. No se usaron fotos de terceros ni se atribuyeron los ejemplos del brochure a Geniez. Las fuentes Manrope y Newsreader se sirven localmente desde Fontsource (licencias incluidas en sus paquetes).

Redirecciones actuales: presentación de la empresa y galería verificadas en la web anterior. Antes del cambio de dominio inventariar el resto de URLs (sitemap/Search Console y exportación del proveedor anterior); mantener o migrar los artículos útiles. Los enlaces de artículos existentes no se redirigen a textos distintos sin revisar su contenido. Las páginas retiradas sin equivalente deben responder 404/410, no redirigirse todas al inicio.
