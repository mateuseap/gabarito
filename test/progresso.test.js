import { describe, expect, it } from 'vitest';
import { PROVAS, simulados } from '../src/data/catalogo.js';
import { acaoPrincipal, melhorTentativa, resumoSimulados } from '../src/progresso.js';

const tent = (simuladoId, acertos, fim = 1) => ({ simuladoId, fim, resultado: { acertos, nota: { valor: String(acertos), max: '/20' } } });
const sims = simulados(PROVAS[0]);

describe('melhorTentativa', () => {
  it('picks the attempt with the most correct answers', () => {
    const ts = [tent(sims[0].id, 9), tent(sims[0].id, 14), tent(sims[0].id, 11), tent(sims[1].id, 20)];
    expect(melhorTentativa(ts, sims[0].id).resultado.acertos).toBe(14);
  });
  it('returns null without attempts', () => expect(melhorTentativa([], sims[0].id)).toBeNull());
  it('ignores other simulados', () => expect(melhorTentativa([tent(sims[1].id, 5)], sims[0].id)).toBeNull());
});

describe('resumoSimulados', () => {
  it('keeps catalog order and marks done state with the best score', () => {
    const r = resumoSimulados(sims, [tent(sims[2].id, 7), tent(sims[2].id, 16)]);
    expect(r.itens.map((i) => i.numero)).toEqual(sims.map((s) => s.numero));
    expect(r.itens[2]).toMatchObject({ feito: true, nota: { valor: '16', max: '/20' } });
    expect(r.itens[0]).toMatchObject({ feito: false, nota: null });
    expect(r.feitos).toBe(1);
    expect(r.total).toBe(sims.length);
  });
  it('proximo is the first simulado never finished', () => {
    const r = resumoSimulados(sims, [tent(sims[0].id, 10), tent(sims[2].id, 10)]);
    expect(r.proximo.numero).toBe(2);
  });
  it('proximo is null when every simulado is done', () => {
    expect(resumoSimulados(sims, sims.map((s) => tent(s.id, 10))).proximo).toBeNull();
  });
  it('flags only the simulado in progress of this exam', () => {
    const r = resumoSimulados(sims, [], { simuladoId: sims[3].id });
    expect(r.continuar.numero).toBe(4);
    expect(resumoSimulados(sims, [], { simuladoId: 'aws-clf-c02-s1' }).continuar).toBeNull();
  });
});

describe('acaoPrincipal', () => {
  it('starts the first simulado on a clean history', () => {
    const a = acaoPrincipal(resumoSimulados(sims, []));
    expect(a.alvo.numero).toBe(1);
    expect(a.rotulo).toBe('Começar o simulado 1');
  });
  it('offers the next simulado after some progress', () => {
    const a = acaoPrincipal(resumoSimulados(sims, [tent(sims[0].id, 10)]));
    expect(a.rotulo).toBe('Fazer o simulado 2');
  });
  it('resuming wins over everything else', () => {
    const a = acaoPrincipal(resumoSimulados(sims, [tent(sims[0].id, 10)], { simuladoId: sims[4].id }));
    expect(a).toMatchObject({ rotulo: 'Continuar o simulado 5' });
  });
  it('offers a redo when everything is done', () => {
    const a = acaoPrincipal(resumoSimulados(sims, sims.map((s) => tent(s.id, 10))));
    expect(a.rotulo).toBe('Refazer o simulado 1');
  });
});
