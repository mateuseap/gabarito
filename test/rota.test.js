import { describe, expect, it } from 'vitest';
import { parseRota, precisaRedesenhar } from '../src/rota.js';

describe('parseRota', () => {
  it('reads screen routes', () => {
    expect(parseRota('#/simulado/ete-pe-2027-s3')).toEqual({ tipo: 'simulado', id: 'ete-pe-2027-s3' });
    expect(parseRota('#/resultado/lx2k9')).toEqual({ tipo: 'resultado', id: 'lx2k9' });
    expect(parseRota('#/revisao/lx2k9')).toEqual({ tipo: 'revisao', id: 'lx2k9' });
  });
  it('defaults the panel to its first tab and accepts the known tabs only', () => {
    expect(parseRota('#/painel')).toEqual({ tipo: 'painel', aba: 'progresso' });
    expect(parseRota('#/painel/revisar')).toEqual({ tipo: 'painel', aba: 'revisar' });
    expect(parseRota('#/painel/nada')).toEqual({ tipo: 'landing', ancora: null });
  });
  it('treats anchors as the landing page', () => {
    expect(parseRota('#catalogo')).toEqual({ tipo: 'landing', ancora: 'catalogo' });
    expect(parseRota('#prova-ete-pe-2027')).toEqual({ tipo: 'landing', ancora: 'prova-ete-pe-2027' });
    expect(parseRota('')).toEqual({ tipo: 'landing', ancora: null });
    expect(parseRota('#')).toEqual({ tipo: 'landing', ancora: null });
    expect(parseRota('#/')).toEqual({ tipo: 'landing', ancora: null });
  });
  it('does not match routes with extra path segments', () => {
    expect(parseRota('#/simulado/a/b').tipo).toBe('landing');
    expect(parseRota('#/resultado/').tipo).toBe('landing');
  });
});

describe('precisaRedesenhar', () => {
  it('keeps the landing page when it is already on screen', () => {
    expect(precisaRedesenhar(parseRota('#catalogo'), true)).toBe(false);
    expect(precisaRedesenhar(parseRota('#/'), true)).toBe(false);
  });
  it('redraws when coming from another screen or going to one', () => {
    expect(precisaRedesenhar(parseRota('#catalogo'), false)).toBe(true);
    expect(precisaRedesenhar(parseRota('#/painel'), true)).toBe(true);
    expect(precisaRedesenhar(parseRota('#/simulado/x-s1'), true)).toBe(true);
  });
});
