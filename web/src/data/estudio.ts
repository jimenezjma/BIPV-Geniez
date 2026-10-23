// Estudio "Proyecto vivienda energía cero, Cúcuta" (Geniez).
// Fuente: la hoja "Calculadora generación de energía" de Geniez, PVWatts (NREL) y BIMsolar,
// tal como se publicaron en la web anterior. Es un estudio, no una obra construida.

export const superficies = [
  { nombre: 'Fachada costado oeste', tecnologia: 'Panel flexible CIGS thin film', kwp: 3.3, mwh: 2.19 },
  { nombre: 'Cubierta terraza', tecnologia: 'Teja solar', kwp: 5.04, mwh: 6.656 },
  { nombre: 'Escalera', tecnologia: 'Vidrio BIPV transparente CdTe', kwp: 5.4, mwh: 3.477 },
  { nombre: 'Barandillas', tecnologia: 'Vidrio BIPV opaco', kwp: 5.32, mwh: 3.027 },
  { nombre: 'Pérgola costado sur', tecnologia: 'Vidrio BIPV de color', kwp: 3.1, mwh: 4.29 },
] as const;

export const total = { kwp: 22.16, mwhPvwatts: 19.64, mwhBimsolar: 23.93 };

// PVWatts para la cubierta terraza (5,04 kW, 14° de inclinación, acimut 20°), Cúcuta 7,93° N.
export const anoSolar = [
  { mes: 'Enero', corto: 'Ene', radiacion: 4.38, kwh: 479 },
  { mes: 'Febrero', corto: 'Feb', radiacion: 4.94, kwh: 489 },
  { mes: 'Marzo', corto: 'Mar', radiacion: 4.8, kwh: 523 },
  { mes: 'Abril', corto: 'Abr', radiacion: 5.04, kwh: 534 },
  { mes: 'Mayo', corto: 'May', radiacion: 5.62, kwh: 619 },
  { mes: 'Junio', corto: 'Jun', radiacion: 5.54, kwh: 593 },
  { mes: 'Julio', corto: 'Jul', radiacion: 5.61, kwh: 623 },
  { mes: 'Agosto', corto: 'Ago', radiacion: 5.97, kwh: 662 },
  { mes: 'Septiembre', corto: 'Sep', radiacion: 5.81, kwh: 617 },
  { mes: 'Octubre', corto: 'Oct', radiacion: 5.28, kwh: 580 },
  { mes: 'Noviembre', corto: 'Nov', radiacion: 4.4, kwh: 470 },
  { mes: 'Diciembre', corto: 'Dic', radiacion: 4.24, kwh: 467 },
] as const;

export const anual = { radiacion: 5.14, kwh: 6656 };

export const fmt = (n: number, d = 2) =>
  n.toLocaleString('es-CO', { minimumFractionDigits: d, maximumFractionDigits: d });
