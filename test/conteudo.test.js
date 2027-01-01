import { describe, expect, it } from 'vitest';
import { PROVAS, buscarProva, simulados } from '../src/data/catalogo.js';
import { corrigir, montarTentativa } from '../src/motor.js';

describe.each(PROVAS.map((p) => [p.id, p]))('banco de questões: %s', (_id, prova) => {
  const todos = simulados(prova);

  it('cada simulado tem o número de questões do formato', () => {
    expect(todos.length).toBeGreaterThanOrEqual(2);
    for (const s of todos) expect(s.questoes).toHaveLength(prova.formato.questoes);
  });

  it('toda questão tem as alternativas do formato, distintas, com tópico e explicação', () => {
    for (const s of todos) for (const q of s.questoes) {
      const alts = [q.certa, ...q.erradas];
      expect(alts, q.enunciado).toHaveLength(prova.formato.alternativas);
      expect(new Set(alts).size, q.enunciado).toBe(alts.length);
      expect(q.topico && q.explicacao, q.enunciado).toBeTruthy();
    }
  });

  it('enunciados não se repetem dentro da prova', () => {
    const vistos = todos.flatMap((s) => s.questoes.map((q) => q.enunciado));
    expect(new Set(vistos).size).toBe(vistos.length);
  });
});

describe('ETE: edital', () => {
  const ete = buscarProva('ete-pe-2027');
  const s = simulados(ete)[0];
  const t = montarTentativa(s, 42);

  it('10 questões de cada disciplina', () => {
    for (const d of ete.disciplinas) expect(s.questoes.filter((q) => q.disciplina === d.id)).toHaveLength(10);
  });

  it('mantém a resposta certa entre as alternativas embaralhadas', () => {
    for (const q of t.questoes) expect(q.alternativas).toContain(q.certa);
  });

  it('gabarito perfeito tira 20 e não é eliminado', () => {
    t.questoes.forEach((q, i) => { t.respostas[i] = q.certa; });
    const r = corrigir(ete, t);
    expect(r.nota.valor).toBe('20');
    expect(r.avaliacao.status).toBe('otimo');
    expect(r.revisar).toHaveLength(0);
  });

  it('zerar uma disciplina elimina, mesmo com nota total alta', () => {
    t.questoes.forEach((q, i) => { t.respostas[i] = q.disciplina === 'mat' ? q.certa : q.erradas[0]; });
    expect(corrigir(ete, t).avaliacao.status).toBe('eliminado');
  });
});

describe('AWS CLF-C02: pesos dos domínios', () => {
  const aws = buscarProva('aws-clf-c02');

  it('cada simulado segue 24/30/34/12%, ou 5/6/7/2 em 20 questões', () => {
    for (const s of simulados(aws)) {
      expect(['d1', 'd2', 'd3', 'd4'].map((d) => s.questoes.filter((q) => q.disciplina === d).length)).toEqual([5, 6, 7, 2]);
    }
  });

  it('estimativa: 14 de 20 acertos fica em 730, acima dos 700', () => {
    const t = montarTentativa(simulados(aws)[0], 7);
    t.questoes.forEach((q, i) => { t.respostas[i] = i < 14 ? q.certa : q.erradas[0]; });
    const r = corrigir(aws, t);
    expect(r.nota.valor).toBe('730');
    expect(r.avaliacao.status).toBe('ok');
  });
});

describe('AWS SAA-C03: pesos dos domínios', () => {
  const saa = buscarProva('aws-saa-c03');

  it('cada simulado tem 6/5/5/4 em 20 questões, perto de 30/26/24/20%', () => {
    for (const s of simulados(saa)) expect(['d1', 'd2', 'd3', 'd4'].map((d) => s.questoes.filter((q) => q.disciplina === d).length)).toEqual([6, 5, 5, 4]);
  });

  it('estimativa: a linha de aprovação é 720, então 13 de 20 não passa e 14 passa', () => {
    const nota = (n) => { const t = montarTentativa(simulados(saa)[0], 5); t.questoes.forEach((q, i) => { t.respostas[i] = i < n ? q.certa : q.erradas[0]; }); return corrigir(saa, t).avaliacao.status; };
    expect([nota(13), nota(14)]).toEqual(['eliminado', 'ok']);
  });
});

describe('contagem de simulados', () => {
  it.each([['ete-pe-2027', 12], ['aws-clf-c02', 10], ['aws-saa-c03', 5], ['azure-az900', 8]])('%s tem %i simulados', (id, n) => {
    expect(simulados(buscarProva(id))).toHaveLength(n);
  });

  it('ETE: todo simulado tem 10 de Português e 10 de Matemática', () => {
    const ete = buscarProva('ete-pe-2027');
    for (const s of simulados(ete)) for (const d of ete.disciplinas) expect(s.questoes.filter((q) => q.disciplina === d.id)).toHaveLength(10);
  });
});

describe('Azure AZ-900: pesos dos domínios', () => {
  const az = buscarProva('azure-az900');
  const contagem = (s) => ['d1', 'd2', 'd3'].map((d) => s.questoes.filter((q) => q.disciplina === d).length);

  it('cada simulado tem 5/8/7 em 20 questões', () => {
    for (const s of simulados(az)) expect(contagem(s)).toEqual([5, 8, 7]);
  });

  it('5/8/7 fica dentro das faixas oficiais: 25-30%, 35-40% e 30-35%', () => {
    const [a, b, c] = contagem(simulados(az)[0]).map((n) => (n / 20) * 100);
    expect(a).toBeGreaterThanOrEqual(25); expect(a).toBeLessThanOrEqual(30);
    expect(b).toBeGreaterThanOrEqual(35); expect(b).toBeLessThanOrEqual(40);
    expect(c).toBeGreaterThanOrEqual(30); expect(c).toBeLessThanOrEqual(35);
  });

  it('estimativa: 14 de 20 acertos fica em 730, acima dos 700', () => {
    const t = montarTentativa(simulados(az)[0], 11);
    t.questoes.forEach((q, i) => { t.respostas[i] = i < 14 ? q.certa : q.erradas[0]; });
    const r = corrigir(az, t);
    expect(r.nota.valor).toBe('730');
    expect(r.avaliacao.status).toBe('ok');
  });

  it('cita a fonte oficial na Microsoft Learn', () => {
    expect(az.fonte.url).toMatch(/^https:\/\/learn\.microsoft\.com\//);
  });
});
