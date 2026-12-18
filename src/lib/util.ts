import { getCollection } from 'astro:content';
import { sitio } from '../datos.ts';

export const enlaceWhatsapp = (texto: string) => `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(texto)}`;

/** 56912345678 -> +56 9 1234 5678 */
export const telefonoLegible = (n: string) => `+${n.replace(/^56(9)(\d{4})(\d{4})$/, '56 $1 $2 $3')}`;

export const absoluta = (ruta: string) => new URL(ruta, sitio.url).href;

export async function serviciosOrdenados() {
  return (await getCollection('servicios')).sort((a, b) => a.data.orden - b.data.orden);
}
