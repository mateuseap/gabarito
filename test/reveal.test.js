import { describe, expect, it } from 'vitest';
import { initialState, ROOT_CLASS } from '@originlabsbr/halora/reveal';

// The reveal behavior now comes from Halora; these tests pin the contract Gabarito relies on.
describe('Halora reveal: initial state from the element box', () => {
  const h = 900;
  it('reveals elements that stop in the last pixels of the viewport', () => {
    // the old -12% bottom margin left anything with its top in the last 108px invisible on screen
    expect(initialState({ top: 805, bottom: 1100 }, h)).toBe('now');
    expect(initialState({ top: 899, bottom: 1300 }, h)).toBe('now');
  });
  it('waits for elements below the fold', () => {
    expect(initialState({ top: 900, bottom: 1200 }, h)).toBe('wait');
  });
  it('shows elements already scrolled past without animating them', () => {
    expect(initialState({ top: -500, bottom: -10 }, h)).toBe('instant');
  });
  it('treats elements taller than the viewport that cover it as on screen', () => {
    expect(initialState({ top: -200, bottom: 3000 }, h)).toBe('now');
  });
  it('hides content only under the root class the stylesheet expects', () => {
    expect(ROOT_CLASS).toBe('ha-reveal-on');
  });
});
