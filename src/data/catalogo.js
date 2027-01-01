// The catalog is the product's extension point: a new exam is one entry here
// plus its question files. Nothing in the interface is specific to one exam.
import { ARQUITETURA, CONCEITOS as AZ_CONCEITOS, GOVERNANCA } from './azure-az900.js';
import { COBRANCA, CONCEITOS, SEGURANCA, TECNOLOGIA } from './aws-clf.js';
import { CUSTO, DESEMPENHO, RESILIENTES, SEGURAS } from './aws-saa.js';
import { MATEMATICA } from './matematica.js';
import { PORTUGUES } from './portugues.js';

export const CATEGORIAS = [
  { id: 'selecao', nome: 'Seleções escolares' },
  { id: 'cert', nome: 'Certificações de TI' },
];

export const PROVAS = [
  {
    id: 'ete-pe-2027',
    // the exam's own public page: its address has no year, so it stays when the exam is updated
    pagina: { endereco: 'ete-pernambuco', h1: 'Simulado ETE Pernambuco 2027', titulo: 'Simulado ETE Pernambuco grátis, com gabarito | Gabarito', descricao: 'Simulado da ETE Pernambuco com 20 questões de Português e Matemática em 60 minutos, correção na hora e explicação de cada uma. Grátis, sem cadastro.' },
    nome: 'ETE Pernambuco 2027',
    curto: 'ETE-PE',
    categoria: 'selecao',
    idioma: 'pt-BR',
    cor: '#a8e05f',
    sigla: 'ETE',
    resumo: 'Seleção das Escolas Técnicas Estaduais de Pernambuco, Ensino Médio Integrado.',
    descricao: 'Seleção das 71 Escolas Técnicas Estaduais de Pernambuco para o Ensino Médio Integrado, incluindo a ETE José Humberto de Moura Cavalcanti, em Limoeiro (Desenvolvimento de Sistemas e Nutrição e Dietética).',
    formato: { questoes: 20, alternativas: 5, minutos: 60 },
    simuladoIgualReal: true,
    regras: [
      '20 questões de múltipla escolha, 5 alternativas, só uma certa.',
      '10 de Língua Portuguesa e 10 de Matemática, 1 ponto cada, nota de 0 a 20.',
      '60 minutos contados da abertura da prova no computador. No fim do tempo, a prova fecha sozinha.',
      'Eliminado quem fizer menos de 4 pontos ou zerar Português ou Matemática.',
      'Desempate: maior nota em Português e, depois, o candidato mais novo.',
    ],
    fonte: { nome: 'Edital ETE Médio Integrado 2027.1 (SEE-PE), itens 4 e 12', url: 'https://www.educacaoprofissional.org/selecao/downloads/3/EDITAL-ETE-INTEGRADO-2027_.pdf' },
    disciplinas: [
      { id: 'pt', nome: 'Língua Portuguesa', curto: 'Português', blocos: PORTUGUES },
      { id: 'mat', nome: 'Matemática', curto: 'Matemática', blocos: MATEMATICA },
    ],
    avaliar: (r) => {
      if (r.acertos < 4 || r.porDisciplina.some((d) => d.acertos === 0)) return { status: 'eliminado', texto: 'Na prova real, essa nota eliminaria' };
      if (r.acertos >= 15) return { status: 'otimo', texto: 'Ótimo resultado' };
      return { status: 'ok', texto: 'Passou da linha de eliminação do edital' };
    },
    nota: (r) => ({ valor: String(r.acertos), max: '/20' }),
    dicaResultado: 'No empate, ganha a maior nota de Português.',
  },
  {
    id: 'aws-clf-c02',
    pagina: { endereco: 'aws-cloud-practitioner', h1: 'Simulado AWS Cloud Practitioner (CLF-C02)', titulo: 'Simulado AWS Cloud Practitioner (CLF-C02) | Gabarito', descricao: 'Simulado AWS Cloud Practitioner grátis, com questões em inglês como na prova, cronômetro, correção na hora e explicação de cada questão.' },
    nome: 'AWS Cloud Practitioner',
    curto: 'CLF-C02',
    categoria: 'cert',
    idioma: 'en',
    cor: '#ff9900',
    sigla: 'AWS',
    resumo: 'Certificação de entrada da AWS: conceitos de nuvem, segurança, serviços e cobrança.',
    descricao: 'AWS Certified Cloud Practitioner (CLF-C02), a certificação de entrada da AWS. As questões são em inglês, como na prova, e seguem os pesos oficiais dos quatro domínios.',
    formato: { questoes: 20, alternativas: 4, minutos: 28 },
    simuladoIgualReal: false,
    regras: [
      'Prova real: 65 questões (50 valem nota, 15 não), 90 minutos, múltipla escolha e múltipla resposta.',
      'Nota de 100 a 1000. Para passar, 700.',
      'Pesos dos domínios: Cloud Concepts 24%, Security and Compliance 30%, Cloud Technology and Services 34%, Billing, Pricing, and Support 12%.',
      'Cada simulado aqui tem 20 questões, na mesma proporção de domínios, com 28 minutos (o ritmo da prova real).',
      'A nota do simulado é uma estimativa na escala de 100 a 1000. A AWS usa um modelo de pontuação próprio.',
    ],
    fonte: { nome: 'AWS Certified Cloud Practitioner (CLF-C02) Exam Guide', url: 'https://d1.awsstatic.com/training-and-certification/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf' },
    disciplinas: [
      { id: 'd1', nome: 'Cloud Concepts', curto: 'Concepts', blocos: CONCEITOS },
      { id: 'd2', nome: 'Security and Compliance', curto: 'Security', blocos: SEGURANCA },
      { id: 'd3', nome: 'Cloud Technology and Services', curto: 'Technology', blocos: TECNOLOGIA },
      { id: 'd4', nome: 'Billing, Pricing, and Support', curto: 'Billing', blocos: COBRANCA },
    ],
    // ponytail: linear 100-1000 estimate; AWS scaling is unpublished, so this is a practice signal only
    escala: (r) => Math.round(100 + (900 * r.acertos) / r.total),
    avaliar(r) {
      const s = this.escala(r);
      return s >= 700 ? { status: s >= 850 ? 'otimo' : 'ok', texto: `Estimativa ${s}: acima dos 700 para passar` } : { status: 'eliminado', texto: `Estimativa ${s}: abaixo dos 700 para passar` };
    },
    nota(r) { return { valor: String(this.escala(r)), max: '/1000' }; },
    dicaResultado: 'Na prova real não há penalidade por erro: nunca deixe questão em branco.',
  },
  {
    id: 'aws-saa-c03',
    pagina: { endereco: 'aws-solutions-architect', h1: 'Simulado AWS Solutions Architect (SAA-C03)', titulo: 'Simulado AWS Solutions Architect SAA-C03 | Gabarito', descricao: 'Simulado AWS Solutions Architect Associate (SAA-C03) grátis: questões de cenário em inglês, cronômetro, correção na hora e explicação de cada uma.' },
    nome: 'AWS Solutions Architect',
    curto: 'SAA-C03',
    categoria: 'cert',
    idioma: 'en',
    cor: '#ff8a70',
    sigla: 'SAA',
    resumo: 'Certificação Associate da AWS: escolher a arquitetura certa para cada cenário, com segurança, resiliência, desempenho e custo.',
    descricao: 'AWS Certified Solutions Architect - Associate (SAA-C03), a certificação de arquitetura de nível Associate da AWS. Questões de cenário, em inglês, como na prova, com os pesos oficiais dos quatro domínios.',
    formato: { questoes: 20, alternativas: 4, minutos: 40 },
    simuladoIgualReal: false,
    regras: [
      'Prova real: 65 questões (50 valem nota, 15 não), 130 minutos, múltipla escolha e múltipla resposta.',
      'Nota de 100 a 1000. Para passar, 720.',
      'Pesos dos domínios: Design Secure Architectures 30%, Design Resilient Architectures 26%, Design High-Performing Architectures 24%, Design Cost-Optimized Architectures 20%.',
      'Cada simulado aqui tem 20 questões, 6, 5, 5 e 4 por domínio, com 40 minutos (o ritmo da prova real).',
      'A nota do simulado é uma estimativa na escala de 100 a 1000. A AWS usa um modelo de pontuação próprio.',
    ],
    fonte: { nome: 'AWS Certified Solutions Architect - Associate (SAA-C03) Exam Guide', url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html' },
    disciplinas: [
      { id: 'd1', nome: 'Design Secure Architectures', curto: 'Secure', blocos: SEGURAS },
      { id: 'd2', nome: 'Design Resilient Architectures', curto: 'Resilient', blocos: RESILIENTES },
      { id: 'd3', nome: 'Design High-Performing Architectures', curto: 'High-Performing', blocos: DESEMPENHO },
      { id: 'd4', nome: 'Design Cost-Optimized Architectures', curto: 'Cost-Optimized', blocos: CUSTO },
    ],
    // ponytail: linear 100-1000 estimate; AWS scaling is unpublished, so this is a practice signal only
    escala: (r) => Math.round(100 + (900 * r.acertos) / r.total),
    avaliar(r) {
      const s = this.escala(r);
      return s >= 720 ? { status: s >= 850 ? 'otimo' : 'ok', texto: `Estimativa ${s}: acima dos 720 para passar` } : { status: 'eliminado', texto: `Estimativa ${s}: abaixo dos 720 para passar` };
    },
    nota(r) { return { valor: String(this.escala(r)), max: '/1000' }; },
    dicaResultado: 'Na prova real não há penalidade por erro: nunca deixe questão em branco.',
  },
  {
    id: 'azure-az900',
    pagina: { endereco: 'azure-az-900', h1: 'Simulado AZ-900: Microsoft Azure Fundamentals', titulo: 'Simulado AZ-900 (Azure Fundamentals) grátis | Gabarito', descricao: 'Simulado AZ-900 grátis, com questões em inglês como na prova, cronômetro, correção na hora e explicação de cada questão. Sem cadastro.' },
    nome: 'Microsoft Azure Fundamentals',
    curto: 'AZ-900',
    categoria: 'cert',
    idioma: 'en',
    cor: '#4a9ff5',
    sigla: 'AZ',
    resumo: 'Certificação de entrada da Microsoft: conceitos de nuvem, serviços do Azure, gerenciamento e governança.',
    descricao: 'Microsoft Certified: Azure Fundamentals (AZ-900), a certificação de entrada do Azure. As questões são em inglês, como na prova, e seguem os pesos oficiais dos três domínios.',
    formato: { questoes: 20, alternativas: 4, minutos: 18 },
    simuladoIgualReal: false,
    regras: [
      'Prova real: 45 minutos. A Microsoft não fixa o número de questões; em geral são de 40 a 60, com vários formatos de questão.',
      'Nota de 1 a 1000. Para passar, 700.',
      'Pesos dos domínios: Describe cloud concepts 25 a 30%, Describe Azure architecture and services 35 a 40%, Describe Azure management and governance 30 a 35%.',
      'Cada simulado aqui tem 20 questões, 5 de conceitos, 8 de arquitetura e serviços e 7 de gerenciamento e governança (25%, 40% e 35%), dentro das faixas oficiais, com 18 minutos (o ritmo de 50 questões em 45 minutos).',
      'A nota do simulado é uma estimativa na escala de 100 a 1000. A Microsoft usa um modelo de pontuação próprio.',
    ],
    fonte: { nome: 'Study guide for Exam AZ-900: Microsoft Azure Fundamentals (Microsoft Learn, skills measured as of July 20, 2026)', url: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900' },
    disciplinas: [
      { id: 'd1', nome: 'Describe cloud concepts', curto: 'Concepts', blocos: AZ_CONCEITOS },
      { id: 'd2', nome: 'Describe Azure architecture and services', curto: 'Architecture', blocos: ARQUITETURA },
      { id: 'd3', nome: 'Describe Azure management and governance', curto: 'Governance', blocos: GOVERNANCA },
    ],
    // ponytail: linear 100-1000 estimate; Microsoft scaling is unpublished, so this is a practice signal only
    escala: (r) => Math.round(100 + (900 * r.acertos) / r.total),
    avaliar(r) {
      const s = this.escala(r);
      return s >= 700 ? { status: s >= 850 ? 'otimo' : 'ok', texto: `Estimativa ${s}: acima dos 700 para passar` } : { status: 'eliminado', texto: `Estimativa ${s}: abaixo dos 700 para passar` };
    },
    nota(r) { return { valor: String(this.escala(r)), max: '/1000' }; },
    dicaResultado: 'Questão em branco não pontua: responda todas antes de entregar.',
  },
];

export const EM_BREVE = [
  { sigla: 'IFPE', nome: 'IFPE Integrado', categoria: 'selecao', cor: '#56b6c2' },
  { sigla: 'ENEM', nome: 'ENEM', categoria: 'selecao', cor: '#c678dd' },
];

/** Simulados of an exam: simulado i takes block i of every subject, in subject order. */
export function simulados(prova) {
  const n = Math.min(...prova.disciplinas.map((d) => d.blocos.length));
  return Array.from({ length: n }, (_, i) => ({
    id: `${prova.id}-s${i + 1}`,
    provaId: prova.id,
    numero: i + 1,
    titulo: `Simulado ${i + 1}`,
    questoes: prova.disciplinas.flatMap((d) => d.blocos[i].map((x) => ({ ...x, disciplina: d.id }))),
  }));
}

export const buscarProva = (id) => PROVAS.find((p) => p.id === id);
export const provaDoSimulado = (simuladoId) => PROVAS.find((p) => simuladoId.startsWith(p.id + '-'));
export const totalQuestoes = () => PROVAS.reduce((s, p) => s + simulados(p).length * p.formato.questoes, 0);
