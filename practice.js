/* C++ do Zero — treino interativo (Semanas 1 a 3).
   Cada lição tem um "resumo" de 30 segundos e uma lista de exercícios que rodam dentro do app.
   Tipos de exercício:
     quiz     — escolha uma opção (pode ter código acima; "cod")
     lacuna   — complete os espaços "___" do código escolhendo a opção certa
     erro     — toque nas linhas do código que têm erro ("erradas": números de linha, começando em 1)
     ordenar  — toque nas linhas para colocá-las na ordem certa ("linhas" já vem na ordem certa)
     digitar  — escreva o código você mesma; o app confere ("aceita": respostas válidas)
   Tudo em português do Brasil. */
const PRATICA = {

  /* ================= SEMANA 1 ================= */
  "1.1": {
    resumo: `Programar é escrever passos claros, em ordem, para o computador seguir. Ele não adivinha: faz exatamente o que você escreveu. C++ é a linguagem da Unreal Engine. O ciclo é: escrever, compilar, executar.`,
    ex: [
      { t: "quiz", p: "Qual destas instruções um computador consegue seguir?",
        op: ["Faça um bolo gostoso", "Pegue 2 ovos", "Faça do jeito de sempre", "Misture até ficar bom"], certa: 1,
        exp: "Só “Pegue 2 ovos” é concreta. O computador não sabe o que é “gostoso” ou “bom”: você precisa dizer exatamente o que fazer." },
      { t: "ordenar", p: "Coloque o ciclo de um programa C++ na ordem certa.",
        linhas: ["Escrever o código", "Compilar (traduzir)", "Executar o programa", "Ver o resultado na tela"],
        exp: "Em C++ o código primeiro é traduzido pelo compilador e só depois executado." },
      { t: "quiz", p: "O que o compilador faz?",
        op: ["Traduz o código para algo que o computador executa", "Escreve o código por você", "Apaga os erros", "Deixa a tela mais bonita"], certa: 0,
        exp: "O compilador transforma o seu texto em um programa executável. Se houver erro, ele avisa e não gera o programa." },
      { t: "quiz", fixo: true, p: "Verdadeiro ou falso: se a instrução estiver incompleta, o computador adivinha o que você queria.",
        op: ["Verdadeiro", "Falso"], certa: 1,
        exp: "Falso. O computador faz exatamente o que está escrito, nada além." },
      { t: "quiz", p: "Por que você está aprendendo C++?",
        op: ["Porque a Unreal Engine usa C++ para o gameplay em código", "Porque é a linguagem mais fácil", "Porque não precisa compilar", "Porque só serve para planilhas"], certa: 0,
        exp: "A Unreal Engine 5 usa C++. Ele é rápido e dá controle total, mas é mais difícil: por isso vamos devagar." }
    ]
  },

  "1.2": {
    resumo: `Para C++ no Windows, instale o Visual Studio 2022 Community e marque “Desenvolvimento para desktop com C++”. A Unreal também usa o Visual Studio para compilar seu código de jogo.`,
    ex: [
      { t: "quiz", p: "Qual pacote marcar no instalador do Visual Studio?",
        op: ["Desenvolvimento para desktop com C++", "Desenvolvimento web", "Ciência de dados", "Jogos com Unity"], certa: 0,
        exp: "Sem o pacote de C++ marcado, o Visual Studio não cria nem compila programas C++." },
      { t: "ordenar", p: "Coloque a instalação na ordem.",
        linhas: ["Baixar o instalador do Visual Studio Community", "Marcar Desenvolvimento para desktop com C++", "Instalar", "Abrir e criar um Aplicativo de Console"],
        exp: "Marcar o pacote certo antes de instalar evita ter que voltar depois." },
      { t: "quiz", p: "Você instalou, mas o modelo “Console App” de C++ não aparece. O que fazer?",
        op: ["Abrir o Visual Studio Installer e conferir se o pacote de C++ está marcado", "Formatar o PC", "Trocar de linguagem", "Desistir"], certa: 0,
        exp: "Quase sempre a caixa de C++ ficou desmarcada. O Installer permite Modificar e marcar de novo." },
      { t: "quiz", p: "Para fazer as semanas 1 a 11 do curso, você precisa de uma placa de vídeo potente?",
        op: ["Não: só para a Unreal, na semana 12", "Sim, de qualquer jeito", "Só se for jogar", "Sim, com 32 GB de vídeo"], certa: 0,
        exp: "O C++ puro roda em qualquer PC. A placa só importa quando você abrir a Unreal Engine." },
      { t: "quiz", p: "Qual é a versão gratuita do Visual Studio?",
        op: ["Community", "Enterprise", "Professional", "Ultimate"], certa: 0,
        exp: "A Community é gratuita para estudo e projetos pessoais." }
    ]
  },

  "1.3": {
    resumo: `#include <iostream> traz o cout. int main() é onde tudo começa. std::cout << "texto" << std::endl; escreve na tela e pula a linha. Todo comando termina com ponto e vírgula (;).`,
    ex: [
      { t: "digitar", p: "Escreva o comando que mostra Oi na tela e pula a linha.",
        aceita: [`std::cout << "Oi" << std::endl;`, `std::cout << "Oi\\n";`], saida: `Oi`, dica: "std::cout, depois <<, o texto entre aspas, << std::endl e o ; no fim.",
        exp: "std::cout é a tela; << envia para ela; std::endl pula a linha; ; fecha o comando." },
      { t: "lacuna", p: "Complete o programa.", cod: `#include <___>\n\nint main() {\n    std::cout << "Oi" << std::endl;\n    return 0;\n}`,
        brancos: [{ op: ["iostream", "stdio", "console", "cout"], certa: 0 }],
        exp: "O cout vem da biblioteca iostream (entrada e saída)." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `#include <iostream>\n\nint main() {\n    std::cout << "Bom dia" << std::endl\n    std::cout << "Tudo bem?" << std::endl;\n    return 0;\n}`, erradas: [5],
        exp: "Faltou o ; no fim da linha 5. O erro aparece na linha de baixo, mas a causa está na de cima." },
      { t: "lacuna", p: "Qual o nome da função onde o programa começa?", cod: `int ___() {\n    return 0;\n}`,
        brancos: [{ op: ["main", "start", "begin", "inicio"], certa: 0 }],
        exp: "Todo programa C++ começa na função main." },
      { t: "ordenar", p: "Monte o programa na ordem certa.",
        linhas: [`#include <iostream>`, `int main() {`, `    std::cout << "Oi" << std::endl;`, `    return 0;`, `}`],
        exp: "Primeiro o include, depois a main com as chaves, o comando dentro e o return no fim." },
      { t: "quiz", p: "O que significa o << no std::cout << \"Oi\"?",
        op: ["Envia o texto para a tela", "Compara dois valores", "Divide", "Comenta a linha"], certa: 0,
        exp: "As setas << “empurram” o texto para o cout." }
    ]
  },

  "1.4": {
    resumo: `Erro de compilação = o compilador não entendeu a escrita. Leia a Lista de Erros, olhe o número da linha, corrija o PRIMEIRO erro e compile de novo. Quase sempre o resto é consequência.`,
    ex: [
      { t: "erro", p: "Este programa tem 3 erros. Toque em todas as linhas com erro.",
        cod: `#include <iostream>\n\nint main() {\n    std::cout << "A" << std::endl\n    std::cout << "B << std::endl;\n    std::cot << "C" << std::endl;\n    return 0;\n}`, erradas: [4, 5, 6],
        exp: "Linha 4: faltou ;. Linha 5: aspas sem fechar. Linha 6: cot deve ser cout." },
      { t: "quiz", p: "Aparecem 15 erros de uma vez. Por onde começar?",
        op: ["Pelo primeiro da lista", "Pelo último", "Apagar tudo", "Por um qualquer"], certa: 0,
        exp: "Geralmente o primeiro é real e os outros são consequência dele. Corrija e compile de novo." },
      { t: "quiz", p: "A mensagem diz “expected ';'” (esperava ;). Onde olhar?",
        op: ["Na linha indicada e na linha de cima", "Só na linha de baixo", "No include", "Em lugar nenhum"], certa: 0,
        exp: "O compilador só percebe a falta quando chega na linha seguinte. Olhe a linha de cima também." },
      { t: "quiz", p: "“'cout' is not a member of 'std'” normalmente significa:",
        op: ["Faltou o #include <iostream>", "Faltou o ;", "A vida está zerada", "O PC está lento"], certa: 0,
        exp: "Sem o include de iostream, o programa não conhece o cout." },
      { t: "digitar", p: "Escreva o include que traz o cout.",
        aceita: [`#include <iostream>`], dica: "#include, depois iostream entre < e >.",
        exp: "Sem ele o programa não conhece o std::cout." }
    ]
  },

  "1.5": {
    resumo: `// começa um comentário. \\n pula linha dentro do texto. Para colocar aspas dentro do texto, use \\". Os comentários são para você mesma ler depois.`,
    ex: [
      { t: "digitar", p: "Escreva um comentário com o texto: feito por mim",
        aceita: [`// feito por mim`], dica: "Comentário começa com duas barras.",
        exp: "Tudo depois de // é ignorado pelo compilador." },
      { t: "quiz", p: "O que o código std::cout << \"A\\nB\"; mostra?",
        op: ["A e B em linhas separadas", "A\\nB", "Só A", "Erro"], certa: 0,
        exp: "\\n dentro do texto pula para a linha de baixo." },
      { t: "lacuna", p: "Complete para mostrar aspas dentro do texto.", cod: `std::cout << "Ele disse: ___oi___" << std::endl;`,
        brancos: [{ op: ["\\\"", "'", "/", "%"], certa: 0 }, { op: ["\\\"", "'", "/", "%"], certa: 0 }],
        exp: "Uma barra antes da aspa (\\\") avisa que ela faz parte do texto." },
      { t: "erro", p: "Toque na linha que NÃO é um comentário válido.",
        cod: `// isto é um comentário\n/* isto também */\n# isto não é comentário em C++`, erradas: [3],
        exp: "Em C++ os comentários usam // ou /* */. O # é usado para #include." },
      { t: "ordenar", p: "Monte o programa do menu.",
        linhas: [`#include <iostream>`, `int main() {`, `    // mostra o menu`, `    std::cout << "1 - Jogar\\n2 - Sair" << std::endl;`, `    return 0;`, `}`],
        exp: "O comentário descreve o que a linha seguinte faz." }
    ]
  },

  /* ================= SEMANA 2 ================= */
  "2.1": {
    resumo: `Variável = caixa com tipo, nome e valor. int vida = 100; cria. vida = 80; muda. int é inteiro; float e double têm casas decimais. Para mostrar, o nome vai SEM aspas: std::cout << vida;`,
    ex: [
      { t: "digitar", p: "Crie uma variável inteira chamada vida com valor 100.",
        aceita: [`int vida = 100;`], dica: "Tipo, nome, = valor e ;.",
        exp: "int vida = 100; cria a caixa vida do tipo inteiro com 100 dentro." },
      { t: "quiz", p: "Qual tipo guarda 3.14?",
        op: ["float ou double", "int", "bool", "char"], certa: 0,
        exp: "int só guarda inteiros. Decimais usam float ou double." },
      { t: "lacuna", p: "Complete para mostrar o valor da variável.", cod: `int pontos = 50;\nstd::cout << ___ << std::endl;`,
        brancos: [{ op: ["pontos", "\"pontos\"", "int", "50.0"], certa: 0 }],
        exp: "Sem aspas mostra o valor da variável. Com aspas mostraria a palavra pontos." },
      { t: "quiz", p: "Qual a saída?", cod: `int vida = 100;\nvida = 70;\nstd::cout << vida;`,
        op: ["70", "100", "170", "vida"], certa: 0,
        exp: "A segunda linha troca o valor guardado. Quando mostra, vida vale 70." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `int vida = 100;\nint vida = 80;\nstd::cout << vida;`, erradas: [2],
        exp: "A variável vida já foi criada. Para mudar o valor, escreva só vida = 80; (sem int)." },
      { t: "digitar", p: "Crie um float chamado velocidade com valor 5.5.",
        aceita: [`float velocidade = 5.5f;`, `float velocidade = 5.5;`], dica: "Em float, o valor costuma ter um f no fim.",
        exp: "float velocidade = 5.5f; — o f diz que é float e não double." }
    ]
  },

  "2.2": {
    resumo: `bool guarda true ou false. char guarda UMA letra entre aspas simples ('A'). std::string guarda texto entre aspas duplas e precisa do #include <string>. Escolha o tipo pelo que vai guardar.`,
    ex: [
      { t: "quiz", p: "Qual tipo para guardar “o jogador tem a chave?”",
        op: ["bool", "int", "char", "float"], certa: 0,
        exp: "É uma pergunta de sim ou não: bool." },
      { t: "quiz", p: "Qual tipo para o nome do jogador?",
        op: ["std::string", "char", "bool", "int"], certa: 0,
        exp: "Nomes e frases usam std::string." },
      { t: "lacuna", p: "Complete.", cod: `___ classe = 'M';`,
        brancos: [{ op: ["char", "std::string", "int", "bool"], certa: 0 }],
        exp: "Uma letra só entre aspas simples é char." },
      { t: "erro", p: "Toque a linha com erro.",
        cod: `std::string nome = "Lia";\nchar classe = "M";\nbool vivo = true;`, erradas: [2],
        exp: "char usa aspas SIMPLES: 'M'. Aspas duplas fazem texto." },
      { t: "digitar", p: "Crie um std::string chamado nome com valor Lia.",
        aceita: [`std::string nome = "Lia";`], dica: "std::string, nome, = e o texto entre aspas duplas.",
        exp: "std::string nome = \"Lia\"; cria a variável de texto." },
      { t: "quiz", p: "Quais valores um bool aceita?",
        op: ["true e false", "0 a 100", "Qualquer texto", "Só números decimais"], certa: 0,
        exp: "bool só tem dois valores: true e false." }
    ]
  },

  "2.3": {
    resumo: `std::cin >> variavel; lê um número do teclado. std::getline(std::cin, texto); lê uma linha inteira. Depois de ler um número, use std::cin.ignore(); antes de um getline.`,
    ex: [
      { t: "digitar", p: "Escreva o comando que lê o número idade do teclado.",
        aceita: [`std::cin >> idade;`], dica: "std::cin, depois >> e o nome da variável.",
        exp: "cin >> recebe do teclado e guarda na variável." },
      { t: "lacuna", p: "Complete para ler uma linha inteira.", cod: `std::string nome;\nstd::___(std::cin, nome);`,
        brancos: [{ op: ["getline", "readline", "input", "scan"], certa: 0 }],
        exp: "std::getline lê a linha inteira, inclusive com espaços." },
      { t: "quiz", p: "Qual seta usa o cin?",
        op: [">>", "<<", "->", "=="], certa: 0,
        exp: "cin >> recebe; cout << envia." },
      { t: "quiz", p: "Por que o getline às vezes lê uma linha vazia depois de um cin?",
        op: ["Sobrou o Enter no teclado", "O nome está errado", "O PC está lento", "Falta um ;"], certa: 0,
        exp: "O Enter digitado depois do número sobra. Limpe com std::cin.ignore();" },
      { t: "ordenar", p: "Ordene para ler a idade.",
        linhas: [`int idade;`, `std::cout << "Idade: ";`, `std::cin >> idade;`, `std::cout << idade << std::endl;`],
        exp: "Declara, pergunta, lê e depois usa." },
      { t: "quiz", p: "O que acontece com std::cin >> nome se digitar Maria Clara e nome for string?",
        op: ["Lê só Maria", "Lê Maria Clara", "Dá erro", "Nada"], certa: 0,
        exp: "O cin para no primeiro espaço. Para frases, use getline." }
    ]
  },

  "2.4": {
    resumo: `+ - * / fazem contas. % dá o resto. += soma e guarda. Com dois int, 7 / 2 dá 3 (a parte decimal some). Para 3.5, use um número decimal: 7.0 / 2.`,
    ex: [
      { t: "quiz", p: "Quanto é 7 / 2 com dois int?",
        op: ["3", "3.5", "4", "2"], certa: 0,
        exp: "Divisão de inteiros descarta a parte decimal." },
      { t: "quiz", p: "Quanto é 10 % 3?",
        op: ["1", "3", "0", "3.33"], certa: 0,
        exp: "% dá o resto: 10 = 3×3 + 1." },
      { t: "digitar", p: "Some 25 à variável pontos usando o atalho.",
        aceita: [`pontos += 25;`], dica: "Nome, +=, valor, ;.",
        exp: "pontos += 25; equivale a pontos = pontos + 25;" },
      { t: "quiz", p: "Quanto é 2 + 3 * 4?",
        op: ["14", "20", "24", "9"], certa: 0,
        exp: "Multiplicação vem antes da soma: 3 × 4 = 12 e 12 + 2 = 14." },
      { t: "quiz", p: "Qual a saída?", cod: `int a = 10;\nint b = 4;\nstd::cout << a / b;`,
        op: ["2", "2.5", "3", "0"], certa: 0,
        exp: "Os dois são int: o resultado é inteiro, 2." },
      { t: "lacuna", p: "Como saber se numero é par?", cod: `if (numero ___ 2 == 0)`,
        brancos: [{ op: ["%", "/", "*", "+"], certa: 0 }],
        exp: "Se o resto da divisão por 2 é 0, o número é par." }
    ]
  },

  "2.5": {
    resumo: `static_cast<float>(valor) converte o tipo com segurança. const marca um valor que não muda. auto deixa o compilador descobrir o tipo. Maiúsculas e minúsculas importam nos nomes.`,
    ex: [
      { t: "digitar", p: "Converta o int vida para float usando static_cast.",
        aceita: [`static_cast<float>(vida)`], dica: "static_cast, o tipo entre < >, e a variável entre parênteses.",
        exp: "static_cast<float>(vida) devolve a vida como float." },
      { t: "quiz", p: "Para que serve const?",
        op: ["Marcar um valor que não pode ser mudado", "Criar um laço", "Mostrar na tela", "Comentar"], certa: 0,
        exp: "Se alguém tentar mudar uma const, o compilador avisa." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `const int VIDA_MAX = 100;\nint vida = 40;\nVIDA_MAX = 200;`, erradas: [3],
        exp: "VIDA_MAX é const: não pode ser mudada depois de criada." },
      { t: "quiz", p: "Qual o tipo de auto x = 2.5f; ?",
        op: ["float", "int", "double", "bool"], certa: 0,
        exp: "O f no fim indica float." },
      { t: "quiz", p: "vida e Vida são a mesma variável?",
        op: ["Não", "Sim"], certa: 0,
        exp: "C++ diferencia maiúsculas de minúsculas." },
      { t: "lacuna", p: "Complete para a porcentagem sair decimal.", cod: `float pct = ___<float>(vida) / VIDA_MAX * 100;`,
        brancos: [{ op: ["static_cast", "cast", "float_of", "convert"], certa: 0 }],
        exp: "Sem a conversão, dois int dariam 0." }
    ]
  },

  /* ================= SEMANA 3 ================= */
  "3.1": {
    resumo: `if (condicao) { ... } else { ... }. O else roda quando a condição é falsa. Comparações: == != > < >= <=. Cuidado: = guarda; == compara.`,
    ex: [
      { t: "quiz", p: "Qual operador compara se dois valores são iguais?",
        op: ["==", "=", "=>", "!"], certa: 0,
        exp: "== compara. Um = só guarda." },
      { t: "erro", p: "Toque na linha com erro.",
        cod: `int vida = 0;\nif (vida = 0) {\n    std::cout << "Morreu";\n}`, erradas: [2],
        exp: "Na linha 2 deveria ser ==, para comparar." },
      { t: "digitar", p: "Escreva a linha que abre um if testando se vida é maior que 0.",
        aceita: [`if (vida > 0) {`], dica: "if, parênteses com a condição, e a chave.",
        exp: "A condição vai entre parênteses e o bloco entre chaves." },
      { t: "quiz", p: "Qual a saída?", cod: `int vida = 0;\nif (vida > 0) {\n    std::cout << "Vivo";\n} else {\n    std::cout << "Game over";\n}`,
        op: ["Game over", "Vivo", "Nada", "Erro"], certa: 0,
        exp: "vida > 0 é falso, então roda o else." },
      { t: "lacuna", p: "Complete: “diferente de”.", cod: `if (vida ___ 0) {`,
        brancos: [{ op: ["!=", "=!", "<>", "=="], certa: 0 }],
        exp: "!= significa diferente de." },
      { t: "quiz", p: "A pessoa tem 12 anos e a regra é idade >= 12. Passa?",
        op: ["Sim", "Não"], certa: 0,
        exp: ">= inclui o 12." }
    ]
  },

  "3.2": {
    resumo: `&& = E (as duas verdadeiras). || = OU (basta uma). ! = NÃO (inverte). Quando misturar, use parênteses.`,
    ex: [
      { t: "quiz", p: "O que if (a > 5 && b > 5) exige?",
        op: ["Os dois maiores que 5", "Um dos dois maior que 5", "Nenhum maior que 5", "a igual a b"], certa: 0,
        exp: "&& é E: as duas condições precisam ser verdadeiras." },
      { t: "quiz", p: "Qual a saída?", cod: `bool temChave = false;\nint vida = 5;\nif (temChave || vida > 0) {\n    std::cout << "Passou";\n} else {\n    std::cout << "Parou";\n}`,
        op: ["Passou", "Parou", "Nada", "Erro"], certa: 0,
        exp: "|| é OU: basta uma. vida > 0 é verdadeiro, então passa." },
      { t: "quiz", p: "Qual a saída?", cod: `bool vivo = true;\nbool temChave = false;\nif (vivo && temChave) {\n    std::cout << "Entrou";\n} else {\n    std::cout << "Barrado";\n}`,
        op: ["Barrado", "Entrou", "Nada", "Erro"], certa: 0,
        exp: "&& exige as duas verdadeiras; temChave é false." },
      { t: "digitar", p: "Escreva a condição: vida menor ou igual a 0 OU tempo acabou (bool tempoAcabou).",
        aceita: [`if (vida <= 0 || tempoAcabou) {`], dica: "Use <= e ||.",
        exp: "|| é OU: basta uma das condições." },
      { t: "lacuna", p: "Complete: se NÃO tem chave.", cod: `if (___temChave) {`,
        brancos: [{ op: ["!", "&&", "||", "=="], certa: 0 }],
        exp: "! inverte o valor." },
      { t: "quiz", p: "Qual é o resultado de !true?",
        op: ["false", "true", "0.5", "erro"], certa: 0,
        exp: "! inverte: o contrário de true é false." }
    ]
  },

  "3.3": {
    resumo: `if / else if / else escolhe entre vários caminhos. O C++ testa de cima para baixo e roda só o primeiro verdadeiro. A ordem importa: comece pelo mais específico.`,
    ex: [
      { t: "quiz", p: "Qual a saída?", cod: `int nota = 8;\nif (nota >= 9) std::cout << "A";\nelse if (nota >= 7) std::cout << "B";\nelse std::cout << "C";`,
        op: ["B", "A", "C", "AB"], certa: 0,
        exp: "8 não é >= 9, mas é >= 7: roda o B e para." },
      { t: "ordenar", p: "Ordene as condições do else if para dar A, B e C corretamente.",
        linhas: [`if (nota >= 9) {`, `} else if (nota >= 7) {`, `} else {`],
        exp: "Do mais exigente para o menos." },
      { t: "quiz", p: "Quantos blocos de um if/else if/else rodam?",
        op: ["Só um", "Todos", "Nenhum", "Dois"], certa: 0,
        exp: "O primeiro cuja condição for verdadeira, e os outros são ignorados." },
      { t: "erro", p: "Toque na linha que deixaria todo mundo com o mesmo conceito.",
        cod: `if (nota >= 5) {\n    conceito = 'C';\n} else if (nota >= 9) {\n    conceito = 'A';\n}`, erradas: [1],
        exp: "Testando >= 5 primeiro, uma nota 10 cai no C. Comece pela condição mais alta." },
      { t: "digitar", p: "Escreva a linha que continua o if com outra condição: nota maior ou igual a 7.",
        aceita: [`} else if (nota >= 7) {`], dica: "Fecha a chave, else if e a nova condição.",
        exp: "else if encadeia uma nova condição." }
    ]
  },

  "3.4": {
    resumo: `switch (variavel) { case 1: ... break; default: ... } compara uma variável com valores fixos. Sem break, o código cai no case de baixo. Só aceita int, char e enum.`,
    ex: [
      { t: "quiz", p: "Para que serve o break dentro de um case?",
        op: ["Impedir que continue nos cases de baixo", "Fechar o programa", "Apagar a variável", "Reiniciar"], certa: 0,
        exp: "Sem o break, o C++ continua executando o case seguinte." },
      { t: "lacuna", p: "Complete o switch.", cod: `switch (opcao) {\n    case 1:\n        std::cout << "Jogar";\n        ___;\n    default:\n        std::cout << "Invalida";\n}`,
        brancos: [{ op: ["break", "stop", "exit", "end"], certa: 0 }],
        exp: "break encerra o case." },
      { t: "quiz", p: "Qual o papel do default?",
        op: ["Roda quando nenhum case combina", "Roda sempre primeiro", "Cria uma variável", "Nada"], certa: 0,
        exp: "É o plano B do switch." },
      { t: "quiz", p: "Um switch aceita std::string?",
        op: ["Não", "Sim"], certa: 0,
        exp: "O switch só funciona com int, char e enum." },
      { t: "digitar", p: "Escreva a linha que abre um switch sobre a variável classe.",
        aceita: [`switch (classe) {`], dica: "switch, a variável entre parênteses, e a chave.",
        exp: "A variável fica entre parênteses." },
      { t: "quiz", p: "Qual a saída se opcao vale 2 e faltou o break no case 2?", cod: `switch (opcao) {\n    case 1: std::cout << "A"; break;\n    case 2: std::cout << "B";\n    case 3: std::cout << "C"; break;\n}`,
        op: ["BC", "B", "C", "A"], certa: 0,
        exp: "Sem break no case 2, ele cai para o case 3: aparecem B e C." }
    ]
  },

  "3.5": {
    resumo: `Validar é conferir o que a pessoa digitou antes de usar: ler, validar, usar. return 1; encerra a main avisando que houve problema. Divisão: sempre cheque se o divisor é zero.`,
    ex: [
      { t: "quiz", p: "O que significa validar uma entrada?",
        op: ["Conferir se o valor faz sentido antes de usar", "Apagar a entrada", "Escrever um comentário", "Compilar de novo"], certa: 0,
        exp: "Pessoas digitam coisas inesperadas. Valide antes de usar." },
      { t: "digitar", p: "Escreva a condição que detecta idade inválida: menor que 0 ou maior que 120.",
        aceita: [`if (idade < 0 || idade > 120) {`], dica: "Use < e > com ||.",
        exp: "|| porque basta uma das duas ser verdadeira para a idade ser inválida." },
      { t: "erro", p: "Toque na linha que pode quebrar o programa.",
        cod: `double a = 10;\ndouble b = 0;\nstd::cout << a / b;`, erradas: [3],
        exp: "Divisão por zero. Cheque se b == 0 antes de dividir." },
      { t: "ordenar", p: "Ordene o padrão ler → validar → usar.",
        linhas: [`std::cin >> idade;`, `if (idade < 0) {`, `    std::cout << "Idade invalida";`, `    return 1;`, `}`, `std::cout << idade;`],
        exp: "Lê, valida (e sai se inválido), só então usa." },
      { t: "quiz", p: "O que return 1; faz dentro da main?",
        op: ["Encerra o programa indicando um problema", "Soma 1", "Reinicia", "Nada"], certa: 0,
        exp: "return 0 = tudo certo; outro valor = problema." }
    ]
  }

};
