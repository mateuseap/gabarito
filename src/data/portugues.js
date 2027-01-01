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

const SIRENE = {
  titulo: 'Escola troca a sirene por música',
  corpo: `Desde a segunda-feira passada, ninguém mais pula da cadeira com a sirene da Escola Professora Iracema Lins, no povoado de Serra Miúda. O aparelho, instalado havia 22 anos, queimou durante uma tempestade. No lugar dele, 30 segundos de música anunciam a entrada, o recreio e a saída.

A ideia partiu do porteiro, Josenildo Barros, 51, que ligou a própria caixa de som no primeiro dia sem sirene. "Era só para quebrar o galho até o conserto", conta. O conserto foi orçado em R$ 900, e a direção preferiu comprar uma caixa nova.

Agora, cada turma escolhe a música por uma semana. O 9º ano estreou com um forró de sanfona; o 6º já avisou que quer tema de videogame. Nem todos gostaram: a professora de matemática, Célia Ramos, reclama que os alunos demoram mais a entrar, porque ficam dançando no corredor. A direção promete avaliar a experiência no fim do mês.`,
};

const TIRINHA = {
  titulo: 'Plano de estudos (tirinha descrita)',
  corpo: `Quadro 1: Nina, de pijama, cola um papel na parede do quarto. Nele se lê: "Plano de estudos da Nina: acordar às 5h".

Quadro 2: O irmão, Caio, para na porta, lê o papel e pergunta: "E o que você vai estudar às 5h?".

Quadro 3: "Nada. Vou olhar a hora, ver que ainda dá para dormir mais e ficar feliz", responde Nina.

Quadro 4: Sem dizer uma palavra, Caio pega uma caneta e escreve o próprio nome ao lado do nome da irmã.`,
};

const AUDIO = {
  titulo: 'Contra o áudio de quatro minutos',
  corpo: `Quem manda um áudio de quatro minutos costuma dizer que é para economizar tempo. E economiza mesmo: o dele. Quem recebe precisa parar o que está fazendo, achar o fone e ouvir a história do ônibus, a do cachorro e a da tosse do vizinho até chegar ao que interessa, que quase sempre é um horário ou um endereço.

O texto escrito tem três vantagens simples: pode ser lido na sala de espera do dentista, pode ser consultado depois e obriga quem escreve a pensar antes no que quer dizer. Já um endereço perdido no terceiro minuto de uma gravação só aparece para quem ouve tudo de novo.

É verdade que a voz carrega coisas que a letra não alcança. Minha avó, que nunca se entendeu com o teclado, manda áudios ótimos, e eu não trocaria a risada dela por nenhuma figurinha. Para saudade, fofoca e parabéns, o áudio é imbatível. Para combinar a hora do trabalho de geografia, escreva.`,
};

const LAJE = {
  titulo: 'Na laje (poema)',
  corpo: `Meu pai subiu na laje
pra consertar a antena.
Consertou foi a noite:
desceu falando em estrelas.

Minha mãe, lá de baixo,
cobrava a novela.
Ele, de antena na mão,
pescava cometa.

A TV nunca ficou boa:
chuvisco, chuvisco, chiado.
Mas levamos a mesa pra laje,
e agora o jantar é estrelado.`,
};

const ACHADOS = {
  titulo: 'Achados e perdidos: última chamada',
  corpo: `A caixa de achados e perdidos da escola está cheia. Desde fevereiro, ela recebeu 14 garrafas de água, 9 casacos, 3 guarda-chuvas, 2 fones de ouvido, 1 violão sem cordas e 1 pé esquerdo de chuteira, número 38.

Se algum desses objetos é seu, procure a portaria até 12 de dezembro, das 7h às 12h, com um documento com foto. Para retirar os fones, é preciso também descrever o aparelho.

O que não for procurado até essa data será doado ao bazar da comunidade. A exceção é a chuteira: vamos esperar o dono do pé direito.`,
};

const TRAVE = {
  titulo: 'Trave de chinelo',
  corpo: `Na rua da minha infância, a trave era feita de dois chinelos. Isso resolvia a largura do gol e criava um problema: a altura. Como não existia travessão, toda bola alta virava julgamento.

"Foi por cima!", gritava o goleiro. "Foi na gaveta!", respondia o atacante, e a gaveta, é claro, nunca existiu. A discussão durava quase tanto quanto a partida. Valia testemunha, valia medir com o braço do goleiro, valia até chamar seu Dorival, que assistia a tudo do portão e decidia sempre a favor do time que estava perdendo.

Anos depois, vi pela televisão um juiz parar um jogo importante para consultar uma tela. Linhas coloridas, câmera lenta, três minutos de espera. No estádio, ninguém comemorava nem reclamava. Eu pensei em seu Dorival, que dava a sentença em dois segundos, sem tirar o palito da boca.`,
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
  // ---------- simulado 9 ----------
  [
    q('Gêneros e sequências', 'O texto sobre a sirene é uma notícia. Que característica desse gênero aparece logo no primeiro parágrafo?', 'As informações básicas do fato: o que, onde, quando e por quê.', ['A opinião do autor, defendida com argumentos contra a sirene.', 'As instruções para trocar a sirene, em ordem e no imperativo.', 'Os sentimentos do repórter, contados em primeira pessoa.', 'Um convite para que outras escolas também troquem a sirene.'], 'A notícia costuma abrir com o essencial: a sirene foi trocada por música (o quê), na escola de Serra Miúda (onde), desde segunda-feira (quando), porque o aparelho queimou (por quê).', SIRENE),
    q('Ideias secundárias', 'Segundo a notícia, a música começou a ser usada na escola:', 'como solução provisória, enquanto a sirene não era consertada.', ['por decisão da direção, que já queria se livrar da sirene.', 'a pedido do 9º ano, que queria ouvir forró no recreio.', 'por sugestão da professora de matemática, contra os atrasos.', 'como homenagem aos 22 anos de uso do aparelho antigo.'], 'O porteiro ligou a própria caixa de som "até o conserto". Só depois do orçamento a direção comprou uma caixa nova e a troca ficou.', SIRENE),
    q('Sentido contextual', 'Na fala do porteiro, a expressão "quebrar o galho" significa:', 'resolver um problema de modo improvisado.', ['estragar um aparelho que ainda funcionava.', 'atrapalhar o trabalho de outra pessoa.', 'fazer uma brincadeira com os alunos.', 'economizar o dinheiro da escola.'], 'É uma expressão figurada: ele arranjou uma saída temporária para a falta da sirene. Nada foi quebrado de verdade.', SIRENE),
    q('Polifonia', 'Ao reproduzir a fala do porteiro e registrar a reclamação da professora, a notícia:', 'apresenta mais de uma voz sobre o mesmo fato.', ['mostra que o repórter é contra a mudança.', 'deixa de informar e passa a contar uma ficção.', 'contradiz o que foi dito no primeiro parágrafo.', 'repete a mesma opinião com outras palavras.'], 'Polifonia é a presença de várias vozes em um texto. Aqui aparecem a de quem teve a ideia e a de quem vê um problema nela, sem que o repórter tome partido.', SIRENE),
    q('Concordância', 'No trecho "O aparelho, instalado havia 22 anos, queimou", a forma "havia" pode ser trocada, segundo a norma-padrão, por:', 'fazia.', ['faziam.', 'haviam.', 'existia.', 'tinham.'], 'Na indicação de tempo decorrido, "haver" e "fazer" são impessoais e ficam no singular, mesmo diante de "22 anos".', SIRENE),
    q('Formação de palavras', 'A palavra "entardecer" nasce de "tarde", com um prefixo e um sufixo acrescentados ao mesmo tempo. Qual palavra foi formada do mesmo modo?', 'Enriquecer.', ['Infelizmente.', 'Livraria.', 'Desleal.', 'Pontapé.'], 'É a derivação parassintética: tirando só o prefixo ou só o sufixo de "enriquecer", não sobra uma palavra. Em "infelizmente" sobra ("infeliz", "felizmente"), por isso o processo é outro.'),
    q('Termos da oração', 'Em qual frase a oração não tem sujeito?', 'Choveu a noite inteira no povoado.', ['Chegaram cedo os alunos do 6º ano.', 'Compramos uma caixa de som nova.', 'Quebraram a janela da secretaria.', 'Faltou energia na segunda-feira.'], 'Verbos que indicam fenômeno da natureza formam oração sem sujeito. Nas outras há sujeito: "os alunos", "nós" (oculto), indeterminado em "Quebraram" e "energia".'),
    q('Homonímia e paronímia', 'Complete, na ordem: "A ___ de cinema começa às 19h, na ___ infantil da biblioteca, graças à ___ do espaço pela prefeitura".', 'sessão, seção, cessão.', ['seção, sessão, cessão.', 'sessão, cessão, seção.', 'cessão, seção, sessão.', 'seção, cessão, sessão.'], '"Sessão" é o tempo de duração de uma atividade, "seção" é uma parte ou setor e "cessão" é o ato de ceder.'),
    q('Coordenação e subordinação', 'Qual alternativa mantém o sentido de "Como a sirene queimou, a escola passou a usar música"?', 'Já que a sirene queimou, a escola passou a usar música.', ['Embora a sirene tenha queimado, a escola passou a usar música.', 'Para que a sirene queimasse, a escola passou a usar música.', 'Antes que a sirene queimasse, a escola passou a usar música.', 'Caso a sirene queime, a escola passará a usar música.'], 'No início da frase, esse "como" indica causa, assim como "já que". Os outros conectivos indicam concessão, finalidade, tempo e condição.'),
    q('Pontuação', 'Compare: (1) "Os alunos que dançaram no corredor chegaram atrasados"; (2) "Os alunos, que dançaram no corredor, chegaram atrasados". Sobre o sentido das duas frases, é correto afirmar que:', 'em (1), fala-se só dos que dançaram; em (2), de todos os alunos.', ['em (1), fala-se de todos os alunos; em (2), só dos que dançaram.', 'em (1), dançar causou o atraso; em (2), o motivo foi outro.', 'em (2), há erro, pois as vírgulas separam o sujeito do verbo.', 'as duas dizem o mesmo, e as vírgulas só marcam uma pausa.'], 'Sem vírgulas, a oração restringe: fala de uma parte dos alunos. Com vírgulas, ela explica: todos os alunos de que se fala dançaram e se atrasaram.'),
  ],
  // ---------- simulado 10 ----------
  [
    q('Sentido contextual', 'O humor da tirinha vem, principalmente:', 'da resposta de Nina, que quer acordar cedo só para voltar a dormir.', ['do engano de Nina, que escreveu no papel um horário que não existe.', 'da bronca de Caio, que não quer ser acordado pela irmã tão cedo.', 'do cansaço de Nina, que passou a noite estudando e ficou de pijama.', 'da confusão de Caio, que não consegue entender a letra da irmã.'], 'O papel com o "Plano de estudos" faz o leitor esperar esforço, e a resposta quebra essa expectativa: o plano é só ter o prazer de dormir mais.', TIRINHA),
    q('Gêneros e sequências', 'No último quadro, a ação de Caio substitui uma fala. Com ela, o leitor entende que ele:', 'aprovou o plano e quer participar dele.', ['achou o plano cansativo e desistiu de ler.', 'ficou zangado com a resposta da irmã.', 'vai mostrar o papel aos pais dos dois.', 'quer corrigir um erro no texto do papel.'], 'Nas tirinhas, o desenho também conta a história. Ao pôr o nome ao lado do nome da irmã, Caio entra no plano sem precisar dizer isso.', TIRINHA),
    q('Ideia principal', 'Que opinião sobre as mensagens de áudio o autor defende?', 'O áudio é ótimo para o afeto, mas recado prático deve ser escrito.', ['O áudio deveria acabar, porque só faz as pessoas perderem tempo.', 'A escrita é melhor do que a voz em qualquer tipo de conversa.', 'As pessoas mais velhas deveriam aprender a usar o teclado.', 'O áudio é bom para dar endereços e horários com mais clareza.'], 'O texto critica o áudio longo para informações simples, mas o chama de "imbatível" para "saudade, fofoca e parabéns". A opinião não é contra todo áudio.', AUDIO),
    q('Referenciação', 'Em "E economiza mesmo: o dele", a expressão "o dele" deixa claro que:', 'quem grava poupa o próprio tempo e gasta o de quem ouve.', ['quem grava demora mais do que quem escreve o mesmo recado.', 'quem ouve também ganha tempo, porque não precisa ler.', 'quem grava e quem ouve economizam o mesmo tempo.', 'quem ouve só gasta tempo quando perde o fone.'], '"O dele" quer dizer "o tempo dele", de quem manda o áudio. A frase seguinte mostra o trabalho que sobra para quem recebe.', AUDIO),
    q('Argumentação', 'O último parágrafo começa com "É verdade que". Essa expressão serve para:', 'admitir um ponto a favor do áudio antes de concluir a defesa da escrita.', ['anunciar que o autor mudou de ideia e agora prefere os áudios longos.', 'apresentar uma pesquisa que comprova as vantagens do texto escrito.', 'reproduzir com as mesmas palavras uma mensagem enviada pela avó.', 'corrigir uma informação errada dada no começo do segundo parágrafo.'], 'Reconhecer o que o outro lado tem de certo deixa o argumento mais convincente. Logo depois, o autor volta à sua posição: "Para combinar a hora do trabalho de geografia, escreva".', AUDIO),
    q('Classes de palavras', 'Em "Conheço um rapaz que conserta rádios antigos", a palavra "que" é:', 'pronome relativo, pois retoma "um rapaz".', ['conjunção integrante, pois completa "conheço".', 'conjunção explicativa, pois equivale a "porque".', 'advérbio de intensidade, pois reforça "conserta".', 'pronome interrogativo, pois introduz uma pergunta.'], 'O "que" pode ser trocado por "o qual": "um rapaz, o qual conserta rádios". Ele retoma o substantivo anterior e liga as duas orações, como faz o pronome relativo.'),
    q('Regência', 'Em qual frase a preposição usada antes do pronome relativo está de acordo com a norma-padrão?', 'Este é o livro de que mais gosto.', ['Este é o livro em que mais gosto.', 'Esta é a amiga de quem mais confio.', 'Este é o filme com que assisti ontem.', 'Esta é a rua a que eu moro.'], 'A preposição é a que o verbo pede: gostar de, confiar em ("em quem confio"), assistir a ("a que assisti"), morar em ("em que moro").'),
    q('Homonímia e paronímia', 'Em qual frase a grafia de "porque", "por que", "porquê" ou "por quê" está correta?', 'Ninguém entendeu o porquê da confusão.', ['Ele não veio por que perdeu o ônibus.', 'A festa foi adiada, mas não sei porquê.', 'Ainda não sei porque a aula atrasou.', 'Você faltou ontem por quê estava doente?'], 'Com artigo, "porquê" é substantivo e equivale a "motivo". As outras pedem "porque perdeu", "não sei por quê", "não sei por que a aula atrasou" e "porque estava doente".'),
    q('Concordância', 'Em qual frase a palavra "meio" ou "meia" está empregada de acordo com a norma-padrão?', 'As portas da sala ficaram meio abertas.', ['Ela tomou meio xícara de café.', 'Comemos meio melancia no lanche.', 'A aula acaba ao meio-dia e meio.', 'O jogo durou duas horas e meio.'], 'Com o sentido de "um pouco", "meio" é advérbio e não varia. Com o sentido de "metade", concorda com o nome: "meia melancia", "meio-dia e meia (hora)".'),
    q('Figuras de linguagem', 'Em "Bebi dois copos", o recipiente aparece no lugar da bebida: é uma metonímia. Em qual frase ocorre a mesma figura?', 'Passei as férias lendo Graciliano Ramos.', ['A saudade bateu à porta de madrugada.', 'Já repeti esse aviso um milhão de vezes.', 'O tique-taque do relógio não me deixou dormir.', 'Seus olhos são dois faróis acesos.'], 'Na metonímia, um nome substitui outro com o qual tem relação próxima. Ninguém lê a pessoa, e sim os livros dela: o autor está no lugar da obra. As outras trazem personificação, hipérbole, onomatopeia e metáfora.'),
  ],
  // ---------- simulado 11 ----------
  [
    q('Sentido contextual', 'Os versos "Consertou foi a noite: / desceu falando em estrelas" sugerem que o pai:', 'não arrumou a antena, mas se encantou com o céu.', ['só terminou de arrumar a antena de madrugada.', 'desceu porque já estava escuro demais para trabalhar.', 'confundiu a luz da antena com a de uma estrela.', 'inventou uma desculpa para não ver a novela.'], 'O "foi" põe em destaque o que ele consertou no lugar da antena: a noite. Mais adiante, o poema confirma que "a imagem nunca ficou boa".', LAJE),
    q('Figuras de linguagem', 'Em "Ele, de antena na mão, / pescava cometa", há:', 'metáfora, que trata a antena como vara de pescar.', ['hipérbole, que exagera o número de cometas no céu.', 'onomatopeia, que imita o som da antena ao vento.', 'eufemismo, que suaviza uma notícia desagradável.', 'comparação, marcada no verso pelo conectivo "como".'], 'O pai procurando cometas é visto como alguém que pesca. A aproximação é direta, sem "como" ou "feito", por isso é metáfora, e não comparação.', LAJE),
    q('Linguagem literária', 'No verso "chuvisco, chuvisco, chiado", a repetição do som de "ch" ajuda a:', 'imitar o ruído da televisão mal sintonizada.', ['mostrar que chovia na hora do conserto.', 'sugerir o silêncio da família no jantar.', 'marcar a pressa do pai em descer da laje.', 'indicar o sono da mãe durante a novela.'], 'A repetição de um mesmo som consonantal chama-se aliteração. Aqui ela faz o leitor "ouvir" o chiado do aparelho.', LAJE),
    q('Polissemia', 'Em qual frase a palavra "chuvisco" tem sentido diferente do que tem no poema?', 'Um chuvisco molhou a roupa do varal.', ['Mexi no cabo, e o chuvisco da tela sumiu.', 'Com a antena torta, o canal era só chuvisco.', 'O chuvisco da imagem cansava os olhos.', 'Trocamos de canal por causa do chuvisco.'], 'Na frase do varal, "chuvisco" é chuva fina, o sentido mais comum da palavra. Nas outras, é o defeito que aparece na tela.', LAJE),
    q('Ideias secundárias', 'Uma aluna perdeu um casaco na escola em agosto. De acordo com o aviso, para recuperá-lo, ela deve ir:', 'à portaria, até 12 de dezembro, pela manhã, com documento com foto.', ['à portaria, até 12 de dezembro, à tarde, com documento com foto.', 'à portaria, depois de 12 de dezembro, com uma descrição do casaco.', 'à portaria, até 12 de dezembro, pela manhã, sem levar documento.', 'ao bazar da comunidade, até 12 de dezembro, com documento com foto.'], 'O aviso pede três coisas: o prazo (12 de dezembro), o horário (das 7h às 12h) e um documento com foto. A descrição só é exigida para os fones.', ACHADOS),
    q('Gêneros e sequências', 'Avisos costumam ser objetivos. Nesse, porém, a última frase cria humor porque:', 'trata um único pé de chuteira como um caso especial.', ['informa que a escola comprou o outro pé da chuteira.', 'mostra que a chuteira é o objeto mais caro da caixa.', 'conta que o dono da chuteira já passou pela portaria.', 'critica os alunos que jogam bola dentro da escola.'], 'Todos os objetos serão doados, menos um pé de chuteira sozinho, que não serve para ninguém sem o par. O tom sério para algo tão pequeno é que faz rir.', ACHADOS),
    q('Concordância', 'Em qual frase o verbo concorda com o sujeito, mesmo estando antes dele?', 'Sobraram três guarda-chuvas na caixa.', ['Ainda resta nove casacos sem dono.', 'Já apareceu os donos de duas garrafas.', 'Falta duas semanas para o fim do prazo.', 'Foi doado as roupas sem identificação.'], 'O sujeito "três guarda-chuvas" está depois do verbo, mas continua mandando na concordância. O certo nas outras seria "restam", "apareceram", "faltam" e "foram doadas".'),
    q('Crase', 'As frases abaixo foram escritas sem acento grave. Em qual delas ele é obrigatório?', 'A portaria abre as sete horas.', ['O plantão vai de segunda a sexta.', 'Ela começou a procurar o casaco.', 'Entreguei a ele a garrafa azul.', 'Voltamos a pé depois do jogo.'], 'Na indicação da hora em que algo acontece, usa-se crase: "às sete horas". Não há crase antes de verbo, de pronome pessoal, de palavra masculina ("pé") nem em "de segunda a sexta".'),
    q('Formação de palavras', 'Em qual par as duas palavras têm um prefixo com sentido de negação, como em "infeliz"?', 'ilegal e desonesto.', ['importar e incluir.', 'reler e refazer.', 'prever e pré-escolar.', 'subsolo e submarino.'], '"Ilegal" é não legal e "desonesto" é não honesto. Em "importar" e "incluir", o prefixo indica movimento para dentro, não negação.'),
    q('Intertextualidade', 'O goleiro de um time pequeno segurou o ataque do campeão, e o jornal do bairro o chamou de "o Davi que parou Golias". Com isso, o jornal fez:', 'alusão à história do pequeno que vence o gigante.', ['citação de uma frase dita pelo goleiro no jogo.', 'descrição exata da altura dos dois jogadores.', 'paródia que ridiculariza o goleiro do time pequeno.', 'resumo dos principais lances da partida.'], 'Alusão é a referência rápida a algo que o leitor já conhece, sem contar a história inteira. Aqui, o relato bíblico de Davi e Golias valoriza a façanha do goleiro.'),
  ],
  // ---------- simulado 12 ----------
  [
    q('Ideia principal', 'Ao lembrar seu Dorival no fim da crônica, o autor:', 'contrapõe a decisão simples da rua à demora da tecnologia.', ['defende que os jogos de rua também tenham juiz e câmeras.', 'prova que a tecnologia erra mais do que os juízes de rua.', 'lamenta que seu Dorival não tenha sido um juiz profissional.', 'explica como montar uma trave segura com dois chinelos.'], 'De um lado, linhas coloridas e "três minutos de espera"; do outro, seu Dorival, que resolvia "em dois segundos". O humor está no contraste, e o texto não afirma que a tecnologia erre.', TRAVE),
    q('Ideias secundárias', 'O trecho "decidia sempre a favor do time que estava perdendo" permite concluir que seu Dorival:', 'queria equilibrar o jogo, mais do que dizer se foi gol.', ['enxergava mal do portão e, por isso, errava os lances.', 'torcia para um dos times e ajudava sempre o mesmo.', 'ouvia as testemunhas dos dois lados antes de decidir.', 'não entendia as regras e dava respostas por sorteio.'], 'Se ele ajudava "sempre" quem perdia, o critério era o placar, e não o lance. Também não era torcida por um time, pois o time que perde pode mudar.', TRAVE),
    q('Denotação e conotação', 'Na fala do atacante, "Foi na gaveta!" quer dizer que a bola entrou:', 'no canto alto do gol.', ['entre as pernas do goleiro.', 'rente ao chão, perto do chinelo.', 'no quintal de um dos vizinhos.', 'depois do fim da partida.'], 'Na linguagem do futebol, "gaveta" é o ângulo formado pela trave e pelo travessão. Por isso o narrador brinca que ela "nunca tinha existido": não havia travessão.', TRAVE),
    q('Linguagem literária', 'Em "Valia testemunha, valia medir com o braço do goleiro, valia até chamar seu Dorival", a repetição de "valia":', 'dá ritmo à frase e reforça que, na discussão, valia tudo.', ['mostra que as três ações aconteciam ao mesmo tempo.', 'corrige uma informação errada dada na frase anterior.', 'indica que o narrador não se lembra bem daquela época.', 'marca a mudança da infância para a vida adulta do autor.'], 'Repetir a mesma palavra no início de cada parte é um recurso de estilo (anáfora). Ele vai somando os argumentos da discussão até chegar ao mais inesperado.', TRAVE),
    q('Classes de palavras', 'As formas verbais "gritava", "respondia" e "durava", no segundo parágrafo, indicam fatos que:', 'se repetiam no passado.', ['aconteceram uma única vez.', 'ocorrem na hora em que se fala.', 'ainda vão acontecer.', 'dependem de uma condição.'], 'O pretérito imperfeito do indicativo mostra o que era habitual no passado. Para um fato único e concluído, o autor usa o pretérito perfeito: "vi", "pensei".', TRAVE),
    q('Paráfrase', 'Parafrasear é dizer o mesmo com outras palavras. Qual é a paráfrase de "Nem todo mundo que chega cedo consegue lugar"?', 'Há quem chegue cedo e fique sem lugar.', ['Ninguém que chega cedo consegue lugar.', 'Quem chega tarde nunca consegue lugar.', 'Só consegue lugar quem chega cedo.', 'Todos os que chegam cedo conseguem lugar.'], '"Nem todo" nega o "todo", mas não chega a "ninguém": alguns conseguem, outros não. A frase original também não diz nada sobre quem chega tarde.'),
    q('Coerência', 'Qual frase é incoerente, porque uma parte contradiz a outra?', 'Nunca andei de avião, mas durmo bem em todos os meus voos.', ['Tenho medo de avião, mas viajo sempre que é preciso.', 'Gosto muito de praia, embora ainda não saiba nadar.', 'Moro longe da escola, então acordo antes das cinco.', 'Perdi o ônibus e, mesmo assim, cheguei na hora.'], 'Quem nunca andou de avião não pode dormir nos próprios voos. Nas outras há contraste ou consequência, mas os dois fatos podem ser verdadeiros juntos.'),
    q('Variedades da língua', 'A mesma raiz é chamada de "macaxeira" em Pernambuco, "aipim" no Rio de Janeiro e "mandioca" em São Paulo. Isso mostra que:', 'o vocabulário varia de uma região para outra.', ['apenas um dos três nomes é português correto.', 'cada estado brasileiro tem uma língua própria.', 'o nome usado por mais pessoas é o mais correto.', 'a fala de uma região é mais rica que a das outras.'], 'É a variação regional: a língua é a mesma, e os nomes mudam conforme o lugar. Nenhum deles é mais certo do que os outros.'),
    q('Regência', 'Em qual frase a preposição pedida pelo nome (regência nominal) está de acordo com a norma-padrão?', 'A diretora foi favorável ao nosso pedido.', ['A diretora foi contrária com o nosso pedido.', 'A turma tem necessidade por mais tempo.', 'O aluno estava consciente com o próprio erro.', 'A nova regra é incompatível ao regulamento.'], 'Cada nome pede a sua preposição: favorável a, contrário a, necessidade de, consciente de, incompatível com.'),
    q('Pontuação', 'Em "Eu escolhi o gol; meu irmão, o ataque", a vírgula foi usada para:', 'indicar a omissão do verbo "escolheu".', ['separar um vocativo do resto da frase.', 'isolar um aposto que explica "irmão".', 'separar os itens de uma enumeração.', 'marcar um adjunto adverbial deslocado.'], 'A frase completa seria "meu irmão escolheu o ataque". A vírgula ocupa o lugar do verbo, que o leitor recupera da primeira parte.'),
  ],
];
