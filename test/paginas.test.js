import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { escrever } from '../prerender.js';
import { PROVAS, simulados } from '../src/data/catalogo.js';
import { esc } from '../src/moldura.js';
import { marca } from '../src/progresso.js';
import { topicos } from '../src/pagina.js';

describe('exam pages', () => {
  let escrito;
  beforeAll(async () => { escrito = await escrever(); }, 30000);

  it('keeps the page script away from the question banks', () => {
    const ler = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8');
    expect(ler('pagina-cliente.js')).not.toMatch(/moldura|catalogo|motor|data\//);
    expect(ler('tema.js')).not.toMatch(/^import/m);
  });

  it('puts on the score ruler what the exam itself would say', () => {
    const { provas } = escrito;
    const regua = (i) => JSON.parse(provas[i].corpo.match(/data-notas="(.*?)"/)[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'));
    const de = (id) => regua(PROVAS.findIndex((p) => p.id === id));
    expect(de('ete-pe-2027')).toHaveLength(21);
    expect(de('ete-pe-2027')[3].slice(0, 2)).toEqual(['3', 'eliminado']);
    expect(de('ete-pe-2027')[4].slice(0, 2)).toEqual(['4', 'ok']);
    expect(de('aws-clf-c02')[13].slice(0, 2)).toEqual(['685', 'eliminado']);
    expect(de('aws-clf-c02')[14].slice(0, 2)).toEqual(['730', 'ok']);
  });

  it('writes a page for every exam, in the sitemap and in llms.txt', () => {
    const { pagina, provas, sitemap, llms } = escrito;
    expect(provas.map((x) => x.endereco)).toEqual(PROVAS.map((p) => p.pagina.endereco));
    for (const campo of ['endereco', 'titulo', 'descricao']) expect(new Set(PROVAS.map((p) => p.pagina[campo])).size).toBe(PROVAS.length);
    PROVAS.forEach((p, i) => {
      const { cabeca, corpo } = provas[i], url = `https://gabarito.lab.mateuseap.com/${p.pagina.endereco}/`;
      expect(p.pagina.titulo.length).toBeLessThan(60);
      expect(p.pagina.descricao.length).toBeLessThan(155);
      expect(cabeca).toContain(`<title>${esc(p.pagina.titulo)}</title>`);
      expect(cabeca).toContain(`<link rel="canonical" href="${url}">`);
      for (const s of simulados(p)) {
        expect(corpo).toContain(`href="/#/simulado/${s.id}"`);
        // the answer sheet tells right from wrong by these marks: no wrong option may share the mark of the right one
        expect(corpo).toContain(`data-id="${s.id}" data-certas="${s.questoes.map((q) => marca(q.certa)).join(' ')}"`);
        for (const q of s.questoes) expect(q.erradas.map(marca), q.enunciado).not.toContain(marca(q.certa));
      }
      for (const d of p.disciplinas) for (const [t] of topicos(d)) expect(corpo).toContain(esc(t));
      // the questions open on the page carry the position of the right answer, and every option is on the page
      const abertas = [...corpo.matchAll(/data-certa="(\d)"[\s\S]*?<\/article>/g)];
      expect(abertas).toHaveLength(Math.max(3, p.disciplinas.length));
      for (const [texto, certa] of abertas) {
        const q = simulados(p)[0].questoes.find((x) => texto.includes(esc(x.enunciado))), opcoes = [...texto.matchAll(/<span class="l">.<\/span><span>(.*?)<\/span>/g)].map((m) => m[1]);
        expect(opcoes).toHaveLength(p.formato.alternativas);
        expect(opcoes[certa]).toBe(esc(q.certa));
      }
      expect(sitemap).toContain(`<loc>${url}</loc>`);
      expect(llms).toContain(`[${p.nome}](${url})`);
      expect(pagina).toContain(`href="/${p.pagina.endereco}/"`);
    });
  });
});
