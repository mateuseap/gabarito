// After `vite build`: writes the first page, as a first-time visitor sees it, into dist/index.html, one page per exam
// (from pagina.html), and llms.txt and sitemap.xml from the catalogue. main.js draws the first page itself, over the
// little of a browser it touches on the way.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const SITE = 'https://gabarito.lab.mateuseap.com';

export async function escrever() {
  const nada = () => {}, vazio = { getItem: () => null, setItem: nada };
  const app = { innerHTML: '', textContent: '', querySelectorAll: () => [] };
  const stubs = {
    document: {
      title: '', body: { append: nada },
      documentElement: { dataset: {}, classList: { contains: () => false, remove: nada }, getAttribute: () => 'light', setAttribute: nada },
      createElement: () => ({ setAttribute: nada }), addEventListener: nada,
      getElementById: (id) => (id === 'app' ? app : null), querySelector: () => null, querySelectorAll: () => [],
    },
    localStorage: vazio, sessionStorage: vazio, location: { hash: '' }, history: { state: { k: '0' }, replaceState: nada },
    window: { scrollY: 0, addEventListener: nada }, addEventListener: nada, removeEventListener: nada, requestAnimationFrame: () => 0, scrollTo: nada,
    // the preview clock of the landing must not keep the build alive
    setInterval: ((real) => (f, ms) => real(f, ms).unref())(globalThis.setInterval),
  };
  const antes = Object.keys(stubs).map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)]);
  const vite = await createServer({ configFile: false, root: import.meta.dirname, appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true } });
  try {
    const catalogo = await vite.ssrLoadModule('/src/data/catalogo.js');
    const { paginaProva } = await vite.ssrLoadModule('/src/pagina.js');
    for (const [k, value] of Object.entries(stubs)) Object.defineProperty(globalThis, k, { value, configurable: true, writable: true });
    await vite.ssrLoadModule('/src/main.js');
    return { pagina: app.innerHTML, llms: llms(catalogo), sitemap: sitemap(catalogo), provas: catalogo.PROVAS.map((p) => ({ endereco: p.pagina.endereco, ...paginaProva(p) })) };
  } finally {
    for (const [k, d] of antes) { if (d) Object.defineProperty(globalThis, k, d); else delete globalThis[k]; }
    await vite.close();
  }
}

function sitemap({ PROVAS }) {
  const url = (caminho, extra = '') => `  <url><loc>${SITE}${caminho}</loc>${extra}</url>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[url('/', '<changefreq>weekly</changefreq><priority>1.0</priority>'), ...PROVAS.map((p) => url(`/${p.pagina.endereco}/`))].join('\n')}
</urlset>
`;
}

function llms({ PROVAS, EM_BREVE, simulados, totalQuestoes }) {
  return `# Gabarito

> Simulados grátis no formato exato de cada prova, com cronômetro, correção na hora e explicação de cada questão.

- Endereço: [Gabarito](${SITE}/)
- Grátis e sem conta. O progresso fica salvo só no navegador de quem faz; não há servidor.
- ${totalQuestoes()} questões inéditas, escritas a partir do conteúdo oficial de cada prova. Sem vínculo com as bancas.

## Provas disponíveis

${PROVAS.map((p) => `- [${p.nome}](${SITE}/${p.pagina.endereco}/) (${p.curto}): ${p.resumo} ${simulados(p).length} simulados de ${p.formato.questoes} questões, ${p.formato.minutos} minutos cada.${p.idioma === 'en' ? ' Questões em inglês.' : ''} [Fonte oficial](${p.fonte.url})`).join('\n')}

## Em breve

${EM_BREVE.map((p) => `- ${p.nome}`).join('\n')}

## Código

- [GitHub](https://github.com/mateuseap/gabarito)
`;
}

export default function prerender() {
  let saida;
  return {
    name: 'gabarito-prerender',
    apply: 'build',
    configResolved: (c) => { saida = `${c.root}/${c.build.outDir}`; },
    async closeBundle() {
      const { pagina, llms: texto, sitemap: mapa, provas } = await escrever();
      const html = await readFile(`${saida}/index.html`, 'utf8'), vaga = '<div id="app"></div>';
      if (!html.includes(vaga) || !pagina) throw new Error('The landing page could not be written into index.html');
      await writeFile(`${saida}/index.html`, html.replace(vaga, () => `<div id="app">${pagina}</div>`));
      await writeFile(`${saida}/llms.txt`, texto);
      await writeFile(`${saida}/sitemap.xml`, mapa);
      // pagina.html is only the mould of the exam pages: vite put the hashed script and styles in it
      const molde = await readFile(`${saida}/pagina.html`, 'utf8');
      for (const { endereco, cabeca, corpo } of provas) {
        await mkdir(`${saida}/${endereco}`, { recursive: true });
        await writeFile(`${saida}/${endereco}/index.html`, molde.replace('<!--cabeca-->', () => cabeca).replace('<!--corpo-->', () => corpo));
      }
      await rm(`${saida}/pagina.html`);
    },
  };
}
