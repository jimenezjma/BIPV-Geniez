import { z } from 'zod';
import rawSite from '../data/site.json';
import rawOffers from '../data/offers.json';
const faq = z.object({ question: z.string().min(1), answer: z.string().min(1) });
export const site = z
  .object({
    name: z.string().min(1),
    email: z.email(),
    phone: z.string().regex(/^\d{8,15}$/),
    phoneDisplay: z.string(),
    city: z.string(),
    address: z.string(),
    heroTitle: z.string().min(1),
    heroDescription: z.string().min(1),
    team: z.array(z.object({ name: z.string(), role: z.string() })),
  })
  .parse(rawSite);
export const offers = z
  .object({
    consulting: z.object({ title: z.string(), description: z.string(), faqs: z.array(faq) }),
    panels: z.object({
      title: z.string(),
      description: z.string(),
      faqs: z.array(faq),
      models: z
        .array(
          z.object({
            name: z.string().min(1),
            description: z.string(),
            datasheet: z.string().optional(),
            image: z.string().optional(),
            imageAlt: z.string().optional(),
          }),
        )
        .default([]),
    }),
  })
  .parse(rawOffers);
export const whatsapp = (interest = 'mi proyecto') =>
  `https://wa.me/${site.phone}?text=${encodeURIComponent(`Hola, Geniez. Quisiera información sobre ${interest}.`)}`;
export const phases = [
  {
    title: 'Entender el proyecto',
    text: 'Definimos el alcance, las necesidades y el papel de la energía fotovoltaica en tu edificio.',
  },
  {
    title: 'Evaluar las posibilidades',
    text: 'Estudiamos la prefactibilidad y las opciones de módulos BIPV o BAPV para fachadas y cubiertas.',
  },
  {
    title: 'Dimensionar el sistema',
    text: 'Analizamos la irradiación y estimamos la generación para las condiciones de tu proyecto.',
  },
  {
    title: 'Estructurar la inversión',
    text: 'Desarrollamos costos y análisis financiero, considerando el presupuesto disponible.',
  },
  {
    title: 'Acompañar la ejecución',
    text: 'Asesoramos en la selección de proveedores, contratación y seguimiento de la obra.',
  },
];
