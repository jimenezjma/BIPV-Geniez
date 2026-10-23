import type { ImageMetadata } from 'astro';
import aereaCubierta from '../assets/estudio/render/aerea-cubierta.jpg';
import aereaFachada from '../assets/estudio/render/aerea-fachada.jpg';
import pergolaVidrio from '../assets/soluciones/pergola-vidrio.jpg';
import escalera from '../assets/estudio/render/interior-escalera.jpg';
import bimsolar from '../assets/estudio/bimsolar.jpg';
import jardin from '../assets/estudio/render/jardin-posterior.jpg';

export interface Solucion {
  id: string;
  nombre: string;
  corto: string;
  frase: string;
  texto: string;
  tecnologias: string[];
  enEstudio?: string;
  img: ImageMetadata;
  alt: string;
  /** contain para diagramas (no recortar sus rótulos), cover para renders. */
  encuadre?: 'cover' | 'contain';
}

export const soluciones: Solucion[] = [
  {
    id: 'cubiertas',
    nombre: 'Cubiertas y tejas solares',
    corto: 'Cubiertas',
    frase: 'La cubierta deja de ser solo techo.',
    texto: 'Tejas solares o módulos que hacen de cubierta: impermeabilizan, protegen y generan. Es la superficie que más produce en Cúcuta, porque el sol pasa casi vertical.',
    tecnologias: ['Teja solar', 'Módulos de cubierta', 'Cubiertas de terraza'],
    enEstudio: 'Cubierta terraza: 5,04 kWp y 6,66 MWh al año.',
    img: aereaCubierta,
    alt: 'Render aéreo de la vivienda energía cero: la cubierta solar sobre la terraza',
  },
  {
    id: 'fachadas',
    nombre: 'Fachadas solares',
    corto: 'Fachadas',
    frase: 'La piel del edificio también produce.',
    texto: 'Paneles opacos o semiflexibles de capa fina que sustituyen el revestimiento, también como fachada ventilada. Cerca del ecuador, las fachadas este y oeste reciben sol útil buena parte del día.',
    tecnologias: ['Panel flexible CIGS', 'Fachada ventilada solar', 'Revestimiento opaco'],
    enEstudio: 'Fachada costado oeste: 3,30 kWp y 2,19 MWh al año.',
    img: aereaFachada,
    alt: 'Render aéreo de la vivienda energía cero: fachada con celosía vertical, balcones con barandilla de vidrio y estacionamiento cubierto',
  },
  {
    id: 'vidrio',
    nombre: 'Vidrio fotovoltaico',
    corto: 'Vidrio',
    frase: 'Deja pasar la luz y genera con ella.',
    texto: 'Vidrio transparente, semitransparente o de color para ventanales, escaleras, lucernarios y muros cortina. Mantiene la vista y la luz natural, y reduce la ganancia de calor.',
    tecnologias: ['Vidrio transparente CdTe', 'Vidrio semitransparente', 'Vidrio de color'],
    enEstudio: 'Escalera: 5,40 kWp y 3,48 MWh al año.',
    img: escalera,
    alt: 'Render del interior de la vivienda energía cero: la escalera cerrada en vidrio deja entrar la luz natural',
  },
  {
    id: 'pergolas',
    nombre: 'Pérgolas y barandillas',
    corto: 'Pérgolas y barandillas',
    frase: 'Lo que da sombra o protege, también genera.',
    texto: 'Pérgolas, marquesinas, parqueaderos cubiertos y barandillas de vidrio que ya forman parte del proyecto. Generan sin ocupar superficie nueva.',
    tecnologias: ['Pérgola de vidrio de color', 'Barandilla de vidrio opaco', 'Marquesinas y parqueaderos'],
    enEstudio: 'Pérgola sur y barandillas: 8,42 kWp y 7,32 MWh al año.',
    img: pergolaVidrio,
    alt: 'Marquesina de módulos fotovoltaicos de vidrio sobre la entrada de un edificio acristalado, vista desde abajo contra el cielo azul',
  },
  {
    id: 'bapv',
    nombre: 'Sistemas fotovoltaicos (BAPV)',
    corto: 'BAPV',
    frase: 'Para el edificio que ya existe.',
    texto: 'Cuando el edificio está construido, montamos el sistema sobre él: cubiertas, terrazas y estructuras propias. Lo dimensionamos con el mismo rigor que un sistema integrado.',
    tecnologias: ['Cubierta existente', 'Estructuras propias', 'Retrofit'],
    img: bimsolar,
    alt: 'Modelo BIMsolar de una vivienda con módulos sobre la cubierta y su cálculo de generación',
  },
  {
    id: 'a-medida',
    nombre: 'Soluciones a medida',
    corto: 'A medida',
    frase: 'Cuando el proyecto no cabe en un catálogo.',
    texto: 'Elementos especiales, combinaciones de tecnologías y piezas diseñadas para un edificio concreto. Partimos del diseño del arquitecto y buscamos el módulo que encaja con él.',
    tecnologias: ['Combinación BIPV y BAPV', 'Piezas especiales', 'Coordinación con fabricantes'],
    img: jardin,
    alt: 'Render de la fachada posterior de la vivienda energía cero desde el jardín',
  },
];
