// @ts-check
import { defineConfig, envField } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://svelpy.com",
  // Las páginas siguen siendo estáticas; solo /api/contact se ejecuta en el servidor.
  // imageService "compile": las imágenes se optimizan con sharp en la build (Cloudflare no lo soporta en runtime).
  adapter: cloudflare({ imageService: "compile" }),
  // Genera /sitemap-index.xml en la build. Solo entran las páginas indexables:
  // las legales y la 404 llevan noindex (LegalLayout), así que quedan fuera.
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|privacidad|terminos|cookies)\/?$/.test(page),
    }),
  ],
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: "server", access: "secret" }),
      CONTACT_TO: envField.string({
        context: "server",
        access: "secret",
        default: "soporte@svelpy.com",
      }),
      CONTACT_FROM: envField.string({
        context: "server",
        access: "secret",
        default: "Svelpy Web <contacto@mail.svelpy.com>",
      }),
      // Cloudflare Turnstile (anti-spam del formulario). Ambas son opcionales: sin la
      // clave del sitio no se muestra el captcha y sin la secreta no se verifica.
      // La clave del sitio se inyecta en la build: debe estar definida al compilar.
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
      TURNSTILE_SECRET_KEY: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
