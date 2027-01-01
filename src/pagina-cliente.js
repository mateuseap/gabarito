// The exam pages are complete as written by the build. This adds what only the browser knows: the theme, the answers
// to the questions open on the page, and the progress kept on this device.
import '@originlabsbr/halora/tokens.css';
import '@originlabsbr/halora/base.css';
import '@originlabsbr/halora/components/button.css';
import '@originlabsbr/halora/components/reveal.css';
import '@originlabsbr/halora/components/header.css';
import './styles/brand.css';
import './styles/app.css';
import './styles/pagina.css';
import { initTheme } from '@originlabsbr/halora/theme';
import { initHeader } from '@originlabsbr/halora/header';
import { startReveal } from '@originlabsbr/halora/reveal';
import { acaoPrincipal, marca, melhorTentativa, resumoSimulados } from './progresso.js';
import { TEMA } from './tema.js';

const $ = (s) => document.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
initTheme(TEMA);
initHeader({ selector: '.topo', className: 'rolou' });
startReveal({ selector: '.ha-reveal', observeMutations: false });

// ---------------- the questions open on the page ----------------
const janela = $('#aberta'), qs = $$('.q', janela), proxima = $('#proxima');
let atual = 0, certas = 0;
qs.forEach((q) => $$('.alt', q).forEach((b, i, todas) => b.addEventListener('click', () => {
  if (q.classList.contains('vista')) return;
  const certa = +q.dataset.certa, ok = i === certa, ultima = atual === qs.length - 1;
  q.classList.add('vista'); todas[certa].classList.add('certa'); if (!ok) b.classList.add('errada');
  todas.forEach((x) => x.setAttribute('aria-disabled', 'true'));
  certas += ok; janela.dataset.humor = ok ? 'bem' : 'mal';
  $('#placar').textContent = ultima ? `${certas} de ${qs.length} certas` : ok ? 'Certa.' : 'Não foi dessa vez.';
  proxima.hidden = ultima; $('#inteira').hidden = !ultima; proxima.disabled = false;
})));
proxima.addEventListener('click', () => {
  qs[atual++].classList.remove('on'); qs[atual].classList.add('on');
  proxima.disabled = true; delete janela.dataset.humor; $('#placar').textContent = '';
  $('#passo').textContent = `Questão ${atual + 1} de ${qs.length}`; janela.querySelector('.progresso i').style.width = `${((atual + 1) / qs.length) * 100}%`;
  qs[atual].querySelector('.alt').focus({ preventScroll: true });
  if (janela.getBoundingClientRect().top < 0) janela.scrollIntoView({ block: 'start' });
});
// the clock runs as in the exam, while the window is on screen
const rel = $('#relogio'); let s = rel.dataset.min * 60, visivel = true;
new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(janela);
setInterval(() => { if (!visivel || !s) return; s--; rel.lastElementChild.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 1000);

// ---------------- what this device already did ----------------
let salvo; try { salvo = JSON.parse(localStorage.getItem('gabarito:v1')); } catch { /* private mode */ }
const { tentativas = [], emAndamento = null } = salvo || {};
const folhas = $$('.folha'), resumo = resumoSimulados(folhas.map((a, i) => ({ id: a.dataset.id, numero: i + 1, titulo: '' })), tentativas, emAndamento);
resumo.itens.forEach((x, i) => {
  if (!x.feito && !x.emAndamento) return;
  const a = folhas[i], t = x.emAndamento ? emAndamento : melhorTentativa(tentativas, x.id), est = a.querySelector('.est');
  a.classList.add(x.emAndamento ? 'andamento' : 'feito');
  est.textContent = x.emAndamento ? 'em andamento' : `${x.nota.valor}${x.nota.max.length < 4 ? x.nota.max : ''}`;
  a.setAttribute('aria-label', `Simulado ${x.numero}, ${x.emAndamento ? est.textContent : `melhor nota ${x.nota.valor} de ${x.nota.max.slice(1)}`}`);
  const certas = a.dataset.certas.split(' ');
  $$('.bolinhas i', a).forEach((b, k) => { const r = t.respostas?.[k]; if (r !== undefined) b.className = x.emAndamento ? 'r' : marca(r) === certas[k] ? 'c' : 'e'; });
});
const acao = acaoPrincipal(resumo);
folhas.forEach((a) => a.classList.toggle('proximo', a.dataset.id === acao.alvo.id));
$$('[data-acao]').forEach((a) => { a.href = `/#/simulado/${acao.alvo.id}`; a.firstElementChild.textContent = acao.rotulo; });

// ---------------- subjects ----------------
const abas = $$('[role="tab"]');
const abrir = (i, foco) => abas.forEach((b, k) => {
  const on = k === i; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $(`#${b.getAttribute('aria-controls')}`).hidden = !on; if (on && foco) b.focus();
});
abas.forEach((b, i) => {
  b.addEventListener('click', () => abrir(i));
  b.addEventListener('keydown', (e) => { const n = abas.length, j = { ArrowDown: (i + 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key]; if (j !== undefined) { e.preventDefault(); abrir(j, true); } });
});

// ---------------- how many right answers it takes ----------------
const regua = $('#regua'), notas = JSON.parse(regua.dataset.notas), campo = $('#reguaN'), trilho = campo.parentElement;
const medir = () => {
  const k = +campo.value, [valor, status, texto] = notas[k];
  $('#reguaV').textContent = valor; $('#reguaK').textContent = k; $('#reguaS').textContent = texto; $('#reguaS').className = `selo ${status}`;
  regua.classList.toggle('fora', status === 'eliminado'); campo.setAttribute('aria-valuetext', `${k} certas: ${texto}`);
  $$('.tira i', regua).forEach((b, i) => b.classList.toggle('c', i < k));
};
campo.addEventListener('input', medir);
// the circles are the track: a touch anywhere on them sets the value (iOS only moves a range by its thumb)
const apontar = (e) => { const r = trilho.getBoundingClientRect(); campo.value = Math.ceil(((e.clientX - r.left) / r.width) * campo.max); medir(); };
trilho.addEventListener('pointerdown', (e) => { e.preventDefault(); trilho.setPointerCapture(e.pointerId); campo.focus({ preventScroll: true }); apontar(e); });
trilho.addEventListener('pointermove', (e) => { if (trilho.hasPointerCapture(e.pointerId)) apontar(e); });
