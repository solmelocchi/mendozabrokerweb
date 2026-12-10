// Contenido de cada página de seguro: corto, visual y para elegir.
// `revisado: false` = opciones generales del rubro: se publican, pero en desarrollo muestran
// una marca para que Mendoza Broker las revise. Lo de carga sale de sus presentaciones.

export type Plan = { nombre: string; bajada: string; cubre: (boolean | string)[] };
export type Opcion = { nombre: string; icono: string };

export type Cobertura = {
  titulo: string;
  bajada: string;
  datos: string[];
  revisado: boolean;
} & (
  | { modo: 'planes'; filas: string[]; planes: Plan[] }
  | { modo: 'armar'; opciones: Opcion[] }
  | { modo: 'perfiles'; perfiles: { nombre: string; bajada: string; items: string[]; mensaje: string }[] }
);

export const coberturas: Record<string, Cobertura> = {
  automotores: {
    titulo: 'Tu auto, con el plan que necesitás.',
    bajada: 'Elegí el nivel de cobertura y lo cotizamos en varias compañías.',
    modo: 'planes',
    filas: ['Daños a otras personas y vehículos', 'Robo e incendio total', 'Robo e incendio parcial', 'Destrucción total por accidente', 'Granizo', 'Daños propios por accidente', 'Asistencia y remolque'],
    planes: [
      { nombre: 'Responsabilidad civil', bajada: 'Lo obligatorio para circular.', cubre: [true, false, false, false, false, false, 'Según compañía'] },
      { nombre: 'Terceros completo', bajada: 'Robo, incendio y destrucción total.', cubre: [true, true, true, true, 'Según plan', false, true] },
      { nombre: 'Todo riesgo', bajada: 'También los daños de tu propio auto.', cubre: [true, true, true, true, true, 'Con o sin franquicia', true] },
    ],
    datos: ['Marca, modelo y año', 'Si tiene GNC', 'Código postal', 'Uso particular o comercial'],
    revisado: false,
  },
  hogar: {
    titulo: 'Tu casa y todo lo que hay adentro.',
    bajada: 'Marcá lo que querés cubrir y te armamos la propuesta.',
    modo: 'armar',
    opciones: [
      { nombre: 'Incendio', icono: 'flame' }, { nombre: 'Robo', icono: 'lock' }, { nombre: 'Responsabilidad civil', icono: 'users' },
      { nombre: 'Daños por agua', icono: 'drop' }, { nombre: 'Cristales', icono: 'window' }, { nombre: 'Electrodomésticos y electrónica', icono: 'plug' },
    ],
    datos: ['Casa o departamento', 'Propia o alquilada', 'Metros cuadrados', 'Ubicación'],
    revisado: false,
  },
  'vida-y-salud': {
    titulo: 'Un respaldo para los que más querés.',
    bajada: 'Marcá qué te interesa y te mostramos las opciones.',
    modo: 'armar',
    opciones: [
      { nombre: 'Vida individual', icono: 'heart' }, { nombre: 'Vida para mi familia', icono: 'users' },
      { nombre: 'Invalidez', icono: 'shield' }, { nombre: 'Salud', icono: 'plus' },
    ],
    datos: ['Edad de cada persona', 'Capital o plan que buscás'],
    revisado: false,
  },
  'accidentes-personales': {
    titulo: 'Cubierto en lo que hacés todos los días.',
    bajada: 'Para tu trabajo, tu deporte o un período puntual.',
    modo: 'armar',
    opciones: [
      { nombre: 'Muerte accidental', icono: 'shield' }, { nombre: 'Invalidez por accidente', icono: 'users' }, { nombre: 'Gastos médicos', icono: 'plus' },
    ],
    datos: ['Actividad u ocupación', 'Período a cubrir', 'Capital'],
    revisado: false,
  },
  caucion: {
    titulo: 'La garantía que te piden, sin vueltas.',
    bajada: 'Una aseguradora respalda tu alquiler o tu contrato.',
    modo: 'armar',
    opciones: [{ nombre: 'Garantía de alquiler', icono: 'home' }, { nombre: 'Garantía de contratos', icono: 'file' }],
    datos: ['Tipo de garantía', 'Monto y plazo', 'Datos del contrato'],
    revisado: false,
  },
  'transporte-y-carga': {
    titulo: 'Tu carga asegurada de origen a destino.',
    bajada: 'Carga por carga, con certificado online en 5 minutos.',
    modo: 'perfiles',
    perfiles: [
      { nombre: 'Despacho mercadería', bajada: 'Tu mercadería asegurada hasta el destino final.', items: ['Sin costo fijo', 'Todos los tramos', 'Cualquier condición de venta', 'Plazo para pagar'], mensaje: 'Hola, despacho mercadería y quiero cotizar un seguro de carga.' },
      { nombre: 'Soy transportista', bajada: 'Cada viaje sale con la carga asegurada.', items: ['Se paga por viaje', 'Certificado antes de salir', 'Rutas nacionales e internacionales', 'Un plus para tu cliente'], mensaje: 'Hola, soy transportista y quiero asegurar la carga de mis viajes.' },
      { nombre: 'Coordino embarques', bajada: 'El seguro en cada embarque que coordinás.', items: ['Certificado online en 5 minutos', 'Cualquier Incoterm', 'Cobertura multimodal', 'Siniestros a cargo nuestro'], mensaje: 'Hola, soy agente de carga y quiero sumar el seguro a mis embarques.' },
    ],
    datos: ['Despachos por mes', 'Tipo de mercadería', 'Rutas habituales'],
    revisado: true,
  },
  art: {
    titulo: 'Tu equipo cubierto, tu empresa en regla.',
    bajada: 'La ART es obligatoria si tenés empleados. Te ayudamos a elegirla y te acompañamos en cada siniestro.',
    modo: 'armar',
    opciones: [{ nombre: 'Alta de ART', icono: 'hardhat' }, { nombre: 'Cambio de ART', icono: 'compare' }, { nombre: 'Prevención de riesgos', icono: 'shield' }],
    datos: ['Actividad de la empresa', 'Cantidad de empleados', 'Masa salarial'],
    revisado: false,
  },
  patrimoniales: {
    titulo: 'Lo que construiste, bien asegurado.',
    bajada: 'Marcá qué querés proteger de tu empresa.',
    modo: 'armar',
    opciones: [
      { nombre: 'Incendio', icono: 'flame' }, { nombre: 'Robo', icono: 'lock' }, { nombre: 'Responsabilidad civil', icono: 'users' },
      { nombre: 'Equipos electrónicos', icono: 'plug' }, { nombre: 'Todo riesgo operativo', icono: 'building' },
    ],
    datos: ['Actividad', 'Ubicación', 'Valores a asegurar'],
    revisado: false,
  },
  'instituciones-educativas': {
    titulo: 'Para que la escuela siga funcionando.',
    bajada: 'Edificios, personal y alumnos, en una propuesta a medida.',
    modo: 'armar',
    opciones: [{ nombre: 'Edificios e instalaciones', icono: 'school' }, { nombre: 'Responsabilidad civil', icono: 'users' }, { nombre: 'Accidentes de alumnos y personal', icono: 'shield' }],
    datos: ['Cantidad de alumnos y personal', 'Niveles educativos', 'Ubicación'],
    revisado: false,
  },
  'integral-de-comercio': {
    titulo: 'Tu local y tu mercadería en una sola póliza.',
    bajada: 'Marcá qué querés cubrir de tu comercio.',
    modo: 'armar',
    opciones: [{ nombre: 'Incendio', icono: 'flame' }, { nombre: 'Robo', icono: 'lock' }, { nombre: 'Responsabilidad civil', icono: 'users' }, { nombre: 'Cristales y carteles', icono: 'window' }],
    datos: ['Rubro', 'Metros cuadrados', 'Valor de mercadería'],
    revisado: false,
  },
};
