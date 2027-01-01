<div align="center">

# ✅ Gabarito

**Simulados no formato exato da prova, com correção explicada.**  
Seleções escolares e certificações de TI · Grátis · Sem cadastro.

[![CI](https://github.com/mateuseap/gabarito/actions/workflows/ci.yml/badge.svg)](https://github.com/mateuseap/gabarito/actions/workflows/ci.yml)
[![Publish Images](https://github.com/mateuseap/gabarito/actions/workflows/publish-images.yml/badge.svg)](https://github.com/mateuseap/gabarito/actions/workflows/publish-images.yml)
[![license](https://badgen.net/github/license/mateuseap/gabarito?color=5ba3b0)](LICENSE)
[![site](https://badgen.net/badge/site/gabarito.lab.mateuseap.com/a8e05f)](https://gabarito.lab.mateuseap.com)

<img src="docs/assets/preview.png" width="760" alt="Gabarito: página inicial com o título Você treina. A prova fica fácil." />

</div>

---

## Por que o Gabarito?

Quem chega numa prova sem ter treinado no ritmo dela perde pontos por tempo, não por conteúdo. O Gabarito reproduz cada prova como ela é: o número de questões, de alternativas, o tempo, a divisão por matéria ou domínio e a regra de aprovação. No fim mostra a nota, o que revisar e a explicação de cada questão.

- **Formato real.** Cada prova tem o seu formato, com a fonte oficial citada.
- **Correção explicada.** Toda questão traz o porquê da resposta certa.
- **Sem cadastro.** O progresso fica salvo só no navegador. Não há conta nem servidor.
- **Feito para crescer.** Uma prova nova é uma entrada no catálogo e um arquivo de questões.

## Provas

| Prova | Formato do simulado | Simulados | Fonte |
|--|--|--|--|
| 🟩 **ETE Pernambuco 2027** | 20 questões, 5 alternativas, 60 min, 10 Português + 10 Matemática | 12 | [Edital ETE 2027.1](https://www.educacaoprofissional.org/selecao/downloads/3/EDITAL-ETE-INTEGRADO-2027_.pdf) |
| 🟧 **AWS Cloud Practitioner (CLF-C02)** | 20 questões, 4 alternativas, 28 min, domínios 24/30/34/12% | 10 | [Exam Guide CLF-C02](https://d1.awsstatic.com/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf) |
| 🟧 **AWS Solutions Architect (SAA-C03)** | 20 questões, 4 alternativas, 40 min, domínios 30/25/25/20% (6/5/5/4 questões) | 5 | [Exam Guide SAA-C03](https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html) |
| 🟦 **Microsoft Azure Fundamentals (AZ-900)** | 20 questões, 4 alternativas, 18 min, domínios 25/40/35% (5/8/7 questões) | 8 | [Study guide AZ-900](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900) |

Na fila: IFPE Integrado e ENEM.

O simulado do Azure segue o mesmo princípio: a prova real tem 45 minutos e, em geral, de 40 a 60 questões, então o simulado de 20 questões usa 18 minutos. A nota de 100 a 1000 também é uma estimativa.

A ETE é uma prova única para as 71 Escolas Técnicas Estaduais de Pernambuco, inclusive a ETE José Humberto de Moura Cavalcanti, em Limoeiro. Os simulados da AWS mantêm o ritmo das provas reais (65 questões em 90 minutos no Cloud Practitioner, 65 em 130 no Solutions Architect) e a proporção de domínios; a nota de 100 a 1000 é uma estimativa, porque a AWS usa um modelo de pontuação próprio.

Todas as questões são inéditas, escritas a partir do conteúdo oficial. O Gabarito não tem vínculo com a SEE-PE, a AWS, a Microsoft ou outras bancas.

<img src="docs/assets/catalogo.png" width="760" alt="Catálogo de provas com ETE Pernambuco 2027 e AWS Cloud Practitioner" />

## Funcionalidades

|  |  |
|--|--|
| ⏱ **Cronômetro de prova** | O tempo não pausa, avisa nos últimos 5 minutos e entrega sozinho no fim |
| 🔀 **Alternativas embaralhadas** | A ordem muda a cada tentativa, então refazer não é decorar a letra |
| 🌗 **Tema claro e escuro** | Segue o sistema na primeira visita e guarda a escolha do botão no topo |
| ⌨️ **Atalhos de teclado** | Setas para navegar entre questões, A a E para marcar |
| 🧭 **Mapa de questões** | Pular entre questões e ver o que já foi respondido |
| 📊 **Resultado por matéria** | Nota no formato da prova, acertos por matéria ou domínio, aviso de eliminação ou de aprovação |
| 🎯 **O que revisar** | Os assuntos do edital ou do guia oficial em que houve erro |
| 📈 **Meu painel** | Página própria em `#/painel`, aberta pelo topo do site, pelo resultado de cada simulado e pela prévia na página inicial. Abas Progresso (gráfico e dias de estudo), Histórico (cada simulado com link para o resultado), Conteúdo (assuntos de cada prova) e Revisar (assuntos com erro em todas as tentativas, cada um levando à correção). Cada aba tem endereço próprio. Dá para baixar ou apagar o histórico. Tudo no navegador |

<img src="docs/assets/simulado.png" width="760" alt="Tela de um simulado da AWS com cronômetro, mapa de questões e alternativas" />

## Design

O visual segue a referência de [heysusi.app](https://heysusi.app): fundo quase preto, superfícies de vidro com brilho interno, destaque verde-limão e a fonte Plus Jakarta Sans. Medidas e movimentos foram tirados da página real:

- página de 1120 px, seções a cada 160 px, títulos de 64 e 40 px com peso 500;
- cabeçalho transparente que vira uma pílula de vidro flutuante ao rolar;
- faixa de logos em loop de 48 s com esmaecimento de 96 px nas bordas;
- cards de recursos em carrossel contínuo: desliza sozinho em loop, pausa ao passar o mouse, com setas nas bordas, arraste com o mouse e brilho que segue o cursor;
- seções que aparecem subindo 24 px ao entrar na tela, com a curva `cubic-bezier(.32, .72, 0, 1)`.

## Adicionar provas e simulados

O catálogo é o ponto de extensão. Nada na interface é específico de uma prova. Cada prova também tem uma página pública própria, para buscadores e para quem chega por eles, que já abre com questões do simulado 1 para responder ali mesmo, mostra a folha de respostas de cada simulado feito no aparelho, o peso de cada matéria e a nota para cada número de acertos: [ETE Pernambuco](https://gabarito.lab.mateuseap.com/ete-pernambuco/), [AWS Cloud Practitioner](https://gabarito.lab.mateuseap.com/aws-cloud-practitioner/), [AWS Solutions Architect](https://gabarito.lab.mateuseap.com/aws-solutions-architect/) e [AZ-900](https://gabarito.lab.mateuseap.com/azure-az-900/).

- **Mais um simulado de uma prova existente:** acrescente um bloco de questões em cada arquivo de disciplina (por exemplo `src/data/portugues.js` e `src/data/matematica.js`). O simulado aparece sozinho.
- **Outra prova:** crie o arquivo de questões e acrescente uma entrada em `PROVAS`, em `src/data/catalogo.js`, com formato, regras, fonte, disciplinas e as funções `avaliar` e `nota`. O campo `pagina` (`endereco`, `h1`, `titulo` com menos de 60 caracteres, `descricao` com menos de 155) cria a página da prova: o endereço não leva ano, e nada precisa mudar no nginx. Provas em `EM_BREVE` não têm página.

Cada questão tem `topico`, `enunciado`, `certa`, `erradas`, `explicacao` e, opcionalmente, `texto` (o texto-base). Os testes em `test/conteudo.test.js` garantem, para todas as provas, que cada simulado tem o tamanho do formato, que nenhuma questão tem alternativa repetida e que nenhum enunciado se repete. Também conferem as regras do edital da ETE e os pesos de domínio da AWS e do Azure.

## Desenvolvimento

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm test
pnpm build
```

Site estático feito com Vite, sem framework. O `pnpm build` também escreve a página inicial (como numa primeira visita) dentro do `dist/index.html` escreve a página de cada prova em `dist/<endereco>/index.html` (molde em `pagina.html`, conteúdo em `src/pagina.js`) e gera o `llms.txt` e o `sitemap.xml` a partir do catálogo (`prerender.js`), para quem não roda JavaScript, como buscadores. As páginas das provas só existem depois do build: para vê-las, use `pnpm build && pnpm preview`. Endereços desconhecidos respondem 404. A imagem Docker roda os testes, compila e serve com nginx. Cada push na `main` publica `ghcr.io/mateuseap/gabarito`, e o [homelab](https://github.com/mateuseap/homelab) roda o site em [gabarito.lab.mateuseap.com](https://gabarito.lab.mateuseap.com).

## Licença

MIT. Veja [LICENSE](LICENSE).
