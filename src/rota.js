// Hash routes as data. The router decides what to draw from this, and tests can check it without a DOM.

const ABAS_PAINEL = 'progresso|historico|conteudo|revisar';

/** Maps a location hash to a route. Anything that is not a screen route is the landing page. */
export function parseRota(hash = '') {
  let m;
  if ((m = hash.match(/^#\/simulado\/([\w-]+)$/))) return { tipo: 'simulado', id: m[1] };
  if ((m = hash.match(/^#\/resultado\/(\w+)$/))) return { tipo: 'resultado', id: m[1] };
  if ((m = hash.match(/^#\/revisao\/(\w+)$/))) return { tipo: 'revisao', id: m[1] };
  if ((m = hash.match(new RegExp(`^#/painel(?:/(${ABAS_PAINEL}))?$`)))) return { tipo: 'painel', aba: m[1] || 'progresso' };
  // "#catalogo" style links scroll inside the landing page; "#/" and "" are the top of it
  const ancora = hash.startsWith('#') && !hash.startsWith('#/') && hash.length > 1 ? hash.slice(1) : null;
  return { tipo: 'landing', ancora };
}

/**
 * Whether going to `alvo` must redraw the page. Moving inside the landing page (an in-page
 * anchor, back or forward between "#/" and "#catalogo") keeps the DOM, so nothing that was
 * attached to it (observers, carousel, timers, listeners) may be torn down.
 */
export function precisaRedesenhar(alvo, landingNaTela) {
  return !(alvo.tipo === 'landing' && landingNaTela);
}
