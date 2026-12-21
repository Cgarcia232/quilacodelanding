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
    /** Carrusel de la portada: dibujo de src/components/Icono.astro, una frase y tres ejemplos cortos */
    icono: z.string(),
    frase: z.string().max(90),
    ejemplos: z.array(z.string().max(32)).length(3),
    orden: z.number(),
  }),
});

export const collections = { servicios };
