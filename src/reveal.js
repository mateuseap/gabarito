// Scroll reveal shared by every view.
// Content starts hidden only while this module runs with motion allowed (html.reveal-on), so a failed
// or slow script, reduced motion, or the pause switch never leaves a section invisible.

const raiz = typeof document === 'object' ? document.documentElement : { dataset: {}, classList: { add() {}, remove() {} } };
const reduzido = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
let io = null;

export const podeAnimar = () =>
  !reduzido.matches && raiz.dataset.motion !== 'off' && typeof IntersectionObserver === 'function';

/** Decides what to do with an element from its box: show now, show without transition, or wait. */
export function estadoInicial(rect, alturaJanela) {
  if (rect.bottom <= 0) return 'instantaneo'; // already scrolled past: no reason to animate it later
  if (rect.top < alturaJanela) return 'agora'; // on screen: animate in right away
  return 'esperar';
}

const mostrar = (el, instantaneo = false) => {
  if (instantaneo) {
    el.classList.add('sem-transicao', 'vis');
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('sem-transicao')));
  } else {
    requestAnimationFrame(() => el.classList.add('vis'));
  }
};

export function revelarTudo() {
  raiz.classList.remove('reveal-on');
  document.querySelectorAll('.rv').forEach((el) => el.classList.add('vis'));
}

/** Idempotent: call once per render. Returns the teardown for the current view. */
export function revelar(base = document) {
  io?.disconnect();
  io = null;
  const els = [...base.querySelectorAll('.rv:not(.vis)')];
  if (!podeAnimar()) { revelarTudo(); return () => {}; }
  raiz.classList.add('reveal-on');
  // threshold 0 and no negative rootMargin: any visible pixel reveals the element
  io = new IntersectionObserver((entradas) => entradas.forEach((e) => {
    if (e.isIntersecting) { mostrar(e.target); io.unobserve(e.target); }
  }), { threshold: 0 });
  for (const el of els) {
    const s = estadoInicial(el.getBoundingClientRect(), innerHeight);
    if (s === 'esperar') io.observe(el); else mostrar(el, s === 'instantaneo');
  }
  const atual = io;
  return () => atual.disconnect();
}

if (typeof addEventListener === 'function') addEventListener('beforeprint', revelarTudo);
reduzido.addEventListener?.('change', () => { if (!podeAnimar()) revelarTudo(); });
