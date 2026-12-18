// Revisa que un correo sea real dentro de lo posible sin enviarle nada:
// formato, dominios desechables, errores de tipeo y que el dominio reciba correos.
// Que exista la casilla exacta (juan123@gmail.com) solo se sabe escribiéndole.

const FORMATO =
  /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,24}$/i;

export const formatoValido = (c: string) => c.length <= 254 && FORMATO.test(c);

const dominioDe = (c: string) => c.slice(c.lastIndexOf('@') + 1).toLowerCase();

/** Servicios de correos temporales, que se usan para no dar el correo real. */
const DESECHABLES = new Set([
  'mailinator.com', 'yopmail.com', 'yopmail.net', 'guerrillamail.com', 'guerrillamail.net', 'sharklasers.com',
  'grr.la', '10minutemail.com', '10minutemail.net', 'tempmail.com', 'temp-mail.org', 'temp-mail.io', 'tempmail.net',
  'tempail.com', 'throwawaymail.com', 'trashmail.com', 'trashmail.de', 'getnada.com', 'nada.email', 'maildrop.cc',
  'dispostable.com', 'fakeinbox.com', 'mohmal.com', 'emailondeck.com', 'mintemail.com', 'mailnesia.com',
  'spamgourmet.com', 'mytemp.email', 'tempr.email', 'discard.email', 'burnermail.io', 'mailpoof.com',
  'moakt.com', 'tmail.ws', 'tmpmail.org', 'tmpmail.net', 'inboxkitten.com', 'dropmail.me', 'emailfake.com',
  'getairmail.com', 'mail.tm', 'mail.gw', 'byom.de', 'spam4.me', 'harakirimail.com', 'mailcatch.com',
]);

export const esDesechable = (c: string) => DESECHABLES.has(dominioDe(c));

/** Dominios más usados en Chile, para detectar errores de tipeo como gmial.com o hotmail.con. */
const COMUNES = [
  'gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'live.com', 'hotmail.cl', 'outlook.cl',
  'yahoo.es', 'live.cl', 'msn.com', 'me.com', 'protonmail.com', 'proton.me',
];

function distancia(a: string, b: string) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** Si el dominio parece un error de tipeo de uno común, devuelve el correo corregido. */
export function sugerencia(c: string): string | null {
  const dominio = dominioDe(c);
  if (COMUNES.includes(dominio)) return null;
  let mejor: string | null = null;
  let menor = 3;
  for (const comun of COMUNES) {
    const d = distancia(dominio, comun);
    if (d < menor) [menor, mejor] = [d, comun];
  }
  return mejor && menor <= (dominio.length > 8 ? 2 : 1) ? c.slice(0, c.lastIndexOf('@') + 1) + mejor : null;
}

const revisados = new Map<string, boolean | null>();

async function consultar(nombre: string, tipo: 'MX' | 'A', senal: AbortSignal) {
  const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(nombre)}&type=${tipo}`, {
    headers: { Accept: 'application/dns-json' },
    signal: senal,
  });
  if (!r.ok) throw new Error();
  return (await r.json()) as { Status: number; Answer?: { type: number; data: string }[] };
}

/**
 * ¿El dominio del correo puede recibir correos? Consulta su DNS (solo el dominio, no el correo).
 * true: sí. false: el dominio no existe o no recibe correos. null: no se pudo saber (sin conexión, etc.).
 */
export async function dominioRecibeCorreo(c: string): Promise<boolean | null> {
  const dominio = dominioDe(c);
  if (COMUNES.includes(dominio)) return true;
  if (revisados.has(dominio)) return revisados.get(dominio)!;
  const control = new AbortController();
  const plazo = setTimeout(() => control.abort(), 4000);
  let resultado: boolean | null = null;
  try {
    const mx = await consultar(dominio, 'MX', control.signal);
    if (mx.Status === 3) resultado = false; // el dominio no existe
    else if (mx.Status === 0) {
      const registros = (mx.Answer ?? []).filter((a) => a.type === 15);
      if (registros.length) resultado = !registros.every((a) => /^0\s+\.?$/.test(a.data)); // "0 ." = no recibe correos
      else {
        // Sin MX, el correo se entrega a la dirección del dominio, si la tiene
        const a = await consultar(dominio, 'A', control.signal);
        resultado = a.Status === 0 && (a.Answer ?? []).some((r) => r.type === 1);
      }
    }
  } catch {
    resultado = null;
  } finally {
    clearTimeout(plazo);
  }
  if (resultado !== null) revisados.set(dominio, resultado);
  return resultado;
}
