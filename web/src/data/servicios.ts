// Los servicios de Geniez, en el orden en que ocurren. Textos basados en los de la web anterior.
export const servicios = [
  {
    id: 'viabilidad',
    nombre: 'Estudio de viabilidad y costos',
    texto: 'Comprobamos que el proyecto tiene sentido y armamos un presupuesto completo: equipos, materiales, mano de obra, diseños eléctricos, trámites y puesta en marcha.',
    recibes: 'Un informe con costos claros desde el inicio',
  },
  {
    id: 'dimensionamiento',
    nombre: 'Dimensionamiento fotovoltaico',
    texto: 'Analizamos la radiación solar de la ubicación real y calculamos con software especializado cuánto genera cada superficie.',
    recibes: 'La potencia en kWp y la energía en MWh al año, mes a mes',
  },
  {
    id: 'diseno',
    nombre: 'Diseño arquitectónico integrado',
    texto: 'Llevamos la energía a fachadas y cubiertas sin sacrificar el diseño original, integrando los módulos (BIPV) o añadiéndolos (BAPV).',
    recibes: 'El modelo 3D con cada superficie que genera',
  },
  {
    id: 'ejecucion',
    nombre: 'Ingeniería y ejecución',
    texto: 'Convertimos el diseño en planos para obra, acompañamos la instalación con mano de obra calificada y dejamos el sistema conectado.',
    recibes: 'Un sistema funcionando y conectado',
  },
] as const;
