// Portuguese questions for the ETE-PE 2027 syllabus (edital item 12.1).
// The reading passages are original, written for this site. Each simulado has
// one or two short texts, as the real test does, plus grammar items.

const q = (topico, enunciado, certa, erradas, explicacao, texto = null) => ({ topico, enunciado, certa, erradas, explicacao, texto });

const FEIRA = {
  titulo: 'A feira de sábado',
  corpo: `Toda manhã de sábado, a feira de Limoeiro acorda antes do sol. Os primeiros feirantes chegam com caixotes de macaxeira, jerimum e coentro, e montam as bancas no escuro, guiados mais pelo costume do que pela luz.

Para quem passa às pressas, a feira é só um lugar de compras. Para quem fica, é outra coisa: é onde se sabe quem casou, quem viajou, quem está doente. Ali, o preço do feijão divide espaço com as notícias da cidade.

Nos últimos anos, muita gente passou a comprar no supermercado ou pelo celular. Mesmo assim, a feira resiste. Talvez porque nenhum aplicativo saiba perguntar, como faz Seu Antônio da banca de queijo, se a sua mãe já melhorou da gripe.`,
};

const CARTA = {
  titulo: 'Aviso aos estudantes',
  corpo: `Prezados estudantes,

Informamos que, a partir da próxima segunda-feira, a biblioteca funcionará das 7h às 17h. Para evitar filas, recomendamos que os livros sejam devolvidos até sexta-feira. Lembre-se: o empréstimo é pessoal e não pode ser transferido para outra pessoa.

Caso o livro seja danificado, o estudante deverá procurar a coordenação.

Atenciosamente,
Coordenação Pedagógica`,
};

const CELULAR = {
  titulo: 'O celular na mesa',
  corpo: `No almoço de domingo, a família inteira estava reunida, mas ninguém conversava. Cada um olhava para a própria tela, como se a mesa fosse uma sala de espera.

Foi a avó quem quebrou o silêncio: "No meu tempo, a gente brigava na mesa, mas pelo menos brigava olhando no olho". Todos riram, e alguém guardou o celular no bolso.

A cena é comum e não precisa de culpados. A tecnologia aproxima quem está longe, mas pode afastar quem está perto. O desafio talvez não seja abandonar o celular, e sim lembrar de levantar os olhos.`,
};


const RIO = {
  titulo: 'O rio que passa pela cidade',
  corpo: `O Capibaribe atravessa Limoeiro antes de chegar ao Recife. Para muitos moradores, ele é só uma paisagem que se vê da ponte. Para os mais velhos, é memória: lugar de banho, de pesca e de conversa no fim da tarde.

Nas últimas décadas, o rio mudou. Recebeu esgoto, perdeu as margens verdes e, em alguns trechos, quase some na estiagem. Ainda assim, todo ano, quando as chuvas chegam, ele volta a encher e lembra a cidade de que continua vivo.

Cuidar do rio não é tarefa só do governo. Começa em gestos pequenos, como não jogar lixo na rua, que a chuva leva até a água. Afinal, um rio limpo não é favor que se faz à natureza: é condição para a própria cidade continuar existindo.`,
};

const RECEITA = {
  titulo: 'Cuscuz de milho',
  corpo: `Ingredientes: 2 xícaras de flocão de milho, 1 xícara de água, sal a gosto.

Modo de preparo:
1. Coloque o flocão numa tigela e tempere com sal.
2. Acrescente a água aos poucos, mexendo com as mãos até a massa ficar úmida, mas solta.
3. Deixe descansar por 10 minutos.
4. Coloque água no fundo da cuscuzeira, encaixe a parte de cima e espalhe a massa sem apertar.
5. Tampe e leve ao fogo médio por cerca de 15 minutos, até o vapor sair pela tampa.

Sirva quente, com manteiga, ovo ou carne de sol.`,
};

const POEMA = {
  titulo: 'Sertão (poema)',
  corpo: `O sol do meio-dia
pesa feito chumbo no telhado.
A terra rachada espera,
o mandacaru vigia calado.

Mas basta uma nuvem escura
para o sertão inteiro sorrir:
a chuva é promessa antiga
que nunca deixa de vir.`,
};

const BIBLIOTECA = {
  titulo: 'A biblioteca da praça',
  corpo: `Na praça da minha rua, entre o coreto e o ponto de ônibus, há uma casinha de madeira pintada de azul. Dentro dela, em duas prateleiras, moram uns trinta livros. Qualquer pessoa pode pegar um e levar para casa; só pedem que, em troca, deixe outro no lugar.

Quem teve a ideia foi dona Zefa, professora aposentada. Ela contou que o projeto começou com uma única caixa de papelão e muita teimosia. No início, muitos achavam que os livros sumiriam em uma semana. Passaram-se três anos, e a casinha continua cheia, porque a vizinhança aprendeu que ler também é uma forma de cuidar do bairro.

Hoje, no fim da tarde, as crianças sentam no banco do coreto e disputam o gibi mais gasto. Dona Zefa observa de longe e sorri, como quem vê uma planta crescer.`,
};

const CARTAZ = {
  titulo: 'Campanha do agasalho',
  corpo: `CAMPANHA DO AGASALHO

Doe o que está sobrando no seu armário e aqueça quem passa frio!

Receberemos casacos, cobertores e meias em bom estado até o dia 30 de junho, na secretaria da escola, das 8h às 16h.

Participe: um gesto pequeno faz muita diferença.`,
};

const BICICLETA = {
  titulo: 'A bicicleta do meu avô',
  corpo: `Meu avô guardava na garagem uma bicicleta preta, de guidão largo e pedal de borracha gasta. Ninguém mais a usava desde que ele machucara o joelho, mas ele a limpava toda sexta-feira, como quem cuida de um velho amigo.

Um dia, perguntei por que insistia em manter aquilo, se a bicicleta nunca mais sairia dali. Ele passou o pano no banco e respondeu: "Não é para andar, é para lembrar". Naquela bicicleta, ele atravessara a cidade para namorar minha avó, levara meu pai pequeno à escola e, uma vez, fugira da chuva debaixo de uma marquise.

Entendi, então, que alguns objetos servem menos ao presente do que à memória. Hoje, a bicicleta está na minha garagem. Eu a limpo toda sexta-feira.`,
};

const MARE = {
  titulo: 'Maré (poema)',
  corpo: `A maré chega devagar,
beija a areia e vai embora.
Deixa conchas no lugar
e saudade a toda hora.`,
};

export const PORTUGUES = [
  // ---------- simulado 1 ----------
  [
    q('Ideia principal', 'Qual é a ideia principal do texto?', 'A feira é também um lugar de convivência, e isso ajuda a explicar por que ela resiste.', ['A feira de Limoeiro vende os alimentos mais baratos da região.', 'Os aplicativos de compra vão acabar com as feiras em pouco tempo.', 'Os feirantes trabalham sem luz porque não têm energia elétrica.', 'O supermercado oferece mais variedade do que a feira.'], 'O texto contrapõe a feira "só de compras" à feira como lugar de notícias e afeto, e termina explicando a resistência por esse vínculo humano.', FEIRA),
    q('Sentido contextual', 'No trecho "guiados mais pelo costume do que pela luz", o autor sugere que os feirantes:', 'já conhecem o lugar tão bem que montam as bancas quase sem enxergar.', ['preferem trabalhar no escuro para economizar.', 'não gostam da luz do sol.', 'estão perdidos e confusos.', 'seguem ordens de um guia.'], 'Como ainda está escuro, o que orienta os feirantes é o hábito de repetir aquilo toda semana.', FEIRA),
    q('Coesão', 'No último parágrafo, a palavra "Mesmo assim" estabelece uma relação de:', 'oposição (concessão).', ['causa.', 'conclusão.', 'tempo.', 'adição.'], '"Mesmo assim" introduz um fato que acontece apesar do anterior: muita gente deixou a feira, mas ela resiste.', FEIRA),
    q('Gêneros e sequências', 'Predomina no texto a sequência:', 'descritiva e reflexiva, com tom de crônica.', ['injuntiva, com instruções ao leitor.', 'argumentativa de um artigo científico.', 'narrativa de um conto de suspense.', 'expositiva de um verbete de dicionário.'], 'O texto descreve a feira e reflete sobre ela a partir do cotidiano, o que caracteriza a crônica.', FEIRA),
    q('Figuras de linguagem', 'Em "a feira de Limoeiro acorda antes do sol", há uma figura de linguagem chamada:', 'personificação (prosopopeia).', ['hipérbole.', 'metonímia.', 'ironia.', 'onomatopeia.'], 'A feira recebe uma ação humana, "acordar". Atribuir ações humanas a seres não humanos é personificação.', FEIRA),
    q('Classes de palavras', 'Na frase "Os primeiros feirantes chegam com caixotes", a palavra "com" é:', 'preposição.', ['conjunção.', 'advérbio.', 'artigo.', 'pronome.'], '"Com" liga "chegam" a "caixotes", estabelecendo uma relação de companhia; é uma preposição.'),
    q('Concordância', 'Assinale a frase em que a concordância verbal está de acordo com a norma padrão.', 'Fazia dois anos que ela não ia à feira.', ['Faziam dois anos que ela não ia à feira.', 'Houveram muitas reclamações dos feirantes.', 'Os feirantes e o fiscal chegou cedo.', 'Existe muitas bancas na feira.'], 'O verbo "fazer" indicando tempo é impessoal e fica no singular. "Haver" no sentido de existir também. "Existir" concorda com o sujeito ("existem").'),
    q('Pontuação', 'Assinale a frase com a pontuação correta.', 'Seu Antônio, o dono da banca de queijo, conhece todo mundo.', ['Seu Antônio o dono da banca de queijo, conhece todo mundo.', 'Seu Antônio, o dono da banca de queijo conhece, todo mundo.', 'Seu Antônio o dono, da banca de queijo conhece todo mundo.', 'Seu Antônio, o dono da banca de queijo conhece todo mundo.'], 'O aposto explicativo "o dono da banca de queijo" vem isolado por vírgulas, uma antes e uma depois.'),
    q('Regência', 'Assinale a frase em que a regência verbal está correta.', 'Prefiro a feira ao supermercado.', ['Prefiro mais a feira do que o supermercado.', 'Prefiro a feira do que o supermercado.', 'Prefiro mais a feira que o supermercado.', 'Prefiro a feira de que o supermercado.'], 'Pela norma padrão, "preferir" pede "algo a algo", sem "mais" e sem "do que".'),
    q('Formação de palavras', 'A palavra "feirante" é formada por:', 'derivação sufixal.', ['derivação prefixal.', 'composição por justaposição.', 'composição por aglutinação.', 'derivação parassintética.'], 'Vem de "feira" + o sufixo "-ante", que indica quem exerce uma atividade.'),
  ],
  // ---------- simulado 2 ----------
  [
    q('Gêneros e sequências', 'O texto pertence ao gênero:', 'aviso (comunicado), com predomínio da sequência injuntiva.', ['crônica, com predomínio da narração.', 'notícia, com predomínio da exposição.', 'poema, com linguagem conotativa.', 'artigo de opinião, com predomínio da argumentação.'], 'É um comunicado oficial que informa e orienta o leitor sobre o que fazer.', CARTA),
    q('Ideia principal', 'O principal objetivo do texto é:', 'informar o novo horário da biblioteca e orientar sobre a devolução e o empréstimo de livros.', ['convidar os estudantes para uma festa na biblioteca.', 'proibir o uso da biblioteca às segundas-feiras.', 'anunciar a compra de novos livros.', 'reclamar dos estudantes que não devolvem livros.'], 'O texto informa o horário e dá orientações práticas: devolver até sexta, empréstimo pessoal.', CARTA),
    q('Coesão', 'Em "Para evitar filas, recomendamos que os livros sejam devolvidos até sexta-feira", a expressão "Para evitar filas" indica:', 'finalidade.', ['causa.', 'condição.', 'consequência.', 'oposição.'], '"Para" + infinitivo expressa o objetivo da recomendação.', CARTA),
    q('Coordenação e subordinação', 'Em "Caso o livro seja danificado, o estudante deverá procurar a coordenação", a conjunção "caso" exprime:', 'condição.', ['tempo.', 'concessão.', 'comparação.', 'conformidade.'], '"Caso" introduz a situação que precisa acontecer para a orientação valer: uma condição.', CARTA),
    q('Variedades da língua', 'A linguagem do texto é:', 'formal, adequada a um comunicado institucional.', ['regional, com gírias locais.', 'informal, como numa conversa entre amigos.', 'técnica, com termos científicos.', 'poética, cheia de metáforas.'], 'Vocativo "Prezados", fecho "Atenciosamente" e norma padrão indicam registro formal.', CARTA),
    q('Classes de palavras', 'Em "o empréstimo é pessoal e não pode ser transferido", a palavra "não" é:', 'advérbio de negação.', ['conjunção.', 'preposição.', 'pronome.', 'interjeição.'], '"Não" modifica o verbo, negando a ação; é advérbio.', CARTA),
    q('Sentido contextual', 'Assinale a alternativa em que a palavra destacada tem sentido figurado (conotativo).', 'Aquele professor é uma enciclopédia ambulante.', ['A enciclopédia está na estante da biblioteca.', 'Comprei uma enciclopédia de capa azul.', 'A enciclopédia tem doze volumes.', 'Consultei a enciclopédia para o trabalho.'], 'Chamar o professor de "enciclopédia" é uma metáfora: quer dizer que ele sabe muito.'),
    q('Concordância', 'Assinale a frase em que a concordância nominal está correta.', 'Seguem anexas as fichas de inscrição.', ['Segue anexo as fichas de inscrição.', 'Seguem anexo as fichas de inscrição.', 'Seguem anexos as fichas de inscrição.', 'Segue anexa as fichas de inscrição.'], '"Anexo" é adjetivo e concorda com o substantivo: fichas (feminino plural), "anexas".'),
    q('Homonímia e paronímia', 'Assinale a frase em que a palavra foi usada corretamente.', 'O diretor vai ratificar a decisão já tomada.', ['O juiz vai retificar a sentença, confirmando-a.', 'O aluno foi descriminado pelos colegas.', 'Ele cumprimentou a tarefa no prazo.', 'O avião vai emergir no aeroporto.'], '"Ratificar" é confirmar; "retificar" é corrigir. "Discriminar" é tratar com preconceito; "descriminar" é tirar a culpa.'),
    q('Pontuação', 'Em "Lembre-se: o empréstimo é pessoal", os dois-pontos foram usados para:', 'introduzir um esclarecimento.', ['indicar a fala de um personagem.', 'separar o sujeito do predicado.', 'marcar uma pergunta.', 'encerrar o texto.'], 'Os dois-pontos anunciam a informação que explica o "lembre-se".', CARTA),
  ],
  // ---------- simulado 3 ----------
  [
    q('Ideia principal', 'Qual é a reflexão central do texto?', 'O celular aproxima quem está longe, mas pode afastar quem está perto; o desafio é equilibrar.', ['A tecnologia deve ser proibida nas refeições.', 'As avós são contra qualquer tecnologia.', 'As famílias de hoje brigam mais do que as antigas.', 'O celular é o culpado por todos os problemas da família.'], 'O texto não culpa ninguém e propõe "levantar os olhos", não abandonar o celular.', CELULAR),
    q('Figuras de linguagem', 'Em "como se a mesa fosse uma sala de espera", há uma:', 'comparação.', ['personificação.', 'hipérbole.', 'onomatopeia.', 'antítese.'], 'O conectivo "como se" aproxima dois termos, a mesa e a sala de espera: é uma comparação.', CELULAR),
    q('Coesão', 'No último parágrafo, "mas" estabelece relação de:', 'oposição.', ['adição.', 'explicação.', 'conclusão.', 'alternância.'], '"Aproxima quem está longe, mas pode afastar quem está perto": ideias que se opõem.', CELULAR),
    q('Antítese', 'O trecho "aproxima quem está longe, mas pode afastar quem está perto" usa a figura chamada:', 'antítese.', ['metáfora.', 'eufemismo.', 'pleonasmo.', 'catacrese.'], 'Aproximar e afastar, longe e perto: palavras de sentidos opostos lado a lado formam uma antítese.', CELULAR),
    q('Intertextualidade e discurso', 'As aspas em "No meu tempo, a gente brigava na mesa..." indicam:', 'a fala da avó, reproduzida em discurso direto.', ['uma palavra estrangeira.', 'um título de livro.', 'uma ironia do narrador.', 'uma citação de um poeta famoso.'], 'As aspas marcam as palavras exatas ditas pela personagem: discurso direto.', CELULAR),
    q('Variedades da língua', 'A expressão "a gente", na fala da avó, é marca de:', 'linguagem informal, própria da fala do dia a dia.', ['erro gramatical que deve ser evitado em qualquer situação.', 'linguagem técnica.', 'linguagem arcaica.', 'regionalismo exclusivo de Pernambuco.'], '"A gente" no lugar de "nós" é comum e aceito na fala informal; num texto formal, preferiríamos "nós".', CELULAR),
    q('Termos da oração', 'Na oração "Todos riram", o sujeito é:', 'simples: "Todos".', ['oculto.', 'composto.', 'indeterminado.', 'inexistente.'], 'O pronome "Todos" é o termo sobre o qual se declara algo; um só núcleo, sujeito simples.', CELULAR),
    q('Concordância', 'Assinale a frase correta quanto à concordância.', 'Mais de um aluno faltou à aula.', ['Os alunos e o professor chegou atrasado.', 'Fazem três dias que não chove.', 'É proibido a entrada de celulares.', 'Haviam poucas pessoas na reunião.'], 'Com "mais de um", o verbo fica no singular. "Fazer" (tempo) e "haver" (existir) são impessoais. "É proibida a entrada", com artigo, concorda.'),
    q('Regência', 'Assinale a frase em que a regência está correta.', 'Assistimos ao jogo pela televisão.', ['Assistimos o jogo pela televisão.', 'Obedeça o regulamento da escola.', 'Ele namora com a minha prima.', 'Cheguei em casa cedo.'], '"Assistir" no sentido de ver pede a preposição "a". "Obedecer a", "namorar alguém" e "chegar a" são as formas da norma padrão.'),
    q('Sinonímia', 'Em "foi a avó quem quebrou o silêncio", a expressão destacada pode ser substituída, sem mudar o sentido, por:', 'interrompeu o silêncio.', ['destruiu o silêncio.', 'aumentou o silêncio.', 'consertou o silêncio.', 'escondeu o silêncio.'], '"Quebrar o silêncio" é expressão figurada que significa começar a falar, interromper o silêncio.', CELULAR),
  ],
  // ---------- simulado 4 ----------
  [
    q('Ideia principal', 'Qual é a tese defendida no último parágrafo?', 'Preservar o rio é responsabilidade de todos e condição para a cidade existir.', ['O governo é o único culpado pela poluição do rio.', 'O rio vai secar de vez em poucos anos.', 'Os moradores mais velhos não se importam com o rio.', 'A chuva resolve sozinha os problemas do rio.'], 'O parágrafo final argumenta que o cuidado começa em gestos individuais e que um rio limpo é "condição para a própria cidade continuar existindo".', RIO),
    q('Ideias secundárias', 'Segundo o texto, para os moradores mais velhos o rio representa:', 'memória de banho, pesca e convivência.', ['apenas uma paisagem vista da ponte.', 'uma ameaça nas enchentes.', 'uma fonte de renda com o turismo.', 'um obstáculo para o crescimento da cidade.'], 'O primeiro parágrafo diz: "Para os mais velhos, é memória: lugar de banho, de pesca e de conversa".', RIO),
    q('Coesão', 'No trecho "Ainda assim, todo ano, quando as chuvas chegam, ele volta a encher", a expressão "Ainda assim" indica:', 'concessão, ou seja, algo que acontece apesar do que foi dito antes.', ['causa.', 'finalidade.', 'conclusão.', 'comparação.'], 'Mesmo depois de poluído e quase seco, o rio volta a encher: a ideia se mantém apesar do problema.', RIO),
    q('Referenciação', 'No segundo parágrafo, o pronome "ele" retoma:', 'o rio.', ['o esgoto.', 'o governo.', 'o morador.', 'o Recife.'], '"Ele volta a encher" só faz sentido se referindo ao rio, assunto de todo o parágrafo.', RIO),
    q('Gêneros e sequências', 'O texto "Cuscuz de milho" pertence a qual gênero e qual sequência predomina?', 'Receita, com sequência injuntiva.', ['Notícia, com sequência narrativa.', 'Crônica, com sequência descritiva.', 'Poema, com sequência argumentativa.', 'Biografia, com sequência expositiva.'], 'A receita orienta o leitor a fazer algo, com verbos no imperativo ("coloque", "acrescente"): sequência injuntiva.', RECEITA),
    q('Classes de palavras', 'Em "Acrescente a água aos poucos", o verbo está no modo:', 'imperativo.', ['indicativo.', 'subjuntivo.', 'infinitivo.', 'gerúndio.'], 'O imperativo expressa ordem ou instrução, típico das receitas.', RECEITA),
    q('Figuras de linguagem', 'Em "O sol do meio-dia / pesa feito chumbo no telhado", a figura de linguagem é:', 'comparação.', ['onomatopeia.', 'antítese.', 'eufemismo.', 'pleonasmo.'], 'O conectivo "feito" (como) aproxima o calor do sol e o peso do chumbo: comparação.', POEMA),
    q('Linguagem literária', 'Em "o mandacaru vigia calado", o poema atribui ao mandacaru uma ação humana. Essa figura chama-se:', 'personificação.', ['metonímia.', 'hipérbole.', 'ironia.', 'catacrese.'], 'Vigiar e ficar calado são ações humanas atribuídas a uma planta: personificação.', POEMA),
    q('Pontuação', 'Assinale a frase em que a vírgula foi usada corretamente.', 'Em Limoeiro, a feira acontece aos sábados.', ['A feira, acontece aos sábados.', 'Os feirantes, chegam cedo.', 'Comprei, macaxeira e coentro.', 'O rio Capibaribe, atravessa a cidade.'], 'A vírgula separa o adjunto adverbial deslocado "Em Limoeiro". Nunca se separa o sujeito do verbo com vírgula.'),
    q('Concordância', 'Assinale a frase correta quanto à concordância verbal.', 'Fui eu que fiz o trabalho.', ['Fui eu que fez o trabalho.', 'Fomos eu que fiz o trabalho.', 'Foi eu que fiz o trabalho.', 'Fui eu que fizeram o trabalho.'], 'Com "que", o verbo concorda com o pronome anterior: "eu fiz".'),
  ],
  // ---------- simulado 5 ----------
  [
    q('Sentido contextual', 'No poema, "a chuva é promessa antiga / que nunca deixa de vir" sugere que:', 'o povo do sertão confia que a chuva sempre volta, mesmo depois da seca.', ['nunca chove no sertão.', 'a chuva chega todos os dias ao meio-dia.', 'o povo do sertão não gosta de chuva.', 'a chuva traz enchentes perigosas.'], 'A "promessa antiga" que "nunca deixa de vir" expressa esperança e confiança no retorno da chuva.', POEMA),
    q('Antítese', 'O poema contrapõe dois momentos. Qual par de ideias opostas aparece nele?', 'A seca que oprime e a chuva que alegra.', ['O dia e a noite na cidade.', 'A riqueza e a pobreza.', 'O mar e o rio.', 'A infância e a velhice.'], 'A primeira estrofe mostra a seca ("terra rachada"); a segunda, a alegria com a chuva: ideias opostas.', POEMA),
    q('Denotação e conotação', 'Assinale a frase em que a palavra "pesado" está em sentido denotativo (literal).', 'A caixa de livros está pesada demais para carregar.', ['Ele tem um coração pesado de saudade.', 'O clima da reunião ficou pesado.', 'Que piada pesada!', 'Carregou um passado pesado por anos.'], 'Só na primeira "pesada" se refere a massa física, no sentido literal do dicionário.'),
    q('Formação de palavras', 'A palavra "guarda-chuva" é formada por:', 'composição por justaposição.', ['derivação prefixal.', 'derivação sufixal.', 'composição por aglutinação.', 'derivação regressiva.'], 'Junta duas palavras que mantêm sua forma e acento: justaposição. Na aglutinação há perda de som, como em "planalto".'),
    q('Coordenação e subordinação', 'Em "Estudou muito, por isso passou na prova", a conjunção "por isso" expressa:', 'conclusão.', ['causa.', 'oposição.', 'tempo.', 'condição.'], '"Por isso" introduz a consequência ou conclusão do fato anterior.'),
    q('Coordenação e subordinação', 'Em "Embora estivesse cansado, terminou a tarefa", a oração destacada expressa:', 'concessão.', ['causa.', 'consequência.', 'finalidade.', 'proporção.'], '"Embora" introduz um fato que poderia impedir o outro, mas não impede: concessão.'),
    q('Regência', 'Assinale a frase em que a regência do verbo "obedecer" está correta.', 'Os alunos obedecem às regras da escola.', ['Os alunos obedecem as regras da escola.', 'Os alunos obedecem com as regras da escola.', 'Os alunos obedecem nas regras da escola.', 'Os alunos obedecem pelas regras da escola.'], '"Obedecer" pede a preposição "a": obedecer a algo. Com "as regras", forma-se a crase: "às regras".'),
    q('Crase', 'Assinale a frase em que o acento indicativo de crase está correto.', 'Vou à feira no sábado.', ['Vou à pé para a escola.', 'Ele começou à estudar cedo.', 'Entreguei o livro à ele.', 'Fiquei frente à frente com o professor.'], '"Ir a" + "a feira" = "à feira". Não há crase antes de palavra masculina, de verbo ou de pronome pessoal, nem em expressões com palavras repetidas.'),
    q('Variedades da língua', 'A frase "Oxe, menino, tu tá aperreado por quê?" apresenta marcas de:', 'variedade regional nordestina, em linguagem informal.', ['linguagem técnica.', 'norma padrão formal.', 'linguagem jurídica.', 'português arcaico.'], '"Oxe", "aperreado" e o uso de "tu tá" são marcas regionais e informais, legítimas na fala.'),
    q('Homonímia e paronímia', 'Assinale a frase em que a palavra foi empregada corretamente.', 'O prefeito vai sancionar a nova lei.', ['O motorista foi autuado em fragrante.', 'A peça teve um bom censo de humor.', 'O cavaleiro cumprimentou a dama com um comprimento.', 'Vou concertar o carro na oficina.'], '"Sancionar" é aprovar uma lei. As outras confundem flagrante/fragrante, senso/censo, cumprimento/comprimento e consertar/concertar.'),
  ],
  // ---------- simulado 6 ----------
  [
    q('Intertextualidade', 'Uma propaganda diz: "Vim, vi e economizei". Ela faz referência à famosa frase "Vim, vi e venci". Esse recurso chama-se:', 'intertextualidade (paródia).', ['ambiguidade.', 'eufemismo.', 'pleonasmo.', 'hipérbole.'], 'O texto retoma outro já conhecido e o transforma com humor: intertextualidade, na forma de paródia.'),
    q('Ambiguidade', 'Qual frase apresenta ambiguidade?', 'Vi o acidente da janela do ônibus.', ['Vi o acidente quando estava no ônibus.', 'Da janela do ônibus, vi o acidente.', 'O acidente aconteceu perto da escola.', 'Ninguém se feriu no acidente.'], 'Não fica claro se quem estava na janela do ônibus era quem viu ou se o acidente aconteceu na janela do ônibus.'),
    q('Polissemia', 'Em qual frase a palavra "pegar" tem o sentido de "contrair (uma doença)"?', 'Ele pegou uma gripe na viagem.', ['Ela pegou o ônibus das sete.', 'Pegue o livro na estante.', 'O carro não quer pegar.', 'Pegou o jeito de tocar violão.'], 'A mesma palavra tem vários sentidos (polissemia). Só na primeira significa contrair uma doença.'),
    q('Termos da oração', 'Na frase "Os estudantes entregaram o trabalho ao professor", o termo "ao professor" é:', 'objeto indireto.', ['objeto direto.', 'sujeito.', 'adjunto adverbial.', 'predicativo do sujeito.'], 'Quem entrega, entrega algo (objeto direto: o trabalho) a alguém (objeto indireto, com preposição: ao professor).'),
    q('Classes de palavras', 'Em "Ela chegou cedo, mas a reunião já tinha começado", as palavras "cedo" e "já" são:', 'advérbios de tempo.', ['adjetivos.', 'conjunções.', 'preposições.', 'pronomes.'], 'Ambas indicam circunstância de tempo do verbo: advérbios.'),
    q('Concordância', 'Assinale a frase correta.', 'Seguem anexos os documentos pedidos.', ['Segue anexo os documentos pedidos.', 'Seguem anexo os documentos pedidos.', 'Seguem anexas os documentos pedidos.', 'Segue anexos os documentos pedidos.'], '"Anexo" concorda com o substantivo: documentos (masculino plural) = anexos. O verbo concorda com o sujeito "os documentos".'),
    q('Pontuação', 'Assinale a frase em que as vírgulas isolam corretamente um vocativo.', 'Maria, traga o caderno amanhã.', ['Maria traga, o caderno amanhã.', 'Maria traga o caderno, amanhã.', 'Maria, traga, o caderno amanhã.', 'Maria traga o, caderno amanhã.'], 'Vocativo é o termo usado para chamar alguém; vem sempre separado por vírgula.'),
    q('Coesão', 'Assinale a alternativa em que o conectivo expressa causa.', 'Não saiu de casa porque estava chovendo.', ['Não saiu de casa, mas estava chovendo.', 'Não saiu de casa, logo estava chovendo.', 'Não saiu de casa quando estava chovendo.', 'Não saiu de casa, embora estivesse chovendo.'], '"Porque" introduz o motivo do fato: causa.'),
    q('Gêneros e sequências', 'Um texto que apresenta uma opinião e a defende com argumentos, buscando convencer o leitor, é predominantemente:', 'argumentativo.', ['narrativo.', 'descritivo.', 'injuntivo.', 'expositivo.'], 'Defender um ponto de vista com argumentos é a marca da sequência argumentativa, como no artigo de opinião.'),
    q('Sinonímia e antonímia', 'Em "O rio quase some na estiagem", a palavra "estiagem" tem como antônimo:', 'cheia.', ['seca.', 'calor.', 'verão.', 'sertão.'], 'Estiagem é o período sem chuva, de seca. O contrário é a cheia, quando o rio enche.', RIO),
  ],
  // ---------- simulado 7 ----------
  [
    q('Ideia principal', 'Qual é a ideia central do texto sobre a casinha de livros da praça?', 'Uma biblioteca comunitária na praça funciona pela troca de livros e fortalece o cuidado coletivo com o bairro.', ['Dona Zefa deixou a profissão de professora para abrir uma livraria.', 'Os livros da casinha desapareceram em uma semana por falta de cuidado.', 'As crianças da rua preferem gibis a qualquer outro tipo de leitura.', 'O coreto da praça foi reformado com a doação de livros.'], 'O texto conta como a casinha de livros funciona (pega um, deixa outro) e mostra que a vizinhança passou a cuidar dela e do bairro.', BIBLIOTECA),
    q('Sentido contextual', 'No trecho "o projeto começou com uma única caixa de papelão e muita teimosia", a palavra "teimosia" indica que a ideia:', 'exigiu persistência de quem a começou, apesar da desconfiança dos outros.', ['foi criada sem nenhum planejamento e por acaso.', 'dependeu do dinheiro de grandes patrocinadores.', 'foi imposta pela prefeitura aos moradores.', 'foi abandonada logo depois do início.'], 'Logo depois o texto diz que muitos achavam que os livros sumiriam. Insistir mesmo assim é persistência, a "teimosia" de dona Zefa.', BIBLIOTECA),
    q('Referenciação', 'No trecho "Ela contou que o projeto começou com uma única caixa de papelão", o pronome "Ela" refere-se a:', 'dona Zefa.', ['à casinha de madeira.', 'à vizinhança.', 'à praça.', 'a uma das crianças.'], 'A frase anterior diz que "Quem teve a ideia foi dona Zefa". O pronome "Ela" retoma esse nome.', BIBLIOTECA),
    q('Coesão', 'Em "a casinha continua cheia, porque a vizinhança aprendeu que ler também é uma forma de cuidar do bairro", o conectivo "porque" introduz:', 'a causa de a casinha continuar cheia.', ['uma oposição ao que foi dito antes.', 'uma condição para a casinha continuar cheia.', 'a finalidade de a casinha continuar cheia.', 'o momento em que a casinha ficou cheia.'], '"Porque" apresenta o motivo: a casinha segue cheia por causa do aprendizado da vizinhança.', BIBLIOTECA),
    q('Figuras de linguagem', 'No trecho "Dona Zefa observa de longe e sorri, como quem vê uma planta crescer", a figura de linguagem empregada é:', 'comparação.', ['antítese.', 'hipérbole.', 'eufemismo.', 'metonímia.'], 'O conectivo "como" aproxima duas ideias (o olhar de dona Zefa e o de quem vê uma planta crescer) de forma explícita: comparação.', BIBLIOTECA),
    q('Gêneros e sequências', 'O texto "Campanha do agasalho" pertence ao gênero:', 'cartaz de campanha, que convida o leitor a agir.', ['notícia, que relata um fato já ocorrido.', 'receita, que ensina a preparar um alimento.', 'carta pessoal, escrita a um amigo.', 'poema, organizado em versos e estrofes.'], 'O texto é curto, tem título em destaque, usa verbos no imperativo ("Doe", "Participe") e convoca o público a doar: cartaz de campanha.', CARTAZ),
    q('Ideias secundárias', 'De acordo com o cartaz, onde e até quando as doações podem ser entregues?', 'Na secretaria da escola, até 30 de junho.', ['Em qualquer loja da cidade, até 30 de junho.', 'Na secretaria da escola, depois de 30 de junho.', 'Na casa dos organizadores, até as 16h de qualquer dia.', 'No armário de cada aluno, até o fim do ano.'], 'O terceiro parágrafo diz: "até o dia 30 de junho, na secretaria da escola, das 8h às 16h".', CARTAZ),
    q('Concordância', 'Assinale a frase em que a concordância está de acordo com a norma-padrão.', 'Os alunos ficaram bastante animados com a visita.', ['Os alunos ficaram bastantes animados com a visita.', 'Os alunos ficou bastante animados com a visita.', 'Os aluno ficaram bastante animados com a visita.', 'Os alunos ficaram bastante animado com a visita.'], '"Bastante" é advérbio quando modifica um adjetivo ("animados") e, nesse caso, não varia. O verbo "ficaram" concorda com "os alunos".'),
    q('Pontuação', 'Assinale a frase pontuada corretamente.', 'Dona Zefa, professora aposentada, criou a biblioteca.', ['Dona Zefa professora aposentada, criou a biblioteca.', 'Dona Zefa, professora aposentada criou a biblioteca.', 'Dona Zefa, professora, aposentada, criou, a biblioteca.', 'Dona Zefa professora, aposentada criou a biblioteca.'], '"Professora aposentada" é um aposto, que explica "dona Zefa". O aposto vem isolado por vírgulas antes e depois.'),
    q('Regência', 'Assinale a frase em que a regência do verbo "preferir" está de acordo com a norma-padrão.', 'Prefiro café a chá.', ['Prefiro café do que chá.', 'Prefiro mais café que chá.', 'Prefiro café que chá.', 'Prefiro café de chá.'], '"Preferir" pede a preposição "a": preferir uma coisa a outra. Não se usa "do que" nem "que" com esse verbo.'),
  ],
  // ---------- simulado 8 ----------
  [
    q('Ideia principal', 'Qual é a ideia central do texto sobre a bicicleta do avô?', 'Alguns objetos guardados valem mais pela memória que despertam do que pela utilidade.', ['Bicicletas antigas são mais resistentes que as modernas.', 'Andar de bicicleta faz bem para o joelho dos idosos.', 'O avô se mudou porque não tinha mais espaço para a bicicleta.', 'A limpeza semanal é a melhor forma de conservar um objeto.'], 'O avô diz que a bicicleta "não é para andar, é para lembrar", e o narrador conclui que há objetos que servem "menos ao presente do que à memória".', BICICLETA),
    q('Sentido contextual', 'Na fala "Não é para andar, é para lembrar", o avô quer dizer que a bicicleta:', 'tem valor afetivo, porque guarda lembranças de momentos importantes.', ['está quebrada e não pode mais ser usada.', 'deve ser vendida para ajudar a família.', 'serve apenas como enfeite para a garagem.', 'precisa ser consertada antes de ser usada.'], 'Logo depois, o narrador lista momentos vividos com a bicicleta (o namoro, a escola do filho, a chuva). Ela vale pelas lembranças.', BICICLETA),
    q('Classes de palavras', 'No trecho "ele a limpava toda sexta-feira", a palavra "a" é:', 'pronome oblíquo, que retoma "a bicicleta".', ['artigo definido, que acompanha um substantivo.', 'preposição, que liga duas palavras.', 'conjunção, que liga duas orações.', 'advérbio, que indica tempo.'], 'O "a" está antes do verbo "limpava" e substitui "a bicicleta", o objeto limpo. Por isso é pronome (oblíquo), e não artigo.', BICICLETA),
    q('Termos da oração', 'Em "Ele passou o pano no banco", o termo "o pano" exerce a função de:', 'objeto direto.', ['sujeito.', 'objeto indireto.', 'predicativo do sujeito.', 'adjunto adnominal.'], 'Quem passa, passa algo: "o pano" completa o verbo sem preposição, e é objeto direto. "No banco" indica o lugar.', BICICLETA),
    q('Gêneros e sequências', 'O texto "A bicicleta do meu avô" é predominantemente:', 'narrativo, pois conta fatos e traz um narrador, personagens e passagem do tempo.', ['injuntivo, pois dá ordens ao leitor.', 'argumentativo, pois defende uma tese com dados.', 'expositivo, pois explica um conceito científico.', 'descritivo, pois só apresenta características de um objeto.'], 'Há narrador em primeira pessoa, diálogo, ações no passado e um desfecho. Predomina a sequência narrativa.', BICICLETA),
    q('Figuras de linguagem', 'No verso "A maré chega devagar, beija a areia e vai embora", ocorre:', 'personificação, pois uma ação humana é atribuída à maré.', ['ironia, pois se diz o contrário do que se pensa.', 'antítese, pois se opõem duas ideias contrárias.', 'hipérbole, pois há exagero.', 'pleonasmo, pois se repete uma ideia já expressa.'], '"Beijar" é ação humana. Ao atribuí-la à maré, o poeta personifica o mar.', MARE),
    q('Linguagem literária', 'Quais pares de palavras rimam no poema?', 'devagar e lugar; embora e hora.', ['maré e areia; embora e saudade.', 'devagar e embora; lugar e hora.', 'chega e conchas; vai e hora.', 'areia e conchas; lugar e saudade.'], 'Rima é a repetição de sons no fim dos versos: "devagar" com "lugar" e "embora" com "hora".', MARE),
    q('Crase', 'Assinale a frase em que o uso do acento indicativo de crase está correto.', 'Entregamos o convite às alunas do sétimo ano.', ['Entregamos o convite à alunos do sétimo ano.', 'Começamos à estudar para a prova.', 'Falei à ela sobre o projeto.', 'Ficamos frente à frente com o diretor.'], '"Entregar a" + "as alunas" = "às alunas". Não há crase antes de palavra masculina, de verbo, de pronome pessoal nem em expressões com palavra repetida.'),
    q('Homonímia e paronímia', 'Assinale a frase em que "mau" e "mal" estão empregados corretamente.', 'Ele acordou de mau humor porque dormiu mal.', ['Ele acordou de mal humor porque dormiu mau.', 'Ele acordou de mau humor porque dormiu mau.', 'Ele acordou de mal humor porque dormiu mal.', 'Dormiu mau e, por isso, estava de mal humor.'], '"Mau" é o contrário de "bom" (adjetivo: mau humor). "Mal" é o contrário de "bem" (advérbio: dormiu mal).'),
    q('Variedades da língua', 'A mensagem "vc vai na festa? bora junto" é adequada a qual situação?', 'A uma conversa informal entre amigos, em aplicativo de mensagens.', ['A um requerimento enviado à diretoria da escola.', 'A um ofício dirigido à prefeitura.', 'A um discurso de formatura diante dos convidados.', 'A uma carta de apresentação para uma vaga de emprego.'], 'Abreviações ("vc") e expressões coloquiais ("bora") são adequadas a contextos informais. Textos formais pedem a norma-padrão.'),
  ],
];
