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
    /** Título del carrusel, en palabras simples. `nombre` queda como etiqueta pequeña. */
    titular: z.string().max(40),
    /** Carrusel de la portada: dibujo de src/components/Icono.astro, una frase y tres ejemplos cortos */
    icono: z.string(),
    frase: z.string().max(100),
    ejemplos: z.array(z.string().max(32)).length(3),
    orden: z.number(),
  }),
});

/** Guías: artículos que responden lo que buscan las pymes en Google. Una por archivo, en src/content/guias. */
const guias = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/guias' }),
  schema: z.object({
    /** Título que aparece en Google */
    titulo: z.string().max(65),
    descripcion: z.string().min(50).max(170),
    /** Título grande de la página */
    titular: z.string(),
    /** Una o dos frases para la lista de guías */
    resumen: z.string(),
    fecha: z.coerce.date(),
    actualizada: z.coerce.date().optional(),
    /** Servicio relacionado (nombre del archivo en src/content/servicios, sin .md) */
    servicio: z.string(),
    /** Con true no se publica */
    borrador: z.boolean().default(false),
  }),
});

export const collections = { servicios, guias };
