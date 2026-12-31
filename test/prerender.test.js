import { describe, expect, it } from 'vitest';
import { escrever } from '../prerender.js';
import { PROVAS } from '../src/data/catalogo.js';

describe('prerender', () => {
  it('writes the landing page and llms.txt with every exam of the catalogue', async () => {
    const { pagina, llms } = await escrever();
    expect(pagina).toContain('A prova fica fácil.');
    for (const p of PROVAS) { expect(pagina).toContain(p.nome); expect(llms).toContain(p.nome); expect(llms).toContain(`(${p.fonte.url})`); }
    expect(pagina).not.toContain('Continuar simulado');
    expect(globalThis.document).toBeUndefined();
  }, 30000);
});
