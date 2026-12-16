import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Proyectos y estudios. Subir una obra = añadir un .md en src/content/proyectos con sus fotos al lado.
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      resumen: z.string(),
      estado: z.enum(['Estudio', 'En obra', 'Construido']),
      ubicacion: z.string(),
      tipo: z.string(),
      anio: z.number().optional(),
      cliente: z.string().optional(),
      arquitectura: z.string().optional(),
      participacion: z.array(z.string()),
      sistema: z.string(),
      superficie_m2: z.number().optional(),
      potencia_kwp: z.number(),
      generacion_mwh: z.number(),
      fuente_datos: z.string(),
      portada: image(),
      portada_alt: z.string(),
      galeria: z.array(z.object({ grupo: z.enum(['Arquitectura', 'Ingeniería']).default('Arquitectura'), src: image(), alt: z.string(), pie: z.string().optional() })).default([]),
      superficies: z
        .array(z.object({ nombre: z.string(), tecnologia: z.string(), kwp: z.number(), mwh: z.number() }))
        .default([]),
      orden: z.number().default(0),
      destacado: z.boolean().default(false),
    }),
});

// Artículos del área Conocimiento. En la fase 2 los editará un CMS sobre estos mismos archivos.
const articulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articulos' }),
  schema: ({ image }) => z.object({
    titulo: z.string(),
    /** Titular corto para la página y los listados: dos líneas como máximo. */
    titular: z.string().max(40),
    resumen: z.string(),
    fecha: z.coerce.date(),
    tipo: z.enum(['Guía', 'Artículo']).default('Artículo'),
    destacado: z.boolean().default(false),
    borrador: z.boolean().default(false),
    portada: image(),
    portada_alt: z.string(),
    portada_pie: z.string().optional(),
  }),
});

export const collections = { proyectos, articulos };
