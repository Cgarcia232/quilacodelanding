// ------------------------------------------------------------------
// Todos los textos y datos editables de la portada están en este archivo.
// ------------------------------------------------------------------

export const sitio = {
  nombre: 'Quilacode',
  lema: 'startup tecnológica',
  /** Dominio final, con https:// y sin / al final. Google lo usa para todo. */
  url: 'https://quilacode.cl',
  email: 'info@quilacode.cl',
  /**
   * Clave de Web3Forms (web3forms.com) para que el formulario llegue directo a `email`.
   * Se pide gratis con ese mismo correo. Sin ella el formulario no envía: pide escribir a `email`.
   */
  formulario: 'd9815731-9d8c-4651-8d35-1e109833244f',
  /**
   * WhatsApp principal: el del botón flotante y el de "Enviar por WhatsApp" del formulario.
   * Solo números, con código de país: 56912345678. Con '' no se muestra. El número queda público.
   */
  whatsapp: '56987274856',
  titulo: 'Quilacode | Automatiza tu negocio: ventas, inventario y pagos',
  descripcion:
    'Años de experiencia automatizando sistemas en Chile: ventas, inventario, facturación, pagos, atención al cliente y procesos. Cuéntanos qué tarea te quita tiempo.',
  localidad: 'Quilaco',
  region: 'Región del Biobío',
  /** Código que entrega Google Search Console (método "etiqueta HTML"). */
  verificacionGoogle: '',
  /** Código de Cloudflare Web Analytics, para saber cuántas visitas llegan y desde dónde. Con '' no se usa. */
  analiticaCloudflare: '',
  /** Redes de Quilacode. Con '' no se muestran. */
  redes: { instagram: '', facebook: '', linkedin: '', github: '' },
};

/** Sección "Nosotros". */
export const nosotros = {
  titulo: 'Un equipo de ingenieros que se hace cargo',
  parrafos: [
    'Somos un equipo de profesionales con experiencia automatizando procesos. Llevamos años trabajando en el área, y sabemos convertir lo que hoy haces a mano en sistemas simples, que funcionan todos los días.',
    'Hablas directamente con nosotros de principio a fin: conocemos tu caso, te explicamos cada decisión y respondemos por el resultado.',
  ],
};

/**
 * Las fotos van en src/assets/equipo/ con el nombre de `id`: sandro.jpg y camila.jpg.
 * Mientras no estén, se muestran las iniciales sobre un paisaje.
 */
export const equipo: { id: string; nombre: string; rol: string; linkedin?: string; whatsapp?: string }[] = [
  {
    id: 'sandro',
    nombre: 'Sandro Moraga Huaiquilao',
    rol: 'Ingeniero en informática',
    linkedin: 'https://www.linkedin.com/in/sandro-moraga-9b977422b/',
    whatsapp: '56958055624',
  },
  {
    id: 'camila',
    nombre: 'Camila García Maureira',
    rol: 'Ingeniera en informática',
    linkedin: 'https://www.linkedin.com/in/camila-ignacia-garcia-maureira-844937142/',
    whatsapp: '56987274856',
  },
];

/** Ejemplos que recorren la montaña de la portada. Siempre cuatro pasos: [qué pasa, detalle]. */
export const recorridos: { nombre: string; pasos: [string, string][] }[] = [
  {
    nombre: 'Ventas',
    pasos: [['Pedido recibido', '2 productos'], ['Stock actualizado', 'Quedan 7'], ['Factura emitida', 'Sin digitar nada'], ['Cliente avisado', 'Va en camino']],
  },
  {
    nombre: 'Atención',
    pasos: [['Un cliente pregunta', 'A las 23:40'], ['Respuesta automática', 'Al instante'], ['Hora agendada', 'Jueves, 10:30'], ['Recordatorio', 'Un día antes']],
  },
  {
    nombre: 'Inventario',
    pasos: [['Queda poco', 'Harina, 3 sacos'], ['Pedido preparado', 'Tú lo apruebas'], ['Stock al día', 'En todos lados'], ['Reporte listo', 'Cada lunes']],
  },
];

/** Las ventajas de automatizar: [qué ganas, por qué]. */
export const ventajas = {
  titulo: 'Menos trabajo a mano, más tiempo para crecer',
  bajada: 'Automatizar es dejar que un sistema haga lo que hoy repites todos los días. Así cambia tu negocio:',
  lista: [
    ['Recuperas horas', 'Las tareas repetidas se hacen solas, también de noche y en feriados.'],
    ['Cometes menos errores', 'Cada dato se escribe una vez y llega igual a todas partes.'],
    ['Respondes más rápido', 'Tus clientes reciben respuesta sin esperar a que alguien se desocupe.'],
    ['Decides con información', 'Ves ventas, stock y pendientes al día, sin armar planillas.'],
  ] as [string, string][],
};

/** Qué se puede automatizar. `icono` es uno de los dibujos de src/components/Icono.astro. */
export const automatizable = [
  { nombre: 'Ventas', icono: 'ventas', antes: 'Anotas cada pedido y lo pasas a mano a otra planilla.', ahora: 'El pedido entra, se registra y el cliente recibe su confirmación.' },
  { nombre: 'Inventario', icono: 'inventario', antes: 'Cuentas productos y a veces vendes algo que ya no queda.', ahora: 'Cada venta descuenta sola y te avisa cuando queda poco.' },
  { nombre: 'Facturación', icono: 'facturacion', antes: 'Digitas los mismos datos del cliente en cada documento.', ahora: 'La factura o boleta sale con los datos de la venta y se envía.' },
  { nombre: 'Pagos', icono: 'pagos', antes: 'Revisas el banco para saber quién pagó.', ahora: 'El pago se confirma y la cuenta del cliente queda al día.' },
  { nombre: 'Atención al cliente', icono: 'atencion', antes: 'Respondes las mismas preguntas una y otra vez.', ahora: 'Tus clientes reciben respuesta a toda hora y te llega solo lo que necesita una persona.' },
  { nombre: 'Procesos', icono: 'procesos', antes: 'Las tareas avanzan cuando alguien se acuerda de avisar.', ahora: 'Cada paso avisa al siguiente y ves en qué va todo.' },
  { nombre: 'Agenda', icono: 'agenda', antes: 'Coordinas horas por mensajes y hay gente que no llega.', ahora: 'El cliente elige su hora y recibe un recordatorio.' },
  { nombre: 'Reportes', icono: 'reportes', antes: 'Juntas números de varios lados para saber cómo vas.', ahora: 'El resumen llega listo a tu correo el día que elijas.' },
];

export const etapas = [
  { titulo: 'Nos cuentas', texto: 'Cómo trabajas hoy, qué te complica o qué duda tienes. Sin tecnicismos.' },
  { titulo: 'Te proponemos', texto: 'Qué haríamos y en qué plazo, por escrito. Si algo no te conviene, te lo decimos.' },
  { titulo: 'Lo pruebas', texto: 'Ves avances y haces compras o pedidos de prueba antes de que lo usen tus clientes.' },
  { titulo: 'Queda andando', texto: 'Lo publicamos y te enseñamos a usarlo, para que no dependas de nosotros en el día a día.' },
];

/**
 * Trabajos reales, con permiso del cliente. Mientras esté vacío, la sección no aparece.
 * Ejemplo: { cliente: 'Nombre', problema: 'Qué le pasaba', resultado: 'Qué cambió', enlace: 'https://...' }
 */
export const trabajos: { cliente: string; problema: string; resultado: string; enlace?: string }[] = [];

export const preguntas = [
  {
    pregunta: '¿Cuánto cuesta?',
    respuesta:
      'Depende de lo que necesites y de cuántos sistemas haya que conectar. Primero conversamos tu caso y después te enviamos una propuesta por escrito con el precio y el plazo. Conversar y recibir la propuesta no tiene costo ni te compromete a nada.',
  },
  {
    pregunta: '¿Cuánto se demora?',
    respuesta:
      'Depende del proyecto: una página de presentación toma menos que una tienda con pagos e inventario. El plazo queda por escrito en la propuesta, y durante el trabajo te mostramos avances para que veas cómo va.',
  },
  {
    pregunta: '¿Qué pasa si algo falla después?',
    respuesta:
      'Antes de publicar probamos todo contigo, también los casos difíciles, como un pago rechazado. Si después aparece un problema, nos escribes y lo revisamos. En la propuesta queda por escrito qué soporte incluye.',
  },
  {
    pregunta: '¿Necesito saber de tecnología?',
    respuesta:
      'No. Tú nos cuentas cómo trabajas y nosotros nos encargamos de la parte técnica. Al terminar te enseñamos a usar lo que hicimos, con palabras simples.',
  },
  {
    pregunta: '¿Qué necesito para cobrar con tarjeta en mi página?',
    respuesta:
      'En general, inicio de actividades, una cuenta bancaria donde recibir los pagos y una cuenta en la pasarela que elijas. Te ayudamos a elegirla y a conectarla con tu página.',
  },
  {
    pregunta: '¿Tengo que cambiar el sistema que ya uso?',
    respuesta:
      'Lo primero es revisar si se puede conectar. Muchos sistemas permiten intercambiar datos con otros. Si el tuyo no lo permite, te lo decimos y te mostramos las alternativas.',
  },
  {
    pregunta: '¿Trabajan con negocios de otras ciudades?',
    respuesta:
      'Sí. Estamos en Quilaco, Región del Biobío, y trabajamos a distancia con negocios de todo Chile por videollamada y correo.',
  },
  {
    pregunta: 'No sé bien qué necesito. ¿Les escribo igual?',
    respuesta:
      'Sí. Basta con que nos cuentes qué tarea te quita tiempo o qué te piden tus clientes que hoy no puedes ofrecer. Desde ahí vemos qué conviene.',
  },
];
