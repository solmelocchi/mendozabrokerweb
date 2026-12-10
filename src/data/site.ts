// Todos los datos de la web salen de este archivo.
// Lo que tiene `confirmado: false` se ve en desarrollo con una marca amarilla
// y NO se publica en la versión final hasta que Mendoza Broker lo confirme.

export const mostrar = (item: { confirmado: boolean }) => item.confirmado || import.meta.env.DEV;

// Rutas internas: agrega la base del sitio (por ejemplo /mendozabrokerweb en GitHub Pages).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const r = (ruta: string) => (/^(https?:|mailto:|tel:)/.test(ruta) ? ruta : BASE + ruta);

export const site = {
  nombre: 'Mendoza Broker',
  bajada: 'Asesores de Seguros',
  lema: 'El valor de la palabra.',
  url: 'https://mendozabroker.com.ar',
  // Número que figura hoy en la web. Las presentaciones usan otro (261 342 4839): confirmar cuál va.
  whatsapp: { numero: '5492615413000', visible: '261 541 3000', confirmado: false },
  direccion: {
    calle: 'España 99',
    ciudad: 'Luján de Cuyo',
    provincia: 'Mendoza',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Espa%C3%B1a+99%2C+Luj%C3%A1n+de+Cuyo%2C+Mendoza',
  },
  redes: {
    instagram: 'https://www.instagram.com/mendozabroker/',
    facebook: 'https://www.facebook.com/mendozabroker.seguros/',
  },
  // Si queda vacío, el formulario arma el mensaje y lo manda por WhatsApp.
  formEndpoint: '',
};

export const waLink = (texto: string) =>
  `https://wa.me/${site.whatsapp.numero}?text=${encodeURIComponent(texto)}`;

export type Seguro = {
  slug: string;
  nombre: string;
  resumen: string;
  icono: string;
  mensaje: string;
  confirmado: boolean;
};

export const seguros: { personas: Seguro[]; empresas: Seguro[] } = {
  personas: [
    { slug: 'automotores', nombre: 'Automotores', resumen: 'Coberturas para tu vehículo, comparadas entre varias aseguradoras.', icono: 'car', mensaje: 'Hola, quiero cotizar el seguro de mi auto.', confirmado: true },
    { slug: 'hogar', nombre: 'Hogar', resumen: 'Protección para tu casa y para lo que hay adentro.', icono: 'home', mensaje: 'Hola, quiero cotizar un seguro de hogar.', confirmado: true },
    { slug: 'vida-y-salud', nombre: 'Vida y salud', resumen: 'Respaldo económico y cuidado para vos y tu familia.', icono: 'heart', mensaje: 'Hola, quiero consultar por un seguro de vida o salud.', confirmado: true },
    { slug: 'accidentes-personales', nombre: 'Accidentes personales', resumen: 'Cobertura ante accidentes en el trabajo o en la vida diaria.', icono: 'shield', mensaje: 'Hola, quiero consultar por un seguro de accidentes personales.', confirmado: true },
    { slug: 'caucion', nombre: 'Caución', resumen: 'Garantías para alquileres y contratos.', icono: 'file', mensaje: 'Hola, quiero consultar por un seguro de caución.', confirmado: true },
  ],
  empresas: [
    { slug: 'transporte-y-carga', nombre: 'Transporte y carga', resumen: 'Cada carga asegurada de origen a destino, con certificado online en 5 minutos.', icono: 'truck', mensaje: 'Hola, quiero cotizar un seguro de carga.', confirmado: true },
    { slug: 'art', nombre: 'ART', resumen: 'Cobertura de riesgos del trabajo para tu equipo.', icono: 'hardhat', mensaje: 'Hola, quiero consultar por ART para mi empresa.', confirmado: true },
    { slug: 'patrimoniales', nombre: 'Patrimoniales', resumen: 'Bienes, instalaciones y activos de tu empresa.', icono: 'building', mensaje: 'Hola, quiero consultar por seguros patrimoniales para mi empresa.', confirmado: true },
    { slug: 'instituciones-educativas', nombre: 'Instituciones educativas', resumen: 'Cobertura para edificios, personal y alumnos.', icono: 'school', mensaje: 'Hola, quiero consultar por seguros para una institución educativa.', confirmado: true },
    { slug: 'integral-de-comercio', nombre: 'Integral de comercio', resumen: 'Tu local y tu mercadería en una sola póliza.', icono: 'store', mensaje: 'Hola, quiero consultar por un seguro integral de comercio.', confirmado: true },
  ],
};

// Opciones del selector del inicio: cada una arma su propio mensaje de WhatsApp.
export const selector = [
  { id: 'auto', etiqueta: 'Mi auto', mensaje: 'Hola, quiero cotizar el seguro de mi auto.', enlace: r('/personas/automotores'), textoEnlace: 'Ver coberturas para autos' },
  { id: 'casa', etiqueta: 'Mi casa', mensaje: 'Hola, quiero cotizar un seguro de hogar.', enlace: r('/personas/hogar'), textoEnlace: 'Ver coberturas de hogar' },
  { id: 'vida', etiqueta: 'Vida y salud', mensaje: 'Hola, quiero consultar por un seguro de vida o salud.', enlace: r('/personas/vida-y-salud'), textoEnlace: 'Ver seguros de vida y salud' },
  { id: 'empresa', etiqueta: 'Mi empresa', mensaje: 'Hola, quiero asesoramiento en seguros para mi empresa.', enlace: r('/empresas'), textoEnlace: 'Ver seguros para empresas' },
  { id: 'carga', etiqueta: 'Una carga', mensaje: 'Hola, quiero cotizar un seguro de carga.', enlace: r('/empresas/transporte-y-carga'), textoEnlace: 'Ver el seguro de carga' },
];

// Logos: de la web anterior y los que pasó Mendoza Broker.
export const aseguradoras = [
  { nombre: 'Sancor Seguros', logo: '/aseguradoras/sancor.png', confirmado: true },
  { nombre: 'Galicia Seguros', logo: '/aseguradoras/galicia.png', confirmado: true },
  { nombre: 'Allianz', logo: '/aseguradoras/allianz.png', confirmado: true },
  { nombre: 'Zurich', logo: '/aseguradoras/zurich.png', confirmado: true },
  { nombre: 'Chubb', logo: '/aseguradoras/chubb.png', confirmado: true },
  { nombre: 'La Mercantil Andina', logo: '/aseguradoras/mercantil-andina.png', confirmado: true },
  { nombre: 'Provincia Seguros', logo: '/aseguradoras/provincia.png', confirmado: true },
  { nombre: 'San Cristóbal Seguros', logo: '/aseguradoras/san-cristobal.png', confirmado: true },
  { nombre: 'Experta Seguros', logo: '/aseguradoras/experta.png', confirmado: true },
  { nombre: 'Integrity Seguros', logo: '/aseguradoras/integrity.png', confirmado: true },
  { nombre: 'Everest', logo: '/aseguradoras/everest.png', confirmado: true },
  { nombre: 'Woranz', logo: '/aseguradoras/woranz.png', confirmado: true },
];

// Cifras confirmadas por Mendoza Broker. `numero` es lo que cuenta la animación.
export const cifras = [
  { prefijo: '+', numero: 25, texto: 'años asesorando a personas y empresas', confirmado: true },
  { prefijo: '', numero: 683, texto: 'empresas aseguradas', confirmado: true },
  { prefijo: '', numero: 2886, texto: 'siniestros atendidos', confirmado: true },
];

export const premio = {
  texto: 'Primer premio de Sancor Seguros al mayor crecimiento trimestral de la Región Cuyo.',
  confirmado: true,
};

export const valores = ['Honestidad', 'Excelencia', 'Profesionalismo', 'Compromiso', 'Lealtad', 'Mejora continua'];

// Accesos secundarios: se publican cuando se confirme cómo funciona cada canal.
export const accesos = [
  { texto: 'Tuve un siniestro', href: r('/#siniestros'), confirmado: true },
  { texto: 'Soy cliente', href: r('/#contacto'), confirmado: true },
  { texto: 'Soy productor', href: r('/#productores'), confirmado: true },
];
