// Revisa los datos antes de compilar.
import { existsSync } from 'node:fs';
import { equipo, sitio, trabajos } from '../src/datos.ts';

const errores = [];
if (!/^https:\/\/[^/]+$/.test(sitio.url)) errores.push('sitio.url debe ser como https://quilacode.cl, sin / al final');
if (!/^[^@\s]+@[^@\s]+\.[a-z]+$/i.test(sitio.email)) errores.push('sitio.email no parece un correo');
if (sitio.whatsapp && !/^\d{10,15}$/.test(sitio.whatsapp))
  errores.push('sitio.whatsapp lleva solo números y el código de país, como 56912345678');
if (!sitio.formulario)
  errores.push(`sitio.formulario: falta la clave de web3forms.com; sin ella el formulario no llega a ${sitio.email} (ver README)`);

const ideas = [];
if (!sitio.whatsapp) ideas.push('sitio.whatsapp: muchos clientes prefieren escribir por ahí');
for (const p of equipo) {
  if (!['jpg', 'jpeg', 'png', 'webp'].some((e) => existsSync(`src/assets/equipo/${p.id}.${e}`)))
    ideas.push(`foto de ${p.nombre}: src/assets/equipo/${p.id}.jpg`);
  if (!p.linkedin) ideas.push(`linkedin de ${p.nombre}, en equipo`);
}
if (!trabajos.length) ideas.push('trabajos: un proyecto real es lo que más confianza da');

if (ideas.length) console.log('\nOpcional, pero recomendado (los datos van en src/datos.ts):\n' + ideas.map((i) => '  - ' + i).join('\n') + '\n');
if (errores.length) {
  console.log('\nCorrige esto en src/datos.ts:\n' + errores.map((i) => '  - ' + i).join('\n') + '\n');
  process.exit(1);
}
