import '@originlabsbr/halora/tokens.css';
import '@originlabsbr/halora/base.css';
import '@originlabsbr/halora/components/button.css';
import '@originlabsbr/halora/components/reveal.css';
import '@originlabsbr/halora/components/header.css';
import './styles/brand.css';
import './styles/app.css';
import { initTheme } from '@originlabsbr/halora/theme';
import { startReveal } from '@originlabsbr/halora/reveal';
import { initHeader } from '@originlabsbr/halora/header';
import { initMotionSwitch } from '@originlabsbr/halora/motion';
import { CATEGORIAS, EM_BREVE, PROVAS, provaDoSimulado, simulados, totalQuestoes } from './data/catalogo.js';
import { corrigir, formatarTempo, montarTentativa } from './motor.js';
import { acaoPrincipal, resumoSimulados } from './progresso.js';
import { parseRota, precisaRedesenhar } from './rota.js';

// Progress lives in the student's browser only: no account, no server.
const CHAVE = 'gabarito:v1';
const ler = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || { tentativas: [], emAndamento: null }; } catch { return { tentativas: [], emAndamento: null }; } };
const gravar = (d) => { try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch { /* private mode: the attempt still works, it just is not saved */ } };

// Theme: Halora's initTheme owns data-theme, the stored choice (key gabarito-theme), the OS fallback and the toggles.
// The inline script in index.html sets data-theme before first paint.
const TEMA_CHAVE = 'gabarito-theme';
const COR_TEMA = { dark: '#060608', light: '#f4f6f1' };
const temaAtual = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
const rotuloTema = () => (temaAtual() === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
const guardado = () => { try { return localStorage.getItem(TEMA_CHAVE); } catch { return null; } };
initTheme({
  storageKey: TEMA_CHAVE,
  labels: { toLight: 'Mudar para o tema claro', toDark: 'Mudar para o tema escuro' },
  // an explicit choice can differ from the OS, so both theme-color tags follow it
  onChange: (t) => { if (guardado()) document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', COR_TEMA[t])); },
});
// Halora's pause switch toggles data-motion and aria-pressed; the Portuguese label swaps in CSS
initMotionSwitch();
// one delegated listener serves every screen's skip link and hash links
document.addEventListener('click', (e) => {
  // leaving a place by a link: remember where it was before the browser scrolls to the target
  if (e.target.closest('a[href^="#"]')) { salvarPosicao(); congelar(); }
  const pu = e.target.closest('[data-pular]');
  if (pu) { e.preventDefault(); const m = document.getElementById('conteudo'); if (m) { m.tabIndex = -1; m.focus(); m.scrollIntoView(); } }
});

const app = document.getElementById('app');
// a polite live region that outlives every re-render, for announcements to screen readers
const anuncio = Object.assign(document.createElement('p'), { className: 'ha-visually-hidden', id: 'anuncio' });
anuncio.setAttribute('aria-live', 'polite'); anuncio.setAttribute('role', 'status');
document.body.append(anuncio);
const anunciar = (msg) => { anuncio.textContent = ''; setTimeout(() => { anuncio.textContent = msg; }, 50); };
const TITULO = document.title;
// modals: Escape closes (through the element marked data-fechar) and Tab stays inside
addEventListener('keydown', (e) => {
  const m = document.querySelector('.modal'); if (!m) return;
  if (e.key === 'Escape') { const c = m.querySelector('[data-fechar]'); if (c) { e.preventDefault(); c.click(); } }
  if (e.key === 'Tab') {
    const f = [...m.querySelectorAll('a[href], button:not([disabled])')]; if (!f.length) return;
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) { e.preventDefault(); f[0].focus(); }
  }
});
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LETRAS = 'ABCDE';
const botaoTema = () => `<button type="button" class="icone-btn tema-toggle" data-ha-theme-toggle aria-label="${rotuloTema()}">${I.lua}${I.sol}</button>`;
const botaoPausar = () => `<button type="button" class="ha-button ha-button--secondary ha-button--sm pausar" data-ha-motion-toggle aria-pressed="${document.documentElement.dataset.motion === 'off'}">${I.pausa}<span class="txt-p">Pausar animações</span><span class="txt-r">Retomar animações</span></button>`;
let limpar = [];
const aoSair = (fn) => limpar.push(fn);

const I = {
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
const MASCOTE = `<svg class="mascote" viewBox="0 0 120 120" aria-hidden="true">
  <defs><radialGradient id="mg" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#d6f5a8"/><stop offset=".55" stop-color="#a8e05f"/><stop offset="1" stop-color="#5fa22a"/></radialGradient>
  <clipPath id="mc"><rect x="18" y="14" width="84" height="84" rx="26"/></clipPath></defs>
  <ellipse class="sombra" cx="60" cy="110" rx="30" ry="5" fill="#a8e05f" opacity=".25"/>
  <g class="corpo"><rect x="18" y="14" width="84" height="84" rx="26" fill="url(#mg)"/>
    <g clip-path="url(#mc)"><rect class="brilho" x="10" y="0" width="22" height="120" fill="#fff" opacity=".35"/></g>
    <ellipse class="olho" cx="47" cy="50" rx="6" ry="8" fill="#101508"/><ellipse class="olho" cx="73" cy="50" rx="6" ry="8" fill="#101508"/>
    <path d="M44 70c5 6 27 6 32 0" fill="none" stroke="#101508" stroke-width="5" stroke-linecap="round"/></g></svg>`;

// ---------------- shared bits ----------------
const MENU_LANDING = {
  links: [['#/painel', 'Meu painel'], ['#catalogo', 'Simulados'], ['#recursos', 'Recursos'], ['#perguntas', 'Perguntas']],
  acoes: '<a class="ha-button ha-button--primary" href="#catalogo">Ver simulados</a>',
};
// phone menu: what the bar hides under 760px (links and secondary buttons) moves into Halora's header panel
function menuCelular({ links, acoes = '' }) {
  return `<nav class="ha-header__panel" id="menu-site" aria-label="Menu" hidden><ul class="ha-header__panel-links" role="list">${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>${acoes ? `<div class="ha-header__panel-actions">${acoes}</div>` : ''}</nav>`;
}
const botaoMenu = () => `<button class="icone-btn ha-header__menu-button" type="button" data-ha-header-menu aria-controls="menu-site" aria-expanded="false" aria-label="Abrir menu" data-label-open="Abrir menu" data-label-close="Fechar menu"><span class="ha-header__menu-open">${I.menu}</span><span class="ha-header__menu-close">${I.fechar}</span></button>`;
function cabecalho(acao = `<a class="ha-button ha-button--primary ha-button--sm" href="#catalogo">Ver simulados</a>`, links = true, menu = links ? MENU_LANDING : null) {
  const feitos = ler().tentativas.length;
  return `<a class="pular" href="#conteudo" data-pular>Pular para o conteúdo</a><header class="topo" id="topo"><div class="barra">
    <a class="marca" href="#/">${I.marca}Gabarito</a>
    ${links ? `<nav aria-label="Principal"><a href="#/painel">Meu painel${feitos ? ` <span class="contador" aria-label="${feitos} ${feitos === 1 ? 'simulado feito' : 'simulados feitos'}">${feitos}</span>` : ''}</a><a href="#catalogo">Simulados</a><a href="#recursos">Recursos</a><a href="#perguntas">Perguntas</a></nav>` : ''}
    <div class="acoes-cab">${links ? `<a class="icone-btn painel-ico" href="#/painel" aria-label="Meu painel">${I.stats}</a>` : ''}${botaoTema()}${acao}${menu ? botaoMenu() : ''}</div></div>${menu ? menuCelular(menu) : ''}</header>`;
}
// header pill and reveal: Halora behaviors, torn down with the view (the class names stay local)
function ligarTopo() { aoSair(initHeader({ selector: '.topo', className: 'rolou' })); }
function ligarReveal() { aoSair(startReveal({ selector: '.ha-reveal', observeMutations: false })); }
function estatisticas() {
  const { tentativas } = ler();
  if (!tentativas.length) return null;
  const pct = tentativas.map((t) => t.resultado.acertos / t.resultado.total);
  return { feitos: tentativas.length, pct, melhor: Math.max(...pct), media: pct.reduce((a, b) => a + b, 0) / pct.length, dias: new Set(tentativas.map((t) => new Date(t.fim).toDateString())), tempo: tentativas.reduce((s, t) => s + t.duracao, 0) };
}
const pctTxt = (x) => `${Math.round(x * 100)}%`;

// ---------------- landing: the panel is a working mini dashboard over the local history ----------------
const ABAS = [['progresso', 'Progresso', 'stats'], ['historico', 'Histórico', 'hist'], ['conteudo', 'Conteúdo', 'livro'], ['revisar', 'Revisar', 'alvo']];
const dataCurta = (ms) => new Date(ms).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '');
const EXEMPLO_HIST = [
  { prova: 'aws-clf-c02', sim: 'Simulado 1', nota: '775/1000', pct: .75, dias: 1 },
  { prova: 'ete-pe-2027', sim: 'Simulado 3', nota: '16/20', pct: .8, dias: 2 },
  { prova: 'ete-pe-2027', sim: 'Simulado 2', nota: '13/20', pct: .65, dias: 4 },
  { prova: 'ete-pe-2027', sim: 'Simulado 1', nota: '11/20', pct: .55, dias: 6 },
];
const EXEMPLO_REV = [['Regra de três composta', 'Matemática', 1, 3], ['Concordância', 'Português', 2, 4], ['Billing, Pricing, and Support', 'AWS', 1, 2], ['Triângulos', 'Matemática', 2, 3]];

function revisarGeral() {
  // topics across every attempt, worst first, each pointing at the latest correction where it was missed
  const m = new Map();
  for (const t of ler().tentativas) {
    const prova = provaDoSimulado(t.simuladoId); if (!prova) continue;
    for (const r of t.resultado.revisar) {
      const k = prova.id + '|' + r.topico;
      const x = m.get(k) || { topico: r.topico, prova, disciplina: prova.disciplinas.find((d) => d.id === r.disciplina)?.curto, certas: 0, total: 0, ultima: t };
      x.certas += r.certas; x.total += r.total; if (t.fim >= x.ultima.fim) x.ultima = t;
      m.set(k, x);
    }
  }
  return [...m.values()].sort((a, b) => a.certas / a.total - b.certas / b.total || b.total - a.total);
}

function abaPainel(aba) {
  const st = estatisticas(), { tentativas } = ler();
  const card = (k, v, extra = '') => `<div class="card"><div class="k">${k}</div><div class="v">${v}${extra}</div></div>`;
  const exemplo = st ? '' : '<span class="pill acc">Exemplo</span>';
  if (aba === 'progresso') {
    const serie = st ? st.pct.slice(-14) : [.42, .48, .45, .55, .52, .6, .58, .66, .63, .7, .68, .76, .74, .82];
    const w = 640, h = 130;
    const pts = serie.map((v, i) => [serie.length === 1 ? w / 2 : (i * w) / (serie.length - 1), h - 8 - v * (h - 20)]);
    const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
    const calor = Array.from({ length: 26 * 5 }, (_, i) => {
      const dia = new Date(Date.now() - (129 - i) * 864e5).toDateString();
      const n = st ? (st.dias.has(dia) ? 4 : 0) : [0, 1, 0, 2, 3, 0, 1, 4, 2, 0, 3, 1, 0, 2, 4][(i * 7 + (i >> 3)) % 15] * (i > 40 ? 1 : i % 3 === 0 ? 1 : 0);
      return `<b data-n="${n}"></b>`;
    }).join('');
    return `<div class="filtro"><span class="pill">${st ? 'Todos os simulados' : 'Últimos 30 dias'}</span>${st ? `<span class="pill acc">${st.feitos} ${st.feitos === 1 ? 'feito' : 'feitos'}</span>` : exemplo}</div>
      <div class="card full"><div class="k">Acertos nos simulados</div>
        <div class="v big">${st ? pctTxt(st.melhor) : '82%'}<span class="delta">↑ ${st ? 'melhor nota' : '40 pontos'}</span></div>
        <svg class="grafico" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop class="g-fill" offset="0" stop-opacity=".3"/><stop class="g-fill" offset="1" stop-opacity="0"/></linearGradient></defs>
          <path d="${d} L${w} ${h} L0 ${h} Z" fill="url(#ga)"/><path class="linha g-linha" d="${d}" fill="none" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>
        <div class="grafico-eixo"><span>${st ? 'primeiro simulado' : '14 simulados atrás'}</span><span>${st ? 'último' : 'hoje'}</span></div></div>
      ${card('Simulados feitos', st ? st.feitos : 14, st ? '' : '<span class="delta">↑ 18%</span>')}
      ${card('Média de acertos', st ? pctTxt(st.media) : '63%')}
      ${card('Tempo treinando', st ? formatarTempo(st.tempo) : '7 h 40 min')}
      <div class="card full"><div class="k">Dias de estudo</div><div class="calor">${calor}</div></div>`;
  }
  if (aba === 'historico') {
    const linhas = st
      ? [...tentativas].reverse().slice(0, 8).map((t) => { const p = provaDoSimulado(t.simuladoId), s = p && simulados(p).find((x) => x.id === t.simuladoId); return p && { p, titulo: s?.titulo || '', nota: `${t.resultado.nota.valor}${t.resultado.nota.max}`, pct: t.resultado.acertos / t.resultado.total, quando: dataCurta(t.fim), href: `#/resultado/${t.id}` }; }).filter(Boolean)
      : EXEMPLO_HIST.map((x) => { const p = PROVAS.find((y) => y.id === x.prova); return { p, titulo: x.sim, nota: x.nota, pct: x.pct, quando: dataCurta(Date.now() - x.dias * 864e5), href: '' }; });
    return `<div class="filtro"><span class="pill">${st ? (linhas.length === 1 ? 'Seu simulado' : `Últimos ${linhas.length} simulados`) : 'Seus simulados aparecem aqui'}</span>${exemplo}</div>
      <div class="card full lista-painel">${linhas.map((l) => `<${l.href ? `a href="${l.href}"` : 'div'} class="linha-painel">
        <span class="selo-prova mini" style="--cor:${l.p.cor}">${esc(l.p.sigla)}</span>
        <span class="nome"><b>${esc(l.p.nome)}</b><span>${esc(l.titulo)} · ${l.quando}</span></span>
        <span class="barra-mini"><i style="width:${Math.round(l.pct * 100)}%"></i></span>
        <span class="nota-mini">${esc(l.nota)}</span>${l.href ? `<span class="ir">${I.seta}</span>` : ''}</${l.href ? 'a' : 'div'}>`).join('')}</div>
      ${st ? '' : `<div class="card full vazio"><span>Faça um simulado e ele entra no histórico, com a correção a um clique.</span><a class="ha-button ha-button--primary ha-button--sm" href="#catalogo">Escolher uma prova</a></div>`}`;
  }
  if (aba === 'conteudo') {
    return `<div class="filtro"><span class="pill">${PROVAS.length} provas · ${totalQuestoes()} questões</span></div>
      ${PROVAS.map((p) => {
        const tops = new Map();
        p.disciplinas.forEach((d) => d.blocos.flat().forEach((q) => tops.set(q.topico, (tops.get(q.topico) || 0) + 1)));
        const ord = [...tops.entries()].sort((a, b) => b[1] - a[1]);
        return `<div class="card full"><div class="cab-conteudo"><span class="selo-prova mini" style="--cor:${p.cor}">${esc(p.sigla)}</span><b>${esc(p.nome)}</b><span class="small">${simulados(p).length} simulados · ${tops.size} assuntos</span><a class="ha-button ha-button--secondary ha-button--sm" href="#/simulado/${simulados(p)[0].id}">Começar</a></div>
          <div class="chips">${ord.slice(0, 18).map(([t, n]) => `<span>${esc(t)} <b>${n}</b></span>`).join('')}${ord.length > 18 ? `<span>+${ord.length - 18}</span>` : ''}</div></div>`;
      }).join('')}`;
  }
  const rev = st ? revisarGeral().slice(0, 6) : null;
  const linhas = rev
    ? rev.map((r) => ({ topico: r.topico, onde: `${r.prova.sigla} · ${r.disciplina}`, certas: r.certas, total: r.total, href: `#/revisao/${r.ultima.id}` }))
    : EXEMPLO_REV.map(([topico, onde, certas, total]) => ({ topico, onde, certas, total, href: '' }));
  return `<div class="filtro"><span class="pill">${st ? 'Assuntos com erro, do pior para o melhor' : 'Os assuntos em que você erra aparecem aqui'}</span>${exemplo}</div>
    ${linhas.length ? `<div class="card full lista-painel">${linhas.map((l) => `<${l.href ? `a href="${l.href}"` : 'div'} class="linha-painel">
      <span class="nome"><b>${esc(l.topico)}</b><span>${esc(l.onde)}</span></span>
      <span class="barra-mini ${l.certas / l.total < .5 ? 'ruim' : ''}"><i style="width:${Math.max(4, Math.round((l.certas / l.total) * 100))}%"></i></span>
      <span class="nota-mini">${l.certas}/${l.total}</span>${l.href ? `<span class="ir">${I.seta}</span>` : ''}</${l.href ? 'a' : 'div'}>`).join('')}</div>`
    : '<div class="card full vazio"><span>Nenhum erro até agora. Continue assim.</span></div>'}`;
}

function painel(inicial = 'progresso', pagina = false) {
  const st = estatisticas();
  return `<section class="janela-sec page ${pagina ? 'janela-pagina' : 'ha-reveal'}" id="painel" aria-label="${st ? 'Seu painel' : 'Painel de exemplo'}">
    <div class="janela"><div class="luzes"><i></i><i></i><i></i></div>
      <div class="app">
        <aside><div class="marca">${I.marca}Gabarito</div>
          <div class="abas-painel" role="tablist" aria-label="Painel" aria-orientation="vertical">
            ${ABAS.map(([id, nome, ico]) => `<button class="it ${id === inicial ? 'on' : ''}" role="tab" id="aba-${id}" aria-selected="${id === inicial}" aria-controls="painelMain" tabindex="${id === inicial ? 0 : -1}" data-aba="${id}">${I[ico]}${nome}</button>`).join('')}
          </div>
          <div class="it plano">${I.pessoa}${st ? 'Salvo neste aparelho' : 'Grátis, sem conta'}</div></aside>
        <div class="pp-main" id="painelMain" role="tabpanel" aria-labelledby="aba-${inicial}">${abaPainel(inicial)}</div>
      </div>
      <div class="abas-mobile" role="tablist" aria-label="Painel">${ABAS.map(([id, nome]) => `<button role="tab" aria-selected="${id === inicial}" data-aba="${id}">${nome}</button>`).join('')}</div>
    </div>
    ${pagina ? '' : `<div class="painel-cta"><p class="small">${st ? 'Seu progresso, histórico e o que revisar, num só lugar.' : 'Isto é um exemplo. Com o primeiro simulado, o painel mostra o seu progresso.'}</p><a class="ha-button ha-button--secondary" href="#/painel/${inicial}">Abrir meu painel ${I.seta}</a></div>`}
  </section>`;
}
function ligarPainel(pagina = false) {
  const main = document.getElementById('painelMain'); if (!main) return;
  const botoes = [...document.querySelectorAll('#painel [data-aba]')];
  const abrir = (aba, foco) => {
    botoes.forEach((b) => { const on = b.dataset.aba === aba; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); if (b.closest('.abas-painel')) b.tabIndex = on ? 0 : -1; });
    main.setAttribute('aria-labelledby', `aba-${aba}`);
    main.innerHTML = abaPainel(aba);
    main.classList.remove('troca'); void main.offsetWidth; main.classList.add('troca');
    if (foco) document.getElementById(`aba-${aba}`)?.focus();
    // on the full page each tab has its own address, so it can be linked and survives a reload
    if (pagina && location.hash !== `#/painel/${aba}`) history.replaceState(null, '', `#/painel/${aba}`);
  };
  botoes.forEach((b) => b.onclick = () => abrir(b.dataset.aba));
  // vertical tablist: arrow keys move between tabs
  document.querySelector('.abas-painel').addEventListener('keydown', (e) => {
    const ids = ABAS.map((a) => a[0]), i = ids.indexOf(document.activeElement?.dataset?.aba);
    if (i < 0) return;
    const j = e.key === 'ArrowDown' ? (i + 1) % ids.length : e.key === 'ArrowUp' ? (i + ids.length - 1) % ids.length : e.key === 'Home' ? 0 : e.key === 'End' ? ids.length - 1 : -1;
    if (j >= 0) { e.preventDefault(); abrir(ids[j], true); }
  });
}

function landing() {
  const { tentativas, emAndamento } = ler();
  const prim = simulados(PROVAS[0])[0];
  const continuar = emAndamento && provaDoSimulado(emAndamento.simuladoId);
  const marcas = [...PROVAS.map((p) => [p.sigla, p.nome, p.cor]), ...EM_BREVE.map((p) => [p.sigla, p.nome, p.cor])];
  const lista = marcas.map(([s, n, c]) => `<li><span class="logo" style="background:${c}">${esc(s)}</span>${esc(n)}</li>`).join('');

  if (!escrito) app.innerHTML = `<div class="page-light"></div>
  ${cabecalho()}
  <main id="conteudo">
  <section class="hero page" id="inicio">
    ${MASCOTE}
    <span class="tag">Simulados para provas de seleção e certificações</span>
    <h1 class="display">Você treina.<br><span class="dim">A prova fica fácil.</span></h1>
    <p class="lede">Simulados no formato exato de cada prova, com cronômetro, correção na hora e a explicação de cada questão. De seleções escolares a certificações de TI.</p>
    <div class="acoes">
      <a class="ha-button ha-button--primary" href="${continuar ? `#/simulado/${emAndamento.simuladoId}` : '#catalogo'}">${continuar ? 'Continuar simulado' : 'Escolher uma prova'}</a>
      <a class="ha-button ha-button--secondary" href="#/simulado/${prim.id}">Fazer um simulado agora</a>
    </div>
    <p class="small">Grátis, sem cadastro, ${totalQuestoes()} questões inéditas.</p>
    <a class="rolar" href="#catalogo">Role para ver as provas${I.baixo}</a>
    <div class="halo" aria-hidden="true"></div>
  </section>

  ${painel()}

  <section class="sec" aria-labelledby="t-marcas">
    <div class="page sec-head center ha-reveal"><h2 class="h2-sm" id="t-marcas">Do ensino técnico à nuvem</h2><p class="lede">Cada prova tem o formato real: número de questões, alternativas, tempo e regra de aprovação.</p></div>
    <div class="page"><div class="marquee ha-reveal" data-d="1"><div class="trilho"><ul>${lista}</ul><ul aria-hidden="true">${lista}</ul></div></div><div class="faixa-ctl">${botaoPausar()}</div></div>
  </section>

  <section class="sec" id="catalogo" aria-labelledby="t-cat">
    <div class="page">
      <div class="sec-head ha-reveal"><span class="eyebrow">Simulados</span><h2 class="h2" id="t-cat">Escolha a sua prova.</h2>
        <p class="lede">Cada simulado é uma prova completa. As alternativas mudam de ordem a cada tentativa, então refazer é treinar, não decorar.</p></div>
      <div class="abas ha-reveal" data-d="1" role="group" aria-label="Filtrar por categoria">
        ${[{ id: 'todas', nome: 'Todas' }, ...CATEGORIAS].map((c) => `<button type="button" aria-pressed="${c.id === filtroCat}" data-cat="${c.id}">${esc(c.nome)}</button>`).join('')}
      </div>
      <div class="provas" id="provas">${PROVAS.map((p, i) => cartaoProva(p, ler(), i)).join('')}</div>
      <div class="breve-bloco ha-reveal" id="breve"><h3 class="breve-t">Em breve</h3>
        <ul class="breve">${EM_BREVE.map((b) => `<li data-cat="${b.categoria}"><span class="selo-prova" style="--cor:${b.cor}" aria-hidden="true">${esc(b.sigla)}</span><span class="breve-nome">${esc(b.nome)}<span class="small">${esc(CATEGORIAS.find((c) => c.id === b.categoria)?.nome || '')}</span></span></li>`).join('')}</ul></div>
    </div>
  </section>

  <section class="sec" id="recursos" aria-labelledby="t-rec">
    <div class="page sec-head ha-reveal"><span class="eyebrow">Recursos</span><h2 class="h2" id="t-rec">Feito para treinar<br><span class="dim">do jeito que cai.</span></h2></div>
    <div class="feats-wrap ha-reveal" data-d="1" role="region" aria-roledescription="carrossel" aria-label="Recursos">
      <button class="seta seta-esq" id="featsPrev" aria-label="Recurso anterior">${I.esq}</button>
      <button class="seta seta-dir" id="featsNext" aria-label="Próximo recurso">${I.seta}</button>
      <ul class="feats" id="feats" tabindex="0" aria-label="Recursos do Gabarito. Use as setas para a esquerda e a direita para navegar.">
        ${feat(I.relogio, 'O tempo da prova real', 'O cronômetro não pausa e a prova fecha sozinha no fim, como no dia. Você aprende o seu ritmo antes de valer.', `
          <svg class="gauge" viewBox="0 0 260 170" aria-hidden="true"><path class="ico-gauge-ring" d="M30 150a100 100 0 0 1 200 0" fill="none" stroke-width="14" stroke-linecap="round"/>
          <path class="arco ico-gauge-arc" pathLength="1" d="M30 150a100 100 0 0 1 200 0" fill="none" stroke-width="14" stroke-linecap="round"/>
          <text x="130" y="128" text-anchor="middle" class="g-t" font-size="44" font-weight="500" letter-spacing="-2" id="gaugeT">60:00</text>
          <text class="g-s" x="130" y="156" text-anchor="middle" font-size="13">minutos restantes</text></svg>`)}
        ${feat(I.check, 'Correção explicada', 'Ao entregar, cada questão mostra a resposta certa e o porquê. Errar vira aula, não frustração.', `
          <div class="riscado"><s>B) 2/8</s><s>D) 5/8</s><span class="ok">${I.check} C) 3/8: comeram 5 de 8 pedaços</span><s>A) 1/8</s></div>`)}
        ${feat(I.alvo, 'O que revisar', 'O resultado separa os assuntos em que você errou, do jeito que o edital ou o guia oficial organiza.', `
          <div class="barras"><div><div class="l"><span>Porcentagem</span><span>3/3</span></div><div class="t"><i style="--w:100%"></i></div></div>
          <div><div class="l"><span>Concordância</span><span>1/2</span></div><div class="t"><i style="--w:50%"></i></div></div>
          <div><div class="l"><span>Security and Compliance</span><span>4/6</span></div><div class="t"><i style="--w:66%"></i></div></div>
          <div><div class="l"><span>Triângulos</span><span>0/1</span></div><div class="t"><i style="--w:4%"></i></div></div></div>`)}
        ${feat(I.grade, 'Mapa de questões', 'Pule entre as questões e veja o que já respondeu, como nos sistemas de prova no computador.', `
          <div class="mini-mapa">${Array.from({ length: 15 }, (_, i) => `<b class="${[0, 1, 2, 4, 5, 7, 8, 11].includes(i) ? 'f' : ''} ${i === 9 ? 'a' : ''}">${i + 1}</b>`).join('')}</div>`)}
        ${feat(I.luz, 'Questões inéditas', 'Escritas a partir do conteúdo oficial de cada prova, com texto-base próprio. Nada copiado de provas anteriores.', `
          <div class="bolhas"><div class="bolha">Edital ETE 2027, item 12.2<div class="r">${I.check} Regra de três composta</div></div><div class="bolha">AWS CLF-C02, domínio 2<div class="r">${I.check} Shared responsibility</div></div><div class="bolha">Edital ETE 2027, item 12.1<div class="r">${I.check} Figuras de linguagem</div></div></div>`)}
        ${feat(I.cadeado, 'Seu progresso é seu', 'Sem conta e sem servidor: notas e histórico ficam só no seu navegador. Ninguém mais vê.', `
          <div class="cadeado"><div class="disp">${I.cadeado}</div><span>salvo só neste aparelho</span></div>`)}
      </ul>
      <div class="faixa-ctl">${botaoPausar()}</div>
    </div>
  </section>

  <section class="sec" id="como" aria-labelledby="t-como">
    <div class="page">
      <div class="sec-head ha-reveal"><span class="eyebrow">Como funciona</span><h2 class="h2" id="t-como">Três passos.<br><span class="dim">Nenhum cadastro.</span></h2></div>
      <div class="passos">
        ${[['1', 'Escolha a prova', 'Seleção escolar ou certificação. Cada uma com o formato oficial e a fonte citada.'], ['2', 'Faça no tempo real', 'O cronômetro começa ao abrir e não pausa. Responda, pule, volte, entregue.'], ['3', 'Aprenda com o erro', 'Nota, assuntos para revisar e a explicação de cada questão. Depois, refaça.']]
          .map(([n, t, p], i) => `<div class="passo ha-reveal" data-d="${i}"><span class="num">Passo ${n}</span><h3>${t}</h3><p>${p}</p></div>`).join('')}
      </div>
      ${PROVAS.map((p) => `
      <div class="detalhe ha-reveal" id="prova-${p.id}">
        <div class="sec-head"><span class="eyebrow">${esc(p.curto)}</span><h3 class="h2" style="font-size:28px">${esc(p.nome)}</h3><p class="lede">${esc(p.descricao)}</p>
          <p class="small">Fonte: <a href="${p.fonte.url}" target="_blank" rel="noopener">${esc(p.fonte.nome)}</a></p></div>
        <div><ul class="regras">${p.regras.map((r) => `<li>${I.check}<span>${esc(r)}</span></li>`).join('')}</ul>
          <div class="chips">${[...new Set(p.disciplinas.flatMap((d) => d.blocos.flat().map((x) => x.topico)))].slice(0, 22).map((t) => `<span>${esc(t)}</span>`).join('')}</div></div>
      </div>`).join('')}
    </div>
  </section>

  <section class="sec" id="perguntas" aria-labelledby="t-faq">
    <div class="page faq">
      <div class="lado ha-reveal"><h2 class="h2" id="t-faq">Perguntas.</h2><p class="lede">Não achou a sua? O código é aberto: abra uma issue no GitHub.</p>
        <div><a class="ha-button ha-button--secondary ha-button--sm" href="https://github.com/mateuseap/gabarito/issues" target="_blank" rel="noopener">Falar com a gente ${I.seta}</a></div></div>
      <div class="ha-reveal" data-d="1">${[
        ['As questões são das provas reais?', 'Não. São inéditas, escritas a partir do conteúdo oficial (edital ou guia da certificação), no mesmo formato. Provas reais normalmente não são divulgadas.'],
        ['Preciso criar conta?', 'Não. É só abrir e fazer. O progresso fica salvo no navegador deste aparelho. Se você limpar os dados do navegador, o histórico some.'],
        ['O simulado da AWS é igual à prova?', 'Na proporção de domínios e no ritmo, sim: 20 questões em 28 minutos, o mesmo tempo por questão da prova de 65 em 90 minutos. A nota de 100 a 1000 é uma estimativa; a AWS usa um modelo de pontuação próprio.'],
        ['A ETE de Limoeiro está aqui?', 'Sim. A seleção das ETEs de Pernambuco é uma prova única para as 71 escolas, inclusive a ETE José Humberto de Moura Cavalcanti, em Limoeiro.'],
        ['Funciona no celular?', 'Sim. Mas a maioria dessas provas é feita no computador, então vale treinar pelo menos uma vez num computador.'],
        ['Vai ter mais provas?', 'Sim. IFPE, ENEM e AWS Solutions Architect estão na fila. Cada prova nova entra no mesmo formato.'],
      ].map(([p, r]) => `<details><summary>${p}${I.mais}</summary><p>${r}</p></details>`).join('')}</div>
    </div>
  </section>

  <section class="fim-cta" aria-labelledby="t-fim">
    <div class="page ha-reveal"><h2 class="h2" id="t-fim">Pare de ler.<br><span class="dim">Comece a treinar.</span></h2>
      <a class="ha-button ha-button--primary" href="#catalogo">Escolher uma prova</a><p class="small">Grátis, sem cadastro.</p></div>
    <svg class="contorno" viewBox="0 0 1000 560" aria-hidden="true"><rect x="250" y="40" width="500" height="560" rx="150"/><ellipse cx="400" cy="300" rx="62" ry="84"/><ellipse cx="600" cy="300" rx="62" ry="84"/><path d="M380 470c60 60 180 60 240 0"/></svg>
  </section>
  </main>

  <footer><div class="page cols">
    <div><a class="marca" href="#/">${I.marca}Gabarito</a><p style="margin-top:12px">Simulados inéditos. Sem vínculo com a SEE-PE, a AWS, a Microsoft ou outras bancas.</p><a href="https://designsystem.lab.mateuseap.com" target="_blank" rel="noopener">Feito com Halora</a></div>
    <div><h2 class="rodape-t">Provas</h2>${PROVAS.map((p) => `<a href="#catalogo">${esc(p.nome)}</a>`).join('')}</div>
    <div><h2 class="rodape-t">Produto</h2><a href="#recursos">Recursos</a><a href="#como">Como funciona</a><a href="#perguntas">Perguntas</a></div>
    <div><h2 class="rodape-t">Projeto</h2><a href="https://github.com/mateuseap/gabarito" target="_blank" rel="noopener">GitHub</a><a href="https://github.com/mateuseap/gabarito/issues" target="_blank" rel="noopener">Sugerir uma prova</a><a href="https://github.com/mateuseap/gabarito/blob/main/LICENSE" target="_blank" rel="noopener">Licença MIT</a></div>
  </div></footer>`;

  if (escrito) assumir();
  ligarTopo(); ligarReveal(); ligarPainel(); ligarFeats(); ligarAbas();
  // the feature clock counts down while visible, as a preview of the real one
  let s = 3600; const t = setInterval(() => { const el = document.getElementById('gaugeT'); if (el) { s = s > 0 ? s - 1 : 3600; el.textContent = formatarTempo(s * 1000); } }, 1000);
  aoSair(() => clearInterval(t));
}

// The page written by the build is already on screen: what is in view stays put instead of animating in again,
// and the theme buttons get no tooltip that a freshly drawn page would not have.
function assumir() {
  app.querySelectorAll('.ha-reveal').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-visible'); });
  app.querySelectorAll('[data-ha-theme-toggle]').forEach((b) => b.removeAttribute('title'));
}

// Fixed anatomy, same on every card: badge and name, summary, format facts, simulado picker, actions.
// The picker is a numbered grid, so an exam with 3 or 8 simulados takes the same card height.
function cartaoProva(p, { tentativas, emAndamento }, i) {
  const sims = simulados(p), r = resumoSimulados(sims, tentativas, emAndamento), acao = acaoPrincipal(r);
  const cat = CATEGORIAS.find((c) => c.id === p.categoria);
  const f = p.formato;
  const fato = (v, k) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  const tile = (x) => {
    const estado = x.emAndamento ? 'em andamento' : x.feito ? `feito, melhor nota ${x.nota.valor} de ${x.nota.max.replace('/', '')}` : 'ainda não feito';
    return `<li><a class="sim-n${x.feito ? ' feito' : ''}${x.emAndamento ? ' andamento' : ''}" href="#/simulado/${x.id}" aria-label="${esc(x.titulo)}, ${estado}" title="${esc(x.titulo)}: ${estado}">
      <span class="num" aria-hidden="true">${x.numero}</span><span class="nt" aria-hidden="true">${x.feito ? esc(x.nota.valor + (x.nota.max.length <= 3 ? x.nota.max : '')) : x.emAndamento ? '···' : ''}</span>${x.feito ? `<span class="ok" aria-hidden="true">${I.check}</span>` : ''}</a></li>`;
  };
  return `<article class="prova-card ha-reveal" data-d="${i % 3}" data-cat="${p.categoria}" style="--cor:${p.cor}" aria-labelledby="pc-${p.id}">
    <div class="pc-cab"><span class="selo-prova" aria-hidden="true">${esc(p.sigla)}</span><div class="pc-nome"><span class="pc-cat">${esc(cat?.nome || '')}</span><h3 id="pc-${p.id}">${esc(p.nome)}</h3><span class="sub">${esc(p.curto)} · ${p.idioma === 'en' ? 'questões em inglês' : 'em português'}</span></div></div>
    <p class="pc-resumo">${esc(p.resumo)}</p>
    <dl class="fatos">${fato(f.questoes, 'questões')}${fato(f.minutos, 'minutos')}${fato(f.alternativas, 'alternativas')}${fato(r.total, 'simulados')}</dl>
    <div class="sim-bloco"><div class="sim-cab"><h4 id="sims-${p.id}">Simulados</h4><span class="sim-prog">${r.feitos} de ${r.total} feitos</span></div>
      <ol class="sim-grade" aria-labelledby="sims-${p.id}">${r.itens.map(tile).join('')}</ol>
      <div class="sim-barra" aria-hidden="true"><i style="width:${r.total ? Math.round((r.feitos / r.total) * 100) : 0}%"></i></div></div>
    <div class="pc-acoes"><a class="ha-button ha-button--primary" href="#/simulado/${acao.alvo.id}">${esc(acao.rotulo)}${I.seta}</a>
      <p class="pc-links"><a href="#prova-${p.id}">Regras e formato</a><a href="${p.fonte.url}" target="_blank" rel="noopener" aria-label="Fonte oficial de ${esc(p.nome)} (abre em nova aba)">Fonte oficial<span aria-hidden="true"> ↗</span></a></p></div>
  </article>`;
}
const feat = (ico, t, p, demo) => `<li class="feat"><div class="demo">${demo}</div><div class="txt"><div class="t"><span class="ico">${ico}</span><h3>${t}</h3></div><p>${p}</p></div></li>`;

// carousel: the row glides on its own in a seamless loop (cards are cloned once),
// pauses on hover, focus or touch, and the edge arrows jump one card either way.
// With reduced motion it does not glide; the arrows still work.
function ligarFeats() {
  const row = document.getElementById('feats'); if (!row) return;
  const originais = [...row.children];
  originais.forEach((c) => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id')); row.append(k); });
  row.querySelectorAll('.feat').forEach((c) => c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--x', `${e.clientX - r.left}px`); c.style.setProperty('--y', `${e.clientY - r.top}px`); }));
  const passo = () => originais[0].getBoundingClientRect().width + 20;
  const volta = () => originais.length * passo();
  // keep the scroll inside the first copy so the loop never shows an edge
  const normalizar = () => { const v = volta(); if (row.scrollLeft >= v) row.scrollLeft -= v; else if (row.scrollLeft < 0) row.scrollLeft += v; };
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VEL = 38; // px per second, slow enough to read the card text
  let pausado = false, visivel = false, animando = false, ultimo = 0, resto = 0, raf = 0;
  const quadro = (t) => {
    raf = requestAnimationFrame(quadro);
    const dt = Math.min(64, t - (ultimo || t)); ultimo = t;
    if (pausado || !visivel || animando || reduzido || document.documentElement.dataset.motion === 'off') return;
    resto += (VEL * dt) / 1000;
    const px = Math.floor(resto); if (!px) return;
    resto -= px; row.scrollLeft += px; normalizar();
  };
  raf = requestAnimationFrame(quadro);
  const saltar = (dir) => {
    normalizar();
    const alvo = (Math.round(row.scrollLeft / passo()) + dir) * passo();
    if (alvo < 0) row.scrollLeft += volta();
    animando = true;
    row.scrollTo({ left: Math.max(0, alvo < 0 ? alvo + volta() : alvo), behavior: reduzido ? 'auto' : 'smooth' });
    clearTimeout(saltar.t); saltar.t = setTimeout(() => { animando = false; normalizar(); }, 650);
  };
  document.getElementById('featsPrev').onclick = () => saltar(-1);
  document.getElementById('featsNext').onclick = () => saltar(1);
  const wrap = row.parentElement;
  const pausa = (v) => () => { pausado = v; ultimo = 0; };
  wrap.addEventListener('pointerenter', pausa(true)); wrap.addEventListener('pointerleave', pausa(false));
  row.addEventListener('focusin', pausa(true)); row.addEventListener('focusout', pausa(false));
  row.addEventListener('touchstart', pausa(true), { passive: true });
  row.addEventListener('touchend', () => setTimeout(pausa(false), 2500), { passive: true });
  row.addEventListener('scroll', () => { if (!animando) normalizar(); }, { passive: true });
  row.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); saltar(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); saltar(-1); } });
  const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }, { threshold: .2 });
  io.observe(row);
  // drag with the mouse
  let x0 = 0, s0 = 0, arrastando = false;
  row.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; arrastando = true; x0 = e.clientX; s0 = row.scrollLeft; });
  const mover = (e) => { if (!arrastando) return; if (Math.abs(e.clientX - x0) > 4) row.classList.add('arrastando'); row.scrollLeft = s0 - (e.clientX - x0); normalizar(); };
  const soltar = () => { if (!arrastando) return; arrastando = false; row.classList.remove('arrastando'); };
  addEventListener('pointermove', mover); addEventListener('pointerup', soltar);
  aoSair(() => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('pointermove', mover); removeEventListener('pointerup', soltar); });
}
// the filter survives a re-render (leaving for a simulado and coming back keeps the chosen category)
let filtroCat = 'todas';
function filtrarCatalogo(cat, avisar) {
  filtroCat = cat;
  document.querySelectorAll('.abas button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.cat === cat)));
  document.querySelectorAll('.provas [data-cat], .breve [data-cat]').forEach((el) => { el.hidden = cat !== 'todas' && el.dataset.cat !== cat; });
  const breve = document.getElementById('breve');
  if (breve) breve.hidden = !breve.querySelector('[data-cat]:not([hidden])');
  if (avisar) anunciar(`${document.querySelectorAll('.provas [data-cat]:not([hidden])').length} provas`);
}
function ligarAbas() {
  document.querySelectorAll('.abas button').forEach((b) => b.onclick = () => filtrarCatalogo(b.dataset.cat, true));
  filtrarCatalogo(filtroCat, false);
  // on narrow screens the filter row scrolls; fade its right edge while more options are hidden
  const abas = document.querySelector('.abas'); if (!abas) return;
  const dica = () => abas.classList.toggle('rola-mais', abas.scrollLeft + abas.clientWidth < abas.scrollWidth - 2);
  abas.addEventListener('scroll', dica, { passive: true }); addEventListener('resize', dica, { passive: true }); dica();
  aoSair(() => removeEventListener('resize', dica));
}

// ---------------- exam ----------------
function telaSimulado(simuladoId) {
  const prova = provaDoSimulado(simuladoId), sim = prova && simulados(prova).find((s) => s.id === simuladoId);
  if (!sim) { location.replace('#/'); return; }
  let t = ler().emAndamento;
  if (!t || t.simuladoId !== sim.id) {
    const outro = t && provaDoSimulado(t.simuladoId);
    app.innerHTML = `<div class="page-light"></div><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div>
      <span class="eyebrow">${esc(prova.nome)}</span><h1 id="mt">${esc(sim.titulo)}</h1>
      <p>${prova.formato.questoes} questões, ${prova.formato.minutos} minutos. O cronômetro começa quando você clicar em começar e não pausa. No fim do tempo, a prova é entregue sozinha.${prova.idioma === 'en' ? ' As questões são em inglês, como na prova real.' : ''}</p>
      ${outro ? `<p class="small">Você tem outro simulado em andamento (${esc(outro.nome)}). Começar este descarta aquele.</p>` : ''}
      <div class="acoes"><a class="ha-button ha-button--secondary ha-button--sm" href="#/" data-fechar>Voltar</a><button class="ha-button ha-button--primary ha-button--sm" id="comecar">Começar agora</button></div></div></div>`;
    document.title = `${sim.titulo} · ${prova.nome} | Gabarito`;
    document.getElementById('comecar').onclick = () => { const d = ler(); d.emAndamento = montarTentativa(sim, (Math.random() * 2 ** 31) | 0); gravar(d); rota(); };
    document.getElementById('comecar').focus();
    return;
  }
  let atual = t.atual || 0;
  const fimEm = t.inicio + prova.formato.minutos * 60000;
  const salvar = () => { const d = ler(); d.emAndamento = { ...t, atual }; gravar(d); };
  const blocos = prova.disciplinas.map((d) => { const idx = t.questoes.map((q, i) => (q.disciplina === d.id ? i + 1 : 0)).filter(Boolean); return `${idx[0]}–${idx[idx.length - 1]}: ${d.curto}`; }).join(' · ');

  const lg = prova.idioma === 'en' ? ' lang="en"' : '';
  document.title = `${sim.titulo} · ${prova.nome} | Gabarito`;
  // the whole screen is redrawn per question, so keyboard focus is put back on the same control
  const focoAtual = () => {
    const a = document.activeElement; if (!a || a === document.body) return null;
    if (a.id) return `#${a.id}`;
    if (a.dataset?.i !== undefined && a.closest('.grade')) return `.grade [data-i="${a.dataset.i}"]`;
    return null;
  };
  function render() {
    const q = t.questoes[atual], disc = prova.disciplinas.find((d) => d.id === q.disciplina);
    const resp = Object.keys(t.respostas).length, foco = focoAtual();
    app.innerHTML = `<div class="page-light"></div><div class="prova">
      <header><div class="prova-top">
        <a class="marca" href="#/" aria-label="Sair para o início">${I.marca}</a>
        <div class="t"><h1 class="tit">${esc(prova.curto)} · ${esc(sim.titulo)}</h1><span aria-live="polite">${resp} de ${t.questoes.length} respondidas</span></div>
        <span class="timer" id="timer" role="timer" aria-label="Tempo restante">${I.relogio}<span>--:--</span></span>
        ${botaoTema()}<button class="ha-button ha-button--primary ha-button--sm" id="entregar">Entregar</button></div>
        <div class="progresso" aria-hidden="true"><i style="width:${(resp / t.questoes.length) * 100}%"></i></div></header>
      <main class="prova-corpo" id="conteudo">
        <div class="questao">
          <span class="disc">${esc(disc.nome)} <span>· questão ${atual + 1} de ${t.questoes.length}</span></span>
          ${q.texto ? `<div class="texto-base" tabindex="0" role="region" aria-label="Texto-base"${lg}><h2>${esc(q.texto.titulo)}</h2><p>${esc(q.texto.corpo)}</p></div>` : ''}
          <h2 class="enunciado"${lg}>${esc(q.enunciado)}</h2>
          <div class="alts" role="radiogroup" aria-label="Alternativas"${lg}>
            ${q.alternativas.map((a, i) => `<button class="alt" role="radio" aria-checked="${t.respostas[atual] === a}" data-a="${esc(a)}"><span class="l" aria-hidden="true">${LETRAS[i]}</span><span>${esc(a)}</span></button>`).join('')}
          </div>
        </div>
        <nav class="mapa" aria-label="Mapa de questões"><h2 class="mapa-t">Questões</h2>
          <div class="grade">${t.questoes.map((x, i) => `<button class="${t.respostas[i] !== undefined ? 'feita' : ''} ${i === atual ? 'atual' : ''}" data-i="${i}" ${i === atual ? 'aria-current="step"' : ''} aria-label="Questão ${i + 1}${t.respostas[i] !== undefined ? ', respondida' : ''}">${i + 1}</button>`).join('')}</div>
          <span class="legenda">${esc(blocos)}</span></nav>
      </main>
      <nav class="prova-pe" aria-label="Anterior e próxima"><button class="ha-button ha-button--secondary ha-button--sm" id="ant" ${atual === 0 ? 'disabled' : ''}>← Anterior</button><span class="small">Teclas: setas para navegar, ${LETRAS.slice(0, prova.formato.alternativas).split('').join(', ')} para marcar</span><button class="ha-button ha-button--secondary ha-button--sm" id="prox" ${atual === t.questoes.length - 1 ? 'disabled' : ''}>Próxima →</button></nav>
    </div>`;
    const g = app.querySelector('.grade'), at = g?.querySelector('.atual');
    if (g && at && g.scrollWidth > g.clientWidth) g.scrollLeft = at.offsetLeft - g.clientWidth / 2 + at.offsetWidth / 2;
    if (foco) app.querySelector(foco)?.focus({ preventScroll: true });
    app.querySelectorAll('.alt').forEach((b) => b.onclick = () => marcar(b.dataset.a));
    app.querySelectorAll('.grade button').forEach((b) => b.onclick = () => ir(+b.dataset.i));
    document.getElementById('ant').onclick = () => ir(atual - 1);
    document.getElementById('prox').onclick = () => ir(atual + 1);
    document.getElementById('entregar').onclick = confirmar;
    tick();
  }
  // selecting only touches what changed: re-rendering would replay the entry animation and reset the text scroll
  const marcar = (a) => {
    t.respostas[atual] = a; salvar();
    app.querySelectorAll('.alt').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.a === a)));
    app.querySelector(`.grade button[data-i="${atual}"]`)?.classList.add('feita');
    const n = Object.keys(t.respostas).length;
    app.querySelector('.prova-top .t span').textContent = `${n} de ${t.questoes.length} respondidas`;
    app.querySelector('.progresso i').style.width = `${(n / t.questoes.length) * 100}%`;
  };
  const ir = (i) => { atual = Math.max(0, Math.min(t.questoes.length - 1, i)); salvar(); render(); scrollTo({ top: 0 }); anunciar(`Questão ${atual + 1} de ${t.questoes.length}`); };
  const teclas = (e) => {
    if (document.querySelector('.modal') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') ir(atual + 1);
    else if (e.key === 'ArrowLeft') ir(atual - 1);
    else { const k = LETRAS.indexOf(e.key.toUpperCase()); const q = t.questoes[atual]; if (k >= 0 && k < q.alternativas.length) marcar(q.alternativas[k]); }
  };
  addEventListener('keydown', teclas); aoSair(() => removeEventListener('keydown', teclas));
  const avisados = new Set();
  function tick() {
    const resta = fimEm - Date.now(), el = document.getElementById('timer');
    if (resta <= 0) return entregar(true);
    // timer milestones go to screen readers; the per-second tick stays silent
    const marco = [1, 5, 10].find((m) => resta <= m * 60000);
    if (marco && !avisados.has(marco)) { [1, 5, 10].filter((m) => m >= marco).forEach((m) => avisados.add(m)); anunciar(`Faltam ${marco === 1 ? 'menos de 1 minuto' : `${marco} minutos`}`); }
    if (el) { el.lastElementChild.textContent = formatarTempo(resta); el.classList.toggle('alerta', resta < 5 * 60000); }
  }
  function confirmar() {
    const falta = t.questoes.length - Object.keys(t.respostas).length;
    const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-labelledby', 'mt');
    m.innerHTML = `<div><h2 id="mt">Entregar a prova?</h2><p>${falta ? `Você tem ${falta} ${falta === 1 ? 'questão' : 'questões'} sem resposta. Em branco vale zero.` : 'Todas as questões estão respondidas.'}</p><div class="acoes"><button class="ha-button ha-button--secondary ha-button--sm" id="nao" data-fechar>Continuar</button><button class="ha-button ha-button--primary ha-button--sm" id="sim">Entregar</button></div></div>`;
    document.body.append(m);
    m.querySelector('#nao').onclick = () => { m.remove(); document.getElementById('entregar')?.focus(); };
    m.querySelector('#sim').onclick = () => { m.remove(); entregar(false); };
    m.querySelector('#sim').focus();
  }
  let entregue = false;
  function entregar(acabouTempo) {
    // the interval and the manual button can both fire before the hash change tears this screen down
    if (entregue) return; entregue = true;
    const d = ler(), resultado = corrigir(prova, t);
    const feito = { id: Date.now().toString(36), simuladoId: sim.id, fim: Date.now(), duracao: Math.min(Date.now(), fimEm) - t.inicio, acabouTempo, semente: t.semente, respostas: t.respostas, resultado };
    d.tentativas.push(feito); d.emAndamento = null; gravar(d);
    location.hash = `#/resultado/${feito.id}`;
  }
  const iv = setInterval(tick, 1000); aoSair(() => clearInterval(iv));
  render();
}

// ---------------- result and review ----------------
function telaResultado(id, revisao) {
  const { tentativas } = ler(), feito = tentativas.find((x) => x.id === id);
  const prova = feito && provaDoSimulado(feito.simuladoId), sim = prova && simulados(prova).find((s) => s.id === feito.simuladoId);
  if (!sim) { location.replace('#/'); return; }
  const t = { ...montarTentativa(sim, feito.semente), respostas: feito.respostas };
  const r = corrigir(prova, t);
  if (revisao) return telaRevisao(prova, sim, t, feito, r);
  const anteriores = tentativas.filter((x) => x.simuladoId === feito.simuladoId && x.fim < feito.fim);
  const antes = anteriores.length ? anteriores[anteriores.length - 1] : null;
  const prox = simulados(prova)[sim.numero];
  document.title = `Resultado: ${sim.titulo} · ${prova.nome} | Gabarito`;
  app.innerHTML = `<div class="page-light"></div>
  ${cabecalho('<span class="acoes-topo"><a class="ha-button ha-button--secondary ha-button--sm" href="#/painel">Meu painel</a><a class="ha-button ha-button--secondary ha-button--sm" href="#/">Início</a></span>', false, { links: [['#/painel', 'Meu painel'], ['#/', 'Início']] })}
  <main class="resultado" id="conteudo">
    <div class="nota ha-reveal"><h1 class="eyebrow">${esc(prova.nome)} · ${esc(sim.titulo)}${feito.acabouTempo ? ' · o tempo acabou' : ''}</h1>
      <div class="v" aria-label="Nota: ${esc(r.nota.valor)} ${esc(r.nota.max.replace('/', 'de '))}">${esc(r.nota.valor)}<small>${esc(r.nota.max)}</small></div>
      <span class="selo ${r.avaliacao.status}" role="status">${esc(r.avaliacao.texto)}</span>
      ${antes ? `<p class="small" style="margin-top:12px">Na tentativa anterior: ${esc(antes.resultado.nota.valor)}${esc(antes.resultado.nota.max)}</p>` : ''}</div>
    <div class="res-grid">
      ${r.porDisciplina.map((d, i) => `<div class="card ha-reveal" data-d="${i % 3}"><div class="k">${esc(d.nome)}</div><div class="v big">${d.acertos}<small style="font-size:18px;color:var(--muted)"> /${d.total}</small></div><div class="barras"><div class="t"><i style="--w:${(d.acertos / d.total) * 100}%"></i></div></div></div>`).join('')}
      <div class="card ha-reveal"><div class="k">Tempo usado</div><div class="v big">${formatarTempo(feito.duracao)}</div><div class="small">${formatarTempo(feito.duracao / t.questoes.length)} por questão, em média</div></div>
      <div class="card ha-reveal"><div class="k">Acertos</div><div class="v big">${r.acertos}<small style="font-size:18px;color:var(--muted)"> /${r.total}</small></div><div class="small">${esc(prova.dicaResultado)}</div></div>
    </div>
    <div class="card revisar ha-reveal"><div class="k">${r.revisar.length ? 'O que revisar' : 'Nenhum assunto para revisar neste simulado'}</div>
      <ul>${r.revisar.map((x) => `<li>${esc(x.topico)} <span>${x.certas}/${x.total} · ${esc(prova.disciplinas.find((d) => d.id === x.disciplina).curto)}</span></li>`).join('')}</ul></div>
    <div class="res-acoes"><a class="ha-button ha-button--primary" href="#/revisao/${feito.id}">Ver a correção</a><a class="ha-button ha-button--secondary" href="#/painel/revisar">O que revisar em todos os simulados</a><a class="ha-button ha-button--secondary" href="#/simulado/${sim.id}">Refazer</a>${prox ? `<a class="ha-button ha-button--secondary" href="#/simulado/${prox.id}">Próximo simulado</a>` : ''}</div>
  </main>`;
  ligarTopo(); ligarReveal();
}

function telaRevisao(prova, sim, t, feito, r) {
  let atual = 0;
  const lg = prova.idioma === 'en' ? ' lang="en"' : '';
  document.title = `Correção: ${sim.titulo} · ${prova.nome} | Gabarito`;
  function render(foco) {
    const q = t.questoes[atual], disc = prova.disciplinas.find((d) => d.id === q.disciplina), resp = t.respostas[atual];
    app.innerHTML = `<div class="page-light"></div><div class="prova">
      <header><div class="prova-top"><a class="marca" href="#/" aria-label="Início">${I.marca}</a>
        <div class="t"><h1 class="tit">Correção · ${esc(sim.titulo)}</h1><span>${esc(r.nota.valor)}${esc(r.nota.max)} · ${r.acertos} de ${r.total} certas</span></div>
        ${botaoTema()}<a class="ha-button ha-button--secondary ha-button--sm" href="#/resultado/${feito.id}">Resumo</a></div></header>
      <main class="prova-corpo" id="conteudo">
        <div class="questao">
          <span class="disc">${esc(disc.nome)} <span>· questão ${atual + 1} · ${esc(q.topico)}</span></span>
          ${q.texto ? `<div class="texto-base" tabindex="0" role="region" aria-label="Texto-base"${lg}><h2>${esc(q.texto.titulo)}</h2><p>${esc(q.texto.corpo)}</p></div>` : ''}
          <h2 class="enunciado"${lg}>${esc(q.enunciado)}</h2>
          <ul class="alts" role="list"${lg}>${q.alternativas.map((a, i) => `<li class="alt ${a === q.certa ? 'certa' : a === resp ? 'errada' : ''}"><span class="l" aria-hidden="true">${LETRAS[i]}</span><span>${esc(a)}${a === q.certa ? ' <span class="small marca-r">(resposta certa)</span>' : ''}${a === resp && a !== q.certa ? ' <span class="small marca-r">(sua resposta)</span>' : ''}</span></li>`).join('')}</ul>
          ${resp === undefined ? '<p class="small">Você deixou esta questão em branco.</p>' : ''}
          <p class="explica"${lg}>${I.luz}<span>${esc(q.explicacao)}</span></p>
        </div>
        <nav class="mapa" aria-label="Mapa de questões"><h2 class="mapa-t">Questões</h2>
          <div class="grade">${t.questoes.map((x, i) => `<button class="${t.respostas[i] === x.certa ? 'certa' : 'errada'} ${i === atual ? 'atual' : ''}" data-i="${i}" ${i === atual ? 'aria-current="step"' : ''} aria-label="Questão ${i + 1}, ${t.respostas[i] === x.certa ? 'certa' : 'errada'}">${i + 1}</button>`).join('')}</div></nav>
      </main>
      <nav class="prova-pe" aria-label="Anterior e próxima"><button class="ha-button ha-button--secondary ha-button--sm" id="ant" ${atual === 0 ? 'disabled' : ''}>← Anterior</button><span></span><button class="ha-button ha-button--secondary ha-button--sm" id="prox" ${atual === t.questoes.length - 1 ? 'disabled' : ''}>Próxima →</button></nav>
    </div>`;
    const g = app.querySelector('.grade'), at = g?.querySelector('.atual');
    if (g && at && g.scrollWidth > g.clientWidth) g.scrollLeft = at.offsetLeft - g.clientWidth / 2 + at.offsetWidth / 2;
    if (foco) app.querySelector(foco)?.focus({ preventScroll: true });
    app.querySelectorAll('.grade button').forEach((b) => b.onclick = () => { atual = +b.dataset.i; render(`.grade [data-i="${atual}"]`); });
    document.getElementById('ant').onclick = () => { atual--; render(atual === 0 ? '.grade .atual' : '#ant'); anunciar(`Questão ${atual + 1}`); };
    document.getElementById('prox').onclick = () => { atual++; render(atual === t.questoes.length - 1 ? '.grade .atual' : '#prox'); anunciar(`Questão ${atual + 1}`); };
  }
  render();
}

// ---------------- panel page ----------------
function telaPainel(aba) {
  const st = estatisticas();
  document.title = 'Meu painel | Gabarito';
  app.innerHTML = `<div class="page-light"></div>
  ${cabecalho(`<span class="acoes-topo"><a class="ha-button ha-button--secondary ha-button--sm" href="#/">Início</a><a class="ha-button ha-button--primary ha-button--sm" href="#catalogo"><span class="so-largo">Fazer um simulado</span><span class="so-curto" aria-hidden="true">Simulado</span></a></span>`, false, { links: [['#/', 'Início'], ['#catalogo', 'Fazer um simulado']] })}
  <main class="pagina-painel" id="conteudo">
    <div class="page sec-head"><span class="eyebrow">Meu painel</span><h1 class="h2">${st ? 'Seu progresso.' : 'Seu painel começa aqui.'}<br><span class="dim">${st ? `${st.feitos} ${st.feitos === 1 ? 'simulado feito, salvo' : 'simulados feitos, salvos'} neste aparelho.` : 'Faça um simulado e ele aparece aqui.'}</span></span></h1></div>
    ${painel(aba, true)}
    ${st ? `<div class="page acoes-painel"><button class="ha-button ha-button--secondary ha-button--sm" id="exportar">Baixar meu histórico</button><button class="ha-button ha-button--secondary ha-button--sm perigo" id="zerar">Apagar meu histórico</button></div>` : ''}
  </main>`;
  ligarTopo(); ligarPainel(true);
  document.getElementById('exportar')?.addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(ler(), null, 2)], { type: 'application/json' }));
    a.download = `gabarito-historico-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  });
  document.getElementById('zerar')?.addEventListener('click', () => {
    const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-labelledby', 'mt');
    m.innerHTML = `<div><h2 id="mt">Apagar o histórico?</h2><p>Todas as notas, correções e o progresso deste aparelho serão apagados. Não dá para desfazer.</p><div class="acoes"><button class="ha-button ha-button--secondary ha-button--sm" id="nao" data-fechar>Cancelar</button><button class="ha-button ha-button--primary ha-button--sm" id="sim">Apagar</button></div></div>`;
    document.body.append(m);
    m.querySelector('#nao').onclick = () => { m.remove(); document.getElementById('zerar')?.focus(); };
    m.querySelector('#sim').onclick = () => { gravar({ tentativas: [], emAndamento: null }); m.remove(); history.replaceState(history.state, '', '#/painel'); rota(); };
    m.querySelector('#nao').focus();
  });
}

// ---------------- router ----------------
// Each screen is drawn into #app and attaches things to its own DOM (observers, timers, listeners).
// Those are registered with aoSair and released by limpar() right before the DOM is replaced, never
// without a redraw: moving inside the landing page keeps its DOM, so it must keep its observers too.
let primeiraRota = true;
// after a screen change keyboard and screen reader users start at the new content, not at the old link
const focarConteudo = () => { const c = document.getElementById('conteudo'); if (c && !primeiraRota) { c.tabIndex = -1; c.focus({ preventScroll: true }); } primeiraRota = false; };

// scroll position per history entry: back and forward return to where the visitor was
history.scrollRestoration = 'manual';
let posicoes = {};
try { posicoes = JSON.parse(sessionStorage.getItem('gabarito:scroll')) || {}; } catch { /* storage unavailable: positions last for this page load */ }
let chave = null, congelado = false, pendente = 0;
const salvarPosicao = () => { pendente = 0; if (chave && !congelado) { posicoes[chave] = Math.round(scrollY); try { sessionStorage.setItem('gabarito:scroll', JSON.stringify(posicoes)); } catch { /* ignore */ } } };
addEventListener('scroll', () => { if (!pendente) pendente = requestAnimationFrame(salvarPosicao); }, { passive: true });
const congelar = () => { congelado = true; requestAnimationFrame(() => requestAnimationFrame(() => { congelado = false; })); };
const irPara = (y) => scrollTo({ top: y, left: 0, behavior: 'instant' });

function rota() {
  const herdado = escrito;
  const alvo = parseRota(location.hash), landingNaTela = !herdado && !!document.getElementById('inicio');
  // a key per history entry; entries opened by a link have no state yet, entries reached by back or forward do
  const voltou = !!history.state?.k && history.state.k in posicoes;
  const y = voltou ? posicoes[history.state.k] : null;
  if (!history.state?.k) history.replaceState({ k: Math.random().toString(36).slice(2) }, '');
  chave = history.state.k;
  // the clamp that follows replacing taller content with shorter content must not be saved as a position
  congelar();

  if (precisaRedesenhar(alvo, landingNaTela)) {
    limpar.forEach((f) => f()); limpar = [];
    document.querySelectorAll('.modal').forEach((m) => m.remove());
    document.title = TITULO;
    if (alvo.tipo === 'simulado') telaSimulado(alvo.id);
    else if (alvo.tipo === 'resultado') telaResultado(alvo.id, false);
    else if (alvo.tipo === 'revisao') telaResultado(alvo.id, true);
    else if (alvo.tipo === 'painel') telaPainel(alvo.aba);
    else landing();
  } else {
    document.querySelectorAll('.modal').forEach((m) => m.remove());
  }
  escrito = false;
  // an unknown simulado or result sends the visitor home through a new hashchange: nothing to place here
  if (parseRota(location.hash).tipo !== alvo.tipo) return;
  if (y !== null) irPara(y);
  else if (alvo.tipo === 'landing' && alvo.ancora && document.getElementById(alvo.ancora)) document.getElementById(alvo.ancora).scrollIntoView({ behavior: 'instant' });
  else if (!herdado) irPara(0); // the written page may already have been scrolled
  if (alvo.tipo === 'landing' && landingNaTela) primeiraRota = false; else focarConteudo();
}
addEventListener('hashchange', rota);
// the head script hid the written first visit because this one needs another screen: drop it and draw as usual
const raiz = document.documentElement;
if (raiz.classList.contains('desenhar')) { app.textContent = ''; raiz.classList.remove('desenhar'); }
let escrito = !!app.firstElementChild;
rota();
