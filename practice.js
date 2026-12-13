/* CPP-EDU-06: Unreal Engine; conteúdo e IDs anteriores preservados. */
const PRATICA = {
  "1.1": {
    "resumo": "Programar é escrever passos claros, em ordem, para o computador seguir. Ele não adivinha: faz exatamente o que você escreveu. C++ é a linguagem da Unreal Engine. O ciclo é: escrever, compilar, executar.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual destas instruções um computador consegue seguir?",
        "op": [
          "Faça um bolo gostoso",
          "Pegue 2 ovos",
          "Faça do jeito de sempre",
          "Misture até ficar bom"
        ],
        "certa": 1,
        "exp": "Só “Pegue 2 ovos” é concreta. O computador não sabe o que é “gostoso” ou “bom”: você precisa dizer exatamente o que fazer."
      },
      {
        "t": "ordenar",
        "p": "Coloque o ciclo de um programa C++ na ordem certa.",
        "linhas": [
          "Escrever o código",
          "Compilar (traduzir)",
          "Executar o programa",
          "Ver o resultado na tela"
        ],
        "exp": "Em C++ o código primeiro é traduzido pelo compilador e só depois executado."
      },
      {
        "t": "quiz",
        "p": "O que o compilador faz?",
        "op": [
          "Traduz o código para algo que o computador executa",
          "Escreve o código por você",
          "Apaga os erros",
          "Deixa a tela mais bonita"
        ],
        "certa": 0,
        "exp": "O compilador transforma o seu texto em um programa executável. Se houver erro, ele avisa e não gera o programa."
      },
      {
        "t": "quiz",
        "fixo": true,
        "p": "Verdadeiro ou falso: se a instrução estiver incompleta, o computador adivinha o que você queria.",
        "op": [
          "Verdadeiro",
          "Falso"
        ],
        "certa": 1,
        "exp": "Falso. O computador faz exatamente o que está escrito, nada além."
      },
      {
        "t": "quiz",
        "p": "Por que você está aprendendo C++?",
        "op": [
          "Porque a Unreal Engine usa C++ para o gameplay em código",
          "Porque é a linguagem mais fácil",
          "Porque não precisa compilar",
          "Porque só serve para planilhas"
        ],
        "certa": 0,
        "exp": "A Unreal Engine 5 usa C++. Ele é rápido e dá controle total, mas é mais difícil: por isso vamos devagar."
      }
    ]
  },
  "1.2": {
    "resumo": "Para C++ no Windows, instale o Visual Studio 2022 Community e marque “Desenvolvimento para desktop com C++”. A Unreal também usa o Visual Studio para compilar seu código de jogo.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual pacote marcar no instalador do Visual Studio?",
        "op": [
          "Desenvolvimento para desktop com C++",
          "Desenvolvimento web",
          "Ciência de dados",
          "Jogos com Unity"
        ],
        "certa": 0,
        "exp": "O pacote instala as ferramentas de compilação necessárias para este curso."
      },
      {
        "t": "ordenar",
        "p": "Coloque a instalação na ordem.",
        "linhas": [
          "Baixar o instalador do Visual Studio Community",
          "Marcar Desenvolvimento para desktop com C++",
          "Instalar",
          "Abrir e criar um Aplicativo de Console"
        ],
        "exp": "Marcar o pacote certo antes de instalar evita ter que voltar depois."
      },
      {
        "t": "quiz",
        "p": "Você instalou, mas o modelo “Console App” de C++ não aparece. O que fazer?",
        "op": [
          "Abrir o Visual Studio Installer e conferir se o pacote de C++ está marcado",
          "Formatar o PC",
          "Trocar de linguagem",
          "Desistir"
        ],
        "certa": 0,
        "exp": "Quase sempre a caixa de C++ ficou desmarcada. O Installer permite Modificar e marcar de novo."
      },
      {
        "t": "quiz",
        "p": "Para fazer as semanas 1 a 10 do curso, você precisa de uma placa de vídeo potente?",
        "op": [
          "Não: só para a Unreal, na semana 11",
          "Sim, de qualquer jeito",
          "Só se for jogar",
          "Sim, com 32 GB de vídeo"
        ],
        "certa": 0,
        "exp": "O Os exemplos de console são leves e não exigem GPU dedicada."
      },
      {
        "t": "quiz",
        "p": "Qual é a versão gratuita do Visual Studio?",
        "op": [
          "Community",
          "Enterprise",
          "Professional",
          "Ultimate"
        ],
        "certa": 0,
        "exp": "A Community é gratuita para estudo e projetos pessoais."
      }
    ]
  },
  "1.3": {
    "resumo": "#include <iostream> traz o cout. int main() é onde tudo começa. std::cout << \"texto\" << std::endl; escreve na tela e pula a linha. Declarações, expressões e return terminam com ponto e vírgula; blocos de if e funções normalmente não.",
    "ex": [
      {
        "t": "digitar",
        "p": "Escreva o comando que mostra Oi na tela e pula a linha.",
        "aceita": [
          "std::cout << \"Oi\" << std::endl;",
          "std::cout << \"Oi\\n\";",
          "std::cout << \"Oi\" << '\\n';"
        ],
        "saida": "Oi",
        "dica": "std::cout, depois <<, o texto entre aspas, << std::endl e o ; no fim.",
        "exp": "std::cout é a tela; << envia para ela; std::endl pula a linha; ; fecha o comando."
      },
      {
        "t": "lacuna",
        "p": "Complete o programa.",
        "cod": "#include <___>\n\nint main() {\n    std::cout << \"Oi\" << std::endl;\n    return 0;\n}",
        "brancos": [
          {
            "op": [
              "iostream",
              "stdio",
              "console",
              "cout"
            ],
            "certa": 0
          }
        ],
        "exp": "O cout vem da biblioteca iostream (entrada e saída)."
      },
      {
        "t": "erro",
        "p": "Toque na linha com erro.",
        "cod": "#include <iostream>\n\nint main() {\n    std::cout << \"Bom dia\" << std::endl\n    std::cout << \"Tudo bem?\" << std::endl;\n    return 0;\n}",
        "erradas": [
          5
        ],
        "exp": "Faltou o ; no fim da linha 5. O erro aparece na linha de baixo, mas a causa está na de cima."
      },
      {
        "t": "lacuna",
        "p": "Qual o nome da função onde o programa começa?",
        "cod": "int ___() {\n    return 0;\n}",
        "brancos": [
          {
            "op": [
              "main",
              "start",
              "begin",
              "inicio"
            ],
            "certa": 0
          }
        ],
        "exp": "Em programas de console comuns, main é o ponto de entrada."
      },
      {
        "t": "ordenar",
        "p": "Monte o programa na ordem certa.",
        "linhas": [
          "#include <iostream>",
          "int main() {",
          "    std::cout << \"Oi\" << std::endl;",
          "    return 0;",
          "}"
        ],
        "exp": "Primeiro o include, depois a main com as chaves, o comando dentro e o return no fim."
      },
      {
        "t": "quiz",
        "p": "O que significa o << no std::cout << \"Oi\"?",
        "op": [
          "Envia o texto para a tela",
          "Compara dois valores",
          "Divide",
          "Comenta a linha"
        ],
        "certa": 0,
        "exp": "As setas << “empurram” o texto para o cout."
      }
    ]
  },
  "1.4": {
    "resumo": "Erro de compilação = o compilador não entendeu a escrita. Leia a Lista de Erros, olhe o número da linha, corrija o PRIMEIRO erro e compile de novo. Quase sempre o resto é consequência.",
    "ex": [
      {
        "t": "erro",
        "p": "Este programa tem 3 erros. Toque em todas as linhas com erro.",
        "cod": "#include <iostream>\n\nint main() {\n    std::cout << \"A\" << std::endl\n    std::cout << \"B << std::endl;\n    std::cot << \"C\" << std::endl;\n    return 0;\n}",
        "erradas": [
          4,
          5,
          6
        ],
        "exp": "Linha 4: faltou ;. Linha 5: aspas sem fechar. Linha 6: cot deve ser cout."
      },
      {
        "t": "quiz",
        "p": "Aparecem 15 erros de uma vez. Por onde começar?",
        "op": [
          "Pelo primeiro da lista",
          "Pelo último",
          "Apagar tudo",
          "Por um qualquer"
        ],
        "certa": 0,
        "exp": "Geralmente o primeiro é real e os outros são consequência dele. Corrija e compile de novo."
      },
      {
        "t": "quiz",
        "p": "A mensagem diz “expected ';'” (esperava ;). Onde olhar?",
        "op": [
          "Na linha indicada e na linha de cima",
          "Só na linha de baixo",
          "No include",
          "Em lugar nenhum"
        ],
        "certa": 0,
        "exp": "O compilador só percebe a falta quando chega na linha seguinte. Olhe a linha de cima também."
      },
      {
        "t": "quiz",
        "p": "“'cout' is not a member of 'std'” normalmente significa:",
        "op": [
          "Faltou o #include <iostream>",
          "Faltou o ;",
          "A vida está zerada",
          "O PC está lento"
        ],
        "certa": 0,
        "exp": "Sem o include de iostream, o programa não conhece o cout."
      },
      {
        "t": "digitar",
        "p": "Escreva o include que traz o cout.",
        "aceita": [
          "#include <iostream>"
        ],
        "dica": "#include, depois iostream entre < e >.",
        "exp": "Sem ele o programa não conhece o std::cout."
      }
    ]
  },
  "1.5": {
    "resumo": "// começa um comentário. \\n pula linha dentro do texto. Para colocar aspas dentro do texto, use \\\". Os comentários são para você ler depois.",
    "ex": [
      {
        "t": "digitar",
        "p": "Escreva um comentário com o texto: feito por mim",
        "aceita": [
          "// feito por mim"
        ],
        "dica": "Comentário começa com duas barras.",
        "exp": "Tudo depois de // é ignorado pelo compilador."
      },
      {
        "t": "quiz",
        "p": "O que o código std::cout << \"A\\nB\"; mostra?",
        "op": [
          "A e B em linhas separadas",
          "A\\nB",
          "Só A",
          "Erro"
        ],
        "certa": 0,
        "exp": "\\n dentro do texto pula para a linha de baixo."
      },
      {
        "t": "lacuna",
        "p": "Complete para mostrar aspas dentro do texto.",
        "cod": "std::cout << \"Ele disse: ___oi___\" << std::endl;",
        "brancos": [
          {
            "op": [
              "\\\"",
              "'",
              "/",
              "%"
            ],
            "certa": 0
          },
          {
            "op": [
              "\\\"",
              "'",
              "/",
              "%"
            ],
            "certa": 0
          }
        ],
        "exp": "Uma barra antes da aspa (\\\") avisa que ela faz parte do texto."
      },
      {
        "t": "erro",
        "p": "Toque na linha que NÃO é um comentário válido.",
        "cod": "// isto é um comentário\n/* isto também */\n# isto não é comentário em C++",
        "erradas": [
          3
        ],
        "exp": "Em C++ os comentários usam // ou /* */. O # é usado para #include."
      },
      {
        "t": "ordenar",
        "p": "Monte o programa do menu.",
        "linhas": [
          "#include <iostream>",
          "int main() {",
          "    // mostra o menu",
          "    std::cout << \"1 - Jogar\\n2 - Sair\" << std::endl;",
          "    return 0;",
          "}"
        ],
        "exp": "O comentário descreve o que a linha seguinte faz."
      }
    ]
  },
  "2.1": {
    "resumo": "Variável = caixa com tipo, nome e valor. int vida = 100; cria. vida = 80; muda. int é inteiro; float e double têm casas decimais. Para mostrar, o nome vai SEM aspas: std::cout << vida;",
    "ex": [
      {
        "t": "digitar",
        "p": "Crie uma variável inteira chamada vida com valor 100.",
        "aceita": [
          "int vida = 100;",
          "int vida{100};",
          "int vida(100);"
        ],
        "dica": "Tipo, nome, = valor e ;.",
        "exp": "int vida = 100; cria a caixa vida do tipo inteiro com 100 dentro."
      },
      {
        "t": "quiz",
        "p": "Qual tipo guarda 3.14?",
        "op": [
          "float ou double",
          "int",
          "bool",
          "char"
        ],
        "certa": 0,
        "exp": "int só guarda inteiros. Decimais usam float ou double."
      },
      {
        "t": "lacuna",
        "p": "Complete para mostrar o valor da variável.",
        "cod": "int pontos = 50;\nstd::cout << ___ << std::endl;",
        "brancos": [
          {
            "op": [
              "pontos",
              "\"pontos\"",
              "int",
              "50.0"
            ],
            "certa": 0
          }
        ],
        "exp": "Sem aspas mostra o valor da variável. Com aspas mostraria a palavra pontos."
      },
      {
        "t": "quiz",
        "p": "Qual a saída?",
        "cod": "int vida = 100;\nvida = 70;\nstd::cout << vida;",
        "op": [
          "70",
          "100",
          "170",
          "vida"
        ],
        "certa": 0,
        "exp": "A segunda linha troca o valor guardado. Quando mostra, vida vale 70."
      },
      {
        "t": "erro",
        "p": "Toque na linha com erro.",
        "cod": "int vida = 100;\nint vida = 80;\nstd::cout << vida;",
        "erradas": [
          2
        ],
        "exp": "A variável vida já foi criada. Para mudar o valor, escreva só vida = 80; (sem int)."
      },
      {
        "t": "digitar",
        "p": "Crie um float chamado velocidade com valor 5.5.",
        "aceita": [
          "float velocidade = 5.5f;",
          "float velocidade = 5.5;",
          "float velocidade{5.5f};",
          "float velocidade(5.5f);"
        ],
        "dica": "Em float, o valor costuma ter um f no fim.",
        "exp": "float velocidade = 5.5f; — o f diz que é float e não double."
      }
    ]
  },
  "2.2": {
    "resumo": "bool guarda true ou false. char guarda UMA letra entre aspas simples ('A'). std::string guarda texto entre aspas duplas e precisa do #include <string>. Escolha o tipo pelo que vai guardar.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual tipo para guardar “o jogador tem a chave?”",
        "op": [
          "bool",
          "int",
          "char",
          "float"
        ],
        "certa": 0,
        "exp": "É uma pergunta de sim ou não: bool."
      },
      {
        "t": "quiz",
        "p": "Qual tipo para o nome do jogador?",
        "op": [
          "std::string",
          "char",
          "bool",
          "int"
        ],
        "certa": 0,
        "exp": "Nomes e frases usam std::string."
      },
      {
        "t": "lacuna",
        "p": "Complete.",
        "cod": "___ classe = 'M';",
        "brancos": [
          {
            "op": [
              "char",
              "std::string",
              "int",
              "bool"
            ],
            "certa": 0
          }
        ],
        "exp": "Uma letra só entre aspas simples é char."
      },
      {
        "t": "erro",
        "p": "Toque a linha com erro.",
        "cod": "std::string nome = \"Lia\";\nchar classe = \"M\";\nbool vivo = true;",
        "erradas": [
          2
        ],
        "exp": "char usa aspas SIMPLES: 'M'. Aspas duplas fazem texto."
      },
      {
        "t": "digitar",
        "p": "Crie um std::string chamado nome com valor Lia.",
        "aceita": [
          "std::string nome = \"Lia\";",
          "std::string nome{\"Lia\"};",
          "std::string nome(\"Lia\");"
        ],
        "dica": "std::string, nome, = e o texto entre aspas duplas.",
        "exp": "std::string nome = \"Lia\"; cria a variável de texto."
      },
      {
        "t": "quiz",
        "p": "Quais valores um bool aceita?",
        "op": [
          "true e false",
          "0 a 100",
          "Qualquer texto",
          "Só números decimais"
        ],
        "certa": 0,
        "exp": "bool só tem dois valores: true e false."
      }
    ]
  },
  "2.3": {
    "resumo": "cin >> lê um valor; getline lê uma linha. Verifique falhas e use ignore com limite máximo e delimitador de nova linha quando alternar as duas formas.",
    "ex": [
      {
        "t": "digitar",
        "p": "Escreva o comando que lê o número idade do teclado.",
        "aceita": [
          "std::cin >> idade;"
        ],
        "dica": "std::cin, depois >> e o nome da variável.",
        "exp": "cin >> recebe do teclado e guarda na variável."
      },
      {
        "t": "lacuna",
        "p": "Complete para ler uma linha inteira.",
        "cod": "std::string nome;\nstd::___(std::cin, nome);",
        "brancos": [
          {
            "op": [
              "getline",
              "readline",
              "input",
              "scan"
            ],
            "certa": 0
          }
        ],
        "exp": "std::getline lê a linha inteira, inclusive com espaços."
      },
      {
        "t": "quiz",
        "p": "Qual seta usa o cin?",
        "op": [
          ">>",
          "<<",
          "->",
          "=="
        ],
        "certa": 0,
        "exp": "cin >> recebe; cout << envia."
      },
      {
        "t": "quiz",
        "p": "Por que o getline às vezes lê uma linha vazia depois de um cin?",
        "op": [
          "Sobrou o Enter no teclado",
          "O nome está errado",
          "O PC está lento",
          "Falta um ;"
        ],
        "certa": 0,
        "exp": "A quebra de linha pode sobrar. ignore() sozinho descarta um caractere; para descartar a linha restante, use ignore com limite máximo e delimitador de nova linha."
      },
      {
        "t": "ordenar",
        "p": "Ordene para ler a idade.",
        "linhas": [
          "int idade;",
          "std::cout << \"Idade: \";",
          "std::cin >> idade;",
          "std::cout << idade << std::endl;"
        ],
        "exp": "Declara, pergunta, lê e depois usa."
      },
      {
        "t": "quiz",
        "p": "O que acontece com std::cin >> nome se digitar Maria Clara e nome for string?",
        "op": [
          "Lê só Maria",
          "Lê Maria Clara",
          "Dá erro",
          "Nada"
        ],
        "certa": 0,
        "exp": "O cin para no primeiro espaço. Para frases, use getline."
      }
    ]
  },
  "2.4": {
    "resumo": "+ - * / fazem contas. % dá o resto. += soma e guarda. Com dois int, 7 / 2 dá 3 (a parte decimal some). Para 3.5, use um número decimal: 7.0 / 2.",
    "ex": [
      {
        "t": "quiz",
        "p": "Quanto é 7 / 2 com dois int?",
        "op": [
          "3",
          "3.5",
          "4",
          "2"
        ],
        "certa": 0,
        "exp": "Divisão de inteiros descarta a parte decimal."
      },
      {
        "t": "quiz",
        "p": "Quanto é 10 % 3?",
        "op": [
          "1",
          "3",
          "0",
          "3.33"
        ],
        "certa": 0,
        "exp": "% dá o resto: 10 = 3×3 + 1."
      },
      {
        "t": "digitar",
        "p": "Some 25 à variável pontos usando o atalho.",
        "aceita": [
          "pontos += 25;"
        ],
        "dica": "Nome, +=, valor, ;.",
        "exp": "pontos += 25; equivale a pontos = pontos + 25;"
      },
      {
        "t": "quiz",
        "p": "Quanto é 2 + 3 * 4?",
        "op": [
          "14",
          "20",
          "24",
          "9"
        ],
        "certa": 0,
        "exp": "Multiplicação vem antes da soma: 3 × 4 = 12 e 12 + 2 = 14."
      },
      {
        "t": "quiz",
        "p": "Qual a saída?",
        "cod": "int a = 10;\nint b = 4;\nstd::cout << a / b;",
        "op": [
          "2",
          "2.5",
          "3",
          "0"
        ],
        "certa": 0,
        "exp": "Os dois são int: o resultado é inteiro, 2."
      },
      {
        "t": "lacuna",
        "p": "Como saber se numero é par?",
        "cod": "if (numero ___ 2 == 0)",
        "brancos": [
          {
            "op": [
              "%",
              "/",
              "*",
              "+"
            ],
            "certa": 0
          }
        ],
        "exp": "Se o resto da divisão por 2 é 0, o número é par."
      }
    ]
  },
  "2.5": {
    "resumo": "static_cast<float>(valor) converte o tipo com segurança. const marca um valor que não muda. auto deixa o compilador descobrir o tipo. Maiúsculas e minúsculas importam nos nomes.",
    "ex": [
      {
        "t": "digitar",
        "p": "Converta o int vida para float usando static_cast.",
        "aceita": [
          "static_cast<float>(vida)"
        ],
        "dica": "static_cast, o tipo entre < >, e a variável entre parênteses.",
        "exp": "static_cast<float>(vida) devolve a vida como float."
      },
      {
        "t": "quiz",
        "p": "Para que serve const?",
        "op": [
          "Marcar um valor que não pode ser mudado",
          "Criar um laço",
          "Mostrar na tela",
          "Comentar"
        ],
        "certa": 0,
        "exp": "Se alguém tentar mudar uma const, o compilador avisa."
      },
      {
        "t": "erro",
        "p": "Toque na linha com erro.",
        "cod": "const int VIDA_MAX = 100;\nint vida = 40;\nVIDA_MAX = 200;",
        "erradas": [
          3
        ],
        "exp": "VIDA_MAX é const: não pode ser mudada depois de criada."
      },
      {
        "t": "quiz",
        "p": "Qual o tipo de auto x = 2.5f; ?",
        "op": [
          "float",
          "int",
          "double",
          "bool"
        ],
        "certa": 0,
        "exp": "O f no fim indica float."
      },
      {
        "t": "quiz",
        "p": "vida e Vida são a mesma variável?",
        "op": [
          "Não",
          "Sim"
        ],
        "certa": 0,
        "exp": "C++ diferencia maiúsculas de minúsculas."
      },
      {
        "t": "lacuna",
        "p": "Complete para a porcentagem sair decimal.",
        "cod": "float pct = ___<float>(vida) / VIDA_MAX * 100;",
        "brancos": [
          {
            "op": [
              "static_cast",
              "cast",
              "float_of",
              "convert"
            ],
            "certa": 0
          }
        ],
        "exp": "Sem a conversão, dois int dariam 0."
      }
    ]
  },
  "3.1": {
    "resumo": "if (condicao) { ... } else { ... }. O else roda quando a condição é falsa. Comparações: == != > < >= <=. Cuidado: = guarda; == compara.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual operador compara se dois valores são iguais?",
        "op": [
          "==",
          "=",
          "=>",
          "!"
        ],
        "certa": 0,
        "exp": "== compara. Um = só guarda."
      },
      {
        "t": "erro",
        "p": "Toque na linha com erro.",
        "cod": "int vida = 0;\nif (vida = 0) {\n    std::cout << \"Morreu\";\n}",
        "erradas": [
          2
        ],
        "exp": "Na linha 2 deveria ser ==, para comparar."
      },
      {
        "t": "digitar",
        "p": "Escreva a linha que abre um if testando se vida é maior que 0.",
        "aceita": [
          "if (vida > 0) {"
        ],
        "dica": "if, parênteses com a condição, e a chave.",
        "exp": "A condição vai entre parênteses e o bloco entre chaves."
      },
      {
        "t": "quiz",
        "p": "Qual a saída?",
        "cod": "int vida = 0;\nif (vida > 0) {\n    std::cout << \"Vivo\";\n} else {\n    std::cout << \"Game over\";\n}",
        "op": [
          "Game over",
          "Vivo",
          "Nada",
          "Erro"
        ],
        "certa": 0,
        "exp": "vida > 0 é falso, então roda o else."
      },
      {
        "t": "lacuna",
        "p": "Complete: “diferente de”.",
        "cod": "if (vida ___ 0) {",
        "brancos": [
          {
            "op": [
              "!=",
              "=!",
              "<>",
              "=="
            ],
            "certa": 0
          }
        ],
        "exp": "!= significa diferente de."
      },
      {
        "t": "quiz",
        "p": "A pessoa tem 12 anos e a regra é idade >= 12. Passa?",
        "op": [
          "Sim",
          "Não"
        ],
        "certa": 0,
        "exp": ">= inclui o 12."
      }
    ]
  },
  "3.2": {
    "resumo": "&& = E (as duas verdadeiras). || = OU (basta uma). ! = NÃO (inverte). Quando misturar, use parênteses.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que if (a > 5 && b > 5) exige?",
        "op": [
          "Os dois maiores que 5",
          "Um dos dois maior que 5",
          "Nenhum maior que 5",
          "a igual a b"
        ],
        "certa": 0,
        "exp": "&& é E: as duas condições precisam ser verdadeiras."
      },
      {
        "t": "quiz",
        "p": "Qual a saída?",
        "cod": "bool temChave = false;\nint vida = 5;\nif (temChave || vida > 0) {\n    std::cout << \"Passou\";\n} else {\n    std::cout << \"Parou\";\n}",
        "op": [
          "Passou",
          "Parou",
          "Nada",
          "Erro"
        ],
        "certa": 0,
        "exp": "|| é OU: basta uma. vida > 0 é verdadeiro, então passa."
      },
      {
        "t": "quiz",
        "p": "Qual a saída?",
        "cod": "bool vivo = true;\nbool temChave = false;\nif (vivo && temChave) {\n    std::cout << \"Entrou\";\n} else {\n    std::cout << \"Barrado\";\n}",
        "op": [
          "Barrado",
          "Entrou",
          "Nada",
          "Erro"
        ],
        "certa": 0,
        "exp": "&& exige as duas verdadeiras; temChave é false."
      },
      {
        "t": "digitar",
        "p": "Escreva a condição: vida menor ou igual a 0 OU tempo acabou (bool tempoAcabou).",
        "aceita": [
          "if (vida <= 0 || tempoAcabou) {"
        ],
        "dica": "Use <= e ||.",
        "exp": "|| é OU: basta uma das condições."
      },
      {
        "t": "lacuna",
        "p": "Complete: se NÃO tem chave.",
        "cod": "if (___temChave) {",
        "brancos": [
          {
            "op": [
              "!",
              "&&",
              "||",
              "=="
            ],
            "certa": 0
          }
        ],
        "exp": "! inverte o valor."
      },
      {
        "t": "quiz",
        "p": "Qual é o resultado de !true?",
        "op": [
          "false",
          "true",
          "0.5",
          "erro"
        ],
        "certa": 0,
        "exp": "! inverte: o contrário de true é false."
      }
    ]
  },
  "3.3": {
    "resumo": "if / else if / else escolhe entre vários caminhos. O C++ testa de cima para baixo e roda só o primeiro verdadeiro. A ordem importa: comece pelo mais específico.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual a saída?",
        "cod": "int nota = 8;\nif (nota >= 9) std::cout << \"A\";\nelse if (nota >= 7) std::cout << \"B\";\nelse std::cout << \"C\";",
        "op": [
          "B",
          "A",
          "C",
          "AB"
        ],
        "certa": 0,
        "exp": "8 não é >= 9, mas é >= 7: roda o B e para."
      },
      {
        "t": "ordenar",
        "p": "Ordene as condições do else if para dar A, B e C corretamente.",
        "linhas": [
          "if (nota >= 9) {",
          "} else if (nota >= 7) {",
          "} else {"
        ],
        "exp": "Do mais exigente para o menos."
      },
      {
        "t": "quiz",
        "p": "Quantos blocos de um if/else if/else rodam?",
        "op": [
          "Só um",
          "Todos",
          "Nenhum",
          "Dois"
        ],
        "certa": 0,
        "exp": "O primeiro cuja condição for verdadeira, e os outros são ignorados."
      },
      {
        "t": "erro",
        "p": "Toque na linha que deixaria todo mundo com o mesmo conceito.",
        "cod": "if (nota >= 5) {\n    conceito = 'C';\n} else if (nota >= 9) {\n    conceito = 'A';\n}",
        "erradas": [
          1
        ],
        "exp": "Testando >= 5 primeiro, uma nota 10 cai no C. Comece pela condição mais alta."
      },
      {
        "t": "digitar",
        "p": "Escreva a linha que continua o if com outra condição: nota maior ou igual a 7.",
        "aceita": [
          "} else if (nota >= 7) {"
        ],
        "dica": "Fecha a chave, else if e a nova condição.",
        "exp": "else if encadeia uma nova condição."
      }
    ]
  },
  "3.4": {
    "resumo": "switch (variavel) { case 1: ... break; default: ... } compara uma variável com valores fixos. Sem break, o código cai no case de baixo. Aceita tipos integrais e enumerações.",
    "ex": [
      {
        "t": "quiz",
        "p": "Para que serve o break dentro de um case?",
        "op": [
          "Impedir que continue nos cases de baixo",
          "Fechar o programa",
          "Apagar a variável",
          "Reiniciar"
        ],
        "certa": 0,
        "exp": "Sem o break, o C++ continua executando o case seguinte."
      },
      {
        "t": "lacuna",
        "p": "Complete o switch.",
        "cod": "switch (opcao) {\n    case 1:\n        std::cout << \"Jogar\";\n        ___;\n    default:\n        std::cout << \"Invalida\";\n}",
        "brancos": [
          {
            "op": [
              "break",
              "stop",
              "exit",
              "end"
            ],
            "certa": 0
          }
        ],
        "exp": "break sai do switch neste exemplo."
      },
      {
        "t": "quiz",
        "p": "Qual o papel do default?",
        "op": [
          "Roda quando nenhum case combina",
          "Roda sempre primeiro",
          "Cria uma variável",
          "Nada"
        ],
        "certa": 0,
        "exp": "É o plano B do switch."
      },
      {
        "t": "quiz",
        "p": "Um switch aceita std::string?",
        "op": [
          "Não",
          "Sim"
        ],
        "certa": 0,
        "exp": "O switch aceita tipos integrais e enumerações; não aceita std::string diretamente."
      },
      {
        "t": "digitar",
        "p": "Escreva a linha que abre um switch sobre a variável classe.",
        "aceita": [
          "switch (classe) {"
        ],
        "dica": "switch, a variável entre parênteses, e a chave.",
        "exp": "A variável fica entre parênteses."
      },
      {
        "t": "quiz",
        "p": "Qual a saída se opcao vale 2 e faltou o break no case 2?",
        "cod": "switch (opcao) {\n    case 1: std::cout << \"A\"; break;\n    case 2: std::cout << \"B\";\n    case 3: std::cout << \"C\"; break;\n}",
        "op": [
          "BC",
          "B",
          "C",
          "A"
        ],
        "certa": 0,
        "exp": "Sem break no case 2, ele cai para o case 3: aparecem B e C."
      }
    ]
  },
  "3.5": {
    "resumo": "Validar é conferir o que a pessoa digitou antes de usar: ler, validar, usar. return 1; encerra a main avisando que houve problema. Divisão: sempre cheque se o divisor é zero.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que significa validar uma entrada?",
        "op": [
          "Conferir se o valor faz sentido antes de usar",
          "Apagar a entrada",
          "Escrever um comentário",
          "Compilar de novo"
        ],
        "certa": 0,
        "exp": "Pessoas digitam coisas inesperadas. Valide antes de usar."
      },
      {
        "t": "digitar",
        "p": "Escreva a condição que detecta idade inválida: menor que 0 ou maior que 120.",
        "aceita": [
          "if (idade < 0 || idade > 120) {"
        ],
        "dica": "Use < e > com ||.",
        "exp": "|| porque basta uma das duas ser verdadeira para a idade ser inválida."
      },
      {
        "t": "erro",
        "p": "Toque na linha que pode quebrar o programa.",
        "cod": "double a = 10;\ndouble b = 0;\nstd::cout << a / b;",
        "erradas": [
          3
        ],
        "exp": "Divisão por zero. Cheque se b == 0 antes de dividir."
      },
      {
        "t": "ordenar",
        "p": "Ordene o padrão ler → validar → usar.",
        "linhas": [
          "std::cin >> idade;",
          "if (idade < 0) {",
          "    std::cout << \"Idade invalida\";",
          "    return 1;",
          "}",
          "std::cout << idade;"
        ],
        "exp": "Lê, valida (e sai se inválido), só então usa."
      },
      {
        "t": "quiz",
        "p": "O que return 1; faz dentro da main?",
        "op": [
          "Encerra o programa indicando um problema",
          "Soma 1",
          "Reinicia",
          "Nada"
        ],
        "certa": 0,
        "exp": "return 0 = tudo certo; outro valor = problema."
      }
    ]
  },
  "4.1": {
    "resumo": "while (condicao) { corpo; } testa antes; do { corpo; } while (condicao); testa depois e executa ao menos uma vez. Atualize a condição a cada ciclo.",
    "ex": [
      {
        "t": "quiz",
        "p": "Quando do while executa mesmo com condição falsa?",
        "op": [
          "Na primeira passagem.",
          "Somente após duas passagens.",
          "Nunca.",
          "Apenas se houver break."
        ],
        "certa": 0,
        "exp": "Na primeira passagem."
      },
      {
        "t": "quiz",
        "p": "O que garante que o while de passos termina?",
        "op": [
          "Energia diminui a cada passo.",
          "std::cout encerra o laço.",
          "A variável é int.",
          "O compilador limita repetições."
        ],
        "certa": 0,
        "exp": "A variável de controle progride para a saída."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Estado inicial",
          "Verificar condição",
          "Executar ação e atualizar estado",
          "Reavaliar ou sair"
        ],
        "exp": "A energia cai de 5 para 3 e depois 1. O while termina quando 1 >= 2 é falso. O do executa seu corpo antes de verificar."
      }
    ]
  },
  "4.2": {
    "resumo": "for (int i = 0; i < n; ++i) { ... } inicializa i uma vez, testa antes de cada corpo e atualiza depois. Com n positivo, os índices são 0 até n-1. Um contador mede ocorrências; não confunda com o índice.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual parte do for roda uma única vez?",
        "op": [
          "A inicialização.",
          "A condição.",
          "A atualização.",
          "O corpo."
        ],
        "certa": 0,
        "exp": "A inicialização."
      },
      {
        "t": "quiz",
        "p": "Qual expressão produz exatamente n repetições iniciando em zero?",
        "op": [
          "i < n",
          "i <= n",
          "i > n",
          "i == n"
        ],
        "certa": 0,
        "exp": "O intervalo inclui zero e exclui n."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Inicializar contador",
          "Testar limite",
          "Executar corpo",
          "Incrementar e testar novamente"
        ],
        "exp": "Começamos em 1 porque são rótulos, não índices. Após onda 3, ++onda torna 4 e o teste falha."
      }
    ]
  },
  "4.3": {
    "resumo": "break encerra o laço mais interno; continue pula o restante da iteração atual. No for, continue ainda passa pela atualização; no while, retorna à condição. Não deixe o contador sem atualização.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual comando encerra o laço atual?",
        "op": [
          "break.",
          "continue.",
          "return sempre retorna ao início do laço.",
          "++i."
        ],
        "certa": 0,
        "exp": "break."
      },
      {
        "t": "quiz",
        "p": "continue no for faz o quê?",
        "op": [
          "Pula o restante do corpo e executa a atualização.",
          "Encerra o programa.",
          "Ignora a atualização.",
          "Reinicia o índice em zero."
        ],
        "certa": 0,
        "exp": "O for conserva sua etapa de atualização."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Testar próximo candidato",
          "Identificar parada ou item ignorado",
          "Executar ação válida",
          "Continuar ou encerrar"
        ],
        "exp": "2 é pulado e 4 encerra antes de imprimir; 5 nunca é visitado."
      }
    ]
  },
  "4.4": {
    "resumo": "Um for dentro de outro executa todo o laço interno para cada iteração externa. Inicialize o acumulador antes dos dois se quiser total global; dentro do externo se quiser total por onda.",
    "ex": [
      {
        "t": "quiz",
        "p": "Onde inicializar um acumulador global de dois laços?",
        "op": [
          "Antes do laço externo.",
          "Dentro do laço interno.",
          "Depois dos laços.",
          "A cada atualização de coluna."
        ],
        "certa": 0,
        "exp": "Antes do laço externo."
      },
      {
        "t": "quiz",
        "p": "Um laço de 2 por 5 executa o corpo interno quantas vezes?",
        "op": [
          "10",
          "7",
          "5",
          "2"
        ],
        "certa": 0,
        "exp": "Multiplique as dimensões."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Inicializar total",
          "Selecionar linha ou onda",
          "Percorrer elementos internos",
          "Acumular e mostrar total"
        ],
        "exp": "A linha 0 produz três incrementos; linha 1, mais três. O acumulador sobrevive às iterações."
      }
    ]
  },
  "4.5": {
    "resumo": "Inicialize estado antes do loop. Em cada turno leia ação se necessário, valide, atualize, cheque término e mostre estado. Pare imediatamente quando uma condição final for alcançada. Use limites para garantir término.",
    "ex": [
      {
        "t": "quiz",
        "p": "Por que não usar while infinito dentro de Tick?",
        "op": [
          "Bloqueia o retorno do controle à engine e impede o avanço normal dos quadros.",
          "Tick sempre executa em 60 Hz.",
          "Um while controla a GPU automaticamente.",
          "O loop infinito torna a simulação mais rápida."
        ],
        "certa": 0,
        "exp": "Bloqueia o retorno do controle à engine e impede o avanço normal dos quadros."
      },
      {
        "t": "quiz",
        "p": "Quando um inimigo pode contra-atacar nesta regra?",
        "op": [
          "Somente se ainda estiver vivo após receber dano.",
          "Sempre, mesmo morto.",
          "Antes do ataque do jogador.",
          "Apenas no primeiro turno."
        ],
        "certa": 0,
        "exp": "A ordem das regras importa."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Estado inicial",
          "Receber ação do turno",
          "Atualizar e verificar vitória ou derrota",
          "Exibir resultado ou repetir"
        ],
        "exp": "Ataque do jogador acontece primeiro. O inimigo só contra-ataca se ainda estiver vivo. O terceiro turno encerra o combate."
      }
    ]
  },
  "5.1": {
    "resumo": "void Alerta(); é uma declaração (protótipo). void Alerta() { ... } é a definição. Alerta(); é a chamada. A declaração precisa estar visível quando a chamada é compilada.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual a diferença entre declaração e definição?",
        "op": [
          "A declaração informa a assinatura; a definição fornece o corpo.",
          "A definição apenas repete o nome.",
          "A declaração executa o corpo.",
          "São chamadas."
        ],
        "certa": 0,
        "exp": "A declaração informa a assinatura; a definição fornece o corpo."
      },
      {
        "t": "quiz",
        "p": "Qual é uma chamada válida de uma função void sem parâmetros?",
        "op": [
          "Alerta();",
          "void Alerta();",
          "Alerta{};",
          "void Alerta() {}"
        ],
        "certa": 0,
        "exp": "A chamada usa o nome e parênteses, sem tipo."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Declarar assinatura",
          "Chamar função",
          "Executar corpo",
          "Retornar ao chamador"
        ],
        "exp": "O protótipo permite chamar a função antes de sua definição. O controle volta ao main após cada chamada."
      }
    ]
  },
  "5.2": {
    "resumo": "Em int Dano(int base, int bonus), base e bonus são parâmetros. Dano(10, 2) passa argumentos. Parâmetros int por valor recebem cópias independentes; atribuir a eles não altera a variável original.",
    "ex": [
      {
        "t": "quiz",
        "p": "Passar int por valor altera a variável original?",
        "op": [
          "Não, a função recebe uma cópia.",
          "Sim, sempre.",
          "Somente se o argumento tiver nome igual.",
          "Somente com dois parâmetros."
        ],
        "certa": 0,
        "exp": "Não, a função recebe uma cópia."
      },
      {
        "t": "quiz",
        "p": "Em Dano(10,2), o número 10 é o quê?",
        "op": [
          "Argumento.",
          "Tipo de retorno.",
          "Nome do parâmetro.",
          "Declaração."
        ],
        "certa": 0,
        "exp": "Argumento é o valor fornecido."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Escolher argumentos",
          "Copiar valores aos parâmetros",
          "Executar cálculo",
          "Receber resultado"
        ],
        "exp": "A função altera sua cópia de base e devolve 12. O base do main continua 10."
      }
    ]
  },
  "5.3": {
    "resumo": "return valor; encerra a função e entrega um valor compatível com o tipo. void não devolve valor; return; pode encerrar cedo. Toda trajetória alcançável de uma função int comum deve retornar valor. bool permite usar retorno em if.",
    "ex": [
      {
        "t": "quiz",
        "p": "Uma função void entrega um valor ao chamador?",
        "op": [
          "Não.",
          "Sim, sempre 0.",
          "Sim, sempre true.",
          "Apenas se houver cout."
        ],
        "certa": 0,
        "exp": "Não."
      },
      {
        "t": "quiz",
        "p": "Qual tipo de retorno é apropriado para uma regra de permissão?",
        "op": [
          "bool",
          "void",
          "char*",
          "Nenhum"
        ],
        "certa": 0,
        "exp": "A resposta é verdadeira ou falsa."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Definir contrato",
          "Calcular ou agir",
          "Retornar valor se aplicável",
          "Usar retorno no chamador"
        ],
        "exp": "Curar retorna um novo valor limitado; main armazena o retorno, Mostrar apenas imprime."
      }
    ]
  },
  "5.4": {
    "resumo": "Variáveis de um bloco existem no seu escopo; parâmetros pertencem à função. Sobrecarga usa mesmo nome com listas de parâmetros distinguíveis; só mudar retorno não basta. Evite sombrear nomes e depender de globais.",
    "ex": [
      {
        "t": "quiz",
        "p": "Uma variável declarada dentro de um bloco if é acessível após o bloco?",
        "op": [
          "Não, o nome sai do escopo.",
          "Sim, sempre.",
          "Sim, se for int.",
          "Sim, se o if for verdadeiro."
        ],
        "certa": 0,
        "exp": "Não, o nome sai do escopo."
      },
      {
        "t": "quiz",
        "p": "O que permite sobrecarregar funções?",
        "op": [
          "Listas de parâmetros distinguíveis.",
          "Somente tipo de retorno.",
          "Somente nomes de parâmetros.",
          "Somente espaços."
        ],
        "certa": 0,
        "exp": "A seleção usa argumentos e tipos."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Definir assinaturas distintas",
          "Escolher argumentos",
          "Selecionar sobrecarga",
          "Executar com variáveis locais"
        ],
        "exp": "A versão de um argumento dobra; a de dois multiplica por bônus. pontos de main permanece 5."
      }
    ]
  },
  "5.5": {
    "resumo": "Refatore mantendo o comportamento observável. Funções de cálculo retornam estado novo; o loop coordena as chamadas. Nomeie o contrato, teste isoladamente, depois integre. Não use uma função gigante para esconder duplicação.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual benefício de separar Dano da entrada e saída?",
        "op": [
          "É possível testar a regra isoladamente com valores conhecidos.",
          "É obrigatório usar variáveis globais.",
          "Impede todos os bugs.",
          "Dispensa testes."
        ],
        "certa": 0,
        "exp": "É possível testar a regra isoladamente com valores conhecidos."
      },
      {
        "t": "quiz",
        "p": "O que uma refatoração deve preservar?",
        "op": [
          "Comportamento esperado para as mesmas entradas.",
          "Somente nomes.",
          "Somente quantidade de linhas.",
          "Somente aparência."
        ],
        "certa": 0,
        "exp": "Testes verificam equivalência de comportamento."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Identificar regra repetida",
          "Extrair função com contrato",
          "Substituir trechos por chamadas",
          "Testar regressões"
        ],
        "exp": "O main reatribui os retornos. A função garante que vida nunca seja negativa."
      }
    ]
  },
  "6.1": {
    "resumo": "int slots[3]{1,2,3}; é um array nativo de tamanho fixo; std::array<int,3> slots{1,2,3}; também é fixo, oferece size() e at(). Índices válidos são 0 a size()-1; operator[] não verifica limites. at() lança exceção se inválido.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual é o último índice válido de um array com 4 elementos?",
        "op": [
          "3.",
          "4.",
          "1.",
          "5."
        ],
        "certa": 0,
        "exp": "3."
      },
      {
        "t": "quiz",
        "p": "Qual método de std::array verifica o índice?",
        "op": [
          "at()",
          "operator[]",
          "size()",
          "push_back()"
        ],
        "certa": 0,
        "exp": "at verifica o limite; size informa a quantidade."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Definir quantidade de slots",
          "Validar índice",
          "Acessar elemento",
          "Usar o valor"
        ],
        "exp": "O segundo slot tem índice 1. O terceiro, índice 2. size() é 3, não o maior índice."
      }
    ]
  },
  "6.2": {
    "resumo": "std::vector<int> itens; começa vazio. push_back(v) acrescenta um elemento no fim; size() informa a quantidade. empty() indica vazio. at(i) verifica o índice. Crescimento pode realocar elementos e invalidar referências e ponteiros.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual operação acrescenta um valor ao fim do vector?",
        "op": [
          "push_back.",
          "size.",
          "at.",
          "empty."
        ],
        "certa": 0,
        "exp": "push_back."
      },
      {
        "t": "quiz",
        "p": "O que size() retorna?",
        "op": [
          "Quantidade de elementos atuais.",
          "Capacidade máxima fixa.",
          "Último índice.",
          "Primeiro valor."
        ],
        "certa": 0,
        "exp": "O último índice só existe se size > 0."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Começar coleção vazia",
          "Adicionar elementos",
          "Consultar tamanho",
          "Validar e acessar"
        ],
        "exp": "A coleção cresce de zero a dois elementos. O primeiro mantém índice zero."
      }
    ]
  },
  "6.3": {
    "resumo": "std::string guarda caracteres; == compara conteúdo completo. find(texto) devolve posição ou std::string::npos quando não encontra. size() conta unidades char, não necessariamente caracteres Unicode visíveis. std::cin >> texto lê até espaço; getline lê a linha inteira.",
    "ex": [
      {
        "t": "quiz",
        "p": "Como comparar duas std::string por igualdade?",
        "op": [
          "Use ==.",
          "Use =.",
          "Use find sem comparar.",
          "Compare endereços."
        ],
        "certa": 0,
        "exp": "Use ==."
      },
      {
        "t": "quiz",
        "p": "Qual entrada lê uma linha com espaços?",
        "op": [
          "std::getline(std::cin, texto)",
          "std::cin >> texto",
          "texto.size()",
          "texto.find()"
        ],
        "certa": 0,
        "exp": "getline conserva os espaços internos."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Receber texto",
          "Definir critério de comparação",
          "Percorrer ou buscar",
          "Informar encontrado ou ausente"
        ],
        "exp": "A igualdade exige a string inteira. find localiza uma parte."
      }
    ]
  },
  "6.4": {
    "resumo": "push_back adiciona; erase(v.begin()+i) remove o elemento no índice válido. range-based for (int item : v) lê uma cópia de cada elemento. Não execute erase ou push_back durante range-for sobre o mesmo vetor; operações podem invalidar iteradores. Para remover o primeiro, busque índice, remova e pare.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que push_back faz?",
        "op": [
          "Adiciona um elemento ao final.",
          "Remove o primeiro elemento.",
          "Muda todo item.",
          "Ordena o vector."
        ],
        "certa": 0,
        "exp": "Adiciona um elemento ao final."
      },
      {
        "t": "quiz",
        "p": "Qual ação é segura após remover por índice durante a busca do primeiro item?",
        "op": [
          "Encerrar a busca imediatamente.",
          "Usar iterador antigo.",
          "Acessar índice antigo sem validar.",
          "Continuar range-for antigo."
        ],
        "certa": 0,
        "exp": "O percurso posterior deve usar estado atualizado."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Localizar posição",
          "Validar existência",
          "Remover fora do percurso ou sair imediatamente",
          "Percorrer coleção resultante"
        ],
        "exp": "O elemento 6 desaparece e 8 ocupa índice 1. O range-for só percorre depois da remoção."
      }
    ]
  },
  "6.5": {
    "resumo": "struct Item { std::string nome; int quantidade; }; termina com ;. Item i{\"agua\",2}; inicializa campos na ordem; i.quantidade acessa membro. enum class Tipo { Cura, Chave }; usa Tipo::Cura. O enum class não converte implicitamente para int.",
    "ex": [
      {
        "t": "quiz",
        "p": "Como acessar a categoria Cura de enum class Tipo?",
        "op": [
          "Tipo::Cura.",
          "Cura sem qualificação, sempre.",
          "Tipo.Cura.",
          "int::Cura."
        ],
        "certa": 0,
        "exp": "Tipo::Cura."
      },
      {
        "t": "quiz",
        "p": "Qual vantagem de uma struct no inventário?",
        "op": [
          "Agrupa informações relacionadas em um único elemento.",
          "Todos os campos viram globais.",
          "Não precisa validar dados.",
          "O vetor se torna infinito."
        ],
        "certa": 0,
        "exp": "Os campos são manipulados em conjunto."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Definir categoria",
          "Agrupar campos",
          "Criar objetos",
          "Consultar dados e decidir"
        ],
        "exp": "A estrutura mantém nome, quantidade e tipo juntos. O tipo guia a regra."
      }
    ]
  },
  "7.1": {
    "resumo": "int& alias = vida; cria outro nome para o mesmo int, deve ser inicializada e não pode ser religada. void Curar(int& vida) recebe referência; void Curar(int vida) recebe cópia. A chamada é igual, mas a assinatura indica a diferença.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que int& representa em um parâmetro?",
        "op": [
          "Uma referência a um int existente.",
          "Uma cópia que pode ser religada.",
          "Um endereço impresso.",
          "Uma função sem retorno."
        ],
        "certa": 0,
        "exp": "Uma referência a um int existente."
      },
      {
        "t": "quiz",
        "p": "Qual assinatura modifica a variável int original?",
        "op": [
          "void Alterar(int& x)",
          "void Alterar(int x)",
          "int Alterar(int x) sem guardar retorno",
          "void Alterar(const int& x)"
        ],
        "certa": 0,
        "exp": "A referência não const permite modificação."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Identificar objeto original",
          "Vincular parâmetro por referência",
          "Modificar o mesmo objeto",
          "Observar estado no chamador"
        ],
        "exp": "Copia modifica somente o parâmetro local; Referencia acrescenta 2 à variável do main."
      }
    ]
  },
  "7.2": {
    "resumo": "int* p = &vida; guarda endereço; &vida obtém endereço; *p acessa o objeto apontado quando válido. nullptr representa ausência. p != nullptr é necessário, mas não prova que um objeto ainda existe. Para membro de struct, p->vida equivale a (*p).vida.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual operador obtém o endereço de uma variável?",
        "op": [
          "&.",
          "*.",
          "->.",
          "==."
        ],
        "certa": 0,
        "exp": "&."
      },
      {
        "t": "quiz",
        "p": "O que nullptr indica?",
        "op": [
          "Ausência de objeto apontado.",
          "Valor zero de vida.",
          "Objeto automaticamente criado.",
          "Memória sempre liberada."
        ],
        "certa": 0,
        "exp": "Ponteiro nulo não deve ser dereferenciado."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Criar objeto válido",
          "Escolher endereço ou nullptr",
          "Verificar ausência e tempo de vida",
          "Acessar objeto somente se válido"
        ],
        "exp": "O ponteiro inicialmente não aponta para objeto. Depois aponta para vida, que permanece viva no main."
      }
    ]
  },
  "7.3": {
    "resumo": "const Personagem& p vincula a um objeto e impede alteração de membros comuns através de p. Não garante que outros acessos não alterem o objeto. Uma referência ou ponteiro só deve ser usado enquanto o objeto referenciado estiver vivo; retornar referência a variável local é inválido.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual assinatura lê uma struct sem copiar e sem modificar por esse acesso?",
        "op": [
          "Uma função que recebe const Personagem&.",
          "Personagem* sem verificar.",
          "Personagem& mutável, sempre.",
          "int sem campos."
        ],
        "certa": 0,
        "exp": "Uma função que recebe const Personagem&."
      },
      {
        "t": "quiz",
        "p": "O que acontece com um objeto local comum ao sair de seu bloco?",
        "op": [
          "Seu tempo de vida termina.",
          "Vive para sempre.",
          "Vira nullptr automaticamente.",
          "É copiado para todos os ponteiros."
        ],
        "certa": 0,
        "exp": "Ponteiros e referências para ele ficam inválidos."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Identificar objeto vivo",
          "Passar por const referência",
          "Ler sem modificar",
          "Retornar valor independente"
        ],
        "exp": "As funções recebem o objeto por const& e devolvem valores independentes. Nome retorna string por valor; não retorna referência a uma local."
      }
    ]
  },
  "7.4": {
    "resumo": "Objetos locais comuns têm duração automática (frequentemente na stack). Alocação dinâmica é frequentemente na heap; são modelos de implementação, não garantias universais. RAII adquire recursos na inicialização e libera na destruição. vector gerencia sua memória; prefira objetos locais e containers a new/delete manuais.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual é a ideia central de RAII?",
        "op": [
          "Vincular a propriedade de um recurso ao tempo de vida de um objeto.",
          "Usar new em todo int.",
          "Nunca destruir objetos.",
          "Liberar tudo apenas ao fechar o jogo."
        ],
        "certa": 0,
        "exp": "Vincular a propriedade de um recurso ao tempo de vida de um objeto."
      },
      {
        "t": "quiz",
        "p": "Quem libera a memória administrada por um std::vector local?",
        "op": [
          "O próprio vector durante sua destruição.",
          "O estudante deve usar delete[] em data().",
          "A variável size().",
          "O operador cout."
        ],
        "certa": 0,
        "exp": "O container é o proprietário de sua memória."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Criar objeto responsável",
          "Usar recurso enquanto vivo",
          "Sair do escopo",
          "Destruir objeto e liberar recurso"
        ],
        "exp": "O vector local é destruído ao sair das chaves e libera a memória que administra. Nenhum delete é necessário."
      }
    ]
  },
  "7.5": {
    "resumo": "std::make_unique<T>(...) cria objeto com unique_ptr. Não é copiável; std::move transfere propriedade. reset() libera o objeto e deixa o ponteiro vazio. shared_ptr mantém propriedade compartilhada por contagem; weak_ptr observa sem manter propriedade e evita ciclos quando adequado. Para UObject da Unreal, use mecanismos próprios de GC, não unique_ptr/shared_ptr padrão como donos.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual smart pointer representa propriedade exclusiva?",
        "op": [
          "std::unique_ptr.",
          "std::shared_ptr.",
          "int*.",
          "std::weak_ptr."
        ],
        "certa": 0,
        "exp": "std::unique_ptr."
      },
      {
        "t": "quiz",
        "p": "Qual recurso libera o objeto de um unique_ptr e deixa-o vazio?",
        "op": [
          "reset()",
          "get()",
          "std::cout",
          "size()"
        ],
        "certa": 0,
        "exp": "reset encerra a propriedade atual."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de raciocínio para este conceito.",
        "linhas": [
          "Criar dono exclusivo",
          "Usar objeto enquanto dono existe",
          "Transferir ou descartar",
          "Verificar ausência antes de acessar"
        ],
        "exp": "Após move o unique_ptr de origem fica vazio. reset destrói o int; nenhum acesso ocorre depois."
      }
    ]
  },
  "8.1": {
    "resumo": "class Player { public: int vida=10; void Dano(int n) { vida-=n; } }; declara um tipo; Player a; cria uma instância. a.Dano(3) chama um método sobre a. public torna membros acessíveis. A classe termina com ponto e vírgula. Nesta aula os campos públicos facilitam a observação; na aula 8.3 vamos protegê-los.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que é uma instância?",
        "op": [
          "Um objeto criado a partir de um tipo.",
          "Um arquivo de cabeçalho.",
          "Uma função global.",
          "Uma cópia do compilador."
        ],
        "certa": 0,
        "exp": "Um objeto criado a partir de um tipo."
      },
      {
        "t": "quiz",
        "p": "Qual ação altera somente o jogador b?",
        "op": [
          "Player.Dano(2);",
          "b.Dano(2);",
          "a.Dano(2);",
          "int b=2;"
        ],
        "certa": 1,
        "exp": "O objeto antes do ponto recebe a chamada."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Definir o tipo",
          "Criar duas instâncias",
          "Chamar método de uma",
          "Consultar ambos os estados"
        ],
        "exp": "a e b são instâncias independentes. O dano 3 modifica somente a."
      }
    ]
  },
  "8.2": {
    "resumo": "explicit Arma(int n) : municao(n) {} é construtor com lista de inicialização. Não tem tipo de retorno. explicit impede conversão implícita de int para Arma. ~Arma() é destrutor, sem parâmetros. Objetos locais são destruídos em ordem inversa à construção. Não chame destrutor manualmente em objetos locais.",
    "ex": [
      {
        "t": "quiz",
        "p": "Quando termina a vida de um objeto local automático?",
        "op": [
          "Quando o objeto é lido.",
          "Ao sair do seu escopo.",
          "Apenas ao reiniciar o PC.",
          "Quando chama cout."
        ],
        "certa": 1,
        "exp": "Ao sair do seu escopo."
      },
      {
        "t": "quiz",
        "p": "Como inicializar o membro municao com n antes do corpo?",
        "op": [
          "void Arma(int n);",
          "~Arma(int n);",
          "Arma(int n) : municao(n) {}",
          "Arma() : n(municao) {}"
        ],
        "certa": 2,
        "exp": "A lista inicializa membros antes do corpo."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Escolher argumentos",
          "Construir e inicializar",
          "Usar o objeto",
          "Encerrar o escopo"
        ],
        "exp": "As duas armas já possuem munição válida ao chegar à primeira chamada de cout."
      }
    ]
  },
  "8.3": {
    "resumo": "private impede acesso direto fora da classe (exceto membros e amigos); public expõe a interface; protected também dá acesso a classes derivadas, mas não ao chamador comum. this é o ponteiro para o objeto atual em um método não estático; this->vida distingue o membro de um parâmetro homônimo. std::clamp(v,0,10) retorna valor limitado (C++17, <algorithm>).",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual a finalidade de private?",
        "op": [
          "Criar objetos automaticamente.",
          "Tornar métodos virtuais.",
          "Restringir o acesso direto aos membros.",
          "Alocar no heap."
        ],
        "certa": 2,
        "exp": "Restringir o acesso direto aos membros."
      },
      {
        "t": "quiz",
        "p": "O que this->vida representa em um método?",
        "op": [
          "Uma variável global.",
          "A vida de todos os jogadores.",
          "Uma nova instância.",
          "O membro vida do objeto atual."
        ],
        "certa": 3,
        "exp": "this aponta para a instância que recebeu a chamada."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Identificar a regra do estado",
          "Tornar o dado privado",
          "Validar no método público",
          "Consultar pela interface"
        ],
        "exp": "O campo não fica negativo; o acesso externo ocorre pela interface pública."
      }
    ]
  },
  "8.4": {
    "resumo": "bool PodeUsar() const é um método de consulta que não modifica membros comuns. bool Usar() é uma ação que pode modificar o estado. O método de ação pode chamar a consulta e retornar false antes de modificar. O const após os parênteses qualifica o objeto recebido pelo método.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que indica const após a assinatura de um método?",
        "op": [
          "Que o objeto nunca muda.",
          "Que o método é privado.",
          "Que não pode retornar valor.",
          "Que o método não modifica membros comuns do objeto por esse acesso."
        ],
        "certa": 3,
        "exp": "Que o método não modifica membros comuns do objeto por esse acesso."
      },
      {
        "t": "quiz",
        "p": "Qual método deve consumir munição?",
        "op": [
          "Disparar()",
          "PodeDisparar() const",
          "Municao() const",
          "Nome() const"
        ],
        "certa": 0,
        "exp": "A alteração pertence à ação, não à consulta."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Definir dados",
          "Consultar possibilidade",
          "Executar ação se permitida",
          "Informar sucesso e estado"
        ],
        "exp": "A terceira tentativa falha porque a munição chegou a zero."
      }
    ]
  },
  "8.5": {
    "resumo": "Player.h contém class Player e declarações. Player.cpp inclui \"Player.h\" e define int Player::Vida() const { return vida; }. :: qualifica o nome no escopo da classe. Proteja o cabeçalho com #pragma once (MSVC/GCC) ou include guards. Compile todos os .cpp necessários, não o cabeçalho isoladamente. O laboratório aceita um único .cpp; use a versão reunida para testes de saída.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que Player::Vida identifica?",
        "op": [
          "O método Vida no escopo de Player.",
          "Uma variável global.",
          "Uma macro do compilador.",
          "Uma classe derivada."
        ],
        "certa": 0,
        "exp": "O método Vida no escopo de Player."
      },
      {
        "t": "quiz",
        "p": "Por que usar #pragma once no cabeçalho?",
        "op": [
          "Executar main apenas uma vez.",
          "Evitar inclusão repetida na mesma unidade de tradução.",
          "Compilar sem linker.",
          "Ocultar métodos privados."
        ],
        "certa": 1,
        "exp": "O cabeçalho não deve redefinir a classe a cada inclusão."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Declarar a classe",
          "Definir os métodos",
          "Incluir no arquivo principal",
          "Compilar e ligar as fontes"
        ],
        "exp": "A classe contém a declaração e a definição aparece depois. Essa forma permite testar no laboratório."
      }
    ]
  },
  "9.1": {
    "resumo": "class Chefe : public Inimigo declara herança pública. A classe derivada pode usar a interface pública e membros protected da base, mas não private diretamente. class Inimigo { Vida vida; }; declara composição: o membro é parte do objeto e dura enquanto ele dura. Prefira composição quando não há relação de substituição.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que composição representa?",
        "op": [
          "Um objeto contém ou usa outro como parte.",
          "Uma classe copia todo código da outra.",
          "Um método é virtual.",
          "Um tipo é sempre abstrato."
        ],
        "certa": 0,
        "exp": "Um objeto contém ou usa outro como parte."
      },
      {
        "t": "quiz",
        "p": "Qual relação combina com Chefe : public Inimigo?",
        "op": [
          "Chefe contém um Inimigo por valor.",
          "Chefe é um Inimigo.",
          "Chefe é um inteiro.",
          "Chefe tem uma função main."
        ],
        "certa": 1,
        "exp": "Herança pública representa um tipo substituível."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Identificar relação é-um/tem-um",
          "Escolher estrutura",
          "Delegar comportamento",
          "Testar substituição ou parte"
        ],
        "exp": "Inimigo não replica a regra de vida: apenas delega ao objeto Vida."
      }
    ]
  },
  "9.2": {
    "resumo": "virtual int Dano() const permite despacho dinâmico; int Dano() const override na derivada exige assinatura compatível. virtual ~Inimigo() = default permite destruição segura via ponteiro base proprietário. Passar por valor como Inimigo pode fatiar o objeto e perder a parte derivada.",
    "ex": [
      {
        "t": "quiz",
        "p": "Por que usar override?",
        "op": [
          "Para tornar todos os dados públicos.",
          "O compilador verifica se o método sobrescreve uma função virtual.",
          "Para criar heap.",
          "Para evitar qualquer chamada de função."
        ],
        "certa": 1,
        "exp": "O compilador verifica se o método sobrescreve uma função virtual."
      },
      {
        "t": "quiz",
        "p": "Qual parâmetro preserva polimorfismo sem cópia?",
        "op": [
          "Inimigo alvo",
          "int alvo",
          "const Inimigo& alvo",
          "char alvo"
        ],
        "certa": 2,
        "exp": "A referência preserva o tipo real."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Definir contrato virtual",
          "Sobrescrever na derivada",
          "Vincular referência base",
          "Chamar implementação real"
        ],
        "exp": "A referência não cria uma cópia do inimigo. A função virtual retorna 12 para Chefe."
      }
    ]
  },
  "9.3": {
    "resumo": "virtual int Usar() const = 0 declara função virtual pura; a classe é abstrata e não pode ser instanciada diretamente. Derivadas concretas implementam funções puras restantes. Use destrutor virtual na interface. Um componente de vida pode ser membro de classes concretas, independentemente de herança.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que = 0 significa em uma declaração virtual?",
        "op": [
          "Um retorno fixo zero.",
          "Um ponteiro nulo.",
          "Uma função virtual pura.",
          "Um método estático."
        ],
        "certa": 2,
        "exp": "Uma função virtual pura."
      },
      {
        "t": "quiz",
        "p": "Qual recurso permite usar Porta e Bau pela mesma função?",
        "op": [
          "Uma cópia por valor da interface.",
          "Um int para representar a classe inteira.",
          "Uma macro.",
          "Uma referência para a interface abstrata."
        ],
        "certa": 3,
        "exp": "A referência aceita qualquer derivada concreta válida."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Definir contrato",
          "Implementar tipos concretos",
          "Receber referência da interface",
          "Executar comportamento"
        ],
        "exp": "Porta e Bau implementam o mesmo contrato com retornos diferentes."
      }
    ]
  },
  "9.4": {
    "resumo": "Breakpoint pausa antes da instrução indicada, quando há código executável associado. Em Visual Studio com configuração Debug: F9 alterna breakpoint, F5 inicia/continua, F10 Step Over, F11 Step Into, Shift+F11 Step Out (atalhos padrão). Locals/Autos mostram variáveis; Watch permite acompanhar expressões. Não altere valores no depurador para mascarar o bug.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual a finalidade de um breakpoint?",
        "op": [
          "Corrigir automaticamente o código.",
          "Aumentar FPS.",
          "Executar sem compilar.",
          "Pausar a execução para inspecionar o estado."
        ],
        "certa": 3,
        "exp": "Pausar a execução para inspecionar o estado."
      },
      {
        "t": "quiz",
        "p": "Qual comando entra na função chamada, no perfil padrão do Visual Studio?",
        "op": [
          "F11 (Step Into).",
          "F10 (Step Over).",
          "Ctrl+S.",
          "F9."
        ],
        "certa": 0,
        "exp": "Step Into acompanha a função chamada."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Reproduzir com entrada fixa",
          "Pausar antes da mudança",
          "Inspecionar valores",
          "Corrigir e repetir testes"
        ],
        "exp": "Dano(8,3) retorna 5. Recrie o bug substituindo - por + e observe 11."
      }
    ]
  },
  "9.5": {
    "resumo": "Call Stack mostra quadros das chamadas ativas, normalmente com função atual no topo. Em Debug > Windows > Call Stack, selecione um quadro para ver seu contexto. F11 entra e Shift+F11 sai da função. Uma entrada inválida tratada não é crash; divisão inteira por zero é comportamento indefinido, não uma exceção C++ garantida.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que a call stack mostra?",
        "op": [
          "A cadeia de chamadas atualmente ativas.",
          "Todas as funções do projeto.",
          "Todo histórico de variáveis.",
          "Os arquivos de textura."
        ],
        "certa": 0,
        "exp": "A cadeia de chamadas atualmente ativas."
      },
      {
        "t": "quiz",
        "p": "O que fazer primeiro ao receber erro de lógica?",
        "op": [
          "Apagar todas as funções.",
          "Reproduzir com entrada e resultado esperado conhecidos.",
          "Trocar de compilador sem investigar.",
          "Ignorar se compilou."
        ],
        "certa": 1,
        "exp": "Reproduzir permite localizar a primeira divergência."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Fixar entrada que reproduz",
          "Pausar na função final",
          "Inspecionar quadros chamadores",
          "Corrigir a causa e testar"
        ],
        "exp": "A sequência de chamadas é main → Atacar → Calcular."
      }
    ]
  },
  "10.1": {
    "resumo": "std::map<int,int> associa chave a quantidade e ordena por chave; std::unordered_map tem busca média constante, pior caso linear. find retorna iterador ou end(); it->second é valor associado. operator[] insere valor padrão quando a chave falta. Use find para consultar sem alterar. Na Unreal, TArray, TMap e FString são tipos próprios, não substituições sintáticas diretas de vector, map e string.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual método busca chave sem inserir?",
        "op": [
          "find()",
          "operator[]",
          "push_back()",
          "clear()"
        ],
        "certa": 0,
        "exp": "find()"
      },
      {
        "t": "quiz",
        "p": "Qual container mantém chaves ordenadas?",
        "op": [
          "std::unordered_map",
          "std::map",
          "std::vector sem sort",
          "std::string"
        ],
        "certa": 1,
        "exp": "map mantém ordenação segundo seu comparador."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Escolher chave",
          "Escolher container",
          "Buscar sem inserir",
          "Tratar ausência"
        ],
        "exp": "find encontra a chave 4 e lê o valor 8 sem inserir nada."
      }
    ]
  },
  "10.2": {
    "resumo": "std::count_if(inicio,fim,predicado) conta elementos aprovados; std::sort ordena intervalo mutável. [](int v){return v>0;} é uma lambda sem captura. [limite] copia a variável externa para a função; [&limite] referencia, exigindo vida válida. O comparador de sort deve definir ordenação estrita; use > para decrescente, nunca >=.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que [limite] faz em uma lambda?",
        "op": [
          "Cria vetor chamado limite.",
          "Captura limite por valor.",
          "Captura sempre por referência.",
          "Define tipo de retorno int."
        ],
        "certa": 1,
        "exp": "Captura limite por valor."
      },
      {
        "t": "quiz",
        "p": "Qual algoritmo conta elementos que passam em condição?",
        "op": [
          "std::sort",
          "std::find",
          "std::count_if",
          "std::clamp"
        ],
        "certa": 2,
        "exp": "count_if conta os elementos cujo predicado retorna true."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Definir critério",
          "Preparar intervalo",
          "Aplicar algoritmo",
          "Interpretar retorno"
        ],
        "exp": "O predicado rejeita 0 e aprova 5 e 2; a contagem final é 2."
      }
    ]
  },
  "10.3": {
    "resumo": "template<typename T> T Maior(T a,T b) {return a>b?a:b;} permite deduzir T de argumentos compatíveis. auto deduz tipo na inicialização; auto x=valor copia, auto& x=valor referencia, const auto& lê sem copiar. Tipos distintos podem impedir dedução; templates normalmente ficam definidos em cabeçalhos. C++20 acrescenta concepts e ranges; aqui usamos C++17 compatível com o laboratório.",
    "ex": [
      {
        "t": "quiz",
        "p": "Qual declaração permite modificar o original sem cópia?",
        "op": [
          "auto x = valor;",
          "const auto& x = valor;",
          "auto& x = valor;",
          "int x = valor;"
        ],
        "certa": 2,
        "exp": "auto& x = valor;"
      },
      {
        "t": "quiz",
        "p": "Onde normalmente fica a definição de um template usado em vários .cpp?",
        "op": [
          "Somente no executável.",
          "No arquivo de configuração.",
          "Em outro .cpp sem instanciação explícita.",
          "No cabeçalho incluído pelos chamadores."
        ],
        "certa": 3,
        "exp": "A definição deve estar disponível para instanciação usual."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Identificar operação comum",
          "Declarar parâmetro de tipo",
          "Instanciar com tipos concretos",
          "Verificar dedução e resultado"
        ],
        "exp": "Maior é instanciado com int; a regra também pode operar sobre tipos comparáveis."
      }
    ]
  },
  "10.4": {
    "resumo": "vector<unique_ptr<Item>> mantém propriedade exclusiva de vários objetos. make_unique cria; move transfere. shared_ptr compartilha propriedade; weak_ptr observa, lock() devolve shared_ptr válido ou vazio. Evite ciclos de shared_ptr usando weak_ptr onde a relação não é de propriedade. Na Unreal, TUniquePtr/TSharedPtr são para objetos C++ adequados, não para possuir UObject; TObjectPtr/UPROPERTY e TWeakObjectPtr participam de regras próprias do motor.",
    "ex": [
      {
        "t": "quiz",
        "p": "O que weak_ptr::lock() retorna após o objeto expirar?",
        "op": [
          "Uma referência pendente obrigatória.",
          "Um int zero.",
          "Um objeto novo.",
          "Um shared_ptr vazio."
        ],
        "certa": 3,
        "exp": "Um shared_ptr vazio."
      },
      {
        "t": "quiz",
        "p": "Qual tipo representa coleção de proprietários exclusivos?",
        "op": [
          "std::vector<std::unique_ptr<Item>>",
          "std::vector<Item*> sem contrato",
          "std::weak_ptr<Item>",
          "std::vector<int>"
        ],
        "certa": 0,
        "exp": "Cada unique_ptr administra um objeto exclusivo."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Identificar proprietário",
          "Escolher ponteiro apropriado",
          "Transferir ou observar",
          "Verificar duração e descarte"
        ],
        "exp": "O vector possui os itens. erase destrói o primeiro e o segundo permanece disponível."
      }
    ]
  },
  "10.5": {
    "resumo": "enum class Estado { Calmo, Alerta, Derrotado }; delimita os estados. Uma função Estado Atualizar(Estado atual,int evento) retorna estado novo, sem entrada/saída; isso facilita testar. switch trata cada estado. Defina estado inicial, eventos, transições proibidas e estado terminal. assert verifica condições em builds sem NDEBUG; em Release pode ser removido. Testes externos continuam necessários.",
    "ex": [
      {
        "t": "quiz",
        "p": "Por que separar Atualizar de cout e cin?",
        "op": [
          "Para testar a lógica com entradas e retornos previsíveis.",
          "Para eliminar todas as condições.",
          "Para impedir funções.",
          "Para converter tudo em ponteiros."
        ],
        "certa": 0,
        "exp": "Para testar a lógica com entradas e retornos previsíveis."
      },
      {
        "t": "quiz",
        "p": "O que acontece com assert quando NDEBUG está definido?",
        "op": [
          "Sempre lança exceção.",
          "Pode ser desativado pela macro.",
          "Sempre encerra o jogo.",
          "Passa a testar o dobro."
        ],
        "certa": 1,
        "exp": "Não dependa de assert para validar entrada do usuário em Release."
      },
      {
        "t": "ordenar",
        "p": "Ordene o fluxo de implementação.",
        "linhas": [
          "Definir estados e eventos",
          "Criar tabela de transições",
          "Implementar função pura",
          "Testar transições e casos proibidos"
        ],
        "exp": "Estado Calmo recebe ruído e vira Alerta. Estados terminais não voltam por evento comum."
      }
    ]
  },
  "11.1": {
    "resumo": "A engine oferece um mundo, entrada, física e renderização; você programa regras, não recria o motor. Um projeto .uproject descreve módulos e plugins. Source contém .h, .cpp e .Build.cs. UBT resolve módulos e invoca o compilador; UHT gera metadados para classes refletidas. Development Editor / Win64 compila o alvo do editor; Play in Editor (PIE) inicia uma sessão de jogo, não um executável distribuível.",
    "ex": [
      {
        "p": "Qual arquivo descreve o projeto UE?",
        "op": [
          ".uproject",
          ".exe",
          ".png",
          "manifest.json"
        ],
        "certa": 0,
        "exp": "Resposta: .uproject. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Qual alvo compila o editor?",
        "op": [
          "Shipping de console",
          "Development Editor",
          "PIE",
          "UMG"
        ],
        "certa": 1,
        "exp": "Resposta: Development Editor. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  },
  "11.2": {
    "resumo": "Um personagem, uma porta e um componente de vida têm responsabilidades diferentes. Composição evita duplicar regras em cada Actor. AActor existe no mundo; UActorComponent adiciona comportamento sem transform próprio; USceneComponent tem transform; APawn pode ser possuído; ACharacter é Pawn especializado com cápsula e CharacterMovement. UObjects são geridos pela coleta de lixo da UE; use referências rastreadas (UPROPERTY/TObjectPtr) para membros UObject quando apropriado, nunca delete um Actor manualmente.",
    "ex": [
      {
        "p": "Qual tipo adiciona comportamento sem transform?",
        "op": [
          "USceneComponent",
          "UActorComponent",
          "ACharacter",
          "APawn"
        ],
        "certa": 1,
        "exp": "Resposta: UActorComponent. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Qual tipo oferece CharacterMovement?",
        "op": [
          "UActorComponent",
          "UGameInstance",
          "ACharacter",
          "UUserWidget"
        ],
        "certa": 2,
        "exp": "Resposta: ACharacter. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  },
  "11.3": {
    "resumo": "A engine chama eventos. Não crie um while infinito para simular o game loop dentro de BeginPlay. GameMode define regras e classes padrão (no multiplayer é do servidor); PlayerController representa controle do jogador; Character contém corpo/movimento. BeginPlay inicializa instância; Tick(DeltaTime) é atualização quando habilitada, não frequência fixa; EndPlay limpa recursos. A configuração do mapa pode substituir o GameMode de Project Settings.",
    "ex": [
      {
        "p": "Qual classe define o Pawn padrão?",
        "op": [
          "Widget",
          "StaticMesh",
          "GameMode",
          "Texture"
        ],
        "certa": 2,
        "exp": "Resposta: GameMode. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Como calcular tempo em Tick?",
        "op": [
          "Somar 1 por frame",
          "Usar while infinito",
          "Contar Actors",
          "Somar DeltaTime"
        ],
        "certa": 3,
        "exp": "Resposta: Somar DeltaTime. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  },
  "11.4": {
    "resumo": "Ação do jogador e estado do personagem devem ser separados: apertar Shift pede corrida; a regra decide se ela é permitida. Enhanced Input usa Input Action (IA), Input Mapping Context (IMC) e subsystem do jogador local. Started, Completed e Canceled representam mudanças; Triggered pode ocorrer a cada frame. CharacterMovement.MaxWalkSpeed limita velocidade (cm/s). Stamina é recurso consumido por segundo com DeltaTime e limitado por FMath::Clamp. Não multiplique AddMovementInput por DeltaTime no CharacterMovement.",
    "ex": [
      {
        "p": "Qual evento usar para pedir corrida uma vez?",
        "op": [
          "Triggered a cada frame",
          "Tick sem input",
          "EndPlay",
          "Started"
        ],
        "certa": 3,
        "exp": "Resposta: Started. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Como limitar stamina?",
        "op": [
          "FMath::Clamp",
          "Somar sem limite",
          "Converter em bool",
          "Multiplicar FPS"
        ],
        "certa": 0,
        "exp": "Resposta: FMath::Clamp. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  },
  "11.5": {
    "resumo": "Blueprints são úteis para conectar assets e eventos; C++ mantém as regras consistentes. Não deixe a UI escrever diretamente em vida. UCLASS marca classe refletida; GENERATED_BODY() insere declarações geradas; UPROPERTY controla reflexão, editor e exposição a BP; UFUNCTION(BlueprintCallable) permite chamar função; BlueprintPure consulta dados sem efeitos pretendidos. EditAnywhere não implica BlueprintReadWrite. Inclua .generated.h por último; mude cabeçalhos com o editor fechado.",
    "ex": [
      {
        "p": "Qual macro permite chamada Blueprint?",
        "op": [
          "UFUNCTION(BlueprintCallable)",
          "UPROPERTY(EditAnywhere)",
          "GENERATED_BODY sozinho",
          "UE_LOG"
        ],
        "certa": 0,
        "exp": "Resposta: UFUNCTION(BlueprintCallable). Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Onde fica generated.h?",
        "op": [
          "Antes de CoreMinimal",
          "Último include do cabeçalho",
          "No .cpp somente",
          "Em Content"
        ],
        "certa": 1,
        "exp": "Resposta: Último include do cabeçalho. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  },
  "12.1": {
    "resumo": "Interagir exige saber o alvo e a distância. Overlap detecta entrada em um volume; trace consulta o caminho entre dois pontos. Block impede passagem ou encerra trace no canal escolhido; Overlap sinaliza interseção se configurado; Ignore não participa. FHitResult contém resultado. LineTraceSingleByChannel retorna o primeiro bloqueio no canal. Distâncias padrão em centímetros. Não atravesse paredes ou interaja com o próprio Pawn.",
    "ex": [
      {
        "p": "O que um trace por canal retorna primeiro?",
        "op": [
          "Todos os Actors do mapa",
          "Primeiro bloqueio",
          "A chave sempre",
          "O GameMode"
        ],
        "certa": 1,
        "exp": "Resposta: Primeiro bloqueio. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Como restringir overlap ao jogador?",
        "op": [
          "Ignorar Other Actor",
          "Executar no Tick",
          "Validar Other Actor",
          "Aumentar FPS"
        ],
        "certa": 2,
        "exp": "Resposta: Validar Other Actor. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  },
  "12.2": {
    "resumo": "Uma chave muda o inventário, uma alavanca muda o estado de energia e uma porta consulta ambos. Um contrato comum evita um cast diferente para cada objeto. Uma interface UE tem UINTERFACE e uma classe I correspondente. BlueprintNativeEvent permite implementação C++ padrão ou override Blueprint; para chamar implementações refletidas use I...::Execute_Interact(Alvo, Jogador), após ImplementsInterface. Para o protótipo, o componente Vitals mantém bHasKey e bPowerOn, somente mutáveis por funções explícitas.",
    "ex": [
      {
        "p": "O que evita abrir porta repetidamente?",
        "op": [
          "Mais um Tick",
          "Mais polígonos",
          "Estado bOpen",
          "Recriar a porta"
        ],
        "certa": 2,
        "exp": "Resposta: Estado bOpen. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Por que usar interface?",
        "op": [
          "Mudar resolução",
          "Substituir compilador",
          "Duplicar casts",
          "Contrato comum de interação"
        ],
        "certa": 3,
        "exp": "Resposta: Contrato comum de interação. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  },
  "12.3": {
    "resumo": "Um perigo periódico precisa aplicar dano em intervalos, não em cada frame. Uma lanterna tem estado simples e pode usar o mesmo sistema de input. FTimerHandle identifica timer; GetWorldTimerManager().SetTimer agenda chamada; ClearTimer encerra. Timers são processados no game thread, não threads independentes. Em EndPlay limpe timers que pertencem ao Actor. Para comunicação, prefira referência válida, componente ou delegate em vez de procurar todos os Actors a cada Tick.",
    "ex": [
      {
        "p": "Como parar dano periódico?",
        "op": [
          "SetTimer em todo Tick",
          "Destruir o jogador",
          "Ignorar handle",
          "ClearTimer no fim do overlap"
        ],
        "certa": 3,
        "exp": "Resposta: ClearTimer no fim do overlap. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Qual evento alterna lanterna uma vez?",
        "op": [
          "Started",
          "Triggered continuamente",
          "Tick",
          "BeginPlay repetido"
        ],
        "certa": 0,
        "exp": "Resposta: Started. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  },
  "12.4": {
    "resumo": "O jogador precisa entender o que aconteceu. O HUD lê os dados; a regra determina um estado terminal; o áudio responde a eventos. Use enum class ou UENUM(BlueprintType) para Playing, Won e Lost. Uma transição terminal deve ocorrer uma vez e impedir ações posteriores. UMG cria Widget Blueprint; Create Widget com Owning Player e Add to Viewport exibem a interface. Progress Bar Percent usa 0..1. Play Sound 2D serve feedback sem posição; Play Sound at Location tem posição.",
    "ex": [
      {
        "p": "Qual Percent para vida 50/100?",
        "op": [
          "0.5",
          "50",
          "100",
          "2"
        ],
        "certa": 0,
        "exp": "Resposta: 0.5. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Quando tocar som de vitória?",
        "op": [
          "A cada atualização",
          "Na transição para Won",
          "Antes do puzzle",
          "A cada Tick"
        ],
        "certa": 1,
        "exp": "Resposta: Na transição para Won. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  },
  "12.5": {
    "resumo": "Um protótipo só está completo quando outra pessoa consegue iniciá-lo, jogar, perder ou vencer e recomeçar sem o editor. Game Default Map é o mapa inicial do executável. Cook converte assets; package reúne código, conteúdo e dependências. Development facilita diagnóstico; Shipping é para distribuição após validar. Open Level recria o mundo e instâncias; GameInstance pode sobreviver à troca de nível, então não guarde estado de partida nele sem reinicialização.",
    "ex": [
      {
        "p": "Qual configuração indica mapa de entrada?",
        "op": [
          "World Outliner",
          "Game Default Map",
          "Input Action",
          "MaxWalkSpeed"
        ],
        "certa": 1,
        "exp": "Resposta: Game Default Map. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "p": "Como reiniciar partida simples?",
        "op": [
          "Alterar só o texto HUD",
          "Duplicar widget",
          "Open Level L_Fuga",
          "Reiniciar o editor"
        ],
        "certa": 2,
        "exp": "Resposta: Open Level L_Fuga. Revise a explicação e teste o conceito no projeto.",
        "t": "quiz"
      },
      {
        "t": "ordenar",
        "p": "Ordene as ações para verificar o comportamento desta aula.",
        "linhas": [
          "Definir a regra e o resultado esperado",
          "Implementar no arquivo ou asset indicado",
          "Compilar e executar no ambiente apropriado",
          "Conferir o resultado observado e corrigir"
        ],
        "exp": "Planeje, implemente, execute e compare. Não confunda código compilado com comportamento correto."
      }
    ]
  }
};
