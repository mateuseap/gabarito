// The public page of one exam, written at build from the catalogue and the question files: nothing here states a fact
// about an exam that is not in them.
import { PROVAS, simulados } from './data/catalogo.js';
import { I, cabecalho, esc, rodape } from './moldura.js';
import { montarTentativa } from './motor.js';

const SITE = 'https://gabarito.lab.mateuseap.com';
const LETRAS = 'ABCDE';
const AMOSTRAS = 3;

// one question per subject in turn, from simulado 1; questions that need a reading passage are left out
function amostras(prova) {
  const sim = simulados(prova)[0];
  const questoes = montarTentativa(sim, 1).questoes.filter((q) => !q.texto);
  const filas = prova.disciplinas.map((d) => questoes.filter((q) => q.disciplina === d.id));
  return filas.flatMap((f) => f.map((q, i) => ({ q, i }))).sort((a, b) => a.i - b.i).slice(0, AMOSTRAS)
    .map(({ q }) => ({ ...q, sim, materia: prova.disciplinas.find((d) => d.id === q.disciplina) }));
}

export function topicos(disciplina) {
  const m = new Map();
  for (const q of disciplina.blocos.flat()) m.set(q.topico, (m.get(q.topico) || 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]);
}

function cabeca(p) {
  const url = `${SITE}/${p.pagina.endereco}/`, { titulo, descricao } = p.pagina;
  const meta = (attr, nome, valor) => `<meta ${attr}="${nome}" content="${esc(valor)}">`;
  const og = [['type', 'website'], ['site_name', 'Gabarito'], ['locale', 'pt_BR'], ['url', url], ['title', titulo], ['description', descricao], ['image', `${SITE}/og.jpg`], ['image:width', '1200'], ['image:height', '630'], ['image:alt', 'Gabarito: você treina, a prova fica fácil.']];
  const tw = [['card', 'summary_large_image'], ['title', titulo], ['description', descricao], ['image', `${SITE}/og.jpg`], ['image:alt', 'Gabarito: você treina, a prova fica fácil.']];
  const dados = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', itemListElement: [['Gabarito', `${SITE}/`], ['Provas', `${SITE}/#catalogo`], [p.nome, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    { '@type': 'LearningResource', '@id': `${url}#simulados`, name: p.pagina.h1, url, description: descricao, learningResourceType: 'practice test', educationalUse: 'practice', interactivityType: 'active', isAccessibleForFree: true, inLanguage: p.idioma === 'en' ? ['pt-BR', 'en'] : 'pt-BR', isPartOf: { '@id': `${SITE}/#website` } },
  ] };
  return `<title>${esc(titulo)}</title>
${meta('name', 'description', descricao)}
<link rel="canonical" href="${url}">
${og.map(([k, v]) => meta('property', `og:${k}`, v)).join('\n')}
${tw.map(([k, v]) => meta('name', `twitter:${k}`, v)).join('\n')}
<script type="application/ld+json">${JSON.stringify(dados).replace(/</g, '\\u003c')}</script>`;
}

function corpo(p) {
  const sims = simulados(p), f = p.formato;
  const ingles = p.idioma === 'en' ? ' lang="en"' : '';
  const fato = (v, k) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  return `<div class="page-light"></div>
${cabecalho({ base: '/', rotulo: 'Alternar tema claro e escuro' })}
<main id="conteudo" tabindex="-1" class="pagina page" style="--cor:${p.cor}">
  <nav class="trilha" aria-label="Você está em"><ol><li><a href="/">Gabarito</a></li><li><a href="/#catalogo">Provas</a></li><li aria-current="page">${esc(p.nome)}</li></ol></nav>
  <header class="pg-abre">
    <span class="selo-prova" aria-hidden="true">${esc(p.sigla)}</span>
    <h1 class="h2">${esc(p.pagina.h1).replace(/\(?[A-Z]+-[A-Z0-9]+\)?/g, '<span class="sigla">$&</span>')}</h1>
    <p class="lede">${esc(p.resumo)}</p>
    <dl class="fatos">${fato(f.questoes, 'questões')}${fato(f.minutos, 'minutos')}${fato(sims.length, 'simulados')}</dl>
    <p><a class="ha-button ha-button--primary" href="/#/simulado/${sims[0].id}">Começar o simulado 1${I.seta}</a></p>
    <p class="small">Grátis e sem cadastro.${p.idioma === 'en' ? ' Questões em inglês, como na prova.' : ''}</p>
  </header>

  <section aria-labelledby="t-sim"><h2 class="h2-sm" id="t-sim">Simulados</h2>
    <ol class="sim-grade">${sims.map((s) => `<li><a class="sim-n" href="/#/simulado/${s.id}" aria-label="${esc(s.titulo)}"><span class="num">${s.numero}</span></a></li>`).join('')}</ol></section>

  <section aria-labelledby="t-como"><h2 class="h2-sm" id="t-como">Como é a prova</h2>
    <ul class="regras">${p.regras.map((r) => `<li>${I.check}<span>${esc(r)}</span></li>`).join('')}</ul></section>

  <section aria-labelledby="t-cai"><h2 class="h2-sm" id="t-cai">O que cai</h2>
    <p class="small">Os assuntos das questões daqui. O número é quantas questões tratam de cada um.</p>
    ${p.disciplinas.map((d) => `<h3${ingles}>${esc(d.nome)}</h3>
    <ul class="chips"${ingles}>${topicos(d).map(([t, n]) => `<li><span>${esc(t)} <b>${n}</b></span></li>`).join('')}</ul>`).join('\n    ')}</section>

  <section aria-labelledby="t-amostra"><h2 class="h2-sm" id="t-amostra">Questões de exemplo</h2>
    ${amostras(p).map((q) => `<article class="card amostra">
      <p class="small">${q.sim.titulo} · <span${ingles}>${esc(q.materia.nome)}</span></p>
      <p class="enunciado"${ingles}>${esc(q.enunciado)}</p>
      <ol${ingles}>${q.alternativas.map((a, i) => `<li><b>${LETRAS[i]}</b><span>${esc(a)}</span></li>`).join('')}</ol>
      <details><summary>Ver resposta</summary><p><strong>Resposta certa: ${LETRAS[q.alternativas.indexOf(q.certa)]}.</strong> <span${ingles}>${esc(q.certa)}</span></p><p${ingles}>${esc(q.explicacao)}</p></details>
    </article>`).join('\n    ')}</section>

  <section aria-labelledby="t-fonte"><h2 class="h2-sm" id="t-fonte">Fonte oficial</h2>
    <p><a class="pg-link" href="${p.fonte.url}" target="_blank" rel="noopener">${esc(p.fonte.nome)} ↗</a></p></section>

  <nav aria-labelledby="t-outras"><h2 class="h2-sm" id="t-outras">Outras provas</h2>
    <ul class="outras">${PROVAS.filter((o) => o.id !== p.id).map((o) => `<li><a href="/${o.pagina.endereco}/"><span class="selo-prova mini" style="--cor:${o.cor}" aria-hidden="true">${esc(o.sigla)}</span>Simulado ${esc(o.nome)}</a></li>`).join('')}</ul></nav>
</main>
${rodape('/')}`;
}

export const paginaProva = (p) => ({ cabeca: cabeca(p), corpo: corpo(p) });
