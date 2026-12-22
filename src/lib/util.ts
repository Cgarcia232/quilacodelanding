import { getCollection } from 'astro:content';
import { sitio } from '../datos.ts';

/** Enlace que abre WhatsApp con el mensaje escrito. Sin número, usa el principal (sitio.whatsapp). */
export const enlaceWhatsapp = (texto: string, numero = sitio.whatsapp) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

/** 56912345678 -> +56 9 1234 5678 */
export const telefonoLegible = (n: string) => `+${n.replace(/^56(9)(\d{4})(\d{4})$/, '56 $1 $2 $3')}`;

/**
 * Ruta interna del sitio: '/servicios/' -> '/servicios/' en quilacode.cl,
 * o '/quilacodelanding/servicios/' cuando el sitio vive en una subcarpeta (GitHub Pages).
 */
export const ruta = (r: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + r;

/** Dirección completa, con dominio, de una ruta interna. */
export const absoluta = (r: string) => new URL(ruta(r), import.meta.env.SITE).href;

export async function serviciosOrdenados() {
  return (await getCollection('servicios')).sort((a, b) => a.data.orden - b.data.orden);
}

/** Guías publicadas, de la más nueva a la más antigua. */
export async function guiasPublicadas() {
  return (await getCollection('guias', (g) => !g.data.borrador)).sort((a, b) => +b.data.fecha - +a.data.fecha);
}

/** 2026-12-21 -> 21 de diciembre de 2026 */
export const fechaLegible = (f: Date) =>
  f.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
