# Quilacode

Sitio de Quilacode hecho con [Astro](https://astro.build). Es estático: no necesita base de datos ni servidor propio.

## 1. Probarlo en tu computador

Necesitas [Node.js](https://nodejs.org) 22.23.4 o superior (`node -v` muestra la tuya).

```bash
npm install
npm run dev
```

`npm install` puede mostrar avisos de seguridad moderados en `svgo`, una herramienta que Astro trae para compilar y que no se publica con el sitio. No uses `npm audit fix --force`: puede cambiar la versión de Astro y romper el proyecto.

Abre <http://localhost:4321>. Los cambios que guardes se ven al instante.

## 2. Datos y textos

El sitio ya se puede publicar tal como está. Los textos y datos de la portada están en `src/datos.ts`. Estos son opcionales:

| Dato | Para qué sirve |
| --- | --- |
| `sitio.whatsapp` | `'56912345678'`, solo números. Es el WhatsApp principal: el del botón flotante, el de "Enviar por WhatsApp" del formulario y el del pie. El número queda público. |
| `sitio.redes` | Direcciones completas, con `https://`. |
| `equipo` | Nombre, cargo y, si quieren, `linkedin: 'https://...'` y `whatsapp: '569...'` de cada uno. Salen en "Nosotros" y en el contacto. |
| `trabajos` | Proyectos reales, con permiso del cliente. Al agregar el primero aparece la sección. |

**Fotos del equipo:** guárdalas en `src/assets/equipo/` como `sandro.jpg` y `camila.jpg`. Sirven JPG, PNG o WebP, de 900 px de ancho o más. Se recortan en vertical, así que deja la cara en la mitad de arriba. Mientras no estén, se ven las iniciales sobre un paisaje.

`npm run revisar` muestra qué podrían agregar.

**Confirmen que `info@quilacode.cl` recibe correos** antes de publicar: es el contacto principal.

**Formulario de contacto.** Para que las consultas lleguen directo a `info@quilacode.cl`, sin abrir el correo del visitante:

1. Entren a [web3forms.com](https://web3forms.com), escriban `info@quilacode.cl` y pidan la clave (*Access Key*). Es gratis hasta 250 mensajes al mes y llega a ese correo.
2. Péguenla en `sitio.formulario`, en `src/datos.ts`. La clave puede quedar a la vista en la página: solo sirve para enviarles mensajes a ustedes.
3. Envíense una consulta de prueba desde el sitio. La primera puede caer en spam: márquenla como "no es spam".

Antes de enviar, el formulario revisa el correo del visitante: el formato, que no sea un correo temporal (mailinator, yopmail…), errores de tipeo como `gmial.com`, y que el dominio exista y reciba correos (consulta su DNS en Cloudflare; si no hay conexión, lo deja pasar). La lista de correos temporales y de dominios comunes está en `src/lib/correo.ts`.

El visitante nunca sale de la página: escribe, aprieta "Enviar consulta" y ve un aviso de que llegó. El formulario pide también su correo, y su teléfono de forma opcional, así que al contestar el mensaje la respuesta le llega a esa persona. Nada se guarda en el sitio. Sin la clave el formulario no envía: le pide al visitante escribir a `info@quilacode.cl`, y `npm run revisar` lo recuerda.

**Revisen que los textos sean ciertos para ustedes.** En particular:

- los servicios de la portada (`src/content/servicios/`): dejen solo lo que ustedes ofrecen;
- que entregan una propuesta con plazo por escrito, muestran avances y enseñan a usar lo que hacen (`etapas`);
- que atienden a distancia en todo Chile (`preguntas`);
- lo que prometen las páginas de `src/content/servicios/`, y las pasarelas que nombra `pagos-en-linea.md`.

Los nombres, montos y negocios de las ilustraciones son inventados.

**Si no ves las animaciones,** revisa que tu sistema no tenga activada la opción de reducir el movimiento. El sitio la respeta y muestra todo quieto. También se pueden detener con "Pausar movimiento", en la portada y en el pie; el navegador recuerda la elección.

## 3. Compilar

```bash
npm run check            # busca errores en el código
npm run build            # compila para publicar, en dist/
npm run preview          # muestra lo compilado
```

## 4. Subirlo a GitHub

Crea un repositorio vacío en GitHub, sin README ni .gitignore. Después, dentro de esta carpeta:

```bash
git init -b main
git add .
git commit -m "Primera versión del sitio de Quilacode"
git remote add origin https://github.com/TU-USUARIO/quilacode.git
git push -u origin main
```

Para los cambios siguientes:

```bash
git add .
git commit -m "Qué cambiaste"
git push
```

En la pestaña Actions de GitHub se compila cada cambio y se avisa si algo se rompió.

## 5. Publicarlo

Recomendación: **Cloudflare Pages**. Su plan gratis permite sitios comerciales. El plan Hobby de Vercel es solo para uso personal no comercial.

1. En Cloudflare, crea un proyecto de Pages y conéctalo al repositorio.
2. Comando de compilación: `npm run build`. Carpeta de salida: `dist`.
3. Agrega el dominio `quilacode.cl` al proyecto. Al cambiar el DNS, conserva los registros MX: de ellos depende que `info@quilacode.cl` siga recibiendo correos.
4. Opcional: activa Web Analytics y pega el código en `sitio.analiticaCloudflare` para ver cuántas visitas llegan y desde dónde.

Desde ahí, cada `git push` a `main` publica el cambio solo.

## 6. Agregar un servicio

Copia un archivo de `src/content/servicios/`, cambia el nombre y el contenido. Su ilustración se dibuja en `src/components/Muestra.astro`; sin ella se ve un recuadro vacío. El nombre del archivo es la dirección: `soporte.md` queda en `/servicios/soporte/`. `orden` define su lugar en la lista.

### Agregar una guía

Las guías están en `src/content/guias/`, una por archivo, y se publican en `/guias/`. Copia una, cambia el nombre del archivo (es la dirección: `cobros-mensuales.md` queda en `/guias/cobros-mensuales/`) y escribe:

- `titulo`: lo que se ve en Google, hasta 65 letras.
- `descripcion`: el resumen que muestra Google, entre 50 y 170 letras.
- `titular` y `resumen`: el título grande y la frase de la lista de guías.
- `fecha`: el día que se publica, como `2027-01-15`. Si después la cambian, agreguen `actualizada`.
- `servicio`: el servicio relacionado, con el nombre de su archivo (`pagos-en-linea`).
- `borrador: true` para dejarla guardada sin publicar.

Escriban sobre lo que les preguntan de verdad los clientes, con palabras simples, y terminen invitando a escribir. Una o dos al mes alcanzan.

## 7. Aparecer en Google

El sitio ya incluye títulos y descripciones por página, datos estructurados, mapa del sitio, robots.txt, imagen para compartir y una página por servicio. Lo que sigue depende de ustedes, en este orden:

1. **Google Search Console.** Registra el dominio y envía `sitemap-index.xml`. Si eliges verificar con etiqueta HTML, pega el código en `sitio.verificacionGoogle`.
2. **Perfil de Empresa en Google.** Con el mismo nombre, teléfono y sitio web. Ayuda en las búsquedas locales. Revisa los requisitos si atienden sin local.
3. **Enlaces al sitio** desde LinkedIn, GitHub, Instagram y desde clientes o conocidos que tengan página.
4. **Páginas de servicios al día.** Agreguen ejemplos y respuestas a lo que los clientes les preguntan de verdad.
5. **Trabajos reales.** Cuando tengan permiso de un cliente, cuenten qué problema tenía y qué cambió.

Ningún sitio puede asegurar el primer lugar, y los resultados suelen tardar semanas o meses.

El plan de los primeros 30 días, con mensajes listos para enviar, está en `ESTRATEGIA.md`.

## Dónde está cada cosa

```
src/datos.ts               datos, equipo, ventajas, ejemplos, etapas, trabajos y preguntas
src/content/servicios/     un servicio por archivo
src/components/            secciones de la página
src/layouts/Base.astro     SEO y estructura común
src/styles/global.css      colores y tipografías
src/lib/movimiento.ts      animaciones: qué las activa y cómo se pausan
public/                    logo, íconos e imagen para compartir (og.png)
```
