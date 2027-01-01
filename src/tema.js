// Theme: Halora's initTheme owns data-theme, the stored choice (key gabarito-theme), the OS fallback and the toggles.
// The inline script in the page's head sets data-theme before first paint.
const TEMA_CHAVE = 'gabarito-theme';
const COR_TEMA = { dark: '#060608', light: '#f4f6f1' };
const guardado = () => { try { return localStorage.getItem(TEMA_CHAVE); } catch { return null; } };
export const TEMA = {
  storageKey: TEMA_CHAVE,
  labels: { toLight: 'Mudar para o tema claro', toDark: 'Mudar para o tema escuro' },
  // an explicit choice can differ from the OS, so both theme-color tags follow it
  onChange: (t) => { if (guardado()) document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', COR_TEMA[t])); },
};
