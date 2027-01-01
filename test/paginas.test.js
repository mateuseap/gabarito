import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { escrever } from '../prerender.js';
import { PROVAS, simulados } from '../src/data/catalogo.js';
import { esc } from '../src/moldura.js';
import { topicos } from '../src/pagina.js';

describe('exam pages', () => {
  it('keeps the page script away from the question banks', () => {
    const ler = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf8');
    expect(ler('pagina-cliente.js')).not.toMatch(/moldura|catalogo|motor|data\//);
    expect(ler('tema.js')).not.toMatch(/^import/m);
  });

  it('writes a page for every exam, in the sitemap and in llms.txt', async () => {
    const { pagina, provas, sitemap, llms } = await escrever();
    expect(provas.map((x) => x.endereco)).toEqual(PROVAS.map((p) => p.pagina.endereco));
    for (const campo of ['endereco', 'titulo', 'descricao']) expect(new Set(PROVAS.map((p) => p.pagina[campo])).size).toBe(PROVAS.length);
    PROVAS.forEach((p, i) => {
      const { cabeca, corpo } = provas[i], url = `https://gabarito.lab.mateuseap.com/${p.pagina.endereco}/`;
      expect(p.pagina.titulo.length).toBeLessThan(60);
      expect(p.pagina.descricao.length).toBeLessThan(155);
      expect(cabeca).toContain(`<title>${esc(p.pagina.titulo)}</title>`);
      expect(cabeca).toContain(`<link rel="canonical" href="${url}">`);
      for (const s of simulados(p)) expect(corpo).toContain(`href="/#/simulado/${s.id}"`);
      for (const d of p.disciplinas) for (const [t, n] of topicos(d)) expect(corpo).toContain(`${esc(t)} <b>${n}</b>`);
      expect(corpo.match(/<details>/g)).toHaveLength(3);
      expect(sitemap).toContain(`<loc>${url}</loc>`);
      expect(llms).toContain(`[${p.nome}](${url})`);
      expect(pagina).toContain(`href="/${p.pagina.endereco}/"`);
    });
  }, 30000);
});
