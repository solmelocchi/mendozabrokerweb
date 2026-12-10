import { defineConfig } from 'astro/config';

// En GitHub Pages la web vive en /mendozabrokerweb/: el flujo de publicación define BASE_PATH y SITE_URL.
// Sin esas variables (en tu compu o con el dominio propio) se usa la raíz y mendozabroker.com.ar.
export default defineConfig({
  site: process.env.SITE_URL || 'https://mendozabroker.com.ar',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
