// Movimiento de todo el sitio.
//   data-entra      aparece una vez al llegar a la pantalla ("sube" es la entrada común)
//   data-escena     se repite cada vez que vuelve a la pantalla
//   data-ambiente   movimiento continuo: se detiene cuando no se ve
//   data-pausa      botón que detiene o reactiva todo
// Sin JavaScript, o si la persona pide menos movimiento, todo se ve completo y quieto.
const raiz = document.documentElement;
const reducido = matchMedia('(prefers-reduced-motion: reduce)');
const CLAVE = 'quilacode-quieto';

export const quieto = () => reducido.matches || raiz.classList.contains('quieto');
export const alCambiar = (f: () => void) => {
  raiz.addEventListener('movimiento', f);
  reducido.addEventListener('change', f);
};

export function iniciar() {
  try {
    if (localStorage.getItem(CLAVE)) raiz.classList.add('quieto');
  } catch {}

  const piezas = [...document.querySelectorAll<HTMLElement>('[data-entra], [data-escena]')];
  const vista = new IntersectionObserver(
    (cambios) => {
      for (const { target, isIntersecting, intersectionRect, boundingClientRect } of cambios) {
        const minimo = 0.3 * Math.min(boundingClientRect.height, innerHeight);
        if (isIntersecting && intersectionRect.height >= minimo) target.classList.add('viva');
        else if (!isIntersecting && target.hasAttribute('data-escena') && !quieto()) target.classList.remove('viva');
      }
    },
    { threshold: [0, 0.1, 0.2, 0.3, 0.5] },
  );
  piezas.forEach((p) => {
    p.classList.add('espera');
    vista.observe(p);
  });

  const ambiente = new IntersectionObserver((cambios) =>
    cambios.forEach((c) => c.target.classList.toggle('fuera', !c.isIntersecting)),
  );
  document.querySelectorAll('[data-ambiente]').forEach((a) => ambiente.observe(a));

  // Avance de lectura, en la barra superior
  const barra = document.querySelector<HTMLElement>('body > header')!;
  let pendiente = 0;
  const avanzar = () => {
    pendiente ||= requestAnimationFrame(() => {
      pendiente = 0;
      barra.style.setProperty('--avance', (scrollY / Math.max(1, raiz.scrollHeight - innerHeight)).toFixed(4));
    });
  };
  addEventListener('scroll', avanzar, { passive: true });
  avanzar();

  const botones = document.querySelectorAll<HTMLButtonElement>('[data-pausa]');
  const pintar = () => {
    const q = quieto();
    if (q) piezas.forEach((p) => p.classList.add('viva'));
    botones.forEach((b) => {
      b.hidden = reducido.matches;
      b.textContent = q ? 'Activar movimiento' : 'Pausar movimiento';
    });
  };
  botones.forEach((b) =>
    b.addEventListener('click', () => {
      const q = raiz.classList.toggle('quieto');
      try {
        q ? localStorage.setItem(CLAVE, '1') : localStorage.removeItem(CLAVE);
      } catch {}
      raiz.dispatchEvent(new Event('movimiento'));
    }),
  );
  alCambiar(pintar);
  pintar();
}
