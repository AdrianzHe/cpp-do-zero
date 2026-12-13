/* CPP-EDU-05: expansão; IDs e conteúdo anteriores preservados. */
const PENSAR = [
  {
    "t": "quiz",
    "p": "Passo: “guardar quantas moedas o jogador tem”. Qual ferramenta resolve?",
    "op": [
      "Variável",
      "if / else",
      "Mostrar na tela",
      "Conta matemática"
    ],
    "certa": 0,
    "exp": "Guardar uma informação que pode mudar é trabalho de variável: int moedas = 0;"
  },
  {
    "t": "quiz",
    "p": "Passo: “mostrar Game Over para a pessoa”. Qual ferramenta resolve?",
    "op": [
      "Mostrar na tela",
      "Variável",
      "Ler do teclado",
      "switch"
    ],
    "certa": 0,
    "exp": "Mostrar algo para a pessoa = std::cout << \"Game Over\" << std::endl;"
  },
  {
    "t": "quiz",
    "p": "Passo: “esperar a pessoa digitar o nome dela”. Qual ferramenta resolve?",
    "op": [
      "Ler do teclado",
      "Mostrar na tela",
      "if / else",
      "Conta matemática"
    ],
    "certa": 0,
    "exp": "Receber algo da pessoa = std::cin (ou std::getline para frases). O resultado vai para uma variável: std::getline(std::cin, nome);"
  },
  {
    "t": "quiz",
    "p": "Passo: “se o jogador tiver 0 vidas, mostrar Game Over; senão, continuar”. Qual ferramenta resolve?",
    "op": [
      "if / else",
      "Variável",
      "Laço (semana 4)",
      "Ler do teclado"
    ],
    "certa": 0,
    "exp": "Tem um “se... senão...”: é uma decisão. Decisão = if / else."
  },
  {
    "t": "quiz",
    "p": "Passo: “o jogador escolhe 1 para Jogar, 2 para Regras ou 3 para Sair”. Qual ferramenta resolve?",
    "op": [
      "switch",
      "Conta matemática",
      "Variável",
      "Mostrar na tela"
    ],
    "certa": 0,
    "exp": "Um mesmo valor (a opção) com vários caminhos fixos: switch. Um monte de if/else também funcionaria, mas o switch fica bem mais limpo."
  },
  {
    "t": "quiz",
    "p": "Passo: “calcular o preço total (preço vezes quantidade)”. Qual ferramenta resolve?",
    "op": [
      "Conta matemática",
      "switch",
      "Ler do teclado",
      "if / else"
    ],
    "certa": 0,
    "exp": "Calcular é conta: preco * quantidade. O resultado costuma ser guardado em uma variável."
  },
  {
    "t": "quiz",
    "p": "Passo: “descobrir o resto da divisão de um número por 2”. Qual ferramenta resolve?",
    "op": [
      "Conta matemática",
      "switch",
      "Mostrar na tela",
      "Ler do teclado"
    ],
    "certa": 0,
    "exp": "O resto da divisão é uma conta: numero % 2. (Se o resto for 0, o número é par.)"
  },
  {
    "t": "quiz",
    "p": "Passo: “mostrar a mesma mensagem 10 vezes”. Qual ferramenta resolve?",
    "op": [
      "Laço (semana 4)",
      "if / else",
      "Variável",
      "switch"
    ],
    "certa": 0,
    "exp": "Repetir = laço (for ou while). Você aprende a escrever na semana 4. Por enquanto, o importante é reconhecer: se o passo diz “repetir”, a ferramenta é um laço."
  },
  {
    "t": "quiz",
    "p": "Passo: “usar o mesmo cálculo de dano em vários lugares do jogo, sem reescrever”. Qual ferramenta resolve?",
    "op": [
      "Função (semana 5)",
      "Variável",
      "Laço (semana 4)",
      "switch"
    ],
    "certa": 0,
    "exp": "Dar um nome a um bloco de passos e reaproveitar = função. Você aprende na semana 5."
  },
  {
    "t": "quiz",
    "p": "Passo: “só deixa entrar quem tem 18 anos ou mais”. Qual ferramenta resolve?",
    "op": [
      "if / else",
      "switch",
      "Laço (semana 4)",
      "Mostrar na tela"
    ],
    "certa": 0,
    "exp": "Uma regra com condição (idade >= 18) é uma decisão: if / else."
  },
  {
    "t": "quiz",
    "p": "Passo: “guardar se o jogador já pegou a chave (sim ou não)”. Qual ferramenta resolve?",
    "op": [
      "Variável",
      "if / else",
      "Laço (semana 4)",
      "switch"
    ],
    "certa": 0,
    "exp": "Guardar uma informação de sim ou não = variável do tipo bool: bool pegouChave = false;"
  },
  {
    "t": "quiz",
    "p": "Passo: “dar a nota Excelente (9 ou mais), Aprovado (6 ou mais) ou Reprovado”. Qual ferramenta resolve?",
    "op": [
      "if / else",
      "switch",
      "Variável",
      "Mostrar na tela"
    ],
    "certa": 0,
    "exp": "Aqui são faixas de valores (maior ou igual a...), então é if / else if. O switch é melhor para valores exatos, como 1, 2 ou 3."
  },
  {
    "t": "quiz",
    "p": "Passo: “transformar o número do dia da semana (1 a 7) no nome do dia”. Qual ferramenta resolve?",
    "op": [
      "switch",
      "Conta matemática",
      "Variável",
      "Laço (semana 4)"
    ],
    "certa": 0,
    "exp": "Cada valor exato (1, 2, 3...) leva a um resultado diferente: é o caso perfeito para switch."
  },
  {
    "t": "quiz",
    "p": "Passo: “contar de 1 até 100”. Qual ferramenta resolve?",
    "op": [
      "Laço (semana 4)",
      "if / else",
      "switch",
      "Variável"
    ],
    "certa": 0,
    "exp": "Contar repetindo um passo muitas vezes = laço (for). Semana 4."
  },
  {
    "t": "casar",
    "p": "Pedido: “pedir a idade e dizer se a pessoa pode entrar”. Ligue cada passo à ferramenta certa.",
    "op": [
      "Variável",
      "if / else",
      "Ler do teclado",
      "Mostrar na tela"
    ],
    "passos": [
      {
        "txt": "Esperar a pessoa digitar a idade",
        "certa": 2
      },
      {
        "txt": "Guardar a idade em um número",
        "certa": 0
      },
      {
        "txt": "Decidir se pode entrar (18 ou mais)",
        "certa": 1
      },
      {
        "txt": "Escrever o resultado para a pessoa",
        "certa": 3
      }
    ],
    "exp": "Ler → guardar → decidir → mostrar. Esse é o desenho de muitos programas pequenos."
  },
  {
    "t": "casar",
    "p": "Pedido: “calculadora de total da compra”. Ligue cada passo à ferramenta certa.",
    "op": [
      "Variável",
      "Conta matemática",
      "Ler do teclado",
      "Mostrar na tela"
    ],
    "passos": [
      {
        "txt": "Esperar a pessoa digitar o preço e a quantidade",
        "certa": 2
      },
      {
        "txt": "Guardar os dois números",
        "certa": 0
      },
      {
        "txt": "Multiplicar um pelo outro",
        "certa": 1
      },
      {
        "txt": "Escrever o total na tela",
        "certa": 3
      }
    ],
    "exp": "Entrada (ler), memória (variável), processamento (conta) e saída (mostrar)."
  },
  {
    "t": "casar",
    "p": "Pedido: “menu do jogo”. Ligue cada passo à ferramenta certa.",
    "op": [
      "Variável",
      "switch",
      "Ler do teclado",
      "Mostrar na tela"
    ],
    "passos": [
      {
        "txt": "Esperar a pessoa digitar 1, 2 ou 3",
        "certa": 2
      },
      {
        "txt": "Guardar a opção escolhida",
        "certa": 0
      },
      {
        "txt": "Fazer uma coisa diferente para cada opção",
        "certa": 1
      },
      {
        "txt": "Escrever “Opção inválida” quando não for 1, 2 ou 3",
        "certa": 3
      }
    ],
    "exp": "A mensagem de opção inválida é só mostrar na tela, que fica dentro do default do switch."
  },
  {
    "t": "casar",
    "p": "Pedido: “o jogador perde uma vida ao tocar no inimigo”. Ligue cada passo à ferramenta certa.",
    "op": [
      "Variável",
      "Conta matemática",
      "if / else",
      "Mostrar na tela"
    ],
    "passos": [
      {
        "txt": "Guardar quantas vidas o jogador tem",
        "certa": 0
      },
      {
        "txt": "Tirar uma vida: vidas menos 1",
        "certa": 1
      },
      {
        "txt": "Ver se as vidas acabaram",
        "certa": 2
      },
      {
        "txt": "Avisar “Game Over”",
        "certa": 3
      }
    ],
    "exp": "É o exemplo clássico: variável, conta, decisão e saída. Quase todo jogo tem algo assim."
  },
  {
    "t": "casar",
    "p": "Pedido: “ficha de personagem”. Ligue cada passo à ferramenta certa.",
    "op": [
      "Variável",
      "Conta matemática",
      "if / else",
      "Mostrar na tela"
    ],
    "passos": [
      {
        "txt": "Guardar nome, força e vida",
        "certa": 0
      },
      {
        "txt": "Somar a força com um bônus",
        "certa": 1
      },
      {
        "txt": "Se a vida for 0, o personagem morre",
        "certa": 2
      },
      {
        "txt": "Escrever a ficha na tela",
        "certa": 3
      }
    ],
    "exp": "Repare que o mesmo conjunto de ferramentas aparece em pedidos bem diferentes. É por isso que vale decorar as ferramentas e não os programas."
  },
  {
    "t": "ordenar",
    "p": "Pedido: “dizer se a pessoa pode entrar na festa (18 anos ou mais)”. Ordene os passos em português, antes de qualquer código.",
    "linhas": [
      "Perguntar a idade",
      "Esperar a pessoa digitar",
      "Guardar a idade",
      "Comparar a idade com 18",
      "Mostrar se pode entrar ou não"
    ],
    "exp": "Escrever os passos em português primeiro é o que deixa o código fácil. Cada passo vira uma ou duas linhas."
  },
  {
    "t": "ordenar",
    "p": "Pedido: “calcular o total da compra”. Ordene os passos.",
    "linhas": [
      "Perguntar o preço",
      "Ler o preço",
      "Perguntar a quantidade",
      "Ler a quantidade",
      "Multiplicar preço por quantidade",
      "Mostrar o total"
    ],
    "exp": "Primeiro os dados entram (perguntar e ler), depois a conta, e só no fim o resultado sai."
  },
  {
    "t": "ordenar",
    "p": "Pedido: “o jogador perde vida ao tocar no inimigo”. Ordene os passos.",
    "linhas": [
      "Começar com 3 vidas",
      "O jogador toca no inimigo",
      "Tirar 1 vida",
      "Se as vidas chegarem a 0, mostrar Game Over"
    ],
    "exp": "Primeiro o estado inicial, depois o evento, depois a consequência, e por último a verificação."
  },
  {
    "t": "ordenar",
    "p": "Qual é o jeito certo de atacar qualquer problema de programação? Ordene.",
    "linhas": [
      "Entender o que o programa deve fazer",
      "Escrever os passos em português",
      "Escolher a ferramenta de cada passo",
      "Escrever uma linha de código e testar",
      "Repetir com o próximo passo"
    ],
    "exp": "O código é só a penúltima etapa. Quem pula direto para ele costuma travar."
  },
  {
    "t": "digitar",
    "p": "Passo: “guardar a quantidade de vidas, que começa em 3”. Escreva o código.",
    "aceita": [
      "int vidas = 3;",
      "int vidas{3};",
      "int vidas(3);"
    ],
    "dica": "É uma variável de número inteiro.",
    "exp": "Guardar um número inteiro: variável int."
  },
  {
    "t": "digitar",
    "p": "Passo: “mostrar na tela: Fim de jogo”. Escreva o código.",
    "aceita": [
      "std::cout << \"Fim de jogo\" << std::endl;",
      "std::cout << \"Fim de jogo\\n\";"
    ],
    "saida": "Fim de jogo",
    "dica": "Mostrar na tela é com std::cout.",
    "exp": "Mostrar algo = std::cout << com o texto entre aspas."
  },
  {
    "t": "digitar",
    "p": "Passo: “se pontos for maior que 100, mostrar Venceu”. Escreva o código (use chaves).",
    "aceita": [
      "if (pontos > 100) { std::cout << \"Venceu\" << std::endl; }"
    ],
    "dica": "Tem “se”, então é uma decisão: if.",
    "exp": "Condição entre parênteses e o que acontece entre chaves."
  },
  {
    "t": "digitar",
    "p": "Passo: “tirar uma vida da variável vidas”. Escreva o código.",
    "aceita": [
      "vidas = vidas - 1;",
      "vidas = vidas -1;",
      "vidas = vidas-1;",
      "vidas -= 1;",
      "vidas-=1;",
      "vidas--;",
      "--vidas;"
    ],
    "dica": "Pegue o valor de vidas, subtraia 1 e guarde de volta em vidas.",
    "exp": "vidas = vidas - 1; (também aceitamos as formas curtas vidas -= 1; e vidas--;)."
  },
  {
    "t": "digitar",
    "p": "Passo: “esperar a pessoa digitar o nome e guardar na variável de texto nome (já criada)”. Escreva o código.",
    "aceita": [
      "std::getline(std::cin, nome);"
    ],
    "dica": "Frases com espaço são lidas com std::getline.",
    "exp": "Ler do teclado já guardando na variável: std::getline(std::cin, nome);"
  },
  {
    "t": "digitar",
    "p": "Passo: “guardar em dano o valor da força vezes 2” (a variável int forca já existe). Escreva o código.",
    "aceita": [
      "int dano = forca * 2;",
      "int dano = 2 * forca;"
    ],
    "dica": "Conta de multiplicar, guardada em uma variável inteira.",
    "exp": "Calcular e guardar: int dano = forca * 2;"
  },
  {
    "t": "quiz",
    "p": "No jogo: “dar 3 vidas ao jogador quando a partida começa”. Isso acontece...",
    "op": [
      "Uma vez, no começo (na Unreal: BeginPlay)",
      "O tempo todo, a cada quadro (na Unreal: Tick)"
    ],
    "certa": 0,
    "fixo": true,
    "exp": "Preparar o jogo é feito uma vez. Na Unreal, o BeginPlay() roda uma vez quando o ator entra no jogo."
  },
  {
    "t": "quiz",
    "p": "No jogo: o jogador apertou a tecla de pular. Qual abordagem costuma ser mais adequada na Unreal?",
    "op": [
      "Evento de entrada (Enhanced Input)",
      "Verificar apenas no BeginPlay",
      "Verificar todo quadro obrigatoriamente"
    ],
    "certa": 0,
    "fixo": false,
    "exp": "Use um evento de entrada para reagir ao acionamento. Não é necessário consultar a tecla no Tick; Tick pode ser desativado ou ter intervalo configurado."
  },
  {
    "t": "quiz",
    "p": "No jogo: “mostrar o menu inicial com o nome do jogo”. Isso acontece...",
    "op": [
      "Uma vez, no começo (na Unreal: BeginPlay)",
      "O tempo todo, a cada quadro (na Unreal: Tick)"
    ],
    "certa": 0,
    "fixo": true,
    "exp": "O menu inicial aparece uma vez, quando o jogo abre."
  },
  {
    "t": "quiz",
    "p": "No jogo: “mover o inimigo um pouquinho na direção do jogador”. Isso acontece...",
    "op": [
      "Uma vez, no começo (na Unreal: BeginPlay)",
      "O tempo todo, a cada quadro (na Unreal: Tick)"
    ],
    "certa": 1,
    "fixo": true,
    "exp": "Movimento contínuo pode usar Tick quando habilitado, multiplicando a velocidade por DeltaTime. Componentes de movimento, timers e outros sistemas também podem ser mais adequados."
  },
  {
    "t": "quiz",
    "p": "Faltou um passo nesta lista: 1) Perguntar a idade. 2) Esperar a pessoa digitar. 3) ??? 4) Mostrar se pode entrar. Qual passo está faltando?",
    "op": [
      "Guardar a idade e comparar com 18",
      "Mostrar a idade duas vezes",
      "Apagar a tela",
      "Repetir 10 vezes"
    ],
    "certa": 0,
    "exp": "Entre ler a idade e mostrar o resultado, falta decidir: guardar e comparar com 18."
  },
  {
    "t": "quiz",
    "p": "Faltou um passo nesta lista: 1) Começar com 3 vidas. 2) O jogador toca no inimigo. 3) ??? 4) Se vidas for 0, mostrar Game Over. Qual passo está faltando?",
    "op": [
      "Tirar 1 vida",
      "Mostrar o nome do jogador",
      "Ler o teclado",
      "Contar até 100"
    ],
    "certa": 0,
    "exp": "Sem tirar a vida, a verificação do passo 4 nunca daria certo."
  },
  {
    "t": "quiz",
    "p": "Faltou um passo nesta lista: 1) Pedir o preço e a quantidade. 2) ??? 3) Mostrar o total. Qual passo está faltando?",
    "op": [
      "Multiplicar preço por quantidade",
      "Apagar o preço",
      "Perguntar o nome",
      "Repetir o menu"
    ],
    "certa": 0,
    "exp": "O total precisa ser calculado antes de ser mostrado."
  },
  {
    "t": "quiz",
    "p": "(4.1) O que garante que o while de passos termina?",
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
    "t": "quiz",
    "p": "(4.2) Qual expressão produz exatamente n repetições iniciando em zero?",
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
    "t": "quiz",
    "p": "(4.3) continue no for faz o quê?",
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
    "t": "quiz",
    "p": "(4.4) Um laço de 2 por 5 executa o corpo interno quantas vezes?",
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
    "t": "quiz",
    "p": "(4.5) Quando um inimigo pode contra-atacar nesta regra?",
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
    "t": "quiz",
    "p": "(5.1) Qual é uma chamada válida de uma função void sem parâmetros?",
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
    "t": "quiz",
    "p": "(5.2) Em Dano(10,2), o número 10 é o quê?",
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
    "t": "quiz",
    "p": "(5.3) Qual tipo de retorno é apropriado para uma regra de permissão?",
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
    "t": "quiz",
    "p": "(5.4) O que permite sobrecarregar funções?",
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
    "t": "quiz",
    "p": "(5.5) O que uma refatoração deve preservar?",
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
    "t": "quiz",
    "p": "(6.1) Qual método de std::array verifica o índice?",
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
    "t": "quiz",
    "p": "(6.2) O que size() retorna?",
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
    "t": "quiz",
    "p": "(6.3) Qual entrada lê uma linha com espaços?",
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
    "t": "quiz",
    "p": "(6.4) Qual ação é segura após remover por índice durante a busca do primeiro item?",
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
    "t": "quiz",
    "p": "(6.5) Qual vantagem de uma struct no inventário?",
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
    "t": "quiz",
    "p": "(7.1) Qual assinatura modifica a variável int original?",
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
    "t": "quiz",
    "p": "(7.2) O que nullptr indica?",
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
    "t": "quiz",
    "p": "(7.3) O que acontece com um objeto local comum ao sair de seu bloco?",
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
    "t": "quiz",
    "p": "(7.4) Quem libera a memória administrada por um std::vector local?",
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
    "t": "quiz",
    "p": "(7.5) Qual recurso libera o objeto de um unique_ptr e deixa-o vazio?",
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
    "t": "quiz",
    "p": "(8.1) Qual ação altera somente o jogador b?",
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
    "t": "quiz",
    "p": "(8.2) Como inicializar o membro municao com n antes do corpo?",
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
    "t": "quiz",
    "p": "(8.3) O que this->vida representa em um método?",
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
    "t": "quiz",
    "p": "(8.4) Qual método deve consumir munição?",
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
    "t": "quiz",
    "p": "(8.5) Por que usar #pragma once no cabeçalho?",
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
    "t": "quiz",
    "p": "(9.1) Qual relação combina com Chefe : public Inimigo?",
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
    "t": "quiz",
    "p": "(9.2) Qual parâmetro preserva polimorfismo sem cópia?",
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
    "t": "quiz",
    "p": "(9.3) Qual recurso permite usar Porta e Bau pela mesma função?",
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
    "t": "quiz",
    "p": "(9.4) Qual comando entra na função chamada, no perfil padrão do Visual Studio?",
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
    "t": "quiz",
    "p": "(9.5) O que fazer primeiro ao receber erro de lógica?",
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
    "t": "quiz",
    "p": "(10.1) Qual container mantém chaves ordenadas?",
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
    "t": "quiz",
    "p": "(10.2) Qual algoritmo conta elementos que passam em condição?",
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
    "t": "quiz",
    "p": "(10.3) Onde normalmente fica a definição de um template usado em vários .cpp?",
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
    "t": "quiz",
    "p": "(10.4) Qual tipo representa coleção de proprietários exclusivos?",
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
    "t": "quiz",
    "p": "(10.5) O que acontece com assert quando NDEBUG está definido?",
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
  }
];

const MAPA = {
  "metodo": {
    "titulo": "O método das 3 perguntas",
    "passos": [
      "O que eu quero que aconteça? Escreva em português, com as suas palavras.",
      "Quais são os passos? Quebre em pedaços pequenos, na ordem em que acontecem.",
      "Qual ferramenta resolve cada passo? Use a tabela abaixo."
    ],
    "exemplo": {
      "pedido": "O jogador perde uma vida ao tocar no inimigo; se as vidas zerarem, é Game Over.",
      "passos": [
        "Guardar quantas vidas o jogador tem → variável",
        "Tirar uma vida → conta (vidas = vidas - 1;)",
        "Ver se as vidas chegaram a 0 → if",
        "Avisar Game Over → mostrar na tela"
      ],
      "codigo": "int vidas = 3;\n\nvidas = vidas - 1;\n\nif (vidas == 0) {\n    std::cout << \"Game Over\" << std::endl;\n}",
      "obs": "Quatro passos, quatro ferramentas. O que muda de um programa para outro é só a combinação."
    }
  },
  "ferramentas": [
    {
      "nome": "Variável",
      "semana": "Semana 2",
      "pergunta": "Preciso guardar uma informação?",
      "quando": "Sempre que o programa precisar lembrar de algo: vidas, nome, pontos, se pegou a chave. Escolha o tipo pelo que vai guardar: int (inteiro), float (com vírgula), std::string (texto), bool (sim ou não).",
      "codigo": "int vidas = 3;\nstd::string nome = \"Ana\";\nbool pegouChave = false;",
      "cuidado": "Texto vai entre aspas duplas. float termina com f (2.5f). O = guarda um valor; == compara. Sempre dê um valor inicial."
    },
    {
      "nome": "Mostrar na tela",
      "semana": "Semana 1",
      "pergunta": "Preciso falar alguma coisa para a pessoa?",
      "quando": "Para qualquer resultado, aviso ou pergunta que a pessoa precisa ver.",
      "codigo": "std::cout << \"Olá!\" << std::endl;\nstd::cout << \"Você tem \" << vidas << \" vidas.\" << std::endl;",
      "cuidado": "std::endl pula a linha. Variável vai sem aspas e é ligada ao texto com <<. Precisa do #include <iostream>."
    },
    {
      "nome": "Ler do teclado",
      "semana": "Semana 2",
      "pergunta": "Preciso receber algo da pessoa?",
      "quando": "Quando o programa depende de uma resposta digitada. Números: std::cin >>. Frases: std::getline.",
      "codigo": "int idade{};\nif (!(std::cin >> idade)) { return 1; }\nstd::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');\nstd::string nome;\nstd::getline(std::cin, nome);",
      "cuidado": "Trecho para main, com <iostream>, <string> e <limits>. Confira a leitura antes de usar o valor e descarte até o fim da linha antes de getline."
    },
    {
      "nome": "Conta matemática",
      "semana": "Semana 2",
      "pergunta": "Preciso calcular alguma coisa?",
      "quando": "Somar, subtrair, multiplicar, dividir ou pegar o resto da divisão. Guarde o resultado em uma variável.",
      "codigo": "int total = preco * quantidade;\nint resto = numero % 2;",
      "cuidado": "Divisão de dois inteiros corta a parte decimal: 7 / 2 dá 3. Use static_cast<float> para converter."
    },
    {
      "nome": "if / else",
      "semana": "Semana 3",
      "pergunta": "Tem um “se... senão...”?",
      "quando": "Sempre que o programa precisa decidir entre caminhos com base em uma condição. Para vários caminhos por faixas de valores, use else if.",
      "codigo": "if (idade >= 18) {\n    std::cout << \"Pode entrar\" << std::endl;\n} else {\n    std::cout << \"Ainda não\" << std::endl;\n}",
      "cuidado": "Use == para comparar. && é E, || é OU. Na cadeia de else if, a ordem importa."
    },
    {
      "nome": "switch",
      "semana": "Semana 3",
      "pergunta": "Um mesmo valor leva a vários caminhos exatos (1, 2, 3...)?",
      "quando": "Menus e opções fixas. Para faixas (maior ou igual a...), use if / else if.",
      "codigo": "switch (opcao) {\n    case 1:\n        std::cout << \"Jogar\" << std::endl;\n        break;\n    default:\n        std::cout << \"Inválido\" << std::endl;\n        break;\n}",
      "cuidado": "Não esqueça o break em cada case. Aceita tipos integrais e enumerações."
    },
    {
      "nome": "Laço (for / while)",
      "semana": "Semana 4",
      "pergunta": "Preciso repetir alguma coisa?",
      "quando": "Contar, repetir um passo várias vezes ou continuar até uma condição mudar.",
      "codigo": "for (int i = 0; i < 10; i++) {\n    std::cout << \"Oi\" << std::endl;\n}",
      "cuidado": "Semana 4: teste a condição, atualize o estado e garanta término."
    },
    {
      "nome": "Função",
      "semana": "Semana 5",
      "pergunta": "Estou escrevendo o mesmo bloco de passos em vários lugares?",
      "quando": "Para dar um nome a um conjunto de passos e reaproveitar. Deixa o programa curto e fácil de mudar.",
      "codigo": "int PerderVida(int vidas) {\n    return vidas > 0 ? vidas - 1 : 0;\n}",
      "cuidado": "Semana 5: por valor recebe cópia; atribua o retorno. Referências mutáveis na semana 7."
    },
    {
      "nome": "Classe e objeto",
      "semana": "Semana 8",
      "pergunta": "Preciso representar uma “coisa” com informações e ações (jogador, inimigo)?",
      "quando": "Em jogos, quase tudo é um objeto: o jogador tem vidas (informação) e pode pular (ação). A classe é o molde. Na Unreal, os seus atores são classes C++.",
      "codigo": "class Jogador {\npublic:\n    int vidas = 3;\n\n    void PerderVida() {\n        vidas = vidas - 1;\n    }\n};",
      "cuidado": "Você vai aprender na semana 8. É o assunto mais importante para fazer jogos."
    },
    {
      "nome": "Array / std::array",
      "semana": "Semana 6",
      "pergunta": "Tenho número fixo de slots?",
      "quando": "Quando a quantidade é conhecida e fixa.",
      "codigo": "std::array<int, 3> slots{1,2,3};",
      "cuidado": "Valide índices; at verifica limites."
    },
    {
      "nome": "std::vector",
      "semana": "Semana 6",
      "pergunta": "A coleção cresce e diminui?",
      "quando": "Inventários e listas de objetos.",
      "codigo": "std::vector<int> itens;\nitens.push_back(4);",
      "cuidado": "Realocação e remoção podem invalidar referências e iteradores."
    },
    {
      "nome": "struct e enum class",
      "semana": "Semana 6",
      "pergunta": "Dados pertencem à mesma entidade?",
      "quando": "Agrupar campos e categorias explícitas.",
      "codigo": "enum class Tipo { Cura, Chave };\nstruct Item { Tipo tipo; int qtd; };",
      "cuidado": "Valide a entrada antes de convertê-la em categoria."
    },
    {
      "nome": "Referência",
      "semana": "Semana 7",
      "pergunta": "Preciso modificar o objeto original sem cópia?",
      "quando": "Parâmetros mutáveis ou leitura por const&.",
      "codigo": "void Curar(int& vida) { vida += 2; }",
      "cuidado": "O objeto referenciado deve permanecer vivo."
    },
    {
      "nome": "Ponteiro opcional",
      "semana": "Semana 7",
      "pergunta": "Pode não existir alvo?",
      "quando": "Representar seleção ou ausência.",
      "codigo": "int* alvo = nullptr;",
      "cuidado": "Não dereferencie se nulo ou inválido."
    },
    {
      "nome": "RAII / unique_ptr",
      "semana": "Semana 7",
      "pergunta": "Quem possui e libera este recurso?",
      "quando": "Propriedade exclusiva e destruição automática.",
      "codigo": "auto item = std::make_unique<int>(5);",
      "cuidado": "Não use smart pointer padrão para possuir UObject."
    },
    {
      "nome": "Classe e encapsulamento",
      "semana": "Semana 8",
      "pergunta": "Preciso manter estado e regras juntos?",
      "quando": "Vida, munição e inventários com invariantes.",
      "codigo": "class Vida { int hp=10; public: int Valor() const {return hp;} };",
      "cuidado": "Não exponha estado que precisa de validação."
    },
    {
      "nome": "Composição",
      "semana": "Semana 9",
      "pergunta": "A entidade tem uma parte reutilizável?",
      "quando": "Reutilizar Vida em Player e Enemy.",
      "codigo": "class Player { Vida vida; };",
      "cuidado": "Trecho: Vida deve estar declarada. Evite herdar só para reutilizar."
    },
    {
      "nome": "Polimorfismo",
      "semana": "Semana 9",
      "pergunta": "Tipos diferentes precisam do mesmo contrato?",
      "quando": "Ataques e objetos interativos.",
      "codigo": "struct Ataque { virtual int Dano() const=0; virtual ~Ataque()=default; };",
      "cuidado": "Use referência/ponteiro base; não copie derivada por valor."
    },
    {
      "nome": "Depurador",
      "semana": "Semana 9",
      "pergunta": "Qual é a primeira divergência entre esperado e real?",
      "quando": "Investigar erros lógicos, parâmetros e chamadas.",
      "codigo": "// F9: breakpoint; F11: entrar; F10: avançar",
      "cuidado": "O laboratório não integra breakpoints; use Visual Studio Debug."
    },
    {
      "nome": "Map e unordered_map",
      "semana": "Semana 10",
      "pergunta": "Preciso associar ID a quantidade?",
      "quando": "Estoque e recursos por chave.",
      "codigo": "std::map<int,int> itens{{1,3}};\nauto it=itens.find(1);",
      "cuidado": "find não insere; [] pode inserir. unordered_map não garante ordem."
    },
    {
      "nome": "Algoritmos e lambda",
      "semana": "Semana 10",
      "pergunta": "Preciso filtrar, contar ou ordenar?",
      "quando": "Inimigos vivos e ranking.",
      "codigo": "auto vivos=std::count_if(v.begin(),v.end(),[](int x){return x>0;});",
      "cuidado": "Trecho: v deve existir; sort exige comparação estrita."
    },
    {
      "nome": "Template",
      "semana": "Semana 10",
      "pergunta": "A mesma regra funciona para tipos diferentes?",
      "quando": "Comparações genéricas e utilitários.",
      "codigo": "template<typename T> T Maior(T a,T b){return a>b?a:b;}",
      "cuidado": "A dedução requer tipos compatíveis."
    },
    {
      "nome": "Máquina de estados",
      "semana": "Semana 10",
      "pergunta": "Comportamentos são mutuamente exclusivos?",
      "quando": "IA e regras de sobrevivência.",
      "codigo": "enum class Estado { Calmo, Alerta, Derrotado };",
      "cuidado": "Liste transições e teste estados terminais."
    }
  ],
  "onde": {
    "titulo": "Quando e onde o código roda?",
    "texto": [
      "Em um programa de console, as instruções de um bloco seguem a ordem definida pelo fluxo de controle. Declare e inicialize antes de ler valores.",
      "Na Unreal, BeginPlay é chamado quando o Actor começa a jogar. Tick, quando habilitado, costuma rodar uma vez por quadro ou conforme o intervalo configurado. Não tem frequência fixa de 60 Hz. DeltaTime representa o tempo decorrido em segundos; eventos são preferíveis para ações pontuais.",
      "Na hora de decidir onde colocar um código, pergunte: isso acontece uma vez ou o tempo todo? E em qual objeto do jogo isso fica?"
    ],
    "codigo": "void AMeuItem::BeginPlay() {\n    Super::BeginPlay();\n    vidas = 3;   // roda UMA vez, quando o ator aparece\n}\n\nvoid AMeuItem::Tick(float DeltaTime) {\n    Super::Tick(DeltaTime);\n    // roda A CADA quadro: o ator anda sozinho\n    AddActorLocalOffset(FVector(100.f * DeltaTime, 0.f, 0.f));\n}",
    "obs": "Trecho ilustrativo de métodos de um AActor, não um programa C++ independente. Requer classe, cabeçalho, includes e Tick habilitado (PrimaryActorTick.bCanEverTick = true)."
  }
};
