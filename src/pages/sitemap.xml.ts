import type { APIRoute } from 'astro';
import { seguros } from '../data/site';

// Mapa del sitio para Google: solo páginas publicadas (datos confirmados).
export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://mendozabroker.com.ar/').replace(/\/$/, '') + import.meta.env.BASE_URL.replace(/\/$/, '');
  const rutas = [
    '/', '/personas', '/empresas',
    ...seguros.personas.filter((s) => s.confirmado).map((s) => `/personas/${s.slug}`),
    ...seguros.empresas.filter((s) => s.confirmado).map((s) => `/empresas/${s.slug}`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rutas.map((r) => `  <url><loc>${base}${r}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
