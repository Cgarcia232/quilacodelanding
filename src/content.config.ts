import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const servicios = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/servicios' }),
  schema: z.object({
    nombre: z.string(),
    /** Título que aparece en Google */
    titulo: z.string().max(65),
    descripcion: z.string().min(50).max(170),
    /** El problema del cliente, en una pregunta */
    pregunta: z.string(),
    resumen: z.string(),
    incluye: z.array(z.string()),
    orden: z.number(),
  }),
});

export const collections = { servicios };
