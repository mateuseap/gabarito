import { describe, expect, it } from 'vitest';
import { estadoInicial } from '../src/reveal.js';

describe('reveal: initial state from the element box', () => {
  const h = 900;
  it('reveals elements that stop in the last pixels of the viewport', () => {
    // the old -12% bottom margin left anything with its top in the last 108px invisible on screen
    expect(estadoInicial({ top: 805, bottom: 1100 }, h)).toBe('agora');
    expect(estadoInicial({ top: 899, bottom: 1300 }, h)).toBe('agora');
  });
  it('waits for elements below the fold', () => {
    expect(estadoInicial({ top: 900, bottom: 1200 }, h)).toBe('esperar');
  });
  it('shows elements already scrolled past without animating them', () => {
    expect(estadoInicial({ top: -500, bottom: -10 }, h)).toBe('instantaneo');
  });
  it('treats elements taller than the viewport that cover it as on screen', () => {
    expect(estadoInicial({ top: -200, bottom: 3000 }, h)).toBe('agora');
  });
});
