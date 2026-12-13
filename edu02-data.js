/* CPP-EDU-06: Unreal Engine; conteúdo e IDs anteriores preservados. */
const EDU02_LESSONS = {
  "1.1": {
    "why": "Uma ideia vaga não vira comportamento até você especificar entradas, ações e resultados.",
    "visual": [
      "Estado inicial",
      "Ação do jogador",
      "Regra",
      "Resultado observável"
    ],
    "syntax": "Algoritmo: passos ordenados, com decisões explícitas. Hoje você escreve em português; C++ vem depois.",
    "prediction": {
      "question": "Uma chave começa no chão. O jogador tenta abrir a porta antes de pegar a chave. O que deve acontecer?",
      "answer": "A porta permanece fechada."
    },
    "debug": {
      "question": "Algoritmo: abrir a porta; verificar se possui a chave. Qual é o erro?",
      "answer": "A verificação deve ocorrer antes da abertura. Se não houver chave, mantenha a porta fechada."
    },
    "recall": {
      "question": "Qual a diferença entre escrever, compilar e executar?",
      "answer": "Escrever produz o código-fonte; compilar traduz e verifica; executar roda o programa gerado."
    },
    "tasks": [
      {
        "title": "Algoritmo de checkpoint",
        "prompt": "Escreva em português os passos de um checkpoint que salva a posição somente quando o jogador chega vivo. Não use C++ ainda.",
        "kind": "plan",
        "solution": "1. Receber evento de chegada.\n2. Verificar se o jogador está vivo.\n3. Se estiver vivo, guardar a posição como checkpoint.\n4. Senão, preservar o checkpoint anterior.",
        "hints": [
          "Quais informações existem antes da chegada?",
          "Separe a decisão da ação de salvar.",
          "Descreva os dois caminhos, vivo e derrotado.",
          "SE vivo, salvar posição; SENÃO, preservar."
        ],
        "cases": [
          {
            "input": "Chega vivo",
            "expected": "Posição atual salva."
          },
          {
            "input": "Chega derrotado",
            "expected": "Posição anterior preservada."
          }
        ],
        "explanation": "O teste da regra deve vir antes da mudança de estado.",
        "id": "1.1.core"
      },
      {
        "title": "Baú de recompensa",
        "prompt": "Descreva o algoritmo de um baú que entrega uma recompensa apenas na primeira abertura.",
        "kind": "plan",
        "solution": "1. Começar com baú fechado e recompensa não entregue.\n2. Ao interagir, verificar se a recompensa já foi entregue.\n3. Se não, entregar e marcar como entregue.\n4. Se sim, não entregar novamente.",
        "hints": [
          "Que informação distingue a primeira abertura da segunda?",
          "Guarde um estado de recompensa entregue.",
          "A condição deve controlar a entrega e a mudança de estado.",
          "SE não entregue, entregar e marcar; SENÃO, não fazer nada."
        ],
        "cases": [
          {
            "input": "Primeira abertura",
            "expected": "Entrega uma recompensa."
          },
          {
            "input": "Segunda abertura",
            "expected": "Não entrega outra."
          }
        ],
        "explanation": "O estado precisa sobreviver entre interações.",
        "id": "1.1.transfer"
      }
    ]
  },
  "1.2": {
    "why": "O editor sozinho não executa C++. Você precisa de um compilador e um projeto configurado.",
    "visual": [
      "Código-fonte .cpp",
      "Compilação e ligação",
      "Executável",
      "Saída no console"
    ],
    "syntax": "Visual Studio: carga Desenvolvimento para desktop com C++; projeto Aplicativo de Console; Ctrl+F5 executa sem depurador.",
    "prediction": {
      "question": "Você alterou o texto no editor mas executou o binário antigo, sem reconstruir. A saída muda necessariamente?",
      "answer": "Não. O executável antigo ainda contém o código anterior."
    },
    "debug": {
      "question": "O modelo Console App C++ não aparece. O que verificar primeiro?",
      "answer": "Verifique a carga Desenvolvimento para desktop com C++ no Visual Studio Installer."
    },
    "recall": {
      "question": "O que o compilador faz, conforme a aula anterior?",
      "answer": "Traduz o código-fonte; erros podem impedir a geração do programa."
    },
    "tasks": [
      {
        "title": "Configurar e executar",
        "prompt": "No PC, crie um Console App C++ e execute o programa do modelo. Registre o nome da carga instalada, o projeto e a saída que apareceu.",
        "kind": "setup",
        "solution": "Carga: Desenvolvimento para desktop com C++.\nProjeto: Aplicativo de Console C++.\nExecução: Ctrl+F5; registrar a saída real do modelo instalado.",
        "hints": [
          "A instalação precisa incluir o compilador de C++. ",
          "Procure a carga de trabalho no Installer.",
          "Selecione o modelo C++ e não C#.",
          "Crie o projeto; compile e execute; anote a saída real."
        ],
        "cases": [
          {
            "input": "Modelo disponível",
            "expected": "Console App com linguagem C++."
          },
          {
            "input": "Ctrl+F5",
            "expected": "O executável roda e sua saída é observada."
          }
        ],
        "explanation": "A saída exata depende do modelo instalado. Não invente uma execução.",
        "id": "1.2.core"
      },
      {
        "title": "Primeira alteração",
        "prompt": "No projeto criado, localize a mensagem de saída do modelo. Troque somente o texto entre aspas para Arena pronta. Compile e execute.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    std::cout << \"Arena pronta\\n\";\n    return 0;\n}",
        "hints": [
          "Encontre a instrução que envia texto ao console.",
          "Procure as aspas do texto no programa do modelo.",
          "Mantenha o restante da estrutura e troque a mensagem.",
          "Escreva Arena pronta dentro das aspas; recompile."
        ],
        "cases": [
          {
            "input": "Executar após alteração",
            "expected": "Arena pronta"
          }
        ],
        "explanation": "O código-modelo completo abaixo permite conferir a estrutura, que será explicada na próxima aula.",
        "id": "1.2.transfer"
      }
    ]
  },
  "1.3": {
    "why": "O console permite observar o comportamento de um programa antes de adicionar gráficos.",
    "visual": [
      "main começa",
      "cout envia texto",
      "return encerra"
    ],
    "syntax": "std::cout << \"Texto\"; : std é o namespace; cout é o fluxo de saída; << envia; aspas delimitam texto; ; encerra a instrução.",
    "prediction": {
      "question": "Qual a saída de std::cout << \"RUN\"; std::cout << \"!\"; ?",
      "answer": "RUN!"
    },
    "debug": {
      "question": "std::cout << \"Start\"  (sem ;). O que falta?",
      "answer": "O ponto e vírgula após a instrução."
    },
    "recall": {
      "question": "Qual arquivo de cabeçalho declara std::cout?",
      "answer": "<iostream>."
    },
    "tasks": [
      {
        "title": "Tela de carregamento",
        "prompt": "Escreva um programa completo que mostre Carregando mapa e depois Mapa pronto, em linhas separadas.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    std::cout << \"Carregando mapa\\n\";\n    std::cout << \"Mapa pronto\\n\";\n    return 0;\n}",
        "hints": [
          "Qual é o ponto de entrada do programa?",
          "Use iostream e cout dentro de main.",
          "Cada mensagem precisa de uma quebra de linha.",
          "Mostre primeiro Carregando mapa e depois Mapa pronto."
        ],
        "cases": [
          {
            "input": "",
            "expected": "Carregando mapa\nMapa pronto"
          }
        ],
        "explanation": "A ordem das instruções determina a ordem da saída.",
        "id": "1.3.core"
      },
      {
        "title": "Tela de vitória",
        "prompt": "Crie um programa completo que mostre MISSÃO CONCLUIDA sem acento (MISSAO CONCLUIDA) e RECOMPENSA, uma linha para cada.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    std::cout << \"MISSAO CONCLUIDA\\nRECOMPENSA\\n\";\n    return 0;\n}",
        "hints": [
          "Quais dois textos precisam aparecer?",
          "Use cout para escrever no console.",
          "Você pode usar duas instruções ou uma string com \\n.",
          "A primeira linha é MISSAO CONCLUIDA; a segunda RECOMPENSA."
        ],
        "cases": [
          {
            "input": "",
            "expected": "MISSAO CONCLUIDA\nRECOMPENSA"
          }
        ],
        "explanation": "Mais de uma organização de código pode produzir a saída correta.",
        "id": "1.3.transfer"
      }
    ]
  },
  "1.4": {
    "why": "Depurar é localizar uma causa verificável, em vez de mudar várias coisas ao acaso.",
    "visual": [
      "Compilar",
      "Ler primeiro diagnóstico",
      "Corrigir causa",
      "Compilar novamente"
    ],
    "syntax": "Erros de compilação impedem a geração válida; erros de lógica podem compilar e produzir um resultado incorreto.",
    "prediction": {
      "question": "Um programa compila, mas mostra PERDEU quando deveria mostrar VENCEU. É erro de sintaxe ou lógica?",
      "answer": "Lógica."
    },
    "debug": {
      "question": "std::cout << \"Mapa;  (aspas não fechadas). Qual correção?",
      "answer": "std::cout << \"Mapa\";"
    },
    "recall": {
      "question": "Por que recompilar após corrigir uma linha?",
      "answer": "Para verificar a correção e descobrir se os outros diagnósticos persistem."
    },
    "tasks": [
      {
        "title": "Consertar a HUD",
        "prompt": "Corrija o programa abaixo. Registre o primeiro diagnóstico e a mudança que fez.\n#include <iostream>\nint main() {\n  std::cout << \"HUD\"\n  return 0;\n}",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    std::cout << \"HUD\";\n    return 0;\n}",
        "hints": [
          "Não corrija mensagens aleatórias; leia a primeira.",
          "Observe a instrução anterior ao return.",
          "Uma instrução de saída precisa terminar com ;.",
          "Acrescente ; após \"HUD\" e recompile."
        ],
        "cases": [
          {
            "input": "",
            "expected": "HUD"
          }
        ],
        "explanation": "Um erro pode deslocar o local apontado pelo compilador.",
        "id": "1.4.core"
      },
      {
        "title": "Consertar a tela de pausa",
        "prompt": "Corrija os erros: #include <iostream>\nint main() {\n  std::cout << \"PAUSA;\n  return 0;\n}",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    std::cout << \"PAUSA\";\n    return 0;\n}",
        "hints": [
          "Localize onde o literal começa e termina.",
          "Verifique aspas antes de procurar outros erros.",
          "Feche o literal e encerre a instrução.",
          "A instrução deve conter \"PAUSA\" e ponto e vírgula."
        ],
        "cases": [
          {
            "input": "",
            "expected": "PAUSA"
          }
        ],
        "explanation": "Aspas sem fechamento impedem a leitura correta dos tokens seguintes.",
        "id": "1.4.transfer"
      }
    ]
  },
  "1.5": {
    "why": "Mensagens com estrutura e comentários ajudam a entender sistemas de jogo e a manter o código legível.",
    "visual": [
      "Texto",
      "\\n quebra de linha",
      "Próximo texto"
    ],
    "syntax": "// comenta até o fim da linha; \\n dentro da string representa nova linha; \\t representa tabulação.",
    "prediction": {
      "question": "Qual a saída de std::cout << \"A\\nB\"; ?",
      "answer": "A\nB"
    },
    "debug": {
      "question": "std::cout << \"A/nB\"; imprime /n. Como corrigir?",
      "answer": "Use barra invertida: \"A\\nB\"."
    },
    "recall": {
      "question": "Um comentário // aparece na saída do console?",
      "answer": "Não, ele é ignorado como comentário na compilação."
    },
    "tasks": [
      {
        "title": "Menu de pausa",
        "prompt": "Crie um programa que mostre PAUSA, 1 Continuar e 2 Sair, em linhas separadas. Inclua um comentário explicando o menu.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    // Menu de pausa do jogo\n    std::cout << \"PAUSA\\n1 Continuar\\n2 Sair\\n\";\n    return 0;\n}",
        "hints": [
          "Separe cada opção em uma linha.",
          "Use \\n ou std::endl e um comentário //.",
          "O comentário fica no código, não na saída.",
          "Mostre PAUSA, 1 Continuar e 2 Sair nessa ordem."
        ],
        "cases": [
          {
            "input": "",
            "expected": "PAUSA\n1 Continuar\n2 Sair"
          }
        ],
        "explanation": "O comentário é verificado por você no código; a saída não prova sua presença.",
        "id": "1.5.core"
      },
      {
        "title": "Diálogo de NPC",
        "prompt": "Mostre NPC: \"Ola!\" com as aspas visíveis, depois Adeus em uma segunda linha.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    std::cout << \"NPC: \\\"Ola!\\\"\\nAdeus\\n\";\n    return 0;\n}",
        "hints": [
          "As aspas do diálogo fazem parte do texto.",
          "Use a sequência de escape \\\" para uma aspa literal.",
          "Mantenha as aspas externas delimitando a string.",
          "Insira as aspas escapadas em torno de Ola! e uma quebra de linha."
        ],
        "cases": [
          {
            "input": "",
            "expected": "NPC: \"Ola!\"\nAdeus"
          }
        ],
        "explanation": "A barra invertida permite representar caracteres especiais no literal.",
        "id": "1.5.transfer"
      }
    ]
  },
  "2.1": {
    "why": "Vida e velocidade mudam durante a partida. Variáveis mantêm esses dados em vez de gravar mensagens fixas.",
    "visual": [
      "vida = 100",
      "vida = 70",
      "cout lê 70"
    ],
    "syntax": "int vida = 100; : tipo inteiro, nome, inicialização e ;. vida = 70; altera o objeto existente.",
    "prediction": {
      "question": "int vida = 90; vida = 40; std::cout << vida; Qual saída?",
      "answer": "40"
    },
    "debug": {
      "question": "int vida; std::cout << vida; Qual o problema?",
      "answer": "A variável local não foi inicializada; inicialize antes de ler."
    },
    "recall": {
      "question": "Qual a diferença entre cout << \"vida\" e cout << vida?",
      "answer": "O primeiro mostra texto literal; o segundo, o valor da variável."
    },
    "tasks": [
      {
        "title": "Painel de energia",
        "prompt": "Crie int energia = 80 e float velocidade = 3.5f. Mostre ambos em linhas separadas; depois atribua 25 à energia e mostre o novo valor. Use as variáveis nas saídas.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int energia = 80;\n    float velocidade = 3.5f;\n    std::cout << energia << \"\\n\" << velocidade << \"\\n\";\n    energia = 25;\n    std::cout << energia << \"\\n\";\n    return 0;\n}",
        "hints": [
          "Quais dados são inteiros e quais têm decimal?",
          "Declare int e float antes de usá-los.",
          "Mostre o estado anterior, depois atribua o novo valor.",
          "Energia começa em 80, velocidade em 3.5; energia passa a 25."
        ],
        "cases": [
          {
            "input": "",
            "expected": "80\n3.5\n25"
          }
        ],
        "explanation": "Não redeclare energia na alteração. Confirme que as saídas usam variáveis.",
        "id": "2.1.core"
      },
      {
        "title": "Munição de reserva",
        "prompt": "Declare uma quantidade inteira de munição 12, mostre, altere para 4 e mostre novamente. Não escreva os números diretamente no cout.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int municao = 12;\n    std::cout << municao << \"\\n\";\n    municao = 4;\n    std::cout << municao << \"\\n\";\n    return 0;\n}",
        "hints": [
          "Qual estado precisa ser guardado?",
          "Use uma variável int.",
          "Mostre antes e depois da atribuição.",
          "Inicialize com 12, atribua 4 e imprima cada estado."
        ],
        "cases": [
          {
            "input": "",
            "expected": "12\n4"
          }
        ],
        "explanation": "O mesmo objeto representa os estados sucessivos.",
        "id": "2.1.transfer"
      }
    ]
  },
  "2.2": {
    "why": "Nem todos os dados são números: um inventário guarda nomes, símbolos e estados.",
    "visual": [
      "bool: true/false",
      "char: um caractere",
      "std::string: texto"
    ],
    "syntax": "bool possuiChave = true; char classe = 'M'; std::string nome = \"Ada\"; string exige <string>.",
    "prediction": {
      "question": "bool alerta = false; std::cout << alerta; Sem boolalpha, qual saída?",
      "answer": "0"
    },
    "debug": {
      "question": "char nome = \"Ada\"; Por que é incorreto?",
      "answer": "char representa um caractere; use std::string para texto com vários caracteres."
    },
    "recall": {
      "question": "Qual tipo representa uma velocidade fracionária?",
      "answer": "float ou double."
    },
    "tasks": [
      {
        "title": "Ficha de missão",
        "prompt": "Declare std::string missao = \"Resgate\", char nivel = 'B' e bool ativa = true. Mostre os três valores em linhas separadas, sem boolalpha.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string missao = \"Resgate\";\n    char nivel = 'B';\n    bool ativa = true;\n    std::cout << missao << \"\\n\" << nivel << \"\\n\" << ativa << \"\\n\";\n    return 0;\n}",
        "hints": [
          "Separe nome, símbolo e estado.",
          "Use string, char e bool.",
          "Aspas duplas para texto e simples para char.",
          "Inicialize Resgate, B e true; mostre as variáveis."
        ],
        "cases": [
          {
            "input": "",
            "expected": "Resgate\nB\n1"
          }
        ],
        "explanation": "Sem boolalpha, true é mostrado como 1.",
        "id": "2.2.core"
      },
      {
        "title": "Estado do portão",
        "prompt": "Crie nome do local \"Hangar\", identificador 'H' e estado aberto falso, com os tipos adequados. Mostre cada dado em uma linha.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string local = \"Hangar\";\n    char identificador = 'H';\n    bool aberto = false;\n    std::cout << local << \"\\n\" << identificador << \"\\n\" << aberto << \"\\n\";\n    return 0;\n}",
        "hints": [
          "Qual dado pode ter várias letras?",
          "Use string, char e bool.",
          "Inicialize antes de imprimir.",
          "Hangar, H e false em três declarações."
        ],
        "cases": [
          {
            "input": "",
            "expected": "Hangar\nH\n0"
          }
        ],
        "explanation": "Um bool é adequado ao estado binário do portão.",
        "id": "2.2.transfer"
      }
    ]
  },
  "2.3": {
    "why": "Um programa de jogo recebe escolhas externas. Ler dados permite testar o mesmo código com valores diferentes.",
    "visual": [
      "Entrada do usuário",
      "Variável",
      "Processamento",
      "Saída"
    ],
    "syntax": "std::cin >> valor; lê um valor formatado; std::getline(std::cin, nome); lê uma linha inteira. Nesta aula os testes usam entradas válidas.",
    "prediction": {
      "question": "Com entrada Ada Kross e std::cin >> nome, qual palavra vai para nome?",
      "answer": "Ada"
    },
    "debug": {
      "question": "std::cin >> nome; para ler um nome com espaços. Como ler a linha inteira?",
      "answer": "Use std::getline(std::cin, nome); se houver leitura formatada anterior, trate o delimitador pendente."
    },
    "recall": {
      "question": "Que tipo guarda o nome de um personagem?",
      "answer": "std::string."
    },
    "tasks": [
      {
        "title": "Nome do mapa",
        "prompt": "Leia uma linha inteira com o nome de um mapa e mostre Mapa: seguido do nome. Use getline e string.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string mapa;\n    std::getline(std::cin, mapa);\n    std::cout << \"Mapa: \" << mapa << \"\\n\";\n    return 0;\n}",
        "hints": [
          "O mapa pode conter espaços.",
          "Use string e getline.",
          "Leia antes de exibir; inclua <string>.",
          "Mostre o prefixo Mapa: seguido da variável."
        ],
        "cases": [
          {
            "input": "Floresta Escura",
            "expected": "Mapa: Floresta Escura"
          },
          {
            "input": "Distrito",
            "expected": "Mapa: Distrito"
          }
        ],
        "explanation": "getline conserva os espaços no meio da linha.",
        "id": "2.3.core"
      },
      {
        "title": "Quantidade de moedas",
        "prompt": "Leia uma quantidade inteira de moedas (entrada válida) e mostre Moedas: seguido da quantidade.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int moedas{};\n    std::cin >> moedas;\n    std::cout << \"Moedas: \" << moedas << \"\\n\";\n    return 0;\n}",
        "hints": [
          "Qual tipo guarda uma quantidade inteira?",
          "Use cin >> para ler.",
          "Inicialize a variável e mostre depois de ler.",
          "Leia moedas e envie o prefixo e o valor ao cout."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "Moedas: 0"
          },
          {
            "input": "42",
            "expected": "Moedas: 42"
          }
        ],
        "explanation": "Validação robusta de entradas inválidas será praticada na aula 3.5.",
        "id": "2.3.transfer"
      }
    ]
  },
  "2.4": {
    "why": "Mecânicas transformam dados: dano subtrai, recompensas somam e compras multiplicam.",
    "visual": [
      "Valores de entrada",
      "Operador",
      "Resultado armazenado"
    ],
    "syntax": "+ soma; - subtrai; * multiplica; / divide; % calcula resto inteiro. Com dois inteiros, / trunca em direção a zero.",
    "prediction": {
      "question": "7 / 2 com operandos int dá qual valor?",
      "answer": "3"
    },
    "debug": {
      "question": "int metade = 5 / 2; esperando 2.5. Qual correção?",
      "answer": "Use operandos decimais e armazene em double, por exemplo double metade = 5.0 / 2;"
    },
    "recall": {
      "question": "Como ler dois números inteiros pelo console?",
      "answer": "Declare duas variáveis e use std::cin >> a >> b;"
    },
    "tasks": [
      {
        "title": "Loja de poções",
        "prompt": "Leia quantidade inteira de poções e preço unitário inteiro, ambos entre 0 e 100. Mostre o custo total sem texto extra.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int quantidade{}, preco{};\n    std::cin >> quantidade >> preco;\n    int total = quantidade * preco;\n    std::cout << total << \"\\n\";\n    return 0;\n}",
        "hints": [
          "Quais dados entram e qual sai?",
          "Use multiplicação de quantidade por preço.",
          "Leia os dois dados, calcule, imprima.",
          "total recebe quantidade * preco."
        ],
        "cases": [
          {
            "input": "3 7",
            "expected": "21"
          },
          {
            "input": "0 9",
            "expected": "0"
          },
          {
            "input": "100 100",
            "expected": "10000"
          }
        ],
        "explanation": "Os limites propostos mantêm a multiplicação dentro do alcance de int.",
        "id": "2.4.core"
      },
      {
        "title": "Distribuição de munição",
        "prompt": "Leia uma quantidade inteira não negativa de balas até 1000. Cada carregador comporta 6. Mostre quantidade de carregadores completos e sobras, em linhas separadas.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int balas{};\n    std::cin >> balas;\n    std::cout << balas / 6 << \"\\n\" << balas % 6 << \"\\n\";\n    return 0;\n}",
        "hints": [
          "Você precisa de quociente e resto.",
          "Use / e % com inteiros.",
          "A mesma entrada gera dois resultados.",
          "Divida balas por 6 e calcule balas % 6."
        ],
        "cases": [
          {
            "input": "14",
            "expected": "2\n2"
          },
          {
            "input": "6",
            "expected": "1\n0"
          },
          {
            "input": "0",
            "expected": "0\n0"
          }
        ],
        "explanation": "A divisão inteira conta grupos completos; o resto conta balas soltas.",
        "id": "2.4.transfer"
      }
    ]
  },
  "2.5": {
    "why": "Tipos importam quando você calcula porcentagens; constantes protegem regras fixas contra alterações acidentais.",
    "visual": [
      "int: 1",
      "cast para double: 1.0",
      "divisão por 4: 0.25"
    ],
    "syntax": "static_cast<double>(vida) converte explicitamente; const impede atribuição posterior; auto deduz o tipo do inicializador.",
    "prediction": {
      "question": "auto x = 3 / 2; Qual valor e tipo?",
      "answer": "1, int."
    },
    "debug": {
      "question": "double taxa = 25 / 100; esperando 0.25. Por quê?",
      "answer": "A divisão inteira ocorre antes da atribuição. Use 25.0 / 100 ou converta um operando."
    },
    "recall": {
      "question": "Qual operador fornece o resto de uma divisão inteira?",
      "answer": "%."
    },
    "tasks": [
      {
        "title": "Porcentagem de escudo",
        "prompt": "Leia escudo inteiro de 0 a 80. Declare const int maximo = 80. Calcule porcentagem decimal usando static_cast<double> antes de dividir e mostre apenas o valor.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int escudo{};\n    std::cin >> escudo;\n    const int maximo = 80;\n    double percentual = static_cast<double>(escudo) / maximo * 100;\n    std::cout << percentual << \"\\n\";\n    return 0;\n}",
        "hints": [
          "O máximo é uma regra fixa.",
          "Use const e converta antes de dividir.",
          "Calcule fração e multiplique por 100.",
          "Converta escudo para double; divida por maximo e multiplique por 100."
        ],
        "cases": [
          {
            "input": "20",
            "expected": "25"
          },
          {
            "input": "1",
            "expected": "1.25"
          },
          {
            "input": "80",
            "expected": "100"
          }
        ],
        "explanation": "O cast antes da divisão evita truncamento.",
        "id": "2.5.core"
      },
      {
        "title": "Progresso de missão",
        "prompt": "Leia objetivos concluídos (0 a 8). O total fixo é 8. Mostre a fração decimal de conclusão (0 a 1). Use const e auto com uma expressão decimal.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int feitos{};\n    std::cin >> feitos;\n    const int total = 8;\n    auto progresso = static_cast<double>(feitos) / total;\n    std::cout << progresso << \"\\n\";\n    return 0;\n}",
        "hints": [
          "A saída é uma fração, não uma porcentagem.",
          "Use auto com divisão decimal.",
          "Converta um operando antes de dividir.",
          "progresso recebe double(feitos) dividido pelo total."
        ],
        "cases": [
          {
            "input": "1",
            "expected": "0.125"
          },
          {
            "input": "8",
            "expected": "1"
          },
          {
            "input": "0",
            "expected": "0"
          }
        ],
        "explanation": "auto não torna uma divisão inteira decimal; o tipo depende da expressão.",
        "id": "2.5.transfer"
      }
    ]
  },
  "3.1": {
    "why": "Uma regra de gameplay depende do estado: uma ação pode ser permitida ou proibida.",
    "visual": [
      "Condição?",
      "Verdadeiro: caminho A",
      "Falso: caminho B"
    ],
    "syntax": "if (vida > 0) { ... } else { ... } — os blocos controlam instruções; não é necessário ; após a estrutura if.",
    "prediction": {
      "question": "int vida = 0; if (vida > 0) cout << \"VIVO\"; else cout << \"FIM\"; (assuma std::cout). Qual saída?",
      "answer": "FIM"
    },
    "debug": {
      "question": "if (vida = 0) { ... } deveria comparar vida com zero. Qual correção?",
      "answer": "Use vida == 0. A atribuição modifica vida."
    },
    "recall": {
      "question": "Que tipo representa verdadeiro ou falso?",
      "answer": "bool."
    },
    "tasks": [
      {
        "title": "Ponto de extração",
        "prompt": "Leia vida inteira entre -100 e 100. Se vida for maior que zero, mostre EXTRAIR; caso contrário, mostre DERROTA.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int vida{};\n    std::cin >> vida;\n    if (vida > 0) {\n        std::cout << \"EXTRAIR\\n\";\n    } else {\n        std::cout << \"DERROTA\\n\";\n    }\n    return 0;\n}",
        "hints": [
          "Qual limite separa vivo de derrotado?",
          "Use if e else com uma comparação.",
          "Leia a vida antes de decidir.",
          "SE vida > 0, EXTRAIR; SENÃO, DERROTA."
        ],
        "cases": [
          {
            "input": "1",
            "expected": "EXTRAIR"
          },
          {
            "input": "0",
            "expected": "DERROTA"
          },
          {
            "input": "-1",
            "expected": "DERROTA"
          }
        ],
        "explanation": "Zero pertence ao caminho de derrota.",
        "id": "3.1.core"
      },
      {
        "title": "Compra de equipamento",
        "prompt": "Leia moedas entre 0 e 100. O item custa 30. Mostre COMPROU se houver moedas suficientes, senão SEM MOEDAS. Não debite nada neste exercício.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int moedas{};\n    std::cin >> moedas;\n    if (moedas >= 30) {\n        std::cout << \"COMPROU\\n\";\n    } else {\n        std::cout << \"SEM MOEDAS\\n\";\n    }\n    return 0;\n}",
        "hints": [
          "O valor exatamente igual ao preço é suficiente?",
          "Use >= e dois caminhos.",
          "Compare o saldo com 30.",
          "SE moedas >= 30, COMPROU; SENÃO, SEM MOEDAS."
        ],
        "cases": [
          {
            "input": "29",
            "expected": "SEM MOEDAS"
          },
          {
            "input": "30",
            "expected": "COMPROU"
          },
          {
            "input": "31",
            "expected": "COMPROU"
          }
        ],
        "explanation": "O teste de fronteira diferencia > de >=.",
        "id": "3.1.transfer"
      }
    ]
  },
  "3.2": {
    "why": "Algumas ações dependem de mais de uma condição ao mesmo tempo.",
    "visual": [
      "A && B: ambas",
      "A || B: pelo menos uma",
      "!A: inversão"
    ],
    "syntax": "&& exige as duas condições; || exige pelo menos uma; ! inverte. && e || possuem curto-circuito.",
    "prediction": {
      "question": "bool chave = true, energia = false; chave && energia vale o quê?",
      "answer": "false"
    },
    "debug": {
      "question": "A porta exige chave e energia, mas if (chave || energia) abre. Qual operador trocar?",
      "answer": "Troque || por &&."
    },
    "recall": {
      "question": "Qual a diferença entre >= e >?",
      "answer": ">= inclui igualdade; > não inclui."
    },
    "tasks": [
      {
        "title": "Elevador de segurança",
        "prompt": "Leia dois inteiros (0 ou 1): cartão e energia. Mostre SUBIR somente se ambos forem 1; senão BLOQUEADO.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int cartao{}, energia{};\n    std::cin >> cartao >> energia;\n    if (cartao == 1 && energia == 1) {\n        std::cout << \"SUBIR\\n\";\n    } else {\n        std::cout << \"BLOQUEADO\\n\";\n    }\n    return 0;\n}",
        "hints": [
          "Uma única condição basta?",
          "Use && para exigir as duas.",
          "Compare cada entrada separadamente com 1.",
          "SE cartao == 1 E energia == 1, SUBIR; senão BLOQUEADO."
        ],
        "cases": [
          {
            "input": "1 1",
            "expected": "SUBIR"
          },
          {
            "input": "1 0",
            "expected": "BLOQUEADO"
          },
          {
            "input": "0 1",
            "expected": "BLOQUEADO"
          },
          {
            "input": "0 0",
            "expected": "BLOQUEADO"
          }
        ],
        "explanation": "Os quatro casos cobrem a tabela-verdade de duas entradas.",
        "id": "3.2.core"
      },
      {
        "title": "Alarme de furtividade",
        "prompt": "Leia dois inteiros 0 ou 1: viuJogador e ouviuRuido. Mostre ALERTA se ao menos um for 1; senão CALMO.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int viu{}, ouviu{};\n    std::cin >> viu >> ouviu;\n    if (viu == 1 || ouviu == 1) {\n        std::cout << \"ALERTA\\n\";\n    } else {\n        std::cout << \"CALMO\\n\";\n    }\n    return 0;\n}",
        "hints": [
          "O alarme depende de ambos os sinais ou de qualquer um?",
          "Use || para OU inclusivo.",
          "Teste cada valor com == 1.",
          "SE viu OU ouviu, ALERTA; SENÃO, CALMO."
        ],
        "cases": [
          {
            "input": "0 0",
            "expected": "CALMO"
          },
          {
            "input": "1 0",
            "expected": "ALERTA"
          },
          {
            "input": "0 1",
            "expected": "ALERTA"
          },
          {
            "input": "1 1",
            "expected": "ALERTA"
          }
        ],
        "explanation": "OU inclusivo também aceita quando os dois sinais são verdadeiros.",
        "id": "3.2.transfer"
      }
    ]
  },
  "3.3": {
    "why": "Faixas de valores exigem caminhos mutuamente exclusivos, para que apenas uma reação ocorra.",
    "visual": [
      "Teste faixa maior",
      "Se falso, teste faixa intermediária",
      "Caso restante"
    ],
    "syntax": "if ... else if ... else avalia em ordem e executa o primeiro bloco cuja condição for verdadeira.",
    "prediction": {
      "question": "if (pontos >= 10) mostra A; else if (pontos >= 20) mostra B. Para 25, qual saída?",
      "answer": "A"
    },
    "debug": {
      "question": "A faixa >= 10 antes de >= 20 torna a segunda inacessível. Como corrigir?",
      "answer": "Teste >= 20 primeiro e depois >= 10."
    },
    "recall": {
      "question": "Quando usar && em uma condição?",
      "answer": "Quando duas condições precisam ser verdadeiras ao mesmo tempo."
    },
    "tasks": [
      {
        "title": "Ranking de arena",
        "prompt": "Leia pontos de 0 a 100. Mostre OURO se >= 80, PRATA se >= 40 e menor que 80, senão BRONZE.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int pontos{};\n    std::cin >> pontos;\n    if (pontos >= 80) {\n        std::cout << \"OURO\\n\";\n    } else if (pontos >= 40) {\n        std::cout << \"PRATA\\n\";\n    } else {\n        std::cout << \"BRONZE\\n\";\n    }\n    return 0;\n}",
        "hints": [
          "Que ordem impede sobreposição?",
          "Use if, else if, else.",
          "Comece pelo limite 80 e depois 40.",
          "SE >=80 OURO; SENÃO SE >=40 PRATA; SENÃO BRONZE."
        ],
        "cases": [
          {
            "input": "80",
            "expected": "OURO"
          },
          {
            "input": "79",
            "expected": "PRATA"
          },
          {
            "input": "40",
            "expected": "PRATA"
          },
          {
            "input": "39",
            "expected": "BRONZE"
          }
        ],
        "explanation": "As fronteiras testam a ordem e a inclusão da igualdade.",
        "id": "3.3.core"
      },
      {
        "title": "Estado de stamina",
        "prompt": "Leia stamina de 0 a 100. Mostre EXAUSTO se igual a 0, CANSADO se de 1 a 25, PRONTO acima de 25.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int stamina{};\n    std::cin >> stamina;\n    if (stamina == 0) {\n        std::cout << \"EXAUSTO\\n\";\n    } else if (stamina <= 25) {\n        std::cout << \"CANSADO\\n\";\n    } else {\n        std::cout << \"PRONTO\\n\";\n    }\n    return 0;\n}",
        "hints": [
          "O zero deve ter um tratamento específico.",
          "Teste primeiro a igualdade a zero.",
          "Depois compare com 25, pois zero já foi tratado.",
          "SE ==0 EXAUSTO; SENÃO SE <=25 CANSADO; SENÃO PRONTO."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "EXAUSTO"
          },
          {
            "input": "1",
            "expected": "CANSADO"
          },
          {
            "input": "25",
            "expected": "CANSADO"
          },
          {
            "input": "26",
            "expected": "PRONTO"
          }
        ],
        "explanation": "A segunda condição é alcançada apenas se a primeira falhar.",
        "id": "3.3.transfer"
      }
    ]
  },
  "3.4": {
    "why": "Menus escolhem comportamentos discretos a partir de um valor, em vez de uma faixa numérica.",
    "visual": [
      "Escolha",
      "case correspondente",
      "break encerra switch",
      "default se nenhum case"
    ],
    "syntax": "switch (op) { case 1: ...; break; default: ...; } aceita tipos integrais ou enumerações; não std::string diretamente.",
    "prediction": {
      "question": "switch (op) com op=1 e case 1 sem break antes do case 2: os dois blocos podem executar?",
      "answer": "Sim."
    },
    "debug": {
      "question": "case 1 imprime JOGAR e cai em case 2. Como evitar?",
      "answer": "Coloque break; ao final de case 1."
    },
    "recall": {
      "question": "Para faixas como pontos >= 80, qual estrutura é mais adequada?",
      "answer": "if / else if / else."
    },
    "tasks": [
      {
        "title": "Menu de equipamento",
        "prompt": "Leia uma opção inteira. 1 mostra MAPA, 2 mostra LANTERNA, 3 mostra MOCHILA e outras opções mostram INVALIDO. Use switch.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int op{};\n    std::cin >> op;\n    switch (op) {\n        case 1: std::cout << \"MAPA\\n\"; break;\n        case 2: std::cout << \"LANTERNA\\n\"; break;\n        case 3: std::cout << \"MOCHILA\\n\"; break;\n        default: std::cout << \"INVALIDO\\n\"; break;\n    }\n    return 0;\n}",
        "hints": [
          "São escolhas exatas, não faixas.",
          "Use switch com case 1, 2 e 3.",
          "Cada caso precisa terminar com break.",
          "Inclua default para qualquer outra opção."
        ],
        "cases": [
          {
            "input": "1",
            "expected": "MAPA"
          },
          {
            "input": "2",
            "expected": "LANTERNA"
          },
          {
            "input": "3",
            "expected": "MOCHILA"
          },
          {
            "input": "9",
            "expected": "INVALIDO"
          }
        ],
        "explanation": "default trata escolhas fora das opções previstas.",
        "id": "3.4.core"
      },
      {
        "title": "Seleção de dificuldade",
        "prompt": "Leia um char: F mostra FACIL, N mostra NORMAL, D mostra DIFICIL. Qualquer outro caractere mostra INVALIDO. Use switch e letras maiúsculas.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    char op{};\n    std::cin >> op;\n    switch (op) {\n        case 'F': std::cout << \"FACIL\\n\"; break;\n        case 'N': std::cout << \"NORMAL\\n\"; break;\n        case 'D': std::cout << \"DIFICIL\\n\"; break;\n        default: std::cout << \"INVALIDO\\n\"; break;\n    }\n    return 0;\n}",
        "hints": [
          "Que tipo representa uma letra?",
          "Use char e case com aspas simples.",
          "Inclua break e default.",
          "F, N e D são os casos válidos; os demais vão ao default."
        ],
        "cases": [
          {
            "input": "F",
            "expected": "FACIL"
          },
          {
            "input": "N",
            "expected": "NORMAL"
          },
          {
            "input": "D",
            "expected": "DIFICIL"
          },
          {
            "input": "f",
            "expected": "INVALIDO"
          }
        ],
        "explanation": "C++ diferencia maiúsculas de minúsculas.",
        "id": "3.4.transfer"
      }
    ]
  },
  "3.5": {
    "why": "Entradas inválidas e valores extremos não devem corromper as regras do jogo.",
    "visual": [
      "Ler",
      "Verificar estado da leitura",
      "Verificar faixa",
      "Usar ou rejeitar"
    ],
    "syntax": "if (!(std::cin >> valor)) { ... } detecta falha na leitura formatada; valide limites antes de calcular. Não verifica necessariamente o restante da linha.",
    "prediction": {
      "question": "Após std::cin >> inteiro falhar com entrada abc, devo usar o inteiro para calcular dano?",
      "answer": "Não."
    },
    "debug": {
      "question": "if (divisor == 0) depois de a / divisor. Qual o erro?",
      "answer": "A validação deve ocorrer antes da divisão."
    },
    "recall": {
      "question": "O que faz default em um switch?",
      "answer": "Trata o caso em que nenhum case corresponde."
    },
    "tasks": [
      {
        "title": "Validação de quantidade de cura",
        "prompt": "Leia um inteiro de 1 a 50. Se a extração falhar ou o valor estiver fora da faixa, mostre INVALIDO; caso contrário, mostre CURA seguido do número. Teste entradas de um token.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int cura{};\n    if (!(std::cin >> cura) || cura < 1 || cura > 50) {\n        std::cout << \"INVALIDO\\n\";\n    } else {\n        std::cout << \"CURA \" << cura << \"\\n\";\n    }\n    return 0;\n}",
        "hints": [
          "Quais dados não devem chegar à regra de cura?",
          "Verifique falha de cin e limites com ||.",
          "Use uma condição para rejeitar e else para aceitar.",
          "SE leitura falhou OU <1 OU >50, INVALIDO; senão mostre CURA."
        ],
        "cases": [
          {
            "input": "abc",
            "expected": "INVALIDO"
          },
          {
            "input": "0",
            "expected": "INVALIDO"
          },
          {
            "input": "1",
            "expected": "CURA 1"
          },
          {
            "input": "50",
            "expected": "CURA 50"
          },
          {
            "input": "51",
            "expected": "INVALIDO"
          }
        ],
        "explanation": "A extração formatada pode aceitar prefixos numéricos; a validação integral da linha é assunto futuro.",
        "id": "3.5.core"
      },
      {
        "title": "Rateio de recursos",
        "prompt": "Leia dois inteiros: recursos de 0 a 1000 e jogadores de 1 a 10. Se a leitura falhar ou qualquer valor estiver fora da faixa, mostre INVALIDO. Senão mostre recursos por jogador (divisão inteira).",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int recursos{}, jogadores{};\n    if (!(std::cin >> recursos >> jogadores) || recursos < 0 || recursos > 1000 || jogadores < 1 || jogadores > 10) {\n        std::cout << \"INVALIDO\\n\";\n    } else {\n        std::cout << recursos / jogadores << \"\\n\";\n    }\n    return 0;\n}",
        "hints": [
          "Que entradas causam uma divisão inválida?",
          "Cheque leitura, faixa dos recursos e faixa dos jogadores.",
          "Só divida no caminho válido.",
          "SE leitura falhou OU recurso fora da faixa OU jogador fora da faixa, rejeite; SENÃO divida."
        ],
        "cases": [
          {
            "input": "10 3",
            "expected": "3"
          },
          {
            "input": "10 0",
            "expected": "INVALIDO"
          },
          {
            "input": "0 1",
            "expected": "0"
          },
          {
            "input": "abc 2",
            "expected": "INVALIDO"
          },
          {
            "input": "1001 2",
            "expected": "INVALIDO"
          },
          {
            "input": "10 11",
            "expected": "INVALIDO"
          }
        ],
        "explanation": "A condição evita divisão por zero e dados fora do contrato.",
        "id": "3.5.transfer"
      }
    ]
  },
  "4.1": {
    "why": "Um personagem perde energia enquanto corre; não sabemos antecipadamente quantas ações serão possíveis. O laço testa o estado a cada repetição.",
    "visual": [
      "Estado inicial",
      "Verificar condição",
      "Executar ação e atualizar estado",
      "Reavaliar ou sair"
    ],
    "syntax": "while (condicao) { corpo; } testa antes; do { corpo; } while (condicao); testa depois e executa ao menos uma vez. Atualize a condição a cada ciclo.",
    "prediction": {
      "question": "Com energia inicial 1, quantas vezes o while do exemplo roda?",
      "answer": "Zero vezes."
    },
    "debug": {
      "question": "while (energia > 0) { std::cout << energia; } pode travar. Por quê?",
      "answer": "Se energia começar positiva, nunca muda. Atualize o estado ou use uma condição de saída; não introduza decrementos que ultrapassem o limite sem tratamento."
    },
    "recall": {
      "question": "Quando do while executa mesmo com condição falsa?",
      "answer": "Na primeira passagem."
    },
    "tasks": [
      {
        "title": "Passos na escuridão",
        "prompt": "Leia energia inteira de 0 a 100. Cada passo custa 3. Enquanto houver pelo menos 3, gaste e conte. Imprima quantidade de passos e energia restante separados por espaço.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int energia{};\n    if (!(std::cin >> energia) || energia < 0 || energia > 100) return 1;\n    int passos = 0;\n    while (energia >= 3) {\n        energia -= 3;\n        ++passos;\n    }\n    std::cout << passos << \" \" << energia;\n    return 0;\n}\n",
        "hints": [
          "Que estado diminui?",
          "Use while e contador.",
          "Teste energia >= 3 antes de gastar.",
          "ENQUANTO houver 3, subtraia 3 e some um passo."
        ],
        "cases": [
          {
            "input": "10",
            "expected": "3 1"
          },
          {
            "input": "2",
            "expected": "0 2"
          },
          {
            "input": "0",
            "expected": "0 0"
          },
          {
            "input": "9",
            "expected": "3 0"
          }
        ],
        "explanation": "O custo nunca deixa energia negativa.",
        "id": "4.1.core"
      },
      {
        "title": "Recarga de escudo",
        "prompt": "Leia escudo de 0 a 10. A estação pulsa pelo menos uma vez; cada pulso soma 4, limitado a 10. Repita até escudo 10. Imprima pulsos e escudo.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int escudo{};\n    if (!(std::cin >> escudo) || escudo < 0 || escudo > 10) return 1;\n    int pulsos = 0;\n    do {\n        escudo += 4;\n        if (escudo > 10) escudo = 10;\n        ++pulsos;\n    } while (escudo < 10);\n    std::cout << pulsos << \" \" << escudo;\n    return 0;\n}\n",
        "hints": [
          "A primeira ação é obrigatória.",
          "Use do while.",
          "Limite o valor antes da condição.",
          "FAÇA pulso e limite; REPITA se menor que 10."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "3 10"
          },
          {
            "input": "8",
            "expected": "1 10"
          },
          {
            "input": "10",
            "expected": "1 10"
          }
        ],
        "explanation": "O do while garante um pulso mesmo no escudo cheio.",
        "id": "4.1.transfer"
      }
    ]
  },
  "4.2": {
    "why": "Ondas e recompensas têm número conhecido de repetições. Um for reúne início, condição e atualização.",
    "visual": [
      "Inicializar contador",
      "Testar limite",
      "Executar corpo",
      "Incrementar e testar novamente"
    ],
    "syntax": "for (int i = 0; i < n; ++i) { ... } inicializa i uma vez, testa antes de cada corpo e atualiza depois. Com n positivo, os índices são 0 até n-1. Um contador mede ocorrências; não confunda com o índice.",
    "prediction": {
      "question": "for (int i=0; i<4; ++i) executa quantas vezes?",
      "answer": "Quatro, com i de 0 a 3."
    },
    "debug": {
      "question": "for (int i=0; i<=4; ++i) gera cinco inimigos em vez de quatro. Corrija.",
      "answer": "Use i < 4 para quatro repetições a partir de zero."
    },
    "recall": {
      "question": "Qual parte do for roda uma única vez?",
      "answer": "A inicialização."
    },
    "tasks": [
      {
        "title": "Recompensas das ondas",
        "prompt": "Leia n de 0 a 10. Imprima uma linha por onda de 1 a n, com recompensa igual a onda vezes 5. Se n=0, imprima NENHUMA.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int n{};\n    if (!(std::cin >> n) || n < 0 || n > 10) return 1;\n    if (n == 0) std::cout << \"NENHUMA\";\n    for (int onda = 1; onda <= n; ++onda) {\n        std::cout << onda * 5 << \"\\n\";\n    }\n    return 0;\n}\n",
        "hints": [
          "Quantas linhas são necessárias?",
          "Use for iniciando em 1.",
          "O valor depende de onda.",
          "PARA onda de 1 até n, imprimir onda * 5."
        ],
        "cases": [
          {
            "input": "3",
            "expected": "5\n10\n15"
          },
          {
            "input": "1",
            "expected": "5"
          },
          {
            "input": "0",
            "expected": "NENHUMA"
          }
        ],
        "explanation": "Limite inclusivo é apropriado porque a primeira onda é 1.",
        "id": "4.2.core"
      },
      {
        "title": "Contagem regressiva",
        "prompt": "Leia segundos de 0 a 10 e imprima de segundos até 1, uma linha por número. Ao final imprima PARTIR.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int segundos{};\n    if (!(std::cin >> segundos) || segundos < 0 || segundos > 10) return 1;\n    for (int i = segundos; i > 0; --i) {\n        std::cout << i << \"\\n\";\n    }\n    std::cout << \"PARTIR\";\n    return 0;\n}\n",
        "hints": [
          "A ordem é decrescente.",
          "Use for com decremento.",
          "O teste é i > 0.",
          "PARA i desde segundos até 1; ao sair, PARTIR."
        ],
        "cases": [
          {
            "input": "3",
            "expected": "3\n2\n1\nPARTIR"
          },
          {
            "input": "0",
            "expected": "PARTIR"
          },
          {
            "input": "1",
            "expected": "1\nPARTIR"
          }
        ],
        "explanation": "O decremento aproxima i de zero.",
        "id": "4.2.transfer"
      }
    ]
  },
  "4.3": {
    "why": "Um inimigo pode fugir antes do fim de uma busca; alguns alvos não são válidos. Não precisamos executar todos os passos em todos os casos.",
    "visual": [
      "Testar próximo candidato",
      "Identificar parada ou item ignorado",
      "Executar ação válida",
      "Continuar ou encerrar"
    ],
    "syntax": "break encerra o laço mais interno; continue pula o restante da iteração atual. No for, continue ainda passa pela atualização; no while, retorna à condição. Não deixe o contador sem atualização.",
    "prediction": {
      "question": "Se trocar break por continue no exemplo, quais números aparecem?",
      "answer": "1, 3 e 5."
    },
    "debug": {
      "question": "while (i < 5) { if (i == 2) continue; ++i; } trava em 2. Por quê?",
      "answer": "continue impede o incremento. Atualize i antes do desvio ou use for."
    },
    "recall": {
      "question": "Qual comando encerra o laço atual?",
      "answer": "break."
    },
    "tasks": [
      {
        "title": "Patrulha de sensores",
        "prompt": "Leia 5 inteiros de -1 a 9 (um por sensor). Ignore zero; pare ao encontrar -1; some apenas valores positivos anteriores à parada. Imprima a soma.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int soma = 0;\n    for (int i=0; i<5; ++i) {\n        int sinal{};\n        if (!(std::cin >> sinal) || sinal < -1 || sinal > 9) return 1;\n        if (sinal == -1) break;\n        if (sinal == 0) continue;\n        soma += sinal;\n    }\n    std::cout << soma;\n    return 0;\n}\n",
        "hints": [
          "Existe um marcador de fim.",
          "Use break para -1 e continue para zero.",
          "Leia antes de verificar.",
          "PARA cada sinal: se -1 sair; se 0 pular; somar."
        ],
        "cases": [
          {
            "input": "2 0 3 -1 9",
            "expected": "5"
          },
          {
            "input": "-1 1 2 3 4",
            "expected": "0"
          },
          {
            "input": "1 2 3 4 5",
            "expected": "15"
          }
        ],
        "explanation": "A soma preserva somente sinais visitados e válidos.",
        "id": "4.3.core"
      },
      {
        "title": "Primeira porta livre",
        "prompt": "Leia 4 estados (0 bloqueada, 1 livre). Use break para encontrar a primeira livre e mostre seu número (1 a 4); se não houver, imprima 0.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int encontrada = 0;\n    for (int porta = 1; porta <= 4; ++porta) {\n        int livre{};\n        if (!(std::cin >> livre) || (livre != 0 && livre != 1)) return 1;\n        if (livre == 1) { encontrada = porta; break; }\n    }\n    std::cout << encontrada;\n    return 0;\n}\n",
        "hints": [
          "Guarde um resultado inicial de ausência.",
          "Use break ao achar uma porta.",
          "Atualize encontrada antes de sair.",
          "PARA cada porta; SE livre guardar e sair."
        ],
        "cases": [
          {
            "input": "0 1 1 0",
            "expected": "2"
          },
          {
            "input": "0 0 0 0",
            "expected": "0"
          },
          {
            "input": "1 0 0 0",
            "expected": "1"
          }
        ],
        "explanation": "O primeiro resultado é preservado pelo break.",
        "id": "4.3.transfer"
      }
    ]
  },
  "4.4": {
    "why": "Um mapa contém linhas e colunas; cada onda tem vários inimigos. Um acumulador mantém o total enquanto o contador controla as repetições.",
    "visual": [
      "Inicializar total",
      "Selecionar linha ou onda",
      "Percorrer elementos internos",
      "Acumular e mostrar total"
    ],
    "syntax": "Um for dentro de outro executa todo o laço interno para cada iteração externa. Inicialize o acumulador antes dos dois se quiser total global; dentro do externo se quiser total por onda.",
    "prediction": {
      "question": "Com 3 linhas e 4 colunas, quantas células são visitadas?",
      "answer": "12."
    },
    "debug": {
      "question": "int total=0 dentro do for externo zera os pontos a cada onda. Como manter total global?",
      "answer": "Declare total antes do laço externo, e acumule no interno."
    },
    "recall": {
      "question": "Onde inicializar um acumulador global de dois laços?",
      "answer": "Antes do laço externo."
    },
    "tasks": [
      {
        "title": "Mapa de recursos",
        "prompt": "Leia linhas e colunas de 1 a 4 e depois linhas*colunas inteiros de 0 a 9. Com laços aninhados, imprima soma dos recursos.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int l{}, c{};\n    if (!(std::cin >> l >> c) || l<1 || l>4 || c<1 || c>4) return 1;\n    int total=0;\n    for (int i=0; i<l; ++i) {\n        for (int j=0; j<c; ++j) {\n            int v{};\n            if (!(std::cin >> v) || v<0 || v>9) return 1;\n            total += v;\n        }\n    }\n    std::cout << total;\n    return 0;\n}\n",
        "hints": [
          "Há duas dimensões.",
          "Use um for para cada dimensão.",
          "Some no laço interno.",
          "PARA cada linha, PARA cada coluna, ler e somar."
        ],
        "cases": [
          {
            "input": "2 2 1 2 3 4",
            "expected": "10"
          },
          {
            "input": "1 3 0 0 9",
            "expected": "9"
          },
          {
            "input": "1 1 0",
            "expected": "0"
          }
        ],
        "explanation": "O acumulador não é reiniciado por linha.",
        "id": "4.4.core"
      },
      {
        "title": "Pontos por onda",
        "prompt": "Leia número de ondas e inimigos por onda (1 a 4), depois os pontos de cada inimigo (0 a 9). Imprima soma de cada onda em uma linha.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int ondas{}, inimigos{};\n    if (!(std::cin >> ondas >> inimigos) || ondas<1 || ondas>4 || inimigos<1 || inimigos>4) return 1;\n    for (int i=0; i<ondas; ++i) {\n        int soma=0;\n        for (int j=0; j<inimigos; ++j) {\n            int v{};\n            if (!(std::cin >> v) || v<0 || v>9) return 1;\n            soma += v;\n        }\n        std::cout << soma << \"\\n\";\n    }\n    return 0;\n}\n",
        "hints": [
          "O total pertence a cada onda.",
          "Reinicie soma dentro do for externo.",
          "Imprima após o interno.",
          "PARA cada onda: zerar, somar inimigos, imprimir."
        ],
        "cases": [
          {
            "input": "2 2 1 2 3 4",
            "expected": "3\n7"
          },
          {
            "input": "1 1 5",
            "expected": "5"
          },
          {
            "input": "2 1 0 9",
            "expected": "0\n9"
          }
        ],
        "explanation": "A posição da inicialização muda o significado da soma.",
        "id": "4.4.transfer"
      }
    ]
  },
  "4.5": {
    "why": "Um jogo de console pode atualizar o estado em turnos até vencer ou perder. Um jogo gráfico usa um loop controlado pela engine, não um while bloqueante dentro de Tick.",
    "visual": [
      "Estado inicial",
      "Receber ação do turno",
      "Atualizar e verificar vitória ou derrota",
      "Exibir resultado ou repetir"
    ],
    "syntax": "Inicialize estado antes do loop. Em cada turno leia ação se necessário, valide, atualize, cheque término e mostre estado. Pare imediatamente quando uma condição final for alcançada. Use limites para garantir término.",
    "prediction": {
      "question": "Se inimigo começa com 3, quantos contra-ataques ocorrem?",
      "answer": "Zero."
    },
    "debug": {
      "question": "Inimigo morto ainda reduz vida do jogador. Qual verificação falta?",
      "answer": "Após o ataque, verifique inimigo > 0 antes do contra-ataque."
    },
    "recall": {
      "question": "Por que não usar while infinito dentro de Tick?",
      "answer": "Bloqueia o retorno do controle à engine e impede o avanço normal dos quadros."
    },
    "tasks": [
      {
        "title": "Duelo automático",
        "prompt": "Leia vida do jogador e do inimigo (1 a 30). Cada turno jogador causa 4, inimigo vivo responde com 3. Pare ao morrer um. Imprima VITORIA ou DERROTA e número de turnos.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int jogador{}, inimigo{};\n    if (!(std::cin >> jogador >> inimigo) || jogador<1 || jogador>30 || inimigo<1 || inimigo>30) return 1;\n    int turnos=0;\n    while (jogador>0 && inimigo>0) {\n        ++turnos;\n        inimigo -= 4;\n        if (inimigo>0) jogador -= 3;\n    }\n    std::cout << (inimigo<=0 ? \"VITORIA\" : \"DERROTA\") << \" \" << turnos;\n    return 0;\n}\n",
        "hints": [
          "O ataque tem ordem.",
          "Use while com duas vidas positivas.",
          "Conte e só permita contra-ataque se inimigo vivo.",
          "ENQUANTO ambos vivos: atacar, talvez receber dano; depois resultado."
        ],
        "cases": [
          {
            "input": "8 8",
            "expected": "VITORIA 2"
          },
          {
            "input": "1 9",
            "expected": "DERROTA 1"
          },
          {
            "input": "1 4",
            "expected": "VITORIA 1"
          }
        ],
        "explanation": "O vencedor é determinado pela ordem definida.",
        "id": "4.5.core"
      },
      {
        "title": "Sobrevivência em turnos",
        "prompt": "Leia vida 1 a 10, depois até 5 ações (0 esperar, 1 curar). Em cada turno, cura soma 2 até 10, depois perigo causa 3. Pare se vida <=0. Imprima turnos executados e vida limitada a zero.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int vida{};\n    if (!(std::cin >> vida) || vida<1 || vida>10) return 1;\n    int turnos=0;\n    while (vida>0 && turnos<5) {\n        int acao{};\n        if (!(std::cin >> acao) || (acao!=0 && acao!=1)) return 1;\n        if (acao==1) { vida+=2; if (vida>10) vida=10; }\n        vida-=3;\n        if (vida<0) vida=0;\n        ++turnos;\n    }\n    std::cout << turnos << \" \" << vida;\n    return 0;\n}\n",
        "hints": [
          "Duas condições encerram a partida.",
          "Use while com &&.",
          "Cura, limite, dano, limite, contador.",
          "REPITA se vivo e menos de 5 turnos; atualize na ordem."
        ],
        "cases": [
          {
            "input": "10 0 0 0 0 0",
            "expected": "4 0"
          },
          {
            "input": "10 1 1 1 1 1",
            "expected": "5 3"
          },
          {
            "input": "1 0 0 0 0 0",
            "expected": "1 0"
          }
        ],
        "explanation": "A atualização evita vida negativa e respeita a derrota.",
        "id": "4.5.transfer"
      }
    ]
  },
  "5.1": {
    "why": "Uma mensagem ou ação repetida em vários locais cria duplicação. Uma função nomeia o comportamento e centraliza sua implementação.",
    "visual": [
      "Declarar assinatura",
      "Chamar função",
      "Executar corpo",
      "Retornar ao chamador"
    ],
    "syntax": "void Alerta(); é uma declaração (protótipo). void Alerta() { ... } é a definição. Alerta(); é a chamada. A declaração precisa estar visível quando a chamada é compilada.",
    "prediction": {
      "question": "Se remover uma chamada a Alerta, quantas linhas saem?",
      "answer": "Uma."
    },
    "debug": {
      "question": "Chamar Ativar() antes de uma definição sem protótipo visível causa erro. Como corrigir?",
      "answer": "Coloque um protótipo antes da chamada ou mova a definição para antes dela."
    },
    "recall": {
      "question": "Qual a diferença entre declaração e definição?",
      "answer": "A declaração informa a assinatura; a definição fornece o corpo."
    },
    "tasks": [
      {
        "title": "Sinal de checkpoint",
        "prompt": "Leia n de 0 a 5. Crie void Checkpoint() e chame n vezes, cada chamada imprime SALVO em uma linha. Se n=0, imprima VAZIO fora da função.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nvoid Checkpoint() { std::cout << \"SALVO\\n\"; }\n\nint main() {\n    int n{};\n    if (!(std::cin >> n) || n<0 || n>5) return 1;\n    if (n==0) std::cout << \"VAZIO\";\n    for (int i=0; i<n; ++i) Checkpoint();\n    return 0;\n}\n",
        "hints": [
          "Que ação se repete?",
          "Use função void sem parâmetros.",
          "Declare antes de main.",
          "PARA n vezes, chamar Checkpoint."
        ],
        "cases": [
          {
            "input": "2",
            "expected": "SALVO\nSALVO"
          },
          {
            "input": "0",
            "expected": "VAZIO"
          },
          {
            "input": "1",
            "expected": "SALVO"
          }
        ],
        "explanation": "Uma definição serve para muitas chamadas.",
        "id": "5.1.core"
      },
      {
        "title": "Sirene de evacuação",
        "prompt": "Leia modo 0 ou 1. Declare duas funções void, Segura e Evacuar, e chame a correspondente. Saída NORMAL para 0 e SAIR para 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nvoid Segura() { std::cout << \"NORMAL\"; }\nvoid Evacuar() { std::cout << \"SAIR\"; }\n\nint main() {\n    int modo{};\n    if (!(std::cin >> modo) || modo<0 || modo>1) return 1;\n    if (modo==0) Segura();\n    else Evacuar();\n    return 0;\n}\n",
        "hints": [
          "Separe mensagens em funções.",
          "Use dois nomes distintos.",
          "O if escolhe uma chamada.",
          "SE modo 0 chamar Segura; SENÃO Evacuar."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "NORMAL"
          },
          {
            "input": "1",
            "expected": "SAIR"
          }
        ],
        "explanation": "A decisão fica no chamador e a ação nas funções.",
        "id": "5.1.transfer"
      }
    ]
  },
  "5.2": {
    "why": "Armas diferentes causam danos diferentes, mas a fórmula pode ser a mesma. Parâmetros dão à função dados de entrada.",
    "visual": [
      "Escolher argumentos",
      "Copiar valores aos parâmetros",
      "Executar cálculo",
      "Receber resultado"
    ],
    "syntax": "Em int Dano(int base, int bonus), base e bonus são parâmetros. Dano(10, 2) passa argumentos. Parâmetros int por valor recebem cópias independentes; atribuir a eles não altera a variável original.",
    "prediction": {
      "question": "Dano(5, 3) devolve quanto?",
      "answer": "8."
    },
    "debug": {
      "question": "Trocar a ordem de argumentos em uma função Subtrair(vida,dano) pode mudar o resultado. Por quê?",
      "answer": "Argumentos posicionais são associados pela ordem dos parâmetros; nomes no main não determinam a associação."
    },
    "recall": {
      "question": "Passar int por valor altera a variável original?",
      "answer": "Não, a função recebe uma cópia."
    },
    "tasks": [
      {
        "title": "Dano de armadura",
        "prompt": "Leia dano e armadura (0 a 100). Implemente int DanoReal(int dano,int armadura), devolvendo dano menos armadura, mínimo 0. Imprima o retorno.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint DanoReal(int dano,int armadura) {\n    int resultado=dano-armadura;\n    return resultado>0 ? resultado : 0;\n}\n\nint main() {\n    int dano{}, armadura{};\n    if (!(std::cin >> dano >> armadura) || dano<0 || dano>100 || armadura<0 || armadura>100) return 1;\n    std::cout << DanoReal(dano,armadura);\n    return 0;\n}\n",
        "hints": [
          "A regra recebe dois valores.",
          "Use função int com dois parâmetros.",
          "Limite o cálculo ao mínimo zero.",
          "CALCULAR dano-armadura; se negativo, retornar 0."
        ],
        "cases": [
          {
            "input": "20 5",
            "expected": "15"
          },
          {
            "input": "5 20",
            "expected": "0"
          },
          {
            "input": "0 0",
            "expected": "0"
          }
        ],
        "explanation": "A função recebe dados sem depender de variáveis globais.",
        "id": "5.2.core"
      },
      {
        "title": "Custo de fabricação",
        "prompt": "Leia quantidade 0 a 20 e custo unitário 0 a 100. Use int Custo(int quantidade,int unitario) para imprimir custo total e quantidade original.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint Custo(int quantidade,int unitario) { return quantidade*unitario; }\n\nint main() {\n    int q{}, u{};\n    if (!(std::cin >> q >> u) || q<0 || q>20 || u<0 || u>100) return 1;\n    std::cout << Custo(q,u) << \" \" << q;\n    return 0;\n}\n",
        "hints": [
          "Separe entrada e cálculo.",
          "Função com dois parâmetros int.",
          "Multiplique e retorne.",
          "CUSTO(q,u) retorna q*u; imprimir retorno e q."
        ],
        "cases": [
          {
            "input": "3 4",
            "expected": "12 3"
          },
          {
            "input": "0 7",
            "expected": "0 0"
          },
          {
            "input": "20 100",
            "expected": "2000 20"
          }
        ],
        "explanation": "A função devolve resultado e não modifica q.",
        "id": "5.2.transfer"
      }
    ]
  },
  "5.3": {
    "why": "Uma função pode calcular o novo estado ou executar uma ação de exibição. O tipo de retorno explicita o contrato.",
    "visual": [
      "Definir contrato",
      "Calcular ou agir",
      "Retornar valor se aplicável",
      "Usar retorno no chamador"
    ],
    "syntax": "return valor; encerra a função e entrega um valor compatível com o tipo. void não devolve valor; return; pode encerrar cedo. Toda trajetória alcançável de uma função int comum deve retornar valor. bool permite usar retorno em if.",
    "prediction": {
      "question": "Curar(3,2) retorna o quê?",
      "answer": "5."
    },
    "debug": {
      "question": "int Curar(int v) { v+=5; } não retorna valor. O que falta?",
      "answer": "return v; em todos os caminhos alcançáveis. Chegar ao fim de uma função com retorno int, exceto main, é comportamento indefinido."
    },
    "recall": {
      "question": "Uma função void entrega um valor ao chamador?",
      "answer": "Não."
    },
    "tasks": [
      {
        "title": "Cura limitada",
        "prompt": "Leia vida 0 a 100 e cura 0 a 100. Implemente int Curar(int vida,int cura) limitada a 100. Se vida=0, não reviva. Imprima retorno.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint Curar(int vida,int cura) {\n    if (vida==0) return 0;\n    int nova=vida+cura;\n    return nova>100 ? 100 : nova;\n}\n\nint main() {\n    int vida{}, cura{};\n    if (!(std::cin >> vida >> cura) || vida<0 || vida>100 || cura<0 || cura>100) return 1;\n    std::cout << Curar(vida,cura);\n    return 0;\n}\n",
        "hints": [
          "Separe a regra de morte.",
          "Use return antecipado para vida zero.",
          "Limite o novo valor.",
          "SE morto retornar 0; SENÃO retornar mínimo entre 100 e soma."
        ],
        "cases": [
          {
            "input": "90 20",
            "expected": "100"
          },
          {
            "input": "0 50",
            "expected": "0"
          },
          {
            "input": "30 20",
            "expected": "50"
          }
        ],
        "explanation": "O chamador decide armazenar o valor retornado.",
        "id": "5.3.core"
      },
      {
        "title": "Permissão de salto",
        "prompt": "Leia energia 0 a 10 e noChao 0 ou 1. Crie bool PodePular(int energia,bool noChao) que retorna verdadeiro se energia >=3 e no chão. Use retorno para imprimir PULAR ou BLOQUEADO.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nbool PodePular(int energia,bool noChao) { return energia>=3 && noChao; }\n\nint main() {\n    int energia{}, chao{};\n    if (!(std::cin >> energia >> chao) || energia<0 || energia>10 || chao<0 || chao>1) return 1;\n    if (PodePular(energia,chao==1)) std::cout << \"PULAR\";\n    else std::cout << \"BLOQUEADO\";\n    return 0;\n}\n",
        "hints": [
          "Uma decisão é booleana.",
          "Use bool e &&.",
          "Chame a função no if.",
          "RETORNAR energia >= 3 E noChao."
        ],
        "cases": [
          {
            "input": "3 1",
            "expected": "PULAR"
          },
          {
            "input": "2 1",
            "expected": "BLOQUEADO"
          },
          {
            "input": "10 0",
            "expected": "BLOQUEADO"
          }
        ],
        "explanation": "O retorno booleano representa a regra, sem imprimir dentro dela.",
        "id": "5.3.transfer"
      }
    ]
  },
  "5.4": {
    "why": "Duas ações podem ter o mesmo nome quando recebem dados diferentes. Variáveis locais evitam que sistemas alterem estados por acidente.",
    "visual": [
      "Definir assinaturas distintas",
      "Escolher argumentos",
      "Selecionar sobrecarga",
      "Executar com variáveis locais"
    ],
    "syntax": "Variáveis de um bloco existem no seu escopo; parâmetros pertencem à função. Sobrecarga usa mesmo nome com listas de parâmetros distinguíveis; só mudar retorno não basta. Evite sombrear nomes e depender de globais.",
    "prediction": {
      "question": "Premio(4,2) escolhe qual versão?",
      "answer": "A de dois parâmetros e retorna 8."
    },
    "debug": {
      "question": "int F(int x); double F(int x); é sobrecarga válida?",
      "answer": "Não. O tipo de retorno sozinho não distingue sobrecargas."
    },
    "recall": {
      "question": "Uma variável declarada dentro de um bloco if é acessível após o bloco?",
      "answer": "Não, o nome sai do escopo."
    },
    "tasks": [
      {
        "title": "Duas recompensas",
        "prompt": "Leia modo 1 ou 2, base 0 a 10 e bonus 0 a 10. Crie duas versões Premio: um argumento soma 2; dois argumentos somam bonus. Use a primeira para modo 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint Premio(int base) { return base+2; }\nint Premio(int base,int bonus) { return base+bonus; }\n\nint main() {\n    int modo{}, base{}, bonus{};\n    if (!(std::cin >> modo >> base >> bonus) || modo<1 || modo>2 || base<0 || base>10 || bonus<0 || bonus>10) return 1;\n    std::cout << (modo==1 ? Premio(base) : Premio(base,bonus));\n    return 0;\n}\n",
        "hints": [
          "Há duas assinaturas.",
          "Use mesmo nome com aridade diferente.",
          "Escolha pelo modo.",
          "SE modo 1 chamar com base; SENÃO com base e bonus."
        ],
        "cases": [
          {
            "input": "1 5 8",
            "expected": "7"
          },
          {
            "input": "2 5 8",
            "expected": "13"
          },
          {
            "input": "2 0 0",
            "expected": "0"
          }
        ],
        "explanation": "A quantidade de argumentos distingue as versões.",
        "id": "5.4.core"
      },
      {
        "title": "Pontuação temporária",
        "prompt": "Leia pontos 0 a 50. Faça int Bonus(int pontos) que usa uma variável local extra=5 e retorna pontos+extra. Imprima pontos originais e retorno.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint Bonus(int pontos) { int extra=5; return pontos+extra; }\n\nint main() {\n    int pontos{};\n    if (!(std::cin >> pontos) || pontos<0 || pontos>50) return 1;\n    std::cout << pontos << \" \" << Bonus(pontos);\n    return 0;\n}\n",
        "hints": [
          "O bônus é local à função.",
          "Use passagem por valor.",
          "Não altere pontos em main.",
          "FUNÇÃO recebe cópia, soma extra, retorna."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "0 5"
          },
          {
            "input": "10",
            "expected": "10 15"
          },
          {
            "input": "50",
            "expected": "50 55"
          }
        ],
        "explanation": "O estado original fica intacto.",
        "id": "5.4.transfer"
      }
    ]
  },
  "5.5": {
    "why": "Quando dano, cura, decisão e impressão estão misturados, testar uma regra exige jogar tudo. Funções pequenas tornam testes e mudanças mais simples.",
    "visual": [
      "Identificar regra repetida",
      "Extrair função com contrato",
      "Substituir trechos por chamadas",
      "Testar regressões"
    ],
    "syntax": "Refatore mantendo o comportamento observável. Funções de cálculo retornam estado novo; o loop coordena as chamadas. Nomeie o contrato, teste isoladamente, depois integre. Não use uma função gigante para esconder duplicação.",
    "prediction": {
      "question": "Se esquecer vida= antes da segunda chamada, qual vida fica?",
      "answer": "6, porque a função retorna o valor mas não muda o original."
    },
    "debug": {
      "question": "O combate muda após refatorar. Como localizar a regressão?",
      "answer": "Compare as mesmas entradas e saídas antes e depois; teste cada função separadamente e confira a ordem das chamadas."
    },
    "recall": {
      "question": "Qual benefício de separar Dano da entrada e saída?",
      "answer": "É possível testar a regra isoladamente com valores conhecidos."
    },
    "tasks": [
      {
        "title": "Ataques consecutivos",
        "prompt": "Leia vida 0 a 30 e dois danos 0 a 30. Implemente ReceberDano que retorna vida limitada a zero; aplique duas vezes e mostre vida.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint ReceberDano(int v,int d) { return v>d ? v-d : 0; }\n\nint main() {\n    int vida{}, a{}, b{};\n    if (!(std::cin >> vida >> a >> b) || vida<0 || vida>30 || a<0 || a>30 || b<0 || b>30) return 1;\n    vida=ReceberDano(vida,a);\n    vida=ReceberDano(vida,b);\n    std::cout << vida;\n    return 0;\n}\n",
        "hints": [
          "O mesmo cálculo ocorre duas vezes.",
          "Crie uma função int.",
          "Armazene o retorno após cada chamada.",
          "VIDA = ReceberDano(VIDA,A); repetir com B."
        ],
        "cases": [
          {
            "input": "20 3 4",
            "expected": "13"
          },
          {
            "input": "5 8 2",
            "expected": "0"
          },
          {
            "input": "0 0 0",
            "expected": "0"
          }
        ],
        "explanation": "O estado atualizado alimenta a próxima ação.",
        "id": "5.5.core"
      },
      {
        "title": "Combate modular",
        "prompt": "Leia jogador e inimigo de 1 a 30. Use função int Dano(int vida,int valor) para atualizar ambos. Jogador causa 4, inimigo vivo causa 3. Imprima VITORIA ou DERROTA e vida final do jogador.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint Dano(int v,int d) { return v>d ? v-d : 0; }\n\nint main() {\n    int j{}, e{};\n    if (!(std::cin >> j >> e) || j<1 || j>30 || e<1 || e>30) return 1;\n    while (j>0 && e>0) {\n        e=Dano(e,4);\n        if (e>0) j=Dano(j,3);\n    }\n    std::cout << (e==0 ? \"VITORIA\" : \"DERROTA\") << \" \" << j;\n    return 0;\n}\n",
        "hints": [
          "Extraia uma regra comum.",
          "Use função de dano com retorno.",
          "O loop controla ordem, não fórmula.",
          "ENQUANTO ambos vivos: e=Dano; se e vivo, j=Dano."
        ],
        "cases": [
          {
            "input": "8 8",
            "expected": "VITORIA 5"
          },
          {
            "input": "1 9",
            "expected": "DERROTA 0"
          },
          {
            "input": "1 4",
            "expected": "VITORIA 1"
          }
        ],
        "explanation": "A mesma função mantém o limite para os dois personagens.",
        "id": "5.5.transfer"
      }
    ]
  },
  "6.1": {
    "why": "Um equipamento tem quantidade fixa de slots. Em vez de criar slot1, slot2 e slot3, guarde valores do mesmo tipo em uma coleção indexada.",
    "visual": [
      "Definir quantidade de slots",
      "Validar índice",
      "Acessar elemento",
      "Usar o valor"
    ],
    "syntax": "int slots[3]{1,2,3}; é um array nativo de tamanho fixo; std::array<int,3> slots{1,2,3}; também é fixo, oferece size() e at(). Índices válidos são 0 a size()-1; operator[] não verifica limites. at() lança exceção se inválido.",
    "prediction": {
      "question": "Qual é o valor de armas[0]?",
      "answer": "2."
    },
    "debug": {
      "question": "std::array<int,3> a{}; a[3]=5; está correto?",
      "answer": "Não. O índice 3 fica fora dos limites; isso pode causar comportamento indefinido. Valide antes do acesso."
    },
    "recall": {
      "question": "Qual é o último índice válido de um array com 4 elementos?",
      "answer": "3."
    },
    "tasks": [
      {
        "title": "Equipamentos fixos",
        "prompt": "Leia índice de 0 a 4. Use std::array<int,3> com valores 10,20,30. Imprima o valor se válido, senão INVALIDO.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <array>\n\nint main() {\n    int i{};\n    if (!(std::cin >> i) || i<0 || i>4) return 1;\n    std::array<int,3> slots{10,20,30};\n    if (i>=0 && i<static_cast<int>(slots.size())) std::cout << slots.at(i);\n    else std::cout << \"INVALIDO\";\n    return 0;\n}\n",
        "hints": [
          "O tamanho é fixo.",
          "Use std::array.",
          "Confira o limite antes de at.",
          "SE 0 <= índice < tamanho, imprimir elemento."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "10"
          },
          {
            "input": "2",
            "expected": "30"
          },
          {
            "input": "3",
            "expected": "INVALIDO"
          }
        ],
        "explanation": "A leitura fora dos limites é evitada.",
        "id": "6.1.core"
      },
      {
        "title": "Pontos dos três postos",
        "prompt": "Leia três pontos de 0 a 20 em um array nativo de tamanho 3. Some usando for e imprima o total.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int postos[3]{};\n    for (int i=0; i<3; ++i) {\n        if (!(std::cin >> postos[i]) || postos[i]<0 || postos[i]>20) return 1;\n    }\n    int soma=0;\n    for (int i=0; i<3; ++i) soma+=postos[i];\n    std::cout << soma;\n    return 0;\n}\n",
        "hints": [
          "Três valores do mesmo tipo.",
          "Use int postos[3]{}.",
          "Percorra índices 0,1,2.",
          "LER os três slots; depois acumular."
        ],
        "cases": [
          {
            "input": "1 2 3",
            "expected": "6"
          },
          {
            "input": "0 0 0",
            "expected": "0"
          },
          {
            "input": "20 20 20",
            "expected": "60"
          }
        ],
        "explanation": "O laço percorre somente posições válidas.",
        "id": "6.1.transfer"
      }
    ]
  },
  "6.2": {
    "why": "O inventário pode receber novos itens. O std::vector representa uma sequência cujo tamanho muda durante o jogo.",
    "visual": [
      "Começar coleção vazia",
      "Adicionar elementos",
      "Consultar tamanho",
      "Validar e acessar"
    ],
    "syntax": "std::vector<int> itens; começa vazio. push_back(v) acrescenta um elemento no fim; size() informa a quantidade. empty() indica vazio. at(i) verifica o índice. Crescimento pode realocar elementos e invalidar referências e ponteiros.",
    "prediction": {
      "question": "Qual o tamanho antes de push_back?",
      "answer": "0."
    },
    "debug": {
      "question": "vector<int> v; v[0]=4; é válido?",
      "answer": "Não. O vetor vazio não tem posição 0. Use push_back(4) para criar um elemento."
    },
    "recall": {
      "question": "Qual operação acrescenta um valor ao fim do vector?",
      "answer": "push_back."
    },
    "tasks": [
      {
        "title": "Coleta de moedas",
        "prompt": "Leia n de 0 a 5, depois n valores de 0 a 9. Armazene em vector. Imprima tamanho e soma.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <vector>\n\nint main() {\n    int n{};\n    if (!(std::cin >> n) || n<0 || n>5) return 1;\n    std::vector<int> moedas;\n    for (int i=0;i<n;++i) {\n        int v{};\n        if (!(std::cin>>v) || v<0 || v>9) return 1;\n        moedas.push_back(v);\n    }\n    int soma=0;\n    for (int v : moedas) soma+=v;\n    std::cout << moedas.size() << \" \" << soma;\n    return 0;\n}\n",
        "hints": [
          "Quantidade variável de itens.",
          "Use vector e push_back.",
          "Some os elementos após inserir.",
          "LER n valores; inserir; percorrer e somar."
        ],
        "cases": [
          {
            "input": "3 2 4 1",
            "expected": "3 7"
          },
          {
            "input": "0",
            "expected": "0 0"
          },
          {
            "input": "1 9",
            "expected": "1 9"
          }
        ],
        "explanation": "O tamanho vem da coleção, não de um contador duplicado.",
        "id": "6.2.core"
      },
      {
        "title": "Último item",
        "prompt": "Leia n de 0 a 5, depois n valores de 0 a 9. Guarde em vector e mostre o último ou VAZIO se nenhum.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <vector>\n\nint main() {\n    int n{};\n    if (!(std::cin >> n) || n<0 || n>5) return 1;\n    std::vector<int> itens;\n    for (int i=0;i<n;++i) {\n        int v{};\n        if (!(std::cin>>v) || v<0 || v>9) return 1;\n        itens.push_back(v);\n    }\n    if (itens.empty()) std::cout << \"VAZIO\";\n    else std::cout << itens.at(itens.size()-1);\n    return 0;\n}\n",
        "hints": [
          "Existe caso sem elemento.",
          "Use empty antes de acessar.",
          "Último índice é tamanho menos um.",
          "SE vazio imprimir VAZIO; SENÃO acessar último."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "VAZIO"
          },
          {
            "input": "1 0",
            "expected": "0"
          },
          {
            "input": "3 2 5 9",
            "expected": "9"
          }
        ],
        "explanation": "Evita subtração e acesso inválidos em vetor vazio.",
        "id": "6.2.transfer"
      }
    ]
  },
  "6.3": {
    "why": "Itens podem ser identificados por nome. Uma busca precisa comparar o conteúdo, não o endereço da memória. Também é possível procurar parte de um texto.",
    "visual": [
      "Receber texto",
      "Definir critério de comparação",
      "Percorrer ou buscar",
      "Informar encontrado ou ausente"
    ],
    "syntax": "std::string guarda caracteres; == compara conteúdo completo. find(texto) devolve posição ou std::string::npos quando não encontra. size() conta unidades char, não necessariamente caracteres Unicode visíveis. std::cin >> texto lê até espaço; getline lê a linha inteira.",
    "prediction": {
      "question": "nome.find(\"vermelha\") retorna o quê?",
      "answer": "std::string::npos."
    },
    "debug": {
      "question": "if (nome.find(\"chave\")) falha quando chave começa na posição 0. Por quê?",
      "answer": "0 converte para falso, embora a busca tenha sucesso. Compare explicitamente com std::string::npos."
    },
    "recall": {
      "question": "Como comparar duas std::string por igualdade?",
      "answer": "Use ==."
    },
    "tasks": [
      {
        "title": "Busca de chave",
        "prompt": "Leia três nomes sem espaços e um nome procurado. Use vector de string e compare igualdade. Imprima ENCONTROU ou AUSENTE (maiúsculas diferem de minúsculas).",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<std::string> itens(3);\n    for (int i=0; i<3; ++i) {\n        if (!(std::cin >> itens.at(i))) return 1;\n    }\n    std::string alvo;\n    if (!(std::cin>>alvo)) return 1;\n    bool achou=false;\n    for (std::string item:itens) {\n        if (item==alvo) { achou=true; break; }\n    }\n    std::cout << (achou ? \"ENCONTROU\" : \"AUSENTE\");\n    return 0;\n}\n",
        "hints": [
          "Busca exata, não parcial.",
          "Use == em cada item.",
          "Pare quando encontrar.",
          "PARA cada item: SE igual ao alvo, marcar e sair."
        ],
        "cases": [
          {
            "input": "chave mapa agua mapa",
            "expected": "ENCONTROU"
          },
          {
            "input": "chave mapa agua CHAVE",
            "expected": "AUSENTE"
          },
          {
            "input": "a b c z",
            "expected": "AUSENTE"
          }
        ],
        "explanation": "A comparação é por conteúdo. O índice permite preencher cada slot; a busca percorre cópias dos nomes. Referências const para evitar cópias aparecem na semana 7.",
        "id": "6.3.core"
      },
      {
        "title": "Código de missão",
        "prompt": "Leia uma linha ASCII não vazia com getline. Se contiver o trecho SOS, imprima ALERTA, senão NORMAL. A busca distingue maiúsculas.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string mensagem;\n    if (!std::getline(std::cin,mensagem) || mensagem.empty()) return 1;\n    std::cout << (mensagem.find(\"SOS\")!=std::string::npos ? \"ALERTA\" : \"NORMAL\");\n    return 0;\n}\n",
        "hints": [
          "É uma busca de trecho.",
          "Use getline e find.",
          "Compare com npos, não com true.",
          "SE posição diferente de npos, ALERTA."
        ],
        "cases": [
          {
            "input": "SOS agora",
            "expected": "ALERTA"
          },
          {
            "input": "radio SOS",
            "expected": "ALERTA"
          },
          {
            "input": "sos agora",
            "expected": "NORMAL"
          },
          {
            "input": "radio limpo",
            "expected": "NORMAL"
          }
        ],
        "explanation": "A posição zero é tratada corretamente.",
        "id": "6.3.transfer"
      }
    ]
  },
  "6.4": {
    "why": "Consumir um item deve removê-lo do inventário e manter a ordem dos demais. Iterar e modificar a estrutura ao mesmo tempo exige cuidado.",
    "visual": [
      "Localizar posição",
      "Validar existência",
      "Remover fora do percurso ou sair imediatamente",
      "Percorrer coleção resultante"
    ],
    "syntax": "push_back adiciona; erase(v.begin()+i) remove o elemento no índice válido. range-based for (int item : v) lê uma cópia de cada elemento. Não execute erase ou push_back durante range-for sobre o mesmo vetor; operações podem invalidar iteradores. Para remover o primeiro, busque índice, remova e pare.",
    "prediction": {
      "question": "Depois de remover índice 0 de {2,5,7}, qual é o novo índice 0?",
      "answer": "5."
    },
    "debug": {
      "question": "Por que erase dentro de range-for seguido de novas iterações é perigoso?",
      "answer": "A remoção pode invalidar o iterador usado pelo laço. Localize antes, remova depois ou use um algoritmo apropriado."
    },
    "recall": {
      "question": "O que push_back faz?",
      "answer": "Adiciona um elemento ao final."
    },
    "tasks": [
      {
        "title": "Consumir item por posição",
        "prompt": "Leia índice 0 a 4. Comece com vector {2,4,6}. Se índice válido remova; senão preserve. Imprima cada valor restante em uma linha.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <vector>\n\nint main() {\n    int i{};\n    if (!(std::cin >> i) || i<0 || i>4) return 1;\n    std::vector<int> itens{2,4,6};\n    if (i<static_cast<int>(itens.size())) itens.erase(itens.begin()+i);\n    for (int item:itens) std::cout << item << \"\\n\";\n    return 0;\n}\n",
        "hints": [
          "A remoção exige índice válido.",
          "Use erase com begin()+i.",
          "Percorra só depois de remover.",
          "SE índice válido, erase; depois imprimir todos."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "4\n6"
          },
          {
            "input": "2",
            "expected": "2\n4"
          },
          {
            "input": "3",
            "expected": "2\n4\n6"
          }
        ],
        "explanation": "A estrutura não muda durante o range-for.",
        "id": "6.4.core"
      },
      {
        "title": "Consumir primeira poção",
        "prompt": "Leia alvo de 0 a 9. Comece com vector {3,1,3,5}. Remova somente a primeira ocorrência, se existir. Imprima itens restantes, um por linha.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <vector>\n\nint main() {\n    int alvo{};\n    if (!(std::cin >> alvo) || alvo<0 || alvo>9) return 1;\n    std::vector<int> itens{3,1,3,5};\n    for (int i=0;i<static_cast<int>(itens.size());++i) {\n        if (itens.at(i)==alvo) { itens.erase(itens.begin()+i); break; }\n    }\n    for (int item:itens) std::cout << item << \"\\n\";\n    return 0;\n}\n",
        "hints": [
          "Pode haver duplicatas.",
          "Use índice para encontrar primeira ocorrência.",
          "Após erase, pare o laço de busca.",
          "PARA cada índice: se igual, remover e sair."
        ],
        "cases": [
          {
            "input": "3",
            "expected": "1\n3\n5"
          },
          {
            "input": "5",
            "expected": "3\n1\n3"
          },
          {
            "input": "9",
            "expected": "3\n1\n3\n5"
          }
        ],
        "explanation": "O break evita continuar uma busca cujo vetor mudou.",
        "id": "6.4.transfer"
      }
    ]
  },
  "6.5": {
    "why": "Um item possui nome e quantidade; manter vetores paralelos causa desencontro. Uma struct agrupa dados relacionados. Um enum class limita nomes de categorias e evita misturar tipos.",
    "visual": [
      "Definir categoria",
      "Agrupar campos",
      "Criar objetos",
      "Consultar dados e decidir"
    ],
    "syntax": "struct Item { std::string nome; int quantidade; }; termina com ;. Item i{\"agua\",2}; inicializa campos na ordem; i.quantidade acessa membro. enum class Tipo { Cura, Chave }; usa Tipo::Cura. O enum class não converte implicitamente para int.",
    "prediction": {
      "question": "Qual campo muda ao consumir uma unidade?",
      "answer": "item.quantidade."
    },
    "debug": {
      "question": "struct Item { int quantidade; } sem ; está correto?",
      "answer": "Não. A definição da struct deve terminar com ponto e vírgula."
    },
    "recall": {
      "question": "Como acessar a categoria Cura de enum class Tipo?",
      "answer": "Tipo::Cura."
    },
    "tasks": [
      {
        "title": "Item de mochila",
        "prompt": "Leia nome sem espaços e quantidade 0 a 9. Use struct Item com nome e quantidade; imprima nome e quantidade após adicionar 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <string>\n\nstruct Item { std::string nome; int quantidade; };\n\nint main() {\n    Item i{};\n    if (!(std::cin >> i.nome >> i.quantidade) || i.quantidade<0 || i.quantidade>9) return 1;\n    ++i.quantidade;\n    std::cout << i.nome << \" \" << i.quantidade;\n    return 0;\n}\n",
        "hints": [
          "Duas informações pertencem ao mesmo item.",
          "Use struct com dois campos.",
          "Acesse por ponto.",
          "LER campos; aumentar quantidade; imprimir."
        ],
        "cases": [
          {
            "input": "agua 2",
            "expected": "agua 3"
          },
          {
            "input": "chave 0",
            "expected": "chave 1"
          },
          {
            "input": "mapa 9",
            "expected": "mapa 10"
          }
        ],
        "explanation": "Os campos permanecem associados ao item.",
        "id": "6.5.core"
      },
      {
        "title": "Classificação de loot",
        "prompt": "Leia código 0 (cura) ou 1 (chave) e quantidade de 0 a 9. Use enum class Tipo e struct Item. Imprima CURA ou CHAVE seguido da quantidade.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nenum class Tipo { Cura, Chave };\nstruct Item { Tipo tipo; int quantidade; };\n\nint main() {\n    int codigo{}, qtd{};\n    if (!(std::cin >> codigo >> qtd) || codigo<0 || codigo>1 || qtd<0 || qtd>9) return 1;\n    Item item{codigo==0 ? Tipo::Cura : Tipo::Chave,qtd};\n    std::cout << (item.tipo==Tipo::Cura ? \"CURA\" : \"CHAVE\") << \" \" << item.quantidade;\n    return 0;\n}\n",
        "hints": [
          "Converta a entrada validada em categoria.",
          "Use enum class e struct.",
          "Compare com Tipo::Cura.",
          "SE código 0 escolher Cura; SENÃO Chave; imprimir."
        ],
        "cases": [
          {
            "input": "0 2",
            "expected": "CURA 2"
          },
          {
            "input": "1 1",
            "expected": "CHAVE 1"
          },
          {
            "input": "0 0",
            "expected": "CURA 0"
          }
        ],
        "explanation": "Um tipo explícito substitui números mágicos dentro da regra.",
        "id": "6.5.transfer"
      }
    ]
  },
  "7.1": {
    "why": "Uma função de cura pode devolver um novo valor ou alterar o personagem existente. Referências tornam essa segunda intenção explícita sem copiar o objeto.",
    "visual": [
      "Identificar objeto original",
      "Vincular parâmetro por referência",
      "Modificar o mesmo objeto",
      "Observar estado no chamador"
    ],
    "syntax": "int& alias = vida; cria outro nome para o mesmo int, deve ser inicializada e não pode ser religada. void Curar(int& vida) recebe referência; void Curar(int vida) recebe cópia. A chamada é igual, mas a assinatura indica a diferença.",
    "prediction": {
      "question": "Se chamar Referencia duas vezes a partir de 4, qual valor final?",
      "answer": "8."
    },
    "debug": {
      "question": "void Curar(int v) { v += 2; } é chamado sem usar retorno. Vida não muda. Como corrigir?",
      "answer": "Se a intenção é modificar o original, use int& v e passe uma variável válida. Outra alternativa é retornar o novo valor e atribuir no chamador."
    },
    "recall": {
      "question": "O que int& representa em um parâmetro?",
      "answer": "Uma referência a um int existente."
    },
    "tasks": [
      {
        "title": "Cura por referência",
        "prompt": "Leia vida 0 a 10 e cura 0 a 10. Implemente void Curar(int& vida,int cura) que soma cura e limita a 10. Imprima a variável original após chamar.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nvoid Curar(int& vida,int cura) { vida+=cura; if (vida>10) vida=10; }\n\nint main() {\n    int vida{}, cura{};\n    if (!(std::cin >> vida >> cura) || vida<0 || vida>10 || cura<0 || cura>10) return 1;\n    Curar(vida,cura);\n    std::cout << vida;\n    return 0;\n}\n",
        "hints": [
          "A função precisa alterar o original.",
          "Use int& para vida.",
          "Limite o valor dentro da função.",
          "VIDA += cura; se maior que 10, VIDA=10."
        ],
        "cases": [
          {
            "input": "3 2",
            "expected": "5"
          },
          {
            "input": "9 9",
            "expected": "10"
          },
          {
            "input": "0 0",
            "expected": "0"
          }
        ],
        "explanation": "A alteração é observável após a chamada.",
        "id": "7.1.core"
      },
      {
        "title": "Transferência de munição",
        "prompt": "Leia reserva e carregador de 0 a 6. Use void Transferir(int& reserva,int& carregador) para mover uma unidade se reserva>0 e carregador<6. Imprima reserva e carregador.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nvoid Transferir(int& reserva,int& carregador) {\n    if (reserva>0 && carregador<6) { --reserva; ++carregador; }\n}\n\nint main() {\n    int reserva{}, carregador{};\n    if (!(std::cin >> reserva >> carregador) || reserva<0 || reserva>6 || carregador<0 || carregador>6) return 1;\n    Transferir(reserva,carregador);\n    std::cout << reserva << \" \" << carregador;\n    return 0;\n}\n",
        "hints": [
          "Dois estados mudam juntos.",
          "Use duas referências mutáveis.",
          "Valide antes de alterar qualquer uma.",
          "SE reserva>0 E carregador<6, decrementar e incrementar."
        ],
        "cases": [
          {
            "input": "5 2",
            "expected": "4 3"
          },
          {
            "input": "0 0",
            "expected": "0 0"
          },
          {
            "input": "3 6",
            "expected": "3 6"
          }
        ],
        "explanation": "A operação conserva o total de munição.",
        "id": "7.1.transfer"
      }
    ]
  },
  "7.2": {
    "why": "Um jogador pode não ter alvo selecionado. Diferentemente de uma referência, um ponteiro pode representar ausência e ser redirecionado. Ele não é proprietário por padrão.",
    "visual": [
      "Criar objeto válido",
      "Escolher endereço ou nullptr",
      "Verificar ausência e tempo de vida",
      "Acessar objeto somente se válido"
    ],
    "syntax": "int* p = &vida; guarda endereço; &vida obtém endereço; *p acessa o objeto apontado quando válido. nullptr representa ausência. p != nullptr é necessário, mas não prova que um objeto ainda existe. Para membro de struct, p->vida equivale a (*p).vida.",
    "prediction": {
      "question": "Se não executar alvo=&vida, podemos usar *alvo?",
      "answer": "Não. Dereferenciar nullptr é comportamento indefinido."
    },
    "debug": {
      "question": "int* p=nullptr; std::cout << *p; Qual erro?",
      "answer": "Acesso por ponteiro nulo. Verifique ausência e garanta que o objeto apontado ainda está vivo."
    },
    "recall": {
      "question": "Qual operador obtém o endereço de uma variável?",
      "answer": "&."
    },
    "tasks": [
      {
        "title": "Alvo selecionado",
        "prompt": "Leia seleção 0 (nenhum), 1 (A), 2 (B). A tem vida 8, B tem 10. Use int* alvo para causar 3 de dano ao selecionado, se existir. Imprima vidas A e B.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint main() {\n    int selecao{};\n    if (!(std::cin >> selecao) || selecao<0 || selecao>2) return 1;\n    int a=8,b=10;\n    int* alvo=nullptr;\n    if (selecao==1) alvo=&a;\n    else if (selecao==2) alvo=&b;\n    if (alvo!=nullptr) *alvo-=3;\n    std::cout << a << \" \" << b;\n    return 0;\n}\n",
        "hints": [
          "A ausência é uma opção.",
          "Use ponteiro inicializado com nullptr.",
          "Selecione endereço e verifique.",
          "SE alvo válido, alterar *alvo."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "8 10"
          },
          {
            "input": "1",
            "expected": "5 10"
          },
          {
            "input": "2",
            "expected": "8 7"
          }
        ],
        "explanation": "Só o objeto selecionado é modificado.",
        "id": "7.2.core"
      },
      {
        "title": "Interação com personagem",
        "prompt": "Leia 0 (sem aliado) ou 1 (aliado). Crie struct Personagem com vida 5 e ponteiro para aliado ou nullptr. Se houver aliado, some 2 usando -> e imprima vida; caso contrário, SEM ALIADO.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nstruct Personagem { int vida; };\n\nint main() {\n    int selecao{};\n    if (!(std::cin >> selecao) || selecao<0 || selecao>1) return 1;\n    Personagem aliado{5};\n    Personagem* alvo=selecao==1 ? &aliado : nullptr;\n    if (alvo) { alvo->vida+=2; std::cout << alvo->vida; }\n    else std::cout << \"SEM ALIADO\";\n    return 0;\n}\n",
        "hints": [
          "Um ponteiro pode apontar para struct.",
          "Use Personagem* e nullptr.",
          "Verifique antes de ->.",
          "SE alvo existe, acessar vida; SENÃO informar ausência."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "SEM ALIADO"
          },
          {
            "input": "1",
            "expected": "7"
          }
        ],
        "explanation": "O operador -> acessa o membro do objeto apontado.",
        "id": "7.2.transfer"
      }
    ]
  },
  "7.3": {
    "why": "Consultar nome ou atributos de um personagem não exige copiar ou modificar a estrutura inteira. const& permite leitura por referência e evita alterações por aquele acesso.",
    "visual": [
      "Identificar objeto vivo",
      "Passar por const referência",
      "Ler sem modificar",
      "Retornar valor independente"
    ],
    "syntax": "const Personagem& p vincula a um objeto e impede alteração de membros comuns através de p. Não garante que outros acessos não alterem o objeto. Uma referência ou ponteiro só deve ser usado enquanto o objeto referenciado estiver vivo; retornar referência a variável local é inválido.",
    "prediction": {
      "question": "É permitido p.vida=0 dentro de Vida(const Personagem& p)?",
      "answer": "Não, p é uma referência const e vida é um membro comum."
    },
    "debug": {
      "question": "const int& F() { int x=3; return x; } é seguro?",
      "answer": "Não. x é destruído ao sair da função, a referência fica pendente. Retorne int por valor."
    },
    "recall": {
      "question": "Qual assinatura lê uma struct sem copiar e sem modificar por esse acesso?",
      "answer": "Uma função que recebe const Personagem&."
    },
    "tasks": [
      {
        "title": "Inspeção de personagem",
        "prompt": "Leia nome sem espaços e vida 0 a 10. Use struct Personagem e bool Vivo(const Personagem& p). Imprima nome e VIVO ou DERROTA.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <string>\n\nstruct Personagem { std::string nome; int vida; };\nbool Vivo(const Personagem& p) { return p.vida>0; }\n\nint main() {\n    Personagem p{};\n    if (!(std::cin >> p.nome >> p.vida) || p.vida<0 || p.vida>10) return 1;\n    std::cout << p.nome << \" \" << (Vivo(p) ? \"VIVO\" : \"DERROTA\");\n    return 0;\n}\n",
        "hints": [
          "Consultar não deve alterar.",
          "Use const Personagem&.",
          "Retorne bool baseado em vida.",
          "VIVO retorna p.vida > 0."
        ],
        "cases": [
          {
            "input": "Ada 1",
            "expected": "Ada VIVO"
          },
          {
            "input": "Ada 0",
            "expected": "Ada DERROTA"
          },
          {
            "input": "Nell 10",
            "expected": "Nell VIVO"
          }
        ],
        "explanation": "A função expressa intenção de leitura.",
        "id": "7.3.core"
      },
      {
        "title": "Valor que sobrevive",
        "prompt": "Leia base 0 a 20. Crie int Recompensa(int base) com variável local total=base+3, retornando total por valor. Imprima resultado no main.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint Recompensa(int base) { int total=base+3; return total; }\n\nint main() {\n    int base{};\n    if (!(std::cin >> base) || base<0 || base>20) return 1;\n    int premio=Recompensa(base);\n    std::cout << premio;\n    return 0;\n}\n",
        "hints": [
          "O resultado precisa sobreviver à função.",
          "Retorne int por valor.",
          "Não retorne endereço nem referência local.",
          "TOTAL=base+3; retornar cópia do valor."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "3"
          },
          {
            "input": "5",
            "expected": "8"
          },
          {
            "input": "20",
            "expected": "23"
          }
        ],
        "explanation": "O valor retornado não depende de uma variável local destruída.",
        "id": "7.3.transfer"
      }
    ]
  },
  "7.4": {
    "why": "Recursos de um jogo precisam ser liberados quando deixam de ser úteis. RAII liga o tempo de vida do recurso ao de um objeto responsável, como vector ou unique_ptr.",
    "visual": [
      "Criar objeto responsável",
      "Usar recurso enquanto vivo",
      "Sair do escopo",
      "Destruir objeto e liberar recurso"
    ],
    "syntax": "Objetos locais comuns têm duração automática (frequentemente na stack). Alocação dinâmica é frequentemente na heap; são modelos de implementação, não garantias universais. RAII adquire recursos na inicialização e libera na destruição. vector gerencia sua memória; prefira objetos locais e containers a new/delete manuais.",
    "prediction": {
      "question": "É possível acessar sala após as chaves?",
      "answer": "Não, seu nome saiu do escopo e o objeto foi destruído."
    },
    "debug": {
      "question": "Alocar com new e perder o único ponteiro sem delete causa o quê?",
      "answer": "Vazamento de memória. Prefira RAII, por exemplo vector ou std::unique_ptr, em vez de gerenciar propriedade manualmente."
    },
    "recall": {
      "question": "Qual é a ideia central de RAII?",
      "answer": "Vincular a propriedade de um recurso ao tempo de vida de um objeto."
    },
    "tasks": [
      {
        "title": "Recursos de uma sala",
        "prompt": "Leia n de 0 a 5. Dentro de um bloco local, crie vector com n itens de valor 2, some e imprima soma. Após o bloco imprima LIBERADO em outra linha. Não use new/delete.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <vector>\n\nint main() {\n    int n{};\n    if (!(std::cin >> n) || n<0 || n>5) return 1;\n    {\n        std::vector<int> itens(n,2);\n        int soma=0;\n        for (int v:itens) soma+=v;\n        std::cout << soma << \"\\n\";\n    }\n    std::cout << \"LIBERADO\";\n    return 0;\n}\n",
        "hints": [
          "A coleção tem dono local.",
          "Use vector dentro de chaves.",
          "Imprima soma enquanto vector existe.",
          "CRIAR, somar, sair do bloco, imprimir LIBERADO."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "0\nLIBERADO"
          },
          {
            "input": "3",
            "expected": "6\nLIBERADO"
          },
          {
            "input": "5",
            "expected": "10\nLIBERADO"
          }
        ],
        "explanation": "O texto LIBERADO marca a saída do escopo; o vector é responsável pela memória.",
        "id": "7.4.core"
      },
      {
        "title": "Carga temporária",
        "prompt": "Leia n de 0 a 5. Use função int Carregar(int n) que cria um vector local com n valores 3, calcula soma e retorna por valor. Imprima soma fora da função. Não use new/delete.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <vector>\n\nint Carregar(int n) {\n    std::vector<int> itens(n,3);\n    int soma=0;\n    for (int v:itens) soma+=v;\n    return soma;\n}\n\nint main() {\n    int n{};\n    if (!(std::cin >> n) || n<0 || n>5) return 1;\n    std::cout << Carregar(n);\n    return 0;\n}\n",
        "hints": [
          "O recurso é temporário.",
          "Use vector dentro da função.",
          "Retorne soma, não ponteiro para vector.",
          "CRIAR vector, somar, retornar int."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "0"
          },
          {
            "input": "2",
            "expected": "6"
          },
          {
            "input": "5",
            "expected": "15"
          }
        ],
        "explanation": "A destruição do vector não invalida o valor int retornado.",
        "id": "7.4.transfer"
      }
    ]
  },
  "7.5": {
    "why": "Um item temporário pode ter um proprietário único e deixar de existir ao ser descartado. Um ponteiro simples não expressa propriedade; unique_ptr expressa. shared_ptr só é adequado quando a propriedade realmente é compartilhada.",
    "visual": [
      "Criar dono exclusivo",
      "Usar objeto enquanto dono existe",
      "Transferir ou descartar",
      "Verificar ausência antes de acessar"
    ],
    "syntax": "std::make_unique<T>(...) cria objeto com unique_ptr. Não é copiável; std::move transfere propriedade. reset() libera o objeto e deixa o ponteiro vazio. shared_ptr mantém propriedade compartilhada por contagem; weak_ptr observa sem manter propriedade e evita ciclos quando adequado. Para UObject da Unreal, use mecanismos próprios de GC, não unique_ptr/shared_ptr padrão como donos.",
    "prediction": {
      "question": "Depois de novo.reset(), pode usar *novo?",
      "answer": "Não. novo está vazio."
    },
    "debug": {
      "question": "auto b=a; onde a é unique_ptr, compila?",
      "answer": "Não. unique_ptr não pode ser copiado. Use std::move se desejar transferir a propriedade, ou passe referência se só precisar observar."
    },
    "recall": {
      "question": "Qual smart pointer representa propriedade exclusiva?",
      "answer": "std::unique_ptr."
    },
    "tasks": [
      {
        "title": "Item descartável",
        "prompt": "Leia valor 0 a 10 e descartar 0 ou 1. Crie std::unique_ptr<int> via make_unique. Se descartar=1, reset. Imprima VAZIO se não houver objeto, senão valor.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <memory>\n\nint main() {\n    int valor{}, descartar{};\n    if (!(std::cin >> valor >> descartar) || valor<0 || valor>10 || descartar<0 || descartar>1) return 1;\n    auto item=std::make_unique<int>(valor);\n    if (descartar==1) item.reset();\n    if (item) std::cout << *item;\n    else std::cout << \"VAZIO\";\n    return 0;\n}\n",
        "hints": [
          "O recurso tem um dono.",
          "Use make_unique e reset.",
          "Verifique antes de dereferenciar.",
          "SE descartar, reset; SE item existe, imprimir valor."
        ],
        "cases": [
          {
            "input": "7 0",
            "expected": "7"
          },
          {
            "input": "7 1",
            "expected": "VAZIO"
          },
          {
            "input": "0 0",
            "expected": "0"
          }
        ],
        "explanation": "Valor zero não significa ausência: o ponteiro pode ser válido.",
        "id": "7.5.core"
      },
      {
        "title": "Entregar um item",
        "prompt": "Leia valor 0 a 10. Crie unique_ptr a com o valor, transfira para b via move. Imprima VAZIO para a e o valor de b, separados por espaço.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    int valor{};\n    if (!(std::cin >> valor) || valor<0 || valor>10) return 1;\n    auto a=std::make_unique<int>(valor);\n    auto b=std::move(a);\n    std::cout << (a ? \"OCUPADO\" : \"VAZIO\") << \" \" << *b;\n    return 0;\n}\n",
        "hints": [
          "Há uma troca de proprietário.",
          "Use std::move.",
          "Não acesse *a depois.",
          "TRANSFERIR a para b; verificar a; ler b."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "VAZIO 0"
          },
          {
            "input": "4",
            "expected": "VAZIO 4"
          },
          {
            "input": "10",
            "expected": "VAZIO 10"
          }
        ],
        "explanation": "O objeto continua vivo porque b agora o possui.",
        "id": "7.5.transfer"
      }
    ]
  },
  "8.1": {
    "why": "Dois personagens podem ter a mesma regra de dano e vidas diferentes. Uma classe descreve a estrutura e o comportamento; cada objeto mantém seus próprios dados não estáticos.",
    "visual": [
      "Definir o tipo",
      "Criar duas instâncias",
      "Chamar método de uma",
      "Consultar ambos os estados"
    ],
    "syntax": "class Player { public: int vida=10; void Dano(int n) { vida-=n; } }; declara um tipo; Player a; cria uma instância. a.Dano(3) chama um método sobre a. public torna membros acessíveis. A classe termina com ponto e vírgula. Nesta aula os campos públicos facilitam a observação; na aula 8.3 vamos protegê-los.",
    "prediction": {
      "question": "Se a e b começam com vida 10 e só a recebe dano 3, o que muda?",
      "answer": "a fica 7; b fica 10."
    },
    "debug": {
      "question": "Player a; Player b; a.Dano(2); b recebe dano também?",
      "answer": "Não, o membro pertence à instância a."
    },
    "recall": {
      "question": "O que é uma instância?",
      "answer": "Um objeto criado a partir de um tipo."
    },
    "tasks": [
      {
        "title": "Dois jogadores",
        "prompt": "Leia dano de 0 a 10. Crie classe Player com vida inicial 10 e método Dano. Instancie a e b, aplique dano só em a e imprima as duas vidas separadas por espaço.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nclass Player { public: int vida=10; void Dano(int n) { vida-=n; } };\n\nint main() {\n    int n{}; if (!(std::cin>>n) || n<0 || n>10) return 1;\n    Player a, b;\n    a.Dano(n);\n    std::cout<<a.vida<<\" \"<<b.vida;\n    return 0;\n}\n",
        "hints": [
          "Cada personagem tem seus próprios dados.",
          "Declare class e public.",
          "Crie duas instâncias e chame só uma.",
          "CRIAR a,b; DANO a; MOSTRAR a,b."
        ],
        "cases": [
          {
            "input": "3",
            "expected": "7 10"
          },
          {
            "input": "0",
            "expected": "10 10"
          },
          {
            "input": "10",
            "expected": "0 10"
          }
        ],
        "explanation": "O método modifica a vida do objeto que recebeu a chamada.",
        "id": "8.1.core"
      },
      {
        "title": "Dois baús",
        "prompt": "Leia moedas de 0 a 20. Crie classe Bau com moedas inicial 0 e método Depositar. Deposite apenas no segundo baú e imprima os saldos do primeiro e segundo.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nclass Bau { public: int moedas=0; void Depositar(int n) { moedas+=n; } };\n\nint main() {\n    int n{}; if (!(std::cin>>n) || n<0 || n>20) return 1;\n    Bau a,b;\n    b.Depositar(n);\n    std::cout<<a.moedas<<\" \"<<b.moedas;\n    return 0;\n}\n",
        "hints": [
          "Identifique o estado de cada baú.",
          "Declare uma classe Bau.",
          "Chame Depositar no segundo objeto.",
          "CRIAR a,b; DEPOSITAR b; MOSTRAR ambos."
        ],
        "cases": [
          {
            "input": "5",
            "expected": "0 5"
          },
          {
            "input": "0",
            "expected": "0 0"
          },
          {
            "input": "20",
            "expected": "0 20"
          }
        ],
        "explanation": "O primeiro baú não foi alterado.",
        "id": "8.1.transfer"
      }
    ]
  },
  "8.2": {
    "why": "Armas podem nascer com capacidades diferentes. Inicializar dados no construtor evita criar um objeto sem estado definido. O destrutor executa ao fim da vida do objeto, e seus membros são destruídos automaticamente.",
    "visual": [
      "Escolher argumentos",
      "Construir e inicializar",
      "Usar o objeto",
      "Encerrar o escopo"
    ],
    "syntax": "explicit Arma(int n) : municao(n) {} é construtor com lista de inicialização. Não tem tipo de retorno. explicit impede conversão implícita de int para Arma. ~Arma() é destrutor, sem parâmetros. Objetos locais são destruídos em ordem inversa à construção. Não chame destrutor manualmente em objetos locais.",
    "prediction": {
      "question": "Arma a(4); Arma b(7); qual munição inicial de cada?",
      "answer": "4 e 7."
    },
    "debug": {
      "question": "void Arma(int n) é um construtor válido?",
      "answer": "Não. Construtores não têm tipo de retorno, nem void."
    },
    "recall": {
      "question": "Quando termina a vida de um objeto local automático?",
      "answer": "Ao sair do seu escopo."
    },
    "tasks": [
      {
        "title": "Arma inicializada",
        "prompt": "Leia duas capacidades de 0 a 20. Crie classe Arma com construtor explicit que inicializa municao e mostre as munições de dois objetos.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nclass Arma { public: int municao; explicit Arma(int n):municao(n) {} };\n\nint main() {\n    int a{},b{}; if (!(std::cin>>a>>b) || a<0 || b<0 || a>20 || b>20) return 1;\n    Arma x(a), y(b);\n    std::cout<<x.municao<<\" \"<<y.municao;\n    return 0;\n}\n",
        "hints": [
          "Cada objeto recebe um valor.",
          "Use construtor com argumento.",
          "Inicialize municao na lista.",
          "LER a,b; CONSTRUIR x(a),y(b); MOSTRAR."
        ],
        "cases": [
          {
            "input": "4 7",
            "expected": "4 7"
          },
          {
            "input": "0 0",
            "expected": "0 0"
          },
          {
            "input": "20 1",
            "expected": "20 1"
          }
        ],
        "explanation": "A lista inicializa cada membro diretamente.",
        "id": "8.2.core"
      },
      {
        "title": "Registro de escopo",
        "prompt": "Leia um ID de 1 a 9. Crie classe Sala com construtor que imprime ENTRA ID e destrutor que imprime SAI ID em linhas separadas. Crie o objeto dentro de um bloco e depois imprima FIM.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nclass Sala { int id; public: explicit Sala(int n):id(n){std::cout<<\"ENTRA \"<<id<<\"\\n\";} ~Sala(){std::cout<<\"SAI \"<<id<<\"\\n\";} };\n\nint main() {\n    int n{}; if (!(std::cin>>n) || n<1 || n>9) return 1;\n    { Sala s(n); }\n    std::cout<<\"FIM\";\n    return 0;\n}\n",
        "hints": [
          "O bloco controla a duração.",
          "Use ~Sala() para observar destruição.",
          "Crie objeto local entre chaves.",
          "CONSTRUIR; SAIR do bloco; MOSTRAR FIM."
        ],
        "cases": [
          {
            "input": "3",
            "expected": "ENTRA 3\nSAI 3\nFIM"
          },
          {
            "input": "1",
            "expected": "ENTRA 1\nSAI 1\nFIM"
          },
          {
            "input": "9",
            "expected": "ENTRA 9\nSAI 9\nFIM"
          }
        ],
        "explanation": "O destrutor é chamado automaticamente antes de FIM.",
        "id": "8.2.transfer"
      }
    ]
  },
  "8.3": {
    "why": "Se qualquer código puder escrever vida=-200, as regras se quebram. Encapsulamento concentra a validação dentro da classe, para que todos os chamadores respeitem o intervalo permitido.",
    "visual": [
      "Identificar a regra do estado",
      "Tornar o dado privado",
      "Validar no método público",
      "Consultar pela interface"
    ],
    "syntax": "private impede acesso direto fora da classe (exceto membros e amigos); public expõe a interface; protected também dá acesso a classes derivadas, mas não ao chamador comum. this é o ponteiro para o objeto atual em um método não estático; this->vida distingue o membro de um parâmetro homônimo. std::clamp(v,0,10) retorna valor limitado (C++17, <algorithm>).",
    "prediction": {
      "question": "Vida 10 sofre dano 18; se limitada a 0..10, qual resultado?",
      "answer": "0."
    },
    "debug": {
      "question": "Por que p.vida=-1 falha se vida for private?",
      "answer": "O membro não é acessível ao chamador. Use o método público que aplica a regra."
    },
    "recall": {
      "question": "Qual a finalidade de private?",
      "answer": "Restringir o acesso direto aos membros."
    },
    "tasks": [
      {
        "title": "Vida protegida",
        "prompt": "Leia dano 0 a 20. Crie Player com vida privada inicial 10, método Dano que limita vida a 0, e getter Vida() const. Imprima a vida final.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\n\nclass Player { int vida=10; public: void Dano(int n){ if(n>=0) vida=std::max(0,vida-n); } int Vida() const {return vida;} };\n\nint main() {\n    int n{}; if (!(std::cin>>n) || n<0 || n>20) return 1;\n    Player p; p.Dano(n);\n    std::cout<<p.Vida();\n    return 0;\n}\n",
        "hints": [
          "Defina o menor valor válido.",
          "Guarde vida como private.",
          "Use max ou if no método.",
          "DANO; LIMITAR a zero; CONSULTAR."
        ],
        "cases": [
          {
            "input": "18",
            "expected": "0"
          },
          {
            "input": "3",
            "expected": "7"
          },
          {
            "input": "0",
            "expected": "10"
          }
        ],
        "explanation": "A regra é aplicada dentro da classe.",
        "id": "8.3.core"
      },
      {
        "title": "Stamina protegida",
        "prompt": "Leia stamina desejada entre -20 e 30. Crie classe Energia com atributo stamina privado e método Ajustar(int stamina) que usa this->stamina e limita 0..10. Imprima por getter.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\n\nclass Energia { int stamina=0; public: void Ajustar(int stamina){this->stamina=std::clamp(stamina,0,10);} int Valor() const{return stamina;} };\n\nint main() {\n    int n{}; if (!(std::cin>>n) || n< -20 || n>30) return 1;\n    Energia e; e.Ajustar(n);\n    std::cout<<e.Valor();\n    return 0;\n}\n",
        "hints": [
          "O parâmetro e membro têm mesmo nome.",
          "Use this->stamina.",
          "Limite nos dois extremos.",
          "LER; AJUSTAR com clamp; CONSULTAR."
        ],
        "cases": [
          {
            "input": "-2",
            "expected": "0"
          },
          {
            "input": "6",
            "expected": "6"
          },
          {
            "input": "30",
            "expected": "10"
          }
        ],
        "explanation": "O método preserva 0..10 mesmo com entrada fora do intervalo.",
        "id": "8.3.transfer"
      }
    ]
  },
  "8.4": {
    "why": "Um sistema de arma precisa consultar se pode disparar sem consumir munição; a ação de disparo deve retornar sucesso ou falha. Isso evita duplicar regras em HUD e gameplay.",
    "visual": [
      "Definir dados",
      "Consultar possibilidade",
      "Executar ação se permitida",
      "Informar sucesso e estado"
    ],
    "syntax": "bool PodeUsar() const é um método de consulta que não modifica membros comuns. bool Usar() é uma ação que pode modificar o estado. O método de ação pode chamar a consulta e retornar false antes de modificar. O const após os parênteses qualifica o objeto recebido pelo método.",
    "prediction": {
      "question": "Munição 1, duas chamadas a Disparar; quantas dão certo?",
      "answer": "Uma; a segunda falha."
    },
    "debug": {
      "question": "Por que bool Disparar() const { --municao; return true; } não compila com membro comum?",
      "answer": "O método const não permite alterar municao. Retire const da ação, mantendo const na consulta."
    },
    "recall": {
      "question": "O que indica const após a assinatura de um método?",
      "answer": "Que o método não modifica membros comuns do objeto por esse acesso."
    },
    "tasks": [
      {
        "title": "Disparos limitados",
        "prompt": "Leia munição 0..10 e tentativas 0..10. Crie Arma com métodos PodeDisparar() const, Disparar() retornando bool e Municao() const. Imprima sucessos e munição restante.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nclass Arma { int municao; public: explicit Arma(int n):municao(n){} bool PodeDisparar() const{return municao>0;} bool Disparar(){if(!PodeDisparar())return false;--municao;return true;} int Municao() const{return municao;} };\n\nint main() {\n    int m{},t{}; if (!(std::cin>>m>>t) || m<0 || t<0 || m>10 || t>10) return 1;\n    Arma a(m); int sucessos=0;\n    for(int i=0;i<t;++i) if(a.Disparar()) ++sucessos;\n    std::cout<<sucessos<<\" \"<<a.Municao();\n    return 0;\n}\n",
        "hints": [
          "Separe consulta e alteração.",
          "Retorne bool.",
          "Some somente disparos bem-sucedidos.",
          "REPETIR t; SE Disparar, contar; MOSTRAR."
        ],
        "cases": [
          {
            "input": "2 3",
            "expected": "2 0"
          },
          {
            "input": "0 4",
            "expected": "0 0"
          },
          {
            "input": "10 0",
            "expected": "0 10"
          }
        ],
        "explanation": "A ação protege o estado e retorna se ocorreu.",
        "id": "8.4.core"
      },
      {
        "title": "Uso de poções",
        "prompt": "Leia quantidade de poções e tentativas, ambas 0..10. Crie Bolsa com TemPocao() const, Usar() retornando bool e Quantidade() const. Mostre usos válidos e restante.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nclass Bolsa { int qtd; public: explicit Bolsa(int n):qtd(n){} bool TemPocao()const{return qtd>0;} bool Usar(){if(!TemPocao())return false;--qtd;return true;} int Quantidade()const{return qtd;} };\n\nint main() {\n    int q{},t{}; if (!(std::cin>>q>>t) || q<0 || t<0 || q>10 || t>10) return 1;\n    Bolsa b(q); int usados=0;\n    for(int i=0;i<t;++i) if(b.Usar())++usados;\n    std::cout<<usados<<\" \"<<b.Quantidade();\n    return 0;\n}\n",
        "hints": [
          "A consulta não deve gastar itens.",
          "Use bool para reportar sucesso.",
          "Conte somente usos válidos.",
          "REPETIR; TENTAR usar; SOMAR sucesso; MOSTRAR."
        ],
        "cases": [
          {
            "input": "4 2",
            "expected": "2 2"
          },
          {
            "input": "1 10",
            "expected": "1 0"
          },
          {
            "input": "0 0",
            "expected": "0 0"
          }
        ],
        "explanation": "As tentativas além do estoque não modificam o estado.",
        "id": "8.4.transfer"
      }
    ]
  },
  "8.5": {
    "why": "À medida que o RPG cresce, vários arquivos precisam conhecer Player sem copiar sua implementação. Cabeçalhos declaram o tipo; fontes definem métodos. O linker reúne as unidades compiladas.",
    "visual": [
      "Declarar a classe",
      "Definir os métodos",
      "Incluir no arquivo principal",
      "Compilar e ligar as fontes"
    ],
    "syntax": "Player.h contém class Player e declarações. Player.cpp inclui \"Player.h\" e define int Player::Vida() const { return vida; }. :: qualifica o nome no escopo da classe. Proteja o cabeçalho com #pragma once (MSVC/GCC) ou include guards. Compile todos os .cpp necessários, não o cabeçalho isoladamente. O laboratório aceita um único .cpp; use a versão reunida para testes de saída.",
    "prediction": {
      "question": "Se main inclui Player.h mas Player.cpp não entra na compilação, o que pode ocorrer?",
      "answer": "Erro de ligação por definição ausente."
    },
    "debug": {
      "question": "int Vida() const {return vida;} fora da classe, sem Player::, está correto?",
      "answer": "Não. A definição externa de método precisa da qualificação Player:: e assinatura compatível."
    },
    "recall": {
      "question": "O que Player::Vida identifica?",
      "answer": "O método Vida no escopo de Player."
    },
    "tasks": [
      {
        "title": "Separar método de recompensa",
        "prompt": "Leia pontos de 0 a 10. Declare classe Recompensa com método Valor(int) const dentro da classe e defina fora com ::, retornando dobro. Imprima o valor. No laboratório use arquivo único.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nclass Recompensa { public: int Valor(int n) const; };\nint Recompensa::Valor(int n) const {return n*2;}\n\nint main() {\n    int n{}; if (!(std::cin>>n) || n<0 || n>10) return 1;\n    Recompensa r;\n    std::cout<<r.Valor(n);\n    return 0;\n}\n",
        "hints": [
          "Separe assinatura e corpo.",
          "Use Recompensa::Valor.",
          "Mantenha const nos dois lugares.",
          "DECLARAR; DEFINIR; CHAMAR."
        ],
        "cases": [
          {
            "input": "4",
            "expected": "8"
          },
          {
            "input": "0",
            "expected": "0"
          },
          {
            "input": "10",
            "expected": "20"
          }
        ],
        "explanation": "A definição externa corresponde à declaração.",
        "id": "8.5.core"
      },
      {
        "title": "Método de custo",
        "prompt": "Leia nível de 1 a 10. Declare classe Loja com método Custo(int) const e defina fora usando ::; custo é nível vezes 3. Imprima custo.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nclass Loja { public: int Custo(int nivel) const; };\nint Loja::Custo(int nivel) const {return nivel*3;}\n\nint main() {\n    int n{}; if (!(std::cin>>n) || n<1 || n>10) return 1;\n    Loja l; std::cout<<l.Custo(n);\n    return 0;\n}\n",
        "hints": [
          "A assinatura informa o contrato.",
          "Defina Loja::Custo fora.",
          "O cálculo multiplica por três.",
          "DECLARAR; DEFINIR; INSTANCIAR; CONSULTAR."
        ],
        "cases": [
          {
            "input": "5",
            "expected": "15"
          },
          {
            "input": "1",
            "expected": "3"
          },
          {
            "input": "10",
            "expected": "30"
          }
        ],
        "explanation": "A classe define a interface; o corpo pode morar em .cpp.",
        "id": "8.5.transfer"
      }
    ]
  },
  "9.1": {
    "why": "Um chefe é um tipo de inimigo; um inimigo tem vida. Não faz sentido herdar de Vida apenas para reutilizar código. Composição permite trocar partes com menos acoplamento.",
    "visual": [
      "Identificar relação é-um/tem-um",
      "Escolher estrutura",
      "Delegar comportamento",
      "Testar substituição ou parte"
    ],
    "syntax": "class Chefe : public Inimigo declara herança pública. A classe derivada pode usar a interface pública e membros protected da base, mas não private diretamente. class Inimigo { Vida vida; }; declara composição: o membro é parte do objeto e dura enquanto ele dura. Prefira composição quando não há relação de substituição.",
    "prediction": {
      "question": "Um jogador tem uma arma. Composição ou herança?",
      "answer": "Composição."
    },
    "debug": {
      "question": "class Player : public Arma faz sentido só para reaproveitar munição?",
      "answer": "Não: Player não é uma Arma. Use um membro Arma."
    },
    "recall": {
      "question": "O que composição representa?",
      "answer": "Um objeto contém ou usa outro como parte."
    },
    "tasks": [
      {
        "title": "Vida como componente",
        "prompt": "Leia dano 0..20. Crie classe Vida com valor inicial 10 e método Dano limitado a zero; classe Inimigo contém Vida e delega o ataque. Imprima vida final.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\n\nclass Vida {int v=10; public: void Dano(int n){v=std::max(0,v-n);} int Valor()const{return v;} };\nclass Inimigo {Vida vida; public: void Receber(int n){vida.Dano(n);} int HP()const{return vida.Valor();} };\n\nint main() {\n    int n{}; if(!(std::cin>>n)||n<0||n>20)return 1;\n    Inimigo e; e.Receber(n); std::cout<<e.HP();\n    return 0;\n}\n",
        "hints": [
          "Vida é uma parte.",
          "Declare Vida como membro.",
          "Delegue Receber ao membro.",
          "CRIAR inimigo; DELEGAR dano; CONSULTAR."
        ],
        "cases": [
          {
            "input": "3",
            "expected": "7"
          },
          {
            "input": "20",
            "expected": "0"
          },
          {
            "input": "0",
            "expected": "10"
          }
        ],
        "explanation": "A regra de vida pertence ao componente.",
        "id": "9.1.core"
      },
      {
        "title": "Chefe especializado",
        "prompt": "Leia força bônus 0..10. Crie Inimigo com método Base() const retornando 5. Chefe herda public Inimigo e usa Base() em Total(int bonus) const. Imprima total.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nclass Inimigo {public: int Base()const{return 5;} };\nclass Chefe: public Inimigo {public: int Total(int b)const{return Base()+b;} };\n\nint main() {\n    int n{}; if(!(std::cin>>n)||n<0||n>10)return 1;\n    Chefe c; std::cout<<c.Total(n);\n    return 0;\n}\n",
        "hints": [
          "Chefe é um tipo de inimigo.",
          "Use herança pública.",
          "Reutilize Base no método Total.",
          "CRIAR chefe; SOMAR base e bônus."
        ],
        "cases": [
          {
            "input": "4",
            "expected": "9"
          },
          {
            "input": "0",
            "expected": "5"
          },
          {
            "input": "10",
            "expected": "15"
          }
        ],
        "explanation": "A interface da classe base é reutilizada pela derivada.",
        "id": "9.1.transfer"
      }
    ]
  },
  "9.2": {
    "why": "A mesma função de combate pode chamar ataques diferentes sem conhecer todos os tipos de inimigo. O polimorfismo escolhe a implementação do tipo real quando a chamada virtual ocorre por referência ou ponteiro base.",
    "visual": [
      "Definir contrato virtual",
      "Sobrescrever na derivada",
      "Vincular referência base",
      "Chamar implementação real"
    ],
    "syntax": "virtual int Dano() const permite despacho dinâmico; int Dano() const override na derivada exige assinatura compatível. virtual ~Inimigo() = default permite destruição segura via ponteiro base proprietário. Passar por valor como Inimigo pode fatiar o objeto e perder a parte derivada.",
    "prediction": {
      "question": "Chefe sobrescreve Dano para 20; Inimigo& ref=chefe; ref.Dano() retorna quanto?",
      "answer": "20."
    },
    "debug": {
      "question": "Dano() override sem const quando a base exige const: compila?",
      "answer": "Não, override detecta assinatura incompatível."
    },
    "recall": {
      "question": "Por que usar override?",
      "answer": "O compilador verifica se o método sobrescreve uma função virtual."
    },
    "tasks": [
      {
        "title": "Ataques virtuais",
        "prompt": "Leia tipo 0 ou 1. Crie Inimigo com Dano virtual 5 e Chefe derivado com Dano override 12. Chame Dano por const Inimigo& e imprima.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nstruct Inimigo {virtual int Dano()const{return 5;} virtual ~Inimigo()=default;};\nstruct Chefe:Inimigo {int Dano()const override{return 12;} };\nint Calcular(const Inimigo& e){return e.Dano();}\n\nint main() {\n    int n{}; if(!(std::cin>>n)||n<0||n>1)return 1;\n    Inimigo comum; Chefe chefe;\n    if(n==0)std::cout<<Calcular(comum); else std::cout<<Calcular(chefe);\n    return 0;\n}\n",
        "hints": [
          "A regra varia pelo tipo real.",
          "Use virtual e override.",
          "Receba referência base.",
          "SE tipo 0, comum; SENÃO chefe; CHAMAR."
        ],
        "cases": [
          {
            "input": "1",
            "expected": "12"
          },
          {
            "input": "0",
            "expected": "5"
          }
        ],
        "explanation": "Calcular não precisa conhecer a classe derivada.",
        "id": "9.2.core"
      },
      {
        "title": "Velocidade de inimigos",
        "prompt": "Leia tipo 0, 1 ou 2. Crie base Criatura com Velocidade virtual 2, derivadas Rapida com 6 e Lenta com 1. Use função que recebe const Criatura& para retornar velocidade.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nstruct Criatura {virtual int Velocidade()const{return 2;} virtual ~Criatura()=default;};\nstruct Rapida:Criatura {int Velocidade()const override{return 6;} };\nstruct Lenta:Criatura {int Velocidade()const override{return 1;} };\nint Medir(const Criatura& c){return c.Velocidade();}\n\nint main() {\n    int n{}; if(!(std::cin>>n)||n<0||n>2)return 1;\n    Criatura c; Rapida r; Lenta l;\n    if(n==0)std::cout<<Medir(c); else if(n==1)std::cout<<Medir(r); else std::cout<<Medir(l);\n    return 0;\n}\n",
        "hints": [
          "Há três implementações.",
          "Defina um método virtual comum.",
          "Use a mesma função Medir.",
          "SELECIONAR objeto; CHAMAR pela referência base."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "2"
          },
          {
            "input": "1",
            "expected": "6"
          },
          {
            "input": "2",
            "expected": "1"
          }
        ],
        "explanation": "A chamada usa o comportamento real.",
        "id": "9.2.transfer"
      }
    ]
  },
  "9.3": {
    "why": "Objetos interativos podem exigir uma ação comum, mas portas e baús reagem de formas distintas. Uma classe abstrata define o contrato sem exigir que todos compartilhem dados ou uma implementação padrão.",
    "visual": [
      "Definir contrato",
      "Implementar tipos concretos",
      "Receber referência da interface",
      "Executar comportamento"
    ],
    "syntax": "virtual int Usar() const = 0 declara função virtual pura; a classe é abstrata e não pode ser instanciada diretamente. Derivadas concretas implementam funções puras restantes. Use destrutor virtual na interface. Um componente de vida pode ser membro de classes concretas, independentemente de herança.",
    "prediction": {
      "question": "Interagivel possui Usar virtual puro; posso criar Interagivel x?",
      "answer": "Não, é abstrata."
    },
    "debug": {
      "question": "Porta sobrescreve Abrir, mas a interface exige Usar; Porta é concreta?",
      "answer": "Não, ainda falta implementar Usar com a assinatura exigida."
    },
    "recall": {
      "question": "O que = 0 significa em uma declaração virtual?",
      "answer": "Uma função virtual pura."
    },
    "tasks": [
      {
        "title": "Objetos interativos",
        "prompt": "Leia tipo 0 ou 1. Defina interface Interagivel com Usar virtual puro e destrutor virtual. Porta retorna 1, Bau retorna 2. Passe por referência e imprima o resultado.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nstruct Interagivel {virtual int Usar()const=0; virtual ~Interagivel()=default;};\nstruct Porta:Interagivel{int Usar()const override{return 1;}};\nstruct Bau:Interagivel{int Usar()const override{return 2;}};\nint Acionar(const Interagivel& i){return i.Usar();}\n\nint main() {\n    int n{}; if(!(std::cin>>n)||n<0||n>1)return 1;\n    Porta p; Bau b; if(n==0)std::cout<<Acionar(p);else std::cout<<Acionar(b);\n    return 0;\n}\n",
        "hints": [
          "Defina o contrato comum.",
          "Use virtual pura.",
          "Implemente cada classe e receba referência.",
          "ESCOLHER objeto; ACIONAR contrato."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "1"
          },
          {
            "input": "1",
            "expected": "2"
          }
        ],
        "explanation": "Não há instância da interface.",
        "id": "9.3.core"
      },
      {
        "title": "Habilidades diferentes",
        "prompt": "Leia tipo 0..2. Interface Habilidade tem Custo() const virtual puro. Crie Cura (3), Corrida (1), Escudo (5), e função que retorna custo pela referência base. Imprima.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nstruct Habilidade {virtual int Custo()const=0; virtual ~Habilidade()=default;};\nstruct Cura:Habilidade{int Custo()const override{return 3;}};\nstruct Corrida:Habilidade{int Custo()const override{return 1;}};\nstruct Escudo:Habilidade{int Custo()const override{return 5;}};\nint Custo(const Habilidade& h){return h.Custo();}\n\nint main() {\n    int n{}; if(!(std::cin>>n)||n<0||n>2)return 1;\n    Cura c; Corrida r; Escudo e;\n    if(n==0)std::cout<<Custo(c);else if(n==1)std::cout<<Custo(r);else std::cout<<Custo(e);\n    return 0;\n}\n",
        "hints": [
          "O contrato é custo.",
          "Use interface sem implementação obrigatória comum.",
          "Implemente os três custos.",
          "SELECIONAR habilidade; CONSULTAR custo."
        ],
        "cases": [
          {
            "input": "0",
            "expected": "3"
          },
          {
            "input": "1",
            "expected": "1"
          },
          {
            "input": "2",
            "expected": "5"
          }
        ],
        "explanation": "Novas habilidades podem ser adicionadas implementando o contrato.",
        "id": "9.3.transfer"
      }
    ]
  },
  "9.4": {
    "why": "Um programa pode compilar e ainda dar dano errado. Antes de alterar código, reproduza o erro com entrada conhecida, compare estado esperado e real e localize a primeira divergência.",
    "visual": [
      "Reproduzir com entrada fixa",
      "Pausar antes da mudança",
      "Inspecionar valores",
      "Corrigir e repetir testes"
    ],
    "syntax": "Breakpoint pausa antes da instrução indicada, quando há código executável associado. Em Visual Studio com configuração Debug: F9 alterna breakpoint, F5 inicia/continua, F10 Step Over, F11 Step Into, Shift+F11 Step Out (atalhos padrão). Locals/Autos mostram variáveis; Watch permite acompanhar expressões. Não altere valores no depurador para mascarar o bug.",
    "prediction": {
      "question": "Vida 8, dano 3; após vida += dano, qual valor observado e esperado?",
      "answer": "Observado 11; esperado 5."
    },
    "debug": {
      "question": "O programa de dano compila mas aumenta vida. É erro de compilação?",
      "answer": "Não. É erro lógico; troque a soma pela subtração e trate o limite."
    },
    "recall": {
      "question": "Qual a finalidade de um breakpoint?",
      "answer": "Pausar a execução para inspecionar o estado."
    },
    "tasks": [
      {
        "title": "Corrigir dano invertido",
        "prompt": "Bug: int Dano(int vida,int n){return vida+n;} Leia vida e dano 0..20. Corrija a função para reduzir vida sem ficar negativa. Imprima. No PC, pause na função e registre valores antes de corrigir.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\n\nint Dano(int vida,int n){return std::max(0,vida-n);}\n\nint main() {\n    int v{},n{}; if(!(std::cin>>v>>n)||v<0||n<0||v>20||n>20)return 1;\n    std::cout<<Dano(v,n);\n    return 0;\n}\n",
        "hints": [
          "Compare esperado e observado.",
          "A operação deve subtrair.",
          "Limite com max ou if.",
          "PAUSAR; INSPECIONAR; SUBTRAIR; LIMITAR."
        ],
        "cases": [
          {
            "input": "8 3",
            "expected": "5"
          },
          {
            "input": "1 10",
            "expected": "0"
          },
          {
            "input": "20 0",
            "expected": "20"
          }
        ],
        "explanation": "Um teste normal e um limite detectam o erro.",
        "id": "9.4.core"
      },
      {
        "title": "Corrigir recarga exagerada",
        "prompt": "Bug: return atual+pacote; a capacidade máxima é 10. Leia munição atual 0..10 e pacote 0..20. Corrija função Recarregar para limitar a 10. Imprima.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\n\nint Recarregar(int atual,int pacote){return std::min(10,atual+pacote);}\n\nint main() {\n    int a{},p{}; if(!(std::cin>>a>>p)||a<0||a>10||p<0||p>20)return 1;\n    std::cout<<Recarregar(a,p);\n    return 0;\n}\n",
        "hints": [
          "Reproduza o excesso.",
          "Observe o resultado da soma.",
          "Use min ou condição.",
          "SOMAR; LIMITAR; RETESTAR."
        ],
        "cases": [
          {
            "input": "8 5",
            "expected": "10"
          },
          {
            "input": "0 3",
            "expected": "3"
          },
          {
            "input": "10 0",
            "expected": "10"
          }
        ],
        "explanation": "O limite superior impede munição acima da capacidade.",
        "id": "9.4.transfer"
      }
    ]
  },
  "9.5": {
    "why": "Um dano incorreto pode nascer em uma função chamada por várias outras. A pilha de chamadas mostra o caminho até o ponto pausado; não confunda erro de compilação, lógica e execução.",
    "visual": [
      "Fixar entrada que reproduz",
      "Pausar na função final",
      "Inspecionar quadros chamadores",
      "Corrigir a causa e testar"
    ],
    "syntax": "Call Stack mostra quadros das chamadas ativas, normalmente com função atual no topo. Em Debug > Windows > Call Stack, selecione um quadro para ver seu contexto. F11 entra e Shift+F11 sai da função. Uma entrada inválida tratada não é crash; divisão inteira por zero é comportamento indefinido, não uma exceção C++ garantida.",
    "prediction": {
      "question": "main chama Atacar, que chama Calcular. Qual função aparece no topo ao pausar em Calcular?",
      "answer": "Calcular."
    },
    "debug": {
      "question": "Dividir int por zero sempre lança uma exceção C++ que catch captura?",
      "answer": "Não. É comportamento indefinido. Valide o divisor antes."
    },
    "recall": {
      "question": "O que a call stack mostra?",
      "answer": "A cadeia de chamadas atualmente ativas."
    },
    "tasks": [
      {
        "title": "Dano em cadeia",
        "prompt": "Leia base 0..10 e bônus 0..10. Bug: Calcular retorna base-bonus em vez de base+bonus. Crie Atacar chamando Calcular, corrija e imprima. Observe a pilha no PC.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint Calcular(int b,int bonus){return b+bonus;}\nint Atacar(int b,int bonus){return Calcular(b,bonus);}\n\nint main() {\n    int b{},n{}; if(!(std::cin>>b>>n)||b<0||n<0||b>10||n>10)return 1;\n    std::cout<<Atacar(b,n);\n    return 0;\n}\n",
        "hints": [
          "Encontre a primeira operação errada.",
          "Separe Atacar de Calcular.",
          "Confira argumentos na pilha.",
          "PAUSAR Calcular; VER chamador; SOMAR."
        ],
        "cases": [
          {
            "input": "5 2",
            "expected": "7"
          },
          {
            "input": "0 0",
            "expected": "0"
          },
          {
            "input": "10 10",
            "expected": "20"
          }
        ],
        "explanation": "A correção fica no cálculo, não na saída.",
        "id": "9.5.core"
      },
      {
        "title": "Divisão segura de recompensas",
        "prompt": "Leia moedas 0..20 e jogadores 0..10. Função Distribuir chama PorPessoa. Imprima SEM JOGADORES se zero, senão divisão inteira. Valide antes da divisão.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nint PorPessoa(int m,int n){return m/n;}\nvoid Distribuir(int m,int n){if(n==0){std::cout<<\"SEM JOGADORES\";return;} std::cout<<PorPessoa(m,n);}\n\nint main() {\n    int m{},n{}; if(!(std::cin>>m>>n)||m<0||m>20||n<0||n>10)return 1;\n    Distribuir(m,n);\n    return 0;\n}\n",
        "hints": [
          "O divisor pode ser zero.",
          "Cheque antes de chamar PorPessoa.",
          "Use retorno antecipado.",
          "SE zero, avisar; SENÃO dividir."
        ],
        "cases": [
          {
            "input": "9 2",
            "expected": "4"
          },
          {
            "input": "20 0",
            "expected": "SEM JOGADORES"
          },
          {
            "input": "0 1",
            "expected": "0"
          }
        ],
        "explanation": "PorPessoa só é chamada quando n é válido.",
        "id": "9.5.transfer"
      }
    ]
  },
  "10.1": {
    "why": "Inventário pode precisar de busca por ID ou ordem de apresentação. vector organiza sequência; map ordena chaves; unordered_map oferece busca por hash sem ordem garantida.",
    "visual": [
      "Escolher chave",
      "Escolher container",
      "Buscar sem inserir",
      "Tratar ausência"
    ],
    "syntax": "std::map<int,int> associa chave a quantidade e ordena por chave; std::unordered_map tem busca média constante, pior caso linear. find retorna iterador ou end(); it->second é valor associado. operator[] insere valor padrão quando a chave falta. Use find para consultar sem alterar. Na Unreal, TArray, TMap e FString são tipos próprios, não substituições sintáticas diretas de vector, map e string.",
    "prediction": {
      "question": "Consultar mapa[9] quando a chave não existe insere?",
      "answer": "Sim, cria o valor padrão para a chave."
    },
    "debug": {
      "question": "Por que iterar unordered_map para mostrar itens em ordem de ID não é confiável?",
      "answer": "A ordem não é garantida. Use map ou ordene uma sequência separada."
    },
    "recall": {
      "question": "Qual método busca chave sem inserir?",
      "answer": "find()"
    },
    "tasks": [
      {
        "title": "Busca de estoque",
        "prompt": "Leia ID 0..9. Use std::map<int,int> com itens 1→3 e 4→8. Use find; imprima quantidade ou AUSENTE.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <map>\n\n\n\nint main() {\n    int n{}; if(!(std::cin>>n)||n<0||n>9)return 1;\n    std::map<int,int> estoque{{1,3},{4,8}};\n    auto it=estoque.find(n);\n    if(it==estoque.end())std::cout<<\"AUSENTE\";else std::cout<<it->second;\n    return 0;\n}\n",
        "hints": [
          "A chave é o ID.",
          "Use map e find.",
          "Compare com end antes de ler.",
          "BUSCAR; SE ausente, avisar; SENÃO mostrar."
        ],
        "cases": [
          {
            "input": "4",
            "expected": "8"
          },
          {
            "input": "1",
            "expected": "3"
          },
          {
            "input": "9",
            "expected": "AUSENTE"
          }
        ],
        "explanation": "A consulta não cria um item novo.",
        "id": "10.1.core"
      },
      {
        "title": "Contagem de recursos",
        "prompt": "Leia três IDs de 0..9 e um ID de consulta 0..9. Use unordered_map para acumular ocorrências com ++mapa[id] e find para consultar. Imprima contagem ou 0.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <unordered_map>\n#include <initializer_list>\n\n\n\nint main() {\n    int a{},b{},c{},q{}; if(!(std::cin>>a>>b>>c>>q)||a<0||b<0||c<0||q<0||a>9||b>9||c>9||q>9)return 1;\n    std::unordered_map<int,int> contagem;\n    for(int id:{a,b,c})++contagem[id];\n    auto it=contagem.find(q);std::cout<<(it==contagem.end()?0:it->second);\n    return 0;\n}\n",
        "hints": [
          "Conte por chave.",
          "Use unordered_map e ++.",
          "Consulte com find.",
          "ACUMULAR três; BUSCAR consulta; MOSTRAR."
        ],
        "cases": [
          {
            "input": "1 1 4 1",
            "expected": "2"
          },
          {
            "input": "0 0 0 0",
            "expected": "3"
          },
          {
            "input": "1 2 3 9",
            "expected": "0"
          }
        ],
        "explanation": "A inserção via [] é intencional na contagem.",
        "id": "10.1.transfer"
      }
    ]
  },
  "10.2": {
    "why": "Selecionar inimigos vivos ou ordenar pontuações são tarefas recorrentes. Algoritmos já implementados expressam a intenção e reduzem a duplicação de loops.",
    "visual": [
      "Definir critério",
      "Preparar intervalo",
      "Aplicar algoritmo",
      "Interpretar retorno"
    ],
    "syntax": "std::count_if(inicio,fim,predicado) conta elementos aprovados; std::sort ordena intervalo mutável. [](int v){return v>0;} é uma lambda sem captura. [limite] copia a variável externa para a função; [&limite] referencia, exigindo vida válida. O comparador de sort deve definir ordenação estrita; use > para decrescente, nunca >=.",
    "prediction": {
      "question": "count_if sobre [0,5,2] com v>0 retorna quanto?",
      "answer": "2."
    },
    "debug": {
      "question": "sort com comparador a>=b é válido?",
      "answer": "Não. Para elementos iguais retornaria true; use a>b para ordenação decrescente."
    },
    "recall": {
      "question": "O que [limite] faz em uma lambda?",
      "answer": "Captura limite por valor."
    },
    "tasks": [
      {
        "title": "Contar inimigos vivos",
        "prompt": "Leia três vidas de 0..10. Use vector e std::count_if com lambda que retorna v>0. Imprima contagem.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <vector>\n#include <algorithm>\n\n\n\nint main() {\n    int a{},b{},c{}; if(!(std::cin>>a>>b>>c)||a<0||b<0||c<0||a>10||b>10||c>10)return 1;\n    std::vector<int> vidas{a,b,c};\n    std::cout<<std::count_if(vidas.begin(),vidas.end(),[](int v){return v>0;});\n    return 0;\n}\n",
        "hints": [
          "Defina vivo.",
          "Use count_if.",
          "Lambda recebe um valor.",
          "CONTAR valores >0; MOSTRAR."
        ],
        "cases": [
          {
            "input": "0 5 2",
            "expected": "2"
          },
          {
            "input": "0 0 0",
            "expected": "0"
          },
          {
            "input": "1 1 1",
            "expected": "3"
          }
        ],
        "explanation": "A condição vale para cada elemento.",
        "id": "10.2.core"
      },
      {
        "title": "Ranking decrescente",
        "prompt": "Leia três pontuações de 0..20. Use vector e sort com lambda decrescente. Imprima três valores separados por espaços.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <vector>\n#include <algorithm>\n\n\n\nint main() {\n    int a{},b{},c{}; if(!(std::cin>>a>>b>>c)||a<0||b<0||c<0||a>20||b>20||c>20)return 1;\n    std::vector<int> pontos{a,b,c};\n    std::sort(pontos.begin(),pontos.end(),[](int x,int y){return x>y;});\n    std::cout<<pontos[0]<<\" \"<<pontos[1]<<\" \"<<pontos[2];\n    return 0;\n}\n",
        "hints": [
          "Ordene do maior ao menor.",
          "Use sort.",
          "Compare com >, não >=.",
          "ORDENAR sequência; MOSTRAR."
        ],
        "cases": [
          {
            "input": "4 9 2",
            "expected": "9 4 2"
          },
          {
            "input": "0 0 0",
            "expected": "0 0 0"
          },
          {
            "input": "20 1 20",
            "expected": "20 20 1"
          }
        ],
        "explanation": "O comparador permite tratar valores iguais corretamente.",
        "id": "10.2.transfer"
      }
    ]
  },
  "10.3": {
    "why": "A mesma regra de escolher maior valor funciona para pontos inteiros e velocidades decimais. Templates expressam essa regra sem copiar o corpo da função.",
    "visual": [
      "Identificar operação comum",
      "Declarar parâmetro de tipo",
      "Instanciar com tipos concretos",
      "Verificar dedução e resultado"
    ],
    "syntax": "template<typename T> T Maior(T a,T b) {return a>b?a:b;} permite deduzir T de argumentos compatíveis. auto deduz tipo na inicialização; auto x=valor copia, auto& x=valor referencia, const auto& lê sem copiar. Tipos distintos podem impedir dedução; templates normalmente ficam definidos em cabeçalhos. C++20 acrescenta concepts e ranges; aqui usamos C++17 compatível com o laboratório.",
    "prediction": {
      "question": "int v=4; auto x=v; x=9; quanto vale v?",
      "answer": "4."
    },
    "debug": {
      "question": "Maior(2,3.5) com template de um único T deduz tipo sozinho?",
      "answer": "Não, os argumentos deduzem T diferentes. Use tipos iguais ou Maior<double>(2,3.5)."
    },
    "recall": {
      "question": "Qual declaração permite modificar o original sem cópia?",
      "answer": "auto& x = valor;"
    },
    "tasks": [
      {
        "title": "Maior pontuação",
        "prompt": "Leia dois inteiros 0..20. Implemente template<typename T> T Maior(T a,T b). Chame com os inteiros e imprima maior.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\n\n\ntemplate<typename T> T Maior(T a,T b){return a>b?a:b;}\n\nint main() {\n    int a{},b{}; if(!(std::cin>>a>>b)||a<0||b<0||a>20||b>20)return 1;\n    std::cout<<Maior(a,b);\n    return 0;\n}\n",
        "hints": [
          "A comparação independe do tipo.",
          "Declare template<typename T>.",
          "Retorne um dos argumentos.",
          "COMPARAR a,b; RETORNAR maior."
        ],
        "cases": [
          {
            "input": "2 8",
            "expected": "8"
          },
          {
            "input": "0 0",
            "expected": "0"
          },
          {
            "input": "20 1",
            "expected": "20"
          }
        ],
        "explanation": "O compilador deduz T=int.",
        "id": "10.3.core"
      },
      {
        "title": "Velocidade genérica",
        "prompt": "Leia dois valores inteiros 0..20 representando décimos de velocidade. Converta para double dividindo por 10.0. Implemente template Menor e imprima a menor velocidade em décimos (multiplique por 10 e arredonde).",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <cmath>\n\ntemplate<typename T> T Menor(T a,T b){return a<b?a:b;}\n\nint main() {\n    int a{},b{}; if(!(std::cin>>a>>b)||a<0||b<0||a>20||b>20)return 1;\n    const auto x=a/10.0, y=b/10.0;\n    std::cout<<std::lround(Menor(x,y)*10);\n    return 0;\n}\n",
        "hints": [
          "Trabalhe com dois doubles.",
          "Defina template Menor.",
          "Arredonde a conversão final com lround.",
          "CONVERTER; COMPARAR; RETORNAR em décimos."
        ],
        "cases": [
          {
            "input": "12 5",
            "expected": "5"
          },
          {
            "input": "20 20",
            "expected": "20"
          },
          {
            "input": "0 19",
            "expected": "0"
          }
        ],
        "explanation": "T é deduzido como double; a saída em décimos evita ambiguidades de formatação.",
        "id": "10.3.transfer"
      }
    ]
  },
  "10.4": {
    "why": "Um inventário de objetos polimórficos pode possuir itens exclusivos. Quando várias partes realmente possuem um recurso, shared_ptr administra a duração; observadores não devem prolongá-la sem necessidade.",
    "visual": [
      "Identificar proprietário",
      "Escolher ponteiro apropriado",
      "Transferir ou observar",
      "Verificar duração e descarte"
    ],
    "syntax": "vector<unique_ptr<Item>> mantém propriedade exclusiva de vários objetos. make_unique cria; move transfere. shared_ptr compartilha propriedade; weak_ptr observa, lock() devolve shared_ptr válido ou vazio. Evite ciclos de shared_ptr usando weak_ptr onde a relação não é de propriedade. Na Unreal, TUniquePtr/TSharedPtr são para objetos C++ adequados, não para possuir UObject; TObjectPtr/UPROPERTY e TWeakObjectPtr participam de regras próprias do motor.",
    "prediction": {
      "question": "weak_ptr mantém objeto vivo quando o último shared_ptr é destruído?",
      "answer": "Não."
    },
    "debug": {
      "question": "Por que guardar unique_ptr com push_back(p) falha para p existente?",
      "answer": "unique_ptr não é copiável. Transfira com std::move(p) ou construa diretamente no container."
    },
    "recall": {
      "question": "O que weak_ptr::lock() retorna após o objeto expirar?",
      "answer": "Um shared_ptr vazio."
    },
    "tasks": [
      {
        "title": "Inventário proprietário",
        "prompt": "Leia dois valores 0..20. Crie struct Item com valor e construtor. Armazene dois unique_ptr<Item> em vector usando make_unique. Remova o primeiro e imprima valor do restante.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <memory>\n#include <vector>\n\nstruct Item {int valor; explicit Item(int v):valor(v){} };\n\nint main() {\n    int a{},b{}; if(!(std::cin>>a>>b)||a<0||b<0||a>20||b>20)return 1;\n    std::vector<std::unique_ptr<Item>> itens;\n    itens.push_back(std::make_unique<Item>(a));\n    itens.push_back(std::make_unique<Item>(b));\n    itens.erase(itens.begin());\n    std::cout<<itens.front()->valor;\n    return 0;\n}\n",
        "hints": [
          "Cada item tem um dono.",
          "Use vector de unique_ptr.",
          "erase destrói o removido.",
          "CRIAR dois; REMOVER primeiro; CONSULTAR restante."
        ],
        "cases": [
          {
            "input": "3 7",
            "expected": "7"
          },
          {
            "input": "0 0",
            "expected": "0"
          },
          {
            "input": "20 1",
            "expected": "1"
          }
        ],
        "explanation": "A remoção destrói o recurso possuído.",
        "id": "10.4.core"
      },
      {
        "title": "Observador de objetivo",
        "prompt": "Leia valor 0..10 e remover 0 ou 1. Crie shared_ptr<int> e weak_ptr observador. Se remover=1, reset no dono. Use lock; imprima valor ou EXPIRADO.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <memory>\n\n\n\nint main() {\n    int v{},r{}; if(!(std::cin>>v>>r)||v<0||v>10||r<0||r>1)return 1;\n    auto dono=std::make_shared<int>(v);\n    std::weak_ptr<int> obs=dono;\n    if(r==1)dono.reset();\n    if(auto acesso=obs.lock())std::cout<<*acesso;else std::cout<<\"EXPIRADO\";\n    return 0;\n}\n",
        "hints": [
          "Observador não é proprietário.",
          "Use weak_ptr e lock.",
          "Teste o resultado de lock antes de acessar.",
          "CRIAR; OBSERVAR; REMOVER se pedido; TENTAR acesso."
        ],
        "cases": [
          {
            "input": "5 0",
            "expected": "5"
          },
          {
            "input": "5 1",
            "expected": "EXPIRADO"
          },
          {
            "input": "0 0",
            "expected": "0"
          }
        ],
        "explanation": "O acesso temporário mantém o objeto vivo somente quando lock funciona.",
        "id": "10.4.transfer"
      }
    ]
  },
  "10.5": {
    "why": "Um inimigo não deveria estar perseguindo e morto simultaneamente. Estados explícitos e eventos permitem decidir transições válidas. Testes independentes verificam regras sem renderização.",
    "visual": [
      "Definir estados e eventos",
      "Criar tabela de transições",
      "Implementar função pura",
      "Testar transições e casos proibidos"
    ],
    "syntax": "enum class Estado { Calmo, Alerta, Derrotado }; delimita os estados. Uma função Estado Atualizar(Estado atual,int evento) retorna estado novo, sem entrada/saída; isso facilita testar. switch trata cada estado. Defina estado inicial, eventos, transições proibidas e estado terminal. assert verifica condições em builds sem NDEBUG; em Release pode ser removido. Testes externos continuam necessários.",
    "prediction": {
      "question": "Derrotado é terminal; ouvir ruído deve mudar para Alerta?",
      "answer": "Não. Deve permanecer Derrotado."
    },
    "debug": {
      "question": "Dois bools perseguindo=true e derrotado=true violam regra. Como representar?",
      "answer": "Use enum class com estados mutuamente exclusivos e controle transições."
    },
    "recall": {
      "question": "Por que separar Atualizar de cout e cin?",
      "answer": "Para testar a lógica com entradas e retornos previsíveis."
    },
    "tasks": [
      {
        "title": "IA de alerta",
        "prompt": "Leia estado 0=Calmo,1=Alerta,2=Derrotado e evento 0=ruído,1=acalmou,2=derrota. Derrotado é terminal; derrota leva a Derrotado; ruído leva a Alerta; acalmou leva a Calmo. Crie enum class e função Atualizar; imprima ID do estado final.",
        "kind": "cpp",
        "solution": "#include <iostream>\n\nenum class Estado{Calmo,Alerta,Derrotado};\nEstado Atualizar(Estado e,int evento){if(e==Estado::Derrotado||evento==2)return Estado::Derrotado;return evento==0?Estado::Alerta:Estado::Calmo;}\n\nint main() {\n    int e{},n{}; if(!(std::cin>>e>>n)||e<0||e>2||n<0||n>2)return 1;\n    std::cout<<static_cast<int>(Atualizar(static_cast<Estado>(e),n));\n    return 0;\n}\n",
        "hints": [
          "Liste transições antes do código.",
          "Use enum class.",
          "Estado terminal tem prioridade.",
          "SE derrotado ou derrota, terminal; SENÃO decidir evento."
        ],
        "cases": [
          {
            "input": "0 0",
            "expected": "1"
          },
          {
            "input": "1 1",
            "expected": "0"
          },
          {
            "input": "2 0",
            "expected": "2"
          },
          {
            "input": "0 2",
            "expected": "2"
          }
        ],
        "explanation": "A validação antecede conversão e a função não depende do console.",
        "id": "10.5.core"
      },
      {
        "title": "Sobrevivência e testes",
        "prompt": "Leia estado 0=Explorando,1=Ferido,2=Derrotado e evento 0=dano,1=cura. Dano passa 0→1→2; cura passa 1→0, não revive 2. Crie enum class e função pura Transicao. Inclua assert para dano em Ferido e cura em Derrotado. Imprima ID final.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <cassert>\n\nenum class Estado{Explorando,Ferido,Derrotado};\nEstado Transicao(Estado e,int evento){if(e==Estado::Derrotado)return e;if(evento==1)return Estado::Explorando;return e==Estado::Explorando?Estado::Ferido:Estado::Derrotado;}\n\nint main() {\n    int e{},n{}; if(!(std::cin>>e>>n)||e<0||e>2||n<0||n>1)return 1;\n    assert(Transicao(Estado::Ferido,0)==Estado::Derrotado);\n    assert(Transicao(Estado::Derrotado,1)==Estado::Derrotado);\n    std::cout<<static_cast<int>(Transicao(static_cast<Estado>(e),n));\n    return 0;\n}\n",
        "hints": [
          "Escreva a tabela de estados.",
          "Crie função pura.",
          "Teste estado terminal e dano consecutivo.",
          "VALIDAR; TESTAR função; CALCULAR; MOSTRAR."
        ],
        "cases": [
          {
            "input": "0 0",
            "expected": "1"
          },
          {
            "input": "1 0",
            "expected": "2"
          },
          {
            "input": "1 1",
            "expected": "0"
          },
          {
            "input": "2 1",
            "expected": "2"
          },
          {
            "input": "0 1",
            "expected": "0"
          }
        ],
        "explanation": "Os asserts são verificações de desenvolvimento; os casos externos testam saídas.",
        "id": "10.5.transfer"
      }
    ]
  },
  "11.1": {
    "why": "A engine oferece um mundo, entrada, física e renderização; você programa regras, não recria o motor.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "Um projeto .uproject descreve módulos e plugins. Source contém .h, .cpp e .Build.cs. UBT resolve módulos e invoca o compilador; UHT gera metadados para classes refletidas. Development Editor / Win64 compila o alvo do editor; Play in Editor (PIE) inicia uma sessão de jogo, não um executável distribuível.",
    "prediction": {
      "question": "Se StudyProbe não estiver no mapa, o log de BeginPlay dele aparece?",
      "answer": "Não, salvo se outra instância for criada por código. A classe não é uma instância."
    },
    "debug": {
      "question": "Editei o .cpp, mas nenhum log aparece em PIE. O que verificar?",
      "answer": "Confirme compilação bem-sucedida, instância no nível correto, filtro do Output Log e execução de BeginPlay."
    },
    "recall": {
      "question": "Qual diferença entre UBT, UHT e PIE?",
      "answer": "UBT organiza a compilação, UHT gera código de reflexão e PIE executa o jogo no editor."
    },
    "tasks": [
      {
        "id": "11.1.core",
        "title": "Crie um Actor de diagnóstico",
        "prompt": "No projeto Fuga, crie StudyProbe e escreva um log próprio no BeginPlay. Registre o arquivo, o código e a evidência do Output Log.",
        "kind": "ue",
        "solution": "Crie a classe pelo assistente; inclua Super::BeginPlay(); use UE_LOG(LogTemp, Display, TEXT(\"FUGA: teste\")); arraste uma instância para L_Fuga.\n\nTrecho de referência:\n// Em AStudyProbe::BeginPlay(), após Super::BeginPlay()\nUE_LOG(LogTemp, Display, TEXT(\"FUGA: iniciado\"));",
        "hints": [
          "A classe precisa ter uma instância no nível para receber BeginPlay.",
          "Use o método BeginPlay gerado pelo assistente, preservando Super.",
          "UE_LOG recebe categoria, nível de log e formato TEXT.",
          "Compile Development Editor, arraste a instância, teste com e sem Actor."
        ],
        "cases": [
          {
            "input": "Instância colocada",
            "expected": "Uma mensagem FUGA: teste por início dessa instância"
          },
          {
            "input": "Sem instância",
            "expected": "Nenhuma mensagem dessa classe"
          },
          {
            "input": "Novo Play",
            "expected": "Mensagem novamente"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "11.1.transfer",
        "title": "Diagnóstico de carregamento",
        "prompt": "Leia dois inteiros 0/1 (mapa carregado, personagem criado); imprima PRONTO somente se ambos forem 1, senão FALHA. Rejeite valores diferentes de 0/1. Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint main() {\n    int a,b; if(!(std::cin>>a>>b)||a<0||a>1||b<0||b>1)return 1; std::cout<<(a&&b?\"PRONTO\":\"FALHA\");\n    return 0;\n}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 1 1 → PRONTO."
        ],
        "cases": [
          {
            "input": "1 1",
            "expected": "PRONTO"
          },
          {
            "input": "1 0",
            "expected": "FALHA"
          },
          {
            "input": "0 1",
            "expected": "FALHA"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  },
  "11.2": {
    "why": "Um personagem, uma porta e um componente de vida têm responsabilidades diferentes. Composição evita duplicar regras em cada Actor.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "AActor existe no mundo; UActorComponent adiciona comportamento sem transform próprio; USceneComponent tem transform; APawn pode ser possuído; ACharacter é Pawn especializado com cápsula e CharacterMovement. UObjects são geridos pela coleta de lixo da UE; use referências rastreadas (UPROPERTY/TObjectPtr) para membros UObject quando apropriado, nunca delete um Actor manualmente.",
    "prediction": {
      "question": "Dois personagens usam o mesmo tipo de componente. Alterar a propriedade de uma instância altera a outra?",
      "answer": "Não. Cada instância possui seus próprios dados, salvo compartilhamento explícito."
    },
    "debug": {
      "question": "Adicionei um Actor Component, mas procurei seu transform. Por que não existe?",
      "answer": "UActorComponent não tem transform; SceneComponent tem."
    },
    "recall": {
      "question": "Quando usar composição?",
      "answer": "Quando um comportamento reutilizável pode ser anexado a objetos de tipos diferentes."
    },
    "tasks": [
      {
        "id": "11.2.core",
        "title": "Componente de atributos reutilizável",
        "prompt": "Crie FugaVitalsComponent e exponha MaxHealth. Adicione ao personagem e a um Actor de teste; altere os valores de cada um. Registre classe e propriedades.",
        "kind": "ue",
        "solution": "Use Actor Component com BlueprintSpawnableComponent, UPROPERTY EditAnywhere/BlueprintReadOnly e MaxHealth inicializado. Adicione duas instâncias independentes.\n\nTrecho de referência:\n// Membro public de UFugaVitalsComponent (.h)\nUPROPERTY(EditAnywhere, BlueprintReadOnly, Category=\"Vitals\", meta=(ClampMin=\"1.0\"))\nfloat MaxHealth = 100.f;",
        "hints": [
          "Atributos devem pertencer a cada instância.",
          "Escolha Actor Component, não Actor, para comportamento reutilizável.",
          "UPROPERTY(EditAnywhere, BlueprintReadOnly) permite configuração e leitura.",
          "Use BlueprintSpawnableComponent e Add Component em dois BPs."
        ],
        "cases": [
          {
            "input": "Personagem com 100",
            "expected": "MaxHealth 100"
          },
          {
            "input": "Actor de teste com 50",
            "expected": "MaxHealth 50"
          },
          {
            "input": "Alterar Actor para 75",
            "expected": "Personagem continua 100"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "11.2.transfer",
        "title": "Composição de atributos",
        "prompt": "Leia a vida de dois personagens (0..100), depois dano (0..100) aplicado somente ao primeiro. Crie struct Vitals e duas instâncias; mostre as vidas separadas por espaço. Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint main() {\n    struct Vitals{int hp;}; int a,b,d; if(!(std::cin>>a>>b>>d)||a<0||a>100||b<0||b>100||d<0||d>100)return 1; Vitals p{a},q{b}; p.hp=std::max(0,p.hp-d); std::cout<<p.hp<<\" \"<<q.hp;\n    return 0;\n}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 100 60 30 → 70 60."
        ],
        "cases": [
          {
            "input": "100 60 30",
            "expected": "70 60"
          },
          {
            "input": "10 80 50",
            "expected": "0 80"
          },
          {
            "input": "0 0 0",
            "expected": "0 0"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  },
  "11.3": {
    "why": "A engine chama eventos. Não crie um while infinito para simular o game loop dentro de BeginPlay.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "GameMode define regras e classes padrão (no multiplayer é do servidor); PlayerController representa controle do jogador; Character contém corpo/movimento. BeginPlay inicializa instância; Tick(DeltaTime) é atualização quando habilitada, não frequência fixa; EndPlay limpa recursos. A configuração do mapa pode substituir o GameMode de Project Settings.",
    "prediction": {
      "question": "30 frames de 1/30 s e 60 frames de 1/60 s passam quanto tempo?",
      "answer": "Aproximadamente um segundo em ambos, sujeito a ponto flutuante."
    },
    "debug": {
      "question": "Contador soma 1 a cada Tick e aumenta em 60 por segundo. Como medir tempo?",
      "answer": "Some DeltaTime e não o número de frames."
    },
    "recall": {
      "question": "Quem determina o Pawn padrão?",
      "answer": "GameMode ativo, configurado no projeto ou sobrescrito no mapa."
    },
    "tasks": [
      {
        "id": "11.3.core",
        "title": "Relógio de jogo independente de FPS",
        "prompt": "Implemente o relógio de StudyProbe. Registre o log após cerca de três segundos em 30 e 60 FPS, aceitando diferença de uma mensagem na medição manual.",
        "kind": "ue",
        "solution": "Habilite Tick; membro Elapsed; acumule DeltaTime e retire um segundo por mensagem; use Super; não logue todo frame.\n\nTrecho de referência:\n// Em AStudyProbe::Tick(float DeltaTime), depois de Super\nElapsed += DeltaTime;\nwhile (Elapsed >= 1.f) {\n    Elapsed -= 1.f;\n    UE_LOG(LogTemp, Display, TEXT(\"1 segundo de jogo\"));\n}",
        "hints": [
          "O tempo precisa continuar igual mesmo com FPS diferente.",
          "Acumule DeltaTime, não número de frames.",
          "Habilite PrimaryActorTick e crie um membro Elapsed.",
          "Em Tick, enquanto Elapsed >= 1, subtraia 1 e registre uma mensagem."
        ],
        "cases": [
          {
            "input": "30 FPS",
            "expected": "Aproximadamente três mensagens em três segundos"
          },
          {
            "input": "60 FPS",
            "expected": "Aproximadamente três mensagens em três segundos"
          },
          {
            "input": "Stop e Play",
            "expected": "Elapsed reinicia em nova instância"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "11.3.transfer",
        "title": "Tempo acumulado",
        "prompt": "Leia quantidade de passos (1..10) e suas durações em milissegundos (0..1000). Some e imprima segundos inteiros completos e milissegundos restantes. Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint main() {\n    int n;if(!(std::cin>>n)||n<1||n>10)return 1;int total=0;for(int i=0;i<n;i++){int ms;if(!(std::cin>>ms)||ms<0||ms>1000)return 1;total+=ms;}std::cout<<total/1000<<\" \"<<total%1000;\n    return 0;\n}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 4 250 250 250 250 → 1 0."
        ],
        "cases": [
          {
            "input": "4 250 250 250 250",
            "expected": "1 0"
          },
          {
            "input": "3 500 500 500",
            "expected": "1 500"
          },
          {
            "input": "2 0 999",
            "expected": "0 999"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  },
  "11.4": {
    "why": "Ação do jogador e estado do personagem devem ser separados: apertar Shift pede corrida; a regra decide se ela é permitida.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "Enhanced Input usa Input Action (IA), Input Mapping Context (IMC) e subsystem do jogador local. Started, Completed e Canceled representam mudanças; Triggered pode ocorrer a cada frame. CharacterMovement.MaxWalkSpeed limita velocidade (cm/s). Stamina é recurso consumido por segundo com DeltaTime e limitado por FMath::Clamp. Não multiplique AddMovementInput por DeltaTime no CharacterMovement.",
    "prediction": {
      "question": "Stamina 50, corrida por 2 s com consumo 20/s: quanto resta?",
      "answer": "10, se não houver outra regra atuando."
    },
    "debug": {
      "question": "Completed funciona, mas Cancel não. Qual problema aparece?",
      "answer": "A corrida pode permanecer solicitada; ligue Canceled a false também."
    },
    "recall": {
      "question": "Quem decide velocidade final?",
      "answer": "A regra de gameplay no componente, e CharacterMovement aplica o limite."
    },
    "tasks": [
      {
        "id": "11.4.core",
        "title": "Corrida com recurso limitado",
        "prompt": "Implemente SetSprintRequested e TickComponent; faça IA_Sprint controlar a solicitação. Observe a velocidade e stamina via Details ou log temporário.",
        "kind": "ue",
        "solution": "Mapeie ação digital no IMC existente; Started true; Completed/Canceled false; em Tick calcule corrida, Clamp e MaxWalkSpeed; no esgotamento limpe solicitação.\n\nTrecho de referência:\n// Em UFugaVitalsComponent::TickComponent, após Super\nif (ACharacter* C = Cast<ACharacter>(GetOwner())) {\n    const bool bMoving = C->GetVelocity().SizeSquared2D() > 1.f;\n    const bool bRun = bWantsSprint && bMoving && Stamina > 0.f;\n    Stamina = FMath::Clamp(Stamina + (bRun ? -20.f : 10.f) * DeltaTime, 0.f, MaxStamina);\n    if (Stamina <= 0.f) bWantsSprint = false;\n    C->GetCharacterMovement()->MaxWalkSpeed = bRun && Stamina > 0.f ? 650.f : 350.f;\n}",
        "hints": [
          "A solicitação de corrida e a stamina são estados diferentes.",
          "Started liga; Completed e Canceled desligam.",
          "Consuma 20 * DeltaTime, regenere 10 * DeltaTime e limite entre 0 e MaxStamina.",
          "Verifique velocidade real, stamina e solicitação antes de definir MaxWalkSpeed."
        ],
        "cases": [
          {
            "input": "Movimento + Shift",
            "expected": "Velocidade limite 650 e stamina diminui"
          },
          {
            "input": "Stamina zero",
            "expected": "Volta a 350 e precisa soltar/reapertar"
          },
          {
            "input": "Soltar Shift",
            "expected": "Recupera até 100"
          },
          {
            "input": "Parado",
            "expected": "Não consome stamina"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "11.4.transfer",
        "title": "Regra de stamina",
        "prompt": "Leia stamina inicial (0..100), segundos inteiros (0..10) e corrida solicitada 0/1. Se corrida=1, consuma 20 por segundo até zero; senão regenere 10 por segundo até 100. Imprima stamina final. Modelo isolado de um intervalo, sem movimento ou nova solicitação. Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint main() {\n    int s,t,r;if(!(std::cin>>s>>t>>r)||s<0||s>100||t<0||t>10||r<0||r>1)return 1;std::cout<<std::clamp(s+(r?-20:10)*t,0,100);\n    return 0;\n}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 50 2 1 → 10."
        ],
        "cases": [
          {
            "input": "50 2 1",
            "expected": "10"
          },
          {
            "input": "5 3 1",
            "expected": "0"
          },
          {
            "input": "95 3 0",
            "expected": "100"
          },
          {
            "input": "0 0 0",
            "expected": "0"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  },
  "11.5": {
    "why": "Blueprints são úteis para conectar assets e eventos; C++ mantém as regras consistentes. Não deixe a UI escrever diretamente em vida.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "UCLASS marca classe refletida; GENERATED_BODY() insere declarações geradas; UPROPERTY controla reflexão, editor e exposição a BP; UFUNCTION(BlueprintCallable) permite chamar função; BlueprintPure consulta dados sem efeitos pretendidos. EditAnywhere não implica BlueprintReadWrite. Inclua .generated.h por último; mude cabeçalhos com o editor fechado.",
    "prediction": {
      "question": "BlueprintReadOnly permite chamar ApplyDamage?",
      "answer": "Sim: a propriedade é só leitura, mas UFUNCTION BlueprintCallable é chamada independente."
    },
    "debug": {
      "question": "UHT acusa erro após mover o generated.h. Como corrigir?",
      "answer": "Deixe generated.h como último include do cabeçalho e recompile fechado."
    },
    "recall": {
      "question": "Por que não expor Health como gravável?",
      "answer": "Evita alterações que violem limites, derrota e efeitos de gameplay."
    },
    "tasks": [
      {
        "id": "11.5.core",
        "title": "Vida com interface Blueprint",
        "prompt": "Implemente ApplyDamage e Heal; permita consultar Health sem escrita direta pelo BP. Registre chamadas e valores observados.",
        "kind": "ue",
        "solution": "Use UPROPERTY BlueprintReadOnly e UFUNCTION BlueprintCallable. Clamp dano e cura; não reviva com Heal; ignore entradas negativas.\n\nTrecho de referência:\n// .h, em public\nUFUNCTION(BlueprintCallable, Category=\"Vitals\")\nvoid ApplyDamage(float Amount);\n// .cpp\nvoid UFugaVitalsComponent::ApplyDamage(float Amount) {\n    if (Amount > 0.f && Health > 0.f)\n        Health = FMath::Clamp(Health - Amount, 0.f, MaxHealth);\n}",
        "hints": [
          "Vida deve mudar apenas por funções que preservam limites.",
          "UPROPERTY BlueprintReadOnly protege contra escrita por BP; UFUNCTION permite chamada.",
          "Ignore dano/cura não positivos e vida zero; use Clamp.",
          "Inicialize Health em BeginPlay com MaxHealth; teste 0 e máximo."
        ],
        "cases": [
          {
            "input": "Dano 30 de 100",
            "expected": "70"
          },
          {
            "input": "Cura 100 de 70",
            "expected": "100"
          },
          {
            "input": "Dano 150 de 100",
            "expected": "0"
          },
          {
            "input": "Cura após derrota",
            "expected": "0"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "11.5.transfer",
        "title": "Função de vida",
        "prompt": "Leia vida inicial 0..100, operação D ou C e quantidade inteira 0..1000. D diminui, C cura; vida zero não ressuscita. Mostre vida final. Crie função separada. Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint alter(int hp,char op,int n){if(hp==0)return 0;return std::clamp(hp+(op=='D'?-n:n),0,100);}\nint main(){int h,n;char op;if(!(std::cin>>h>>op>>n)||h<0||h>100||n<0||n>1000||(op!='D'&&op!='C'))return 1;std::cout<<alter(h,op,n);}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 100 D 30 → 70."
        ],
        "cases": [
          {
            "input": "100 D 30",
            "expected": "70"
          },
          {
            "input": "70 C 100",
            "expected": "100"
          },
          {
            "input": "5 D 20",
            "expected": "0"
          },
          {
            "input": "0 C 50",
            "expected": "0"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  },
  "12.1": {
    "why": "Interagir exige saber o alvo e a distância. Overlap detecta entrada em um volume; trace consulta o caminho entre dois pontos.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "Block impede passagem ou encerra trace no canal escolhido; Overlap sinaliza interseção se configurado; Ignore não participa. FHitResult contém resultado. LineTraceSingleByChannel retorna o primeiro bloqueio no canal. Distâncias padrão em centímetros. Não atravesse paredes ou interaja com o próprio Pawn.",
    "prediction": {
      "question": "Uma parede bloqueia Visibility antes da chave. Qual alvo o trace retorna?",
      "answer": "A parede, não a chave atrás dela."
    },
    "debug": {
      "question": "O overlap dispara para um objeto físico que não é o jogador. Como evitar?",
      "answer": "Verifique Other Actor ou a classe/componente esperado antes de aplicar a regra."
    },
    "recall": {
      "question": "Quando usar overlap em vez de trace?",
      "answer": "Quando é necessário detectar entrada em uma área, sem depender da mira."
    },
    "tasks": [
      {
        "id": "12.1.core",
        "title": "Interação por alcance",
        "prompt": "Implemente FindTarget e ligue IA_Interact. Registre os nomes dos Actors atingidos, incluindo parede e ausência de alvo.",
        "kind": "ue",
        "solution": "Use GetPlayerViewPoint, vetor de direção × 300, ECC_Visibility e AddIgnoredActor; valide o retorno antes de usar.\n\nTrecho de referência:\nAActor* UFugaInteractComponent::FindTarget() const {\n    const APawn* P = Cast<APawn>(GetOwner());\n    if (!P || !P->GetController() || !GetWorld()) return nullptr;\n    FVector Start; FRotator View;\n    P->GetController()->GetPlayerViewPoint(Start, View);\n    FHitResult Hit;\n    FCollisionQueryParams Params; Params.AddIgnoredActor(P);\n    return GetWorld()->LineTraceSingleByChannel(Hit, Start, Start + View.Vector()*300.f, ECC_Visibility, Params)\n        ? Hit.GetActor() : nullptr;\n}",
        "hints": [
          "O alvo depende do ponto de vista e do primeiro bloqueio.",
          "Use GetPlayerViewPoint; direção = rotação.Vector().",
          "Crie FHitResult e parâmetros que ignorem o próprio Pawn.",
          "Trace Visibility até Start + direção * 300; valide o Actor retornado."
        ],
        "cases": [
          {
            "input": "Objeto a 200 cm",
            "expected": "Retorna objeto"
          },
          {
            "input": "Objeto além de 300 cm sem outro bloqueio",
            "expected": "Retorna nulo"
          },
          {
            "input": "Parede antes do objeto",
            "expected": "Retorna parede"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "12.1.transfer",
        "title": "Alvo de interação",
        "prompt": "Leia distância em centímetros 0..1000, bloqueado por parede 0/1 e alvo válido 0/1. Imprima INTERAGIR se distância <=300, sem bloqueio e válido; senão IGNORAR. Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint main() {\n    int d,b,v;if(!(std::cin>>d>>b>>v)||d<0||d>1000||b<0||b>1||v<0||v>1)return 1;std::cout<<((d<=300&&!b&&v)?\"INTERAGIR\":\"IGNORAR\");\n    return 0;\n}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 300 0 1 → INTERAGIR."
        ],
        "cases": [
          {
            "input": "300 0 1",
            "expected": "INTERAGIR"
          },
          {
            "input": "301 0 1",
            "expected": "IGNORAR"
          },
          {
            "input": "100 1 1",
            "expected": "IGNORAR"
          },
          {
            "input": "50 0 0",
            "expected": "IGNORAR"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  },
  "12.2": {
    "why": "Uma chave muda o inventário, uma alavanca muda o estado de energia e uma porta consulta ambos. Um contrato comum evita um cast diferente para cada objeto.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "Uma interface UE tem UINTERFACE e uma classe I correspondente. BlueprintNativeEvent permite implementação C++ padrão ou override Blueprint; para chamar implementações refletidas use I...::Execute_Interact(Alvo, Jogador), após ImplementsInterface. Para o protótipo, o componente Vitals mantém bHasKey e bPowerOn, somente mutáveis por funções explícitas.",
    "prediction": {
      "question": "Chave coletada e energia desligada. Pode abrir?",
      "answer": "Não. As duas condições e vida positiva são necessárias."
    },
    "debug": {
      "question": "A porta gira mais 90 graus a cada tecla. Qual estado falta?",
      "answer": "bOpen: verifique antes de abrir e altere uma única vez."
    },
    "recall": {
      "question": "Por que usar interface para Interact?",
      "answer": "Para enviar uma ação comum a objetos diferentes sem depender da classe concreta."
    },
    "tasks": [
      {
        "id": "12.2.core",
        "title": "Puzzle chave + energia",
        "prompt": "Implemente três BPs interativos e a regra C++ CanOpenDoor. Registre o fluxo E → FindTarget → Interact → função C++.",
        "kind": "ue",
        "solution": "Crie estado no componente, interface BP, eventos de chave/alavanca e porta; verifique validade, vida e bOpen. Abra uma vez.\n\nTrecho de referência:\n// .h de UFugaVitalsComponent, em public\nUFUNCTION(BlueprintPure, Category=\"Fuga\")\nbool CanOpenDoor() const {\n    return Health > 0.f && bHasKey && bPowerOn;\n}",
        "hints": [
          "A porta depende de chave, energia, vida e estado de abertura.",
          "Use interface para transmitir Interact ao objeto atingido.",
          "Centralize chave e energia em Vitals e consulte CanOpenDoor.",
          "Abra somente se CanOpenDoor e !bOpen; marque bOpen antes da animação."
        ],
        "cases": [
          {
            "input": "Sem chave",
            "expected": "Porta fechada"
          },
          {
            "input": "Chave sem energia",
            "expected": "Porta fechada"
          },
          {
            "input": "Chave e energia com vida",
            "expected": "Porta abre"
          },
          {
            "input": "Interagir novamente",
            "expected": "Não abre ou gira outra vez"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "12.2.transfer",
        "title": "Condição de saída",
        "prompt": "Leia chave, energia e jogador vivo (0/1), depois porta já aberta (0/1). Se já aberta, imprima ABERTA; senão se todos os três requisitos verdadeiros, ABRIR; caso contrário TRANCADA. Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint main() {\n    int k,e,h,a;if(!(std::cin>>k>>e>>h>>a)||k<0||k>1||e<0||e>1||h<0||h>1||a<0||a>1)return 1;std::cout<<(a?\"ABERTA\":k&&e&&h?\"ABRIR\":\"TRANCADA\");\n    return 0;\n}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 1 1 1 0 → ABRIR."
        ],
        "cases": [
          {
            "input": "1 1 1 0",
            "expected": "ABRIR"
          },
          {
            "input": "1 0 1 0",
            "expected": "TRANCADA"
          },
          {
            "input": "1 1 0 0",
            "expected": "TRANCADA"
          },
          {
            "input": "0 0 1 1",
            "expected": "ABERTA"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  },
  "12.3": {
    "why": "Um perigo periódico precisa aplicar dano em intervalos, não em cada frame. Uma lanterna tem estado simples e pode usar o mesmo sistema de input.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "FTimerHandle identifica timer; GetWorldTimerManager().SetTimer agenda chamada; ClearTimer encerra. Timers são processados no game thread, não threads independentes. Em EndPlay limpe timers que pertencem ao Actor. Para comunicação, prefira referência válida, componente ou delegate em vez de procurar todos os Actors a cada Tick.",
    "prediction": {
      "question": "Timer 1 s, dano 15, três pulsos a partir de 100. Vida?",
      "answer": "55, se não houver cura ou outro dano."
    },
    "debug": {
      "question": "Saí da área mas continuo perdendo vida. O que verificar?",
      "answer": "ClearTimer no EndOverlap, identificação do mesmo jogador e referências."
    },
    "recall": {
      "question": "Por que Started na lanterna?",
      "answer": "Uma pressão deve alternar uma vez, não em cada frame enquanto a tecla estiver pressionada."
    },
    "tasks": [
      {
        "id": "12.3.core",
        "title": "Área de perigo e lanterna",
        "prompt": "Implemente BP_Hazard e IA_Flashlight. Registre timer, chamadas ao componente e testes em PIE.",
        "kind": "ue",
        "solution": "Filtre jogador/cápsula, guarde handle, aplique dano em pulso, limpe no EndOverlap/EndPlay. Spot Light na câmera, Started alterna visibilidade.\n\nTrecho de referência:\n// Em AActor derivado: membro FTimerHandle DamageTimer;\n// declaração void DamagePulse(); no .h; include TimerManager.h no .cpp\n// Ao entrar (após validar alvo):\nGetWorldTimerManager().SetTimer(DamageTimer, this, &AHazard::DamagePulse, 1.f, true);\n// Ao sair e no EndPlay:\nGetWorldTimerManager().ClearTimer(DamageTimer);",
        "hints": [
          "Dano periódico exige um estado de entrada e saída.",
          "Guarde o handle retornado pelo timer, não inicie repetidamente.",
          "Evento do timer chama ApplyDamage só para referência válida.",
          "Limpe no EndOverlap/EndPlay; lanterna alterna em Started."
        ],
        "cases": [
          {
            "input": "Três pulsos de 15 a partir de 100",
            "expected": "Vida 55"
          },
          {
            "input": "Sair e aguardar",
            "expected": "Vida permanece"
          },
          {
            "input": "Pressionar F uma vez",
            "expected": "Lanterna muda uma vez"
          },
          {
            "input": "Manter F pressionado",
            "expected": "Não pisca por frame"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "12.3.transfer",
        "title": "Dano periódico",
        "prompt": "Leia vida 0..100, pulsos 0..20 e dano por pulso 0..100. Calcule vida final sem ficar negativa e número de pulsos efetivos (pare ao chegar a zero). Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint main() {\n    int h,n,d;if(!(std::cin>>h>>n>>d)||h<0||h>100||n<0||n>20||d<0||d>100)return 1;int count=0;while(count<n&&h>0){h=std::max(0,h-d);++count;}std::cout<<h<<\" \"<<count;\n    return 0;\n}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 100 3 15 → 55 3."
        ],
        "cases": [
          {
            "input": "100 3 15",
            "expected": "55 3"
          },
          {
            "input": "20 8 15",
            "expected": "0 2"
          },
          {
            "input": "0 5 15",
            "expected": "0 0"
          },
          {
            "input": "10 3 0",
            "expected": "10 3"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  },
  "12.4": {
    "why": "O jogador precisa entender o que aconteceu. O HUD lê os dados; a regra determina um estado terminal; o áudio responde a eventos.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "Use enum class ou UENUM(BlueprintType) para Playing, Won e Lost. Uma transição terminal deve ocorrer uma vez e impedir ações posteriores. UMG cria Widget Blueprint; Create Widget com Owning Player e Add to Viewport exibem a interface. Progress Bar Percent usa 0..1. Play Sound 2D serve feedback sem posição; Play Sound at Location tem posição.",
    "prediction": {
      "question": "Vida 25 de máximo 100: Percent da Progress Bar?",
      "answer": "0,25 (não 25)."
    },
    "debug": {
      "question": "A música de vitória toca toda atualização do HUD. Qual erro?",
      "answer": "O efeito está ligado à leitura do estado, não à transição única."
    },
    "recall": {
      "question": "Por que Won e Lost não retornam para Playing por evento comum?",
      "answer": "A partida terminou; só reinício explícito cria novo estado."
    },
    "tasks": [
      {
        "id": "12.4.core",
        "title": "HUD e fim de partida",
        "prompt": "Crie EFugaState, TryWin, WBP_HUD, volume de saída e feedback sonoro. Registre as transições e as leituras das barras.",
        "kind": "ue",
        "solution": "Centralize estado no componente, transições guardadas, widget único, normalize barras e execute áudio apenas na mudança.\n\nTrecho de referência:\nvoid UFugaVitalsComponent::TryWin() {\n    if (State == EFugaState::Playing && CanOpenDoor()) {\n        State = EFugaState::Won;\n    }\n}",
        "hints": [
          "Vida e estado da partida são coisas diferentes.",
          "Use enum Playing/Won/Lost e transição protegida.",
          "A UI consulta Health/MaxHealth, não modifica Health.",
          "Atualize áudio e bloqueio de input apenas ao mudar para terminal."
        ],
        "cases": [
          {
            "input": "Vida 25/100",
            "expected": "Barra 25%"
          },
          {
            "input": "Chegar à saída com puzzle resolvido e porta aberta",
            "expected": "Won"
          },
          {
            "input": "Vida chega a 0",
            "expected": "Lost"
          },
          {
            "input": "Tentar vencer após Lost",
            "expected": "Continua Lost"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "12.4.transfer",
        "title": "Estado terminal",
        "prompt": "Leia estado inicial 0=Playing,1=Won,2=Lost; evento 0=nenhum,1=saída válida,2=vida zero. Só Playing muda para terminal. Mostre inteiro do estado final. Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint main() {\n    enum class State{Playing,Won,Lost};int s,e;if(!(std::cin>>s>>e)||s<0||s>2||e<0||e>2)return 1;auto state=static_cast<State>(s);if(state==State::Playing&&e!=0)state=static_cast<State>(e);std::cout<<static_cast<int>(state);\n    return 0;\n}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 0 1 → 1."
        ],
        "cases": [
          {
            "input": "0 1",
            "expected": "1"
          },
          {
            "input": "0 2",
            "expected": "2"
          },
          {
            "input": "2 1",
            "expected": "2"
          },
          {
            "input": "1 2",
            "expected": "1"
          },
          {
            "input": "0 0",
            "expected": "0"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  },
  "12.5": {
    "why": "Um protótipo só está completo quando outra pessoa consegue iniciá-lo, jogar, perder ou vencer e recomeçar sem o editor.",
    "visual": [
      "Evento ou entrada",
      "Dados e regras em C++",
      "Componente / Actor / Blueprint",
      "Resultado e teste no editor"
    ],
    "syntax": "Game Default Map é o mapa inicial do executável. Cook converte assets; package reúne código, conteúdo e dependências. Development facilita diagnóstico; Shipping é para distribuição após validar. Open Level recria o mundo e instâncias; GameInstance pode sobreviver à troca de nível, então não guarde estado de partida nele sem reinicialização.",
    "prediction": {
      "question": "Qual mapa abre ao executar um pacote se Game Default Map é L_Menu?",
      "answer": "L_Menu, a menos que argumento/configuração específica o substitua."
    },
    "debug": {
      "question": "Funciona em PIE, mas o pacote abre tela preta. O que verificar?",
      "answer": "Game Default Map, mapas incluídos no cook, GameMode/câmera e logs do pacote."
    },
    "recall": {
      "question": "Por que entregar a pasta inteira?",
      "answer": "O executável depende de assets cozidos, bibliotecas e outros arquivos do pacote."
    },
    "tasks": [
      {
        "id": "12.5.core",
        "title": "Teste de entrega do primeiro jogo",
        "prompt": "Implemente menu, reinício e pacote Development Windows. Registre log do build, nome do .exe e resultados de testes fora do editor. Se não tiver Unreal instalada, mantenha a tarefa pendente, não declare execução.",
        "kind": "ue",
        "solution": "Mapa de menu com widget, Open Level, mapa de jogo com input restaurado, configure mapas/cook, empacote e execute a pasta completa.\n\nTrecho de referência:\n// Em método de um Actor com mundo válido; include Kismet/GameplayStatics.h\nUGameplayStatics::OpenLevel(this, FName(TEXT(\"L_Fuga\")));",
        "hints": [
          "O mapa de menu e o mapa do jogo têm responsabilidades diferentes.",
          "Configure Game Default Map e inclusão dos dois mapas no cook.",
          "Open Level recria os Actors; restaure modo de input no mapa novo.",
          "Empacote Development, execute fora do editor e teste os dois finais."
        ],
        "cases": [
          {
            "input": "Abrir .exe",
            "expected": "Menu aparece"
          },
          {
            "input": "Jogar e perder",
            "expected": "HUD de derrota e reinício"
          },
          {
            "input": "Reiniciar",
            "expected": "Vida, chave e energia voltam ao inicial"
          },
          {
            "input": "Resolver puzzle e sair",
            "expected": "Vitória"
          },
          {
            "input": "Voltar ao menu",
            "expected": "Menu responde"
          }
        ],
        "explanation": "Compare a implementação e os casos com os passos da aula. A execução ocorre somente no editor/Unreal; este registro é manual."
      },
      {
        "id": "12.5.transfer",
        "title": "Regra de reinício",
        "prompt": "Leia estado 0..2, vida 0..100, chave 0/1, energia 0/1 e reiniciar 0/1. Se reiniciar, volte para Playing, 100, 0, 0. Imprima estado vida chave energia. Use C++17 padrão (não use APIs Unreal). Entrada inválida deve terminar com código 1.",
        "kind": "cpp",
        "solution": "#include <iostream>\n#include <algorithm>\nint main() {\n    int s,h,k,e,r;if(!(std::cin>>s>>h>>k>>e>>r)||s<0||s>2||h<0||h>100||k<0||k>1||e<0||e>1||r<0||r>1)return 1;if(r){s=0;h=100;k=e=0;}std::cout<<s<<\" \"<<h<<\" \"<<k<<\" \"<<e;\n    return 0;\n}\n",
        "hints": [
          "Identifique as variáveis e valide a faixa de cada entrada.",
          "Escreva a regra em português antes de programar.",
          "Separe a decisão ou cálculo do std::cout.",
          "Teste primeiro: 2 0 1 1 1 → 0 100 0 0."
        ],
        "cases": [
          {
            "input": "2 0 1 1 1",
            "expected": "0 100 0 0"
          },
          {
            "input": "1 50 1 1 1",
            "expected": "0 100 0 0"
          },
          {
            "input": "0 60 1 0 0",
            "expected": "0 60 1 0"
          }
        ],
        "explanation": "Modelo de lógica isolado: o laboratório verifica saídas, não o comportamento do editor nem a estrutura do código."
      }
    ]
  }
};
