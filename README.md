# Mendoza Broker · web

Sitio de Mendoza Broker, asesores de seguros en Luján de Cuyo, Mendoza. Hecho con [Astro](https://astro.build): HTML, CSS y JavaScript en componentes, que se compilan a páginas estáticas.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera la web final en dist/
npm run preview  # muestra la versión final
```

## Dónde está cada cosa

- `src/data/site.ts`: contacto, seguros, aseguradoras, cifras y accesos. Lo que tiene `confirmado: false` se ve en desarrollo con una marca amarilla y no se publica.
- `src/data/coberturas.ts`: planes y opciones de cada página de seguro.
- `src/styles/global.css`: sistema de diseño (colores, tipografía, espaciado de 8 px, radios).
- `src/components/`: secciones y piezas reutilizables.
- `src/pages/`: inicio, `/personas`, `/empresas`, una página por seguro, 404 y `sitemap.xml`.
- `public/_redirects`: redirecciones de las direcciones de la web anterior.

## Pendiente

- Servicio de envío del formulario (hoy arma el mensaje y lo abre en WhatsApp).
- Datos a confirmar con Mendoza Broker (marcados en amarillo en desarrollo).
- Hosting y dominio.
