// Fachadas BIPV de referencia en el mundo. Fotos con licencia abierta (Wikimedia Commons).
// No son obras de Geniez y nunca se presentan como tales: se rotulan como referencia y se acreditan.
import type { ImageMetadata } from 'astro';
import cis from '../assets/mundo/copenhagen-international-school-solar-facade.jpg';
import csem from '../assets/mundo/scem-photovoltaic-facade.jpg';
import zpv from '../assets/mundo/solar-cells-mounted-on-the-glass-facade.jpg';

export interface Referencia {
  img: ImageMetadata;
  alt: string;
  obra: string;
  lugar: string;
  solucion: string;
  credito: string;
  licencia: string;
  fuente: string;
  /** Punto focal para object-position. */
  foco: string;
}

export const referencias: Referencia[] = [
  {
    img: cis,
    alt: 'Copenhagen International School: un edificio revestido por completo con paneles solares azules de distintos tonos, junto al agua',
    obra: 'Copenhagen International School',
    lugar: 'Copenhague, Dinamarca',
    solucion: 'Fachada solar de color',
    credito: 'Marta Victoria',
    licencia: 'CC BY-SA 4.0',
    fuente: 'https://commons.wikimedia.org/wiki/File:Copenhagen_International_School_(solar_fa%C3%A7ade).jpg',
    foco: '62% 40%',
  },
  {
    img: csem,
    alt: 'Fachada del CSEM en Neuchâtel cubierta por una pantalla de módulos fotovoltaicos',
    obra: 'CSEM, arquitecto Laurent Geninasca',
    lugar: 'Neuchâtel, Suiza',
    solucion: 'Pantalla fotovoltaica de fachada',
    credito: 'Manuel Schmalstieg',
    licencia: 'CC BY-SA 4.0',
    fuente: 'https://commons.wikimedia.org/wiki/File:SCEM_photovoltaic_facade.jpg',
    foco: '55% 50%',
  },
  {
    img: zpv,
    alt: 'Células solares montadas sobre la fachada de vidrio del Centro de Fotovoltaica y Energías Renovables de Berlín-Adlershof',
    obra: 'Centro de Fotovoltaica y Energías Renovables (ZPV)',
    lugar: 'Berlín, Alemania',
    solucion: 'Vidrio fotovoltaico en fachada',
    credito: 'Nylki',
    licencia: 'CC BY-SA 4.0',
    fuente: 'https://commons.wikimedia.org/wiki/File:Solar_cells_mounted_on_the_glass_facade_of_Center_for_Photovoltaics_and_Renewable_Energies_(ZPV)_in_Berlin-Adlershof,_2025-09-25.jpeg',
    foco: '50% 35%',
  },
];
