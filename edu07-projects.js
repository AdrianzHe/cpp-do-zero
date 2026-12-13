/* CPP-EDU-07: trilha paralela, roteiros guiados e critérios manuais. */
const EDU07_PROJECTS = [
  {
    "id": "UE-01",
    "title": "Conhecendo a Unreal",
    "requires": [],
    "prior": [],
    "goal": "Aprender o fluxo editor → código → compilação → Play, sem precisar dominar C++.",
    "result": "Uma sala pequena, um personagem do template jogável e um ator C++ que registra uma mensagem ao iniciar.",
    "prep": [
      "Instale Unreal Engine 5 pelo Epic Games Launcher e Visual Studio Community com Desenvolvimento de jogos com C++ e SDK Windows compatível com sua versão da UE. A aula 11.1 é referência, não requisito para começar.",
      "Crie Games → Third Person → C++ → Desktop; escolha qualidade escalável, sem Starter Content se o espaço for curto. Salve como UE01Conhecendo. Use projeto separado dos seus jogos principais.",
      "Para começar, prefira malhas simples, iluminação convencional, qualidade Low/Medium; desligue Lumen/Nanite se necessário em Project Settings e reinicie quando solicitado. Menus variam por versão."
    ],
    "files": [
      "UE01Conhecendo.uproject (criado pelo editor)",
      "Content/Maps/Lab01 (nível salvo)",
      "Source/UE01Conhecendo/LabMarker.h e .cpp (Actor gerado pelo assistente)",
      "Classes do Character e GameMode do template (preserve-as)"
    ],
    "steps": [
      {
        "title": "Primeira execução",
        "procedure": "Abra o mapa Third Person e pressione Play. Mova WASD, câmera com mouse e Space para pular. Pare com Esc.",
        "reason": "Antes de modificar, obtenha uma base que funciona para comparar depois.",
        "test": "Play inicia com personagem controlável e encerra sem erro no Output Log."
      },
      {
        "title": "Uma sala sua",
        "procedure": "Duplique o mapa (ou crie novo nível básico); salve em Content/Maps/Lab01. Arraste cubos de Place Actors e ajuste Scale/Location no Details para piso e paredes. Mantenha PlayerStart acima do piso e GameMode do template.",
        "reason": "O cenário é um conjunto de Actors; transform define posição, rotação e escala.",
        "test": "Personagem nasce dentro da sala, caminha e paredes bloqueiam passagem."
      },
      {
        "title": "Crie o primeiro Actor C++",
        "procedure": "Tools → New C++ Class (ou menu Add no Content Browser, conforme a versão) → Actor → LabMarker. Abra o .cpp gerado. Na função BeginPlay, após Super::BeginPlay(), escreva UE_LOG(LogTemp, Display, TEXT(\"Lab01 iniciado\"));. Não altere macros geradas.",
        "reason": "BeginPlay é um ponto de entrada por instância no mundo. UE_LOG fornece evidência sem depender de HUD.",
        "test": "Compile; arraste uma instância de LabMarker ao mapa. Output Log mostra Lab01 iniciado uma vez ao pressionar Play."
      },
      {
        "title": "Experimente e depure",
        "procedure": "Duplique a instância e preveja quantas mensagens aparecerão. Pare o Play, renomeie a mensagem e compile novamente. Se alterar headers ou macros, feche o editor, faça build Development Editor no Visual Studio e reabra.",
        "reason": "Instâncias distintas executam seu próprio BeginPlay; Live Coding não substitui um build completo para alterações estruturais.",
        "test": "Duas instâncias produzem duas mensagens por Play; a mensagem atualizada aparece após recompilar."
      },
      {
        "title": "Salve e reabra",
        "procedure": "Save All. Feche o editor, abra o .uproject, abra Lab01 e execute. Anote o que faz cada arquivo, o que foi criado no editor e onde o código reside.",
        "reason": "O projeto precisa funcionar além da sessão atual.",
        "test": "Mapa e ator persistem após reabrir; compile e jogue novamente."
      }
    ],
    "challenge": "Crie um segundo Actor com mensagem diferente. Antes de rodar, escreva sua previsão de quantos logs aparecem ao posicionar três instâncias.",
    "debug": [
      "Sem controle: confira World Settings → GameMode Override, Default Pawn e PlayerStart.",
      "Sem log: instância realmente está no mapa? Filtre LogTemp no Output Log e confira a compilação.",
      "Erro de build: abra a primeira mensagem do Build Output, verifique SDK/toolchain e não apague Source ou Content."
    ],
    "mechanics": [
      "movimento",
      "pulo"
    ]
  },
  {
    "id": "UE-02",
    "title": "Sistema de vida",
    "requires": [
      "2.1",
      "3.1",
      "5.2",
      "5.3"
    ],
    "prior": [
      "UE-01"
    ],
    "goal": "Criar um sistema de atributos reutilizável e separar dano, cura e derrota.",
    "result": "Personagem com 100 de vida, zona de dano e item de cura; vida exibida por log ou HUD opcional.",
    "prep": [
      "Crie um projeto separado Third Person C++ (UE02Vida) ou copie a base UE-01 para uma pasta de treino, preservando a original.",
      "Use cubos coloridos como zona de perigo e pickup. Releia 8.1 e 11.5 quando precisar de classes/macros; são apoio avançado, não bloqueiam o estudo de variáveis.",
      "Prévia opcional após a aula 2.1: crie uma variável float Health = 100.f em seu Actor C++ de treino e imprima com UE_LOG usando TEXT(\"Vida: %.1f\"), Health. Experimente mudar o valor e prever a saída. Use 11.5 como consulta para expor a propriedade. Não precisa completar o componente agora."
    ],
    "files": [
      "Source/<Módulo>/HealthComponent.h/.cpp (ActorComponent)",
      "Source/<Módulo>/<Character do template>.h/.cpp",
      "BP_DamageZone e BP_HealPickup em Content/Lab02"
    ],
    "steps": [
      {
        "title": "Defina a regra no papel",
        "procedure": "Escreva MaxHealth=100, Health=100. Defina entradas ReceiveDamage(float) e Heal(float), saídas vida atual e evento de derrota. Resolva os modelos vida, dano e cura antes de abrir o editor.",
        "reason": "A vida tem invariantes: 0 <= Health <= MaxHealth; morto não recebe cura comum.",
        "test": "Preveja 100→70→100→0 para dano 30, cura 50 e dano 150."
      },
      {
        "title": "Componente reutilizável",
        "procedure": "Crie Actor Component C++ HealthComponent. No .h declare UPROPERTY(EditDefaultsOnly, BlueprintReadOnly) float MaxHealth e Health como propriedade somente leitura (use categoria Health; se privada, AllowPrivateAccess). Declare UFUNCTION(BlueprintCallable) ReceiveDamage e Heal. No BeginPlay inicialize com máximo positivo. Anexe ao Character por CreateDefaultSubobject no construtor ou em Blueprint, apenas uma vez.",
        "reason": "Encapsular impede que widgets e pickups escrevam a vida diretamente.",
        "test": "No Details existe um componente; Output Log confirma vida inicial 100."
      },
      {
        "title": "Implemente as operações",
        "procedure": "No .cpp rejeite valores <=0 e, por regra deste projeto, cura após morte. Use FMath::Clamp ou min de dano/vida. Detecte transição de positivo para zero; exponha OnDeath/OnHealthChanged por delegate ou evento Blueprint.",
        "reason": "Separar transição de morte de estado morto impede disparos repetidos.",
        "test": "Dano 30 deixa 70; cura 50 deixa 100; dano 150 deixa 0; segundo dano não repete morte."
      },
      {
        "title": "Conecte ao cenário",
        "procedure": "No BP_DamageZone, Box Collision → BeginOverlap; obtenha componente do Other Actor válido e chame ReceiveDamage(30). No BP_HealPickup, faça Heal(20) e consuma somente se curou. Não aplique dano em Tick.",
        "reason": "Overlap é uma notificação; quem decide o estado é o componente C++.",
        "test": "Entrar na zona uma vez reduz 30; sair/entrar reduz novamente; um pickup não pode curar duas vezes."
      },
      {
        "title": "Derrota e feedback",
        "procedure": "Ao receber OnDeath, bloqueie controle de movimento no Character e exiba texto/log Game Over. Se quiser, Widget Blueprint com barra de vida como extensão. Reinicie PIE para novo teste.",
        "reason": "Morte é mudança de estado, não apenas valor mostrado na tela.",
        "test": "Após vida zero, não anda nem cura; nova sessão começa com 100."
      }
    ],
    "challenge": "Adicione escudo de 25 que absorve dano antes da vida. Faça os testes no C++ puro antes de conectar ao componente.",
    "debug": [
      "Health zero no começo: confira defaults e BeginPlay, inclusive chamada Super.",
      "Overlap não dispara: habilite Generate Overlap Events e confira respostas de colisão em ambos componentes.",
      "Dano dobrado: procure componentes duplicados e handlers registrados duas vezes."
    ],
    "mechanics": [
      "vida",
      "dano",
      "cura",
      "hud"
    ]
  },
  {
    "id": "UE-03",
    "title": "Corrida e stamina",
    "requires": [
      "2.4",
      "3.2",
      "5.2",
      "5.3"
    ],
    "prior": [
      "UE-01"
    ],
    "goal": "Associar input, movimento e consumo por tempo sem depender do FPS.",
    "result": "Character com caminhada 350 cm/s, corrida 650 cm/s e stamina 0–100.",
    "prep": [
      "Projeto Third Person C++ separado UE03Stamina; mantenha movimentação do template. Habilite Enhanced Input e confira o módulo EnhancedInput no Build.cs se necessário.",
      "Content Browser → Input → Input Action (digital IA_Sprint); adicione Shift no IMC do template. Abra a aula 11.4 como guia.",
      "Prévia opcional após a aula 3.2: no console, modele bool querCorrer e bool temEnergia; calcule a velocidade com if/else. No editor, observe o Max Walk Speed do CharacterMovement no Details, sem alterar a entrada ainda."
    ],
    "files": [
      "Source/<Módulo>/<Character>.h/.cpp",
      "Source/<Módulo>/<Módulo>.Build.cs (se necessário)",
      "Content/Input/IA_Sprint e IMC existente"
    ],
    "steps": [
      {
        "title": "Planeje e modele",
        "procedure": "Use os modelos corrida e stamina. Defina bool bWantsSprint, float Stamina, taxas 20/10 por segundo, limites, velocidades. Defina se apertar Shift parado consome energia (neste projeto não).",
        "reason": "Input é intenção; estado efetivo depende de movimento e recurso.",
        "test": "Prediga stamina após 2 s correndo: 60; após 2 s recuperando: 80."
      },
      {
        "title": "Mapeie entrada",
        "procedure": "Declare referência UInputAction (UPROPERTY EditDefaultsOnly) no Character e atribua IA_Sprint no Blueprint filho. Em SetupPlayerInputComponent, após Super, faça Cast<UEnhancedInputComponent> e BindAction Started e Completed/Canceled a funções StartSprint/StopSprint. Não duplique IMC já adicionado pelo template.",
        "reason": "Eventos de pressão/soltura atualizam intenção uma vez, sem alternância em cada frame.",
        "test": "Log indica true ao pressionar e false ao soltar, mesmo se a ação cancelar."
      },
      {
        "title": "Controle velocidade",
        "procedure": "Em Tick, após Super, verifique bWantsSprint, Stamina>0 e movimento real (GetVelocity horizontal com tolerância). Ajuste GetCharacterMovement()->MaxWalkSpeed para 650 ou 350. Evite escrever posição manualmente.",
        "reason": "CharacterMovement resolve o movimento e colisão; lógica de gameplay escolhe velocidade.",
        "test": "Andando com Shift acelera; parado não gasta; soltar volta a 350."
      },
      {
        "title": "Consumo e recuperação",
        "procedure": "Use DeltaTime no Tick e FMath::Clamp(Stamina + taxa*DeltaTime,0.f,100.f). Ao esgotar, use bExhausted até recuperar 20 pontos ou soltar conforme regra escolhida. Atualize velocidade no mesmo ciclo.",
        "reason": "Tempo real e histerese evitam variação por FPS e alternância rápida no zero.",
        "test": "Após esgotar, não ultrapassa 0/100 e não alterna rapidamente corrida/caminhada."
      },
      {
        "title": "Compare FPS",
        "procedure": "Em PIE use t.MaxFPS 30, corra 2 s medidos pelo acumulador de dt; repita com 60 e restaure t.MaxFPS 0. Use tolerância de um frame, sem comparar por número de quadros. Exiba stamina no log ou widget.",
        "reason": "A taxa deve depender de segundos, não de frames.",
        "test": "Consumo aproximado de 40 em ambos testes; recuperação até 100 e sem consumo parado."
      }
    ],
    "challenge": "Inclua agachamento e impeça sprint quando agachado. Teste teto baixo e mudança de postura durante corrida.",
    "debug": [
      "Shift não responde: confira IA, IMC ativo e atribuição da propriedade no Blueprint.",
      "Stamina cai rápido demais: procure subtração sem DeltaTime ou duplo Tick.",
      "Velocidade não restaura: verifique Completed e Canceled, inclusive ao perder foco."
    ],
    "mechanics": [
      "corrida",
      "stamina",
      "agachamento"
    ]
  },
  {
    "id": "UE-04",
    "title": "Interação e portas",
    "requires": [
      "3.2",
      "5.3",
      "6.3"
    ],
    "prior": [
      "UE-01"
    ],
    "goal": "Criar interação por alcance e linha de visão com chave e porta trancada.",
    "result": "Sala A contém chave; sala B tem porta que só abre com a chave certa e energia.",
    "prep": [
      "Projeto First Person C++ separado UE04Interacao. Monte duas salas com cubos, uma porta simples e uma alavanca.",
      "Crie IA_Interact digital (E) no IMC. Revise aula 12.1 e 12.2 para trechos de trace/interface."
    ],
    "files": [
      "Source/<Módulo>/Interactable.h (UInterface e função Interact)",
      "Source/<Módulo>/DoorActor.h/.cpp",
      "Source/<Módulo>/KeyPickup.h/.cpp e Character",
      "BP_Door e BP_PowerSwitch em Content/Lab04"
    ],
    "steps": [
      {
        "title": "Planeje estados",
        "procedure": "Antes de codificar, desenhe chave coletada, energia e porta aberta. Use IDs FName para chaves; uma porta tem RequiredKey. Modele a tabela de verdade no C++ puro.",
        "reason": "Dados e condições explícitas evitam que a animação decida se a porta abre.",
        "test": "Sem chave ou energia fica fechada; ambos permitem abrir; já aberta mantém estado."
      },
      {
        "title": "Detecte alvo",
        "procedure": "No Character, bind IA_Interact Started; obtenha posição/direção da câmera e trace 200 cm com GetWorld()->LineTraceSingleByChannel; ignore self em FCollisionQueryParams. Temporariamente desenhe linha de debug e registre nome do ator atingido.",
        "reason": "Primeiro valide a detecção sem implementar porta.",
        "test": "A 150 cm detecta porta; a 250 cm não; parede entre os dois bloqueia."
      },
      {
        "title": "Interface de interação",
        "procedure": "Crie Unreal Interface pelo assistente. Declare função BlueprintNativeEvent/BlueprintCallable Interact com instigador adequado. No Character, verifique IsValid(HitActor) e ImplementsInterface antes de IInteractable::Execute_Interact. Cada ator implementa o comportamento.",
        "reason": "Character não precisa conhecer todas as classes de objetos interativos.",
        "test": "Porta e alavanca recebem a ação; chão e ator sem interface são ignorados."
      },
      {
        "title": "Chave e energia",
        "procedure": "KeyPickup adiciona ID ao inventário no overlap ou interação, marca coletado e desativa colisão. SwitchActor transmite energia por delegate ou referência configurada. DoorActor verifica chave e energia antes de abrir, sem consumir chave em falha.",
        "reason": "A fonte de verdade é o estado de gameplay, não a malha.",
        "test": "Chave errada, ausência de energia e repetição de pickup não liberam nem duplicam."
      },
      {
        "title": "Animação e puzzle",
        "procedure": "Crie BP_Door derivado de DoorActor, mesh com pivô na dobradiça e Timeline acionada por evento de abertura. Atualize rotação relativa. Acrescente feedback de porta trancada por mensagem/log.",
        "reason": "Visual executa decisão já tomada.",
        "test": "A porta abre uma vez, colisão acompanha mesh, passar é possível e não há interação através de parede."
      }
    ],
    "challenge": "Crie duas portas com IDs distintos e uma chave consumível. Faça a chave sumir apenas depois de uma autorização bem-sucedida.",
    "debug": [
      "Trace acerta o próprio jogador: AddIgnoredActor(this).",
      "Interface não chamada: use Execute_... e confira classe Blueprint implementadora.",
      "Porta visual abre mas bloqueia: confira colisão da malha e pivô."
    ],
    "mechanics": [
      "interacao",
      "porta",
      "chave",
      "coleta",
      "ambiente",
      "puzzle"
    ]
  },
  {
    "id": "UE-05",
    "title": "Campo de treinamento",
    "requires": [
      "3.2",
      "5.2",
      "7.1",
      "8.1"
    ],
    "prior": [
      "UE-01",
      "UE-02"
    ],
    "goal": "Implementar ações de disparo virtual, munição, recarga e pontuação em uma arena de alvos.",
    "result": "Pequeno campo de alvos estáticos, 10 unidades no carregador, reserva de 30 e placar.",
    "prep": [
      "Crie projeto First Person C++ UE05Treino; use cubos/alvos geométricos e a câmera do template. Não precisa baixar armas ou assets.",
      "Crie IA_Fire e IA_Reload no IMC; revise aula 12.1 e 12.3."
    ],
    "files": [
      "Source/<Módulo>/TrainingWeaponComponent.h/.cpp",
      "Source/<Módulo>/TargetActor.h/.cpp",
      "Source/<Módulo>/TrainingGameMode.h/.cpp",
      "BP_Target e WBP_TrainingHUD"
    ],
    "steps": [
      {
        "title": "Regra de munição",
        "procedure": "No componente declare Ammo=10, Capacity=10, Reserve=30, bReloading=false e intervalo entre ações. Modele disparar/recarregar no console antes de integrar.",
        "reason": "A regra deve rejeitar ação sem recurso, antes de efeitos de jogo.",
        "test": "10 ações aceitas zeram carregador; 11ª é rejeitada."
      },
      {
        "title": "Entrada e disparo virtual",
        "procedure": "Vincule IA_Fire Started a TryFire; retorne se sem munição, cooldown ou recarregando. Ao aceitar, gaste uma unidade e marque cooldown via timer. Faça trace da câmera ignorando próprio ator. Aplique dano somente a TargetActor válido via sistema de dano.",
        "reason": "Uma ação aceita consome exatamente uma unidade, mesmo se errar o alvo.",
        "test": "Acerto e erro gastam uma unidade; ações rápidas demais não gastam."
      },
      {
        "title": "Recarga",
        "procedure": "IA_Reload inicia timer apenas com espaço e reserva. Na conclusão transfira min(Capacity-Ammo,Reserve); zere bReloading. Ao cancelar ou sair, limpe handle. Durante recarga, bloqueie disparo.",
        "reason": "Conservar quantidade total evita criar munição do nada.",
        "test": "Ammo=2/10 e reserva=3 resulta 5/10 e reserva=0; cancelar conserva ambas."
      },
      {
        "title": "Alvos e pontos",
        "procedure": "TargetActor usa HealthComponent ou contador simples; na primeira transição para destruído, notifique GameMode para somar pontos e desative colisão. Use HUD ou log para exibir munição e placar.",
        "reason": "Evento de derrota único evita pontos duplicados.",
        "test": "Destruir alvo soma 100 uma vez; repetir ação em alvo desativado não soma."
      },
      {
        "title": "Reinício e depuração",
        "procedure": "Adicione botão de reinício de treino ou reabra mapa. Teste 3 alvos, recarga parcial e alvo fora de alcance. Inspecione Ammo e Reserve por breakpoint no Visual Studio.",
        "reason": "Vários cenários verificam o sistema, não apenas um disparo bem-sucedido.",
        "test": "Reiniciar reseta placar/recursos; não há munição negativa nem pontos extras."
      }
    ],
    "challenge": "Adicione dois tipos de alvo virtual com vida e pontuação diferentes. Use composição em vez de duplicar a lógica de vida.",
    "debug": [
      "Munição cai duas vezes: confira mapeamento Triggered e função chamada por duplicidade.",
      "Timer encerra após morte: limpe handle em EndPlay e ao cancelar.",
      "Trace atravessa alvo: verifique resposta do canal e colisão do alvo."
    ],
    "mechanics": [
      "armas",
      "recarga",
      "dano",
      "combate",
      "hud"
    ]
  },
  {
    "id": "UE-06",
    "title": "Inventário",
    "requires": [
      "6.2",
      "6.4",
      "6.5",
      "8.1"
    ],
    "prior": [
      "UE-01",
      "UE-04"
    ],
    "goal": "Organizar itens em coleções, tratar pilhas e refletir mudanças na interface.",
    "result": "Inventário com quatro slots, pilhas de até cinco, coleta, remoção e HUD simples.",
    "prep": [
      "Crie projeto UE06Inventario C++ a partir de template, sem alterar UE-04. Monte área com pickups de chave, cura e recurso.",
      "Revise 6.2, 6.4, 6.5 e biblioteca inventário/coleta."
    ],
    "files": [
      "Source/<Módulo>/InventoryTypes.h (USTRUCT BlueprintType FInventoryEntry)",
      "Source/<Módulo>/InventoryComponent.h/.cpp",
      "Source/<Módulo>/PickupActor.h/.cpp",
      "WBP_Inventory (UMG) e BP_Pickup"
    ],
    "steps": [
      {
        "title": "Desenhe modelo de dados",
        "procedure": "Defina ID (FName), quantidade int32 e limite. Regras: máximo 4 slots, pilha máxima 5, não adicionar ID vazio nem quantidade inválida; para este projeto, rejeite operação inteira se não couber.",
        "reason": "O inventário é coleção de dados, não de meshes ou widgets.",
        "test": "Pilha 4/5 aceita uma unidade; 5/5 rejeita; 4 slots ocupados rejeitam novo ID."
      },
      {
        "title": "Implemente componente",
        "procedure": "Crie FInventoryEntry com GENERATED_BODY e propriedades; no InventoryComponent mantenha TArray<FInventoryEntry>. Implemente TryAdd e TryRemove, busque por ID, cheque limites antes de alterar; remova entradas zeradas por índice válido.",
        "reason": "Validação antes da alteração evita estado parcial.",
        "test": "Adicionar duas unidades de mesmo ID usa um slot; remover tudo libera slot."
      },
      {
        "title": "Conecte pickup",
        "procedure": "No overlap, valide personagem e obtenha componente; TryAdd retorna bool. Só marque consumido, desative colisão e destrua se aceito. Envie OnInventoryChanged após alteração.",
        "reason": "O pickup não decide capacidade, apenas solicita.",
        "test": "Pickup permanece quando cheio; duas chamadas não duplicam o item."
      },
      {
        "title": "Mostre inventário",
        "procedure": "Crie WBP_Inventory com VerticalBox ou ListView. PlayerController instancia widget e atualiza ao evento; percorra snapshot/consulta de itens e exiba ID + quantidade. O widget não altera TArray diretamente.",
        "reason": "Representação visual e estado ficam separados.",
        "test": "Lista coincide com dados, atualiza ao coletar e remover, não cria linhas duplicadas."
      },
      {
        "title": "Use e teste item",
        "procedure": "Implemente UseItem para cura: verifique vida e quantidade, aplique cura e remova somente após sucesso. Teste inventário cheio, ID inexistente e item esgotado.",
        "reason": "Operações precisam preservar recursos quando uma ação falha.",
        "test": "Usar cura cheio não gasta item; usar ferido gasta um; remover inexistente não muda coleção."
      }
    ],
    "challenge": "Adicione descarte de item (sem spawn inicialmente) e categoria enum para filtrar o HUD. Faça testes de ordem diferente dos slots.",
    "debug": [
      "Crash após RemoveAt: não retenha referências a elementos após modificar TArray.",
      "HUD desatualizado: confirme bind de OnInventoryChanged e emissão após cada mudança.",
      "Pickup sumiu mesmo cheio: confira retorno de TryAdd antes de Destroy."
    ],
    "mechanics": [
      "inventario",
      "coleta",
      "chave",
      "cura",
      "hud"
    ]
  },
  {
    "id": "UE-07",
    "title": "Sobrevivência zumbi",
    "requires": [
      "5.3",
      "8.1",
      "9.1",
      "10.5"
    ],
    "prior": [
      "UE-02",
      "UE-03",
      "UE-05",
      "UE-06"
    ],
    "goal": "Combinar IA de inimigo, combate, recursos e ondas de dificuldade controlada.",
    "result": "Arena single-player com até cinco inimigos ativos, três ondas e condição de derrota/vitória.",
    "prep": [
      "Projeto Third Person C++ UE07Sobrevivencia. Use cápsulas ou manequins do template como inimigos. Trabalhe com uma arena pequena e assets simples.",
      "Adicione NavMeshBoundsVolume cobrindo o piso, pressione P para visualizar navegação; módulos AIModule/NavigationSystem conforme os tipos usados."
    ],
    "files": [
      "Source/<Módulo>/ZombieCharacter.h/.cpp",
      "Source/<Módulo>/ZombieAIController.h/.cpp",
      "Source/<Módulo>/WaveGameMode.h/.cpp",
      "Componentes Health/Inventory/Weapon (recrie ou adapte conscientemente)",
      "BP_Zombie, BP_SpawnPoint, WBP_Waves"
    ],
    "steps": [
      {
        "title": "Um inimigo primeiro",
        "procedure": "Crie Character inimigo, Blueprint filho com mesh, AI Controller Class e Auto Possess AI para colocado/spawned. Configure movimento. Use NavMesh e AIController MoveToActor, trate retorno/falha.",
        "reason": "Separar controlador e corpo facilita depuração.",
        "test": "Um inimigo alcança jogador em piso navegável e contorna obstáculo; sem NavMesh falha sem crash."
      },
      {
        "title": "Máquina de estados",
        "procedure": "Modele Idle/Chase/Attack/Dead. Use timer de decisão em vez de MoveTo a cada frame. Se alvo válido e fora alcance, perseguir; se dentro, StopMovement e atacar em intervalo; se morto, cancelar ações.",
        "reason": "Estados mutuamente exclusivos impedem atacar e perseguir simultaneamente.",
        "test": "Fora de alcance persegue; entra no alcance para; morto não continua timer."
      },
      {
        "title": "Dano e recursos",
        "procedure": "Conecte HealthComponent ao inimigo/jogador; ataque usa ApplyDamage após revalidar alvo e alcance. Reutilize munição e inventário; pickups simples de cura e recursos.",
        "reason": "Cada sistema possui sua regra, o controlador só coordena.",
        "test": "Jogador perde vida por intervalo, pode curar; inimigo derrotado não recebe nova pontuação."
      },
      {
        "title": "Ondas",
        "procedure": "GameMode mantém WaveIndex, RemainingToSpawn, AliveCount. SpawnActor nos pontos válidos em timer, limite 5 simultâneos; incremente apenas spawn bem-sucedido. OnDeath decremente uma vez. Próxima onda quando ambos contadores zero.",
        "reason": "Distinguir pendentes de vivos evita avançar antes de terminar a onda.",
        "test": "Três ondas completam sem contador negativo nem mais de 5 ativos; falha de spawn tem política de retry limitada."
      },
      {
        "title": "Final e desempenho",
        "procedure": "Ao morrer jogador, marque estado derrota e cancele timers; ao terminar última onda, vitória. Atualize HUD por eventos. Compare desempenho com 1/5 inimigos; não escale antes da estabilidade.",
        "reason": "Encerrar a partida deve encerrar também os sistemas que geram ações.",
        "test": "Após vitória/derrota, nenhuma onda nova inicia; reinício restaura estado."
      }
    ],
    "challenge": "Adicione um inimigo lento resistente e outro rápido fraco usando defaults/Blueprints filhos, sem copiar a classe de IA.",
    "debug": [
      "Inimigo parado: visualize NavMesh, controller e Auto Possess AI.",
      "Ataque contínuo: verifique timer e transição de estado; revalide distância.",
      "Ondas travadas: logue RemainingToSpawn e AliveCount, incluindo falhas de spawn."
    ],
    "mechanics": [
      "ia",
      "perseguicao",
      "combate",
      "armas",
      "recarga",
      "vida",
      "inventario",
      "cura",
      "respawn"
    ]
  },
  {
    "id": "UE-08",
    "title": "Terror psicológico",
    "requires": [
      "3.2",
      "5.3",
      "6.5",
      "10.5"
    ],
    "prior": [
      "UE-03",
      "UE-04"
    ],
    "goal": "Criar tensão por interação, som, luz e objetivos sem depender de gráficos caros.",
    "result": "Protótipo de exploração de 5 minutos com lanterna, puzzle elétrico e eventos ambientais únicos.",
    "prep": [
      "Projeto First Person C++ UE08Terror. Construa três salas escuras mas legíveis, corredor e saída; use materiais simples e iluminação ajustável.",
      "Escolha sons próprios ou licenciados; importe WAV pelo Content Browser. Não use assets pagos obrigatórios."
    ],
    "files": [
      "Source/<Módulo>/FlashlightComponent.h/.cpp",
      "Source/<Módulo>/PuzzleActor.h/.cpp e TriggerEventActor.h/.cpp",
      "Source/<Módulo>/ObjectiveComponent.h/.cpp",
      "BP_Door, BP_Puzzle, WBP_Objective, SoundWave/SoundCue"
    ],
    "steps": [
      {
        "title": "Lanterna",
        "procedure": "Adicione SpotLightComponent à câmera, IA_Flashlight Started, bateria e consumo por dt/timer. Separe bool de estado e SetVisibility. Crie pickup de bateria.",
        "reason": "O estado da luz é gameplay e também feedback visual.",
        "test": "Liga/desliga uma vez por toque; esgota em tempo previsto; pickup recupera; zero impede ligar."
      },
      {
        "title": "Evento ambiental",
        "procedure": "Crie Actor com Box Trigger, bool bTriggered e evento Blueprint para tocar som e alterar luz. No overlap valide jogador e marque antes de executar; use PlaySoundAtLocation ou AudioComponent conforme necessidade.",
        "reason": "Eventos únicos criam ritmo controlado sem repetição infinita.",
        "test": "Entrar toca som uma vez; sair e voltar não repete; inimigo não dispara evento."
      },
      {
        "title": "Puzzle elétrico",
        "procedure": "Crie sequência de três botões (2,1,3) com TArray e PressButton. Ao erro, limpe entrada; ao acerto, publique OnSolved e energize porta. Use interação UE-04.",
        "reason": "Puzzle é regra verificável, independente de câmera, som ou visual.",
        "test": "Sequência parcial/errada não abre; correta abre uma vez; estado resolvido permanece."
      },
      {
        "title": "Objetivos e ritmo",
        "procedure": "ObjectiveComponent registra chave, energia, saída; ao evento atualize WBP_Objective. Inclua feedback legível por texto e som. Monte um percurso com introdução segura e pistas ambientais.",
        "reason": "O jogador precisa descobrir regras sem perder informação essencial.",
        "test": "Objetivo só avança após condição real; saída bloqueada antes da energia."
      },
      {
        "title": "Teste sem ajuda",
        "procedure": "Jogue do início sem olhar o código, faça tentativa errada no puzzle, esgote a lanterna e verifique se existe recuperação. Teste volume baixo e qualidade visual reduzida.",
        "reason": "Terror não depende de travar o jogador em um estado sem saída.",
        "test": "É possível concluir mesmo após erro; feedback de objetivos é legível; sem softlock."
      }
    ],
    "challenge": "Adicione uma bifurcação opcional com pista narrativa que não altera o único final. Defina um evento que só dispara depois de energia e chave.",
    "debug": [
      "Lanterna pisca sem parar: confira Started em vez de Triggered.",
      "Som não toca: valide asset, atenuação e volume; não dependa só de som para pista.",
      "Puzzle não reinicia: limpe array no erro e garanta bSolved após sucesso."
    ],
    "mechanics": [
      "lanterna",
      "puzzle",
      "porta",
      "ambiente",
      "interacao",
      "missoes",
      "furtividade"
    ]
  },
  {
    "id": "UE-09",
    "title": "Primeiro jogo autoral",
    "requires": [
      "8.5",
      "9.4",
      "10.5",
      "12.4",
      "12.5"
    ],
    "prior": [
      "UE-02",
      "UE-03",
      "UE-04",
      "UE-06",
      "UE-08"
    ],
    "goal": "Finalizar um pequeno jogo autoral com escopo controlado, testes e distribuição para Windows.",
    "result": "Uma experiência de 5–10 minutos, uma fase, começo/fim, HUD, menu e build executável testado pelo estudante.",
    "prep": [
      "Escolha um gênero: exploração/fuga (pode usar Fuga das semanas 11–12) ou arena de sobrevivência pequena. Não tente fazer mundo aberto.",
      "Crie projeto novo ou cópia de Fuga. Faça backup/controle de versão. Defina máximo de 3 objetivos, 1 fase e 1 condição de vitória/derrota. UE-05/07 são opcionais se escolher arena."
    ],
    "files": [
      "Source/<Módulo>/GameMode, Character, componentes de gameplay",
      "Content/Maps/Menu e Game",
      "Content/UI/WBP_Menu, WBP_HUD, WBP_End",
      "USaveGame opcional; Config/DefaultGame.ini e DefaultEngine.ini (configurados pelo editor)"
    ],
    "steps": [
      {
        "title": "Documento mínimo",
        "procedure": "Escreva uma página com loop de gameplay, três objetivos, dados necessários e condições terminais. Escolha quais componentes dos laboratórios reaproveitar e quais deixar fora.",
        "reason": "Escopo pequeno permite terminar e depurar em vez de colecionar sistemas.",
        "test": "Uma lista de requisitos verificáveis, com itens opcionais separados."
      },
      {
        "title": "Vertical slice",
        "procedure": "Monte uma sala inicial, obstáculo e saída. Integre personagem, vida/stamina e uma interação. Compile e teste antes de adicionar conteúdo.",
        "reason": "Uma fatia jogável prova o fluxo principal cedo.",
        "test": "Do spawn até saída em um cenário simples sem erro de execução."
      },
      {
        "title": "Regras finais",
        "procedure": "GameMode single-player mantém enum Playing/Won/Lost, encerra uma única vez, cancela timers e desativa ações. HUD observa atributos/objetivos; widgets de fim oferecem reiniciar/menu.",
        "reason": "Estados terminais impedem vitória e derrota simultâneas.",
        "test": "Saída sem objetivo não libera; objetivo completo vence; vida zero perde; reinício limpa estado."
      },
      {
        "title": "Menu, acessibilidade e save opcional",
        "procedure": "Crie mapa Menu, widget com Iniciar/Sair, controle modo input e cursor. Configure Maps & Modes; inclua volume/contraste. Se incluir save, use USaveGame com versão e IDs e teste carga inválida sem sobrescrever.",
        "reason": "Produto jogável precisa de entrada, saída, controles e feedback.",
        "test": "Menu inicia fase, pausa/retoma conforme escopo, voltar funciona; save inválido não derruba jogo."
      },
      {
        "title": "Empacote e valide",
        "procedure": "Save All; configure mapas incluídos no pacote, SDK/toolchain e Development para teste. Platforms → Windows → Package Project (menus variam). Corrija primeira falha do log, gere pasta fora do projeto. Abra .exe sem editor; depois Shipping se desejar.",
        "reason": "PIE não garante que mapas, assets e dependências estejam no pacote.",
        "test": "Build abre pelo executável, controles funcionam, início/vitória/derrota/reinício testados fora do editor."
      },
      {
        "title": "Teste de transferência",
        "procedure": "Peça a alguém para jogar sem instruções orais ou faça teste próprio com checklist. Registre 3 problemas, corrija um por vez e reempacote. Escreva quais sistemas consegue explicar sem IA.",
        "reason": "Conclusão é evidência prática e reflexão, não apenas marcar aulas.",
        "test": "Registre versão, resultado do build, três testes e correções; nenhum erro bloqueante no percurso principal."
      }
    ],
    "challenge": "Escolha uma mecânica inédita da biblioteca e implemente-a sem copiar solução: primeiro escreva pseudocódigo e testes, depois C++ e Unreal.",
    "debug": [
      "Build falha: leia primeira mensagem de UBT/UAT; confira SDK, plugins, mapas e caminhos.",
      "Mapa errado abre: confira Game Default Map e mapas empacotados.",
      "HUD duplica no reinício: valide ciclo de vida do widget e ownership no PlayerController."
    ],
    "mechanics": [
      "menu",
      "hud",
      "missoes",
      "save",
      "checkpoint",
      "respawn",
      "ambiente",
      "nivel",
      "experiencia"
    ]
  }
];
