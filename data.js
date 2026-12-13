/* CPP-EDU-06: Unreal Engine; conteúdo e IDs anteriores preservados. */
const CURSO = {
  "titulo": "C++ do Zero até a Unreal Engine 5",
  "subtitulo": "Do zero absoluto até programar jogos na Unreal Engine 5 — avance no próprio ritmo; aulas de Unreal podem exigir várias sessões.",
  "ritmo": "5 dias de lição + 1 dia de revisão, prova e mini projeto por semana. 1 dia de descanso. Nas semanas de Unreal, divida projetos longos em sessões adicionais.",
  "semanas": [
    {
      "n": 1,
      "titulo": "Seu primeiro programa",
      "subtitulo": "Instalar tudo e fazer o computador dizer olá",
      "objetivo": "No fim desta semana você instala o Visual Studio, cria seu primeiro projeto em C++ e faz um programa que escreve mensagens na tela — e entende cada linha dele.",
      "erros": [
        "Esquecer o ponto e vírgula (;) no fim da linha. Declarações e instruções como cout e return terminam com ;, mas blocos de if e funções normalmente não.",
        "Escrever cout sem o std:: na frente. Sem std::cout (ou sem o using), o compilador não sabe o que é cout.",
        "Esquecer o #include <iostream> no topo. Sem ele, o programa não conhece o cout.",
        "Fechar aspas errado: todo texto entre aspas precisa abrir e fechar com aspas duplas (\").",
        "Achar que errou tudo quando aparece uma lista enorme de erros. Quase sempre é um erro só causando vários — corrija o PRIMEIRO da lista e compile de novo."
      ],
      "quiz": [
        {
          "p": "Por que a Unreal Engine usa C++?",
          "op": [
            "Porque C++ é a linguagem mais fácil do mundo",
            "Porque a Unreal não aceita outra coisa",
            "Porque C++ não precisa ser compilado",
            "Porque C++ permite implementar gameplay com controle de desempenho e recursos"
          ],
          "certa": 3,
          "exp": "C++ permite alto desempenho e controle de recursos — por isso a Unreal e muitos jogos grandes usam. Não é a mais fácil, mas é a que mais abre portas."
        },
        {
          "p": "O que o compilador faz?",
          "op": [
            "Deixa o programa mais bonito",
            "Apaga erros sozinho",
            "Traduz o seu código para algo que o computador executa",
            "Escreve o código por você"
          ],
          "certa": 2,
          "exp": "O compilador lê o seu texto e o transforma em um programa executável. Se houver erro, ele avisa e não gera o programa."
        },
        {
          "p": "Qual linha faz aparecer Oi na tela?",
          "op": [
            "echo Oi",
            "std::cout << \"Oi\";",
            "print(\"Oi\")",
            "Console.WriteLine(\"Oi\");"
          ],
          "certa": 1,
          "exp": "Em C++ a tela é o std::cout, e o << \"envia\" o texto para ela. As outras opções são de outras linguagens."
        },
        {
          "p": "Onde o programa C++ começa a rodar?",
          "op": [
            "Na função main",
            "Na primeira linha do arquivo, sempre",
            "No #include",
            "Em qualquer lugar"
          ],
          "certa": 0,
          "exp": "Em programas de console comuns, main é o ponto de entrada após a inicialização do ambiente. O que está dentro das chaves dela é executado de cima para baixo."
        },
        {
          "p": "O que significa // em uma linha de código?",
          "op": [
            "Dividir duas coisas",
            "Erro de digitação",
            "Terminar o programa",
            "Comentário: o compilador ignora o resto da linha"
          ],
          "certa": 3,
          "exp": "// começa um comentário. É uma anotação para você ler depois; o computador ignora."
        },
        {
          "p": "Qual símbolo encerra uma declaração int vida = 100?",
          "op": [
            "Nenhum",
            "}",
            ";",
            ":"
          ],
          "certa": 2,
          "exp": "Declarações desse tipo terminam com ponto e vírgula."
        },
        {
          "p": "Qual recurso ajuda a descobrir erros de sintaxe?",
          "op": [
            "Arquivo de áudio",
            "Compilador",
            "Placa de vídeo",
            "Textura"
          ],
          "certa": 1,
          "exp": "O compilador diagnostica erros de tradução."
        },
        {
          "p": "O que acontece antes de rodar uma nova versão válida de um programa de console?",
          "op": [
            "Compilação e ligação",
            "Apenas salvar o arquivo",
            "Abrir o navegador",
            "Trocar o monitor"
          ],
          "certa": 0,
          "exp": "O código é compilado e ligado para formar o executável."
        }
      ],
      "mini": {
        "titulo": "Ficha de apresentação de RPG",
        "descricao": "Crie uma tela de console com nome, classe, região, equipamento e missão do personagem.",
        "passos": [
          "Crie um projeto de console chamado FichaRPG.",
          "Mostre pelo menos cinco informações usando std::cout.",
          "Organize o texto com comentários e quebras de linha.",
          "Compile e execute (Ctrl + F5); confira as cinco informações.",
          "Mude o nome e a missão sem consultar o exemplo."
        ],
        "pc": true,
        "desafio": "Mostre o programa rodando para alguém e explique em voz alta o que cada linha faz."
      },
      "licoes": [
        {
          "id": "1.1",
          "dia": 1,
          "titulo": "O que é programar e por que C++",
          "minutos": 45,
          "objetivo": "Entender o que é um programa, o que é uma linguagem e por que você vai usar C++ para chegar na Unreal Engine.",
          "aprendi": "Você sabe explicar com suas palavras o que é programar, o que o compilador faz e por que C++ é a linguagem da Unreal.",
          "blocos": [
            {
              "h": "Programar é dar passos em ordem",
              "t": "Um programa é uma lista de instruções claras, em ordem, que o computador segue. Ele não adivinha nada: faz exatamente o que está escrito. É igual a uma receita de bolo — se faltar um passo, o bolo não sai."
            },
            {
              "h": "A linguagem e o compilador",
              "t": "O processador executa instruções de máquina representadas por bits. A linguagem (C++) é um jeito de escrever mais perto do nosso. O compilador é o tradutor: ele lê o seu texto e produz um programa que o computador consegue executar. Em C++ o ciclo é sempre: escrever, compilar, executar."
            },
            {
              "h": "Por que C++?",
              "t": "A Unreal Engine 5 é feita em C++ e você programa o jogo nela com C++. C++ permite obter bom desempenho e controlar recursos; a velocidade depende de como o programa é escrito. Também é uma linguagem difícil no começo — e tudo bem. Vamos devagar, com repetição, e sempre ligando com jogos."
            },
            {
              "h": "C++ padrão e Unreal",
              "t": "Nas semanas de fundamentos, você escreve C++ padrão no console. Na Unreal Engine 5, a engine chama funções de gameplay e oferece tipos e ferramentas próprios. Aprender o básico primeiro facilita criar mecânicas e entender Blueprints. Não é necessário construir uma engine."
            }
          ],
          "codigo": {
            "titulo": "Um programa C++ de verdade (só para olhar)",
            "texto": "#include <iostream>\n\nint main() {\n    std::cout << \"Olá, jogo!\" << std::endl;\n    return 0;\n}",
            "obs": "Não precisa entender nada ainda. Nas próximas lições você vai ler esse código linha por linha."
          },
          "exercicio": {
            "titulo": "Exercício — algoritmo de interação",
            "texto": "Escreva em português os passos para um personagem pegar uma chave e tentar abrir uma porta.",
            "passos": [
              "Identifique o estado inicial da porta e da chave.",
              "Descreva como pegar a chave.",
              "Descreva os dois resultados possíveis ao tentar abrir a porta."
            ],
            "pc": false
          },
          "dica": "Pense no estado inicial, na ação do jogador e nos dois caminhos possíveis.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "1. Começar com a porta fechada e sem chave.\n2. Verificar se o jogador alcançou a chave.\n3. Se alcançou, registrar que a possui.\n4. Ao interagir com a porta, verificar a posse da chave.\n5. Se tiver a chave, abrir; caso contrário, informar que está trancada.",
            "nota": "O seu pode ser diferente. O importante é que cada passo seja concreto e a ordem faça sentido."
          },
          "flashcards": [
            {
              "p": "O que é um programa?",
              "r": "Uma lista de instruções, em ordem, que o computador segue exatamente como escritas."
            },
            {
              "p": "O que o compilador faz?",
              "r": "Traduz o código que você escreveu em um programa que o computador executa."
            },
            {
              "p": "Qual é o ciclo básico em C++?",
              "r": "Escrever, compilar, executar."
            },
            {
              "p": "Por que aprender C++ para jogos?",
              "r": "A Unreal Engine usa C++, e ele é rápido e permite controlar muitos aspectos do uso de recursos."
            }
          ]
        },
        {
          "id": "1.2",
          "dia": 2,
          "titulo": "Instalando o Visual Studio",
          "minutos": 50,
          "objetivo": "Instalar o Visual Studio Community com o pacote de C++ e entender a tela inicial.",
          "aprendi": "Você tem o Visual Studio instalado com o pacote certo e sabe abrir um projeto novo.",
          "blocos": [
            {
              "h": "Por que o Visual Studio",
              "t": "Para C++ no Windows, o Visual Studio é a ferramenta padrão — e é a mesma que a Unreal Engine 5 usa para compilar o seu código de jogo. Instalando ele agora, você já deixa o computador pronto para a Unreal depois. A versão gratuita se chama Community."
            },
            {
              "h": "Baixando e instalando",
              "t": "Procure por \"Visual Studio Community\" no site oficial da Microsoft e baixe o instalador. Ele abre uma tela de \"cargas de trabalho\". Marque Desenvolvimento para desktop com C++ (em inglês: Desktop development with C++). Sem essa caixa marcada, o C++ não funciona. A instalação é grande e demora — é normal."
            },
            {
              "h": "Nada de VS Code por enquanto",
              "t": "O VS Code é outro editor, mais leve, mas exige configuração extra para C++. Para quem está começando, o Visual Studio já vem pronto: compila, roda e mostra os erros. Use ele."
            },
            {
              "h": "Se você ainda não tem o PC novo",
              "t": "Os exemplos de console são leves e não precisam de placa de vídeo dedicada. Para a Unreal, confira os requisitos da versão escolhida e a compatibilidade do compilador. O Laboratório Unreal já está disponível no menu: comece por UE-01 quando tiver a engine instalada."
            }
          ],
          "codigo": {
            "titulo": "O que você deve marcar no instalador",
            "texto": "[x] Desenvolvimento para desktop com C++\n    (Desktop development with C++)\n\nDepois: botão Instalar.\nQuando terminar: abrir o Visual Studio.",
            "obs": "Nas semanas seguintes você usa sempre a opção Criar um novo projeto > Aplicativo de Console."
          },
          "exercicio": {
            "titulo": "Exercício — deixe tudo pronto",
            "texto": "Instale o Visual Studio com o pacote de C++ e abra a tela inicial.",
            "passos": [
              "Baixe o Visual Studio Community no site oficial.",
              "No instalador, marque Desenvolvimento para desktop com C++.",
              "Instale e abra o programa.",
              "Clique em Criar um novo projeto e procure por Aplicativo de Console (Console App) com C++."
            ],
            "pc": true
          },
          "dica": "Se o Aplicativo de Console de C++ não aparece, abra o Visual Studio Installer de novo e confira se a caixa do C++ está marcada.",
          "solucao": {
            "titulo": "Como saber que deu certo",
            "texto": "Na lista de modelos aparece \"Console App\" com a etiqueta C++ (Windows, Console).",
            "nota": "Se não aparece, rode o Visual Studio Installer, clique em Modificar e marque o C++."
          },
          "flashcards": [
            {
              "p": "Qual pacote marcar no instalador do Visual Studio?",
              "r": "Desenvolvimento para desktop com C++ (Desktop development with C++)."
            },
            {
              "p": "Qual versão gratuita do Visual Studio usar?",
              "r": "A Community."
            },
            {
              "p": "Por que o Visual Studio também ajuda na Unreal?",
              "r": "Porque a Unreal usa ele para compilar o seu código C++."
            }
          ]
        },
        {
          "id": "1.3",
          "dia": 3,
          "titulo": "Hello World — seu primeiro programa",
          "minutos": 50,
          "objetivo": "Criar seu primeiro projeto, entender cada linha do arquivo principal e rodar o programa.",
          "aprendi": "Você cria um projeto de console, escreve na tela com std::cout e explica o que cada linha faz.",
          "blocos": [
            {
              "h": "Criando o projeto",
              "t": "No Visual Studio: Criar um novo projeto > Aplicativo de Console (C++) > nome OlaMundo > Criar. Ele abre um arquivo .cpp com um programa pronto de poucas linhas. Esse é o seu \"Olá, mundo\"."
            },
            {
              "h": "Lendo linha por linha",
              "t": "#include <iostream> traz para o programa as ferramentas de entrada e saída (cout é uma delas). int main() é a porta de entrada: em programas de console comuns, main é o ponto de entrada. As chaves { } marcam o início e o fim do que a main faz. std::cout é a tela; o << envia o texto para ela; std::endl pula a linha. O ; termina declarações e instruções como cout e return, não o bloco de uma função ou if. return 0; diz \"terminei sem problema\"."
            },
            {
              "h": "O que é o std::",
              "t": "std é um namespace: um nome que organiza recursos da biblioteca padrão. std::cout é o fluxo de saída padrão, normalmente o console. A Unreal também usa namespaces, mas possui tipos e sistemas próprios; std::cout não é seu sistema de log."
            },
            {
              "h": "Rodando",
              "t": "Aperte Ctrl + F5 (ou o botão verde sem depurar). Uma janela preta abre mostrando o texto. Se ela fechar rápido demais, rode com Ctrl + F5 — essa combinação mantém a janela aberta."
            }
          ],
          "codigo": {
            "titulo": "OlaMundo.cpp",
            "texto": "#include <iostream>\n\nint main() {\n    std::cout << \"Olá, mundo!\" << std::endl;\n    return 0;\n}\n// #include = traz as ferramentas de entrada e saída\n// main = onde tudo começa\n// std::cout = a tela\n// << = envia para a tela\n// ; = fim do comando",
            "obs": "O modelo do Visual Studio pode vir com algumas linhas extras (comentários). Pode apagar e deixar como acima."
          },
          "exercicio": {
            "titulo": "Exercício — faça o programa dizer outra coisa",
            "texto": "Mude a mensagem do projeto OlaMundo, rode de novo e veja a sua frase na tela.",
            "passos": [
              "Troque o texto entre aspas por uma frase sua, por exemplo seu nome.",
              "Rode com Ctrl + F5 e confira.",
              "Faça o programa escrever 3 linhas diferentes, uma embaixo da outra."
            ],
            "pc": true
          },
          "dica": "Cada std::cout escreve uma frase. Quer 3 frases? Escreva 3 comandos, um por linha, cada um terminando com ;",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    std::cout << \"Olá! Eu sou a Ana.\" << std::endl;\n    std::cout << \"Estou aprendendo C++.\" << std::endl;\n    std::cout << \"Um dia vou criar meu jogo.\" << std::endl;\n    return 0;\n}",
            "nota": "Suas frases podem ser diferentes. O importante: 3 comandos std::cout, cada um com << antes do texto e ; no fim."
          },
          "flashcards": [
            {
              "p": "Para que serve #include <iostream>?",
              "r": "Traz as ferramentas para escrever na tela e ler do teclado."
            },
            {
              "p": "O que é a função main?",
              "r": "A porta de entrada: todo programa C++ começa a rodar por ela."
            },
            {
              "p": "O que faz std::cout << \"Oi\";?",
              "r": "Escreve Oi na tela."
            },
            {
              "p": "Para que serve o ; no fim da linha?",
              "r": "Diz ao C++ que o comando terminou."
            }
          ]
        },
        {
          "id": "1.4",
          "dia": 4,
          "titulo": "Erros do compilador: seus novos amigos",
          "minutos": 45,
          "objetivo": "Entender a diferença entre compilar e executar, e aprender a ler uma mensagem de erro.",
          "aprendi": "Você lê uma mensagem de erro, acha a linha com problema e corrige os erros mais comuns.",
          "blocos": [
            {
              "h": "Todo mundo erra o tempo todo",
              "t": "Programadores profissionais veem erros todos os dias. Errar não é sinal de que você é ruim: é o jeito de aprender. O compilador é como um professor chato que revisa o seu texto antes de entregar."
            },
            {
              "h": "Erro de compilação",
              "t": "Se o código tem algo errado de escrita (faltou ;, nome errado, aspa aberta), o compilador não consegue traduzir. O programa nem abre. Aparece uma janela de Lista de Erros com a descrição e o número da linha. Dê dois cliques no erro e o Visual Studio leva você até a linha."
            },
            {
              "h": "Como ler a mensagem",
              "t": "As mensagens vêm em inglês e parecem assustadoras. Procure só duas coisas: o número da linha e as palavras-chave. \"expected ';'\" significa \"esperava um ;\". \"'cout' is not a member of 'std'\" quase sempre significa que faltou o #include <iostream>. Quando o erro aparece na linha seguinte à que você acha que está errada, olhe a linha de CIMA: o ; que faltou estava lá."
            },
            {
              "h": "A regra de ouro: um erro por vez",
              "t": "Às vezes aparecem 20 erros de uma vez. Quase sempre só o primeiro é real e os outros são consequência dele. Corrija o primeiro, compile de novo e veja a lista diminuir."
            }
          ],
          "codigo": {
            "titulo": "Programa com 3 erros (para você achar)",
            "texto": "#include <iostream>\n\nint main() {\n    std::cout << \"Primeira linha\" << std::endl\n    std::cout << \"Segunda linha << std::endl;\n    std::cot << \"Terceira linha\" << std::endl;\n    return 0;\n}",
            "obs": "Exemplo propositalmente inválido. Tente compilar e identificar os três erros antes de consultar a solução."
          },
          "exercicio": {
            "titulo": "Exercício — caça aos erros",
            "texto": "Copie o programa com erros para o Visual Studio, tente compilar e corrija um erro de cada vez até o programa rodar.",
            "passos": [
              "Copie o código da lição para um projeto novo.",
              "Compile (Ctrl + Shift + B) e olhe a Lista de Erros.",
              "Corrija só o primeiro erro e compile de novo.",
              "Repita até o programa rodar e mostrar as 3 linhas."
            ],
            "pc": true
          },
          "dica": "Comece pelo erro mais acima na lista. Dê dois cliques nele para ir até a linha.",
          "solucao": {
            "titulo": "Programa corrigido",
            "texto": "#include <iostream>\n\nint main() {\n    std::cout << \"Primeira linha\" << std::endl;\n    std::cout << \"Segunda linha\" << std::endl;\n    std::cout << \"Terceira linha\" << std::endl;\n    return 0;\n}",
            "nota": "Foram 3 correções: o ; na linha 4, as aspas na linha 5 e cot virou cout na linha 6."
          },
          "flashcards": [
            {
              "p": "O que é um erro de compilação?",
              "r": "Algo errado na escrita do código; o compilador não consegue traduzir e o programa nem abre."
            },
            {
              "p": "Qual erro corrigir primeiro quando há muitos?",
              "r": "O primeiro da lista: os outros costumam ser consequência dele."
            },
            {
              "p": "\"expected ';'\" quer dizer o quê?",
              "r": "O compilador esperava um ponto e vírgula; olhe a linha de cima também."
            },
            {
              "p": "Como ir até a linha do erro no Visual Studio?",
              "r": "Dar dois cliques no erro na Lista de Erros."
            }
          ]
        },
        {
          "id": "1.5",
          "dia": 5,
          "titulo": "Várias linhas, comentários e caracteres especiais",
          "minutos": 45,
          "objetivo": "Escrever programas maiores, usar comentários e conhecer \\n, aspas dentro do texto e acentos.",
          "aprendi": "Você organiza um programa com comentários, pula linhas de duas formas e mostra texto com aspas.",
          "blocos": [
            {
              "h": "Comentários",
              "t": "Tudo depois de // até o fim da linha é ignorado pelo compilador. Use para explicar o que o código faz, para você no futuro. Também dá para comentar várias linhas com /* ... */. Um bom comentário explica o porquê, não repete o que o código já diz."
            },
            {
              "h": "Duas formas de pular linha",
              "t": "std::endl pula a linha. O \\n dentro do texto também pula. Então std::cout << \"A\\nB\"; escreve A e B em linhas separadas. A diferença técnica (o endl também \"descarrega\" a saída) não importa agora; as duas servem."
            },
            {
              "h": "Aspas dentro do texto",
              "t": "Se você quer escrever uma frase que tem aspas, coloque uma barra antes: \\\". Exemplo: \"Ela disse: \\\"oi\\\"\". A barra invertida avisa \"este caractere é do texto, não o fim dele\". O \t insere uma tabulação (a largura depende do terminal)."
            },
            {
              "h": "Acentos no console",
              "t": "Acentos podem depender da codificação do arquivo e do console. Salve em UTF-8; se necessário, use /utf-8 no MSVC e confira a configuração do terminal. Para os primeiros testes, mensagens sem acento também são válidas quando o enunciado não exige texto exato."
            }
          ],
          "codigo": {
            "titulo": "Programa com comentários e caracteres especiais",
            "texto": "#include <iostream>\n\nint main() {\n    // Título do jogo\n    std::cout << \"=== MEU JOGO ===\" << std::endl;\n\n    /* Menu inicial:\n       duas linhas em um único cout */\n    std::cout << \"1 - Jogar\\n2 - Sair\" << std::endl;\n\n    std::cout << \"Dica: digite \\\"1\\\" para começar.\" << std::endl;\n    return 0;\n}",
            "obs": "Perceba como \\n deixa duas opções do menu em um único comando."
          },
          "exercicio": {
            "titulo": "Exercício — menu de jogo",
            "texto": "Faça um programa que mostre um menu de jogo com título, 3 opções numeradas e uma frase de dica com aspas.",
            "passos": [
              "Escreva um comentário acima de cada parte.",
              "Mostre o título do jogo.",
              "Mostre 3 opções, uma por linha.",
              "Mostre uma dica que contenha aspas no meio da frase."
            ],
            "pc": true
          },
          "dica": "Use \\\" para as aspas dentro do texto e \\n (ou vários cout) para as opções.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    // Título\n    std::cout << \"=== AVENTURA ===\" << std::endl;\n\n    // Opções\n    std::cout << \"1 - Novo jogo\" << std::endl;\n    std::cout << \"2 - Continuar\" << std::endl;\n    std::cout << \"3 - Sair\" << std::endl;\n\n    // Dica\n    std::cout << \"Dica: digite \\\"1\\\" para começar.\" << std::endl;\n    return 0;\n}",
            "nota": "Qualquer menu com título, 3 opções e a dica com aspas está certo."
          },
          "flashcards": [
            {
              "p": "Como se escreve um comentário de uma linha?",
              "r": "Com // — tudo depois dele é ignorado."
            },
            {
              "p": "O que o \\n faz dentro de um texto?",
              "r": "Pula para a próxima linha."
            },
            {
              "p": "Como escrever aspas dentro de um texto?",
              "r": "Com uma barra antes: \\\""
            },
            {
              "p": "Para que servem os comentários?",
              "r": "Para explicar o código a quem for ler depois, inclusive você."
            }
          ]
        }
      ]
    },
    {
      "n": 2,
      "titulo": "Variáveis e tipos",
      "subtitulo": "Guardar informação: números, letras e frases",
      "objetivo": "No fim desta semana você guarda informações em variáveis, lê dados do teclado, faz contas e entende a diferença entre inteiro, decimal, texto e verdadeiro/falso.",
      "erros": [
        "Usar uma variável sem declarar o tipo. Em C++ você precisa dizer o tipo: int vida = 100;",
        "Esquecer que a divisão de dois inteiros descarta a parte decimal: 7 / 2 dá 3, não 3.5.",
        "Misturar = (guardar um valor) com == (comparar dois valores).",
        "Usar uma variável sem dar valor inicial: ela fica com lixo da memória. Sempre inicie: int pontos = 0;",
        "Esquecer o std:: antes de string: o tipo certo é std::string, e precisa do #include <string>."
      ],
      "quiz": [
        {
          "p": "O que é uma variável?",
          "op": [
            "Um tipo de laço",
            "Um comentário",
            "Um espaço com nome que guarda um valor",
            "Um erro de digitação"
          ],
          "certa": 2,
          "exp": "Uma variável é como uma caixa com etiqueta: o nome é a etiqueta e o valor é o que está dentro."
        },
        {
          "p": "Qual tipo guarda 3.14?",
          "op": [
            "char",
            "float ou double",
            "int",
            "bool"
          ],
          "certa": 1,
          "exp": "int só guarda números inteiros. Para decimais use float ou double."
        },
        {
          "p": "O que 7 / 2 resulta quando os dois são int?",
          "op": [
            "3",
            "3.5",
            "4",
            "2"
          ],
          "certa": 0,
          "exp": "Divisão de inteiros descarta a parte decimal. 7 / 2 = 3. Para 3.5 pelo menos um deles precisa ser decimal (7.0 / 2)."
        },
        {
          "p": "Qual linha declara corretamente a vida do jogador?",
          "op": [
            "vida int = 100;",
            "int vida == 100;",
            "int = vida 100;",
            "int vida = 100;"
          ],
          "certa": 3,
          "exp": "A ordem é: tipo, nome, = valor e ;."
        },
        {
          "p": "O que o operador % faz?",
          "op": [
            "Divide",
            "Multiplica por 100",
            "Dá o resto da divisão",
            "Calcula porcentagem"
          ],
          "certa": 2,
          "exp": "% é o resto da divisão. 10 % 3 dá 1. É muito usado em jogos (ex.: saber se um número é par)."
        },
        {
          "p": "Qual o resultado de -7 % 2?",
          "op": [
            "3",
            "-1",
            "1",
            "0"
          ],
          "certa": 1,
          "exp": "O resto tem o sinal do dividendo."
        },
        {
          "p": "Qual expressão calcula corretamente a fração de vida 30/120?",
          "op": [
            "30.0 / 120",
            "30 / 120",
            "30 % 120",
            "120 / 30"
          ],
          "certa": 0,
          "exp": "Um operando de ponto flutuante evita divisão inteira."
        },
        {
          "p": "O que ignore() sem argumentos descarta?",
          "op": [
            "Toda a linha sempre",
            "Todo o arquivo",
            "A variável",
            "Até um caractere"
          ],
          "certa": 3,
          "exp": "O limite padrão é um caractere."
        }
      ],
      "mini": {
        "titulo": "Mini projeto da Semana 2 — Ficha de personagem",
        "descricao": "O programa pergunta o nome e o nível do personagem, calcula vida e ataque e mostra a ficha completa.",
        "passos": [
          "Pergunte o nome com std::getline.",
          "Pergunte o nível com std::cin.",
          "Calcule a vida (nível vezes 10) e o ataque (nível mais 5).",
          "Mostre a ficha completa formatada.",
          "Desafio: calcule também quantos pontos faltam para o próximo nível."
        ],
        "pc": true,
        "desafio": "Crie uma variável para a taxa de crítico (decimal) e mostre o dano total com ela."
      },
      "licoes": [
        {
          "id": "2.1",
          "dia": 1,
          "titulo": "Variáveis: caixas com nome",
          "minutos": 45,
          "objetivo": "Criar variáveis inteiras e decimais, dar valor e mostrar na tela.",
          "aprendi": "Você declara variáveis int, float e double, muda o valor delas e mostra o conteúdo com cout.",
          "blocos": [
            {
              "h": "A caixa com etiqueta",
              "t": "Uma variável guarda um valor na memória. Ela tem três coisas: um tipo (o que pode guardar), um nome (a etiqueta) e um valor (o conteúdo). Em jogos tudo é variável: vida, pontos, posição, velocidade."
            },
            {
              "h": "Declarar e dar valor",
              "t": "int vida = 100; significa: crie uma caixa para número inteiro, chame de vida e coloque 100 nela. Depois você pode mudar: vida = 80; (sem repetir o int). O = em programação não é igualdade: significa \"guarde isto aí\"."
            },
            {
              "h": "Inteiro ou decimal",
              "t": "int guarda números inteiros (100, -5, 0). float e double guardam decimais (3.14). O double é mais preciso; o float é menor e muito usado em jogos (na Unreal, você verá float o tempo todo). Em float, escreve-se 3.5f com um f no fim."
            },
            {
              "h": "Mostrando variáveis",
              "t": "Para mostrar uma variável, coloque ela depois do << sem aspas: std::cout << vida << std::endl; Você pode misturar texto e variável: std::cout << \"Vida: \" << vida << std::endl; Aspas = texto literal; sem aspas = o valor da variável."
            },
            {
              "h": "Inicialize antes de usar",
              "t": "int vida{}; inicia vida em zero; int vida = 100; inicia em 100. Uma variável local int vida; sem inicializador não possui um valor que possa ser lido com segurança. float e double representam números em ponto flutuante com precisão finita."
            }
          ],
          "codigo": {
            "titulo": "Variáveis básicas",
            "texto": "#include <iostream>\n\nint main() {\n    int vida = 100;\n    float velocidade = 5.5f;\n    double pi = 3.14159;\n\n    std::cout << \"Vida: \" << vida << std::endl;\n    vida = 80;\n    std::cout << \"Vida agora: \" << vida << std::endl;\n    std::cout << \"Velocidade: \" << velocidade << std::endl;\n    std::cout << \"Pi: \" << pi << std::endl;\n    return 0;\n}",
            "obs": "Perceba: o int só aparece quando a variável é criada. Para mudar, use só o nome."
          },
          "exercicio": {
            "titulo": "Exercício — status do personagem",
            "texto": "Crie variáveis para o status de um personagem e mostre todas na tela.",
            "passos": [
              "Crie int para vida e para nivel.",
              "Crie um float para a velocidade.",
              "Mostre cada uma com uma frase, por exemplo: \"Vida: 100\".",
              "Mude o valor da vida depois de mostrar e mostre de novo."
            ],
            "pc": true
          },
          "dica": "Tipo, nome, = valor, ;. E para mostrar, o nome da variável vai sem aspas.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    int vida = 100;\n    int nivel = 1;\n    float velocidade = 4.5f;\n\n    std::cout << \"Vida: \" << vida << std::endl;\n    std::cout << \"Nivel: \" << nivel << std::endl;\n    std::cout << \"Velocidade: \" << velocidade << std::endl;\n\n    vida = 70;\n    std::cout << \"Depois do dano: \" << vida << std::endl;\n    return 0;\n}",
            "nota": "Nomes de variável sem acento e sem espaço: nivel, não nível."
          },
          "flashcards": [
            {
              "p": "O que é uma variável?",
              "r": "Um espaço na memória com nome, tipo e valor."
            },
            {
              "p": "O que faz int vida = 100;?",
              "r": "Cria uma variável inteira chamada vida com o valor 100."
            },
            {
              "p": "Qual a diferença entre int e float?",
              "r": "int guarda inteiros; float guarda números com casas decimais."
            },
            {
              "p": "Como mostrar o valor de uma variável?",
              "r": "std::cout << nome; — sem aspas em volta do nome."
            }
          ]
        },
        {
          "id": "2.2",
          "dia": 2,
          "titulo": "bool, char e std::string",
          "minutos": 50,
          "objetivo": "Conhecer os tipos de verdadeiro/falso, letra e texto.",
          "aprendi": "Você usa bool, char e std::string e sabe qual tipo escolher para cada informação.",
          "blocos": [
            {
              "h": "bool: verdadeiro ou falso",
              "t": "bool guarda só duas coisas: true (verdadeiro) ou false (falso). Perfeito para perguntas de sim/não: bool estaVivo = true; bool temChave = false; O cout mostra 1 para true e 0 para false. Por padrão, cout mostra 1 ou 0; std::boolalpha altera a apresentação para true ou false."
            },
            {
              "h": "char: uma letra só",
              "t": "char armazena uma unidade de caractere (um byte); use caracteres simples entre aspas SIMPLES: char classe = 'M'; Aspas simples = literal de caractere, como 'M'. Aspas duplas = literal de texto. Letras acentuadas em UTF-8 podem ocupar mais de um byte."
            },
            {
              "h": "std::string: texto",
              "t": "Para frases e nomes, use std::string, entre aspas duplas. Precisa do #include <string> no topo. std::string nome = \"Lia\"; Você pode juntar textos com +: nome + \" venceu\"."
            },
            {
              "h": "Escolhendo o tipo",
              "t": "Pergunte: o que vou guardar? Quantidade inteira = int. Medida com vírgula = float. Sim/não = bool. Uma letra ASCII simples = char. Nome ou frase = std::string. Escolher o tipo certo é metade do trabalho."
            }
          ],
          "codigo": {
            "titulo": "Quatro tipos juntos",
            "texto": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nome = \"Lia\";\n    char classe = 'M';\n    bool estaVivo = true;\n    int pontos = 250;\n\n    std::cout << nome << \" (classe \" << classe << \")\" << std::endl;\n    std::cout << \"Vivo? \" << estaVivo << std::endl;\n    std::cout << nome + \" tem \" << pontos << \" pontos\" << std::endl;\n    return 0;\n}",
            "obs": "O resultado de estaVivo aparece como 1. É assim que o C++ mostra true."
          },
          "exercicio": {
            "titulo": "Exercício — inimigo do jogo",
            "texto": "Descreva um inimigo usando os 4 tipos de variável.",
            "passos": [
              "Um std::string para o nome do inimigo.",
              "Um char para a inicial do nome.",
              "Um bool para saber se é chefe.",
              "Um int para a vida. Mostre tudo na tela."
            ],
            "pc": true
          },
          "dica": "Letra única usa aspas simples ('G'); o nome do inimigo usa aspas duplas.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nome = \"Goblin\";\n    char inicial = 'G';\n    bool ehChefe = false;\n    int vida = 30;\n\n    std::cout << \"Inimigo: \" << nome << std::endl;\n    std::cout << \"Inicial: \" << inicial << std::endl;\n    std::cout << \"Chefe? \" << ehChefe << std::endl;\n    std::cout << \"Vida: \" << vida << std::endl;\n    return 0;\n}",
            "nota": "Se esquecer o #include <string>, alguns compiladores reclamam e outros não: sempre inclua."
          },
          "flashcards": [
            {
              "p": "Que valores um bool aceita?",
              "r": "true ou false."
            },
            {
              "p": "Aspas simples ou duplas para um char?",
              "r": "Simples: 'A'."
            },
            {
              "p": "Qual tipo guarda um nome ou frase?",
              "r": "std::string (com #include <string>)."
            },
            {
              "p": "O que o cout mostra para um bool verdadeiro?",
              "r": "O número 1 (e 0 para falso)."
            }
          ]
        },
        {
          "id": "2.3",
          "dia": 3,
          "titulo": "Lendo do teclado: cin e getline",
          "minutos": 50,
          "objetivo": "Fazer o programa perguntar e guardar a resposta da pessoa.",
          "aprendi": "Você lê números com std::cin e textos com std::getline.",
          "blocos": [
            {
              "h": "Programa que conversa",
              "t": "Até agora o programa só falava. Para ouvir, use std::cin. Ele espera a pessoa digitar e guarda o valor numa variável: std::cin >> idade; Repare que a seta aponta para o outro lado: cout << envia para a tela, cin >> recebe do teclado."
            },
            {
              "h": "Sempre com uma pergunta antes",
              "t": "A pessoa precisa saber o que digitar. Primeiro mostre uma pergunta com cout, depois leia com cin. A variável já precisa existir antes (declarada)."
            },
            {
              "h": "Lendo texto com espaços",
              "t": "O cin >> para de ler no primeiro espaço: \"Maria Clara\" viraria só \"Maria\". Para ler a linha inteira, use std::getline(std::cin, nome); Precisa do #include <string>."
            },
            {
              "h": "A pegadinha do Enter",
              "t": "Depois de cin >> numero, podem sobrar espaços e a quebra de linha. ignore() sem argumentos descarta no máximo um caractere. Para descartar até o fim da linha, use std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n'); com #include <limits>. Faça isso só após uma leitura bem-sucedida. Se cin falhar, encerre com aviso ou use clear() antes de descartar a linha e tentar novamente (laços na semana 4)."
            },
            {
              "h": "Primeiro contato com validação",
              "t": "if (!(std::cin >> nivel)) verifica se a leitura falhou. Ainda vamos estudar if na semana 3; por enquanto, use esse padrão para não usar um valor inválido. O operador >> aceita prefixos numéricos, por exemplo 12abc pode ler 12; validar uma linha inteira exige uma etapa adicional."
            },
            {
              "h": "Revisão para as próximas semanas",
              "t": "Se a leitura falhar, não use o valor como se fosse válido. Em um laço de menu, limpe o estado com std::cin.clear() e descarte a linha com std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n') (inclua <limits>), ou encerre de modo controlado. Em EOF, encerre em vez de tentar ler indefinidamente."
            }
          ],
          "codigo": {
            "titulo": "Perguntando e respondendo",
            "texto": "#include <iostream>\n#include <string>\n#include <limits>\n\nint main() {\n    int idade{};\n    std::cout << \"Qual a sua idade? \";\n    if (!(std::cin >> idade)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');\n\n    std::string nome;\n    std::cout << \"Qual o seu nome? \";\n    if (!std::getline(std::cin, nome)) {\n        std::cout << \"Nome invalido.\\n\";\n        return 1;\n    }\n\n    std::cout << \"Oi, \" << nome << \"! Idade: \" << idade << std::endl;\n    return 0;\n}",
            "obs": "ignore com limite máximo descarta até a quebra de linha. O if é uma prévia da semana 3."
          },
          "exercicio": {
            "titulo": "Exercício — cadastro de jogador",
            "texto": "Faça o programa perguntar o nome do jogador e o nível dele e mostrar uma mensagem de boas-vindas.",
            "passos": [
              "Pergunte o nível e leia com std::cin.",
              "Verifique se a leitura funcionou e descarte o restante da linha com ignore e <limits>.",
              "Pergunte o nome e leia com std::getline.",
              "Mostre: Bem-vindo, NOME! Você está no nível N."
            ],
            "pc": true
          },
          "dica": "Se o nome sair vazio, confira a quebra de linha pendente. Use ignore com limite máximo após a leitura bem-sucedida.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n#include <string>\n#include <limits>\n\nint main() {\n    int nivel{};\n    std::cout << \"Nivel: \";\n    if (!(std::cin >> nivel)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');\n\n    std::string nome;\n    std::cout << \"Nome: \";\n    if (!std::getline(std::cin, nome)) {\n        std::cout << \"Nome invalido.\\n\";\n        return 1;\n    }\n\n    std::cout << \"Bem-vindo, \" << nome << \"! Voce esta no nivel \" << nivel << \".\" << std::endl;\n    return 0;\n}",
            "nota": "Trocando a ordem (nome primeiro, número depois) nem precisaria do ignore."
          },
          "flashcards": [
            {
              "p": "Como ler um número do teclado?",
              "r": "std::cin >> variavel;"
            },
            {
              "p": "Como ler um texto com espaços?",
              "r": "std::getline(std::cin, variavel);"
            },
            {
              "p": "Qual a seta do cin e qual a do cout?",
              "r": "cin usa >> (recebe); cout usa << (envia)."
            },
            {
              "p": "Para que serve std::cin.ignore()?",
              "r": "Sem argumentos descarta no máximo um caractere; com limite máximo e delimitador de nova linha, descarta o restante da linha."
            }
          ]
        },
        {
          "id": "2.4",
          "dia": 4,
          "titulo": "Fazendo contas",
          "minutos": 45,
          "objetivo": "Usar +, -, *, /, % e entender a divisão de inteiros.",
          "aprendi": "Você faz contas com variáveis, usa o resto da divisão e evita a pegadinha da divisão inteira.",
          "blocos": [
            {
              "h": "Os operadores",
              "t": "+ soma, - subtrai, * multiplica, / divide, % dá o resto da divisão. Dá para guardar o resultado numa variável: int total = a + b; E há atalhos: pontos += 10; é o mesmo que pontos = pontos + 10; Também existem -=, *= e /=. E pontos++ soma 1."
            },
            {
              "h": "Ordem das contas",
              "t": "Como na escola: multiplicação e divisão antes de soma e subtração. Use parênteses para mandar: (2 + 3) * 4 dá 20; 2 + 3 * 4 dá 14."
            },
            {
              "h": "A pegadinha: divisão de inteiros",
              "t": "Quando os dois lados são int, o resultado é int e a parte decimal some: 7 / 2 dá 3. Para ter 3.5, pelo menos um lado precisa ser decimal: 7.0 / 2 ou usar float. Isso causa muito bug em jogos (barras de vida que ficam zeradas, por exemplo)."
            },
            {
              "h": "O resto (%)",
              "t": "10 % 3 dá 1, porque 10 = 3 × 3 + 1. Parece estranho, mas é muito útil: numero % 2 é 0 se for par e diferente de 0 se for ímpar (por exemplo, -3 % 2 é -1); e serve para fazer coisas acontecerem a cada N vezes."
            },
            {
              "h": "Limites das operações",
              "t": "Divisão inteira trunca em direção a zero: -7 / 2 resulta em -3. O resto tem o sinal do dividendo: -7 % 2 resulta em -1. Nunca divida inteiros por zero. Para uma porcentagem, confirme também que o máximo é positivo."
            }
          ],
          "codigo": {
            "titulo": "Contas e a divisão inteira",
            "texto": "#include <iostream>\n\nint main() {\n    int pontos = 100;\n    pontos += 25;\n    std::cout << \"Pontos: \" << pontos << std::endl;\n\n    std::cout << 7 / 2 << std::endl;      // 3\n    std::cout << 7.0 / 2 << std::endl;    // 3.5\n    std::cout << 10 % 3 << std::endl;     // 1\n\n    float vida = 30;\n    float vidaMax = 120;\n    std::cout << vida / vidaMax * 100 << \"%\" << std::endl;\n    return 0;\n}",
            "obs": "Na barra de vida, se vida e vidaMax fossem int, a conta daria 0. Por isso são float."
          },
          "exercicio": {
            "titulo": "Exercício — loja do jogo",
            "texto": "Calcule o preço total de uma compra e o troco, usando variáveis.",
            "passos": [
              "Crie o preço de uma poção (int) e a quantidade comprada.",
              "Calcule o total.",
              "Crie uma variável com o dinheiro que a pessoa tem e calcule o troco.",
              "Calcule a média de dois valores com decimal e mostre."
            ],
            "pc": true
          },
          "dica": "Para a média, divida a soma por 2.0 (decimal), não por 2.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    int preco = 15;\n    int quantidade = 4;\n    int total = preco * quantidade;\n    int dinheiro = 100;\n    int troco = dinheiro - total;\n\n    std::cout << \"Total: \" << total << std::endl;\n    std::cout << \"Troco: \" << troco << std::endl;\n\n    float a = 7;\n    float b = 8;\n    std::cout << \"Media: \" << (a + b) / 2 << std::endl;\n    return 0;\n}",
            "nota": "Com a e b float, a divisão já fica decimal."
          },
          "flashcards": [
            {
              "p": "O que faz o operador %?",
              "r": "Dá o resto da divisão."
            },
            {
              "p": "Quanto é 7 / 2 com dois int?",
              "r": "3 — a parte decimal é descartada."
            },
            {
              "p": "O que faz pontos += 10;?",
              "r": "Soma 10 à variável pontos."
            },
            {
              "p": "Como obter 3.5 de 7 dividido por 2?",
              "r": "Usar pelo menos um número decimal: 7.0 / 2."
            }
          ]
        },
        {
          "id": "2.5",
          "dia": 5,
          "titulo": "Conversão de tipos, const e auto",
          "minutos": 45,
          "objetivo": "Converter entre tipos com static_cast e usar const e auto.",
          "aprendi": "Você usa conversões explícitas, identifica possível perda de precisão, protege valores com const e utiliza auto com cuidado.",
          "blocos": [
            {
              "h": "Conversão (cast)",
              "t": "Às vezes você tem um int e precisa de um float. Uma conversão explícita é static_cast<float>(valor). Ela pode perder precisão em valores grandes; não valida limites. Exemplo: static_cast<float>(vida) / vidaMax dá o decimal certo mesmo com os dois int. É assim que você vai ver na Unreal."
            },
            {
              "h": "const: valores que não mudam",
              "t": "Se um valor nunca deve mudar, marque como const: const int VIDA_MAXIMA = 100; Se alguém tentar mudar, o compilador avisa. Você protege o seu código de erros bobos. Convenção: constantes em MAIÚSCULAS."
            },
            {
              "h": "auto: o compilador descobre o tipo",
              "t": "Com auto, o compilador descobre o tipo pelo valor: auto pontos = 10; vira int. Parece cômodo, mas para quem está começando é melhor escrever o tipo, pois você aprende e enxerga o que está acontecendo. Use auto quando for óbvio ou quando o tipo for enorme."
            },
            {
              "h": "Nomes bons",
              "t": "Nome de variável deve dizer o que ela guarda: vidaAtual é melhor que v. Sem espaços, sem acento, sem começar com número. Minúsculas e maiúsculas são diferentes: Vida e vida são variáveis diferentes."
            }
          ],
          "codigo": {
            "titulo": "Cast, const e auto",
            "texto": "#include <iostream>\n\nint main() {\n    const int VIDA_MAXIMA = 120;\n    int vidaAtual = 30;\n\n    float porcentagem = static_cast<float>(vidaAtual) / VIDA_MAXIMA * 100;\n    std::cout << porcentagem << \"%\" << std::endl;\n\n    auto bonus = 2.5f;   // float\n    std::cout << \"Bonus: \" << bonus << std::endl;\n    return 0;\n}",
            "obs": "Tente fazer VIDA_MAXIMA = 50; e veja o erro do compilador."
          },
          "exercicio": {
            "titulo": "Exercício — barra de vida",
            "texto": "Calcule a porcentagem de vida de um personagem de forma correta.",
            "passos": [
              "Crie uma constante para a vida máxima.",
              "Crie a vida atual como int.",
              "Calcule a porcentagem com static_cast<float>.",
              "Mostre o resultado com o símbolo %."
            ],
            "pc": true
          },
          "dica": "Converta só um dos lados com static_cast<float>(...); o outro vira decimal sozinho.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    const int VIDA_MAX = 200;\n    int vida = 50;\n\n    float pct = static_cast<float>(vida) / VIDA_MAX * 100;\n    std::cout << \"Vida: \" << pct << \"%\" << std::endl;\n    return 0;\n}",
            "nota": "O resultado deve ser 25%. Sem o static_cast, daria 0%."
          },
          "flashcards": [
            {
              "p": "Como converter um int para float com segurança?",
              "r": "static_cast<float>(valor)"
            },
            {
              "p": "Para que serve const?",
              "r": "Para marcar um valor que não pode ser mudado."
            },
            {
              "p": "O que o auto faz?",
              "r": "Deixa o compilador descobrir o tipo pelo valor."
            },
            {
              "p": "Vida e vida são a mesma variável?",
              "r": "Não: maiúsculas e minúsculas são diferentes em C++."
            }
          ]
        }
      ]
    },
    {
      "n": 3,
      "titulo": "Decisões",
      "subtitulo": "Fazer o programa escolher o que fazer",
      "objetivo": "No fim desta semana seu programa toma decisões: compara valores, combina condições e escolhe caminhos diferentes com if, else e switch.",
      "erros": [
        "Usar = no lugar de == na comparação. if (vida = 0) guarda 0 em vida; o certo é if (vida == 0).",
        "Esquecer os parênteses em volta da condição: o if sempre precisa de if (condicao).",
        "Colocar ; logo depois do if (...). Isso encerra o if e o bloco abaixo roda sempre.",
        "Esquecer o break no switch: sem ele, o código \"cai\" para o próximo case.",
        "Misturar && (e) com || (ou) sem parênteses. Use parênteses quando combinar vários."
      ],
      "quiz": [
        {
          "p": "Qual operador compara se dois valores são iguais?",
          "op": [
            "!",
            "==",
            "=",
            "=>"
          ],
          "certa": 1,
          "exp": "== compara. Um = só guarda um valor. Confundir os dois é o erro mais comum de quem começa."
        },
        {
          "p": "O que if (a > 5 && b > 5) exige?",
          "op": [
            "Os dois serem maiores que 5",
            "Pelo menos um ser maior que 5",
            "Os dois serem iguais",
            "Nenhum ser maior que 5"
          ],
          "certa": 0,
          "exp": "&& significa E: as duas condições precisam ser verdadeiras."
        },
        {
          "p": "Quando o else roda?",
          "op": [
            "Sempre",
            "Quando a condição do if é verdadeira",
            "Nunca",
            "Quando a condição do if é falsa"
          ],
          "certa": 3,
          "exp": "O else é o caminho alternativo: roda só quando o if não foi satisfeito."
        },
        {
          "p": "O que ! faz em !estaVivo?",
          "op": [
            "Comenta a linha",
            "Cria uma variável",
            "Inverte o valor: true vira false",
            "Multiplica"
          ],
          "certa": 2,
          "exp": "! é o NÃO. Se estaVivo é true, !estaVivo é false."
        },
        {
          "p": "Para que serve o break em um case?",
          "op": [
            "Volta ao início",
            "Impede de continuar para o próximo case",
            "Encerra o programa",
            "Apaga a variável"
          ],
          "certa": 1,
          "exp": "Sem break, o C++ continua executando os cases seguintes. Quase sempre você quer o break."
        },
        {
          "p": "Se o jogador tem 0 de vida, qual condição detecta a derrota?",
          "op": [
            "vida <= 0",
            "vida > 0",
            "vida = 100",
            "vida != 0"
          ],
          "certa": 0,
          "exp": "A regra inclui zero e valores negativos."
        },
        {
          "p": "O que deve ser verificado antes de usar um número lido por cin?",
          "op": [
            "A cor da interface",
            "Se a GPU está ligada",
            "Se o número está em uma string",
            "Se a leitura funcionou e o valor está na faixa esperada"
          ],
          "certa": 3,
          "exp": "Estado do fluxo e validade do valor são verificações distintas."
        },
        {
          "p": "Qual é o resultado de um if com condição falsa e sem else?",
          "op": [
            "O corpo roda duas vezes",
            "O compilador falha",
            "O corpo é pulado",
            "O programa encerra sempre"
          ],
          "certa": 2,
          "exp": "O corpo só executa se a condição for verdadeira."
        }
      ],
      "mini": {
        "titulo": "Mini projeto da Semana 3 — Aventura de texto: a porta misteriosa",
        "descricao": "Um mini jogo de escolhas: a pessoa chega a duas portas, escolhe uma, e dependendo da escolha (e de ter ou não uma chave) acontecem coisas diferentes. Termina com vitória ou derrota.",
        "passos": [
          "Pergunte qual porta (1 ou 2) a pessoa escolhe.",
          "Pergunte se ela tem a chave (1 = sim, 2 = não).",
          "Use if/else para decidir o que acontece em cada combinação.",
          "Use switch para um menu final.",
          "Valide se cada leitura funcionou e se as opções estão entre 1 e 2."
        ],
        "pc": true,
        "desafio": "Adicione uma variável de vida e faça uma das portas tirar vida; se chegar a 0, o jogo acaba."
      },
      "licoes": [
        {
          "id": "3.1",
          "dia": 1,
          "titulo": "if e else: o programa escolhe",
          "minutos": 45,
          "objetivo": "Usar if e else para o programa seguir caminhos diferentes.",
          "aprendi": "Você escreve um if com else e entende quando cada bloco roda.",
          "blocos": [
            {
              "h": "Uma pergunta, dois caminhos",
              "t": "O if testa uma condição. Se for verdadeira, roda o bloco entre chaves. O else roda se for falsa. É a base de qualquer jogo: se a vida chegou a zero, game over; senão, continua."
            },
            {
              "h": "Como se escreve",
              "t": "if (condicao) { ... } else { ... } A condição vai entre parênteses. Use chaves para os blocos. Um ; imediatamente após if (condicao) cria uma instrução vazia, normalmente um bug. O else é opcional."
            },
            {
              "h": "Comparações",
              "t": "== igual, != diferente, > maior, < menor, >= maior ou igual, <= menor ou igual. O resultado de uma comparação é um bool: true ou false. Por isso você pode até guardar numa variável: bool morreu = vida <= 0;"
            },
            {
              "h": "Cuidado: = não é ==",
              "t": "if (vida == 0) compara. if (vida = 0) guarda 0 na vida e quase sempre é um bug. Alguns compiladores avisam, outros não. Leia sempre duas vezes seus ifs."
            }
          ],
          "codigo": {
            "titulo": "Vivo ou game over",
            "texto": "#include <iostream>\n\nint main() {\n    int vida = 0;\n    std::cout << \"Vida: \" << vida << std::endl;\n\n    if (vida > 0) {\n        std::cout << \"Continue lutando!\" << std::endl;\n    } else {\n        std::cout << \"GAME OVER\" << std::endl;\n    }\n    return 0;\n}",
            "obs": "Mude a vida para 50 e rode de novo: o outro caminho aparece."
          },
          "exercicio": {
            "titulo": "Exercício — pode entrar?",
            "texto": "Peça a idade e diga se a pessoa pode jogar um jogo de 12 anos ou mais.",
            "passos": [
              "Leia a idade com std::cin.",
              "Use if para testar se idade >= 12.",
              "Mostre uma mensagem em cada caminho (pode / não pode).",
              "Teste com 11, 12 e 30."
            ],
            "pc": true
          },
          "dica": "A comparação \"maior ou igual\" é >= (dois símbolos, nessa ordem).",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    int idade{};\n    std::cout << \"Idade: \";\n    if (!(std::cin >> idade)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n\n    if (idade >= 12) {\n        std::cout << \"Pode jogar!\" << std::endl;\n    } else {\n        std::cout << \"Ainda nao pode.\" << std::endl;\n    }\n    return 0;\n}",
            "nota": "Com 12 deve aparecer \"Pode jogar!\" — é por isso que usamos >= e não >."
          },
          "flashcards": [
            {
              "p": "O que o if faz?",
              "r": "Roda um bloco só se a condição for verdadeira."
            },
            {
              "p": "Quando o else roda?",
              "r": "Quando a condição do if é falsa."
            },
            {
              "p": "Qual a diferença entre = e ==?",
              "r": "= guarda um valor; == compara dois valores."
            },
            {
              "p": "Como se escreve \"diferente de\"?",
              "r": "!="
            }
          ]
        },
        {
          "id": "3.2",
          "dia": 2,
          "titulo": "E, OU, NÃO: combinando condições",
          "minutos": 50,
          "objetivo": "Combinar condições com &&, || e !.",
          "aprendi": "Você escreve condições com mais de uma parte e entende a tabela verdade básica.",
          "blocos": [
            {
              "h": "E (&&)",
              "t": "&& exige que as DUAS condições sejam verdadeiras. if (temChave && portaFechada) só entra se tiver a chave E a porta estiver fechada."
            },
            {
              "h": "OU (||)",
              "t": "|| basta UMA ser verdadeira. if (vida <= 0 || tempoAcabou) termina o jogo se morreu OU se o tempo acabou. Para digitar |, use a tecla com a barra vertical (Shift + \\ no teclado ABNT)."
            },
            {
              "h": "NÃO (!)",
              "t": "! inverte: !estaVivo é verdadeiro quando estaVivo é falso. Muito usado para ler como frase: if (!temChave) { \"Você precisa de uma chave\" }."
            },
            {
              "h": "Parênteses para não se perder",
              "t": "Quando misturar && e ||, use parênteses para deixar claro. && é resolvido antes de ||, como multiplicação antes de soma. (a || b) && c é diferente de a || (b && c). Na dúvida, parênteses."
            }
          ],
          "codigo": {
            "titulo": "Porta com chave",
            "texto": "#include <iostream>\n\nint main() {\n    bool temChave = true;\n    int nivel = 3;\n\n    if (temChave && nivel >= 5) {\n        std::cout << \"Entrou na sala secreta\" << std::endl;\n    } else if (temChave || nivel >= 5) {\n        std::cout << \"Falta um requisito\" << std::endl;\n    } else {\n        std::cout << \"Volte mais tarde\" << std::endl;\n    }\n    return 0;\n}",
            "obs": "Com temChave verdadeiro e nível 3, o && falha e o || passa: aparece \"Falta um requisito\"."
          },
          "exercicio": {
            "titulo": "Exercício — pode usar o item?",
            "texto": "Um item só pode ser usado se o personagem tem nível 10 ou mais E tem mana suficiente. Faça o programa decidir.",
            "passos": [
              "Crie nivel, mana e o custo do item (por exemplo 20).",
              "Use if com && para verificar as duas coisas.",
              "Mostre mensagens diferentes quando falha por nível e quando falha por mana (use if/else if).",
              "Teste os 3 cenários."
            ],
            "pc": true
          },
          "dica": "Para a falha, teste primeiro o nível; só depois a mana, com else if.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    int nivel = 12;\n    int mana = 10;\n    const int CUSTO = 20;\n\n    if (nivel >= 10 && mana >= CUSTO) {\n        std::cout << \"Item usado!\" << std::endl;\n    } else if (nivel < 10) {\n        std::cout << \"Nivel muito baixo.\" << std::endl;\n    } else {\n        std::cout << \"Mana insuficiente.\" << std::endl;\n    }\n    return 0;\n}",
            "nota": "Mude os valores de cima para testar cada caminho."
          },
          "flashcards": [
            {
              "p": "O que && significa?",
              "r": "E: as duas condições precisam ser verdadeiras."
            },
            {
              "p": "O que || significa?",
              "r": "OU: basta uma condição ser verdadeira."
            },
            {
              "p": "O que ! faz?",
              "r": "Inverte o valor: true vira false e false vira true."
            },
            {
              "p": "Quando usar parênteses em condições?",
              "r": "Quando misturar && e ||, para deixar claro o que vem primeiro."
            }
          ]
        },
        {
          "id": "3.3",
          "dia": 3,
          "titulo": "else if: vários caminhos",
          "minutos": 45,
          "objetivo": "Escolher entre três ou mais caminhos com else if.",
          "aprendi": "Você encadeia else if e entende que a ordem das condições importa.",
          "blocos": [
            {
              "h": "Mais de dois caminhos",
              "t": "Nem toda decisão é sim/não. Nota de prova: A, B, C ou D. Para isso encadeie: if ... else if ... else if ... else. O C++ testa de cima para baixo e roda só o primeiro que for verdadeiro; o resto é ignorado."
            },
            {
              "h": "A ordem importa",
              "t": "Se você testa nota >= 5 antes de nota >= 9, uma nota 10 cairia no primeiro caminho e nunca chegaria ao segundo. Teste do mais específico para o mais geral (do maior para o menor, por exemplo)."
            },
            {
              "h": "O else final",
              "t": "O else no fim pega tudo que sobrou. É o seu \"plano B\". Ótimo para tratar valores inesperados."
            },
            {
              "h": "Em jogos",
              "t": "Chefes mudam de fase conforme a vida: acima de 70% fase 1, acima de 30% fase 2, senão fase 3 (fúria). Isso é um else if encadeado."
            }
          ],
          "codigo": {
            "titulo": "Fases do chefe",
            "texto": "#include <iostream>\n\nint main() {\n    int vidaChefe = 45;\n\n    if (vidaChefe > 70) {\n        std::cout << \"Fase 1: ataque normal\" << std::endl;\n    } else if (vidaChefe > 30) {\n        std::cout << \"Fase 2: ataque rapido\" << std::endl;\n    } else {\n        std::cout << \"Fase 3: furia!\" << std::endl;\n    }\n    return 0;\n}",
            "obs": "Mude vidaChefe para 90 e depois para 10 e confira cada fase."
          },
          "exercicio": {
            "titulo": "Exercício — conceito da nota",
            "texto": "Leia uma nota de 0 a 10 e mostre o conceito: A (9 ou mais), B (7 ou mais), C (5 ou mais), D (menos de 5).",
            "passos": [
              "Leia a nota com std::cin.",
              "Use if / else if / else.",
              "Teste com 10, 8, 6 e 2.",
              "Teste a nota exatamente 7 e confira."
            ],
            "pc": true
          },
          "dica": "Comece pela condição mais alta (>= 9) e vá descendo.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    int nota{};\n    std::cout << \"Nota (0 a 10): \";\n    if (!(std::cin >> nota)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n\n    if (nota < 0 || nota > 10) {\n        std::cout << \"Nota invalida.\\n\";\n        return 1;\n    }\n    if (nota >= 9) {\n        std::cout << \"A\" << std::endl;\n    } else if (nota >= 7) {\n        std::cout << \"B\" << std::endl;\n    } else if (nota >= 5) {\n        std::cout << \"C\" << std::endl;\n    } else {\n        std::cout << \"D\" << std::endl;\n    }\n    return 0;\n}",
            "nota": "Se começasse por nota >= 5, todo mundo viraria C."
          },
          "flashcards": [
            {
              "p": "Quantos blocos de um if/else if/else rodam?",
              "r": "Só um: o primeiro cuja condição for verdadeira."
            },
            {
              "p": "Em que ordem testar as condições?",
              "r": "Da mais específica para a mais geral."
            },
            {
              "p": "O que o else final pega?",
              "r": "Tudo o que as condições anteriores não pegaram."
            },
            {
              "p": "Dê um exemplo de else if em jogos.",
              "r": "Fases de um chefe conforme a vida dele."
            }
          ]
        },
        {
          "id": "3.4",
          "dia": 4,
          "titulo": "switch: menus e opções",
          "minutos": 45,
          "objetivo": "Usar switch para escolher entre várias opções fixas.",
          "aprendi": "Você escreve um switch com case, break e default.",
          "blocos": [
            {
              "h": "Quando usar switch",
              "t": "Quando você compara UMA variável com vários valores fixos (1, 2, 3 ou 'A', 'B'), o switch fica mais limpo do que vários else if. É o jeito natural de fazer menus de jogo."
            },
            {
              "h": "Como se escreve",
              "t": "switch (variavel) { case 1: ... break; case 2: ... break; default: ... } Cada case é um valor possível. O default roda se nenhum case bater. Aceita tipos integrais (como int, char, bool, long) e enumerações; não aceita std::string nem float diretamente."
            },
            {
              "h": "O break",
              "t": "O break encerra o switch (ou o laço mais interno em que aparece). Sem ele, o C++ continua executando os cases de baixo (isso se chama fall-through). Às vezes é de propósito, mas quase sempre é bug. Escreva o break por hábito."
            },
            {
              "h": "switch ou else if?",
              "t": "Valores exatos de uma variável: switch. Intervalos (vida > 70) ou condições combinadas: else if. Na Unreal você vai ver switch com enums o tempo todo (estado do inimigo, por exemplo)."
            }
          ],
          "codigo": {
            "titulo": "Menu principal",
            "texto": "#include <iostream>\n\nint main() {\n    int opcao{};\n    std::cout << \"1 - Jogar\\n2 - Opcoes\\n3 - Sair\\n> \";\n    if (!(std::cin >> opcao)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n\n    switch (opcao) {\n        case 1:\n            std::cout << \"Iniciando...\" << std::endl;\n            break;\n        case 2:\n            std::cout << \"Abrindo opcoes...\" << std::endl;\n            break;\n        case 3:\n            std::cout << \"Ate logo!\" << std::endl;\n            break;\n        default:\n            std::cout << \"Opcao invalida\" << std::endl;\n    }\n    return 0;\n}",
            "obs": "Tente tirar um break e veja duas mensagens aparecerem."
          },
          "exercicio": {
            "titulo": "Exercício — escolha a classe",
            "texto": "Mostre 3 classes (1 Guerreiro, 2 Mago, 3 Arqueiro) e, conforme a escolha, mostre uma descrição curta.",
            "passos": [
              "Mostre as opções e leia um int.",
              "Use switch com 3 cases.",
              "Use default para opção inválida.",
              "Não esqueça os break."
            ],
            "pc": true
          },
          "dica": "case 1: ... break; case 2: ... break; e assim por diante. O default vem por último.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    int classe{};\n    std::cout << \"1-Guerreiro 2-Mago 3-Arqueiro: \";\n    if (!(std::cin >> classe)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n\n    switch (classe) {\n        case 1:\n            std::cout << \"Forte e resistente.\" << std::endl;\n            break;\n        case 2:\n            std::cout << \"Poderoso a distancia.\" << std::endl;\n            break;\n        case 3:\n            std::cout << \"Rapido e preciso.\" << std::endl;\n            break;\n        default:\n            std::cout << \"Classe invalida.\" << std::endl;\n    }\n    return 0;\n}",
            "nota": "Uma boa prática é o default sempre existir."
          },
          "flashcards": [
            {
              "p": "Quando usar switch em vez de else if?",
              "r": "Quando compara uma variável com valores exatos."
            },
            {
              "p": "O que acontece sem break em um case?",
              "r": "O código continua nos cases de baixo (fall-through)."
            },
            {
              "p": "Para que serve o default?",
              "r": "Roda quando nenhum case combina."
            },
            {
              "p": "Um switch aceita std::string?",
              "r": "Não: aceita tipos integrais e enumerações."
            }
          ]
        },
        {
          "id": "3.5",
          "dia": 5,
          "titulo": "Juntando tudo: validando entradas",
          "minutos": 50,
          "objetivo": "Combinar leitura, contas e decisões em programas pequenos e validar o que a pessoa digita.",
          "aprendi": "Você escreve um programa com várias decisões e protege contra valores inválidos.",
          "blocos": [
            {
              "h": "Nunca confie no que a pessoa digita",
              "t": "Gente digita errado: idade negativa, opção 9 num menu de 3. O programa precisa checar antes de usar. Validar = verificar se o valor faz sentido e avisar se não."
            },
            {
              "h": "Um padrão que se repete",
              "t": "Ler > validar > usar. Se o valor é inválido, mostre um aviso e encerre (por enquanto, com return 1;). Mais adiante você vai aprender laços para perguntar de novo."
            },
            {
              "h": "Decisões dentro de decisões",
              "t": "Você pode colocar um if dentro de outro (aninhado). Útil, mas muito aninhamento fica ilegível. Se passar de 2 ou 3 níveis, tente combinar condições com && ou separar em partes."
            },
            {
              "h": "Marco do curso",
              "t": "Ao terminar esta semana você já escreve programas pequenos de verdade: lê dados, calcula e decide. Isso é a estrutura de qualquer jogo, só que em escala maior."
            },
            {
              "h": "Dois tipos de validação",
              "t": "Primeiro confira o estado da leitura, por exemplo if (!(std::cin >> idade)). Depois confira a faixa de valores. Entrada vazia, fim de arquivo, letras e números fora da faixa do tipo podem causar falha. Se quiser tentar novamente depois de uma falha recuperável, use std::cin.clear() e descarte a linha com ignore; não repita indefinidamente em EOF."
            }
          ],
          "codigo": {
            "titulo": "Validando a idade",
            "texto": "#include <iostream>\n\nint main() {\n    int idade{};\n    std::cout << \"Idade: \";\n    if (!(std::cin >> idade)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n\n    if (idade < 0 || idade > 120) {\n        std::cout << \"Idade invalida.\" << std::endl;\n        return 1;\n    }\n\n    if (idade >= 18) {\n        std::cout << \"Adulto\" << std::endl;\n    } else {\n        std::cout << \"Menor de idade\" << std::endl;\n    }\n    return 0;\n}",
            "obs": "return 1 encerra o programa avisando que algo deu errado (0 = tudo certo)."
          },
          "exercicio": {
            "titulo": "Exercício — calculadora com validação",
            "texto": "Faça uma calculadora de 2 números com as 4 operações e que não deixe dividir por zero.",
            "passos": [
              "Leia dois números decimais (double).",
              "Leia a operação como char (+, -, *, /).",
              "Verifique se cada leitura teve sucesso antes de usar os dados.",
              "Use switch para escolher a conta.",
              "Na divisão, valide: se o divisor for 0, avise e não divida."
            ],
            "pc": true
          },
          "dica": "Dentro do case '/', use um if para checar se b == 0 antes de dividir.",
          "solucao": {
            "titulo": "Uma forma de resolver",
            "texto": "#include <iostream>\n\nint main() {\n    double a{}, b{};\n    char op{};\n    std::cout << \"Primeiro numero: \";\n    if (!(std::cin >> a)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n    std::cout << \"Operacao (+ - * /): \";\n    if (!(std::cin >> op)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n    std::cout << \"Segundo numero: \";\n    if (!(std::cin >> b)) {\n        std::cout << \"Entrada invalida.\\n\";\n        return 1;\n    }\n\n    switch (op) {\n        case '+': std::cout << a + b << std::endl; break;\n        case '-': std::cout << a - b << std::endl; break;\n        case '*': std::cout << a * b << std::endl; break;\n        case '/':\n            if (b == 0) {\n                std::cout << \"Nao da para dividir por zero.\" << std::endl;\n            } else {\n                std::cout << a / b << std::endl;\n            }\n            break;\n        default:\n            std::cout << \"Operacao invalida.\" << std::endl;\n    }\n    return 0;\n}",
            "nota": "Funciona porque o switch aceita char."
          },
          "flashcards": [
            {
              "p": "O que é validar uma entrada?",
              "r": "Checar se o valor digitado faz sentido antes de usá-lo."
            },
            {
              "p": "O que return 1; significa na main?",
              "r": "Encerra o programa indicando que houve um problema."
            },
            {
              "p": "Qual o padrão ler-validar-usar?",
              "r": "Ler o dado, conferir se é válido e só então usar."
            },
            {
              "p": "O que é if aninhado?",
              "r": "Um if dentro de outro if."
            }
          ]
        }
      ]
    },
    {
      "n": 4,
      "titulo": "Laços de repetição",
      "subtitulo": "Combate por turnos",
      "objetivo": "Repetir ações, controlar turnos e compreender o game loop.",
      "erros": [
        "Esquecer de mudar a variável do while: o laço nunca termina (laço infinito).",
        "Errar o limite do for: i <= 10 e i < 10 repetem quantidades diferentes.",
        "Usar ; depois do for (...): o laço roda vazio.",
        "Confundir o contador com o número de repetições: ele começa em 0.",
        "Mudar a variável do laço dentro do corpo sem querer."
      ],
      "mini": {
        "titulo": "Arena por turnos",
        "descricao": "Construa uma luta de console com vida 20, inimigo 15, 3 poções e até 12 turnos. Ataque causa 5; cura soma 4 até 20 e consome poção. Inimigo vivo contra-ataca causando 3.",
        "passos": [
          "Inicialize vida, vida do inimigo, poções e turnos.",
          "Crie laço enquanto ambos vivos e turnos<12; leia 1=atacar, 2=curar, 0=sair. Trate entrada inválida sem travar: encerrar com mensagem ou limpar e ignorar a linha.",
          "Valide poções antes de usar; uma ação inválida não consome turno. Limite tentativas inválidas ou encerre ao EOF.",
          "Aplique contra-ataque apenas se inimigo vivo e ação válida; limite ambas as vidas a zero.",
          "Mostre estado e resultado VITORIA, DERROTA, DESISTIU ou LIMITE."
        ],
        "desafio": "Teste 1 1 1 (vitória sem contra-ataque final), 2 2 2 2 (quarta cura deve ser recusada), 0 (desistência), entrada textual e EOF. Explique por que o loop termina.",
        "pc": true
      },
      "licoes": [
        {
          "id": "4.1",
          "dia": 1,
          "titulo": "while e do while",
          "objetivo": "Controlar repetição condicional com while e do while.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Um personagem perde energia enquanto corre; não sabemos antecipadamente quantas ações serão possíveis. O laço testa o estado a cada repetição."
            },
            {
              "h": "Sintaxe e execução",
              "t": "while (condicao) { corpo; } testa antes; do { corpo; } while (condicao); testa depois e executa ao menos uma vez. Atualize a condição a cada ciclo."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "energia >= 2 produz um bool. energia -= 2 equivale a energia = energia - 2. ++tentativas soma 1. As chaves agrupam o corpo; o ; após while no do while encerra a instrução."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A energia cai de 5 para 3 e depois 1. O while termina quando 1 >= 2 é falso. O do executa seu corpo antes de verificar."
            },
            {
              "h": "Erros e limites",
              "t": "Se energia começar positiva, nunca muda. Atualize o estado ou use uma condição de saída; não introduza decrementos que ultrapassem o limite sem tratamento."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: while e do while",
            "texto": "#include <iostream>\n\nint main() {\n    int energia = 5;\n    while (energia >= 2) {\n        energia -= 2;\n        std::cout << energia << \"\\n\";\n    }\n    int tentativas = 0;\n    do {\n        ++tentativas;\n    } while (tentativas < 1);\n    std::cout << tentativas << \"\\n\";\n    return 0;\n}\n",
            "obs": "Saída esperada:\n3\n1\n1\nA energia cai de 5 para 3 e depois 1. O while termina quando 1 >= 2 é falso. O do executa seu corpo antes de verificar."
          },
          "flashcards": [
            {
              "p": "Quando do while executa mesmo com condição falsa?",
              "r": "Na primeira passagem."
            },
            {
              "p": "while (energia > 0) { std::cout << energia; } pode travar. Por quê?",
              "r": "Se energia começar positiva, nunca muda. Atualize o estado ou use uma condição de saída; não introduza decrementos que ultrapassem o limite sem tratamento."
            },
            {
              "p": "Com energia inicial 1, quantas vezes o while do exemplo roda?",
              "r": "Zero vezes."
            }
          ]
        },
        {
          "id": "4.2",
          "dia": 2,
          "titulo": "for e contadores",
          "objetivo": "Usar for, limites e contadores para quantidades conhecidas.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Ondas e recompensas têm número conhecido de repetições. Um for reúne início, condição e atualização."
            },
            {
              "h": "Sintaxe e execução",
              "t": "for (int i = 0; i < n; ++i) { ... } inicializa i uma vez, testa antes de cada corpo e atualiza depois. Com n positivo, os índices são 0 até n-1. Um contador mede ocorrências; não confunda com o índice."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "int onda = 1 cria o contador local ao for; onda <= 3 é o teste; ++onda soma 1 depois do corpo. Os dois ; separam as três partes da declaração do for."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Começamos em 1 porque são rótulos, não índices. Após onda 3, ++onda torna 4 e o teste falha."
            },
            {
              "h": "Erros e limites",
              "t": "Use i < 4 para quatro repetições a partir de zero."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: for e contadores",
            "texto": "#include <iostream>\n\nint main() {\n    for (int onda = 1; onda <= 3; ++onda) {\n        std::cout << \"Onda \" << onda << \"\\n\";\n    }\n    return 0;\n}\n",
            "obs": "Saída esperada:\nOnda 1\nOnda 2\nOnda 3\nComeçamos em 1 porque são rótulos, não índices. Após onda 3, ++onda torna 4 e o teste falha."
          },
          "flashcards": [
            {
              "p": "Qual parte do for roda uma única vez?",
              "r": "A inicialização."
            },
            {
              "p": "for (int i=0; i<=4; ++i) gera cinco inimigos em vez de quatro. Corrija.",
              "r": "Use i < 4 para quatro repetições a partir de zero."
            },
            {
              "p": "for (int i=0; i<4; ++i) executa quantas vezes?",
              "r": "Quatro, com i de 0 a 3."
            }
          ]
        },
        {
          "id": "4.3",
          "dia": 3,
          "titulo": "break e continue",
          "objetivo": "Interromper um laço ou pular uma iteração de forma controlada.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Um inimigo pode fugir antes do fim de uma busca; alguns alvos não são válidos. Não precisamos executar todos os passos em todos os casos."
            },
            {
              "h": "Sintaxe e execução",
              "t": "break encerra o laço mais interno; continue pula o restante da iteração atual. No for, continue ainda passa pela atualização; no while, retorna à condição. Não deixe o contador sem atualização."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "if (alvo == 2) continue; só pula a iteração em que a condição é verdadeira. if (alvo == 4) break; termina o for. Não confunda com return, que encerra a função."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "2 é pulado e 4 encerra antes de imprimir; 5 nunca é visitado."
            },
            {
              "h": "Erros e limites",
              "t": "continue impede o incremento. Atualize i antes do desvio ou use for."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: break e continue",
            "texto": "#include <iostream>\n\nint main() {\n    for (int alvo = 1; alvo <= 5; ++alvo) {\n        if (alvo == 2) continue;\n        if (alvo == 4) break;\n        std::cout << alvo << \"\\n\";\n    }\n    return 0;\n}\n",
            "obs": "Saída esperada:\n1\n3\n2 é pulado e 4 encerra antes de imprimir; 5 nunca é visitado."
          },
          "flashcards": [
            {
              "p": "Qual comando encerra o laço atual?",
              "r": "break."
            },
            {
              "p": "while (i < 5) { if (i == 2) continue; ++i; } trava em 2. Por quê?",
              "r": "continue impede o incremento. Atualize i antes do desvio ou use for."
            },
            {
              "p": "Se trocar break por continue no exemplo, quais números aparecem?",
              "r": "1, 3 e 5."
            }
          ]
        },
        {
          "id": "4.4",
          "dia": 4,
          "titulo": "Laços aninhados e acumuladores",
          "objetivo": "Combinar laços aninhados e acumular resultados.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Um mapa contém linhas e colunas; cada onda tem vários inimigos. Um acumulador mantém o total enquanto o contador controla as repetições."
            },
            {
              "h": "Sintaxe e execução",
              "t": "Um for dentro de outro executa todo o laço interno para cada iteração externa. Inicialize o acumulador antes dos dois se quiser total global; dentro do externo se quiser total por onda."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "linha e coluna são contadores separados. total vive fora dos dois blocos. O laço interno reinicializa coluna para cada linha; ++total soma uma célula, não o valor de linha ou coluna."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A linha 0 produz três incrementos; linha 1, mais três. O acumulador sobrevive às iterações."
            },
            {
              "h": "Erros e limites",
              "t": "Declare total antes do laço externo, e acumule no interno."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Laços aninhados e acumuladores",
            "texto": "#include <iostream>\n\nint main() {\n    int total = 0;\n    for (int linha=0; linha<2; ++linha) {\n        for (int coluna=0; coluna<3; ++coluna) {\n            ++total;\n        }\n    }\n    std::cout << total;\n    return 0;\n}\n",
            "obs": "Saída esperada:\n6\nA linha 0 produz três incrementos; linha 1, mais três. O acumulador sobrevive às iterações."
          },
          "flashcards": [
            {
              "p": "Onde inicializar um acumulador global de dois laços?",
              "r": "Antes do laço externo."
            },
            {
              "p": "int total=0 dentro do for externo zera os pontos a cada onda. Como manter total global?",
              "r": "Declare total antes do laço externo, e acumule no interno."
            },
            {
              "p": "Com 3 linhas e 4 colunas, quantas células são visitadas?",
              "r": "12."
            }
          ]
        },
        {
          "id": "4.5",
          "dia": 5,
          "titulo": "Game loop e combate por turnos",
          "objetivo": "Representar turnos e condições de encerramento de uma simulação.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Um jogo de console pode atualizar o estado em turnos até vencer ou perder. Um jogo gráfico usa um loop controlado pela engine, não um while bloqueante dentro de Tick."
            },
            {
              "h": "Sintaxe e execução",
              "t": "Inicialize estado antes do loop. Em cada turno leia ação se necessário, valide, atualize, cheque término e mostre estado. Pare imediatamente quando uma condição final for alcançada. Use limites para garantir término."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "&& exige as duas vidas positivas. ++turno conta uma atualização. O if protege o contra-ataque. Nos exercícios, a expressão condição ? valorVerdadeiro : valorFalso escolhe um entre dois valores; também pode usar if/else."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Ataque do jogador acontece primeiro. O inimigo só contra-ataca se ainda estiver vivo. O terceiro turno encerra o combate."
            },
            {
              "h": "Erros e limites",
              "t": "Após o ataque, verifique inimigo > 0 antes do contra-ataque."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Game loop e combate por turnos",
            "texto": "#include <iostream>\n\nint main() {\n    int vida = 7, inimigo = 8, turno = 0;\n    while (vida > 0 && inimigo > 0) {\n        ++turno;\n        inimigo -= 3;\n        if (inimigo > 0) vida -= 2;\n    }\n    std::cout << turno << \" \" << vida;\n    return 0;\n}\n",
            "obs": "Saída esperada:\n3 3\nAtaque do jogador acontece primeiro. O inimigo só contra-ataca se ainda estiver vivo. O terceiro turno encerra o combate."
          },
          "flashcards": [
            {
              "p": "Por que não usar while infinito dentro de Tick?",
              "r": "Bloqueia o retorno do controle à engine e impede o avanço normal dos quadros."
            },
            {
              "p": "Inimigo morto ainda reduz vida do jogador. Qual verificação falta?",
              "r": "Após o ataque, verifique inimigo > 0 antes do contra-ataque."
            },
            {
              "p": "Se inimigo começa com 3, quantos contra-ataques ocorrem?",
              "r": "Zero."
            }
          ]
        }
      ],
      "quiz": [
        {
          "p": "Quando do while executa mesmo com condição falsa?",
          "op": [
            "Apenas se houver break.",
            "Na primeira passagem.",
            "Somente após duas passagens.",
            "Nunca."
          ],
          "certa": 1,
          "exp": "Na primeira passagem."
        },
        {
          "p": "O que garante que o while de passos termina?",
          "op": [
            "A variável é int.",
            "O compilador limita repetições.",
            "Energia diminui a cada passo.",
            "std::cout encerra o laço."
          ],
          "certa": 2,
          "exp": "A variável de controle progride para a saída."
        },
        {
          "p": "Qual parte do for roda uma única vez?",
          "op": [
            "A condição.",
            "A atualização.",
            "O corpo.",
            "A inicialização."
          ],
          "certa": 3,
          "exp": "A inicialização."
        },
        {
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
          "p": "Qual comando encerra o laço atual?",
          "op": [
            "++i.",
            "break.",
            "continue.",
            "return sempre retorna ao início do laço."
          ],
          "certa": 1,
          "exp": "break."
        },
        {
          "p": "continue no for faz o quê?",
          "op": [
            "Ignora a atualização.",
            "Reinicia o índice em zero.",
            "Pula o restante do corpo e executa a atualização.",
            "Encerra o programa."
          ],
          "certa": 2,
          "exp": "O for conserva sua etapa de atualização."
        },
        {
          "p": "Onde inicializar um acumulador global de dois laços?",
          "op": [
            "Dentro do laço interno.",
            "Depois dos laços.",
            "A cada atualização de coluna.",
            "Antes do laço externo."
          ],
          "certa": 3,
          "exp": "Antes do laço externo."
        },
        {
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
          "p": "Por que não usar while infinito dentro de Tick?",
          "op": [
            "O loop infinito torna a simulação mais rápida.",
            "Bloqueia o retorno do controle à engine e impede o avanço normal dos quadros.",
            "Tick sempre executa em 60 Hz.",
            "Um while controla a GPU automaticamente."
          ],
          "certa": 1,
          "exp": "Bloqueia o retorno do controle à engine e impede o avanço normal dos quadros."
        },
        {
          "p": "Quando um inimigo pode contra-atacar nesta regra?",
          "op": [
            "Antes do ataque do jogador.",
            "Apenas no primeiro turno.",
            "Somente se ainda estiver vivo após receber dano.",
            "Sempre, mesmo morto."
          ],
          "certa": 2,
          "exp": "A ordem das regras importa."
        }
      ]
    },
    {
      "n": 5,
      "titulo": "Funções",
      "subtitulo": "Organização do gameplay",
      "objetivo": "Separar ações em funções reutilizáveis e compreender parâmetros, escopo e retorno.",
      "erros": [
        "Chamar a função antes de ela ser declarada.",
        "Esquecer o return em uma função que devolve valor.",
        "Passar os parâmetros na ordem errada.",
        "Achar que a função muda a variável original: por padrão ela recebe uma cópia.",
        "Colocar ; depois do parêntese na definição da função."
      ],
      "mini": {
        "titulo": "Arena modular",
        "descricao": "Refatore o projeto da semana 4 sem mudar as regras. Separe dano, cura, permissão de agir e impressão.",
        "passos": [
          "Salve uma cópia da arena anterior e suas saídas.",
          "Escreva ReceberDano(vida,dano) e Curar(vida,quantidade) com retorno int.",
          "Crie bool PodeCurar(pocoes) e void MostrarEstado(...) com parâmetros por valor.",
          "Substitua os cálculos no loop por chamadas; atribua os retornos.",
          "Compare os resultados e teste as funções isoladamente."
        ],
        "desafio": "Teste dano(3,5)=0, cura(19,4)=20 e PodeCurar(0)=false. Repita todos os testes da semana 4; preserve a ordem dos eventos.",
        "pc": true
      },
      "licoes": [
        {
          "id": "5.1",
          "dia": 1,
          "titulo": "Declaração e definição",
          "objetivo": "Declarar, definir e chamar funções em ordem válida.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Uma mensagem ou ação repetida em vários locais cria duplicação. Uma função nomeia o comportamento e centraliza sua implementação."
            },
            {
              "h": "Sintaxe e execução",
              "t": "void Alerta(); é uma declaração (protótipo). void Alerta() { ... } é a definição. Alerta(); é a chamada. A declaração precisa estar visível quando a chamada é compilada."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "void indica ausência de retorno. Alerta é o nome, () significa sem parâmetros. O ; encerra o protótipo; a definição usa chaves sem ; final. A chamada Alerta(); transfere controle ao corpo e depois volta."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "O protótipo permite chamar a função antes de sua definição. O controle volta ao main após cada chamada."
            },
            {
              "h": "Erros e limites",
              "t": "Coloque um protótipo antes da chamada ou mova a definição para antes dela."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Declaração e definição",
            "texto": "#include <iostream>\n\nvoid Alerta();\n\nint main() {\n    Alerta();\n    Alerta();\n    return 0;\n}\n\nvoid Alerta() {\n    std::cout << \"ALERTA\\n\";\n}\n",
            "obs": "Saída esperada:\nALERTA\nALERTA\nO protótipo permite chamar a função antes de sua definição. O controle volta ao main após cada chamada."
          },
          "flashcards": [
            {
              "p": "Qual a diferença entre declaração e definição?",
              "r": "A declaração informa a assinatura; a definição fornece o corpo."
            },
            {
              "p": "Chamar Ativar() antes de uma definição sem protótipo visível causa erro. Como corrigir?",
              "r": "Coloque um protótipo antes da chamada ou mova a definição para antes dela."
            },
            {
              "p": "Se remover uma chamada a Alerta, quantas linhas saem?",
              "r": "Uma."
            }
          ]
        },
        {
          "id": "5.2",
          "dia": 2,
          "titulo": "Parâmetros e argumentos",
          "objetivo": "Passar argumentos e compreender a cópia de parâmetros.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Armas diferentes causam danos diferentes, mas a fórmula pode ser a mesma. Parâmetros dão à função dados de entrada."
            },
            {
              "h": "Sintaxe e execução",
              "t": "Em int Dano(int base, int bonus), base e bonus são parâmetros. Dano(10, 2) passa argumentos. Parâmetros int por valor recebem cópias independentes; atribuir a eles não altera a variável original."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "int antes de Dano indica retorno inteiro; int base e int bonus são parâmetros. A vírgula separa parâmetros e argumentos. return base; entrega o valor calculado. base no main é outro objeto."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A função altera sua cópia de base e devolve 12. O base do main continua 10."
            },
            {
              "h": "Erros e limites",
              "t": "Argumentos posicionais são associados pela ordem dos parâmetros; nomes no main não determinam a associação."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Parâmetros e argumentos",
            "texto": "#include <iostream>\n\nint Dano(int base,int bonus) {\n    base += bonus;\n    return base;\n}\n\nint main() {\n    int base=10;\n    std::cout << Dano(base, 2) << \" \" << base;\n    return 0;\n}\n",
            "obs": "Saída esperada:\n12 10\nA função altera sua cópia de base e devolve 12. O base do main continua 10."
          },
          "flashcards": [
            {
              "p": "Passar int por valor altera a variável original?",
              "r": "Não, a função recebe uma cópia."
            },
            {
              "p": "Trocar a ordem de argumentos em uma função Subtrair(vida,dano) pode mudar o resultado. Por quê?",
              "r": "Argumentos posicionais são associados pela ordem dos parâmetros; nomes no main não determinam a associação."
            },
            {
              "p": "Dano(5, 3) devolve quanto?",
              "r": "8."
            }
          ]
        },
        {
          "id": "5.3",
          "dia": 3,
          "titulo": "Retorno e void",
          "objetivo": "Escolher retorno ou void e usar resultados em decisões.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Uma função pode calcular o novo estado ou executar uma ação de exibição. O tipo de retorno explicita o contrato."
            },
            {
              "h": "Sintaxe e execução",
              "t": "return valor; encerra a função e entrega um valor compatível com o tipo. void não devolve valor; return; pode encerrar cedo. Toda trajetória alcançável de uma função int comum deve retornar valor. bool permite usar retorno em if."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "Curar(8,5) é uma expressão que produz um int; vida recebe o resultado. Mostrar(vida) é uma ação void. v+c>10 ? 10 : v+c escolhe o limite ou a soma. Você pode escrever a mesma regra com if/else."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Curar retorna um novo valor limitado; main armazena o retorno, Mostrar apenas imprime."
            },
            {
              "h": "Erros e limites",
              "t": "return v; em todos os caminhos alcançáveis. Chegar ao fim de uma função com retorno int, exceto main, é comportamento indefinido."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Retorno e void",
            "texto": "#include <iostream>\n\nint Curar(int v,int c) { return v+c>10 ? 10 : v+c; }\nvoid Mostrar(int v) { std::cout << v; }\n\nint main() {\n    int vida=Curar(8,5);\n    Mostrar(vida);\n    return 0;\n}\n",
            "obs": "Saída esperada:\n10\nCurar retorna um novo valor limitado; main armazena o retorno, Mostrar apenas imprime."
          },
          "flashcards": [
            {
              "p": "Uma função void entrega um valor ao chamador?",
              "r": "Não."
            },
            {
              "p": "int Curar(int v) { v+=5; } não retorna valor. O que falta?",
              "r": "return v; em todos os caminhos alcançáveis. Chegar ao fim de uma função com retorno int, exceto main, é comportamento indefinido."
            },
            {
              "p": "Curar(3,2) retorna o quê?",
              "r": "5."
            }
          ]
        },
        {
          "id": "5.4",
          "dia": 4,
          "titulo": "Escopo e sobrecarga",
          "objetivo": "Distinguir escopo local e sobrecarga por parâmetros.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Duas ações podem ter o mesmo nome quando recebem dados diferentes. Variáveis locais evitam que sistemas alterem estados por acidente."
            },
            {
              "h": "Sintaxe e execução",
              "t": "Variáveis de um bloco existem no seu escopo; parâmetros pertencem à função. Sobrecarga usa mesmo nome com listas de parâmetros distinguíveis; só mudar retorno não basta. Evite sombrear nomes e depender de globais."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "Premio(int base) e Premio(int base,int bonus) têm aridades diferentes. O compilador escolhe pelo número e tipos de argumentos. A variável pontos no main não está no escopo da função."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A versão de um argumento dobra; a de dois multiplica por bônus. pontos de main permanece 5."
            },
            {
              "h": "Erros e limites",
              "t": "Não. O tipo de retorno sozinho não distingue sobrecargas."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Escopo e sobrecarga",
            "texto": "#include <iostream>\n\nint Premio(int base) { return base*2; }\nint Premio(int base,int bonus) { return base*bonus; }\n\nint main() {\n    int pontos=5;\n    std::cout << Premio(pontos) << \" \" << Premio(pontos,3) << \" \" << pontos;\n    return 0;\n}\n",
            "obs": "Saída esperada:\n10 15 5\nA versão de um argumento dobra; a de dois multiplica por bônus. pontos de main permanece 5."
          },
          "flashcards": [
            {
              "p": "Uma variável declarada dentro de um bloco if é acessível após o bloco?",
              "r": "Não, o nome sai do escopo."
            },
            {
              "p": "int F(int x); double F(int x); é sobrecarga válida?",
              "r": "Não. O tipo de retorno sozinho não distingue sobrecargas."
            },
            {
              "p": "Premio(4,2) escolhe qual versão?",
              "r": "A de dois parâmetros e retorna 8."
            }
          ]
        },
        {
          "id": "5.5",
          "dia": 5,
          "titulo": "Refatorar o combate",
          "objetivo": "Separar regras de combate da entrada, saída e controle de turnos.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Quando dano, cura, decisão e impressão estão misturados, testar uma regra exige jogar tudo. Funções pequenas tornam testes e mudanças mais simples."
            },
            {
              "h": "Sintaxe e execução",
              "t": "Refatore mantendo o comportamento observável. Funções de cálculo retornam estado novo; o loop coordena as chamadas. Nomeie o contrato, teste isoladamente, depois integre. Não use uma função gigante para esconder duplicação."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "ReceberDano recebe dois inteiros e devolve um inteiro. A atribuição vida = ReceberDano(vida,4); usa o valor antigo como entrada e guarda o novo. Separe contrato da função da sequência de turnos."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "O main reatribui os retornos. A função garante que vida nunca seja negativa."
            },
            {
              "h": "Erros e limites",
              "t": "Compare as mesmas entradas e saídas antes e depois; teste cada função separadamente e confira a ordem das chamadas."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Refatorar o combate",
            "texto": "#include <iostream>\n\nint ReceberDano(int v,int d) { return v>d ? v-d : 0; }\n\nint main() {\n    int vida=10;\n    vida=ReceberDano(vida,4);\n    vida=ReceberDano(vida,8);\n    std::cout << vida;\n    return 0;\n}\n",
            "obs": "Saída esperada:\n0\nO main reatribui os retornos. A função garante que vida nunca seja negativa."
          },
          "flashcards": [
            {
              "p": "Qual benefício de separar Dano da entrada e saída?",
              "r": "É possível testar a regra isoladamente com valores conhecidos."
            },
            {
              "p": "O combate muda após refatorar. Como localizar a regressão?",
              "r": "Compare as mesmas entradas e saídas antes e depois; teste cada função separadamente e confira a ordem das chamadas."
            },
            {
              "p": "Se esquecer vida= antes da segunda chamada, qual vida fica?",
              "r": "6, porque a função retorna o valor mas não muda o original."
            }
          ]
        }
      ],
      "quiz": [
        {
          "p": "Qual a diferença entre declaração e definição?",
          "op": [
            "São chamadas.",
            "A declaração informa a assinatura; a definição fornece o corpo.",
            "A definição apenas repete o nome.",
            "A declaração executa o corpo."
          ],
          "certa": 1,
          "exp": "A declaração informa a assinatura; a definição fornece o corpo."
        },
        {
          "p": "Qual é uma chamada válida de uma função void sem parâmetros?",
          "op": [
            "Alerta{};",
            "void Alerta() {}",
            "Alerta();",
            "void Alerta();"
          ],
          "certa": 2,
          "exp": "A chamada usa o nome e parênteses, sem tipo."
        },
        {
          "p": "Passar int por valor altera a variável original?",
          "op": [
            "Sim, sempre.",
            "Somente se o argumento tiver nome igual.",
            "Somente com dois parâmetros.",
            "Não, a função recebe uma cópia."
          ],
          "certa": 3,
          "exp": "Não, a função recebe uma cópia."
        },
        {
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
          "p": "Uma função void entrega um valor ao chamador?",
          "op": [
            "Apenas se houver cout.",
            "Não.",
            "Sim, sempre 0.",
            "Sim, sempre true."
          ],
          "certa": 1,
          "exp": "Não."
        },
        {
          "p": "Qual tipo de retorno é apropriado para uma regra de permissão?",
          "op": [
            "char*",
            "Nenhum",
            "bool",
            "void"
          ],
          "certa": 2,
          "exp": "A resposta é verdadeira ou falsa."
        },
        {
          "p": "Uma variável declarada dentro de um bloco if é acessível após o bloco?",
          "op": [
            "Sim, sempre.",
            "Sim, se for int.",
            "Sim, se o if for verdadeiro.",
            "Não, o nome sai do escopo."
          ],
          "certa": 3,
          "exp": "Não, o nome sai do escopo."
        },
        {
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
          "p": "Qual benefício de separar Dano da entrada e saída?",
          "op": [
            "Dispensa testes.",
            "É possível testar a regra isoladamente com valores conhecidos.",
            "É obrigatório usar variáveis globais.",
            "Impede todos os bugs."
          ],
          "certa": 1,
          "exp": "É possível testar a regra isoladamente com valores conhecidos."
        },
        {
          "p": "O que uma refatoração deve preservar?",
          "op": [
            "Somente quantidade de linhas.",
            "Somente aparência.",
            "Comportamento esperado para as mesmas entradas.",
            "Somente nomes."
          ],
          "certa": 2,
          "exp": "Testes verificam equivalência de comportamento."
        }
      ]
    },
    {
      "n": 6,
      "titulo": "Coleções e inventários",
      "subtitulo": "Inventários e dados",
      "objetivo": "Representar coleções e itens com tipos seguros.",
      "erros": [
        "Acessar uma posição que não existe (o primeiro índice é 0, o último é tamanho - 1).",
        "Esquecer o #include <vector>.",
        "Achar que o array cresce sozinho: o tamanho é fixo; o vector cresce.",
        "Confundir igualdade de conteúdo de std::string (==) com busca parcial (find e npos).",
        "Modificar o vector enquanto percorre ele.",
        "Índices válidos vão de 0 a tamanho - 1; acesso fora dos limites com operator[] não é validado automaticamente."
      ],
      "mini": {
        "titulo": "Inventário de sobrevivência",
        "descricao": "Construa uma mochila com capacidade 5 de itens distintos, cada um com nome, quantidade e categoria Cura/Chave.",
        "passos": [
          "Defina enum class Tipo e struct Item; use vector<Item>.",
          "Crie menu com adicionar, listar, buscar, consumir e sair. Valide nomes sem espaços, quantidade 1..9 e categorias.",
          "Ao adicionar, procure pelo nome: some quantidade se categoria igual e total <=9; recuse conflito de categoria ou mochila cheia.",
          "Ao consumir, reduza uma unidade; se zerar, remova por índice válido e encerre a busca.",
          "Liste itens na ordem de inserção; não use índice inválido."
        ],
        "desafio": "Teste inventário vazio, duplicata, 5 tipos diferentes, tentativa de sexto tipo, conflito de categoria, consumo até zero, busca ausente, entrada inválida e saída.",
        "pc": true
      },
      "licoes": [
        {
          "id": "6.1",
          "dia": 1,
          "titulo": "Arrays e std::array",
          "objetivo": "Representar slots fixos com arrays e std::array.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Um equipamento tem quantidade fixa de slots. Em vez de criar slot1, slot2 e slot3, guarde valores do mesmo tipo em uma coleção indexada."
            },
            {
              "h": "Sintaxe e execução",
              "t": "int slots[3]{1,2,3}; é um array nativo de tamanho fixo; std::array<int,3> slots{1,2,3}; também é fixo, oferece size() e at(). Índices válidos são 0 a size()-1; operator[] não verifica limites. at() lança exceção se inválido."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "int armas[3] reserva três elementos; std::array<int,3> declara tipo int e tamanho 3. As chaves inicializam valores em ordem. [1] acessa sem verificação; .at(2) verifica. .size() retorna a quantidade."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "O segundo slot tem índice 1. O terceiro, índice 2. size() é 3, não o maior índice."
            },
            {
              "h": "Erros e limites",
              "t": "Não. O índice 3 fica fora dos limites; isso pode causar comportamento indefinido. Valide antes do acesso."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Arrays e std::array",
            "texto": "#include <iostream>\n#include <array>\n\nint main() {\n    int armas[3]{2,4,6};\n    std::array<int,3> escudos{5,7,9};\n    std::cout << armas[1] << \" \" << escudos.at(2) << \" \" << escudos.size();\n    return 0;\n}\n",
            "obs": "Saída esperada:\n4 9 3\nO segundo slot tem índice 1. O terceiro, índice 2. size() é 3, não o maior índice."
          },
          "flashcards": [
            {
              "p": "Qual é o último índice válido de um array com 4 elementos?",
              "r": "3."
            },
            {
              "p": "std::array<int,3> a{}; a[3]=5; está correto?",
              "r": "Não. O índice 3 fica fora dos limites; isso pode causar comportamento indefinido. Valide antes do acesso."
            },
            {
              "p": "Qual é o valor de armas[0]?",
              "r": "2."
            }
          ]
        },
        {
          "id": "6.2",
          "dia": 2,
          "titulo": "std::vector e índices",
          "objetivo": "Criar listas variáveis com vector e validar índices.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "O inventário pode receber novos itens. O std::vector representa uma sequência cujo tamanho muda durante o jogo."
            },
            {
              "h": "Sintaxe e execução",
              "t": "std::vector<int> itens; começa vazio. push_back(v) acrescenta um elemento no fim; size() informa a quantidade. empty() indica vazio. at(i) verifica o índice. Crescimento pode realocar elementos e invalidar referências e ponteiros."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "std::vector<int> usa int como tipo de cada elemento. itens.push_back(7) acrescenta um int; o ponto acessa o método. itens.size() informa a quantidade; itens.at(0) lê o primeiro elemento. for (int v : itens) percorre cada valor; v é uma cópia."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A coleção cresce de zero a dois elementos. O primeiro mantém índice zero."
            },
            {
              "h": "Erros e limites",
              "t": "Não. O vetor vazio não tem posição 0. Use push_back(4) para criar um elemento."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: std::vector e índices",
            "texto": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> itens;\n    itens.push_back(7);\n    itens.push_back(9);\n    std::cout << itens.size() << \" \" << itens.at(0);\n    return 0;\n}\n",
            "obs": "Saída esperada:\n2 7\nA coleção cresce de zero a dois elementos. O primeiro mantém índice zero."
          },
          "flashcards": [
            {
              "p": "Qual operação acrescenta um valor ao fim do vector?",
              "r": "push_back."
            },
            {
              "p": "vector<int> v; v[0]=4; é válido?",
              "r": "Não. O vetor vazio não tem posição 0. Use push_back(4) para criar um elemento."
            },
            {
              "p": "Qual o tamanho antes de push_back?",
              "r": "0."
            }
          ]
        },
        {
          "id": "6.3",
          "dia": 3,
          "titulo": "Strings e busca",
          "objetivo": "Manipular std::string e buscar elementos por conteúdo.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Itens podem ser identificados por nome. Uma busca precisa comparar o conteúdo, não o endereço da memória. Também é possível procurar parte de um texto."
            },
            {
              "h": "Sintaxe e execução",
              "t": "std::string guarda caracteres; == compara conteúdo completo. find(texto) devolve posição ou std::string::npos quando não encontra. size() conta unidades char, não necessariamente caracteres Unicode visíveis. std::cin >> texto lê até espaço; getline lê a linha inteira."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "std::string nome guarda texto. nome == \"chave\" compara tudo. nome.find(\"azul\") retorna posição ou npos. != testa se encontrou. Use <string> e <vector> quando necessário; não dependa de includes indiretos."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A igualdade exige a string inteira. find localiza uma parte."
            },
            {
              "h": "Erros e limites",
              "t": "0 converte para falso, embora a busca tenha sucesso. Compare explicitamente com std::string::npos."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Strings e busca",
            "texto": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string nome=\"chave_azul\";\n    std::cout << (nome==\"chave\" ? \"IGUAL\" : \"DIFERENTE\") << \"\\n\";\n    std::cout << (nome.find(\"azul\")!=std::string::npos ? \"ENCONTROU\" : \"AUSENTE\");\n    return 0;\n}\n",
            "obs": "Saída esperada:\nDIFERENTE\nENCONTROU\nA igualdade exige a string inteira. find localiza uma parte."
          },
          "flashcards": [
            {
              "p": "Como comparar duas std::string por igualdade?",
              "r": "Use ==."
            },
            {
              "p": "if (nome.find(\"chave\")) falha quando chave começa na posição 0. Por quê?",
              "r": "0 converte para falso, embora a busca tenha sucesso. Compare explicitamente com std::string::npos."
            },
            {
              "p": "nome.find(\"vermelha\") retorna o quê?",
              "r": "std::string::npos."
            }
          ]
        },
        {
          "id": "6.4",
          "dia": 4,
          "titulo": "Adicionar, remover e range-based for",
          "objetivo": "Adicionar, remover e percorrer elementos sem invalidar acessos.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Consumir um item deve removê-lo do inventário e manter a ordem dos demais. Iterar e modificar a estrutura ao mesmo tempo exige cuidado."
            },
            {
              "h": "Sintaxe e execução",
              "t": "push_back adiciona; erase(v.begin()+i) remove o elemento no índice válido. range-based for (int item : v) lê uma cópia de cada elemento. Não execute erase ou push_back durante range-for sobre o mesmo vetor; operações podem invalidar iteradores. Para remover o primeiro, busque índice, remova e pare."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "itens.begin() aponta para a posição inicial via iterador; +1 seleciona o segundo elemento. erase desloca os posteriores. for (int item : itens) cria uma cópia a cada iteração; os dois pontos significam percorrer a coleção."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "O elemento 6 desaparece e 8 ocupa índice 1. O range-for só percorre depois da remoção."
            },
            {
              "h": "Erros e limites",
              "t": "A remoção pode invalidar o iterador usado pelo laço. Localize antes, remova depois ou use um algoritmo apropriado."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Adicionar, remover e range-based for",
            "texto": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> itens{4,6,8};\n    itens.erase(itens.begin()+1);\n    for (int item : itens) std::cout << item << \"\\n\";\n    return 0;\n}\n",
            "obs": "Saída esperada:\n4\n8\nO elemento 6 desaparece e 8 ocupa índice 1. O range-for só percorre depois da remoção."
          },
          "flashcards": [
            {
              "p": "O que push_back faz?",
              "r": "Adiciona um elemento ao final."
            },
            {
              "p": "Por que erase dentro de range-for seguido de novas iterações é perigoso?",
              "r": "A remoção pode invalidar o iterador usado pelo laço. Localize antes, remova depois ou use um algoritmo apropriado."
            },
            {
              "p": "Depois de remover índice 0 de {2,5,7}, qual é o novo índice 0?",
              "r": "5."
            }
          ]
        },
        {
          "id": "6.5",
          "dia": 5,
          "titulo": "struct e enum class",
          "objetivo": "Agrupar dados com struct e representar categorias com enum class.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Um item possui nome e quantidade; manter vetores paralelos causa desencontro. Uma struct agrupa dados relacionados. Um enum class limita nomes de categorias e evita misturar tipos."
            },
            {
              "h": "Sintaxe e execução",
              "t": "struct Item { std::string nome; int quantidade; }; termina com ;. Item i{\"agua\",2}; inicializa campos na ordem; i.quantidade acessa membro. enum class Tipo { Cura, Chave }; usa Tipo::Cura. O enum class não converte implicitamente para int."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "enum class Tipo define categorias nomeadas. struct Item agrupa campos com tipos próprios. Item item{\"agua\",2,Tipo::Cura} inicializa os três na ordem declarada. item.tipo usa ponto; Tipo::Cura usa :: para acessar a categoria."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A estrutura mantém nome, quantidade e tipo juntos. O tipo guia a regra."
            },
            {
              "h": "Erros e limites",
              "t": "Não. A definição da struct deve terminar com ponto e vírgula."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: struct e enum class",
            "texto": "#include <iostream>\n#include <string>\n\nenum class Tipo { Cura, Chave };\nstruct Item { std::string nome; int quantidade; Tipo tipo; };\n\nint main() {\n    Item item{\"agua\",2,Tipo::Cura};\n    std::cout << item.nome << \" \" << item.quantidade << \" \" << (item.tipo==Tipo::Cura ? \"CURA\" : \"CHAVE\");\n    return 0;\n}\n",
            "obs": "Saída esperada:\nagua 2 CURA\nA estrutura mantém nome, quantidade e tipo juntos. O tipo guia a regra."
          },
          "flashcards": [
            {
              "p": "Como acessar a categoria Cura de enum class Tipo?",
              "r": "Tipo::Cura."
            },
            {
              "p": "struct Item { int quantidade; } sem ; está correto?",
              "r": "Não. A definição da struct deve terminar com ponto e vírgula."
            },
            {
              "p": "Qual campo muda ao consumir uma unidade?",
              "r": "item.quantidade."
            }
          ]
        }
      ],
      "quiz": [
        {
          "p": "Qual é o último índice válido de um array com 4 elementos?",
          "op": [
            "5.",
            "3.",
            "4.",
            "1."
          ],
          "certa": 1,
          "exp": "3."
        },
        {
          "p": "Qual método de std::array verifica o índice?",
          "op": [
            "size()",
            "push_back()",
            "at()",
            "operator[]"
          ],
          "certa": 2,
          "exp": "at verifica o limite; size informa a quantidade."
        },
        {
          "p": "Qual operação acrescenta um valor ao fim do vector?",
          "op": [
            "size.",
            "at.",
            "empty.",
            "push_back."
          ],
          "certa": 3,
          "exp": "push_back."
        },
        {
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
          "p": "Como comparar duas std::string por igualdade?",
          "op": [
            "Compare endereços.",
            "Use ==.",
            "Use =.",
            "Use find sem comparar."
          ],
          "certa": 1,
          "exp": "Use ==."
        },
        {
          "p": "Qual entrada lê uma linha com espaços?",
          "op": [
            "texto.size()",
            "texto.find()",
            "std::getline(std::cin, texto)",
            "std::cin >> texto"
          ],
          "certa": 2,
          "exp": "getline conserva os espaços internos."
        },
        {
          "p": "O que push_back faz?",
          "op": [
            "Remove o primeiro elemento.",
            "Muda todo item.",
            "Ordena o vector.",
            "Adiciona um elemento ao final."
          ],
          "certa": 3,
          "exp": "Adiciona um elemento ao final."
        },
        {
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
          "p": "Como acessar a categoria Cura de enum class Tipo?",
          "op": [
            "int::Cura.",
            "Tipo::Cura.",
            "Cura sem qualificação, sempre.",
            "Tipo.Cura."
          ],
          "certa": 1,
          "exp": "Tipo::Cura."
        },
        {
          "p": "Qual vantagem de uma struct no inventário?",
          "op": [
            "Não precisa validar dados.",
            "O vetor se torna infinito.",
            "Agrupa informações relacionadas em um único elemento.",
            "Todos os campos viram globais."
          ],
          "certa": 2,
          "exp": "Os campos são manipulados em conjunto."
        }
      ]
    },
    {
      "n": 7,
      "titulo": "Referências, ponteiros e memória",
      "subtitulo": "Interação entre personagens",
      "objetivo": "Entender referências, ponteiros, RAII e tempo de vida sem aprofundar programação de baixo nível.",
      "erros": [
        "Usar um ponteiro que aponta para nada (nullptr) sem checar.",
        "Confundir * na declaração com * para acessar o valor.",
        "Esquecer o -> para acessar membros por ponteiro.",
        "Devolver o endereço de uma variável local que já foi destruída.",
        "Gerenciar propriedade manualmente com new/delete sem necessidade. Prefira RAII; jamais libere um objeto que não possui.",
        "Não leia ponteiros nulos, inválidos ou pendentes; não retorne referência para objeto local destruído. Prefira RAII e ownership explícito."
      ],
      "mini": {
        "titulo": "Interação entre personagens",
        "descricao": "Crie dois personagens com nome, vida e seleção opcional. O jogador pode selecionar, atacar, curar ou observar.",
        "passos": [
          "Defina struct Personagem { nome, vida }; crie dois objetos locais com vida 10.",
          "Crie void Dano(Personagem&, int) e void Curar(Personagem&, int) com limites 0..10; não permita reviver se vida zero.",
          "Crie void Mostrar(const Personagem&) e Personagem* alvo=nullptr; selecione pelo endereço de um objeto vivo no main.",
          "Valide alvo e ação antes de acessar; não armazene ponteiros para objetos destruídos. Implemente saída e entrada inválida.",
          "Como extensão isolada, crie um item temporário com make_unique, transfira ou descarte; explique quem possui o item."
        ],
        "desafio": "Teste ausência de alvo, selecionar A/B, dano que zera, cura no limite, alvo trocado, sair e descarte do item. Não use new/delete manuais.",
        "pc": true
      },
      "licoes": [
        {
          "id": "7.1",
          "dia": 1,
          "titulo": "Valor e referência",
          "objetivo": "Distinguir passagem por valor e por referência mutável.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Uma função de cura pode devolver um novo valor ou alterar o personagem existente. Referências tornam essa segunda intenção explícita sem copiar o objeto."
            },
            {
              "h": "Sintaxe e execução",
              "t": "int& alias = vida; cria outro nome para o mesmo int, deve ser inicializada e não pode ser religada. void Curar(int& vida) recebe referência; void Curar(int vida) recebe cópia. A chamada é igual, mas a assinatura indica a diferença."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "void Copia(int v) cria parâmetro independente. void Referencia(int& v) vincula v ao int original. O & após o tipo declara referência. A mesma chamada com vida pode ter efeitos diferentes conforme a assinatura."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Copia modifica somente o parâmetro local; Referencia acrescenta 2 à variável do main."
            },
            {
              "h": "Erros e limites",
              "t": "Se a intenção é modificar o original, use int& v e passe uma variável válida. Outra alternativa é retornar o novo valor e atribuir no chamador."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Valor e referência",
            "texto": "#include <iostream>\n\nvoid Copia(int v) { v+=2; (void)v; }\nvoid Referencia(int& v) { v+=2; }\n\nint main() {\n    int vida=4;\n    Copia(vida);\n    std::cout << vida << \" \";\n    Referencia(vida);\n    std::cout << vida;\n    return 0;\n}\n",
            "obs": "Saída esperada:\n4 6\nCopia modifica somente o parâmetro local; Referencia acrescenta 2 à variável do main."
          },
          "flashcards": [
            {
              "p": "O que int& representa em um parâmetro?",
              "r": "Uma referência a um int existente."
            },
            {
              "p": "void Curar(int v) { v += 2; } é chamado sem usar retorno. Vida não muda. Como corrigir?",
              "r": "Se a intenção é modificar o original, use int& v e passe uma variável válida. Outra alternativa é retornar o novo valor e atribuir no chamador."
            },
            {
              "p": "Se chamar Referencia duas vezes a partir de 4, qual valor final?",
              "r": "8."
            }
          ]
        },
        {
          "id": "7.2",
          "dia": 2,
          "titulo": "Ponteiros e nullptr",
          "objetivo": "Compreender endereços, ponteiros e ausência com nullptr.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Um jogador pode não ter alvo selecionado. Diferentemente de uma referência, um ponteiro pode representar ausência e ser redirecionado. Ele não é proprietário por padrão."
            },
            {
              "h": "Sintaxe e execução",
              "t": "int* p = &vida; guarda endereço; &vida obtém endereço; *p acessa o objeto apontado quando válido. nullptr representa ausência. p != nullptr é necessário, mas não prova que um objeto ainda existe. Para membro de struct, p->vida equivale a (*p).vida."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "int* alvo declara ponteiro para int. nullptr não aponta para objeto. &vida obtém endereço. *alvo lê/escreve no objeto apontado. O if verifica ausência; o objeto vida deve continuar vivo."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "O ponteiro inicialmente não aponta para objeto. Depois aponta para vida, que permanece viva no main."
            },
            {
              "h": "Erros e limites",
              "t": "Acesso por ponteiro nulo. Verifique ausência e garanta que o objeto apontado ainda está vivo."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Ponteiros e nullptr",
            "texto": "#include <iostream>\n\nint main() {\n    int vida=9;\n    int* alvo=nullptr;\n    if (alvo==nullptr) std::cout << \"SEM ALVO\\n\";\n    alvo=&vida;\n    if (alvo!=nullptr) *alvo-=3;\n    std::cout << vida;\n    return 0;\n}\n",
            "obs": "Saída esperada:\nSEM ALVO\n6\nO ponteiro inicialmente não aponta para objeto. Depois aponta para vida, que permanece viva no main."
          },
          "flashcards": [
            {
              "p": "Qual operador obtém o endereço de uma variável?",
              "r": "&."
            },
            {
              "p": "int* p=nullptr; std::cout << *p; Qual erro?",
              "r": "Acesso por ponteiro nulo. Verifique ausência e garanta que o objeto apontado ainda está vivo."
            },
            {
              "p": "Se não executar alvo=&vida, podemos usar *alvo?",
              "r": "Não. Dereferenciar nullptr é comportamento indefinido."
            }
          ]
        },
        {
          "id": "7.3",
          "dia": 3,
          "titulo": "Referências const e tempo de vida",
          "objetivo": "Usar referências const e respeitar o tempo de vida.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Consultar nome ou atributos de um personagem não exige copiar ou modificar a estrutura inteira. const& permite leitura por referência e evita alterações por aquele acesso."
            },
            {
              "h": "Sintaxe e execução",
              "t": "const Personagem& p vincula a um objeto e impede alteração de membros comuns através de p. Não garante que outros acessos não alterem o objeto. Uma referência ou ponteiro só deve ser usado enquanto o objeto referenciado estiver vivo; retornar referência a variável local é inválido."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "const Personagem& p vincula um objeto sem permitir modificação por p. p.nome acessa campo. std::string Nome(...) devolve um valor, não um endereço. Uma variável local automática não continua viva após o fim de seu bloco."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "As funções recebem o objeto por const& e devolvem valores independentes. Nome retorna string por valor; não retorna referência a uma local."
            },
            {
              "h": "Erros e limites",
              "t": "Não. x é destruído ao sair da função, a referência fica pendente. Retorne int por valor."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Referências const e tempo de vida",
            "texto": "#include <iostream>\n#include <string>\n\nstruct Personagem { std::string nome; int vida; };\nstd::string Nome(const Personagem& p) { return p.nome; }\nint Vida(const Personagem& p) { return p.vida; }\n\nint main() {\n    Personagem p{\"Ada\",8};\n    std::cout << Nome(p) << \" \" << Vida(p);\n    return 0;\n}\n",
            "obs": "Saída esperada:\nAda 8\nAs funções recebem o objeto por const& e devolvem valores independentes. Nome retorna string por valor; não retorna referência a uma local."
          },
          "flashcards": [
            {
              "p": "Qual assinatura lê uma struct sem copiar e sem modificar por esse acesso?",
              "r": "Uma função que recebe const Personagem&."
            },
            {
              "p": "const int& F() { int x=3; return x; } é seguro?",
              "r": "Não. x é destruído ao sair da função, a referência fica pendente. Retorne int por valor."
            },
            {
              "p": "É permitido p.vida=0 dentro de Vida(const Personagem& p)?",
              "r": "Não, p é uma referência const e vida é um membro comum."
            }
          ]
        },
        {
          "id": "7.4",
          "dia": 4,
          "titulo": "Stack, heap e RAII",
          "objetivo": "Entender duração automática, alocação dinâmica e RAII.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Recursos de um jogo precisam ser liberados quando deixam de ser úteis. RAII liga o tempo de vida do recurso ao de um objeto responsável, como vector ou unique_ptr."
            },
            {
              "h": "Sintaxe e execução",
              "t": "Objetos locais comuns têm duração automática (frequentemente na stack). Alocação dinâmica é frequentemente na heap; são modelos de implementação, não garantias universais. RAII adquire recursos na inicialização e libera na destruição. vector gerencia sua memória; prefira objetos locais e containers a new/delete manuais."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "O bloco interno delimita a vida de sala. std::vector<int> é o objeto responsável; sala.size() é consultado dentro do escopo. Ao fechar }, o destrutor é chamado automaticamente. Não é necessário liberar data() manualmente."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "O vector local é destruído ao sair das chaves e libera a memória que administra. Nenhum delete é necessário."
            },
            {
              "h": "Erros e limites",
              "t": "Vazamento de memória. Prefira RAII, por exemplo vector ou std::unique_ptr, em vez de gerenciar propriedade manualmente."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Stack, heap e RAII",
            "texto": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::cout << \"INICIO\\n\";\n    {\n        std::vector<int> sala{1,2,3};\n        std::cout << sala.size() << \"\\n\";\n    }\n    std::cout << \"FIM\";\n    return 0;\n}\n",
            "obs": "Saída esperada:\nINICIO\n3\nFIM\nO vector local é destruído ao sair das chaves e libera a memória que administra. Nenhum delete é necessário."
          },
          "flashcards": [
            {
              "p": "Qual é a ideia central de RAII?",
              "r": "Vincular a propriedade de um recurso ao tempo de vida de um objeto."
            },
            {
              "p": "Alocar com new e perder o único ponteiro sem delete causa o quê?",
              "r": "Vazamento de memória. Prefira RAII, por exemplo vector ou std::unique_ptr, em vez de gerenciar propriedade manualmente."
            },
            {
              "p": "É possível acessar sala após as chaves?",
              "r": "Não, seu nome saiu do escopo e o objeto foi destruído."
            }
          ]
        },
        {
          "id": "7.5",
          "dia": 5,
          "titulo": "Smart pointers e erros comuns",
          "objetivo": "Representar propriedade exclusiva e distinguir observadores de donos.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar a regra, prever a execução e resolver os dois desafios sem consultar a solução.",
          "blocos": [
            {
              "h": "Por que usar isso no gameplay?",
              "t": "Um item temporário pode ter um proprietário único e deixar de existir ao ser descartado. Um ponteiro simples não expressa propriedade; unique_ptr expressa. shared_ptr só é adequado quando a propriedade realmente é compartilhada."
            },
            {
              "h": "Sintaxe e execução",
              "t": "std::make_unique<T>(...) cria objeto com unique_ptr. Não é copiável; std::move transfere propriedade. reset() libera o objeto e deixa o ponteiro vazio. shared_ptr mantém propriedade compartilhada por contagem; weak_ptr observa sem manter propriedade e evita ciclos quando adequado. Para UObject da Unreal, use mecanismos próprios de GC, não unique_ptr/shared_ptr padrão como donos."
            },
            {
              "h": "Leia os símbolos linha por linha",
              "t": "auto deduz o tipo da inicialização. make_unique<int>(8) retorna um std::unique_ptr<int>. std::move permite transferir propriedade para novo. if (novo) verifica presença; *novo acessa int. reset() destrói o recurso e deixa novo vazio."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Após move o unique_ptr de origem fica vazio. reset destrói o int; nenhum acesso ocorre depois."
            },
            {
              "h": "Erros e limites",
              "t": "Não. unique_ptr não pode ser copiado. Use std::move se desejar transferir a propriedade, ou passe referência se só precisar observar."
            },
            {
              "h": "Como testar",
              "t": "Antes de rodar, anote a saída prevista. Depois compare a saída real. Teste os limites dos desafios e uma variação criada por você."
            },
            {
              "h": "Antes de seguir",
              "t": "Escreva a regra em português, faça o desafio principal, corrija o bug da aula, responda à revisão e resolva a transferência sem abrir a solução. No PC, compile e execute; no iPhone, salve o rascunho para testar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Smart pointers e erros comuns",
            "texto": "#include <iostream>\n#include <memory>\n#include <utility>\n\nint main() {\n    auto dono=std::make_unique<int>(8);\n    auto novo=std::move(dono);\n    std::cout << (dono ? \"OCUPADO\" : \"VAZIO\") << \" \" << *novo << \"\\n\";\n    novo.reset();\n    std::cout << (novo ? \"OCUPADO\" : \"VAZIO\");\n    return 0;\n}\n",
            "obs": "Saída esperada:\nVAZIO 8\nVAZIO\nApós move o unique_ptr de origem fica vazio. reset destrói o int; nenhum acesso ocorre depois."
          },
          "flashcards": [
            {
              "p": "Qual smart pointer representa propriedade exclusiva?",
              "r": "std::unique_ptr."
            },
            {
              "p": "auto b=a; onde a é unique_ptr, compila?",
              "r": "Não. unique_ptr não pode ser copiado. Use std::move se desejar transferir a propriedade, ou passe referência se só precisar observar."
            },
            {
              "p": "Depois de novo.reset(), pode usar *novo?",
              "r": "Não. novo está vazio."
            }
          ]
        }
      ],
      "quiz": [
        {
          "p": "O que int& representa em um parâmetro?",
          "op": [
            "Uma função sem retorno.",
            "Uma referência a um int existente.",
            "Uma cópia que pode ser religada.",
            "Um endereço impresso."
          ],
          "certa": 1,
          "exp": "Uma referência a um int existente."
        },
        {
          "p": "Qual assinatura modifica a variável int original?",
          "op": [
            "int Alterar(int x) sem guardar retorno",
            "void Alterar(const int& x)",
            "void Alterar(int& x)",
            "void Alterar(int x)"
          ],
          "certa": 2,
          "exp": "A referência não const permite modificação."
        },
        {
          "p": "Qual operador obtém o endereço de uma variável?",
          "op": [
            "*.",
            "->.",
            "==.",
            "&."
          ],
          "certa": 3,
          "exp": "&."
        },
        {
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
          "p": "Qual assinatura lê uma struct sem copiar e sem modificar por esse acesso?",
          "op": [
            "int sem campos.",
            "Uma função que recebe const Personagem&.",
            "Personagem* sem verificar.",
            "Personagem& mutável, sempre."
          ],
          "certa": 1,
          "exp": "Uma função que recebe const Personagem&."
        },
        {
          "p": "O que acontece com um objeto local comum ao sair de seu bloco?",
          "op": [
            "Vira nullptr automaticamente.",
            "É copiado para todos os ponteiros.",
            "Seu tempo de vida termina.",
            "Vive para sempre."
          ],
          "certa": 2,
          "exp": "Ponteiros e referências para ele ficam inválidos."
        },
        {
          "p": "Qual é a ideia central de RAII?",
          "op": [
            "Usar new em todo int.",
            "Nunca destruir objetos.",
            "Liberar tudo apenas ao fechar o jogo.",
            "Vincular a propriedade de um recurso ao tempo de vida de um objeto."
          ],
          "certa": 3,
          "exp": "Vincular a propriedade de um recurso ao tempo de vida de um objeto."
        },
        {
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
          "p": "Qual smart pointer representa propriedade exclusiva?",
          "op": [
            "std::weak_ptr.",
            "std::unique_ptr.",
            "std::shared_ptr.",
            "int*."
          ],
          "certa": 1,
          "exp": "std::unique_ptr."
        },
        {
          "p": "Qual recurso libera o objeto de um unique_ptr e deixa-o vazio?",
          "op": [
            "std::cout",
            "size()",
            "reset()",
            "get()"
          ],
          "certa": 2,
          "exp": "reset encerra a propriedade atual."
        }
      ]
    },
    {
      "n": 8,
      "titulo": "Classes e objetos",
      "subtitulo": "RPG orientado a objetos",
      "objetivo": "Criar classes de gameplay com invariantes e separação de arquivos.",
      "erros": [
        "Confundir tipo com instância.",
        "Deixar atributos sem inicialização.",
        "Expor estado que exige invariantes como public.",
        "Esquecer const na definição externa ou esquecer de compilar um .cpp."
      ],
      "mini": {
        "titulo": "RPG orientado a objetos",
        "descricao": "Crie um RPG de console com Player, Enemy, Weapon e Item; sem engine.",
        "passos": [
          "Defina Player e Enemy com vida privada 0..20; construtores inicializam, getters const consultam e métodos aplicam dano limitado.",
          "Weapon possui munição 0..5; Disparar retorna false quando vazia. Player contém Weapon por valor. Item tem tipo enum class e quantidade.",
          "Crie turnos: atacar, recarregar, curar ou sair. Ataque só consome munição se válido, inimigo derrotado não ataca. A cura consome item e não revive.",
          "Separe Player.h/.cpp, Enemy.h/.cpp e main.cpp; use include guards e compile todos os arquivos. Teste primeiro a versão de arquivo único.",
          "Escreva tabela com entradas e resultados esperados: vida 0, dano acima da vida, munição vazia, recarga no máximo, cura sem item. Compile e corrija até todos passarem."
        ],
        "desafio": "Critério: dois objetos independentes; estado privado; nenhuma vida negativa; vitória/derrota interrompe turnos. Apresente o código e os resultados de pelo menos 5 testes sem olhar a solução.",
        "pc": true
      },
      "licoes": [
        {
          "id": "8.1",
          "dia": 1,
          "titulo": "Classes e objetos",
          "objetivo": "Criar classes e instâncias com estado independente.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar classes e objetos, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Dois personagens podem ter a mesma regra de dano e vidas diferentes. Uma classe descreve a estrutura e o comportamento; cada objeto mantém seus próprios dados não estáticos."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "class Player { public: int vida=10; void Dano(int n) { vida-=n; } }; declara um tipo; Player a; cria uma instância. a.Dano(3) chama um método sobre a. public torna membros acessíveis. A classe termina com ponto e vírgula. Nesta aula os campos públicos facilitam a observação; na aula 8.3 vamos protegê-los."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "a e b são instâncias independentes. O dano 3 modifica somente a."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Player a; Player b; a.Dano(2); b recebe dano também? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Classes e objetos",
            "texto": "#include <iostream>\n\nclass Player { public: int vida=10; void Dano(int n) { vida-=n; } };\n\nint main() {\n    int n=3;\n    Player a, b;\n    a.Dano(n);\n    std::cout<<a.vida<<\" \"<<b.vida;\n    return 0;\n}\n",
            "obs": "Saída esperada: 7 10\na e b são instâncias independentes. O dano 3 modifica somente a."
          },
          "flashcards": [
            {
              "p": "O que é uma instância?",
              "r": "Um objeto criado a partir de um tipo."
            },
            {
              "p": "Player a; Player b; a.Dano(2); b recebe dano também?",
              "r": "Não, o membro pertence à instância a."
            },
            {
              "p": "Se a e b começam com vida 10 e só a recebe dano 3, o que muda?",
              "r": "a fica 7; b fica 10."
            }
          ]
        },
        {
          "id": "8.2",
          "dia": 2,
          "titulo": "Construtores e destrutores",
          "objetivo": "Inicializar objetos com construtores e entender destruição automática.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar construtores e destrutores, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Armas podem nascer com capacidades diferentes. Inicializar dados no construtor evita criar um objeto sem estado definido. O destrutor executa ao fim da vida do objeto, e seus membros são destruídos automaticamente."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "explicit Arma(int n) : municao(n) {} é construtor com lista de inicialização. Não tem tipo de retorno. explicit impede conversão implícita de int para Arma. ~Arma() é destrutor, sem parâmetros. Objetos locais são destruídos em ordem inversa à construção. Não chame destrutor manualmente em objetos locais."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "As duas armas já possuem munição válida ao chegar à primeira chamada de cout."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "void Arma(int n) é um construtor válido? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Construtores e destrutores",
            "texto": "#include <iostream>\n\nclass Arma { public: int municao; explicit Arma(int n):municao(n) {} };\n\nint main() {\n    int a=4,b=7;\n    Arma x(a), y(b);\n    std::cout<<x.municao<<\" \"<<y.municao;\n    return 0;\n}\n",
            "obs": "Saída esperada: 4 7\nAs duas armas já possuem munição válida ao chegar à primeira chamada de cout."
          },
          "flashcards": [
            {
              "p": "Quando termina a vida de um objeto local automático?",
              "r": "Ao sair do seu escopo."
            },
            {
              "p": "void Arma(int n) é um construtor válido?",
              "r": "Não. Construtores não têm tipo de retorno, nem void."
            },
            {
              "p": "Arma a(4); Arma b(7); qual munição inicial de cada?",
              "r": "4 e 7."
            }
          ]
        },
        {
          "id": "8.3",
          "dia": 3,
          "titulo": "Encapsulamento e this",
          "objetivo": "Proteger invariantes com private, public e métodos controlados.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar encapsulamento e this, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Se qualquer código puder escrever vida=-200, as regras se quebram. Encapsulamento concentra a validação dentro da classe, para que todos os chamadores respeitem o intervalo permitido."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "private impede acesso direto fora da classe (exceto membros e amigos); public expõe a interface; protected também dá acesso a classes derivadas, mas não ao chamador comum. this é o ponteiro para o objeto atual em um método não estático; this->vida distingue o membro de um parâmetro homônimo. std::clamp(v,0,10) retorna valor limitado (C++17, <algorithm>)."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "O campo não fica negativo; o acesso externo ocorre pela interface pública."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Por que p.vida=-1 falha se vida for private? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Encapsulamento e this",
            "texto": "#include <iostream>\n#include <algorithm>\n\nclass Player { int vida=10; public: void Dano(int n){ if(n>=0) vida=std::max(0,vida-n); } int Vida() const {return vida;} };\n\nint main() {\n    int n=18;\n    Player p; p.Dano(n);\n    std::cout<<p.Vida();\n    return 0;\n}\n",
            "obs": "Saída esperada: 0\nO campo não fica negativo; o acesso externo ocorre pela interface pública."
          },
          "flashcards": [
            {
              "p": "Qual a finalidade de private?",
              "r": "Restringir o acesso direto aos membros."
            },
            {
              "p": "Por que p.vida=-1 falha se vida for private?",
              "r": "O membro não é acessível ao chamador. Use o método público que aplica a regra."
            },
            {
              "p": "Vida 10 sofre dano 18; se limitada a 0..10, qual resultado?",
              "r": "0."
            }
          ]
        },
        {
          "id": "8.4",
          "dia": 4,
          "titulo": "Atributos e métodos",
          "objetivo": "Separar atributos, consultas const e ações que modificam o objeto.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar atributos e métodos, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Um sistema de arma precisa consultar se pode disparar sem consumir munição; a ação de disparo deve retornar sucesso ou falha. Isso evita duplicar regras em HUD e gameplay."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "bool PodeUsar() const é um método de consulta que não modifica membros comuns. bool Usar() é uma ação que pode modificar o estado. O método de ação pode chamar a consulta e retornar false antes de modificar. O const após os parênteses qualifica o objeto recebido pelo método."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A terceira tentativa falha porque a munição chegou a zero."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Por que bool Disparar() const { --municao; return true; } não compila com membro comum? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Atributos e métodos",
            "texto": "#include <iostream>\n\nclass Arma { int municao; public: explicit Arma(int n):municao(n){} bool PodeDisparar() const{return municao>0;} bool Disparar(){if(!PodeDisparar())return false;--municao;return true;} int Municao() const{return municao;} };\n\nint main() {\n    int m=2,t=3;\n    Arma a(m); int sucessos=0;\n    for(int i=0;i<t;++i) if(a.Disparar()) ++sucessos;\n    std::cout<<sucessos<<\" \"<<a.Municao();\n    return 0;\n}\n",
            "obs": "Saída esperada: 2 0\nA terceira tentativa falha porque a munição chegou a zero."
          },
          "flashcards": [
            {
              "p": "O que indica const após a assinatura de um método?",
              "r": "Que o método não modifica membros comuns do objeto por esse acesso."
            },
            {
              "p": "Por que bool Disparar() const { --municao; return true; } não compila com membro comum?",
              "r": "O método const não permite alterar municao. Retire const da ação, mantendo const na consulta."
            },
            {
              "p": "Munição 1, duas chamadas a Disparar; quantas dão certo?",
              "r": "Uma; a segunda falha."
            }
          ]
        },
        {
          "id": "8.5",
          "dia": 5,
          "titulo": "Arquivos .h e .cpp",
          "objetivo": "Separar interface e implementação em arquivos .h e .cpp.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar arquivos .h e .cpp, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "À medida que o RPG cresce, vários arquivos precisam conhecer Player sem copiar sua implementação. Cabeçalhos declaram o tipo; fontes definem métodos. O linker reúne as unidades compiladas."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "Player.h contém class Player e declarações. Player.cpp inclui \"Player.h\" e define int Player::Vida() const { return vida; }. :: qualifica o nome no escopo da classe. Proteja o cabeçalho com #pragma once (MSVC/GCC) ou include guards. Compile todos os .cpp necessários, não o cabeçalho isoladamente. O laboratório aceita um único .cpp; use a versão reunida para testes de saída."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A classe contém a declaração e a definição aparece depois. Essa forma permite testar no laboratório."
            },
            {
              "h": "Aplicação prática no PC",
              "t": "No ZIP, abra exemplos/08-arquivos no Explorador. No Visual Studio, crie projeto Console C++ vazio (ou remova main gerado) e adicione os três arquivos existentes ao projeto. Selecione Debug e compile. No Developer Command Prompt, também funciona: cl /EHsc /std:c++17 main.cpp Player.cpp /Fe:rpg.exe. Execute rpg.exe. Em GCC: g++ -std=c++17 main.cpp Player.cpp -o rpg. A saída deve ser 7. Remova Player.cpp da compilação, observe o erro de ligação e restaure."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "int Vida() const {return vida;} fora da classe, sem Player::, está correto? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Arquivos .h e .cpp",
            "texto": "#include <iostream>\n\nclass Recompensa { public: int Valor(int n) const; };\nint Recompensa::Valor(int n) const {return n*2;}\n\nint main() {\n    int n=4;\n    Recompensa r;\n    std::cout<<r.Valor(n);\n    return 0;\n}\n",
            "obs": "Saída esperada: 8\nA classe contém a declaração e a definição aparece depois. Essa forma permite testar no laboratório."
          },
          "flashcards": [
            {
              "p": "O que Player::Vida identifica?",
              "r": "O método Vida no escopo de Player."
            },
            {
              "p": "int Vida() const {return vida;} fora da classe, sem Player::, está correto?",
              "r": "Não. A definição externa de método precisa da qualificação Player:: e assinatura compatível."
            },
            {
              "p": "Se main inclui Player.h mas Player.cpp não entra na compilação, o que pode ocorrer?",
              "r": "Erro de ligação por definição ausente."
            }
          ]
        }
      ],
      "quiz": [
        {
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
          "p": "Por que usar #pragma once no cabeçalho?",
          "op": [
            "Executar main apenas uma vez.",
            "Evitar inclusão repetida na mesma unidade de tradução.",
            "Compilar sem linker.",
            "Ocultar métodos privados."
          ],
          "certa": 1,
          "exp": "O cabeçalho não deve redefinir a classe a cada inclusão."
        }
      ]
    },
    {
      "n": 9,
      "titulo": "Orientação a objetos e depuração",
      "subtitulo": "Combate extensível",
      "objetivo": "Distinguir herança, composição e polimorfismo e usar ferramentas de depuração.",
      "erros": [
        "Usar herança para relação tem-um.",
        "Passar objeto derivado por valor como base.",
        "Omitir destrutor virtual em interface proprietária.",
        "Confundir código compilado com código correto; não reproduzir o bug."
      ],
      "mini": {
        "titulo": "Combate extensível",
        "descricao": "Crie um sistema de combate que aceite inimigos e armas diferentes e tenha componentes de vida reutilizáveis.",
        "passos": [
          "Crie classe Vida com Dano e Valor. Componha Vida em Player e inimigos.",
          "Defina interface Ataque com Dano() const virtual puro e destrutor virtual. Crie duas armas com dano distinto; chame por referência base.",
          "Defina inimigos com comportamento virtual; use override e referências para evitar fatiamento. Acrescente um terceiro tipo sem alterar a função de combate.",
          "Introduza bug proposital de sinal na função de dano; use Debug, breakpoint e Call Stack para identificar a origem. Registre entradas, valor observado, causa e correção.",
          "Teste os tipos de ataque, vida zero, dano no limite e troca de arma. Verifique compilação, comportamento e ausência de acessos inválidos."
        ],
        "desafio": "Critério: a função de combate funciona com nova arma sem if de tipo, vida reutilizável por composição, registro de depuração e pelo menos 6 testes.",
        "pc": true
      },
      "licoes": [
        {
          "id": "9.1",
          "dia": 1,
          "titulo": "Herança e composição",
          "objetivo": "Escolher herança para relação de tipo e composição para relação de parte.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar herança e composição, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Um chefe é um tipo de inimigo; um inimigo tem vida. Não faz sentido herdar de Vida apenas para reutilizar código. Composição permite trocar partes com menos acoplamento."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "class Chefe : public Inimigo declara herança pública. A classe derivada pode usar a interface pública e membros protected da base, mas não private diretamente. class Inimigo { Vida vida; }; declara composição: o membro é parte do objeto e dura enquanto ele dura. Prefira composição quando não há relação de substituição."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Inimigo não replica a regra de vida: apenas delega ao objeto Vida."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "class Player : public Arma faz sentido só para reaproveitar munição? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Herança e composição",
            "texto": "#include <iostream>\n#include <algorithm>\n\nclass Vida {int v=10; public: void Dano(int n){v=std::max(0,v-n);} int Valor()const{return v;} };\nclass Inimigo {Vida vida; public: void Receber(int n){vida.Dano(n);} int HP()const{return vida.Valor();} };\n\nint main() {\n    int n=3;\n    Inimigo e; e.Receber(n); std::cout<<e.HP();\n    return 0;\n}\n",
            "obs": "Saída esperada: 7\nInimigo não replica a regra de vida: apenas delega ao objeto Vida."
          },
          "flashcards": [
            {
              "p": "O que composição representa?",
              "r": "Um objeto contém ou usa outro como parte."
            },
            {
              "p": "class Player : public Arma faz sentido só para reaproveitar munição?",
              "r": "Não: Player não é uma Arma. Use um membro Arma."
            },
            {
              "p": "Um jogador tem uma arma. Composição ou herança?",
              "r": "Composição."
            }
          ]
        },
        {
          "id": "9.2",
          "dia": 2,
          "titulo": "Polimorfismo, virtual e override",
          "objetivo": "Usar funções virtuais e override sem copiar objetos derivados.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar polimorfismo, virtual e override, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "A mesma função de combate pode chamar ataques diferentes sem conhecer todos os tipos de inimigo. O polimorfismo escolhe a implementação do tipo real quando a chamada virtual ocorre por referência ou ponteiro base."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "virtual int Dano() const permite despacho dinâmico; int Dano() const override na derivada exige assinatura compatível. virtual ~Inimigo() = default permite destruição segura via ponteiro base proprietário. Passar por valor como Inimigo pode fatiar o objeto e perder a parte derivada."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A referência não cria uma cópia do inimigo. A função virtual retorna 12 para Chefe."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Dano() override sem const quando a base exige const: compila? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Polimorfismo, virtual e override",
            "texto": "#include <iostream>\n\nstruct Inimigo {virtual int Dano()const{return 5;} virtual ~Inimigo()=default;};\nstruct Chefe:Inimigo {int Dano()const override{return 12;} };\nint Calcular(const Inimigo& e){return e.Dano();}\n\nint main() {\n    int n=1;\n    Inimigo comum; Chefe chefe;\n    if(n==0)std::cout<<Calcular(comum); else std::cout<<Calcular(chefe);\n    return 0;\n}\n",
            "obs": "Saída esperada: 12\nA referência não cria uma cópia do inimigo. A função virtual retorna 12 para Chefe."
          },
          "flashcards": [
            {
              "p": "Por que usar override?",
              "r": "O compilador verifica se o método sobrescreve uma função virtual."
            },
            {
              "p": "Dano() override sem const quando a base exige const: compila?",
              "r": "Não, override detecta assinatura incompatível."
            },
            {
              "p": "Chefe sobrescreve Dano para 20; Inimigo& ref=chefe; ref.Dano() retorna quanto?",
              "r": "20."
            }
          ]
        },
        {
          "id": "9.3",
          "dia": 3,
          "titulo": "Classes abstratas e componentes",
          "objetivo": "Definir contrato abstrato e integrar componentes por composição.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar classes abstratas e componentes, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Objetos interativos podem exigir uma ação comum, mas portas e baús reagem de formas distintas. Uma classe abstrata define o contrato sem exigir que todos compartilhem dados ou uma implementação padrão."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "virtual int Usar() const = 0 declara função virtual pura; a classe é abstrata e não pode ser instanciada diretamente. Derivadas concretas implementam funções puras restantes. Use destrutor virtual na interface. Um componente de vida pode ser membro de classes concretas, independentemente de herança."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Porta e Bau implementam o mesmo contrato com retornos diferentes."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Porta sobrescreve Abrir, mas a interface exige Usar; Porta é concreta? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Classes abstratas e componentes",
            "texto": "#include <iostream>\n\nstruct Interagivel {virtual int Usar()const=0; virtual ~Interagivel()=default;};\nstruct Porta:Interagivel{int Usar()const override{return 1;}};\nstruct Bau:Interagivel{int Usar()const override{return 2;}};\nint Acionar(const Interagivel& i){return i.Usar();}\n\nint main() {\n    int n=0;\n    Porta p; Bau b; if(n==0)std::cout<<Acionar(p);else std::cout<<Acionar(b);\n    return 0;\n}\n",
            "obs": "Saída esperada: 1\nPorta e Bau implementam o mesmo contrato com retornos diferentes."
          },
          "flashcards": [
            {
              "p": "O que = 0 significa em uma declaração virtual?",
              "r": "Uma função virtual pura."
            },
            {
              "p": "Porta sobrescreve Abrir, mas a interface exige Usar; Porta é concreta?",
              "r": "Não, ainda falta implementar Usar com a assinatura exigida."
            },
            {
              "p": "Interagivel possui Usar virtual puro; posso criar Interagivel x?",
              "r": "Não, é abstrata."
            }
          ]
        },
        {
          "id": "9.4",
          "dia": 4,
          "titulo": "Breakpoints e inspeção de variáveis",
          "objetivo": "Encontrar erros lógicos usando breakpoints, inspeção e passos.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar breakpoints e inspeção de variáveis, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Um programa pode compilar e ainda dar dano errado. Antes de alterar código, reproduza o erro com entrada conhecida, compare estado esperado e real e localize a primeira divergência."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "Breakpoint pausa antes da instrução indicada, quando há código executável associado. Em Visual Studio com configuração Debug: F9 alterna breakpoint, F5 inicia/continua, F10 Step Over, F11 Step Into, Shift+F11 Step Out (atalhos padrão). Locals/Autos mostram variáveis; Watch permite acompanhar expressões. Não altere valores no depurador para mascarar o bug."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Dano(8,3) retorna 5. Recrie o bug substituindo - por + e observe 11."
            },
            {
              "h": "Aplicação prática no PC",
              "t": "No Visual Studio, crie um projeto Console C++, copie o exemplo, selecione Debug e marque a linha return dentro de Dano (F9). Inicie F5, inspecione vida e n em Debug > Windows > Locals; F10 avança sem entrar em chamadas, F11 entra quando possível. Pare a sessão, reproduza a versão com soma, corrija e repita. No laboratório, só é possível executar e comparar saída; a atividade de breakpoint exige o depurador real."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "O programa de dano compila mas aumenta vida. É erro de compilação? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Breakpoints e inspeção de variáveis",
            "texto": "#include <iostream>\n#include <algorithm>\n\nint Dano(int vida,int n){return std::max(0,vida-n);}\n\nint main() {\n    int v=8,n=3;\n    std::cout<<Dano(v,n);\n    return 0;\n}\n",
            "obs": "Saída esperada: 5\nDano(8,3) retorna 5. Recrie o bug substituindo - por + e observe 11."
          },
          "flashcards": [
            {
              "p": "Qual a finalidade de um breakpoint?",
              "r": "Pausar a execução para inspecionar o estado."
            },
            {
              "p": "O programa de dano compila mas aumenta vida. É erro de compilação?",
              "r": "Não. É erro lógico; troque a soma pela subtração e trate o limite."
            },
            {
              "p": "Vida 8, dano 3; após vida += dano, qual valor observado e esperado?",
              "r": "Observado 11; esperado 5."
            }
          ]
        },
        {
          "id": "9.5",
          "dia": 5,
          "titulo": "Call stack e diagnóstico de bugs",
          "objetivo": "Usar call stack para localizar origem de falhas e testar correções.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar call stack e diagnóstico de bugs, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Um dano incorreto pode nascer em uma função chamada por várias outras. A pilha de chamadas mostra o caminho até o ponto pausado; não confunda erro de compilação, lógica e execução."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "Call Stack mostra quadros das chamadas ativas, normalmente com função atual no topo. Em Debug > Windows > Call Stack, selecione um quadro para ver seu contexto. F11 entra e Shift+F11 sai da função. Uma entrada inválida tratada não é crash; divisão inteira por zero é comportamento indefinido, não uma exceção C++ garantida."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "A sequência de chamadas é main → Atacar → Calcular."
            },
            {
              "h": "Aplicação prática no PC",
              "t": "Coloque breakpoint em Calcular no Visual Studio Debug. Pressione F5 e abra Debug > Windows > Call Stack. Localize Calcular, Atacar e main, examine parâmetros em cada quadro. No exemplo de divisão, teste a condição n==0 sem executar uma divisão inválida. Use a janela Output/Errors para diferenciar compilação de execução."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Dividir int por zero sempre lança uma exceção C++ que catch captura? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Call stack e diagnóstico de bugs",
            "texto": "#include <iostream>\n\nint Calcular(int b,int bonus){return b+bonus;}\nint Atacar(int b,int bonus){return Calcular(b,bonus);}\n\nint main() {\n    int b=5,n=2;\n    std::cout<<Atacar(b,n);\n    return 0;\n}\n",
            "obs": "Saída esperada: 7\nA sequência de chamadas é main → Atacar → Calcular."
          },
          "flashcards": [
            {
              "p": "O que a call stack mostra?",
              "r": "A cadeia de chamadas atualmente ativas."
            },
            {
              "p": "Dividir int por zero sempre lança uma exceção C++ que catch captura?",
              "r": "Não. É comportamento indefinido. Valide o divisor antes."
            },
            {
              "p": "main chama Atacar, que chama Calcular. Qual função aparece no topo ao pausar em Calcular?",
              "r": "Calcular."
            }
          ]
        }
      ],
      "quiz": [
        {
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
          "p": "O que fazer primeiro ao receber erro de lógica?",
          "op": [
            "Apagar todas as funções.",
            "Reproduzir com entrada e resultado esperado conhecidos.",
            "Trocar de compilador sem investigar.",
            "Ignorar se compilou."
          ],
          "certa": 1,
          "exp": "Reproduzir permite localizar a primeira divergência."
        }
      ]
    },
    {
      "n": 10,
      "titulo": "C++ moderno aplicado a jogos",
      "subtitulo": "Simulação de sobrevivência",
      "objetivo": "Usar STL, lambdas, templates introdutórios e máquinas de estados no gameplay.",
      "erros": [
        "Usar [] em map para consulta sem perceber inserção.",
        "Presumir ordem em unordered_map.",
        "Usar >= como comparador de sort.",
        "Guardar ponteiro pendente ou criar ciclo shared_ptr.",
        "Usar assert para validar dados de usuário em Release."
      ],
      "mini": {
        "titulo": "Simulador de sobrevivência",
        "descricao": "Integre inventário, recursos, combate e máquina de estados em um pequeno jogo de console.",
        "passos": [
          "Crie enum class Estado com Explorando, Combate, Ferido e Derrotado. Defina tabela de eventos e transições, incluindo estado terminal.",
          "Use vector para itens em sequência e map ou unordered_map para quantidades por ID. Consultas não inserem. Use count_if para contar inimigos vivos.",
          "Use classes de vida e ataque das semanas anteriores; prefira valores, referências ou unique_ptr quando propriedade exclusiva é necessária.",
          "Separe lógica de entrada e saída. Implemente funções puras de transição e testes com assert em Debug. Teste também por execução com entradas conhecidas.",
          "Implemente game loop com ações explorar, coletar, lutar, curar e sair; derrota encerra; objetivo de coletar 3 recursos e sair vivo. Teste entrada inválida e limites."
        ],
        "desafio": "Critério: vitória, derrota e saída funcionam; estados válidos; recursos nunca negativos; pelo menos 8 testes incluindo transições proibidas. Faça uma alteração autoral sem solução pronta.",
        "pc": true
      },
      "licoes": [
        {
          "id": "10.1",
          "dia": 1,
          "titulo": "STL, vector, map e unordered_map",
          "objetivo": "Escolher vector, map e unordered_map para dados de gameplay.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar stl, vector, map e unordered_map, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Inventário pode precisar de busca por ID ou ordem de apresentação. vector organiza sequência; map ordena chaves; unordered_map oferece busca por hash sem ordem garantida."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "std::map<int,int> associa chave a quantidade e ordena por chave; std::unordered_map tem busca média constante, pior caso linear. find retorna iterador ou end(); it->second é valor associado. operator[] insere valor padrão quando a chave falta. Use find para consultar sem alterar. Na Unreal, TArray, TMap e FString são tipos próprios, não substituições sintáticas diretas de vector, map e string."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "find encontra a chave 4 e lê o valor 8 sem inserir nada."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Por que iterar unordered_map para mostrar itens em ordem de ID não é confiável? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: STL, vector, map e unordered_map",
            "texto": "#include <iostream>\n#include <map>\n\n\n\nint main() {\n    int n=4;\n    std::map<int,int> estoque{{1,3},{4,8}};\n    auto it=estoque.find(n);\n    if(it==estoque.end())std::cout<<\"AUSENTE\";else std::cout<<it->second;\n    return 0;\n}\n",
            "obs": "Saída esperada: 8\nfind encontra a chave 4 e lê o valor 8 sem inserir nada."
          },
          "flashcards": [
            {
              "p": "Qual método busca chave sem inserir?",
              "r": "find()"
            },
            {
              "p": "Por que iterar unordered_map para mostrar itens em ordem de ID não é confiável?",
              "r": "A ordem não é garantida. Use map ou ordene uma sequência separada."
            },
            {
              "p": "Consultar mapa[9] quando a chave não existe insere?",
              "r": "Sim, cria o valor padrão para a chave."
            }
          ]
        },
        {
          "id": "10.2",
          "dia": 2,
          "titulo": "Algoritmos e lambdas",
          "objetivo": "Aplicar algoritmos STL e lambdas para filtrar e ordenar.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar algoritmos e lambdas, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Selecionar inimigos vivos ou ordenar pontuações são tarefas recorrentes. Algoritmos já implementados expressam a intenção e reduzem a duplicação de loops."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "std::count_if(inicio,fim,predicado) conta elementos aprovados; std::sort ordena intervalo mutável. [](int v){return v>0;} é uma lambda sem captura. [limite] copia a variável externa para a função; [&limite] referencia, exigindo vida válida. O comparador de sort deve definir ordenação estrita; use > para decrescente, nunca >=."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "O predicado rejeita 0 e aprova 5 e 2; a contagem final é 2."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "sort com comparador a>=b é válido? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Algoritmos e lambdas",
            "texto": "#include <iostream>\n#include <vector>\n#include <algorithm>\n\n\n\nint main() {\n    int a=0,b=5,c=2;\n    std::vector<int> vidas{a,b,c};\n    std::cout<<std::count_if(vidas.begin(),vidas.end(),[](int v){return v>0;});\n    return 0;\n}\n",
            "obs": "Saída esperada: 2\nO predicado rejeita 0 e aprova 5 e 2; a contagem final é 2."
          },
          "flashcards": [
            {
              "p": "O que [limite] faz em uma lambda?",
              "r": "Captura limite por valor."
            },
            {
              "p": "sort com comparador a>=b é válido?",
              "r": "Não. Para elementos iguais retornaria true; use a>b para ordenação decrescente."
            },
            {
              "p": "count_if sobre [0,5,2] com v>0 retorna quanto?",
              "r": "2."
            }
          ]
        },
        {
          "id": "10.3",
          "dia": 3,
          "titulo": "Templates, const e auto",
          "objetivo": "Criar templates simples e distinguir auto de referências.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar templates, const e auto, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "A mesma regra de escolher maior valor funciona para pontos inteiros e velocidades decimais. Templates expressam essa regra sem copiar o corpo da função."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "template<typename T> T Maior(T a,T b) {return a>b?a:b;} permite deduzir T de argumentos compatíveis. auto deduz tipo na inicialização; auto x=valor copia, auto& x=valor referencia, const auto& lê sem copiar. Tipos distintos podem impedir dedução; templates normalmente ficam definidos em cabeçalhos. C++20 acrescenta concepts e ranges; aqui usamos C++17 compatível com o laboratório."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Maior é instanciado com int; a regra também pode operar sobre tipos comparáveis."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Maior(2,3.5) com template de um único T deduz tipo sozinho? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Templates, const e auto",
            "texto": "#include <iostream>\n\n\n\ntemplate<typename T> T Maior(T a,T b){return a>b?a:b;}\n\nint main() {\n    int a=2,b=8;\n    std::cout<<Maior(a,b);\n    return 0;\n}\n",
            "obs": "Saída esperada: 8\nMaior é instanciado com int; a regra também pode operar sobre tipos comparáveis."
          },
          "flashcards": [
            {
              "p": "Qual declaração permite modificar o original sem cópia?",
              "r": "auto& x = valor;"
            },
            {
              "p": "Maior(2,3.5) com template de um único T deduz tipo sozinho?",
              "r": "Não, os argumentos deduzem T diferentes. Use tipos iguais ou Maior<double>(2,3.5)."
            },
            {
              "p": "int v=4; auto x=v; x=9; quanto vale v?",
              "r": "4."
            }
          ]
        },
        {
          "id": "10.4",
          "dia": 4,
          "titulo": "Smart pointers e organização",
          "objetivo": "Modelar propriedade de objetos, observadores e organização de código.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar smart pointers e organização, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Um inventário de objetos polimórficos pode possuir itens exclusivos. Quando várias partes realmente possuem um recurso, shared_ptr administra a duração; observadores não devem prolongá-la sem necessidade."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "vector<unique_ptr<Item>> mantém propriedade exclusiva de vários objetos. make_unique cria; move transfere. shared_ptr compartilha propriedade; weak_ptr observa, lock() devolve shared_ptr válido ou vazio. Evite ciclos de shared_ptr usando weak_ptr onde a relação não é de propriedade. Na Unreal, TUniquePtr/TSharedPtr são para objetos C++ adequados, não para possuir UObject; TObjectPtr/UPROPERTY e TWeakObjectPtr participam de regras próprias do motor."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "O vector possui os itens. erase destrói o primeiro e o segundo permanece disponível."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Por que guardar unique_ptr com push_back(p) falha para p existente? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Smart pointers e organização",
            "texto": "#include <iostream>\n#include <memory>\n#include <vector>\n\nstruct Item {int valor; explicit Item(int v):valor(v){} };\n\nint main() {\n    int a=3,b=7;\n    std::vector<std::unique_ptr<Item>> itens;\n    itens.push_back(std::make_unique<Item>(a));\n    itens.push_back(std::make_unique<Item>(b));\n    itens.erase(itens.begin());\n    std::cout<<itens.front()->valor;\n    return 0;\n}\n",
            "obs": "Saída esperada: 7\nO vector possui os itens. erase destrói o primeiro e o segundo permanece disponível."
          },
          "flashcards": [
            {
              "p": "O que weak_ptr::lock() retorna após o objeto expirar?",
              "r": "Um shared_ptr vazio."
            },
            {
              "p": "Por que guardar unique_ptr com push_back(p) falha para p existente?",
              "r": "unique_ptr não é copiável. Transfira com std::move(p) ou construa diretamente no container."
            },
            {
              "p": "weak_ptr mantém objeto vivo quando o último shared_ptr é destruído?",
              "r": "Não."
            }
          ]
        },
        {
          "id": "10.5",
          "dia": 5,
          "titulo": "Máquinas de estados e testes",
          "objetivo": "Representar regras de transição e testar estados de gameplay.",
          "pronto": true,
          "minutos": 60,
          "aprendi": "Consigo explicar máquinas de estados e testes, prever o exemplo, corrigir o bug e implementar uma solução nova sem ajuda.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Um inimigo não deveria estar perseguindo e morto simultaneamente. Estados explícitos e eventos permitem decidir transições válidas. Testes independentes verificam regras sem renderização."
            },
            {
              "h": "Sintaxe, significado e funcionamento",
              "t": "enum class Estado { Calmo, Alerta, Derrotado }; delimita os estados. Uma função Estado Atualizar(Estado atual,int evento) retorna estado novo, sem entrada/saída; isso facilita testar. switch trata cada estado. Defina estado inicial, eventos, transições proibidas e estado terminal. assert verifica condições em builds sem NDEBUG; em Release pode ser removido. Testes externos continuam necessários."
            },
            {
              "h": "Acompanhe o exemplo",
              "t": "Estado Calmo recebe ruído e vira Alerta. Estados terminais não voltam por evento comum."
            },
            {
              "h": "Depure antes de corrigir",
              "t": "Dois bools perseguindo=true e derrotado=true violam regra. Como representar? Pense na causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Como testar",
              "t": "Preveja a saída do exemplo, execute no laboratório e compare. Para o desafio, teste os valores normais, os limites e entradas inválidas. Os testes de saída não verificam se você respeitou a estrutura de classes pedida; confira também a implementação."
            },
            {
              "h": "Prática independente",
              "t": "Escreva a regra em português, identifique os dados e implemente o primeiro desafio. Resolva a transferência sem consultar a solução. No iPhone, salve o rascunho para compilar depois."
            }
          ],
          "codigo": {
            "titulo": "Exemplo guiado: Máquinas de estados e testes",
            "texto": "#include <iostream>\n\nenum class Estado{Calmo,Alerta,Derrotado};\nEstado Atualizar(Estado e,int evento){if(e==Estado::Derrotado||evento==2)return Estado::Derrotado;return evento==0?Estado::Alerta:Estado::Calmo;}\n\nint main() {\n    int e=0,n=0;\n    std::cout<<static_cast<int>(Atualizar(static_cast<Estado>(e),n));\n    return 0;\n}\n",
            "obs": "Saída esperada: 1\nEstado Calmo recebe ruído e vira Alerta. Estados terminais não voltam por evento comum."
          },
          "flashcards": [
            {
              "p": "Por que separar Atualizar de cout e cin?",
              "r": "Para testar a lógica com entradas e retornos previsíveis."
            },
            {
              "p": "Dois bools perseguindo=true e derrotado=true violam regra. Como representar?",
              "r": "Use enum class com estados mutuamente exclusivos e controle transições."
            },
            {
              "p": "Derrotado é terminal; ouvir ruído deve mudar para Alerta?",
              "r": "Não. Deve permanecer Derrotado."
            }
          ]
        }
      ],
      "quiz": [
        {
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
          "p": "O que acontece com assert quando NDEBUG está definido?",
          "op": [
            "Sempre lança exceção.",
            "Pode ser desativado pela macro.",
            "Sempre encerra o jogo.",
            "Passa a testar o dobro."
          ],
          "certa": 1,
          "exp": "Não dependa de assert para validar entrada do usuário em Release."
        }
      ]
    },
    {
      "n": 11,
      "titulo": "Introdução à Unreal Engine 5 com C++",
      "subtitulo": "Personagem jogável",
      "objetivo": "Navegar no editor, compreender o framework e desenvolver vida, movimento e stamina.",
      "erros": [
        "Compilar código com APIs Unreal em projeto Console App.",
        "Modificar .generated.h manualmente ou esquecer Super em overrides.",
        "Adicionar contexto de input duas vezes ou ignorar Canceled.",
        "Usar Tick como relógio de frequência fixa ou alterar vida diretamente pelo HUD."
      ],
      "mini": {
        "titulo": "Personagem com vida, stamina e corrida",
        "descricao": "Integre as cinco aulas em um projeto Fuga com template, personagem, componente e input. Não precisa criar movimentação do zero.",
        "pc": true,
        "passos": [
          "Crie Fuga, L_Fuga e StudyProbe (11.1).",
          "Adicione Vitals ao personagem e teste instâncias independentes (11.2).",
          "Verifique GameMode, câmera e ciclo de vida; use breakpoint (11.3).",
          "Mapeie IA_Sprint e implemente corrida, consumo e recuperação (11.4).",
          "Implemente ApplyDamage/Heal, valide limites e derrota (11.5).",
          "Aceitação: movimento e câmera do template, vida 0..MaxHealth, stamina 0..MaxStamina, corrida e recuperação coerentes; teste em 30 e 60 FPS. Registre resultados e faça backup antes de avançar."
        ],
        "desafio": "Altere taxas de stamina e dano sem quebrar limites."
      },
      "licoes": [
        {
          "id": "11.1",
          "dia": 1,
          "titulo": "Criar e compilar um projeto C++ na UE5",
          "objetivo": "Criar e compilar um projeto C++ na UE5.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "A engine oferece um mundo, entrada, física e renderização; você programa regras, não recria o motor."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "Um projeto .uproject descreve módulos e plugins. Source contém .h, .cpp e .Build.cs. UBT resolve módulos e invoca o compilador; UHT gera metadados para classes refletidas. Development Editor / Win64 compila o alvo do editor; Play in Editor (PIE) inicia uma sessão de jogo, não um executável distribuível."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "Instale a Unreal Engine 5 pelo Epic Games Launcher e Visual Studio com Desenvolvimento de jogos com C++, MSVC e Windows SDK compatíveis com a versão instalada (confira a matriz oficial). Crie Games > First Person > C++ > Desktop, variante básica se disponível; nome Fuga, pasta curta fora de sincronização automática. Não use projeto de produção."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "No editor, Viewport é a cena; World Outliner lista Actors; Details edita seleção; Content Drawer (Ctrl+Space) mostra assets; Output Log mostra diagnósticos. Salve o mapa como L_Fuga em Content/Maps. Use cubos para chão e paredes; teste Play e Stop."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "Crie Tools > New C++ Class (em algumas versões File > New C++ Class), base Actor, nome StudyProbe. Abra StudyProbe.cpp e encontre BeginPlay gerado. Adicione a linha do exemplo após Super::BeginPlay(). Compile; para mudanças de cabeçalho/reflexão, feche o editor e compile FugaEditor/Development Editor no Visual Studio, depois reabra."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "Arraste StudyProbe de C++ Classes/Fuga para o mapa, salve, pressione Play e filtre Output Log por FUGA. Remova o Actor e repita. Abra Source/Fuga/Fuga.Build.cs e localize Core, CoreUObject e Engine; EnhancedInput será usado depois. Não edite arquivos gerados em Intermediate."
            },
            {
              "h": "Como depurar",
              "t": "Editei o .cpp, mas nenhum log aparece em PIE. O que verificar? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "// Em AStudyProbe::BeginPlay(), após Super::BeginPlay()\nUE_LOG(LogTemp, Display, TEXT(\"FUGA: iniciado\"));",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "Se StudyProbe não estiver no mapa, o log de BeginPlay dele aparece?",
              "r": "Não, salvo se outra instância for criada por código. A classe não é uma instância."
            },
            {
              "p": "Editei o .cpp, mas nenhum log aparece em PIE. O que verificar?",
              "r": "Confirme compilação bem-sucedida, instância no nível correto, filtro do Output Log e execução de BeginPlay."
            },
            {
              "p": "Qual diferença entre UBT, UHT e PIE?",
              "r": "UBT organiza a compilação, UHT gera código de reflexão e PIE executa o jogo no editor."
            }
          ]
        },
        {
          "id": "11.2",
          "dia": 2,
          "titulo": "Entender Actor, Component, Pawn e Character",
          "objetivo": "Entender Actor, Component, Pawn e Character.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Um personagem, uma porta e um componente de vida têm responsabilidades diferentes. Composição evita duplicar regras em cada Actor."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "AActor existe no mundo; UActorComponent adiciona comportamento sem transform próprio; USceneComponent tem transform; APawn pode ser possuído; ACharacter é Pawn especializado com cápsula e CharacterMovement. UObjects são geridos pela coleta de lixo da UE; use referências rastreadas (UPROPERTY/TObjectPtr) para membros UObject quando apropriado, nunca delete um Actor manualmente."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "Abra o Blueprint de personagem do template no Content Browser. Na árvore Components identifique Capsule, Camera e CharacterMovement; selecione cada um para ver Details. No World Outliner selecione uma instância durante PIE."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "Crie Tools > New C++ Class > Actor Component > FugaVitalsComponent. O cabeçalho tem #include \"FugaVitalsComponent.generated.h\" por último. Altere UCLASS para ClassGroup=(Custom), meta=(BlueprintSpawnableComponent) se necessário. Adicione o campo do exemplo na seção public; compile com editor fechado."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "Abra o Blueprint do personagem, Add > FugaVitalsComponent; renomeie o componente Vitals. Compile e salve o Blueprint. Crie outro Actor Blueprint de teste com o mesmo componente e altere MaxHealth em Details sem alterar a classe."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "Não use new/delete para adicionar componentes no editor; para subobjetos nativos de construtor existe CreateDefaultSubobject. Para o restante do curso use o componente Vitals adicionado ao Blueprint do personagem."
            },
            {
              "h": "Como depurar",
              "t": "Adicionei um Actor Component, mas procurei seu transform. Por que não existe? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "// Membro public de UFugaVitalsComponent (.h)\nUPROPERTY(EditAnywhere, BlueprintReadOnly, Category=\"Vitals\", meta=(ClampMin=\"1.0\"))\nfloat MaxHealth = 100.f;",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "Dois personagens usam o mesmo tipo de componente. Alterar a propriedade de uma instância altera a outra?",
              "r": "Não. Cada instância possui seus próprios dados, salvo compartilhamento explícito."
            },
            {
              "p": "Adicionei um Actor Component, mas procurei seu transform. Por que não existe?",
              "r": "UActorComponent não tem transform; SceneComponent tem."
            },
            {
              "p": "Quando usar composição?",
              "r": "Quando um comportamento reutilizável pode ser anexado a objetos de tipos diferentes."
            }
          ]
        },
        {
          "id": "11.3",
          "dia": 3,
          "titulo": "Distinguir regras do jogo, controle e ciclo de vida",
          "objetivo": "Distinguir regras do jogo, controle e ciclo de vida.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "A engine chama eventos. Não crie um while infinito para simular o game loop dentro de BeginPlay."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "GameMode define regras e classes padrão (no multiplayer é do servidor); PlayerController representa controle do jogador; Character contém corpo/movimento. BeginPlay inicializa instância; Tick(DeltaTime) é atualização quando habilitada, não frequência fixa; EndPlay limpa recursos. A configuração do mapa pode substituir o GameMode de Project Settings."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "Em Edit > Project Settings > Maps & Modes veja Default GameMode. Em World Settings confira GameMode Override. Abra o GameMode do template e identifique Default Pawn Class. Não troque a classe por um Pawn vazio que perderá a câmera."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "No StudyProbe, localize o construtor e habilite PrimaryActorTick.bCanEverTick = true. Declare float Elapsed = 0.f; em private no .h. No Tick gerado, após Super::Tick(DeltaTime), some DeltaTime; a cada segundo emita log (use o exemplo)."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "Pressione PIE e compare o log em t.MaxFPS 30 e t.MaxFPS 60 no console de desenvolvimento; restaure t.MaxFPS 0. O relógio não deve duplicar a velocidade. Não use contagem de frames para segundos."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "Use F9 no Visual Studio para marcar breakpoint no BeginPlay; abra o editor por F5 no alvo Development Editor ou anexe ao UnrealEditor do seu projeto (Debug > Attach to Process). Em PIE inspecione this e Elapsed; continue com F5."
            },
            {
              "h": "Como depurar",
              "t": "Contador soma 1 a cada Tick e aumenta em 60 por segundo. Como medir tempo? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "// Em AStudyProbe::Tick(float DeltaTime), depois de Super\nElapsed += DeltaTime;\nwhile (Elapsed >= 1.f) {\n    Elapsed -= 1.f;\n    UE_LOG(LogTemp, Display, TEXT(\"1 segundo de jogo\"));\n}",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "30 frames de 1/30 s e 60 frames de 1/60 s passam quanto tempo?",
              "r": "Aproximadamente um segundo em ambos, sujeito a ponto flutuante."
            },
            {
              "p": "Contador soma 1 a cada Tick e aumenta em 60 por segundo. Como medir tempo?",
              "r": "Some DeltaTime e não o número de frames."
            },
            {
              "p": "Quem determina o Pawn padrão?",
              "r": "GameMode ativo, configurado no projeto ou sobrescrito no mapa."
            }
          ]
        },
        {
          "id": "11.4",
          "dia": 4,
          "titulo": "Adicionar corrida e stamina sem depender de FPS",
          "objetivo": "Adicionar corrida e stamina sem depender de FPS.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Ação do jogador e estado do personagem devem ser separados: apertar Shift pede corrida; a regra decide se ela é permitida."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "Enhanced Input usa Input Action (IA), Input Mapping Context (IMC) e subsystem do jogador local. Started, Completed e Canceled representam mudanças; Triggered pode ocorrer a cada frame. CharacterMovement.MaxWalkSpeed limita velocidade (cm/s). Stamina é recurso consumido por segundo com DeltaTime e limitado por FMath::Clamp. Não multiplique AddMovementInput por DeltaTime no CharacterMovement."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "Confirme Enhanced Input em Edit > Plugins e mantenha o IMC do template já ativo. No Content Browser crie Input > Input Action IA_Sprint, Value Type Digital (bool); abra o IMC realmente usado pelo personagem e adicione IA_Sprint → Left Shift. Verifique no Blueprint do template onde o contexto é adicionado (não adicione duas vezes)."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "No FugaVitalsComponent.h declare em public: UFUNCTION(BlueprintCallable) void SetSprintRequested(bool bRequested); e propriedades BlueprintReadOnly float Stamina = 100.f; float MaxStamina = 100.f;. Em private: bool bWantsSprint = false;. No construtor habilite PrimaryComponentTick.bCanEverTick = true. Declare override de TickComponent conforme assinatura gerada."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "No .cpp inclua GameFramework/Character.h e GameFramework/CharacterMovementComponent.h. Defina SetSprintRequested atribuindo bWantsSprint. Em TickComponent após Super implemente o exemplo. A regra consome enquanto Shift está pressionado e há movimento; ao esgotar, exija soltar Shift para voltar a correr (bWantsSprint = false)."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "No Event Graph do personagem adicione IA_Sprint. Started chama SetSprintRequested(true) no componente Vitals; Completed e Canceled chamam false. Compile BP, Play, caminhe e aperte Shift; solte, pare e repita. Para binding nativo, um Character C++ pode usar Cast<UEnhancedInputComponent>(PlayerInputComponent) e BindAction no SetupPlayerInputComponent com módulo EnhancedInput; não duplique o binding BP."
            },
            {
              "h": "Extensão opcional: binding nativo C++",
              "t": "Se você já domina classes, crie um Character C++ derivado da classe de personagem do template, em vez de substituir a movimentação. Em .Build.cs confirme EnhancedInput; no .h inclua/declare UInputAction e crie UPROPERTY(EditDefaultsOnly, Category=\"Input\") TObjectPtr<UInputAction> SprintAction; declare void StartSprint(); void StopSprint(); e override de SetupPlayerInputComponent(UInputComponent* PlayerInputComponent). No .cpp inclua EnhancedInputComponent.h e InputAction.h. Chame Super::SetupPlayerInputComponent, faça Cast<UEnhancedInputComponent>(PlayerInputComponent) e valide SprintAction. BindAction(SprintAction.Get(), ETriggerEvent::Started, this, &SuaClasse::StartSprint); repita para Completed e Canceled com StopSprint. Em Start/Stop obtenha Vitals por FindComponentByClass<UFugaVitalsComponent>(), valide e chame SetSprintRequested(true/false). Atribua IA_Sprint no Blueprint derivado e mantenha o IMC ativo. Use o binding nativo OU o Blueprint, nunca ambos. Não é requisito para o primeiro protótipo."
            },
            {
              "h": "Como depurar",
              "t": "Completed funciona, mas Cancel não. Qual problema aparece? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "// Em UFugaVitalsComponent::TickComponent, após Super\nif (ACharacter* C = Cast<ACharacter>(GetOwner())) {\n    const bool bMoving = C->GetVelocity().SizeSquared2D() > 1.f;\n    const bool bRun = bWantsSprint && bMoving && Stamina > 0.f;\n    Stamina = FMath::Clamp(Stamina + (bRun ? -20.f : 10.f) * DeltaTime, 0.f, MaxStamina);\n    if (Stamina <= 0.f) bWantsSprint = false;\n    C->GetCharacterMovement()->MaxWalkSpeed = bRun && Stamina > 0.f ? 650.f : 350.f;\n}",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "Stamina 50, corrida por 2 s com consumo 20/s: quanto resta?",
              "r": "10, se não houver outra regra atuando."
            },
            {
              "p": "Completed funciona, mas Cancel não. Qual problema aparece?",
              "r": "A corrida pode permanecer solicitada; ligue Canceled a false também."
            },
            {
              "p": "Quem decide velocidade final?",
              "r": "A regra de gameplay no componente, e CharacterMovement aplica o limite."
            }
          ]
        },
        {
          "id": "11.5",
          "dia": 5,
          "titulo": "Expor atributos e funções C++ a Blueprints",
          "objetivo": "Expor atributos e funções C++ a Blueprints.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Blueprints são úteis para conectar assets e eventos; C++ mantém as regras consistentes. Não deixe a UI escrever diretamente em vida."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "UCLASS marca classe refletida; GENERATED_BODY() insere declarações geradas; UPROPERTY controla reflexão, editor e exposição a BP; UFUNCTION(BlueprintCallable) permite chamar função; BlueprintPure consulta dados sem efeitos pretendidos. EditAnywhere não implica BlueprintReadWrite. Inclua .generated.h por último; mude cabeçalhos com o editor fechado."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "No componente FugaVitalsComponent, adicione Health = 100.f como VisibleAnywhere, BlueprintReadOnly, Category=\"Vitals\"; declare BeginPlay override em protected, e ApplyDamage/Heal como BlueprintCallable em public. No BeginPlay chame Super; MaxHealth = FMath::Max(1.f,MaxHealth); Health = MaxHealth. Mantenha MaxStamina positivo."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "Implemente ApplyDamage conforme o exemplo. Para Heal, ignore valor não positivo ou personagem derrotado (Health <= 0); limite a MaxHealth. Em ambos, não altere vida por fora dessas funções. Em TickComponent, se derrotado, limpe bWantsSprint, ponha MaxWalkSpeed = 0 e retorne antes de atualizar a stamina."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "Feche editor, compile Development Editor, reabra. No BP do personagem, arraste Vitals e busque ApplyDamage e Heal. Para teste temporário, adicione ação de debug por tecla (ou use Trigger Box com overlap na próxima semana), remova o teste depois."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "Crie um BP derivado ou altere MaxHealth do componente em Details. Teste 100 → 70 → 90 → 100 → 0. Use breakpoints para conferir Amount e Health antes/depois."
            },
            {
              "h": "Como depurar",
              "t": "UHT acusa erro após mover o generated.h. Como corrigir? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "// .h, em public\nUFUNCTION(BlueprintCallable, Category=\"Vitals\")\nvoid ApplyDamage(float Amount);\n// .cpp\nvoid UFugaVitalsComponent::ApplyDamage(float Amount) {\n    if (Amount > 0.f && Health > 0.f)\n        Health = FMath::Clamp(Health - Amount, 0.f, MaxHealth);\n}",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "BlueprintReadOnly permite chamar ApplyDamage?",
              "r": "Sim: a propriedade é só leitura, mas UFUNCTION BlueprintCallable é chamada independente."
            },
            {
              "p": "UHT acusa erro após mover o generated.h. Como corrigir?",
              "r": "Deixe generated.h como último include do cabeçalho e recompile fechado."
            },
            {
              "p": "Por que não expor Health como gravável?",
              "r": "Evita alterações que violem limites, derrota e efeitos de gameplay."
            }
          ]
        }
      ],
      "quiz": [
        {
          "p": "Qual arquivo descreve o projeto UE?",
          "op": [
            ".uproject",
            ".exe",
            ".png",
            "manifest.json"
          ],
          "certa": 0,
          "exp": "Resposta: .uproject. Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: Development Editor. Revise a explicação e teste o conceito no projeto."
        },
        {
          "p": "Qual tipo adiciona comportamento sem transform?",
          "op": [
            "USceneComponent",
            "UActorComponent",
            "ACharacter",
            "APawn"
          ],
          "certa": 1,
          "exp": "Resposta: UActorComponent. Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: ACharacter. Revise a explicação e teste o conceito no projeto."
        },
        {
          "p": "Qual classe define o Pawn padrão?",
          "op": [
            "Widget",
            "StaticMesh",
            "GameMode",
            "Texture"
          ],
          "certa": 2,
          "exp": "Resposta: GameMode. Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: Somar DeltaTime. Revise a explicação e teste o conceito no projeto."
        },
        {
          "p": "Qual evento usar para pedir corrida uma vez?",
          "op": [
            "Triggered a cada frame",
            "Tick sem input",
            "EndPlay",
            "Started"
          ],
          "certa": 3,
          "exp": "Resposta: Started. Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: FMath::Clamp. Revise a explicação e teste o conceito no projeto."
        },
        {
          "p": "Qual macro permite chamada Blueprint?",
          "op": [
            "UFUNCTION(BlueprintCallable)",
            "UPROPERTY(EditAnywhere)",
            "GENERATED_BODY sozinho",
            "UE_LOG"
          ],
          "certa": 0,
          "exp": "Resposta: UFUNCTION(BlueprintCallable). Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: Último include do cabeçalho. Revise a explicação e teste o conceito no projeto."
        }
      ]
    },
    {
      "n": 12,
      "titulo": "Primeiro jogo na Unreal Engine 5",
      "subtitulo": "Exploração e fuga",
      "objetivo": "Integrar interação, objetivos, HUD, puzzles e empacotamento em um jogo pequeno.",
      "erros": [
        "Não validar o Actor atingido por trace/overlap.",
        "Esquecer de limpar timers ou repetir efeitos em estados terminais.",
        "Recriar widget a cada frame.",
        "Empacotar sem mapa inicial ou testar apenas em PIE."
      ],
      "mini": {
        "titulo": "Fuga — primeiro jogo em primeira pessoa",
        "descricao": "Finalize um pequeno jogo autoral: sala inicial, sala de chave, área de perigo, alavanca de energia e saída. Use formas primitivas e assets leves; o foco é a lógica, não gráficos.",
        "pc": true,
        "passos": [
          "Use o projeto da semana 11 e construa duas salas com cubos, corredor, porta e saída. Adicione FindTarget e IA_Interact (12.1).",
          "Crie chave, alavanca e porta interativas; saída deve depender de chave e energia (12.2).",
          "Adicione área de dano periódico e lanterna (12.3).",
          "Crie HUD, objetivo, estados terminais e áudio de feedback (12.4).",
          "Implemente menu, reinício e empacotamento Development Windows (12.5).",
          "Aceitação: E interage sem atravessar parede; F alterna luz; Shift usa stamina; puzzle abre uma vez; perigo para ao sair; vitória/derrota exclusivas; reinício restaura estado; menu funciona no executável.",
          "Faça três sessões completas: vitória, derrota, reinício. Registre bugs e corrija. Só marque concluído quando o executável abrir e os testes passarem."
        ],
        "desafio": "Adicione uma segunda pista opcional ao puzzle sem modificar a regra central nem aumentar o escopo do jogo."
      },
      "licoes": [
        {
          "id": "12.1",
          "dia": 1,
          "titulo": "Colisões, overlap e interação por Line Trace",
          "objetivo": "Colisões, overlap e interação por Line Trace.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Interagir exige saber o alvo e a distância. Overlap detecta entrada em um volume; trace consulta o caminho entre dois pontos."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "Block impede passagem ou encerra trace no canal escolhido; Overlap sinaliza interseção se configurado; Ignore não participa. FHitResult contém resultado. LineTraceSingleByChannel retorna o primeiro bloqueio no canal. Distâncias padrão em centímetros. Não atravesse paredes ou interaja com o próprio Pawn."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "No L_Fuga, adicione Trigger Box perto da saída. Em Details, confirme Generate Overlap Events no volume e na cápsula do Pawn. Use preset Trigger ou configuração equivalente. No Level Blueprint, selecione Trigger Box, Add Event > OnActorBeginOverlap; compare Other Actor com Get Player Character antes de imprimir mensagem."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "Crie uma classe C++ Actor Component FugaInteractComponent, habilite BlueprintSpawnableComponent e adicione ao BP do personagem. Em public declare UFUNCTION(BlueprintCallable) AActor* FindTarget() const;. No .cpp inclua GameFramework/Pawn.h, GameFramework/Controller.h e Engine/World.h e CollisionQueryParams.h. Implemente o exemplo."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "Crie IA_Interact digital, mapeie E no IMC existente. No BP do personagem, IA_Interact Started chama FindTarget no componente e Is Valid no retorno; Print String do nome só se válido. No nível, configure cubos para bloquear Visibility, inclusive paredes. Teste 300 cm, fora de alcance e com parede entre câmera e alvo."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "Para depurar, use DrawDebugLine (include DrawDebugHelpers.h) no C++ ou trace de debug temporário no BP; remova na versão final. Não faça o trace permanentemente se só precisa dele ao apertar E."
            },
            {
              "h": "Como depurar",
              "t": "O overlap dispara para um objeto físico que não é o jogador. Como evitar? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "AActor* UFugaInteractComponent::FindTarget() const {\n    const APawn* P = Cast<APawn>(GetOwner());\n    if (!P || !P->GetController() || !GetWorld()) return nullptr;\n    FVector Start; FRotator View;\n    P->GetController()->GetPlayerViewPoint(Start, View);\n    FHitResult Hit;\n    FCollisionQueryParams Params; Params.AddIgnoredActor(P);\n    return GetWorld()->LineTraceSingleByChannel(Hit, Start, Start + View.Vector()*300.f, ECC_Visibility, Params)\n        ? Hit.GetActor() : nullptr;\n}",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "Uma parede bloqueia Visibility antes da chave. Qual alvo o trace retorna?",
              "r": "A parede, não a chave atrás dela."
            },
            {
              "p": "O overlap dispara para um objeto físico que não é o jogador. Como evitar?",
              "r": "Verifique Other Actor ou a classe/componente esperado antes de aplicar a regra."
            },
            {
              "p": "Quando usar overlap em vez de trace?",
              "r": "Quando é necessário detectar entrada em uma área, sem depender da mira."
            }
          ]
        },
        {
          "id": "12.2",
          "dia": 2,
          "titulo": "Portas, chaves e interfaces de interação",
          "objetivo": "Portas, chaves e interfaces de interação.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Uma chave muda o inventário, uma alavanca muda o estado de energia e uma porta consulta ambos. Um contrato comum evita um cast diferente para cada objeto."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "Uma interface UE tem UINTERFACE e uma classe I correspondente. BlueprintNativeEvent permite implementação C++ padrão ou override Blueprint; para chamar implementações refletidas use I...::Execute_Interact(Alvo, Jogador), após ImplementsInterface. Para o protótipo, o componente Vitals mantém bHasKey e bPowerOn, somente mutáveis por funções explícitas."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "Em FugaVitalsComponent.h exponha bHasKey e bPowerOn como BlueprintReadOnly, inicialize false. Crie UFUNCTION BlueprintCallable void CollectKey() e void EnablePower(), implementadas com atribuição true. Crie BlueprintPure bool CanOpenDoor() const que verifica Health > 0, chave e energia. Não consuma chave nesta versão."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "Crie Blueprint Interface BPI_Interactable no Content Browser > Blueprints > Blueprint Interface, função Interact com parâmetro Actor Interactor. Nos BPs BP_Key, BP_Switch e BP_Door adicione a interface em Class Settings > Implemented Interfaces. Use Static Mesh e colisão Block Visibility; no evento Interact use Get Component By Class (FugaVitalsComponent) no Interactor e Is Valid. Se o nó retornar um ActorComponent genérico, use Cast To FugaVitalsComponent antes das chamadas."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "Em BP_Key, chame CollectKey e Destroy Actor só depois de validar; em BP_Switch chame EnablePower e altere material/luz de feedback. BP_Door verifica CanOpenDoor; se verdadeiro e ainda fechada, marque bOpen e desative colisão da malha (Set Collision Enabled No Collision), depois esconda a malha ou use Timeline de rotação de 0 a 90 graus. Se falso, mostre mensagem. O puzzle é achar a chave e ligar a energia."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "No personagem, após FindTarget, verifique Does Implement Interface BPI_Interactable e chame Interact (Message) com Self. Para uma interface nativa C++ separada, crie pelo assistente Unreal Interface e use Execute_Interact; não misture automaticamente o asset BPI com uma interface C++ de outro nome."
            },
            {
              "h": "Extensão opcional: contrato C++ refletido",
              "t": "Crie Tools > New C++ Class > Unreal Interface, nome FugaInteractable. No cabeçalho gerado, inclua UObject/Interface.h antes de FugaInteractable.generated.h; mantenha a classe UFugaInteractable com UINTERFACE(BlueprintType, Blueprintable) e GENERATED_BODY(). Na classe IFugaInteractable com GENERATED_BODY(), declare public: UFUNCTION(BlueprintNativeEvent, BlueprintCallable, Category=\"Fuga\") void Interact(AActor* Interactor);. Uma classe nativa implementa public IFugaInteractable e define Interact_Implementation(AActor* Interactor) override. Para chamar, valide IsValid(Target) e Target->GetClass()->ImplementsInterface(UFugaInteractable::StaticClass()), então IFugaInteractable::Execute_Interact(Target, GetOwner()). Blueprints podem implementar essa interface refletida. Esta é uma alternativa à BPI_Interactable: use apenas um contrato no projeto e adapte os três objetos se migrar."
            },
            {
              "h": "Como depurar",
              "t": "A porta gira mais 90 graus a cada tecla. Qual estado falta? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "// .h de UFugaVitalsComponent, em public\nUFUNCTION(BlueprintPure, Category=\"Fuga\")\nbool CanOpenDoor() const {\n    return Health > 0.f && bHasKey && bPowerOn;\n}",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "Chave coletada e energia desligada. Pode abrir?",
              "r": "Não. As duas condições e vida positiva são necessárias."
            },
            {
              "p": "A porta gira mais 90 graus a cada tecla. Qual estado falta?",
              "r": "bOpen: verifique antes de abrir e altere uma única vez."
            },
            {
              "p": "Por que usar interface para Interact?",
              "r": "Para enviar uma ação comum a objetos diferentes sem depender da classe concreta."
            }
          ]
        },
        {
          "id": "12.3",
          "dia": 3,
          "titulo": "Timers, componentes, comunicação e lanterna",
          "objetivo": "Timers, componentes, comunicação e lanterna.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Um perigo periódico precisa aplicar dano em intervalos, não em cada frame. Uma lanterna tem estado simples e pode usar o mesmo sistema de input."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "FTimerHandle identifica timer; GetWorldTimerManager().SetTimer agenda chamada; ClearTimer encerra. Timers são processados no game thread, não threads independentes. Em EndPlay limpe timers que pertencem ao Actor. Para comunicação, prefira referência válida, componente ou delegate em vez de procurar todos os Actors a cada Tick."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "Crie BP_Hazard com Box Collision configurado para overlap com Pawn. Em BeginOverlap, se Other Actor for Get Player Character, guarde referência Vitals; se válida e timer ainda não ativo, Set Timer by Event (1 segundo, Looping), guarde Return Value. Evento chama ApplyDamage(15) somente se referência válida e Health > 0; caso contrário Clear and Invalidate Timer by Handle."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "Em EndOverlap do mesmo jogador, limpe timer e referência. Em Event EndPlay, limpe timer. Para múltiplas cápsulas, filtre Other Comp para a cápsula do personagem e não inicie vários timers. O equivalente nativo usa FTimerHandle e SetTimer no Actor; exemplo abaixo usa função sem argumentos."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "No BP do personagem adicione Spot Light filho da câmera; inicialize visibilidade falsa, configure alcance curto, sombras desligadas para teste leve. Crie IA_Flashlight digital, mapeie F no IMC e Started alterna visibilidade via Set Visibility usando NOT Is Visible. Não alterne a cada Triggered."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "Teste entrar por três segundos, sair, aguardar; dano deve parar. Teste F repetidamente e enquanto derrota; na aula seguinte impeça input quando a partida terminar."
            },
            {
              "h": "Como depurar",
              "t": "Saí da área mas continuo perdendo vida. O que verificar? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "// Em AActor derivado: membro FTimerHandle DamageTimer;\n// declaração void DamagePulse(); no .h; include TimerManager.h no .cpp\n// Ao entrar (após validar alvo):\nGetWorldTimerManager().SetTimer(DamageTimer, this, &AHazard::DamagePulse, 1.f, true);\n// Ao sair e no EndPlay:\nGetWorldTimerManager().ClearTimer(DamageTimer);",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "Timer 1 s, dano 15, três pulsos a partir de 100. Vida?",
              "r": "55, se não houver cura ou outro dano."
            },
            {
              "p": "Saí da área mas continuo perdendo vida. O que verificar?",
              "r": "ClearTimer no EndOverlap, identificação do mesmo jogador e referências."
            },
            {
              "p": "Por que Started na lanterna?",
              "r": "Uma pressão deve alternar uma vez, não em cada frame enquanto a tecla estiver pressionada."
            }
          ]
        },
        {
          "id": "12.4",
          "dia": 4,
          "titulo": "HUD, áudio, objetivos, vitória e derrota",
          "objetivo": "HUD, áudio, objetivos, vitória e derrota.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "O jogador precisa entender o que aconteceu. O HUD lê os dados; a regra determina um estado terminal; o áudio responde a eventos."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "Use enum class ou UENUM(BlueprintType) para Playing, Won e Lost. Uma transição terminal deve ocorrer uma vez e impedir ações posteriores. UMG cria Widget Blueprint; Create Widget com Owning Player e Add to Viewport exibem a interface. Progress Bar Percent usa 0..1. Play Sound 2D serve feedback sem posição; Play Sound at Location tem posição."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "No FugaVitalsComponent declare UENUM(BlueprintType) enum class EFugaState : uint8 { Playing, Won, Lost }; fora da classe após includes. Adicione UPROPERTY(BlueprintReadOnly) EFugaState State = EFugaState::Playing; e UFUNCTION(BlueprintCallable) void TryWin();. Implemente exemplo; em ApplyDamage, quando Health chega a 0 marque Lost. Ignore dano, cura, coleta, energia, vitória e corrida se State != Playing. CanOpenDoor deve exigir Playing. No Tick terminal ponha velocidade 0 e retorne. Declare os métodos em public para o Blueprint, a enum após o último include e antes da classe. Em SetSprintRequested, se State não for Playing, ignore pedidos de ativação; desativação continua permitida."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "No volume de saída (Trigger Box), filtre jogador, obtenha Vitals e chame TryWin apenas se BP_Door.bOpen (referência editável ao BP_Door ou verificação de CanOpenDoor mais estado de porta). Faça o volume atrás da porta e teste que não é acessível sem abrir. Não permita vitória depois da derrota."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "Content Browser > User Interface > Widget Blueprint WBP_HUD. Designer: duas Progress Bars, texto de objetivo e texto de resultado; âncoras no canto/safe area. Graph: em função de atualização receba Vitals ou obtenha pelo owning player pawn com Is Valid. Percent = Health / MaxHealth e Stamina / MaxStamina (denominadores positivos), textos refletem bHasKey, bPowerOn e State. Atualize via evento/dispatcher ou timer de UI moderado (0,1 s), não recrie widget a cada Tick."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "No BP personagem BeginPlay, Create Widget WBP_HUD com PlayerController local e Add to Viewport uma única vez, guarde referência. Use áudio próprio/licenciado importado via Import (WAV), Play Sound 2D ao coletar chave e ao vencer, ou Play Sound at Location na porta. Dispare uma vez na mudança de estado, não no loop de UI. Quando State terminal, bloqueie IA_Interact, IA_Flashlight e IA_Sprint; use Set Ignore Move Input/Look Input uma vez no controller ou desative movimento; mantenha menu acessível."
            },
            {
              "h": "Como depurar",
              "t": "A música de vitória toca toda atualização do HUD. Qual erro? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "void UFugaVitalsComponent::TryWin() {\n    if (State == EFugaState::Playing && CanOpenDoor()) {\n        State = EFugaState::Won;\n    }\n}",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "Vida 25 de máximo 100: Percent da Progress Bar?",
              "r": "0,25 (não 25)."
            },
            {
              "p": "A música de vitória toca toda atualização do HUD. Qual erro?",
              "r": "O efeito está ligado à leitura do estado, não à transição única."
            },
            {
              "p": "Por que Won e Lost não retornam para Playing por evento comum?",
              "r": "A partida terminou; só reinício explícito cria novo estado."
            }
          ]
        },
        {
          "id": "12.5",
          "dia": 5,
          "titulo": "Menu, reinício e empacotamento para Windows",
          "objetivo": "Menu, reinício e empacotamento para Windows.",
          "pronto": true,
          "minutos": 75,
          "aprendi": "Consigo explicar a regra, escrever uma solução, testar no editor e resolver a transferência em C++ padrão.",
          "blocos": [
            {
              "h": "Por que isso existe no gameplay?",
              "t": "Um protótipo só está completo quando outra pessoa consegue iniciá-lo, jogar, perder ou vencer e recomeçar sem o editor."
            },
            {
              "h": "Sintaxe e funcionamento",
              "t": "Game Default Map é o mapa inicial do executável. Cook converte assets; package reúne código, conteúdo e dependências. Development facilita diagnóstico; Shipping é para distribuição após validar. Open Level recria o mundo e instâncias; GameInstance pode sobreviver à troca de nível, então não guarde estado de partida nele sem reinicialização."
            },
            {
              "h": "Prática no editor — passo 1",
              "t": "Crie mapa L_Menu com câmera/ambiente simples e GameMode sem Pawn jogável (BP_MenuMode derivado de GameModeBase com Default Pawn Class None), atribua no World Settings. Crie WBP_Menu com Jogar e Sair. No Level Blueprint de L_Menu BeginPlay, Create Widget, Add to Viewport, Get Player Controller → Set Input Mode UI Only com widget e Show Mouse Cursor true. Jogar chama Open Level (by Name) L_Fuga; Sair usa Quit Game. Configure Game Default Map L_Menu em Maps & Modes."
            },
            {
              "h": "Prática no editor — passo 2",
              "t": "No L_Fuga use GameMode do template explicitamente em World Settings se necessário, e no personagem BeginPlay Set Input Mode Game Only e cursor false. No WBP_HUD, após Won/Lost, mostre botão Reiniciar; o controller passa a Game and UI ou UI Only e mostra cursor, uma vez. OnClicked chama Open Level L_Fuga. Botão Menu chama Open Level L_Menu. Não pause o mundo sem garantir que o botão continue funcional."
            },
            {
              "h": "Prática no editor — passo 3",
              "t": "Use Save All. Confirme L_Menu e L_Fuga na lista de mapas a incluir em Project Settings > Packaging (ou configuração equivalente na versão instalada). Configure Development e Platforms > Windows > Package Project (em algumas versões File > Package Project). Escolha pasta nova fora do projeto, leia Output Log se falhar. Não apague conteúdo para corrigir erro de cook."
            },
            {
              "h": "Prática no editor — passo 4",
              "t": "Execute o .exe empacotado fora do editor. Teste menu, movimento, sprint, lanterna, puzzle, dano, derrota, reinício e vitória. Confira áudio e HUD. Distribua a pasta empacotada inteira, não apenas .exe. Se há erro de SDK, confirme a versão exigida na documentação; se tela preta, revise mapa padrão e mapas cozidos."
            },
            {
              "h": "Como depurar",
              "t": "Funciona em PIE, mas o pacote abre tela preta. O que verificar? Confira a causa antes de abrir a resposta na atividade."
            },
            {
              "h": "Onde executar",
              "t": "O exemplo abaixo é um trecho de código Unreal, não um programa de console. Insira no contexto indicado; UBT/UHT e os assets do projeto são necessários. O desafio de transferência usa C++17 puro e pode ser compilado pelo laboratório."
            }
          ],
          "codigo": {
            "titulo": "Trecho Unreal Engine 5 — requer projeto UE",
            "texto": "// Em método de um Actor com mundo válido; include Kismet/GameplayStatics.h\nUGameplayStatics::OpenLevel(this, FName(TEXT(\"L_Fuga\")));",
            "obs": "Trecho contextual, não compilável sozinho. Siga os passos acima; não use no laboratório C++17."
          },
          "flashcards": [
            {
              "p": "Qual mapa abre ao executar um pacote se Game Default Map é L_Menu?",
              "r": "L_Menu, a menos que argumento/configuração específica o substitua."
            },
            {
              "p": "Funciona em PIE, mas o pacote abre tela preta. O que verificar?",
              "r": "Game Default Map, mapas incluídos no cook, GameMode/câmera e logs do pacote."
            },
            {
              "p": "Por que entregar a pasta inteira?",
              "r": "O executável depende de assets cozidos, bibliotecas e outros arquivos do pacote."
            }
          ]
        }
      ],
      "quiz": [
        {
          "p": "O que um trace por canal retorna primeiro?",
          "op": [
            "Todos os Actors do mapa",
            "Primeiro bloqueio",
            "A chave sempre",
            "O GameMode"
          ],
          "certa": 1,
          "exp": "Resposta: Primeiro bloqueio. Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: Validar Other Actor. Revise a explicação e teste o conceito no projeto."
        },
        {
          "p": "O que evita abrir porta repetidamente?",
          "op": [
            "Mais um Tick",
            "Mais polígonos",
            "Estado bOpen",
            "Recriar a porta"
          ],
          "certa": 2,
          "exp": "Resposta: Estado bOpen. Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: Contrato comum de interação. Revise a explicação e teste o conceito no projeto."
        },
        {
          "p": "Como parar dano periódico?",
          "op": [
            "SetTimer em todo Tick",
            "Destruir o jogador",
            "Ignorar handle",
            "ClearTimer no fim do overlap"
          ],
          "certa": 3,
          "exp": "Resposta: ClearTimer no fim do overlap. Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: Started. Revise a explicação e teste o conceito no projeto."
        },
        {
          "p": "Qual Percent para vida 50/100?",
          "op": [
            "0.5",
            "50",
            "100",
            "2"
          ],
          "certa": 0,
          "exp": "Resposta: 0.5. Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: Na transição para Won. Revise a explicação e teste o conceito no projeto."
        },
        {
          "p": "Qual configuração indica mapa de entrada?",
          "op": [
            "World Outliner",
            "Game Default Map",
            "Input Action",
            "MaxWalkSpeed"
          ],
          "certa": 1,
          "exp": "Resposta: Game Default Map. Revise a explicação e teste o conceito no projeto."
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
          "exp": "Resposta: Open Level L_Fuga. Revise a explicação e teste o conceito no projeto."
        }
      ]
    }
  ]
};
