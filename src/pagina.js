// The public page of one exam, written at build from the catalogue and the question files: nothing here states a fact
// about an exam that is not in them.
import { PROVAS, simulados } from './data/catalogo.js';
import { CONTORNO, I, MASCOTE, cabecalho, esc, rodape } from './moldura.js';
import { montarTentativa } from './motor.js';
import { marca } from './progresso.js';

const SITE = 'https://gabarito.lab.mateuseap.com';
const LETRAS = 'ABCDE';

// three or more questions of simulado 1, one per subject in turn; the ones that need a reading passage are left out
function amostras(prova) {
  const sim = simulados(prova)[0];
  const questoes = montarTentativa(sim, 1).questoes.filter((q) => !q.texto);
  // the short ones first: the window opens beside the title and should fit on the screen with it
  const tamanho = (q) => q.enunciado.length + q.alternativas.join('').length;
  const filas = prova.disciplinas.map((d) => questoes.filter((q) => q.disciplina === d.id).sort((a, b) => tamanho(a) - tamanho(b)));
  return filas.flatMap((f) => f.map((q, i) => ({ q, i }))).sort((a, b) => a.i - b.i).slice(0, Math.max(3, filas.length))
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

const EXTENSO = ['', 'Um', 'Dois', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito', 'Nove', 'Dez', 'Onze', 'Doze'];
const ASSUNTOS = 10; // bars per subject; the smaller topics follow in one sentence

// what the exam's own rule says for every possible count of right answers, split evenly between the subjects
function notas(p) {
  const total = p.formato.questoes, n = p.disciplinas.length;
  return Array.from({ length: total + 1 }, (_, acertos) => {
    const r = { acertos, total, porDisciplina: p.disciplinas.map((d, i) => ({ id: d.id, acertos: Math.floor((acertos + n - 1 - i) / n) })) };
    const { valor, max } = p.nota(r), { status, texto } = p.avaliar(r);
    return { valor, max, status, texto };
  });
}

// the exam itself, open on the page: real questions of simulado 1, answered right there by pagina-cliente.js
function janela(p, ingles) {
  const qs = amostras(p), total = `${p.formato.minutos}:00`;
  return `<div class="aberta" id="aberta" role="group" aria-label="Experimente ${qs.length} questões">
    ${MASCOTE}
    <div class="aberta-top"><span class="selo-prova mini" aria-hidden="true">${esc(p.sigla)}</span><p class="tit">${esc(p.curto)} · Simulado 1<span id="passo">Questão 1 de ${qs.length}</span></p>
      <span class="timer" id="relogio" data-min="${p.formato.minutos}" aria-hidden="true">${I.relogio}<span>${total}</span></span></div>
    <div class="progresso" aria-hidden="true"><i style="width:${100 / qs.length}%"></i></div>
    <div class="qs">${qs.map((q, n) => `
      <article class="questao q${n ? '' : ' on'}" data-certa="${q.alternativas.indexOf(q.certa)}"><p class="disc"${ingles}>${esc(q.materia.nome)} <span>· ${esc(q.topico)}</span></p>
        <p class="enunciado"${ingles}>${esc(q.enunciado)}</p>
        <ul class="alts"${ingles}>${q.alternativas.map((a, i) => `<li><button type="button" class="alt"><span class="l">${LETRAS[i]}</span><span>${esc(a)}</span></button></li>`).join('')}</ul>
        <div class="porque"><p class="antes">Escolha uma alternativa. A explicação aparece aqui.</p><div class="explica"${ingles}>${I.luz}<p><b>${LETRAS[q.alternativas.indexOf(q.certa)]}.</b> ${esc(q.explicacao)}</p></div></div>
      </article>`).join('')}</div>
    <div class="aberta-pe"><p id="placar" role="status"></p><button type="button" class="ha-button ha-button--secondary ha-button--sm" id="proxima" disabled>Próxima questão${I.seta}</button>
      <a class="ha-button ha-button--primary ha-button--sm" id="inteira" href="/#/simulado/${qs[0].sim.id}" hidden>Fazer as ${p.formato.questoes}${I.seta}</a></div>
  </div>`;
}

function conteudo(p, ingles) {
  const total = p.formato.questoes, porSim = p.disciplinas.map((d) => d.blocos[0].length);
  const abas = p.disciplinas.map((d, i) => {
    const antes = porSim.slice(0, i).reduce((a, b) => a + b, 0), n = porSim[i];
    return `<button type="button" role="tab" id="aba-${d.id}" aria-controls="cai-${d.id}" aria-selected="${!i}" tabindex="${i ? -1 : 0}"><span class="mat"${ingles}>${esc(d.nome)}</span><span class="qtd">${n} das ${total}</span>
        <span class="tira" aria-hidden="true">${Array.from({ length: total }, (_, k) => `<i${k >= antes && k < antes + n ? ' class="c"' : ''}></i>`).join('')}</span></button>`;
  }).join('');
  const paineis = p.disciplinas.map((d, i) => {
    const t = topicos(d), max = t[0][1], resto = t.slice(ASSUNTOS).map(([x]) => x);
    return `<div class="assuntos" role="tabpanel" id="cai-${d.id}" aria-labelledby="aba-${d.id}"${i ? ' hidden' : ''}><ol${ingles}>${t.slice(0, ASSUNTOS).map(([x, n], k) => `<li style="--w:${Math.round((n / max) * 100)}%;--k:${k}"><span>${esc(x)}</span><b>${n}</b><i></i></li>`).join('')}</ol>
      ${resto.length ? `<p class="small">E também: <span${ingles}>${resto.map(esc).join(', ')}</span>.</p>` : ''}</div>`;
  }).join('');
  return { paineis, abas: `<div class="materias ha-reveal" role="tablist" aria-orientation="vertical" aria-label="Matérias da prova">${abas}</div>` };
}

function corpo(p) {
  const sims = simulados(p), f = p.formato, n = sims.length;
  const ingles = p.idioma === 'en' ? ' lang="en"' : '';
  const { abas, paineis } = conteudo(p, ingles);
  const tabela = notas(p), corte = tabela.findIndex((x) => x.status !== 'eliminado'), no = tabela[corte];
  const comecar = (extra = '') => `<a class="ha-button ha-button--primary" data-acao href="/#/simulado/${sims[0].id}"><span>Começar o simulado 1</span>${I.seta}</a>${extra}`;
  const cabeca = (id, rotulo, forte, fraco, texto) => `<div class="sec-head ha-reveal"><span class="eyebrow">${rotulo}</span><h2 class="h2" id="${id}">${forte}<br><span class="dim">${fraco}</span></h2>${texto ? `<p class="lede">${texto}</p>` : ''}</div>`;
  return `<div class="page-light"></div>
${cabecalho({ base: '/', rotulo: 'Alternar tema claro e escuro' })}
<main id="conteudo" tabindex="-1" class="pagina" style="--cor:${p.cor}">
  <section class="abre page">
    <div class="abre-txt">
      <nav class="trilha" aria-label="Você está em"><ol><li><a href="/">Gabarito</a></li><li><a href="/#catalogo">Provas</a></li><li aria-current="page">${esc(p.curto)}</li></ol></nav>
      <h1 class="display">${esc(p.pagina.h1).replace(/\(?[A-Z]+-[A-Z0-9]+\)?/g, '<span class="sigla">$&</span>')}.<br><span class="dim">${f.questoes} questões em ${f.minutos} minutos.</span></h1>
      <p class="lede">${esc(p.resumo)}</p>
      <div class="acoes">${comecar(`<a class="ha-button ha-button--secondary" href="#simulados">Ver os ${n} simulados</a>`)}</div>
      <p class="small">Grátis, sem cadastro.${p.idioma === 'en' ? ' Questões em inglês, como na prova.' : ''}</p>
    </div>
    ${janela(p, ingles)}
    <div class="halo" aria-hidden="true"></div>
  </section>

  <section class="sec" id="simulados" aria-labelledby="t-sim"><div class="page">
    ${cabeca('t-sim', 'Simulados', `${EXTENSO[n] || n} provas completas.`, 'Nenhuma questão repetida.', 'O quadro de cada uma é a sua folha de respostas: verde onde você acertou, vermelho onde errou. Fica salvo só neste aparelho.')}
    <ol class="folhas ha-reveal" data-d="1" style="--col:${n % 5 ? (n % 6 ? 4 : 6) : 5}">${sims.map((s, i) => `<li><a class="folha${i ? '' : ' proximo'}" data-id="${s.id}" data-certas="${s.questoes.map((q) => marca(q.certa)).join(' ')}" href="/#/simulado/${s.id}" aria-label="${esc(s.titulo)}"><span class="num" aria-hidden="true">${s.numero}</span><span class="est">${f.minutos} min</span><span class="bolinhas" aria-hidden="true">${'<i></i>'.repeat(f.questoes)}</span></a></li>`).join('')}</ol>
  </div></section>

  <section class="sec" id="conteudo-da-prova" aria-labelledby="t-cai"><div class="page cai"><div class="cai-lado">
    ${cabeca('t-cai', 'Conteúdo', 'O que cai.', 'E quanto pesa.', `Cada bolinha é uma das ${f.questoes} questões. Escolha uma matéria para ver os assuntos e quantas questões daqui tratam de cada um.`)}
    ${abas}</div>
    <div class="cai-janela ha-reveal" data-d="1">${paineis}</div>
  </div></section>

  <section class="sec" id="nota" aria-labelledby="t-nota"><div class="page regua-grade">
    ${cabeca('t-nota', 'Nota e regras', 'Com quantas certas', p.categoria === 'selecao' ? 'você segue na disputa?' : 'você passa?', 'Arraste pelas bolinhas e veja a nota.')}
      <div class="regua ha-reveal" id="regua" data-corte="${corte}" data-notas="${esc(JSON.stringify(tabela.map((x) => [x.valor, x.status, x.texto])))}">
        <p class="regua-v"><span id="reguaV">${no.valor}</span><small>${esc(no.max)}</small></p>
        <p class="selo ${no.status}" id="reguaS">${esc(no.texto)}</p>
        <div class="trilho-n"><span class="tira" aria-hidden="true">${Array.from({ length: f.questoes }, (_, k) => `<i${k < corte ? ' class="c"' : ''}></i>`).join('')}</span><input type="range" id="reguaN" min="0" max="${f.questoes}" value="${corte}" aria-label="Questões certas" aria-valuetext="${corte} certas: ${esc(no.texto)}"></div>
        <p class="regua-k"><span><b id="reguaK">${corte}</b> de ${f.questoes} certas</span><span class="min">mínimo: ${corte}</span></p>
      </div>
      <div class="regras-lado ha-reveal"><ul class="regras">${p.regras.map((r) => `<li>${I.check}<span>${esc(r)}</span></li>`).join('')}</ul>
        <p class="small fonte">Fonte: <a href="${p.fonte.url}" target="_blank" rel="noopener">${esc(p.fonte.nome)} ↗</a></p></div>
  </div></section>

  <nav class="sec" aria-labelledby="t-outras"><div class="page"><h2 class="h2-sm ha-reveal" id="t-outras">Outras provas</h2>
    <ul class="outras ha-reveal" data-d="1">${PROVAS.filter((o) => o.id !== p.id).map((o) => `<li><a href="/${o.pagina.endereco}/" style="--cor:${o.cor}"><span class="selo-prova" aria-hidden="true">${esc(o.sigla)}</span><span class="o-nome">${esc(o.nome)}<span class="small">${simulados(o).length} simulados de ${o.formato.minutos} minutos</span></span>${I.seta}</a></li>`).join('')}</ul></div></nav>

  <section class="fim-cta" aria-labelledby="t-fim"><div class="page ha-reveal"><h2 class="h2" id="t-fim">Pronto para começar?<br><span class="dim">São ${f.minutos} minutos.</span></h2>
    ${comecar()}<p class="small">Grátis, sem cadastro.</p></div>${CONTORNO}</section>
</main>
${rodape('/')}`;
}

export const paginaProva = (p) => ({ cabeca: cabeca(p), corpo: corpo(p) });
