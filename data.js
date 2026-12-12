/* C++ do Zero — dados do curso.
   Semanas 1, 2 e 3 completas. Semanas 4 a 12: estrutura (título + objetivo).
   Todo o texto em português do Brasil, linguagem simples.
   Regra pedagógica: o enunciado do exercício NUNCA traz o código pronto.
   A solução só aparece no botão "Ver solução" do app. */
const CURSO = {
  titulo: "C++ do Zero até a Unreal Engine 5",
  subtitulo: "Do zero absoluto até programar jogos na Unreal Engine 5 — 45 a 60 minutos por dia, 6 dias por semana.",
  ritmo: "5 dias de lição + 1 dia de revisão, prova e mini projeto por semana. 1 dia de descanso.",
  semanas: [
  {
    n: 1, titulo: "Seu primeiro programa",
    subtitulo: "Instalar tudo e fazer o computador dizer olá",
    objetivo: "No fim desta semana você instala o Visual Studio, cria seu primeiro projeto em C++ e faz um programa que escreve mensagens na tela — e entende cada linha dele.",
    erros: [
      "Esquecer o ponto e vírgula (;) no fim da linha. Quase todo comando em C++ termina com ;",
      "Escrever cout sem o std:: na frente. Sem std::cout (ou sem o using), o compilador não sabe o que é cout.",
      "Esquecer o #include <iostream> no topo. Sem ele, o programa não conhece o cout.",
      "Fechar aspas errado: todo texto entre aspas precisa abrir e fechar com aspas duplas (\").",
      "Achar que errou tudo quando aparece uma lista enorme de erros. Quase sempre é um erro só causando vários — corrija o PRIMEIRO da lista e compile de novo."
    ],
    quiz: [
      { p: "Por que a Unreal Engine usa C++?", op: ["Porque C++ é muito rápido e dá controle total sobre o jogo", "Porque C++ é a linguagem mais fácil do mundo", "Porque a Unreal não aceita outra coisa", "Porque C++ não precisa ser compilado"], certa: 0, exp: "C++ é rápido e dá controle fino do computador — por isso a Unreal e muitos jogos grandes usam. Não é a mais fácil, mas é a que mais abre portas." },
      { p: "O que o compilador faz?", op: ["Traduz o seu código para algo que o computador executa", "Escreve o código por você", "Deixa o programa mais bonito", "Apaga erros sozinho"], certa: 0, exp: "O compilador lê o seu texto e o transforma em um programa executável. Se houver erro, ele avisa e não gera o programa." },
      { p: "Qual linha faz aparecer Oi na tela?", op: ["std::cout << \"Oi\";", "print(\"Oi\")", "Console.WriteLine(\"Oi\");", "echo Oi"], certa: 0, exp: "Em C++ a tela é o std::cout, e o << \"envia\" o texto para ela. As outras opções são de outras linguagens." },
      { p: "Onde o programa C++ começa a rodar?", op: ["Na função main", "Na primeira linha do arquivo, sempre", "No #include", "Em qualquer lugar"], certa: 0, exp: "Todo programa começa na função main. O que está dentro das chaves dela é executado de cima para baixo." },
      { p: "O que significa // em uma linha de código?", op: ["Comentário: o compilador ignora o resto da linha", "Dividir duas coisas", "Erro de digitação", "Terminar o programa"], certa: 0, exp: "// começa um comentário. É uma anotação para você mesma ler depois; o computador ignora." }
    ],
    mini: {
      titulo: "Mini projeto da Semana 1 — Programa de apresentação",
      descricao: "Um programa que se apresenta por você: escreve seu nome, o que você gosta e o que quer criar com jogos. É o seu primeiro programa de verdade, feito só com o que você aprendeu nesta semana.",
      passos: ["Crie um projeto novo no Visual Studio chamado Apresentacao.", "Escreva pelo menos 5 linhas com std::cout: nome, cidade, um gosto, um jogo favorito e o jogo que quer criar.", "Coloque um comentário // acima de cada grupo de linhas.", "Rode (Ctrl + F5) e confira a saída.", "Desafio: faça uma moldura com asteriscos em volta do texto."],
      pc: true,
      desafio: "Mostre o programa rodando para alguém e explique em voz alta o que cada linha faz."
    },
    licoes: [
      {
        id: "1.1", dia: 1, titulo: "O que é programar e por que C++", minutos: 45,
        objetivo: "Entender o que é um programa, o que é uma linguagem e por que você vai usar C++ para chegar na Unreal Engine.",
        aprendi: "Você sabe explicar com suas palavras o que é programar, o que o compilador faz e por que C++ é a linguagem da Unreal.",
        blocos: [
          { h: "Programar é dar passos em ordem", t: "Um programa é uma lista de instruções claras, em ordem, que o computador segue. Ele não adivinha nada: faz exatamente o que está escrito. É igual a uma receita de bolo — se faltar um passo, o bolo não sai." },
          { h: "A linguagem e o compilador", t: "O computador por dentro só entende números. A linguagem (C++) é um jeito de escrever mais perto do nosso. O compilador é o tradutor: ele lê o seu texto e produz um programa que o computador consegue executar. Em C++ o ciclo é sempre: escrever, compilar, executar." },
          { h: "Por que C++?", t: "A Unreal Engine 5 é feita em C++ e você programa o jogo nela com C++. Ele é muito rápido e dá controle total do computador. Também é uma linguagem difícil no começo — e tudo bem. Vamos devagar, com repetição, e sempre ligando com jogos." },
          { h: "E a Unreal 6 e o Verse?", t: "A Epic anunciou que a Unreal Engine 6 vai trazer uma linguagem nova chamada Verse para o gameplay, e a previsão do acesso antecipado é para o fim de 2027. Isso NÃO torna o C++ inútil: o que você aprende aqui (variáveis, decisões, laços, funções, classes) é a base de qualquer linguagem, inclusive o Verse. E a Unreal 5 com C++ é o que existe hoje para aprender e criar." }
        ],
        codigo: { titulo: "Um programa C++ de verdade (só para olhar)", texto: "#include <iostream>\n\nint main() {\n    std::cout << \"Olá, jogo!\" << std::endl;\n    return 0;\n}", obs: "Não precisa entender nada ainda. Nas próximas lições você vai ler esse código linha por linha." },
        exercicio: { titulo: "Exercício — escreva o seu \"programa\" em português", texto: "Antes de usar código, treine o raciocínio. Escreva no papel, em passos numerados, as instruções para fazer um suco de laranja, como se fosse para um robô que não sabe nada.", passos: ["Liste de 6 a 8 passos, em ordem.", "Releia cada passo e pergunte: um robô entenderia isso sem adivinhar?", "Troque a ordem de dois passos e veja como o resultado quebra."], pc: false },
        dica: "Seja chata de tão clara. \"Espremer a laranja\" já é um passo que o robô não entende: onde, com o quê?",
        solucao: { titulo: "Uma forma de resolver", texto: "1. Pegar 3 laranjas.\n2. Cortar cada laranja ao meio.\n3. Espremer cada metade sobre o copo.\n4. Retirar as sementes.\n5. Colocar gelo no copo.\n6. Servir.", nota: "O seu pode ser diferente. O importante é que cada passo seja concreto e a ordem faça sentido." },
        flashcards: [
          { p: "O que é um programa?", r: "Uma lista de instruções, em ordem, que o computador segue exatamente como escritas." },
          { p: "O que o compilador faz?", r: "Traduz o código que você escreveu em um programa que o computador executa." },
          { p: "Qual é o ciclo básico em C++?", r: "Escrever, compilar, executar." },
          { p: "Por que aprender C++ para jogos?", r: "A Unreal Engine usa C++, e ele é rápido e dá controle total sobre o computador." }
        ]
      },
      {
        id: "1.2", dia: 2, titulo: "Instalando o Visual Studio", minutos: 50,
        objetivo: "Instalar o Visual Studio 2022 Community com o pacote de C++ e entender a tela inicial.",
        aprendi: "Você tem o Visual Studio instalado com o pacote certo e sabe abrir um projeto novo.",
        blocos: [
          { h: "Por que o Visual Studio", t: "Para C++ no Windows, o Visual Studio é a ferramenta padrão — e é a mesma que a Unreal Engine 5 usa para compilar o seu código de jogo. Instalando ele agora, você já deixa o computador pronto para a Unreal depois. A versão gratuita se chama Community." },
          { h: "Baixando e instalando", t: "Procure por \"Visual Studio 2022 Community\" no site oficial da Microsoft e baixe o instalador. Ele abre uma tela de \"cargas de trabalho\". Marque Desenvolvimento para desktop com C++ (em inglês: Desktop development with C++). Sem essa caixa marcada, o C++ não funciona. A instalação é grande e demora — é normal." },
          { h: "Nada de VS Code por enquanto", t: "O VS Code é outro editor, mais leve, mas exige configuração extra para C++. Para quem está começando, o Visual Studio já vem pronto: compila, roda e mostra os erros. Use ele." },
          { h: "Se você ainda não tem o PC novo", t: "O Visual Studio roda em computadores bem simples. Você pode fazer as semanas de C++ puro (1 a 11) em qualquer PC com Windows. A placa de vídeo só faz diferença quando chegarmos na Unreal Engine, na semana 12." }
        ],
        codigo: { titulo: "O que você deve marcar no instalador", texto: "[x] Desenvolvimento para desktop com C++\n    (Desktop development with C++)\n\nDepois: botão Instalar.\nQuando terminar: abrir o Visual Studio 2022.", obs: "Nas semanas seguintes você usa sempre a opção Criar um novo projeto > Aplicativo de Console." },
        exercicio: { titulo: "Exercício — deixe tudo pronto", texto: "Instale o Visual Studio com o pacote de C++ e abra a tela inicial.", passos: ["Baixe o Visual Studio 2022 Community no site oficial.", "No instalador, marque Desenvolvimento para desktop com C++.", "Instale e abra o programa.", "Clique em Criar um novo projeto e procure por Aplicativo de Console (Console App) com C++."], pc: true },
        dica: "Se o Aplicativo de Console de C++ não aparece, abra o Visual Studio Installer de novo e confira se a caixa do C++ está marcada.",
        solucao: { titulo: "Como saber que deu certo", texto: "Na lista de modelos aparece \"Console App\" com a etiqueta C++ (Windows, Console).", nota: "Se não aparece, rode o Visual Studio Installer, clique em Modificar e marque o C++." },
        flashcards: [
          { p: "Qual pacote marcar no instalador do Visual Studio?", r: "Desenvolvimento para desktop com C++ (Desktop development with C++)." },
          { p: "Qual versão gratuita do Visual Studio usar?", r: "A Community." },
          { p: "Por que o Visual Studio também ajuda na Unreal?", r: "Porque a Unreal usa ele para compilar o seu código C++." }
        ]
      },
      {
        id: "1.3", dia: 3, titulo: "Hello World — seu primeiro programa", minutos: 50,
        objetivo: "Criar seu primeiro projeto, entender cada linha do arquivo principal e rodar o programa.",
        aprendi: "Você cria um projeto de console, escreve na tela com std::cout e explica o que cada linha faz.",
        blocos: [
          { h: "Criando o projeto", t: "No Visual Studio: Criar um novo projeto > Aplicativo de Console (C++) > nome OlaMundo > Criar. Ele abre um arquivo .cpp com um programa pronto de poucas linhas. Esse é o seu \"Olá, mundo\"." },
          { h: "Lendo linha por linha", t: "#include <iostream> traz para o programa as ferramentas de entrada e saída (cout é uma delas). int main() é a porta de entrada: todo programa C++ começa aqui. As chaves { } marcam o início e o fim do que a main faz. std::cout é a tela; o << envia o texto para ela; std::endl pula a linha. O ; termina cada comando. return 0; diz \"terminei sem problema\"." },
          { h: "O que é o std::", t: "std é um \"sobrenome\": significa biblioteca padrão do C++. Escrever std::cout é dizer \"o cout da biblioteca padrão\". É assim que você vai ver no código da Unreal também (mais ou menos), então vale se acostumar." },
          { h: "Rodando", t: "Aperte Ctrl + F5 (ou o botão verde sem depurar). Uma janela preta abre mostrando o texto. Se ela fechar rápido demais, rode com Ctrl + F5 — essa combinação mantém a janela aberta." }
        ],
        codigo: { titulo: "OlaMundo.cpp", texto: "#include <iostream>\n\nint main() {\n    std::cout << \"Olá, mundo!\" << std::endl;\n    return 0;\n}\n// #include = traz as ferramentas de entrada e saída\n// main = onde tudo começa\n// std::cout = a tela\n// << = envia para a tela\n// ; = fim do comando", obs: "O modelo do Visual Studio pode vir com algumas linhas extras (comentários). Pode apagar e deixar como acima." },
        exercicio: { titulo: "Exercício — faça o programa dizer outra coisa", texto: "Mude a mensagem do projeto OlaMundo, rode de novo e veja a sua frase na tela.", passos: ["Troque o texto entre aspas por uma frase sua, por exemplo seu nome.", "Rode com Ctrl + F5 e confira.", "Faça o programa escrever 3 linhas diferentes, uma embaixo da outra."], pc: true },
        dica: "Cada std::cout escreve uma frase. Quer 3 frases? Escreva 3 comandos, um por linha, cada um terminando com ;",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    std::cout << \"Olá! Eu sou a Ana.\" << std::endl;\n    std::cout << \"Estou aprendendo C++.\" << std::endl;\n    std::cout << \"Um dia vou criar meu jogo.\" << std::endl;\n    return 0;\n}", nota: "Suas frases podem ser diferentes. O importante: 3 comandos std::cout, cada um com << antes do texto e ; no fim." },
        flashcards: [
          { p: "Para que serve #include <iostream>?", r: "Traz as ferramentas para escrever na tela e ler do teclado." },
          { p: "O que é a função main?", r: "A porta de entrada: todo programa C++ começa a rodar por ela." },
          { p: "O que faz std::cout << \"Oi\";?", r: "Escreve Oi na tela." },
          { p: "Para que serve o ; no fim da linha?", r: "Diz ao C++ que o comando terminou." }
        ]
      },
      {
        id: "1.4", dia: 4, titulo: "Erros do compilador: seus novos amigos", minutos: 45,
        objetivo: "Entender a diferença entre compilar e executar, e aprender a ler uma mensagem de erro.",
        aprendi: "Você lê uma mensagem de erro, acha a linha com problema e corrige os erros mais comuns.",
        blocos: [
          { h: "Todo mundo erra o tempo todo", t: "Programadores profissionais veem erros todos os dias. Errar não é sinal de que você é ruim: é o jeito de aprender. O compilador é como um professor chato que revisa o seu texto antes de entregar." },
          { h: "Erro de compilação", t: "Se o código tem algo errado de escrita (faltou ;, nome errado, aspa aberta), o compilador não consegue traduzir. O programa nem abre. Aparece uma janela de Lista de Erros com a descrição e o número da linha. Dê dois cliques no erro e o Visual Studio leva você até a linha." },
          { h: "Como ler a mensagem", t: "As mensagens vêm em inglês e parecem assustadoras. Procure só duas coisas: o número da linha e as palavras-chave. \"expected ';'\" significa \"esperava um ;\". \"'cout' is not a member of 'std'\" quase sempre significa que faltou o #include <iostream>. Quando o erro aparece na linha seguinte à que você acha que está errada, olhe a linha de CIMA: o ; que faltou estava lá." },
          { h: "A regra de ouro: um erro por vez", t: "Às vezes aparecem 20 erros de uma vez. Quase sempre só o primeiro é real e os outros são consequência dele. Corrija o primeiro, compile de novo e veja a lista diminuir." }
        ],
        codigo: { titulo: "Programa com 3 erros (para você achar)", texto: "#include <iostream>\n\nint main() {\n    std::cout << \"Primeira linha\" << std::endl\n    std::cout << \"Segunda linha << std::endl;\n    std::cot << \"Terceira linha\" << std::endl;\n    return 0;\n}", obs: "Erros: falta ; na linha 4, aspas sem fechar na linha 5 e cot no lugar de cout na linha 6." },
        exercicio: { titulo: "Exercício — caça aos erros", texto: "Copie o programa com erros para o Visual Studio, tente compilar e corrija um erro de cada vez até o programa rodar.", passos: ["Copie o código da lição para um projeto novo.", "Compile (Ctrl + Shift + B) e olhe a Lista de Erros.", "Corrija só o primeiro erro e compile de novo.", "Repita até o programa rodar e mostrar as 3 linhas."], pc: true },
        dica: "Comece pelo erro mais acima na lista. Dê dois cliques nele para ir até a linha.",
        solucao: { titulo: "Programa corrigido", texto: "#include <iostream>\n\nint main() {\n    std::cout << \"Primeira linha\" << std::endl;\n    std::cout << \"Segunda linha\" << std::endl;\n    std::cout << \"Terceira linha\" << std::endl;\n    return 0;\n}", nota: "Foram 3 correções: o ; na linha 4, as aspas na linha 5 e cot virou cout na linha 6." },
        flashcards: [
          { p: "O que é um erro de compilação?", r: "Algo errado na escrita do código; o compilador não consegue traduzir e o programa nem abre." },
          { p: "Qual erro corrigir primeiro quando há muitos?", r: "O primeiro da lista: os outros costumam ser consequência dele." },
          { p: "\"expected ';'\" quer dizer o quê?", r: "O compilador esperava um ponto e vírgula; olhe a linha de cima também." },
          { p: "Como ir até a linha do erro no Visual Studio?", r: "Dar dois cliques no erro na Lista de Erros." }
        ]
      },
      {
        id: "1.5", dia: 5, titulo: "Várias linhas, comentários e caracteres especiais", minutos: 45,
        objetivo: "Escrever programas maiores, usar comentários e conhecer \\n, aspas dentro do texto e acentos.",
        aprendi: "Você organiza um programa com comentários, pula linhas de duas formas e mostra texto com aspas.",
        blocos: [
          { h: "Comentários", t: "Tudo depois de // até o fim da linha é ignorado pelo compilador. Use para explicar o que o código faz, para você mesma no futuro. Também dá para comentar várias linhas com /* ... */. Um bom comentário explica o porquê, não repete o que o código já diz." },
          { h: "Duas formas de pular linha", t: "std::endl pula a linha. O \\n dentro do texto também pula. Então std::cout << \"A\\nB\"; escreve A e B em linhas separadas. A diferença técnica (o endl também \"descarrega\" a saída) não importa agora; as duas servem." },
          { h: "Aspas dentro do texto", t: "Se você quer escrever uma frase que tem aspas, coloque uma barra antes: \\\". Exemplo: \"Ela disse: \\\"oi\\\"\". A barra invertida avisa \"este caractere é do texto, não o fim dele\". O \\t faz um espaço grande (tab)." },
          { h: "Acentos no console", t: "O console do Windows às vezes mostra acentos errados (ex.: olÃ¡). Não é erro seu. Se acontecer, não se preocupe agora: nos exercícios do app, os acentos importam pouco. Se quiser, escreva sem acento por enquanto." }
        ],
        codigo: { titulo: "Programa com comentários e caracteres especiais", texto: "#include <iostream>\n\nint main() {\n    // Título do jogo\n    std::cout << \"=== MEU JOGO ===\" << std::endl;\n\n    /* Menu inicial:\n       duas linhas em um único cout */\n    std::cout << \"1 - Jogar\\n2 - Sair\" << std::endl;\n\n    std::cout << \"Dica: digite \\\"1\\\" para começar.\" << std::endl;\n    return 0;\n}", obs: "Perceba como \\n deixa duas opções do menu em um único comando." },
        exercicio: { titulo: "Exercício — menu de jogo", texto: "Faça um programa que mostre um menu de jogo com título, 3 opções numeradas e uma frase de dica com aspas.", passos: ["Escreva um comentário acima de cada parte.", "Mostre o título do jogo.", "Mostre 3 opções, uma por linha.", "Mostre uma dica que contenha aspas no meio da frase."], pc: true },
        dica: "Use \\\" para as aspas dentro do texto e \\n (ou vários cout) para as opções.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    // Título\n    std::cout << \"=== AVENTURA ===\" << std::endl;\n\n    // Opções\n    std::cout << \"1 - Novo jogo\" << std::endl;\n    std::cout << \"2 - Continuar\" << std::endl;\n    std::cout << \"3 - Sair\" << std::endl;\n\n    // Dica\n    std::cout << \"Dica: digite \\\"1\\\" para começar.\" << std::endl;\n    return 0;\n}", nota: "Qualquer menu com título, 3 opções e a dica com aspas está certo." },
        flashcards: [
          { p: "Como se escreve um comentário de uma linha?", r: "Com // — tudo depois dele é ignorado." },
          { p: "O que o \\n faz dentro de um texto?", r: "Pula para a próxima linha." },
          { p: "Como escrever aspas dentro de um texto?", r: "Com uma barra antes: \\\"" },
          { p: "Para que servem os comentários?", r: "Para explicar o código a quem for ler depois, inclusive você mesma." }
        ]
      }
    ]
  },
  {
    n: 2, titulo: "Variáveis e tipos",
    subtitulo: "Guardar informação: números, letras e frases",
    objetivo: "No fim desta semana você guarda informações em variáveis, lê dados do teclado, faz contas e entende a diferença entre inteiro, decimal, texto e verdadeiro/falso.",
    erros: [
      "Usar uma variável sem declarar o tipo. Em C++ você precisa dizer o tipo: int vida = 100;",
      "Esquecer que a divisão de dois inteiros descarta a parte decimal: 7 / 2 dá 3, não 3.5.",
      "Misturar = (guardar um valor) com == (comparar dois valores).",
      "Usar uma variável sem dar valor inicial: ela fica com lixo da memória. Sempre inicie: int pontos = 0;",
      "Esquecer o std:: antes de string: o tipo certo é std::string, e precisa do #include <string>."
    ],
    quiz: [
      { p: "O que é uma variável?", op: ["Um espaço com nome que guarda um valor", "Um erro de digitação", "Um tipo de laço", "Um comentário"], certa: 0, exp: "Uma variável é como uma caixa com etiqueta: o nome é a etiqueta e o valor é o que está dentro." },
      { p: "Qual tipo guarda 3.14?", op: ["float ou double", "int", "bool", "char"], certa: 0, exp: "int só guarda números inteiros. Para decimais use float ou double." },
      { p: "O que 7 / 2 resulta quando os dois são int?", op: ["3", "3.5", "4", "2"], certa: 0, exp: "Divisão de inteiros descarta a parte decimal. 7 / 2 = 3. Para 3.5 pelo menos um deles precisa ser decimal (7.0 / 2)." },
      { p: "Qual linha declara corretamente a vida do jogador?", op: ["int vida = 100;", "vida int = 100;", "int vida == 100;", "int = vida 100;"], certa: 0, exp: "A ordem é: tipo, nome, = valor e ;." },
      { p: "O que o operador % faz?", op: ["Dá o resto da divisão", "Calcula porcentagem", "Divide", "Multiplica por 100"], certa: 0, exp: "% é o resto da divisão. 10 % 3 dá 1. É muito usado em jogos (ex.: saber se um número é par)." }
    ],
    mini: {
      titulo: "Mini projeto da Semana 2 — Ficha de personagem",
      descricao: "O programa pergunta o nome, a idade e a classe de um personagem, calcula pontos de vida (vida = 10 vezes o nível) e mostra a ficha completa.",
      passos: ["Pergunte o nome com std::getline.", "Pergunte o nível com std::cin.", "Calcule a vida (nível vezes 10) e o ataque (nível mais 5).", "Mostre a ficha completa formatada.", "Desafio: calcule também quantos pontos faltam para o próximo nível."],
      pc: true,
      desafio: "Crie uma variável para a taxa de crítico (decimal) e mostre o dano total com ela."
    },
    licoes: [
      {
        id: "2.1", dia: 1, titulo: "Variáveis: caixas com nome", minutos: 45,
        objetivo: "Criar variáveis inteiras e decimais, dar valor e mostrar na tela.",
        aprendi: "Você declara variáveis int, float e double, muda o valor delas e mostra o conteúdo com cout.",
        blocos: [
          { h: "A caixa com etiqueta", t: "Uma variável guarda um valor na memória. Ela tem três coisas: um tipo (o que pode guardar), um nome (a etiqueta) e um valor (o conteúdo). Em jogos tudo é variável: vida, pontos, posição, velocidade." },
          { h: "Declarar e dar valor", t: "int vida = 100; significa: crie uma caixa para número inteiro, chame de vida e coloque 100 nela. Depois você pode mudar: vida = 80; (sem repetir o int). O = em programação não é igualdade: significa \"guarde isto aí\"." },
          { h: "Inteiro ou decimal", t: "int guarda números inteiros (100, -5, 0). float e double guardam decimais (3.14). O double é mais preciso; o float é menor e muito usado em jogos (na Unreal, você verá float o tempo todo). Em float, escreve-se 3.5f com um f no fim." },
          { h: "Mostrando variáveis", t: "Para mostrar uma variável, coloque ela depois do << sem aspas: std::cout << vida << std::endl; Você pode misturar texto e variável: std::cout << \"Vida: \" << vida << std::endl; Aspas = texto literal; sem aspas = o valor da variável." }
        ],
        codigo: { titulo: "Variáveis básicas", texto: "#include <iostream>\n\nint main() {\n    int vida = 100;\n    float velocidade = 5.5f;\n    double pi = 3.14159;\n\n    std::cout << \"Vida: \" << vida << std::endl;\n    vida = 80;\n    std::cout << \"Vida agora: \" << vida << std::endl;\n    std::cout << \"Velocidade: \" << velocidade << std::endl;\n    std::cout << \"Pi: \" << pi << std::endl;\n    return 0;\n}", obs: "Perceba: o int só aparece quando a variável é criada. Para mudar, use só o nome." },
        exercicio: { titulo: "Exercício — status do personagem", texto: "Crie variáveis para o status de um personagem e mostre todas na tela.", passos: ["Crie int para vida e para nivel.", "Crie um float para a velocidade.", "Mostre cada uma com uma frase, por exemplo: \"Vida: 100\".", "Mude o valor da vida depois de mostrar e mostre de novo."], pc: true },
        dica: "Tipo, nome, = valor, ;. E para mostrar, o nome da variável vai sem aspas.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    int vida = 100;\n    int nivel = 1;\n    float velocidade = 4.5f;\n\n    std::cout << \"Vida: \" << vida << std::endl;\n    std::cout << \"Nivel: \" << nivel << std::endl;\n    std::cout << \"Velocidade: \" << velocidade << std::endl;\n\n    vida = 70;\n    std::cout << \"Depois do dano: \" << vida << std::endl;\n    return 0;\n}", nota: "Nomes de variável sem acento e sem espaço: nivel, não nível." },
        flashcards: [
          { p: "O que é uma variável?", r: "Um espaço na memória com nome, tipo e valor." },
          { p: "O que faz int vida = 100;?", r: "Cria uma variável inteira chamada vida com o valor 100." },
          { p: "Qual a diferença entre int e float?", r: "int guarda inteiros; float guarda números com casas decimais." },
          { p: "Como mostrar o valor de uma variável?", r: "std::cout << nome; — sem aspas em volta do nome." }
        ]
      },
      {
        id: "2.2", dia: 2, titulo: "bool, char e std::string", minutos: 50,
        objetivo: "Conhecer os tipos de verdadeiro/falso, letra e texto.",
        aprendi: "Você usa bool, char e std::string e sabe qual tipo escolher para cada informação.",
        blocos: [
          { h: "bool: verdadeiro ou falso", t: "bool guarda só duas coisas: true (verdadeiro) ou false (falso). Perfeito para perguntas de sim/não: bool estaVivo = true; bool temChave = false; O cout mostra 1 para true e 0 para false." },
          { h: "char: uma letra só", t: "char guarda um único caractere, entre aspas SIMPLES: char classe = 'M'; Aspas simples = uma letra. Aspas duplas = texto." },
          { h: "std::string: texto", t: "Para frases e nomes, use std::string, entre aspas duplas. Precisa do #include <string> no topo. std::string nome = \"Lia\"; Você pode juntar textos com +: nome + \" venceu\"." },
          { h: "Escolhendo o tipo", t: "Pergunte: o que vou guardar? Quantidade inteira = int. Medida com vírgula = float. Sim/não = bool. Uma letra = char. Nome ou frase = std::string. Escolher o tipo certo é metade do trabalho." }
        ],
        codigo: { titulo: "Quatro tipos juntos", texto: "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nome = \"Lia\";\n    char classe = 'M';\n    bool estaVivo = true;\n    int pontos = 250;\n\n    std::cout << nome << \" (classe \" << classe << \")\" << std::endl;\n    std::cout << \"Vivo? \" << estaVivo << std::endl;\n    std::cout << nome + \" tem \" << pontos << \" pontos\" << std::endl;\n    return 0;\n}", obs: "O resultado de estaVivo aparece como 1. É assim que o C++ mostra true." },
        exercicio: { titulo: "Exercício — inimigo do jogo", texto: "Descreva um inimigo usando os 4 tipos de variável.", passos: ["Um std::string para o nome do inimigo.", "Um char para a inicial do nome.", "Um bool para saber se é chefe.", "Um int para a vida. Mostre tudo na tela."], pc: true },
        dica: "Letra única usa aspas simples ('G'); o nome do inimigo usa aspas duplas.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nome = \"Goblin\";\n    char inicial = 'G';\n    bool ehChefe = false;\n    int vida = 30;\n\n    std::cout << \"Inimigo: \" << nome << std::endl;\n    std::cout << \"Inicial: \" << inicial << std::endl;\n    std::cout << \"Chefe? \" << ehChefe << std::endl;\n    std::cout << \"Vida: \" << vida << std::endl;\n    return 0;\n}", nota: "Se esquecer o #include <string>, alguns compiladores reclamam e outros não: sempre inclua." },
        flashcards: [
          { p: "Que valores um bool aceita?", r: "true ou false." },
          { p: "Aspas simples ou duplas para um char?", r: "Simples: 'A'." },
          { p: "Qual tipo guarda um nome ou frase?", r: "std::string (com #include <string>)." },
          { p: "O que o cout mostra para um bool verdadeiro?", r: "O número 1 (e 0 para falso)." }
        ]
      },
      {
        id: "2.3", dia: 3, titulo: "Lendo do teclado: cin e getline", minutos: 50,
        objetivo: "Fazer o programa perguntar e guardar a resposta da pessoa.",
        aprendi: "Você lê números com std::cin e textos com std::getline.",
        blocos: [
          { h: "Programa que conversa", t: "Até agora o programa só falava. Para ouvir, use std::cin. Ele espera a pessoa digitar e guarda o valor numa variável: std::cin >> idade; Repare que a seta aponta para o outro lado: cout << envia para a tela, cin >> recebe do teclado." },
          { h: "Sempre com uma pergunta antes", t: "A pessoa precisa saber o que digitar. Primeiro mostre uma pergunta com cout, depois leia com cin. A variável já precisa existir antes (declarada)." },
          { h: "Lendo texto com espaços", t: "O cin >> para de ler no primeiro espaço: \"Maria Clara\" viraria só \"Maria\". Para ler a linha inteira, use std::getline(std::cin, nome); Precisa do #include <string>." },
          { h: "A pegadinha do Enter", t: "Se você lê um número com cin e depois um texto com getline, o Enter que sobrou atrapalha: o getline lê uma linha vazia. A solução é limpar antes: std::cin.ignore(); entre os dois. Anote isso — pega todo mundo." }
        ],
        codigo: { titulo: "Perguntando e respondendo", texto: "#include <iostream>\n#include <string>\n\nint main() {\n    int idade;\n    std::cout << \"Qual a sua idade? \";\n    std::cin >> idade;\n    std::cin.ignore();\n\n    std::string nome;\n    std::cout << \"Qual o seu nome? \";\n    std::getline(std::cin, nome);\n\n    std::cout << \"Oi, \" << nome << \"! Idade: \" << idade << std::endl;\n    return 0;\n}", obs: "O std::cin.ignore(); remove o Enter que ficou depois do número." },
        exercicio: { titulo: "Exercício — cadastro de jogador", texto: "Faça o programa perguntar o nome do jogador e o nível dele e mostrar uma mensagem de boas-vindas.", passos: ["Pergunte o nível e leia com std::cin.", "Limpe o Enter com std::cin.ignore().", "Pergunte o nome e leia com std::getline.", "Mostre: Bem-vindo, NOME! Você está no nível N."], pc: true },
        dica: "Se o nome sair vazio, falta o std::cin.ignore(); entre a leitura do número e a do texto.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n#include <string>\n\nint main() {\n    int nivel;\n    std::cout << \"Nivel: \";\n    std::cin >> nivel;\n    std::cin.ignore();\n\n    std::string nome;\n    std::cout << \"Nome: \";\n    std::getline(std::cin, nome);\n\n    std::cout << \"Bem-vindo, \" << nome << \"! Voce esta no nivel \" << nivel << \".\" << std::endl;\n    return 0;\n}", nota: "Trocando a ordem (nome primeiro, número depois) nem precisaria do ignore." },
        flashcards: [
          { p: "Como ler um número do teclado?", r: "std::cin >> variavel;" },
          { p: "Como ler um texto com espaços?", r: "std::getline(std::cin, variavel);" },
          { p: "Qual a seta do cin e qual a do cout?", r: "cin usa >> (recebe); cout usa << (envia)." },
          { p: "Para que serve std::cin.ignore()?", r: "Remove o Enter que sobra depois de ler um número, antes de um getline." }
        ]
      },
      {
        id: "2.4", dia: 4, titulo: "Fazendo contas", minutos: 45,
        objetivo: "Usar +, -, *, /, % e entender a divisão de inteiros.",
        aprendi: "Você faz contas com variáveis, usa o resto da divisão e evita a pegadinha da divisão inteira.",
        blocos: [
          { h: "Os operadores", t: "+ soma, - subtrai, * multiplica, / divide, % dá o resto da divisão. Dá para guardar o resultado numa variável: int total = a + b; E há atalhos: pontos += 10; é o mesmo que pontos = pontos + 10; Também existem -=, *= e /=. E pontos++ soma 1." },
          { h: "Ordem das contas", t: "Como na escola: multiplicação e divisão antes de soma e subtração. Use parênteses para mandar: (2 + 3) * 4 dá 20; 2 + 3 * 4 dá 14." },
          { h: "A pegadinha: divisão de inteiros", t: "Quando os dois lados são int, o resultado é int e a parte decimal some: 7 / 2 dá 3. Para ter 3.5, pelo menos um lado precisa ser decimal: 7.0 / 2 ou usar float. Isso causa muito bug em jogos (barras de vida que ficam zeradas, por exemplo)." },
          { h: "O resto (%)", t: "10 % 3 dá 1, porque 10 = 3 × 3 + 1. Parece estranho, mas é muito útil: número % 2 é 0 se for par e 1 se for ímpar; e serve para fazer coisas acontecerem a cada N vezes." }
        ],
        codigo: { titulo: "Contas e a divisão inteira", texto: "#include <iostream>\n\nint main() {\n    int pontos = 100;\n    pontos += 25;\n    std::cout << \"Pontos: \" << pontos << std::endl;\n\n    std::cout << 7 / 2 << std::endl;      // 3\n    std::cout << 7.0 / 2 << std::endl;    // 3.5\n    std::cout << 10 % 3 << std::endl;     // 1\n\n    float vida = 30;\n    float vidaMax = 120;\n    std::cout << vida / vidaMax * 100 << \"%\" << std::endl;\n    return 0;\n}", obs: "Na barra de vida, se vida e vidaMax fossem int, a conta daria 0. Por isso são float." },
        exercicio: { titulo: "Exercício — loja do jogo", texto: "Calcule o preço total de uma compra e o troco, usando variáveis.", passos: ["Crie o preço de uma poção (int) e a quantidade comprada.", "Calcule o total.", "Crie uma variável com o dinheiro que a pessoa tem e calcule o troco.", "Calcule a média de dois valores com decimal e mostre."], pc: true },
        dica: "Para a média, divida a soma por 2.0 (decimal), não por 2.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    int preco = 15;\n    int quantidade = 4;\n    int total = preco * quantidade;\n    int dinheiro = 100;\n    int troco = dinheiro - total;\n\n    std::cout << \"Total: \" << total << std::endl;\n    std::cout << \"Troco: \" << troco << std::endl;\n\n    float a = 7;\n    float b = 8;\n    std::cout << \"Media: \" << (a + b) / 2 << std::endl;\n    return 0;\n}", nota: "Com a e b float, a divisão já fica decimal." },
        flashcards: [
          { p: "O que faz o operador %?", r: "Dá o resto da divisão." },
          { p: "Quanto é 7 / 2 com dois int?", r: "3 — a parte decimal é descartada." },
          { p: "O que faz pontos += 10;?", r: "Soma 10 à variável pontos." },
          { p: "Como obter 3.5 de 7 dividido por 2?", r: "Usar pelo menos um número decimal: 7.0 / 2." }
        ]
      },
      {
        id: "2.5", dia: 5, titulo: "Conversão de tipos, const e auto", minutos: 45,
        objetivo: "Converter entre tipos com static_cast e usar const e auto.",
        aprendi: "Você converte int em float com segurança, protege valores com const e usa auto com cuidado.",
        blocos: [
          { h: "Conversão (cast)", t: "Às vezes você tem um int e precisa de um float. A forma segura em C++ é static_cast<float>(valor). Exemplo: static_cast<float>(vida) / vidaMax dá o decimal certo mesmo com os dois int. É assim que você vai ver na Unreal." },
          { h: "const: valores que não mudam", t: "Se um valor nunca deve mudar, marque como const: const int VIDA_MAXIMA = 100; Se alguém tentar mudar, o compilador avisa. Você protege o seu código de erros bobos. Convenção: constantes em MAIÚSCULAS." },
          { h: "auto: o compilador descobre o tipo", t: "Com auto, o compilador descobre o tipo pelo valor: auto pontos = 10; vira int. Parece cômodo, mas para quem está começando é melhor escrever o tipo, pois você aprende e enxerga o que está acontecendo. Use auto quando for óbvio ou quando o tipo for enorme." },
          { h: "Nomes bons", t: "Nome de variável deve dizer o que ela guarda: vidaAtual é melhor que v. Sem espaços, sem acento, sem começar com número. Minúsculas e maiúsculas são diferentes: Vida e vida são variáveis diferentes." }
        ],
        codigo: { titulo: "Cast, const e auto", texto: "#include <iostream>\n\nint main() {\n    const int VIDA_MAXIMA = 120;\n    int vidaAtual = 30;\n\n    float porcentagem = static_cast<float>(vidaAtual) / VIDA_MAXIMA * 100;\n    std::cout << porcentagem << \"%\" << std::endl;\n\n    auto bonus = 2.5f;   // float\n    std::cout << \"Bonus: \" << bonus << std::endl;\n    return 0;\n}", obs: "Tente fazer VIDA_MAXIMA = 50; e veja o erro do compilador." },
        exercicio: { titulo: "Exercício — barra de vida", texto: "Calcule a porcentagem de vida de um personagem de forma correta.", passos: ["Crie uma constante para a vida máxima.", "Crie a vida atual como int.", "Calcule a porcentagem com static_cast<float>.", "Mostre o resultado com o símbolo %."], pc: true },
        dica: "Converta só um dos lados com static_cast<float>(...); o outro vira decimal sozinho.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    const int VIDA_MAX = 200;\n    int vida = 50;\n\n    float pct = static_cast<float>(vida) / VIDA_MAX * 100;\n    std::cout << \"Vida: \" << pct << \"%\" << std::endl;\n    return 0;\n}", nota: "O resultado deve ser 25%. Sem o static_cast, daria 0%." },
        flashcards: [
          { p: "Como converter um int para float com segurança?", r: "static_cast<float>(valor)" },
          { p: "Para que serve const?", r: "Para marcar um valor que não pode ser mudado." },
          { p: "O que o auto faz?", r: "Deixa o compilador descobrir o tipo pelo valor." },
          { p: "Vida e vida são a mesma variável?", r: "Não: maiúsculas e minúsculas são diferentes em C++." }
        ]
      }
    ]
  },
  {
    n: 3, titulo: "Decisões",
    subtitulo: "Fazer o programa escolher o que fazer",
    objetivo: "No fim desta semana seu programa toma decisões: compara valores, combina condições e escolhe caminhos diferentes com if, else e switch.",
    erros: [
      "Usar = no lugar de == na comparação. if (vida = 0) guarda 0 em vida; o certo é if (vida == 0).",
      "Esquecer os parênteses em volta da condição: o if sempre precisa de if (condicao).",
      "Colocar ; logo depois do if (...). Isso encerra o if e o bloco abaixo roda sempre.",
      "Esquecer o break no switch: sem ele, o código \"cai\" para o próximo case.",
      "Misturar && (e) com || (ou) sem parênteses. Use parênteses quando combinar vários."
    ],
    quiz: [
      { p: "Qual operador compara se dois valores são iguais?", op: ["==", "=", "=>", "!"], certa: 0, exp: "== compara. Um = só guarda um valor. Confundir os dois é o erro mais comum de quem começa." },
      { p: "O que if (a > 5 && b > 5) exige?", op: ["Os dois serem maiores que 5", "Pelo menos um ser maior que 5", "Os dois serem iguais", "Nenhum ser maior que 5"], certa: 0, exp: "&& significa E: as duas condições precisam ser verdadeiras." },
      { p: "Quando o else roda?", op: ["Quando a condição do if é falsa", "Sempre", "Quando a condição do if é verdadeira", "Nunca"], certa: 0, exp: "O else é o caminho alternativo: roda só quando o if não foi satisfeito." },
      { p: "O que ! faz em !estaVivo?", op: ["Inverte o valor: true vira false", "Multiplica", "Comenta a linha", "Cria uma variável"], certa: 0, exp: "! é o NÃO. Se estaVivo é true, !estaVivo é false." },
      { p: "Para que serve o break em um case?", op: ["Impede de continuar para o próximo case", "Encerra o programa", "Apaga a variável", "Volta ao início"], certa: 0, exp: "Sem break, o C++ continua executando os cases seguintes. Quase sempre você quer o break." }
    ],
    mini: {
      titulo: "Mini projeto da Semana 3 — Aventura de texto: a porta misteriosa",
      descricao: "Um mini jogo de escolhas: a pessoa chega a duas portas, escolhe uma, e dependendo da escolha (e de ter ou não uma chave) acontecem coisas diferentes. Termina com vitória ou derrota.",
      passos: ["Pergunte qual porta (1 ou 2) a pessoa escolhe.", "Pergunte se ela tem a chave (1 = sim, 2 = não).", "Use if/else para decidir o que acontece em cada combinação.", "Use switch para um menu final.", "Desafio: valide a entrada — se não for 1 nem 2, avise."],
      pc: true,
      desafio: "Adicione uma variável de vida e faça uma das portas tirar vida; se chegar a 0, o jogo acaba."
    },
    licoes: [
      {
        id: "3.1", dia: 1, titulo: "if e else: o programa escolhe", minutos: 45,
        objetivo: "Usar if e else para o programa seguir caminhos diferentes.",
        aprendi: "Você escreve um if com else e entende quando cada bloco roda.",
        blocos: [
          { h: "Uma pergunta, dois caminhos", t: "O if testa uma condição. Se for verdadeira, roda o bloco entre chaves. O else roda se for falsa. É a base de qualquer jogo: se a vida chegou a zero, game over; senão, continua." },
          { h: "Como se escreve", t: "if (condicao) { ... } else { ... } A condição vai entre parênteses. O código do caminho vai entre chaves. Não leva ; depois do parêntese. O else é opcional: você pode ter só um if." },
          { h: "Comparações", t: "== igual, != diferente, > maior, < menor, >= maior ou igual, <= menor ou igual. O resultado de uma comparação é um bool: true ou false. Por isso você pode até guardar numa variável: bool morreu = vida <= 0;" },
          { h: "Cuidado: = não é ==", t: "if (vida == 0) compara. if (vida = 0) guarda 0 na vida e quase sempre é um bug. Alguns compiladores avisam, outros não. Leia sempre duas vezes seus ifs." }
        ],
        codigo: { titulo: "Vivo ou game over", texto: "#include <iostream>\n\nint main() {\n    int vida = 0;\n    std::cout << \"Vida: \" << vida << std::endl;\n\n    if (vida > 0) {\n        std::cout << \"Continue lutando!\" << std::endl;\n    } else {\n        std::cout << \"GAME OVER\" << std::endl;\n    }\n    return 0;\n}", obs: "Mude a vida para 50 e rode de novo: o outro caminho aparece." },
        exercicio: { titulo: "Exercício — pode entrar?", texto: "Peça a idade e diga se a pessoa pode jogar um jogo de 12 anos ou mais.", passos: ["Leia a idade com std::cin.", "Use if para testar se idade >= 12.", "Mostre uma mensagem em cada caminho (pode / não pode).", "Teste com 11, 12 e 30."], pc: true },
        dica: "A comparação \"maior ou igual\" é >= (dois símbolos, nessa ordem).",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    int idade;\n    std::cout << \"Idade: \";\n    std::cin >> idade;\n\n    if (idade >= 12) {\n        std::cout << \"Pode jogar!\" << std::endl;\n    } else {\n        std::cout << \"Ainda nao pode.\" << std::endl;\n    }\n    return 0;\n}", nota: "Com 12 deve aparecer \"Pode jogar!\" — é por isso que usamos >= e não >." },
        flashcards: [
          { p: "O que o if faz?", r: "Roda um bloco só se a condição for verdadeira." },
          { p: "Quando o else roda?", r: "Quando a condição do if é falsa." },
          { p: "Qual a diferença entre = e ==?", r: "= guarda um valor; == compara dois valores." },
          { p: "Como se escreve \"diferente de\"?", r: "!=" }
        ]
      },
      {
        id: "3.2", dia: 2, titulo: "E, OU, NÃO: combinando condições", minutos: 50,
        objetivo: "Combinar condições com &&, || e !.",
        aprendi: "Você escreve condições com mais de uma parte e entende a tabela verdade básica.",
        blocos: [
          { h: "E (&&)", t: "&& exige que as DUAS condições sejam verdadeiras. if (temChave && portaFechada) só entra se tiver a chave E a porta estiver fechada." },
          { h: "OU (||)", t: "|| basta UMA ser verdadeira. if (vida <= 0 || tempoAcabou) termina o jogo se morreu OU se o tempo acabou. Para digitar |, use a tecla com a barra vertical (Shift + \\ no teclado ABNT)." },
          { h: "NÃO (!)", t: "! inverte: !estaVivo é verdadeiro quando estaVivo é falso. Muito usado para ler como frase: if (!temChave) { \"Você precisa de uma chave\" }." },
          { h: "Parênteses para não se perder", t: "Quando misturar && e ||, use parênteses para deixar claro. && é resolvido antes de ||, como multiplicação antes de soma. (a || b) && c é diferente de a || (b && c). Na dúvida, parênteses." }
        ],
        codigo: { titulo: "Porta com chave", texto: "#include <iostream>\n\nint main() {\n    bool temChave = true;\n    int nivel = 3;\n\n    if (temChave && nivel >= 5) {\n        std::cout << \"Entrou na sala secreta\" << std::endl;\n    } else if (temChave || nivel >= 5) {\n        std::cout << \"Falta um requisito\" << std::endl;\n    } else {\n        std::cout << \"Volte mais tarde\" << std::endl;\n    }\n    return 0;\n}", obs: "Com temChave verdadeiro e nível 3, o && falha e o || passa: aparece \"Falta um requisito\"." },
        exercicio: { titulo: "Exercício — pode usar o item?", texto: "Um item só pode ser usado se o personagem tem nível 10 ou mais E tem mana suficiente. Faça o programa decidir.", passos: ["Crie nivel, mana e o custo do item (por exemplo 20).", "Use if com && para verificar as duas coisas.", "Mostre mensagens diferentes quando falha por nível e quando falha por mana (use if/else if).", "Teste os 3 cenários."], pc: true },
        dica: "Para a falha, teste primeiro o nível; só depois a mana, com else if.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    int nivel = 12;\n    int mana = 10;\n    const int CUSTO = 20;\n\n    if (nivel >= 10 && mana >= CUSTO) {\n        std::cout << \"Item usado!\" << std::endl;\n    } else if (nivel < 10) {\n        std::cout << \"Nivel muito baixo.\" << std::endl;\n    } else {\n        std::cout << \"Mana insuficiente.\" << std::endl;\n    }\n    return 0;\n}", nota: "Mude os valores de cima para testar cada caminho." },
        flashcards: [
          { p: "O que && significa?", r: "E: as duas condições precisam ser verdadeiras." },
          { p: "O que || significa?", r: "OU: basta uma condição ser verdadeira." },
          { p: "O que ! faz?", r: "Inverte o valor: true vira false e false vira true." },
          { p: "Quando usar parênteses em condições?", r: "Quando misturar && e ||, para deixar claro o que vem primeiro." }
        ]
      },
      {
        id: "3.3", dia: 3, titulo: "else if: vários caminhos", minutos: 45,
        objetivo: "Escolher entre três ou mais caminhos com else if.",
        aprendi: "Você encadeia else if e entende que a ordem das condições importa.",
        blocos: [
          { h: "Mais de dois caminhos", t: "Nem toda decisão é sim/não. Nota de prova: A, B, C ou D. Para isso encadeie: if ... else if ... else if ... else. O C++ testa de cima para baixo e roda só o primeiro que for verdadeiro; o resto é ignorado." },
          { h: "A ordem importa", t: "Se você testa nota >= 5 antes de nota >= 9, uma nota 10 cairia no primeiro caminho e nunca chegaria ao segundo. Teste do mais específico para o mais geral (do maior para o menor, por exemplo)." },
          { h: "O else final", t: "O else no fim pega tudo que sobrou. É o seu \"plano B\". Ótimo para tratar valores inesperados." },
          { h: "Em jogos", t: "Chefes mudam de fase conforme a vida: acima de 70% fase 1, acima de 30% fase 2, senão fase 3 (fúria). Isso é um else if encadeado." }
        ],
        codigo: { titulo: "Fases do chefe", texto: "#include <iostream>\n\nint main() {\n    int vidaChefe = 45;\n\n    if (vidaChefe > 70) {\n        std::cout << \"Fase 1: ataque normal\" << std::endl;\n    } else if (vidaChefe > 30) {\n        std::cout << \"Fase 2: ataque rapido\" << std::endl;\n    } else {\n        std::cout << \"Fase 3: furia!\" << std::endl;\n    }\n    return 0;\n}", obs: "Mude vidaChefe para 90 e depois para 10 e confira cada fase." },
        exercicio: { titulo: "Exercício — conceito da nota", texto: "Leia uma nota de 0 a 10 e mostre o conceito: A (9 ou mais), B (7 ou mais), C (5 ou mais), D (menos de 5).", passos: ["Leia a nota com std::cin.", "Use if / else if / else.", "Teste com 10, 8, 6 e 2.", "Teste a nota exatamente 7 e confira."], pc: true },
        dica: "Comece pela condição mais alta (>= 9) e vá descendo.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    int nota;\n    std::cout << \"Nota (0 a 10): \";\n    std::cin >> nota;\n\n    if (nota >= 9) {\n        std::cout << \"A\" << std::endl;\n    } else if (nota >= 7) {\n        std::cout << \"B\" << std::endl;\n    } else if (nota >= 5) {\n        std::cout << \"C\" << std::endl;\n    } else {\n        std::cout << \"D\" << std::endl;\n    }\n    return 0;\n}", nota: "Se começasse por nota >= 5, todo mundo viraria C." },
        flashcards: [
          { p: "Quantos blocos de um if/else if/else rodam?", r: "Só um: o primeiro cuja condição for verdadeira." },
          { p: "Em que ordem testar as condições?", r: "Da mais específica para a mais geral." },
          { p: "O que o else final pega?", r: "Tudo o que as condições anteriores não pegaram." },
          { p: "Dê um exemplo de else if em jogos.", r: "Fases de um chefe conforme a vida dele." }
        ]
      },
      {
        id: "3.4", dia: 4, titulo: "switch: menus e opções", minutos: 45,
        objetivo: "Usar switch para escolher entre várias opções fixas.",
        aprendi: "Você escreve um switch com case, break e default.",
        blocos: [
          { h: "Quando usar switch", t: "Quando você compara UMA variável com vários valores fixos (1, 2, 3 ou 'A', 'B'), o switch fica mais limpo do que vários else if. É o jeito natural de fazer menus de jogo." },
          { h: "Como se escreve", t: "switch (variavel) { case 1: ... break; case 2: ... break; default: ... } Cada case é um valor possível. O default roda se nenhum case bater. Só funciona com int, char e enum (não com std::string)." },
          { h: "O break", t: "O break encerra o case. Sem ele, o C++ continua executando os cases de baixo (isso se chama fall-through). Às vezes é de propósito, mas quase sempre é bug. Escreva o break por hábito." },
          { h: "switch ou else if?", t: "Valores exatos de uma variável: switch. Intervalos (vida > 70) ou condições combinadas: else if. Na Unreal você vai ver switch com enums o tempo todo (estado do inimigo, por exemplo)." }
        ],
        codigo: { titulo: "Menu principal", texto: "#include <iostream>\n\nint main() {\n    int opcao;\n    std::cout << \"1 - Jogar\\n2 - Opcoes\\n3 - Sair\\n> \";\n    std::cin >> opcao;\n\n    switch (opcao) {\n        case 1:\n            std::cout << \"Iniciando...\" << std::endl;\n            break;\n        case 2:\n            std::cout << \"Abrindo opcoes...\" << std::endl;\n            break;\n        case 3:\n            std::cout << \"Ate logo!\" << std::endl;\n            break;\n        default:\n            std::cout << \"Opcao invalida\" << std::endl;\n    }\n    return 0;\n}", obs: "Tente tirar um break e veja duas mensagens aparecerem." },
        exercicio: { titulo: "Exercício — escolha a classe", texto: "Mostre 3 classes (1 Guerreiro, 2 Mago, 3 Arqueiro) e, conforme a escolha, mostre uma descrição curta.", passos: ["Mostre as opções e leia um int.", "Use switch com 3 cases.", "Use default para opção inválida.", "Não esqueça os break."], pc: true },
        dica: "case 1: ... break; case 2: ... break; e assim por diante. O default vem por último.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    int classe;\n    std::cout << \"1-Guerreiro 2-Mago 3-Arqueiro: \";\n    std::cin >> classe;\n\n    switch (classe) {\n        case 1:\n            std::cout << \"Forte e resistente.\" << std::endl;\n            break;\n        case 2:\n            std::cout << \"Poderoso a distancia.\" << std::endl;\n            break;\n        case 3:\n            std::cout << \"Rapido e preciso.\" << std::endl;\n            break;\n        default:\n            std::cout << \"Classe invalida.\" << std::endl;\n    }\n    return 0;\n}", nota: "Uma boa prática é o default sempre existir." },
        flashcards: [
          { p: "Quando usar switch em vez de else if?", r: "Quando compara uma variável com valores exatos." },
          { p: "O que acontece sem break em um case?", r: "O código continua nos cases de baixo (fall-through)." },
          { p: "Para que serve o default?", r: "Roda quando nenhum case combina." },
          { p: "Um switch aceita std::string?", r: "Não: só int, char e enum." }
        ]
      },
      {
        id: "3.5", dia: 5, titulo: "Juntando tudo: validando entradas", minutos: 50,
        objetivo: "Combinar leitura, contas e decisões em programas pequenos e validar o que a pessoa digita.",
        aprendi: "Você escreve um programa com várias decisões e protege contra valores inválidos.",
        blocos: [
          { h: "Nunca confie no que a pessoa digita", t: "Gente digita errado: idade negativa, opção 9 num menu de 3. O programa precisa checar antes de usar. Validar = verificar se o valor faz sentido e avisar se não." },
          { h: "Um padrão que se repete", t: "Ler > validar > usar. Se o valor é inválido, mostre um aviso e encerre (por enquanto, com return 1;). Mais adiante você vai aprender laços para perguntar de novo." },
          { h: "Decisões dentro de decisões", t: "Você pode colocar um if dentro de outro (aninhado). Útil, mas muito aninhamento fica ilegível. Se passar de 2 ou 3 níveis, tente combinar condições com && ou separar em partes." },
          { h: "Marco do curso", t: "Ao terminar esta semana você já escreve programas pequenos de verdade: lê dados, calcula e decide. Isso é a estrutura de qualquer jogo, só que em escala maior." }
        ],
        codigo: { titulo: "Validando a idade", texto: "#include <iostream>\n\nint main() {\n    int idade;\n    std::cout << \"Idade: \";\n    std::cin >> idade;\n\n    if (idade < 0 || idade > 120) {\n        std::cout << \"Idade invalida.\" << std::endl;\n        return 1;\n    }\n\n    if (idade >= 18) {\n        std::cout << \"Adulto\" << std::endl;\n    } else {\n        std::cout << \"Menor de idade\" << std::endl;\n    }\n    return 0;\n}", obs: "return 1 encerra o programa avisando que algo deu errado (0 = tudo certo)." },
        exercicio: { titulo: "Exercício — calculadora com validação", texto: "Faça uma calculadora de 2 números com as 4 operações e que não deixe dividir por zero.", passos: ["Leia dois números decimais (double).", "Leia a operação como char (+, -, *, /).", "Use switch para escolher a conta.", "Na divisão, valide: se o divisor for 0, avise e não divida."], pc: true },
        dica: "Dentro do case '/', use um if para checar se b == 0 antes de dividir.",
        solucao: { titulo: "Uma forma de resolver", texto: "#include <iostream>\n\nint main() {\n    double a, b;\n    char op;\n    std::cout << \"Primeiro numero: \";\n    std::cin >> a;\n    std::cout << \"Operacao (+ - * /): \";\n    std::cin >> op;\n    std::cout << \"Segundo numero: \";\n    std::cin >> b;\n\n    switch (op) {\n        case '+': std::cout << a + b << std::endl; break;\n        case '-': std::cout << a - b << std::endl; break;\n        case '*': std::cout << a * b << std::endl; break;\n        case '/':\n            if (b == 0) {\n                std::cout << \"Nao da para dividir por zero.\" << std::endl;\n            } else {\n                std::cout << a / b << std::endl;\n            }\n            break;\n        default:\n            std::cout << \"Operacao invalida.\" << std::endl;\n    }\n    return 0;\n}", nota: "Funciona porque o switch aceita char." },
        flashcards: [
          { p: "O que é validar uma entrada?", r: "Checar se o valor digitado faz sentido antes de usá-lo." },
          { p: "O que return 1; significa na main?", r: "Encerra o programa indicando que houve um problema." },
          { p: "Qual o padrão ler-validar-usar?", r: "Ler o dado, conferir se é válido e só então usar." },
          { p: "O que é if aninhado?", r: "Um if dentro de outro if." }
        ]
      }
    ]
  },
  {
    n: 4, titulo: "Repetição", subtitulo: "Fazer o computador repetir por você",
    objetivo: "Usar for, while e do-while para repetir tarefas, contar, somar e criar menus que voltam sozinhos.",
    erros: ["Esquecer de mudar a variável do while: o laço nunca termina (laço infinito).", "Errar o limite do for: i <= 10 e i < 10 repetem quantidades diferentes.", "Usar ; depois do for (...): o laço roda vazio.", "Confundir o contador com o número de repetições: ele começa em 0.", "Mudar a variável do laço dentro do corpo sem querer."],
    mini: { titulo: "Mini projeto da Semana 4 — Adivinhe o número", descricao: "O computador sorteia um número de 1 a 100 e você tenta adivinhar. A cada tentativa ele diz se o número é maior ou menor, até você acertar. Usa rand, while e if — tudo que você aprendeu até aqui.", passos: ["Sorteie um número com rand().", "Repita com while até a pessoa acertar.", "A cada tentativa, diga se o número sorteado é maior ou menor.", "Conte as tentativas e mostre no fim.", "Desafio: limite a 7 tentativas."], pc: true, desafio: "Faça um menu que volta sozinho com do-while até a pessoa escolher sair." },
    licoes: [
      { id: "4.1", dia: 1, titulo: "Por que repetir? O que é um laço", objetivo: "Entender o que é um laço e quando repetir vale mais a pena do que copiar código.", pronto: false },
      { id: "4.2", dia: 2, titulo: "for: repetindo um número certo de vezes", objetivo: "Usar o for para repetir uma quantidade conhecida de vezes, contando de 0 a 9, de 1 a 10 e de trás para frente.", pronto: false },
      { id: "4.3", dia: 3, titulo: "while: repetindo enquanto for verdade", objetivo: "Usar o while para repetir enquanto uma condição for verdadeira, e reconhecer (e evitar) o laço infinito.", pronto: false },
      { id: "4.4", dia: 4, titulo: "do-while e menus que voltam", objetivo: "Usar o do-while para executar pelo menos uma vez e criar menus que voltam até a pessoa sair.", pronto: false },
      { id: "4.5", dia: 5, titulo: "Juntando laços: contagens, somas e padrões", objetivo: "Combinar laços com if para somar valores, contar ocorrências e desenhar padrões na tela.", pronto: false }
    ]
  },
  {
    n: 5, titulo: "Funções", subtitulo: "Dar nome a um pedaço de código e reaproveitar",
    objetivo: "Criar funções com parâmetros e retorno, separar declaração e definição e passar valores por referência.",
    erros: ["Chamar a função antes de ela ser declarada.", "Esquecer o return em uma função que devolve valor.", "Passar os parâmetros na ordem errada.", "Achar que a função muda a variável original: por padrão ela recebe uma cópia.", "Colocar ; depois do parêntese na definição da função."],
    mini: { titulo: "Mini projeto da Semana 5 — Calculadora com funções", descricao: "Refaça a calculadora da semana 3, mas agora cada operação é uma função e o programa roda em menu até a pessoa sair.", passos: ["Crie uma função para cada operação.", "Crie uma função que mostra o menu.", "Use do-while para voltar ao menu.", "Valide a divisão por zero dentro da função.", "Desafio: guarde o histórico das contas."], pc: true, desafio: "Crie uma função que calcula dano com crítico e use no menu." },
    licoes: [
      { id: "5.1", dia: 1, titulo: "O que é uma função e por que usar", objetivo: "Entender uma função como um bloco de código com nome que pode ser chamado várias vezes.", pronto: false },
      { id: "5.2", dia: 2, titulo: "Parâmetros e valor de retorno", objetivo: "Passar informações para uma função e receber um resultado de volta.", pronto: false },
      { id: "5.3", dia: 3, titulo: "Declaração, definição e arquivos .h", objetivo: "Separar a assinatura da função do seu corpo e entender para que serve um arquivo de cabeçalho (.h), que a Unreal usa em todo lugar.", pronto: false },
      { id: "5.4", dia: 4, titulo: "Cópia ou referência?", objetivo: "Entender a diferença entre passar por valor e por referência (&) e quando usar const &.", pronto: false },
      { id: "5.5", dia: 5, titulo: "Juntando tudo: um jogo organizado em funções", objetivo: "Dividir um programa em funções pequenas, cada uma com uma tarefa só.", pronto: false }
    ]
  },
  {
    n: 6, titulo: "Arrays e std::vector", subtitulo: "Guardar muitas coisas de uma vez",
    objetivo: "Guardar vários valores em arrays e std::vector, percorrer com laços e usar os métodos principais da lista.",
    erros: ["Acessar uma posição que não existe (o primeiro índice é 0, o último é tamanho - 1).", "Esquecer o #include <vector>.", "Achar que o array cresce sozinho: o tamanho é fixo; o vector cresce.", "Comparar texto com == em vez de testar tamanho ou conteúdo corretamente.", "Modificar o vector enquanto percorre ele."],
    mini: { titulo: "Mini projeto da Semana 6 — Jogo da velha", descricao: "Um jogo da velha para 2 pessoas no console: um tabuleiro 3x3 num array, turnos alternados entre X e O, e verificação de vitória por linha, coluna ou diagonal.", passos: ["Guarde o tabuleiro num array 3x3.", "Mostre o tabuleiro a cada turno.", "Alterne entre X e O.", "Verifique se alguém venceu ou se deu empate.", "Desafio: não deixe a pessoa jogar numa casa já ocupada."], pc: true, desafio: "MARCO DO CURSO: depois desta semana, tente fazer o jogo da velha inteiro sem consultar a solução." },
    licoes: [
      { id: "6.1", dia: 1, titulo: "Arrays: várias caixas em fila", objetivo: "Criar um array, guardar valores em cada posição e entender que o primeiro índice é 0.", pronto: false },
      { id: "6.2", dia: 2, titulo: "Percorrendo arrays com for", objetivo: "Passar por todos os itens de um array para mostrar, somar e procurar valores.", pronto: false },
      { id: "6.3", dia: 3, titulo: "std::vector: a lista que cresce", objetivo: "Usar std::vector quando a quantidade de itens muda e entender a diferença para o array.", pronto: false },
      { id: "6.4", dia: 4, titulo: "push_back, erase e size", objetivo: "Adicionar, remover, procurar e contar itens com os métodos do vector (parente do TArray da Unreal).", pronto: false },
      { id: "6.5", dia: 5, titulo: "Juntando tudo: inventário simples", objetivo: "Combinar vector, laço e if num inventário de itens que a pessoa pode ver e adicionar.", pronto: false }
    ]
  },
  {
    n: 7, titulo: "Ponteiros e referências", subtitulo: "A parte que assusta (e que a Unreal usa o tempo todo)",
    objetivo: "Entender endereços de memória, ponteiros, nullptr e referências, o suficiente para ler e escrever código de Unreal.",
    erros: ["Usar um ponteiro que aponta para nada (nullptr) sem checar.", "Confundir * na declaração com * para acessar o valor.", "Esquecer o -> para acessar membros por ponteiro.", "Devolver o endereço de uma variável local que já foi destruída.", "Dar new sem nunca dar delete (vazamento de memória)."],
    mini: { titulo: "Mini projeto da Semana 7 — Troca e inventário por ponteiros", descricao: "Escreva funções que trocam dois valores usando referências e ponteiros, e um mini inventário que aponta para itens.", passos: ["Crie uma função troca que usa referências.", "Crie a mesma com ponteiros e compare.", "Crie um ponteiro para um item e cheque nullptr antes de usar.", "Mostre os endereços na tela para ver o que está acontecendo.", "Desafio: use std::unique_ptr em vez de new/delete."], pc: true, desafio: "Explique em voz alta, sem olhar, a diferença entre ponteiro e referência." },
    licoes: [
      { id: "7.1", dia: 1, titulo: "Memória e endereços", objetivo: "Entender que cada variável mora num endereço de memória e ver esse endereço com &.", pronto: false },
      { id: "7.2", dia: 2, titulo: "Ponteiros: a seta para um valor", objetivo: "Criar um ponteiro, guardar nele o endereço de uma variável e usar * para chegar ao valor.", pronto: false },
      { id: "7.3", dia: 3, titulo: "nullptr e ponteiros seguros", objetivo: "Evitar crashes checando se um ponteiro é válido antes de usar.", pronto: false },
      { id: "7.4", dia: 4, titulo: "new, delete e por que a Unreal faz isso por você", objetivo: "Entender alocação dinâmica e por que a Unreal tem seu próprio gerenciador de memória.", pronto: false },
      { id: "7.5", dia: 5, titulo: "Smart pointers e o operador ->", objetivo: "Conhecer std::unique_ptr e acessar membros por ponteiro com ->.", pronto: false }
    ]
  },
  {
    n: 8, titulo: "Classes e objetos", subtitulo: "Criar os seus próprios tipos",
    objetivo: "Criar classes com atributos e métodos, usar construtores, public e private, herança e métodos virtual.",
    erros: ["Esquecer o ; depois da chave de fechamento da classe.", "Deixar tudo public: o objetivo do private é proteger os dados.", "Esquecer de iniciar os atributos no construtor.", "Esquecer virtual no método que será sobrescrito.", "Confundir classe (o molde) com objeto (a coisa criada do molde)."],
    mini: { titulo: "Mini projeto da Semana 8 — Batalha de personagens", descricao: "Crie classes Personagem, Guerreiro e Mago (herança) com ataque virtual e faça dois personagens lutarem por turnos até um cair.", passos: ["Crie a classe base Personagem com nome, vida e ataque.", "Crie duas classes filhas com ataques diferentes (override).", "Faça um laço de turnos.", "Use ponteiros para a classe base guardando objetos filhos.", "Desafio: adicione defesa e crítico."], pc: true, desafio: "MARCO: esta é a estrutura de qualquer jogo de combate." },
    licoes: [
      { id: "8.1", dia: 1, titulo: "struct e class: seu próprio tipo", objetivo: "Agrupar dados num tipo novo e criar objetos a partir dele.", pronto: false },
      { id: "8.2", dia: 2, titulo: "Construtores, public e private", objetivo: "Iniciar um objeto com valores e proteger os dados com private.", pronto: false },
      { id: "8.3", dia: 3, titulo: "Métodos: o que o objeto sabe fazer", objetivo: "Colocar funções dentro da classe para o objeto agir (atacar, curar, mover).", pronto: false },
      { id: "8.4", dia: 4, titulo: "Herança: filhos que reaproveitam", objetivo: "Criar uma classe a partir de outra e reaproveitar o que já existe (a Unreal é toda feita assim).", pronto: false },
      { id: "8.5", dia: 5, titulo: "virtual e override: o polimorfismo", objetivo: "Fazer a mesma chamada ter comportamentos diferentes conforme o tipo real do objeto.", pronto: false }
    ]
  },
  {
    n: 9, titulo: "Erros e depuração", subtitulo: "Achar bugs como quem investiga",
    objetivo: "Usar o depurador do Visual Studio (breakpoints, passo a passo), entender erros de execução e separar o código em arquivos .h e .cpp.",
    erros: ["Dar print em tudo em vez de usar o depurador.", "Ignorar warnings do compilador: muitos apontam bugs reais.", "Mexer em muitas coisas de uma vez ao procurar o bug.", "Colocar código na .h que deveria estar na .cpp.", "Esquecer o #pragma once no cabeçalho."],
    mini: { titulo: "Mini projeto da Semana 9 — Corrija o jogo quebrado", descricao: "Receba um programa com 6 bugs escondidos e use o depurador para achar e corrigir cada um, anotando o que aprendeu.", passos: ["Rode e anote o comportamento errado.", "Coloque breakpoints e avance passo a passo.", "Observe as variáveis na janela de Locais.", "Corrija um bug de cada vez.", "Desafio: separe o código em .h e .cpp."], pc: true, desafio: "Escreva as 3 dicas de depuração que mais te ajudaram." },
    licoes: [
      { id: "9.1", dia: 1, titulo: "Tipos de erro: compilação, execução e lógica", objetivo: "Reconhecer quando o erro é de escrita, de crash ou de lógica.", pronto: false },
      { id: "9.2", dia: 2, titulo: "O depurador: breakpoints", objetivo: "Parar o programa numa linha e olhar o valor das variáveis.", pronto: false },
      { id: "9.3", dia: 3, titulo: "Passo a passo: F10 e F11", objetivo: "Avançar linha por linha e entrar dentro das funções.", pronto: false },
      { id: "9.4", dia: 4, titulo: "Arquivos .h e .cpp na prática", objetivo: "Separar uma classe em cabeçalho e implementação, como a Unreal faz.", pronto: false },
      { id: "9.5", dia: 5, titulo: "Lendo e escrevendo arquivos", objetivo: "Salvar e carregar o progresso do jogo em um arquivo de texto.", pronto: false }
    ]
  },
  {
    n: 10, titulo: "STL e templates", subtitulo: "As ferramentas prontas do C++",
    objetivo: "Usar std::map, algoritmos, lambdas e entender templates o suficiente para ler código de Unreal (TArray, TMap).",
    erros: ["Reinventar o que a biblioteca padrão já tem.", "Usar [] em um map sem perceber que ele cria a chave.", "Esquecer de incluir o cabeçalho certo.", "Escrever lambdas com captura errada.", "Mensagens gigantes de erro de template: leia a primeira e a última linha."],
    mini: { titulo: "Mini projeto da Semana 10 — Ranking de jogadores", descricao: "Guarde pontuações num map e num vector, ordene e mostre o top 3.", passos: ["Use std::map<std::string, int> para pontos por jogador.", "Copie para um vector de pares.", "Ordene com std::sort e uma lambda.", "Mostre o top 3.", "Desafio: salve o ranking em arquivo."], pc: true, desafio: "Escreva uma função template que devolve o maior de dois valores de qualquer tipo." },
    licoes: [
      { id: "10.1", dia: 1, titulo: "std::map: dicionário chave e valor", objetivo: "Guardar pares (nome → pontos) e buscar pelo nome.", pronto: false },
      { id: "10.2", dia: 2, titulo: "Algoritmos: sort, find e count", objetivo: "Usar as ferramentas prontas de <algorithm>.", pronto: false },
      { id: "10.3", dia: 3, titulo: "Lambdas", objetivo: "Escrever pequenas funções sem nome para usar na hora.", pronto: false },
      { id: "10.4", dia: 4, titulo: "Templates: código para qualquer tipo", objetivo: "Entender o que significa o <T> em std::vector<T> e em TArray<T>.", pronto: false },
      { id: "10.5", dia: 5, titulo: "enum class e estados", objetivo: "Representar estados (Parado, Andando, Morto) com enum class.", pronto: false }
    ]
  },
  {
    n: 11, titulo: "Conceitos para jogos", subtitulo: "Pensar como um motor de jogo",
    objetivo: "Entender o loop de jogo, delta time, vetores e colisão simples — a ponte entre C++ puro e a Unreal.",
    erros: ["Mover as coisas por frame em vez de por segundo (sem DeltaTime).", "Misturar lógica e desenho no mesmo lugar.", "Comparar floats com == em vez de usar uma tolerância.", "Esquecer que a Unreal usa outros tipos (FVector, FString, TArray) no lugar dos do std.", "Tratar o game loop como se fosse um programa que roda uma vez."],
    mini: { titulo: "Mini projeto da Semana 11 — Mini motor de jogo em texto", descricao: "Um loop de jogo em texto com um personagem que se move num mapa e coleta itens, usando delta time simulado e vetores 2D.", passos: ["Crie uma struct Vetor2D.", "Crie o loop de jogo: entrada, atualização, desenho.", "Mova o personagem com velocidade.", "Detecte a coleta por distância.", "Desafio: adicione um inimigo que persegue."], pc: true, desafio: "Calcule a distância entre dois pontos com a fórmula de Pitágoras." },
    licoes: [
      { id: "11.1", dia: 1, titulo: "O loop de jogo", objetivo: "Entender a repetição entrada → atualização → desenho que todo jogo faz.", pronto: false },
      { id: "11.2", dia: 2, titulo: "Delta time: movimento por segundo", objetivo: "Fazer o jogo andar na mesma velocidade em qualquer computador.", pronto: false },
      { id: "11.3", dia: 3, titulo: "Vetores: posição, direção e velocidade", objetivo: "Usar vetores para representar posição e movimento.", pronto: false },
      { id: "11.4", dia: 4, titulo: "Colisão e distância", objetivo: "Detectar quando dois objetos se encontram.", pronto: false },
      { id: "11.5", dia: 5, titulo: "Do std:: para os tipos da Unreal", objetivo: "Conhecer FString, TArray, FVector e as convenções de nome (A, U, F, E) da Unreal.", pronto: false }
    ]
  },
  {
    n: 12, titulo: "Unreal Engine 5 com C++", subtitulo: "Seu primeiro projeto de jogo",
    objetivo: "Instalar a Unreal Engine 5, criar um projeto C++, entender BeginPlay e Tick, expor variáveis ao editor e criar um item coletável.",
    erros: ["Fechar a Unreal e esquecer de recompilar o C++ (Hot Reload / Live Coding).", "Mudar um cabeçalho com o editor aberto sem recompilar.", "Esquecer UPROPERTY: a variável não aparece no editor.", "Usar Tick para tudo, sem necessidade: pesa no desempenho.", "Esquecer o #include dos tipos da Unreal ou o .generated.h."],
    mini: { titulo: "Mini projeto da Semana 12 — Item coletável na Unreal", descricao: "Seu primeiro ator em C++: um item que gira no mundo, pode ter velocidade e valor configurados pelo editor, e some quando o jogador encosta.", passos: ["Crie um projeto C++ na UE5.", "Crie uma classe filha de AActor.", "Gire o item no Tick usando DeltaTime.", "Exponha a velocidade com UPROPERTY(EditAnywhere).", "Faça o item sumir ao ser tocado.", "Desafio: some pontos numa variável do jogador."], pc: true, desafio: "Leia sobre Verse e Scene Graph e anote o que muda do jogo em C++ para o Verse." },
    licoes: [
      { id: "12.1", dia: 1, titulo: "Instalando a Unreal Engine 5 e o Visual Studio certo", objetivo: "Instalar a Epic Games Launcher, a Unreal 5 e a configuração do Visual Studio para C++ (e conferir os requisitos da sua placa).", pronto: false },
      { id: "12.2", dia: 2, titulo: "Seu primeiro projeto C++ e a anatomia de um Actor", objetivo: "Criar um projeto C++, uma classe AActor e entender UCLASS, .h, .cpp e o .generated.h.", pronto: false },
      { id: "12.3", dia: 3, titulo: "BeginPlay e Tick: uma vez ou o tempo todo", objetivo: "Usar BeginPlay para o que acontece uma vez e Tick(DeltaTime) para o que acontece o tempo todo, movendo e girando um ator.", pronto: false },
      { id: "12.4", dia: 4, titulo: "UPROPERTY e o editor: variáveis visíveis", objetivo: "Expor variáveis ao editor, ajustar valores sem recompilar e ligar o C++ aos Blueprints.", pronto: false },
      { id: "12.5", dia: 5, titulo: "Finalizando: coletável e o futuro (UE6 e Verse)", objetivo: "Finalizar o item coletável e entender o que muda na Unreal 6 e onde o Verse entra.", pronto: false }
    ]
  }
  ]
};
