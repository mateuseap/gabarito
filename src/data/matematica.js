// Math questions for the ETE-PE 2027 syllabus (edital item 12.2).
// Each one is written with its own numbers so the answer key is computed, not typed.
// `topico` matches an edital topic so the results screen can say what to review.

const q = (topico, enunciado, certa, erradas, explicacao) => ({ topico, enunciado, certa: String(certa), erradas: erradas.map(String), explicacao });

export const MATEMATICA = [
  // ---------- simulado 1 ----------
  [
    q('Quatro operações', 'Uma excursão da escola custa R$ 1.260,00 e será dividida igualmente entre 28 alunos. Quanto cada aluno vai pagar?', 'R$ 45,00', ['R$ 40,00', 'R$ 42,00', 'R$ 48,00', 'R$ 54,00'], '1260 ÷ 28 = 45.'),
    q('Frações', 'Ana leu 2/5 de um livro no sábado e 1/3 no domingo. Que fração do livro ela já leu?', '11/15', ['3/8', '3/15', '2/15', '13/15'], '2/5 + 1/3 = 6/15 + 5/15 = 11/15.'),
    q('Porcentagem', 'Um tênis de R$ 240,00 está com 15% de desconto. Qual é o preço com desconto?', 'R$ 204,00', ['R$ 36,00', 'R$ 210,00', 'R$ 225,00', 'R$ 196,00'], '15% de 240 = 36. 240 − 36 = 204.'),
    q('Regra de três simples', 'Para fazer 3 bolos, Dona Cida usa 750 g de farinha. Quantos gramas ela usa para fazer 5 bolos iguais?', '1.250 g', ['1.050 g', '1.150 g', '1.500 g', '2.250 g'], '750 ÷ 3 = 250 g por bolo. 250 × 5 = 1.250 g.'),
    q('Equações do 1º grau', 'Qual é o valor de x na equação 3x − 7 = 2x + 5?', '12', ['−2', '2', '−12', '6'], '3x − 2x = 5 + 7, então x = 12.'),
    q('Potenciação', 'Qual é o valor da expressão 2⁵ − 3² + 10⁰?', '24', ['22', '23', '25', '32'], '2⁵ = 32, 3² = 9, 10⁰ = 1. 32 − 9 + 1 = 24.'),
    q('Médias', 'Nas três provas do bimestre, João tirou 6,0, 7,5 e 9,0. Qual é a média aritmética das notas dele?', '7,5', ['7,0', '7,2', '8,0', '22,5'], '(6 + 7,5 + 9) ÷ 3 = 22,5 ÷ 3 = 7,5.'),
    q('Ângulos', 'Dois ângulos são complementares e um deles mede 35°. Quanto mede o outro?', '55°', ['45°', '65°', '145°', '325°'], 'Complementares somam 90°. 90° − 35° = 55°.'),
    q('Triângulos', 'Em um triângulo, dois ângulos internos medem 48° e 67°. Quanto mede o terceiro?', '65°', ['55°', '75°', '115°', '245°'], 'A soma dos ângulos internos é 180°. 180° − 48° − 67° = 65°.'),
    q('Sistemas de medidas', 'Um terreno retangular tem 12 m de frente e 25 m de fundo. Qual é a sua área?', '300 m²', ['37 m²', '74 m²', '150 m²', '3.000 m²'], 'Área do retângulo = 12 × 25 = 300 m².'),
  ],
  // ---------- simulado 2 ----------
  [
    q('Números decimais', 'Pedro comprou 2,5 kg de carne a R$ 38,40 o quilo. Quanto ele pagou?', 'R$ 96,00', ['R$ 76,80', 'R$ 86,40', 'R$ 92,00', 'R$ 98,40'], '2,5 × 38,40 = 96,00.'),
    q('Razão e proporção', 'Numa turma, a razão entre meninos e meninas é 3 para 4. Se há 16 meninas, quantos meninos há?', '12', ['9', '11', '13', '21'], '3/4 = x/16, então x = 3 × 16 ÷ 4 = 12.'),
    q('Divisão proporcional', 'Dois sócios dividem um lucro de R$ 9.000,00 em partes diretamente proporcionais a 2 e 3. Quanto recebe quem tem a parte maior?', 'R$ 5.400,00', ['R$ 3.600,00', 'R$ 4.500,00', 'R$ 6.000,00', 'R$ 6.750,00'], '2 + 3 = 5 partes. 9000 ÷ 5 = 1800. 3 × 1800 = 5400.'),
    q('Porcentagem', 'O preço de um caderno subiu de R$ 20,00 para R$ 23,00. De quantos por cento foi o aumento?', '15%', ['3%', '13%', '23%', '30%'], 'Aumento de 3 sobre 20: 3 ÷ 20 = 0,15 = 15%.'),
    q('Raiz quadrada', 'Qual é o valor de √144 + √81 − √49?', '14', ['12', '16', '19', '28'], '√144 = 12, √81 = 9, √49 = 7. 12 + 9 − 7 = 14.'),
    q('Produtos notáveis', 'Desenvolvendo (x + 5)², obtemos:', 'x² + 10x + 25', ['x² + 25', 'x² + 5x + 25', 'x² + 10x + 10', '2x + 10'], '(a + b)² = a² + 2ab + b². Aqui: x² + 2·5·x + 25.'),
    q('Sistemas lineares', 'A soma de dois números é 30 e a diferença entre eles é 8. Qual é o maior número?', '19', ['11', '15', '18', '22'], 'x + y = 30 e x − y = 8. Somando: 2x = 38, x = 19.'),
    q('Polígonos', 'Qual é a soma dos ângulos internos de um hexágono?', '720°', ['360°', '540°', '900°', '1.080°'], 'Soma = (n − 2) × 180°. Para n = 6: 4 × 180° = 720°.'),
    q('Regra de três composta', '4 pedreiros constroem um muro em 6 dias. Em quantos dias 8 pedreiros, no mesmo ritmo, constroem 2 muros iguais?', '6 dias', ['3 dias', '4 dias', '9 dias', '12 dias'], 'Dobrar o trabalho dobra o tempo (12 dias); dobrar os pedreiros corta pela metade: 12 ÷ 2 = 6.'),
    q('Sistemas de medidas', 'Uma caixa d’água tem formato de cubo com 2 m de aresta. Quantos litros ela comporta? (1 m³ = 1.000 L)', '8.000 L', ['800 L', '4.000 L', '6.000 L', '12.000 L'], 'Volume = 2 × 2 × 2 = 8 m³ = 8.000 L.'),
  ],
  // ---------- simulado 3 ----------
  [
    q('Expressões numéricas', 'Qual é o resultado de 48 ÷ (6 − 2) × 3 + 5?', '41', ['9', '17', '35', '53'], 'Parênteses: 6 − 2 = 4. Depois 48 ÷ 4 = 12, 12 × 3 = 36, 36 + 5 = 41.'),
    q('Frações', 'Uma pizza foi cortada em 8 pedaços. Lucas comeu 3 e Bia comeu 2. Que fração da pizza sobrou?', '3/8', ['1/8', '2/8', '5/8', '3/5'], 'Comeram 5 de 8 pedaços. Sobraram 8 − 5 = 3 pedaços: 3/8.'),
    q('Médias', 'Numa prova, a parte teórica tem peso 2 e a prática tem peso 3. Uma aluna tirou 6 na teórica e 8 na prática. Qual é a média ponderada?', '7,2', ['7,0', '7,4', '7,5', '14,0'], '(6 × 2 + 8 × 3) ÷ (2 + 3) = (12 + 24) ÷ 5 = 36 ÷ 5 = 7,2.'),
    q('Polinômios', 'Qual é o valor numérico de 2x² − 3x + 1 para x = 3?', '10', ['4', '7', '13', '28'], '2 · 9 − 3 · 3 + 1 = 18 − 9 + 1 = 10.'),
    q('Fatoração', 'A forma fatorada de x² − 49 é:', '(x + 7)(x − 7)', ['(x − 7)²', '(x + 7)²', 'x(x − 49)', '(x − 49)(x + 1)'], 'Diferença de quadrados: a² − b² = (a + b)(a − b), com b = 7.'),
    q('Equações do 1º grau', 'O triplo de um número, diminuído de 4, é igual a 26. Qual é esse número?', '10', ['7', '8', '9', '11'], '3x − 4 = 26, então 3x = 30 e x = 10.'),
    q('Porcentagem', 'Numa escola de 800 alunos, 35% fazem o curso técnico de Nutrição. Quantos alunos fazem esse curso?', '280', ['35', '235', '300', '320'], '35% de 800 = 0,35 × 800 = 280.'),
    q('Ângulos', 'Dois ângulos são suplementares. Um mede o dobro do outro. Quanto mede o maior?', '120°', ['60°', '90°', '100°', '135°'], 'x + 2x = 180°, então x = 60° e o maior é 2x = 120°.'),
    q('Semelhança de triângulos', 'Um poste projeta uma sombra de 6 m no mesmo instante em que uma pessoa de 1,5 m projeta uma sombra de 2 m. Qual é a altura do poste?', '4,5 m', ['3 m', '4 m', '6 m', '8 m'], 'Triângulos semelhantes: 1,5/2 = h/6, então h = 6 × 1,5 ÷ 2 = 4,5 m.'),
    q('Divisão proporcional', 'R$ 600,00 serão divididos entre duas pessoas em partes inversamente proporcionais a 2 e 3. Quanto recebe quem tem o número 2?', 'R$ 360,00', ['R$ 200,00', 'R$ 240,00', 'R$ 300,00', 'R$ 400,00'], 'Inversamente a 2 e 3 = diretamente a 1/2 e 1/3, ou 3 e 2. 600 ÷ 5 = 120. 3 × 120 = 360.'),
  ],
  // ---------- simulado 4 ----------
  [
    q('Quatro operações', 'Um ônibus sai com 42 passageiros. No primeiro ponto descem 15 e sobem 9. No segundo, descem 12 e sobem 20. Quantos passageiros seguem viagem?', '44', ['36', '40', '42', '48'], '42 − 15 + 9 = 36. 36 − 12 + 20 = 44.'),
    q('Números decimais', 'Qual é o resultado de 3,6 ÷ 0,12?', '30', ['0,3', '3', '0,03', '300'], '3,6 ÷ 0,12 = 360 ÷ 12 = 30.'),
    q('Porcentagem', 'Um salário de R$ 1.500,00 teve aumento de 8%. Qual é o novo salário?', 'R$ 1.620,00', ['R$ 1.508,00', 'R$ 1.580,00', 'R$ 1.600,00', 'R$ 1.680,00'], '8% de 1500 = 120. 1500 + 120 = 1620.'),
    q('Razão e proporção', 'Num mapa, 1 cm representa 5 km. Duas cidades estão a 7,4 cm de distância no mapa. Qual é a distância real?', '37 km', ['12,4 km', '35 km', '37,5 km', '74 km'], '7,4 × 5 = 37 km.'),
    q('Equações do 1º grau', 'Resolva: 2(x − 3) = x + 4.', 'x = 10', ['x = 1', 'x = 2', 'x = 7', 'x = −10'], '2x − 6 = x + 4, então x = 10.'),
    q('Radiciação', 'Qual é o valor de √50, aproximado para uma casa decimal?', '7,1', ['6,9', '7,0', '7,5', '25,0'], '7² = 49 e 7,1² = 50,41. Então √50 ≈ 7,1.'),
    q('Médias', 'A média aritmética de 5 números é 12. Se retirarmos o número 20, qual é a média dos 4 que sobram?', '10', ['8', '11', '12', '13'], 'Soma dos 5 = 60. Sem o 20, a soma é 40. 40 ÷ 4 = 10.'),
    q('Polígonos', 'Quantas diagonais tem um pentágono?', '5', ['2', '3', '10', '15'], 'd = n(n − 3)/2 = 5 · 2 / 2 = 5.'),
    q('Triângulos', 'Num triângulo isósceles, o ângulo do vértice mede 40°. Quanto mede cada um dos ângulos da base?', '70°', ['40°', '50°', '60°', '140°'], 'Os ângulos da base são iguais: (180° − 40°) ÷ 2 = 70°.'),
    q('Sistemas de medidas', 'Quantos centímetros quadrados há em 1,5 m²?', '15.000 cm²', ['150 cm²', '1.500 cm²', '150.000 cm²', '15 cm²'], '1 m² = 10.000 cm². 1,5 × 10.000 = 15.000 cm².'),
  ],
  // ---------- simulado 5 ----------
  [
    q('Frações', 'Qual é o resultado de 3/4 ÷ 3/8?', '2', ['1/2', '9/32', '3/2', '6'], 'Dividir por uma fração é multiplicar pelo inverso: 3/4 × 8/3 = 24/12 = 2.'),
    q('Expressões numéricas', 'Qual é o valor de (−3)² − 2 · (−4) + 5?', '22', ['−4', '6', '8', '12'], '(−3)² = 9. −2 · (−4) = +8. 9 + 8 + 5 = 22.'),
    q('Regra de três simples', 'Um carro faz 12 km com 1 litro de gasolina. Quantos litros ele gasta para percorrer 300 km?', '25 L', ['20 L', '24 L', '30 L', '36 L'], '300 ÷ 12 = 25 litros.'),
    q('Regra de três composta', '6 máquinas produzem 900 peças em 5 horas. Quantas peças 4 máquinas produzem em 8 horas, no mesmo ritmo?', '960', ['600', '720', '1.080', '1.200'], 'Cada máquina faz 900 ÷ 6 ÷ 5 = 30 peças por hora. 4 × 8 × 30 = 960.'),
    q('Porcentagem', 'Depois de um desconto de 20%, uma blusa passou a custar R$ 64,00. Qual era o preço original?', 'R$ 80,00', ['R$ 76,80', 'R$ 77,00', 'R$ 84,00', 'R$ 128,00'], 'R$ 64 corresponde a 80% do preço. 64 ÷ 0,8 = 80.'),
    q('Produtos notáveis', 'Qual é o desenvolvimento de (2x − 3)²?', '4x² − 12x + 9', ['4x² − 9', '4x² + 9', '2x² − 12x + 9', '4x² − 6x + 9'], '(a − b)² = a² − 2ab + b² = 4x² − 2 · 2x · 3 + 9.'),
    q('Sistemas lineares', 'Numa lanchonete, 2 sucos e 1 sanduíche custam R$ 17,00; 1 suco e 2 sanduíches custam R$ 22,00. Quanto custa um sanduíche?', 'R$ 9,00', ['R$ 4,00', 'R$ 5,00', 'R$ 8,00', 'R$ 13,00'], '2s + x = 17 e s + 2x = 22. Multiplicando a 2ª por 2: 2s + 4x = 44. Subtraindo: 3x = 27, x = 9.'),
    q('Ângulos', 'Quanto mede o ângulo formado pelos ponteiros de um relógio às 3h em ponto?', '90°', ['30°', '45°', '60°', '120°'], 'Cada hora do relógio corresponde a 360° ÷ 12 = 30°. De 12 a 3 são 3 × 30° = 90°.'),
    q('Cevianas', 'Num triângulo, o segmento que liga um vértice ao ponto médio do lado oposto chama-se:', 'mediana.', ['altura.', 'bissetriz.', 'mediatriz.', 'diagonal.'], 'Mediana vai do vértice ao ponto médio do lado oposto. Altura é perpendicular ao lado; bissetriz divide o ângulo ao meio.'),
    q('Potenciação', 'Qual é o valor de 2³ · 2⁴ ÷ 2⁵?', '4', ['2', '8', '16', '32'], 'Mesma base: some e subtraia expoentes. 3 + 4 − 5 = 2, e 2² = 4.'),
  ],
  // ---------- simulado 6 ----------
  [
    q('Quatro operações', 'Uma caixa tem 24 ovos. Uma padaria usa 9 dúzias por dia. Quantas caixas ela gasta em uma semana de 6 dias de trabalho?', '27', ['18', '24', '36', '54'], '9 dúzias = 108 ovos por dia. 108 × 6 = 648. 648 ÷ 24 = 27 caixas.'),
    q('Números decimais', 'Ordene do menor para o maior: 0,5; 0,45; 0,405; 0,54.', '0,405 < 0,45 < 0,5 < 0,54', ['0,5 < 0,45 < 0,405 < 0,54', '0,45 < 0,405 < 0,5 < 0,54', '0,405 < 0,5 < 0,45 < 0,54', '0,54 < 0,5 < 0,45 < 0,405'], 'Com três casas: 0,405; 0,450; 0,500; 0,540.'),
    q('Divisão proporcional', 'Três irmãos de 8, 10 e 12 anos vão dividir R$ 450,00 em partes diretamente proporcionais às idades. Quanto recebe o mais velho?', 'R$ 180,00', ['R$ 120,00', 'R$ 150,00', 'R$ 160,00', 'R$ 200,00'], '8 + 10 + 12 = 30. 450 ÷ 30 = 15. 12 × 15 = 180.'),
    q('Médias', 'Qual é a média geométrica entre 4 e 9?', '6', ['5', '6,5', '13', '36'], 'Média geométrica = √(4 · 9) = √36 = 6.'),
    q('Polinômios', 'Qual é o resultado de (3x² + 2x − 1) + (x² − 5x + 4)?', '4x² − 3x + 3', ['4x² + 3x + 3', '3x² − 3x + 3', '4x² − 7x + 5', '2x² + 7x − 5'], 'Some os termos semelhantes: 3x² + x² = 4x²; 2x − 5x = −3x; −1 + 4 = 3.'),
    q('Fatoração', 'A forma fatorada de x² + 6x + 9 é:', '(x + 3)²', ['(x − 3)²', '(x + 3)(x − 3)', 'x(x + 6) + 9', '(x + 9)(x + 1)'], 'É trinômio quadrado perfeito: x² + 2 · 3 · x + 3² = (x + 3)².'),
    q('Equações do 1º grau', 'Mariana tem o dobro da idade de Pedro. Juntos, eles têm 36 anos. Quantos anos tem Mariana?', '24', ['12', '18', '20', '27'], 'Pedro = x, Mariana = 2x. 3x = 36, x = 12. Mariana tem 24.'),
    q('Polígonos', 'Quanto mede cada ângulo interno de um octógono regular?', '135°', ['108°', '120°', '144°', '1.080°'], 'Soma = (8 − 2) × 180° = 1080°. 1080° ÷ 8 = 135°.'),
    q('Lei angular de Tales', 'Num triângulo, um ângulo externo mede 110° e um dos ângulos internos não adjacentes a ele mede 50°. Quanto mede o outro ângulo interno não adjacente?', '60°', ['40°', '50°', '70°', '130°'], 'O ângulo externo é igual à soma dos dois internos não adjacentes: 110° − 50° = 60°.'),
    q('Sistemas de medidas', 'Uma garrafa tem 1,5 L de suco. Quantos copos de 250 mL dá para encher?', '6', ['4', '5', '7', '60'], '1,5 L = 1500 mL. 1500 ÷ 250 = 6.'),
  ],
  // ---------- simulado 7 ----------
  [
    q('Quatro operações', 'Uma papelaria vendeu 3 caixas de lápis com 48 unidades cada e 5 pacotes com 36 lápis cada. Quantos lápis foram vendidos ao todo?', '324', ['288', '334', '384', '180'], '3 × 48 = 144 e 5 × 36 = 180. 144 + 180 = 324.'),
    q('Frações', 'Dos 36 alunos de uma turma, 5/9 gostam de futebol. Quantos alunos não gostam de futebol?', '16', ['20', '4', '31', '18'], '5/9 de 36 = 20 alunos gostam. 36 − 20 = 16 não gostam.'),
    q('Porcentagem', 'O preço de um livro subiu de R$ 40,00 para R$ 46,00. Qual foi o aumento percentual?', '15%', ['6%', '13%', '14%', '20%'], 'Aumento = 46 − 40 = 6. A taxa se calcula sobre o preço antigo: 6 ÷ 40 = 0,15 = 15%.'),
    q('Razão e proporção', 'Em um mapa, 3 cm representam 45 km. Dois municípios estão a 7 cm de distância no mapa. Qual é a distância real entre eles?', '105 km', ['95 km', '112 km', '135 km', '315 km'], 'Cada centímetro vale 45 ÷ 3 = 15 km. 7 × 15 = 105 km.'),
    q('Regra de três composta', 'Cinco máquinas iguais produzem 600 peças em 4 horas. Quantas peças 8 dessas máquinas produzem em 3 horas?', '720', ['640', '900', '960', '1.280'], 'Uma máquina produz 600 ÷ (5 × 4) = 30 peças por hora. 8 máquinas em 3 horas: 8 × 3 × 30 = 720.'),
    q('Equações do 1º grau', 'Qual é o valor de x na equação 3(x − 4) = 2x + 5?', '17', ['7', '9', '−7', '1'], '3x − 12 = 2x + 5, então 3x − 2x = 5 + 12 e x = 17.'),
    q('Sistemas lineares', 'Em um estacionamento há carros (4 rodas) e motos (2 rodas), num total de 25 veículos e 70 rodas. Quantos são os carros?', '10', ['15', '20', '12', '5'], 'c + m = 25 e 4c + 2m = 70. Multiplicando a primeira por 2: 2c + 2m = 50. Subtraindo: 2c = 20, c = 10 (e m = 15).'),
    q('Triângulos', 'Em um triângulo retângulo, os catetos medem 8 cm e 15 cm. Quanto mede a hipotenusa?', '17 cm', ['23 cm', '13 cm', '21 cm', '12 cm'], 'Pelo teorema de Pitágoras: h² = 8² + 15² = 64 + 225 = 289, logo h = 17.'),
    q('Médias', 'A média aritmética de cinco números é 12. Quatro deles somam 47. Qual é o quinto número?', '13', ['12', '14', '11', '15'], 'A soma dos cinco é 5 × 12 = 60. O quinto é 60 − 47 = 13.'),
    q('Sistemas de medidas', 'Uma caixa-d\'água tem formato de bloco retangular com 2 m de comprimento, 1,5 m de largura e 1 m de altura. Quantos litros cabem nela quando está cheia?', '3.000 L', ['300 L', '30 L', '4.500 L', '30.000 L'], 'Volume = 2 × 1,5 × 1 = 3 m³. Como 1 m³ = 1.000 L, cabem 3.000 L.'),
  ],
  // ---------- simulado 8 ----------
  [
    q('Expressões numéricas', 'Qual é o valor de 36 ÷ 4 + 3 · (8 − 5)² − 10?', '26', ['36', '8', '98', '14'], 'Parênteses: 8 − 5 = 3. Potência: 3² = 9. Multiplicação e divisão: 36 ÷ 4 = 9 e 3 · 9 = 27. Depois: 9 + 27 − 10 = 26.'),
    q('Números decimais', 'Joana comprou 2,5 kg de arroz a R$ 4,80 o quilo e pagou com uma nota de R$ 20,00. Quanto recebeu de troco?', 'R$ 8,00', ['R$ 7,50', 'R$ 9,00', 'R$ 12,00', 'R$ 8,40'], '2,5 × 4,80 = 12,00. Troco: 20,00 − 12,00 = 8,00.'),
    q('Frações', 'Uma receita usa 3/4 de xícara de açúcar. Luís quer fazer só 2/3 dessa receita. Quanto de açúcar ele vai usar?', '1/2 de xícara', ['5/12 de xícara', '9/8 de xícara', '1/4 de xícara', '2/3 de xícara'], '2/3 de 3/4 = (2 × 3) ÷ (3 × 4) = 6/12 = 1/2.'),
    q('Porcentagem', 'Um produto de R$ 80,00 recebeu um desconto de 20% e, depois, um acréscimo de 20% sobre o novo preço. Qual é o preço final?', 'R$ 76,80', ['R$ 80,00', 'R$ 96,00', 'R$ 64,00', 'R$ 78,40'], 'Com 20% de desconto: 80 × 0,8 = 64. Com 20% de acréscimo sobre 64: 64 × 1,2 = 76,80. Os percentuais incidem sobre bases diferentes e não se anulam.'),
    q('Divisão proporcional', 'Três sócios investiram R$ 2.000,00, R$ 3.000,00 e R$ 5.000,00 e vão dividir um lucro de R$ 8.000,00 em partes proporcionais ao valor investido. Quanto recebe quem investiu R$ 3.000,00?', 'R$ 2.400,00', ['R$ 1.600,00', 'R$ 2.000,00', 'R$ 3.000,00', 'R$ 4.000,00'], 'A soma dos investimentos é 10.000. Cada real investido rende 8.000 ÷ 10.000 = 0,80. 3.000 × 0,80 = 2.400.'),
    q('Produtos notáveis', 'Qual é o desenvolvimento de (2x + 3)²?', '4x² + 12x + 9', ['4x² + 9', '2x² + 6x + 9', '4x² + 6x + 9', '4x² + 12x + 3'], '(a + b)² = a² + 2ab + b². Com a = 2x e b = 3: 4x² + 2 · 2x · 3 + 9 = 4x² + 12x + 9.'),
    q('Polígonos', 'Quantas diagonais tem um decágono (polígono de 10 lados)?', '35', ['20', '30', '45', '70'], 'd = n(n − 3) ÷ 2 = 10 · 7 ÷ 2 = 35.'),
    q('Ângulos', 'Dois ângulos são complementares, e um deles é o dobro do outro. Quanto mede o maior?', '60°', ['30°', '45°', '120°', '150°'], 'Complementares somam 90°. x + 2x = 90°, então x = 30° e o maior mede 2x = 60°.'),
    q('Raiz quadrada', 'Qual é o valor de √196 − √81?', '5', ['7', '13', '23', '√115'], '√196 = 14 e √81 = 9. 14 − 9 = 5. Não se pode escrever √(196 − 81): a raiz não se distribui sobre a subtração, então calcula-se cada raiz antes.'),
    q('Médias', 'A média das notas das 4 primeiras provas de Rita foi 7,5. Na quinta prova, ela tirou 9,0. Qual é a média das cinco provas?', '7,8', ['8,25', '7,5', '8,0', '7,2'], 'Soma das quatro: 4 × 7,5 = 30. Com a quinta: 30 + 9 = 39. Média: 39 ÷ 5 = 7,8.'),
  ],
  // ---------- simulado 9 ----------
  [
    q('Semelhança de triângulos', 'Uma rampa reta de acesso a uma escola do Recife tem 15 m de comprimento e, no final, está 1,2 m acima do chão. A que altura do chão está uma pessoa que já percorreu 5 m da rampa?', '0,40 m', ['0,80 m', '0,60 m', '0,24 m', '0,20 m'], 'Os triângulos formados pela rampa são semelhantes: h/1,2 = 5/15, então h = 0,40 m. O valor 0,80 m é o que ainda falta subir.'),
    q('Porcentagem', 'Depois de um aumento de 12%, a mensalidade de uma academia de Petrolina passou a ser de R$ 84,00. Qual era a mensalidade antes do aumento?', 'R$ 75,00', ['R$ 73,92', 'R$ 72,00', 'R$ 94,08', 'R$ 96,00'], 'R$ 84,00 são 112% do valor antigo: 84 ÷ 1,12 = 75. Tirar 12% de 84 usa a base errada.'),
    q('Frações', 'A cisterna de uma casa em Garanhuns estava com 5/6 de sua capacidade. A família consumiu 2/5 da água que havia nela. Que fração da capacidade total ainda resta?', '1/2', ['13/30', '1/3', '3/5', '11/15'], 'Sobram 3/5 da água que havia: 3/5 de 5/6 = 1/2. Fazer 5/6 − 2/5 trata o consumo como fração da capacidade.'),
    q('Potenciação', 'Qual é o resultado de (3a²b)³?', '27a⁶b³', ['9a⁶b³', '3a⁶b³', '27a⁵b³', '27a⁶b'], 'O expoente 3 vale para todos os fatores: 3³ = 27, (a²)³ = a⁶ e b³.'),
    q('Radiciação', 'Qual é o valor de √72 − √18 + √8?', '5√2', ['√62', '7√2', '11√2', '3√2'], '√72 = 6√2, √18 = 3√2 e √8 = 2√2. Então 6√2 − 3√2 + 2√2 = 5√2.'),
    q('Cevianas', 'No triângulo ABC, o ângulo A mede 80° e o ângulo B mede 60°. O segmento AD é a bissetriz do ângulo A, com D no lado BC. Quanto mede o ângulo ADC?', '100°', ['80°', '40°', '70°', '140°'], 'A bissetriz divide A em dois ângulos de 40°. ADC é externo ao triângulo ABD: 60° + 40° = 100°.'),
    q('Médias', 'Em uma turma de Olinda, as 20 meninas tiveram média 7,5 em uma prova e os 30 meninos tiveram média 6,5. Qual foi a média da turma inteira?', '6,9', ['7,0', '7,1', '7,2', '14,0'], 'É preciso ponderar pela quantidade: (20 × 7,5 + 30 × 6,5) ÷ 50 = 345 ÷ 50 = 6,9.'),
    q('Sistemas de medidas', 'Um vendedor de Olinda preparou 12 L de caldo de cana e vende cada copo de 300 mL por R$ 3,50. Quanto ele arrecada se vender todo o caldo?', 'R$ 140,00', ['R$ 42,00', 'R$ 105,00', 'R$ 126,00', 'R$ 1.400,00'], '12 L = 12.000 mL, o que dá 12.000 ÷ 300 = 40 copos. 40 × 3,50 = 140.'),
    q('Equações do 1º grau', 'Uma corrida de táxi em Caruaru custou R$ 38,00: uma taxa fixa de R$ 6,00 mais R$ 3,20 por quilômetro rodado. Quantos quilômetros teve a corrida?', '10 km', ['4 km', '11 km', '12 km', '13,75 km'], '6 + 3,2x = 38, então 3,2x = 32 e x = 10. A taxa fixa é subtraída antes de dividir.'),
    q('Fatoração', 'Qual é a forma completamente fatorada de 3x² − 12?', '3(x + 2)(x − 2)', ['3(x − 2)²', '3(x + 4)(x − 4)', '3(x + 2)²', '3x(x − 4)'], 'Coloca-se o 3 em evidência, 3(x² − 4), e depois fatora-se a diferença de quadrados.'),
  ],
  // ---------- simulado 10 ----------
  [
    q('Regra de três simples', 'No Sertão, um criador tem ração para alimentar 15 cabras durante 24 dias. Se o rebanho passar a ter 18 cabras, com o mesmo consumo por animal, quantos dias a ração vai durar?', '20 dias', ['28,8 dias', '21 dias', '27 dias', '18 dias'], 'Mais cabras, menos dias: grandezas inversas. 15 × 24 = 18 × d, então d = 20.'),
    q('Lei angular de Tales', 'Os ângulos internos de um triângulo medem x, x + 20° e 2x. Quanto mede o maior deles?', '80°', ['40°', '60°', '90°', '100°'], 'x + (x + 20°) + 2x = 180°, então x = 40°. Os ângulos são 40°, 60° e 80°.'),
    q('Semelhança de triângulos', 'Um triângulo tem lados de 6 cm, 8 cm e 10 cm. Um triângulo semelhante a ele tem perímetro de 60 cm. Quanto mede o maior lado desse segundo triângulo?', '25 cm', ['46 cm', '15 cm', '20 cm', '30 cm'], 'O perímetro do primeiro é 24 cm, e a razão de semelhança é 60 ÷ 24 = 2,5. O maior lado é 10 × 2,5 = 25 cm.'),
    q('Porcentagem', 'Uma vendedora de uma loja de Jaboatão recebe R$ 1.400,00 fixos mais 3% de comissão sobre o que vende. Quanto ela recebe em um mês em que vendeu R$ 12.000,00?', 'R$ 1.760,00', ['R$ 360,00', 'R$ 1.442,00', 'R$ 1.436,00', 'R$ 5.000,00'], 'A comissão é 3% de 12.000 = 360, que se soma ao fixo: 1.400 + 360 = 1.760.'),
    q('Raiz quadrada', 'Uma praça quadrada tem 225 m² de área. Ela será cercada em todo o contorno, deixando apenas uma entrada de 2 m sem cerca. Quantos metros de cerca serão usados?', '58 m', ['60 m', '13 m', '112,5 m', '223 m'], 'O lado é √225 = 15 m e o perímetro é 60 m. Tirando a entrada: 58 m.'),
    q('Polinômios', 'Qual é o resultado do produto (x + 3)(x − 5)?', 'x² − 2x − 15', ['x² + 2x − 15', 'x² − 15', 'x² − 8x − 15', 'x² − 2x + 15'], 'Distribuindo: x² − 5x + 3x − 15 = x² − 2x − 15.'),
    q('Médias', 'Em um campeonato de bairro no Recife, um time não fez gol em 3 partidas, 1 gol em 4 partidas, 2 gols em 2 partidas e 3 gols em 1 partida. Qual é a média de gols por partida?', '1,1', ['1,5', '2,5', '2,75', '1,57'], 'São 4 + 4 + 3 = 11 gols em 10 partidas: 1,1. As partidas sem gol também entram na conta.'),
    q('Frações', 'Severino gastou 1/4 do salário com aluguel e, depois, 2/5 do que sobrou com alimentação. Ainda ficaram R$ 630,00. Qual é o salário dele?', 'R$ 1.400,00', ['R$ 840,00', 'R$ 1.050,00', 'R$ 1.800,00', 'R$ 2.100,00'], 'Sobram 3/4 e, depois, 3/5 disso: 9/20 do salário. 630 ÷ 9 × 20 = 1.400.'),
    q('Cevianas', 'Um canteiro triangular tem 54 m² de área, e um de seus lados mede 12 m. Quanto mede a altura relativa a esse lado?', '9 m', ['4,5 m', '18 m', '21 m', '42 m'], 'Área = base × altura ÷ 2, então 54 = 12 × h ÷ 2 e h = 9 m.'),
    q('Sistemas de medidas', 'Um ônibus saiu do Recife às 13h47 e a viagem até o destino durou 2 h 35 min. A que horas ele chegou?', '16h22', ['15h22', '15h12', '16h32', '16h12'], '13h47 + 2 h = 15h47. Mais 35 min: 13 min completam 16h e restam 22 min.'),
  ],
  // ---------- simulado 11 ----------
  [
    q('Equações do 1º grau', 'Dona Lúcia tem 38 anos e seu filho tem 10. Daqui a quantos anos a idade dela será o triplo da idade do filho?', '4 anos', ['8 anos', '14 anos', '6 anos', '18 anos'], '38 + x = 3 × (10 + x), então 38 + x = 30 + 3x e x = 4. As duas idades aumentam.'),
    q('Potenciação', 'Em uma aula em Paulista, uma folha de papel foi dobrada ao meio 5 vezes seguidas. Quantas camadas de papel ficaram sobrepostas?', '32', ['10', '25', '16', '64'], 'Cada dobra multiplica as camadas por 2: 2⁵ = 32.'),
    q('Radiciação', 'Qual é o valor da soma da raiz cúbica de 64 com a raiz quarta de 81?', '7', ['13', '11', '17', '5'], 'A raiz cúbica de 64 é 4, pois 4³ = 64, e a raiz quarta de 81 é 3, pois 3⁴ = 81. A soma é 7.'),
    q('Porcentagem', 'Dos 250 ingressos de um forró em Gravatá, 180 foram vendidos. Que porcentagem dos ingressos não foi vendida?', '28%', ['72%', '70%', '18%', '38%'], 'Não vendidos: 250 − 180 = 70. A porcentagem é sobre o total: 70 ÷ 250 = 28%.'),
    q('Semelhança de triângulos', 'Um desenho retangular de 20 cm por 30 cm será ampliado, sem deformar, para um painel cujo lado menor mede 1,2 m. Qual será a área do painel?', '2,16 m²', ['0,36 m²', '1,44 m²', '1,80 m²', '21,6 m²'], 'A ampliação é de 120 ÷ 20 = 6 vezes, então o lado maior mede 1,8 m. A área é 1,2 × 1,8 = 2,16 m².'),
    q('Fatoração', 'Para x ≠ 3, a expressão (x² − 9) ÷ (x − 3) é igual a:', 'x + 3', ['x − 3', 'x + 9', 'x² − 3', 'x − 6'], 'x² − 9 = (x + 3)(x − 3). Cancelando o fator x − 3, fica x + 3.'),
    q('Regra de três simples', 'Um pedreiro assenta, em ritmo constante, 45 tijolos a cada 20 minutos. Quantos tijolos ele assenta em 3 horas?', '405', ['135', '270', '540', '900'], '3 horas são 180 minutos, ou 9 períodos de 20 minutos: 9 × 45 = 405.'),
    q('Sistemas de medidas', 'O piso de uma sala de 4 m por 3,5 m será coberto com cerâmicas quadradas de 50 cm de lado, vendidas em caixas com 8 peças. Sem contar perdas, quantas caixas são necessárias?', '7', ['2', '14', '28', '56'], 'A sala tem 14 m² e cada peça, 0,25 m²: são 56 peças, ou 56 ÷ 8 = 7 caixas.'),
    q('Médias', 'A média aritmética dos números x, x + 4 e x + 11 é 20. Qual é o valor de x?', '15', ['5', '45', '25', '20'], 'A soma é 3 × 20 = 60. Então 3x + 15 = 60 e x = 15.'),
    q('Lei angular de Tales', 'Em um terreno triangular, os ângulos internos em dois cantos medem 72° e 64°. Quanto mede o ângulo externo do terceiro canto?', '136°', ['44°', '108°', '116°', '316°'], 'O ângulo externo é a soma dos dois internos não adjacentes: 72° + 64° = 136°. Já 44° é o ângulo interno.'),
  ],
  // ---------- simulado 12 ----------
  [
    q('Porcentagem', 'Em uma escola de Camaragibe, 60% dos estudantes são meninas, e 25% das meninas participam do clube de robótica. Que porcentagem de todos os estudantes são meninas desse clube?', '15%', ['35%', '85%', '25%', '45%'], 'É uma porcentagem de outra: 25% de 60% = 0,25 × 0,60 = 15%.'),
    q('Frações', 'Qual é o valor de (1/2 + 1/3) ÷ (1 − 1/6)?', '1', ['25/36', '12/25', '5/6', '6/5'], '1/2 + 1/3 = 5/6 e 1 − 1/6 = 5/6. Um número dividido por ele mesmo dá 1.'),
    q('Equações do 1º grau', 'Na feira de Caruaru, Tiago comprou 3 camisas de mesmo preço e uma bolsa de R$ 35,00, pagando R$ 122,00 no total. Quanto custou cada camisa?', 'R$ 29,00', ['R$ 40,67', 'R$ 52,33', 'R$ 87,00', 'R$ 30,50'], '3x + 35 = 122, então 3x = 87 e x = 29.'),
    q('Raiz quadrada', 'Um terreno quadrado em Bezerros tem 130 m² de área. A medida do lado, em metros, está entre quais números inteiros consecutivos?', '11 e 12', ['10 e 11', '12 e 13', '13 e 14', '64 e 65'], '11² = 121 e 12² = 144. Como 130 está entre eles, √130 está entre 11 e 12.'),
    q('Polinômios', 'Sabendo que x = 2 é raiz do polinômio x² − kx + 6, qual é o valor de k?', '5', ['−5', '10', '1', '3'], 'Substituindo x por 2: 4 − 2k + 6 = 0, então k = 5.'),
    q('Cevianas', 'Um terreno triangular ABC tem AB = 9 m, AC = 12 m e BC = 14 m. Uma cerca liga A ao ponto médio M de BC. Qual é a diferença entre os perímetros dos terrenos ACM e ABM?', '3 m', ['0 m', '1,5 m', '5 m', '7 m'], 'AM é comum aos dois e BM = MC, pois AM é mediana. A diferença é AC − AB = 3 m.'),
    q('Semelhança de triângulos', 'Na armação triangular ABC de um telhado, uma viga DE, paralela à base BC, liga o ponto D, em AB, ao ponto E, em AC. Se AD = 4 m, DB = 6 m e DE = 5 m, quanto mede BC?', '12,5 m', ['7,5 m', '11 m', '2 m', '15 m'], 'ADE é semelhante a ABC e AB = 4 + 6 = 10 m. Então 5/BC = 4/10 e BC = 12,5 m. Usar DB no lugar de AB é o erro comum.'),
    q('Sistemas de medidas', 'Uma caminhonete pode levar até 1,2 tonelada. Ela já está carregada com 5 sacos de 25 kg de farinha. Quantos sacos inteiros de 60 kg de milho ainda podem ser colocados?', '17', ['15', '18', '19', '20'], 'Restam 1.200 − 125 = 1.075 kg, e 1.075 ÷ 60 dá pouco menos de 18. Cabem 17 sacos inteiros.'),
    q('Médias', 'O salário médio dos 4 funcionários de uma padaria era R$ 1.800,00. Depois da contratação de mais um, a média passou a ser R$ 1.900,00. Qual é o salário do novo funcionário?', 'R$ 2.300,00', ['R$ 1.900,00', 'R$ 2.000,00', 'R$ 1.850,00', 'R$ 2.200,00'], 'A folha passou de 4 × 1.800 = 7.200 para 5 × 1.900 = 9.500. A diferença é R$ 2.300,00.'),
    q('Regra de três simples', 'Uma torneira com defeito pinga 15 mL de água a cada 2 minutos. Mantido esse ritmo, quantos litros são desperdiçados em um dia inteiro?', '10,8 L', ['0,45 L', '1,08 L', '21,6 L', '43,2 L'], 'Um dia tem 1.440 minutos, ou 720 períodos de 2 minutos: 720 × 15 mL = 10.800 mL = 10,8 L.'),
  ],
];
