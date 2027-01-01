// What the app and the exam pages share: icons, header and footer. Plain strings, so the build can use them too.
import { PROVAS } from './data/catalogo.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const I = {
  marca: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="18" fill="#a8e05f"/><path d="M19 33.5l8.5 8.5L45 23.5" fill="none" stroke="#101508" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  esq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  seta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  baixo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  relogio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
  alvo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/></svg>',
  raio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  luz: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
  grade: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></svg>',
  cadeado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  stats: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 20V10M12 20V4M19 20v-7"/></svg>',
  hist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/></svg>',
  livro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/></svg>',
  lua: '<svg class="lua" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sol: '<svg class="sol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  pausa: '<svg class="ico-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="ico-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  fechar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  pessoa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
};

// mascot: the brand check-mark as a living blob (float, blink, shine), timings from the reference
export const MASCOTE = `<svg class="mascote" viewBox="0 0 120 120" aria-hidden="true">
  <defs><radialGradient id="mg" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#d6f5a8"/><stop offset=".55" stop-color="#a8e05f"/><stop offset="1" stop-color="#5fa22a"/></radialGradient>
  <clipPath id="mc"><rect x="18" y="14" width="84" height="84" rx="26"/></clipPath></defs>
  <ellipse class="sombra" cx="60" cy="110" rx="30" ry="5" fill="#a8e05f" opacity=".25"/>
  <g class="corpo"><rect x="18" y="14" width="84" height="84" rx="26" fill="url(#mg)"/>
    <g clip-path="url(#mc)"><rect class="brilho" x="10" y="0" width="22" height="120" fill="#fff" opacity=".35"/></g>
    <ellipse class="olho" cx="47" cy="50" rx="6" ry="8" fill="#101508"/><ellipse class="olho" cx="73" cy="50" rx="6" ry="8" fill="#101508"/>
    <path class="boca" d="M44 70c5 6 27 6 32 0" fill="none" stroke="#101508" stroke-width="5" stroke-linecap="round"/><path class="boca-oh" d="M50 73h20" fill="none" stroke="#101508" stroke-width="5" stroke-linecap="round"/></g></svg>`;
// its outline, behind the last call of a page
export const CONTORNO = '<svg class="contorno" viewBox="0 0 1000 560" aria-hidden="true"><rect x="250" y="40" width="500" height="560" rx="150"/><ellipse cx="400" cy="300" rx="62" ry="84"/><ellipse cx="600" cy="300" rx="62" ry="84"/><path d="M380 470c60 60 180 60 240 0"/></svg>';

export const botaoTema = (rotulo) => `<button type="button" class="icone-btn tema-toggle" data-ha-theme-toggle aria-label="${rotulo}">${I.lua}${I.sol}</button>`;

// ---------------- header and footer ----------------
// `base` is empty inside the app and '/' on the pages outside it, so every address leads back to the app.
const menuSite = (base) => ({
  links: [[`${base}#/painel`, 'Meu painel'], [`${base}#catalogo`, 'Simulados'], [`${base}#recursos`, 'Recursos'], [`${base}#perguntas`, 'Perguntas']],
  acoes: `<a class="ha-button ha-button--primary" href="${base}#catalogo">Ver simulados</a>`,
});
// phone menu: what the bar hides under 760px (links and secondary buttons) moves into Halora's header panel
function menuCelular({ links, acoes = '' }) {
  return `<nav class="ha-header__panel" id="menu-site" aria-label="Menu" hidden><ul class="ha-header__panel-links" role="list">${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>${acoes ? `<div class="ha-header__panel-actions">${acoes}</div>` : ''}</nav>`;
}
const botaoMenu = () => `<button class="icone-btn ha-header__menu-button" type="button" data-ha-header-menu aria-controls="menu-site" aria-expanded="false" aria-label="Abrir menu" data-label-open="Abrir menu" data-label-close="Fechar menu"><span class="ha-header__menu-open">${I.menu}</span><span class="ha-header__menu-close">${I.fechar}</span></button>`;
export function cabecalho({ rotulo, base = '', feitos = 0, acao = `<a class="ha-button ha-button--primary ha-button--sm" href="${base}#catalogo">Ver simulados</a>`, links = true, menu = links ? menuSite(base) : null }) {
  return `<a class="pular" href="#conteudo" data-pular>Pular para o conteúdo</a><header class="topo" id="topo"><div class="barra">
    <a class="marca" href="${base ? base : '#/'}">${I.marca}Gabarito</a>
    ${links ? `<nav aria-label="Principal"><a href="${base}#/painel">Meu painel${feitos ? ` <span class="contador" aria-label="${feitos} ${feitos === 1 ? 'simulado feito' : 'simulados feitos'}">${feitos}</span>` : ''}</a><a href="${base}#catalogo">Simulados</a><a href="${base}#recursos">Recursos</a><a href="${base}#perguntas">Perguntas</a></nav>` : ''}
    <div class="acoes-cab">${links ? `<a class="icone-btn painel-ico" href="${base}#/painel" aria-label="Meu painel">${I.stats}</a>` : ''}${botaoTema(rotulo)}${acao}${menu ? botaoMenu() : ''}</div></div>${menu ? menuCelular(menu) : ''}</header>`;
}
export const rodape = (base = '') => `<footer><div class="page cols">
    <div><a class="marca" href="${base ? base : '#/'}">${I.marca}Gabarito</a><p style="margin-top:12px">Simulados inéditos. Sem vínculo com a SEE-PE, a AWS, a Microsoft ou outras bancas.</p><a href="https://designsystem.lab.mateuseap.com" target="_blank" rel="noopener">Feito com Halora</a></div>
    <div><h2 class="rodape-t">Provas</h2>${PROVAS.map((p) => `<a href="/${p.pagina.endereco}/">${esc(p.nome)}</a>`).join('')}</div>
    <div><h2 class="rodape-t">Produto</h2><a href="${base}#recursos">Recursos</a><a href="${base}#como">Como funciona</a><a href="${base}#perguntas">Perguntas</a></div>
    <div><h2 class="rodape-t">Projeto</h2><a href="https://github.com/mateuseap/gabarito" target="_blank" rel="noopener">GitHub</a><a href="https://github.com/mateuseap/gabarito/issues" target="_blank" rel="noopener">Sugerir uma prova</a><a href="https://github.com/mateuseap/gabarito/blob/main/LICENSE" target="_blank" rel="noopener">Licença MIT</a></div>
  </div></footer>`;
