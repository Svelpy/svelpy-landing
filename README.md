# Svelpy · Landing

Sitio web de [Svelpy](https://svelpy.com): portada, servicios, clientes, preguntas frecuentes, formulario de contacto y páginas legales.

## Stack

- [Astro 5](https://astro.build) con páginas estáticas y una sola ruta en servidor (`/api/contact`).
- [Tailwind CSS 4](https://tailwindcss.com) (vía `@tailwindcss/vite`).
- [GSAP](https://gsap.com) para las animaciones (`src/scripts/animations.ts`).
- Despliegue en Cloudflare con `@astrojs/cloudflare`.
- Correos del formulario con [Resend](https://resend.com) y protección anti-spam con Cloudflare Turnstile.

Requiere Node 22.12 o superior.

## Comandos

| Comando           | Qué hace                                         |
| :---------------- | :----------------------------------------------- |
| `npm ci`          | Instala las dependencias                         |
| `npm run dev`     | Servidor local en `http://localhost:4321`        |
| `npm run build`   | Genera el sitio en `./dist/`                     |
| `npm run preview` | Sirve la build localmente para revisarla         |

## Dónde se edita cada cosa

- **Textos de la empresa, servicios, FAQ y redes:** `src/data/company.ts`.
- **Clientes del carrusel:** `src/data/clients.json` y su logo en `public/clients/`.
- **Páginas legales:** `src/data/legal.ts`.
- **Secciones de la portada:** `src/components/` (Hero, Clients, Services, About, Faq, Contact) y el orden en `src/pages/index.astro`.
- **Colores, tipografía y botones:** `src/styles/global.css`.

## Variables de entorno

Se configuran en Cloudflare (o en un archivo `.env` para desarrollo local).

| Variable                       | Tipo     | Uso                                                                     |
| :----------------------------- | :------- | :---------------------------------------------------------------------- |
| `RESEND_API_KEY`               | secreto  | Envío del formulario de contacto. Obligatoria.                          |
| `CONTACT_TO`                   | secreto  | Correo que recibe las consultas (por defecto `soporte@svelpy.com`).     |
| `CONTACT_FROM`                 | secreto  | Remitente de los correos (por defecto `Svelpy Web <contacto@mail.svelpy.com>`). |
| `PUBLIC_GA_ID`                 | pública  | ID de Google Analytics. Si existe, aparece el aviso de cookies y GA carga solo con consentimiento. |
| `PUBLIC_TURNSTILE_SITE_KEY`    | pública  | Clave del sitio de Cloudflare Turnstile. Si existe, el formulario muestra el captcha. |
| `TURNSTILE_SECRET_KEY`         | secreto  | Clave secreta de Turnstile. Si existe, el servidor rechaza envíos sin captcha válido. |

## SEO

La build genera `sitemap-index.xml` (solo con las páginas indexables) y `public/robots.txt` lo anuncia. Las páginas legales y la 404 llevan `noindex`.
