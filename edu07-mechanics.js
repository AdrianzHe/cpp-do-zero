/* CPP-EDU-07: modelos de C++17 de lógica, não uma engine. */
const EDU07_MECHANICS = [
  {
    "id": "movimento",
    "title": "Movimentação",
    "category": "Personagem",
    "requires": [
      "2.4",
      "5.2"
    ],
    "goal": "Converter intenção de deslocamento em uma nova posição; separar entrada, velocidade e integração no tempo.",
    "data": "posição em metros, eixo [-1,1], velocidade em m/s, dt em segundos",
    "logic": "LIMITAR eixo; SE dt ou velocidade inválidos, manter posição; SENÃO posição += eixo × velocidade × dt.",
    "source": "#include <iostream>\n#include <algorithm>\n\ndouble mover(double x, double eixo, double v, double dt) {\n    if (v < 0 || dt <= 0) return x;\n    return x + std::clamp(eixo, -1.0, 1.0) * v * dt;\n}\n\nint main() {\n    if (!(mover(0,1,4,0.5)==2)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(mover(2,-1,4,0.5)==0)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(mover(4,1,4,0)==4)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Avançar 0,5 s a 4 m/s → 2 m",
      "Andar para trás",
      "dt zero não desloca"
    ],
    "ue": "No Character do template, mantenha IA_Move (Axis2D) e use AddMovementInput com direções da câmera. CharacterMovement integra tempo e resolve colisões; não multiplique o valor de AddMovementInput por DeltaTime. Unidades padrão são cm. Teste parede e diagonal.",
    "bug": "Mover por quadro sem dt em integração manual; aplicar dt duas vezes no componente da UE.",
    "challenge": "Adicione eixo Y e limite o módulo do vetor de entrada para a diagonal não acelerar."
  },
  {
    "id": "corrida",
    "title": "Corrida",
    "category": "Personagem",
    "requires": [
      "3.2",
      "5.3"
    ],
    "goal": "Selecionar velocidade de caminhada ou corrida somente se o estado permite.",
    "data": "pedido de corrida, stamina, está se movendo, velocidade normal e rápida",
    "logic": "SE pedido E movimento E stamina > 0, velocidade rápida; SENÃO normal.",
    "source": "#include <iostream>\n\nint velocidade(bool pediu, bool movendo, int stamina) {\n    return pediu && movendo && stamina > 0 ? 650 : 350;\n}\n\nint main() {\n    if (!(velocidade(true,true,5)==650)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(velocidade(true,true,0)==350)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(velocidade(true,false,50)==350)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Corre quando permitido",
      "Sem stamina, caminha",
      "Parado não inicia corrida"
    ],
    "ue": "Crie IA_Sprint digital no IMC, armazene solicitação no Started e limpe no Completed/Canceled. Atualize GetCharacterMovement()->MaxWalkSpeed após avaliar a regra. Consumo fica em componente de stamina.",
    "bug": "Esquecer de soltar a corrida ou manter velocidade de sprint sem energia.",
    "challenge": "Crie histerese: após esgotar, exigir recuperação de 20 pontos antes de correr novamente."
  },
  {
    "id": "pulo",
    "title": "Pulo",
    "category": "Personagem",
    "requires": [
      "3.2",
      "5.3"
    ],
    "goal": "Autorizar um impulso vertical apenas quando o personagem está apto.",
    "data": "no chão, bloqueado, velocidade vertical, impulso",
    "logic": "SE no chão E não bloqueado, definir impulso; SENÃO manter velocidade.",
    "source": "#include <iostream>\n\nint pular(bool chao, bool bloqueado, int vz) {\n    if (chao && !bloqueado) return 420;\n    return vz;\n}\n\nint main() {\n    if (!(pular(true,false,0)==420)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(pular(false,false,-70)==-70)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(pular(true,true,0)==0)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Pulo autorizado",
      "Não dá novo impulso no ar",
      "Bloqueio respeitado"
    ],
    "ue": "No Character, vincule IA_Jump a Jump e StopJumping. Configure JumpZVelocity e JumpMaxCount no CharacterMovement; use CanJump para restrições adicionais. Teste bordas e teto baixo.",
    "bug": "Aplicar impulso a cada Tick enquanto o botão estiver pressionado.",
    "challenge": "Modele dois pulos com contador que reinicia somente ao pousar."
  },
  {
    "id": "agachamento",
    "title": "Agachamento",
    "category": "Personagem",
    "requires": [
      "3.2",
      "6.5"
    ],
    "goal": "Alternar postura sem permitir levantar sob teto baixo.",
    "data": "agachado, pedido de agachar, espaço livre acima",
    "logic": "SE pediu agachar, agachar; SE quer levantar e há espaço, levantar; senão manter.",
    "source": "#include <iostream>\n\nbool postura(bool agachado, bool pedido, bool espaco) {\n    if (pedido) return true;\n    if (agachado && !espaco) return true;\n    return false;\n}\n\nint main() {\n    if (!(postura(false,true,true))) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(postura(true,false,false))) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(!postura(true,false,true))) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Entra agachado",
      "Teto impede levantar",
      "Levanta em espaço livre"
    ],
    "ue": "Habilite Can Crouch em CharacterMovement. Chame Crouch/UnCrouch por ações; o componente trata a cápsula e a tentativa de expansão. Ajuste câmera e MaxWalkSpeedCrouched.",
    "bug": "Escalar apenas a malha, deixando a cápsula alta.",
    "challenge": "Combine a postura com a regra de sprint: agachado nunca corre."
  },
  {
    "id": "vida",
    "title": "Vida",
    "category": "Atributos",
    "requires": [
      "2.1",
      "5.3"
    ],
    "goal": "Manter vida entre zero e máximo e identificar derrota.",
    "data": "vida atual, máximo positivo, estado vivo",
    "logic": "LIMITAR vida entre 0 e máximo; vivo quando vida > 0.",
    "source": "#include <iostream>\n#include <algorithm>\n\nint limitarVida(int atual, int maximo) {\n    if (maximo <= 0) return 0;\n    return std::clamp(atual,0,maximo);\n}\n\nint main() {\n    if (!(limitarVida(150,100)==100)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(limitarVida(-10,100)==0)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(limitarVida(40,0)==0)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Limite superior",
      "Limite inferior",
      "Máximo inválido"
    ],
    "ue": "Crie UHealthComponent derivado de UActorComponent, MaxHealth EditDefaultsOnly e Health somente leitura para Blueprint. Inicialize em BeginPlay e notifique OnHealthChanged quando alterar.",
    "bug": "Cada HUD ou ator mantém uma cópia independente da vida.",
    "challenge": "Use uma classe com vida privada e teste invariantes após várias operações."
  },
  {
    "id": "stamina",
    "title": "Stamina",
    "category": "Atributos",
    "requires": [
      "2.4",
      "3.2",
      "5.2"
    ],
    "goal": "Consumir energia em função do tempo e recuperar quando não corre.",
    "data": "stamina 0–100, correndo, dt, taxas por segundo",
    "logic": "SE dt <= 0, manter; taxa = -20 correndo, +10 caso contrário; limitar ao intervalo.",
    "source": "#include <iostream>\n#include <algorithm>\n\ndouble atualizar(double s, bool corre, double dt) {\n    if (dt <= 0) return std::clamp(s,0.0,100.0);\n    return std::clamp(s + (corre ? -20 : 10)*dt,0.0,100.0);\n}\n\nint main() {\n    if (!(atualizar(100,true,2)==60)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(atualizar(5,true,1)==0)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(atualizar(95,false,1)==100)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Dois segundos gastam 40",
      "Não fica negativa",
      "Não passa do máximo"
    ],
    "ue": "Em TickComponent ou Tick do Character, aplique FMath::Clamp com DeltaTime. A velocidade deve cair ao esgotar. Compare t.MaxFPS 30 e 60 após 2 s reais (tolerância de um frame).",
    "bug": "Subtrair 20 a cada frame ou recuperar acima do máximo.",
    "challenge": "Inclua atraso de recuperação após parar e compare quatro passos de 0,25 s com um de 1 s."
  },
  {
    "id": "dano",
    "title": "Dano",
    "category": "Atributos",
    "requires": [
      "3.1",
      "5.2"
    ],
    "goal": "Reduzir vida apenas com dano positivo; sinalizar morte somente na transição.",
    "data": "vida válida 0–100, dano inteiro não negativo",
    "logic": "SE dano positivo e vivo, subtrair até zero; sinalizar morte se antes vivo e agora zero.",
    "source": "#include <iostream>\n#include <algorithm>\n\nstruct Resultado { int vida; bool morreuAgora; };\nResultado dano(int vida, int valor) {\n    if (vida <= 0 || valor <= 0) return {vida,false};\n    int nova = vida - std::min(vida,valor);\n    return {nova,nova==0};\n}\n\nint main() {\n    if (!(dano(80,20).vida==60)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(dano(5,20).morreuAgora)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(!dano(0,20).morreuAgora && dano(20,-3).vida==20)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Dano comum",
      "Dano fatal dispara evento",
      "Não repete morte nem cura com dano negativo"
    ],
    "ue": "No ator, receba TakeDamage ou OnTakeAnyDamage; chame HealthComponent. UGameplayStatics::ApplyDamage serve como origem genérica. Dispare evento de morte apenas uma vez.",
    "bug": "Morte disparada repetidamente em Tick; permitir dano negativo curar sem intenção.",
    "challenge": "Adicione escudo que absorve primeiro, com testes de dano parcial e excedente."
  },
  {
    "id": "cura",
    "title": "Cura",
    "category": "Atributos",
    "requires": [
      "3.1",
      "5.3"
    ],
    "goal": "Recuperar vida com item positivo sem ultrapassar máximo nem reviver por acidente.",
    "data": "vida válida, máximo, quantidade de cura",
    "logic": "SE morto ou cura <= 0, manter; SENÃO somar até o máximo.",
    "source": "#include <iostream>\n#include <algorithm>\n\nint curar(int vida, int maximo, int cura) {\n    if (vida <= 0 || cura <= 0) return vida;\n    return vida + std::min(cura,maximo-vida);\n}\n\nint main() {\n    if (!(curar(50,100,30)==80)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(curar(90,100,30)==100)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(curar(0,100,50)==0)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Cura parcial",
      "Teto de cura",
      "Não revive"
    ],
    "ue": "Exponha Heal no HealthComponent; o pickup só deve ser consumido se a regra aceitar a cura. Atualize HUD via delegate ou evento Blueprint.",
    "bug": "Consumir cura estando cheio ou permitir ressuscitar sem regra.",
    "challenge": "Faça Heal retornar também quanto foi efetivamente recuperado."
  },
  {
    "id": "armas",
    "title": "Armas (disparo virtual)",
    "category": "Combate",
    "requires": [
      "3.2",
      "5.3",
      "8.1"
    ],
    "goal": "Modelar uma ação de gameplay com munição e intervalo mínimo entre ações.",
    "data": "munição, cooldown em segundos, recarregando",
    "logic": "SE munição > 0 E cooldown <= 0 E não recarregando, gastar uma unidade; retornar sucesso.",
    "source": "#include <iostream>\n\nstruct Arma { int municao; double espera; bool recarregando; };\nbool disparar(Arma& a) {\n    if (a.municao<=0 || a.espera>0 || a.recarregando) return false;\n    --a.municao; a.espera=0.25; return true;\n}\nbool teste() { Arma a{2,0,false}; return disparar(a) && !disparar(a) && a.municao==1; }\n\nint main() {\n    if (!(teste())) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(([]{Arma a{0,0,false}; return !disparar(a);})())) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(([]{Arma a{3,0,true}; return !disparar(a);})())) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Uma ação consome uma unidade e bloqueia repetição",
      "Sem munição não dispara",
      "Recarga bloqueia ação"
    ],
    "ue": "Use componente de gameplay no personagem, IA_Fire e timer de cooldown. Para alvo virtual, LineTraceSingleByChannel, valide hit e ApplyDamage; use collision channel adequado. A regra de munição vem antes do efeito visual.",
    "bug": "Efeito ou pontuação acontece mesmo se a ação foi rejeitada.",
    "challenge": "Implemente um modo semiautomático de treino com intervalo controlado por dt."
  },
  {
    "id": "recarga",
    "title": "Recarga",
    "category": "Combate",
    "requires": [
      "3.1",
      "5.2"
    ],
    "goal": "Transferir unidades da reserva para o carregador sem criar ou perder munição.",
    "data": "carregador válido, capacidade, reserva",
    "logic": "transferir = mínimo entre espaço livre e reserva; aumentar carregador; diminuir reserva.",
    "source": "#include <iostream>\n#include <algorithm>\n\nvoid recarregar(int& atual, int capacidade, int& reserva) {\n    int n=std::min(capacidade-atual,reserva);\n    if(n>0){ atual+=n; reserva-=n; }\n}\nbool caso(int a,int cap,int r,int ea,int er){\n    recarregar(a,cap,r); return a==ea && r==er;\n}\n\nint main() {\n    if (!(caso(2,10,12,10,4))) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(caso(2,10,3,5,0))) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(caso(10,10,8,10,8))) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Reserva suficiente",
      "Reserva insuficiente",
      "Carregador cheio"
    ],
    "ue": "No componente de arma, inicie recarga somente se houver espaço e reserva. FTimerManager agenda conclusão; limpe FTimerHandle ao cancelar/morrer; revalide no fim antes de transferir.",
    "bug": "Somar capacidade inteira à munição; transferir no início e novamente no fim.",
    "challenge": "Modele cancelamento da recarga antes da conclusão sem alterar os valores."
  },
  {
    "id": "inventario",
    "title": "Inventário",
    "category": "Itens",
    "requires": [
      "6.2",
      "6.5"
    ],
    "goal": "Manter pilhas de itens com capacidade máxima por pilha.",
    "data": "vetor de Item(id, quantidade), id recebido, limite 5 por pilha",
    "logic": "Buscar id; se encontrado e não cheio, somar 1; senão criar nova pilha se id novo. Retornar se aceito.",
    "source": "#include <iostream>\n#include <string>\n#include <vector>\n\nstruct Item { std::string id; int quantidade; };\nbool adicionar(std::vector<Item>& itens,const std::string& id){\n    if(id.empty()) return false;\n    for(auto& i:itens) if(i.id==id){\n        if(i.quantidade>=5) return false;\n        ++i.quantidade; return true;\n    }\n    itens.push_back({id,1}); return true;\n}\nbool caso(){std::vector<Item> v; return adicionar(v,\"chave\")&&adicionar(v,\"chave\")&&v.size()==1&&v[0].quantidade==2;}\n\nint main() {\n    if (!(caso())) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(([]{std::vector<Item> v{{\"cura\",5}};return !adicionar(v,\"cura\")&&v[0].quantidade==5;})())) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(([]{std::vector<Item> v;return !adicionar(v,\"\")&&v.empty();})())) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Itens iguais empilham",
      "Pilha cheia não aceita",
      "ID vazio rejeitado"
    ],
    "ue": "Defina USTRUCT(BlueprintType) FInventoryEntry com ID (FName) e quantidade; TArray no componente. Use busca antes de Add e não retenha ponteiros para elementos após modificar o array.",
    "bug": "Adicionar à lista enquanto uma referência interna pode ser invalidada.",
    "challenge": "Limite a quantidade de slots e implemente remoção quando quantidade chega a zero."
  },
  {
    "id": "coleta",
    "title": "Itens coletáveis",
    "category": "Itens",
    "requires": [
      "3.1",
      "5.2"
    ],
    "goal": "Consumir um item do cenário somente quando o inventário aceita e impedir coleta dupla.",
    "data": "já coletado, inventário aceita, contador",
    "logic": "SE não coletado E aceito, marcar coletado e incrementar uma vez.",
    "source": "#include <iostream>\n\nbool coletar(bool& coletado, bool aceito, int& total) {\n    if (coletado || !aceito) return false;\n    coletado=true; ++total; return true;\n}\nbool caso(){ bool c=false; int n=0; return coletar(c,true,n)&&!coletar(c,true,n)&&n==1; }\n\nint main() {\n    if (!(caso())) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(([]{bool c=false;int n=0;return !coletar(c,false,n)&&!c&&n==0;})())) { std::cerr << \"Falha 2\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Coleta idempotente",
      "Inventário cheio não consome item"
    ],
    "ue": "APickupActor com USphereComponent e evento BeginOverlap; valide personagem e AddItem. Marque consumido antes de desativar colisão e Destroy.",
    "bug": "Destruir ator mesmo quando o inventário rejeita ou receber dois overlaps.",
    "challenge": "Adicione dois jogadores simulados tentando pegar o mesmo item; só um recebe."
  },
  {
    "id": "porta",
    "title": "Portas",
    "category": "Interação",
    "requires": [
      "3.2",
      "5.3"
    ],
    "goal": "Abrir uma porta após validação de chave e energia; manter aberta se já abriu.",
    "data": "aberta, chave, energia",
    "logic": "SE já aberta, manter; SE chave E energia, abrir; senão fechada.",
    "source": "#include <iostream>\n\nbool abrir(bool aberta,bool chave,bool energia) {\n    return aberta || (chave && energia);\n}\n\nint main() {\n    if (!(abrir(false,true,true))) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(!abrir(false,true,false))) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(abrir(true,false,false))) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Abre com ambos",
      "Sem energia permanece fechada",
      "Aberta não fecha sozinha"
    ],
    "ue": "ADoorActor com raiz e mesh móvel; função TryOpen decide estado e evento Blueprint anima rotação relativa com Timeline. Colisão deve acompanhar a malha.",
    "bug": "Alternar estado em todo frame ou girar o ator raiz e perder pivô.",
    "challenge": "Implemente três estados: fechada, abrindo, aberta; ignore pedido durante transição."
  },
  {
    "id": "chave",
    "title": "Chaves",
    "category": "Itens",
    "requires": [
      "6.2",
      "6.3"
    ],
    "goal": "Associar chaves a identificadores de portas sem confundir tipos.",
    "data": "coleção de IDs e ID requerido",
    "logic": "SE ID requerido existe na coleção e não é vazio, aceitar.",
    "source": "#include <iostream>\n#include <vector>\n#include <string>\n#include <algorithm>\n\nbool temChave(const std::vector<std::string>& chaves,const std::string& id){\n    return !id.empty() && std::find(chaves.begin(),chaves.end(),id)!=chaves.end();\n}\n\nint main() {\n    if (!(temChave({\"A\",\"B\"},\"B\"))) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(!temChave({\"A\"},\"B\"))) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(!temChave({\"\"},\"\"))) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Chave certa encontrada",
      "Chave diferente não serve",
      "ID vazio não autoriza"
    ],
    "ue": "Armazene FName ou TSet<FName> no inventário e RequiredKey na porta. Use Contains; se consumível, remova somente após autorização. NAME_None deve ser tratado explicitamente.",
    "bug": "Usar um único bool global para todas as portas.",
    "challenge": "Faça chaves consumíveis e permanentes coexistirem."
  },
  {
    "id": "interacao",
    "title": "Interação",
    "category": "Interação",
    "requires": [
      "3.2",
      "5.3"
    ],
    "goal": "Autorizar uma interação com alvo válido, alcance e caminho visível.",
    "data": "alvo existe, distância em cm, linha livre",
    "logic": "SE alvo E distância dentro de [0,200] E visível, aceitar.",
    "source": "#include <iostream>\n\nbool interagir(bool alvo,double distancia,bool visivel){\n    return alvo && distancia>=0 && distancia<=200 && visivel;\n}\n\nint main() {\n    if (!(interagir(true,200,true))) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(!interagir(true,201,true))) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(!interagir(true,50,false)&&!interagir(false,20,true))) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Limite incluso",
      "Fora do alcance",
      "Parede ou ausência bloqueiam"
    ],
    "ue": "Na ação IA_Interact Started, trace da câmera até alcance, ignore self, confira hit e IsValid. Use UInterface/BlueprintNativeEvent e Execute_Interact no alvo que implementa a interface.",
    "bug": "Interagir através de parede usando distância apenas; acessar hit inexistente.",
    "challenge": "Mostre o nome do alvo, mas revalide o trace ao apertar o botão."
  },
  {
    "id": "puzzle",
    "title": "Puzzles",
    "category": "Interação",
    "requires": [
      "4.2",
      "6.1"
    ],
    "goal": "Verificar sequência de botões comparando ordem e tamanho.",
    "data": "sequência esperada e sequência digitada",
    "logic": "SE tamanhos iguais E todos elementos iguais na ordem, liberar; senão rejeitar.",
    "source": "#include <iostream>\n#include <vector>\n\nbool resolver(const std::vector<int>& entrada,const std::vector<int>& senha){\n    return !senha.empty() && entrada==senha;\n}\n\nint main() {\n    if (!(resolver({2,1,3},{2,1,3}))) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(!resolver({1,2,3},{2,1,3}))) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(!resolver({2,1},{2,1,3})&&!resolver({},{}))) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Sequência correta",
      "Ordem importa",
      "Parcial e vazia não liberam"
    ],
    "ue": "APuzzleActor possui TArray<int32> Input e Expected, função PressButton e delegate OnSolved. Limite comprimento, limpe tentativa errada, só dispare OnSolved uma vez.",
    "bug": "Comparar só número de botões ou permitir desbloqueio repetido.",
    "challenge": "Crie tentativa parcial com feedback de prefixo, sem revelar toda a senha."
  },
  {
    "id": "checkpoint",
    "title": "Checkpoints",
    "category": "Progressão",
    "requires": [
      "3.1",
      "6.5"
    ],
    "goal": "Atualizar ponto de retorno somente quando identificador e ordem são válidos.",
    "data": "checkpoint atual, novo índice, total",
    "logic": "SE novo em intervalo e posterior ao atual, atualizar; senão manter.",
    "source": "#include <iostream>\n\nint ativar(int atual,int novo,int total){\n    if(novo<0 || novo>=total || novo<=atual) return atual;\n    return novo;\n}\n\nint main() {\n    if (!(ativar(0,2,3)==2)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(ativar(2,1,3)==2)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(ativar(0,3,3)==0)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Avanço válido",
      "Não retrocede neste modelo",
      "Índice inválido"
    ],
    "ue": "ACheckpointActor com Trigger; GameMode (single-player) mantém ID/transform de respawn da sessão. Para persistência entre sessões, guarde ID em USaveGame.",
    "bug": "Guardar ponteiro cru para ator destruído na troca de mapa.",
    "challenge": "Permita checkpoints não lineares com IDs estáveis em vez de índices."
  },
  {
    "id": "respawn",
    "title": "Respawn",
    "category": "Progressão",
    "requires": [
      "3.2",
      "6.5"
    ],
    "goal": "Reinicializar estado após morte e tempo de espera, evitando respawn repetido.",
    "data": "morto, segundos restantes, ponto válido",
    "logic": "SE morto E espera <= 0 E ponto válido, voltar com vida máxima e marcar vivo.",
    "source": "#include <iostream>\n\nstruct Jogador{bool morto;int vida;};\nbool renascer(Jogador& j,double espera,bool ponto){\n    if(!j.morto || espera>0 || !ponto)return false;\n    j={false,100}; return true;\n}\n\nint main() {\n    if (!(([]{Jogador j{true,0};return renascer(j,0,true)&&j.vida==100&&!renascer(j,0,true);})())) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(([]{Jogador j{true,0};return !renascer(j,1,true)&&!renascer(j,0,false);})())) { std::cerr << \"Falha 2\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Respawn acontece uma vez",
      "Espera e ponto inválido bloqueiam"
    ],
    "ue": "Em GameMode single-player, agende respawn e use RestartPlayerAtTransform ou spawn/possess adequado. Confira espaço da cápsula, controlador válido e limpe timer.",
    "bug": "Criar novo Pawn sem possess ou deixar Pawn antigo ativo.",
    "challenge": "Defina política para manter inventário, mas restaurar vida e stamina."
  },
  {
    "id": "experiencia",
    "title": "Experiência",
    "category": "Progressão",
    "requires": [
      "2.4",
      "5.3"
    ],
    "goal": "Conceder XP somente para evento ainda não premiado.",
    "data": "total XP, valor positivo, evento já premiado",
    "logic": "SE não premiado e valor > 0, somar e marcar premiado; senão manter.",
    "source": "#include <iostream>\n\nbool premiar(int& xp,int valor,bool& premiado){\n    if(premiado||valor<=0||valor>1000000-xp)return false;\n    xp+=valor; premiado=true;return true;\n}\n\nint main() {\n    if (!(([]{int x=0;bool p=false;return premiar(x,50,p)&&!premiar(x,50,p)&&x==50;})())) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(([]{int x=20;bool p=false;return !premiar(x,-5,p)&&x==20&&!p;})())) { std::cerr << \"Falha 2\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Não duplica XP",
      "Valor inválido não premia"
    ],
    "ue": "No componente de progressão, função GrantXP por ID de recompensa; use TSet de IDs já premiados. Em multiplayer, autoridade no servidor (fora do escopo).",
    "bug": "Dar XP por Tick enquanto inimigo permanece derrotado.",
    "challenge": "Use IDs de missões e permita repetir recompensas somente quando a missão for reiniciada."
  },
  {
    "id": "nivel",
    "title": "Níveis",
    "category": "Progressão",
    "requires": [
      "4.1",
      "5.3"
    ],
    "goal": "Converter XP acumulado em níveis com limiar fixo e nível máximo.",
    "data": "XP restante não negativo, nível inicial 1, custo 100, máximo 5",
    "logic": "ENQUANTO XP >= custo e nível < 5, descontar custo e subir; retornar nível e sobra.",
    "source": "#include <iostream>\n#include <algorithm>\n\nstruct Nivel{int n;int sobra;};\nNivel evoluir(int xp){\n    Nivel r{1,std::max(0,xp)};\n    while(r.n<5 && r.sobra>=100){r.sobra-=100;++r.n;}\n    return r;\n}\n\nint main() {\n    if (!(evoluir(99).n==1)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(evoluir(250).n==3&&evoluir(250).sobra==50)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(evoluir(999).n==5)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Abaixo do limiar",
      "Múltiplos níveis",
      "Limite máximo"
    ],
    "ue": "ProgressionComponent recebe XP e processa limiares; se custo por nível for configurável, valide custo positivo antes do loop. Exponha nível atual e evento OnLevelUp.",
    "bug": "Usar if em vez de while quando uma recompensa ultrapassa vários limiares.",
    "challenge": "Faça custo aumentar a cada nível e teste uma recompensa muito grande."
  },
  {
    "id": "ia",
    "title": "Inteligência artificial",
    "category": "Inimigos",
    "requires": [
      "6.5",
      "10.5"
    ],
    "goal": "Escolher estado do inimigo sem permitir que o estado derrotado volte a agir.",
    "data": "estado atual, vida, viu jogador, ouviu ruído",
    "logic": "SE vida <= 0 OU já derrotado → derrotado; SENÃO se viu → perseguir; se ouviu → investigar; senão patrulhar.",
    "source": "#include <iostream>\n\nenum class Estado{Patrulha,Investiga,Persegue,Derrotado};\nEstado decidir(Estado atual,int vida,bool viu,bool ouviu){\n    if(vida<=0||atual==Estado::Derrotado)return Estado::Derrotado;\n    if(viu)return Estado::Persegue;\n    if(ouviu)return Estado::Investiga;\n    return Estado::Patrulha;\n}\n\nint main() {\n    if (!(decidir(Estado::Patrulha,100,true,false)==Estado::Persegue)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(decidir(Estado::Patrulha,100,false,true)==Estado::Investiga)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(decidir(Estado::Derrotado,100,true,true)==Estado::Derrotado)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Visão prioriza perseguição",
      "Som gera investigação",
      "Estado terminal"
    ],
    "ue": "Use AIController com estado enum e timer de decisão, Pawn como corpo. NavMeshBoundsVolume cobre chão; AIPerception pode alimentar eventos. Primeiro implemente FSM simples; Behavior Tree depois.",
    "bug": "Enviar MoveTo continuamente sem mudança de objetivo ou após morte.",
    "challenge": "Inclua tempo máximo de investigação antes de voltar à patrulha."
  },
  {
    "id": "perseguicao",
    "title": "Perseguição",
    "category": "Inimigos",
    "requires": [
      "3.2",
      "5.3"
    ],
    "goal": "Decidir se o inimigo deve avançar, atacar ou procurar a última posição.",
    "data": "alvo visível, distância válida, alcance ataque",
    "logic": "SE não visível, procurar; SENÃO se distância <= alcance, parar/atacar; senão perseguir.",
    "source": "#include <iostream>\n\nenum class Acao{Procurar,Avancar,Atacar};\nAcao perseguir(bool visivel,double distancia){\n    if(!visivel||distancia<0)return Acao::Procurar;\n    return distancia<=150?Acao::Atacar:Acao::Avancar;\n}\n\nint main() {\n    if (!(perseguir(true,150)==Acao::Atacar)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(perseguir(true,151)==Acao::Avancar)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(perseguir(false,10)==Acao::Procurar)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Dentro do alcance",
      "Fora do alcance",
      "Alvo oculto"
    ],
    "ue": "AIController::MoveToActor para alvo válido ou MoveToLocation para última posição; configure AcceptanceRadius e trate falha de caminho. Ao entrar em ataque chame StopMovement.",
    "bug": "Mover diretamente atravessando paredes; ignorar falha do NavMesh.",
    "challenge": "Adicione distância maior para perder perseguição e evitar oscilações perto do limite."
  },
  {
    "id": "furtividade",
    "title": "Furtividade",
    "category": "Inimigos",
    "requires": [
      "2.4",
      "3.2",
      "5.3"
    ],
    "goal": "Acumular suspeita por exposição ou ruído, reduzir quando escondido.",
    "data": "suspeita 0–100, visível, ruído, dt",
    "logic": "SE visível, +30/s; SENÃO se ruído, +10/s; SENÃO -15/s; limitar 0–100.",
    "source": "#include <iostream>\n#include <algorithm>\n\ndouble suspeita(double s,bool visivel,bool ruido,double dt){\n    if(dt<=0)return std::clamp(s,0.0,100.0);\n    return std::clamp(s+(visivel?30:ruido?10:-15)*dt,0.0,100.0);\n}\n\nint main() {\n    if (!(suspeita(0,true,false,2)==60)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(suspeita(90,false,true,2)==100)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(suspeita(5,false,false,1)==0)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Exposição acumula",
      "Ruído e limite",
      "Oculto reduz"
    ],
    "ue": "AIPerception com Sight/Hearing para sinais; acumule suspeita por intervalo de tempo. Defina limiar de alerta e perda de alvo; não confunda percepção com visibilidade renderizada.",
    "bug": "Suspeita baseada em frames ou detecção através de obstáculos sem teste.",
    "challenge": "Crie limiares 30/80 para investigar/perseguir e um limiar inferior para voltar."
  },
  {
    "id": "combate",
    "title": "Combate",
    "category": "Combate",
    "requires": [
      "3.2",
      "5.3",
      "8.3"
    ],
    "goal": "Resolver golpe virtual com defesa, respeitando estado vivo e dano mínimo zero.",
    "data": "vida atacante/alvo, força, defesa não negativa",
    "logic": "SE ambos vivos, dano=max(0, força-defesa); aplicar até a vida do alvo.",
    "source": "#include <iostream>\n#include <algorithm>\n\nint golpe(int atacante,int alvo,int forca,int defesa){\n    if(atacante<=0||alvo<=0||forca<=0||defesa<0)return alvo;\n    return alvo-std::min(alvo,std::max(0,forca-defesa));\n}\n\nint main() {\n    if (!(golpe(100,50,20,5)==35)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(golpe(100,50,5,20)==50)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(golpe(0,50,20,0)==50&&golpe(100,3,20,0)==0)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Defesa reduz dano",
      "Defesa não cura",
      "Morto não ataca; alvo não fica negativo"
    ],
    "ue": "Separe validação do ataque, dano e efeitos; aplique dano ao alvo na janela de ataque (Anim Notify ou evento), com conjunto de alvos atingidos por golpe.",
    "bug": "Aplicar dano em cada frame da animação.",
    "challenge": "Adicione custo de stamina e teste ataque rejeitado sem consumo."
  },
  {
    "id": "missoes",
    "title": "Missões",
    "category": "Progressão",
    "requires": [
      "3.2",
      "6.5"
    ],
    "goal": "Completar objetivo após receber quantidade suficiente, sem duplicar conclusão.",
    "data": "coletados, meta positiva, concluída",
    "logic": "SE não concluída e incremento válido, limitar ao alvo; retornar se concluiu agora.",
    "source": "#include <iostream>\n#include <algorithm>\n\nstruct Missao{int feitos;int meta;bool concluida;};\nbool avancar(Missao& m,int n){\n    if(m.concluida||m.meta<=0||n<=0)return false;\n    m.feitos+=std::min(n,m.meta-m.feitos);\n    m.concluida=m.feitos==m.meta;return m.concluida;\n}\n\nint main() {\n    if (!(([]{Missao m{0,3,false};return !avancar(m,1)&&avancar(m,2)&&!avancar(m,1);})())) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(([]{Missao m{0,3,false};return avancar(m,9)&&m.feitos==3;})())) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(([]{Missao m{0,3,false};return !avancar(m,-1)&&m.feitos==0;})())) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Conclusão acontece uma vez",
      "Excesso limitado",
      "Entrada negativa rejeitada"
    ],
    "ue": "QuestComponent com FQuestState, IDs e OnQuestUpdated; pickups publicam evento ao sistema de objetivos, que publica atualização ao HUD.",
    "bug": "HUD decide sozinho se missão foi concluída.",
    "challenge": "Implemente dois objetivos independentes, ambos necessários para finalizar."
  },
  {
    "id": "save",
    "title": "Salvamento",
    "category": "Progressão",
    "requires": [
      "3.2",
      "6.5",
      "8.1"
    ],
    "goal": "Validar dados carregados antes de substituir estado; este modelo simula validação, não grava disco.",
    "data": "versão, vida, ID de checkpoint; versão suportada 1",
    "logic": "SE versão e campos válidos, aplicar candidato; SENÃO manter estado.",
    "source": "#include <iostream>\n\nstruct Save {int versao;int vida;int checkpoint;};\nbool carregar(Save& atual,const Save& s){\n    if(s.versao!=1||s.vida<0||s.vida>100||s.checkpoint<0||s.checkpoint>3)return false;\n    atual=s;return true;\n}\n\nint main() {\n    if (!(([]{Save a{1,100,0};return carregar(a,{1,45,2})&&a.vida==45&&a.checkpoint==2;})())) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(([]{Save a{1,100,0};return !carregar(a,{2,45,2})&&a.vida==100;})())) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(([]{Save a{1,100,0};return !carregar(a,{1,-1,2})&&a.vida==100;})())) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Save válido aplicado",
      "Versão não suportada preserva estado",
      "Campo inválido rejeitado"
    ],
    "ue": "Crie USaveGame com campos serializáveis, IDs e versão; UGameplayStatics::SaveGameToSlot/LoadGameFromSlot, verifique retorno e cast. Use AsyncSaveGameToSlot para operações maiores; não serialize referências transitórias ao mundo.",
    "bug": "Sobrescrever save válido antes de validar; guardar ponteiros para Actors.",
    "challenge": "Adicione inventário ao save e teste migração de versão com cópia de segurança."
  },
  {
    "id": "hud",
    "title": "HUD",
    "category": "Interface",
    "requires": [
      "2.4",
      "5.3"
    ],
    "goal": "Transformar vida em proporção [0,1], evitando divisão por zero.",
    "data": "vida, máximo",
    "logic": "SE máximo <= 0, retornar 0; senão dividir como real e limitar.",
    "source": "#include <iostream>\n#include <algorithm>\n\ndouble barra(int vida,int maximo){\n    if(maximo<=0)return 0;\n    return std::clamp(static_cast<double>(vida)/maximo,0.0,1.0);\n}\n\nint main() {\n    if (!(barra(50,100)==0.5)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(barra(150,100)==1)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(barra(50,0)==0)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Meia barra",
      "Teto",
      "Máximo zero protegido"
    ],
    "ue": "Crie Widget Blueprint UMG com ProgressBar, instancie CreateWidget no PlayerController local e AddToViewport. Atualize SetPercent por evento de HealthChanged; widget exibe, não altera vida.",
    "bug": "Divisão inteira ou recriar widget a cada Tick.",
    "challenge": "Acrescente texto numérico e estado sem depender apenas de cor."
  },
  {
    "id": "menu",
    "title": "Menus",
    "category": "Interface",
    "requires": [
      "3.4",
      "6.5"
    ],
    "goal": "Modelar estado de jogo e pausa por eventos válidos.",
    "data": "estado Menu/Jogando/Pausa/Fim, evento iniciar, pausar, voltar",
    "logic": "Iniciar só no menu; pausar só jogando; retomar só pausa; sair da partida → menu.",
    "source": "#include <iostream>\n\nenum class Tela{Menu,Jogo,Pausa,Fim};\nTela evento(Tela t,int e){\n    if(t==Tela::Menu&&e==1)return Tela::Jogo;\n    if(t==Tela::Jogo&&e==2)return Tela::Pausa;\n    if(t==Tela::Pausa&&e==3)return Tela::Jogo;\n    if(e==4)return Tela::Menu;\n    return t;\n}\n\nint main() {\n    if (!(evento(Tela::Menu,1)==Tela::Jogo)) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(evento(Tela::Jogo,2)==Tela::Pausa&&evento(Tela::Pausa,3)==Tela::Jogo)) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(evento(Tela::Fim,3)==Tela::Fim)) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Inicia",
      "Pausa e retoma",
      "Não retoma uma partida finalizada"
    ],
    "ue": "UMG menu e pausa no PlayerController; SetPause, SetInputMode UIOnly/GameAndUI ou GameOnly e bShowMouseCursor; configure ação de pausa para funcionar quando pausado ou botão de retomar no widget.",
    "bug": "Deixar modo UIOnly quando jogo retoma; duplicar menus.",
    "challenge": "Adicione confirmação de voltar ao menu sem afetar o estado quando cancelado."
  },
  {
    "id": "lanterna",
    "title": "Lanterna",
    "category": "Interação",
    "requires": [
      "3.2",
      "5.2"
    ],
    "goal": "Alternar luz e consumir bateria somente quando ligada.",
    "data": "ligada, bateria 0–100, dt",
    "logic": "SE toggle e bateria > 0, inverter; durante atualização, consumir 5/s se ligada; desligar ao zerar.",
    "source": "#include <iostream>\n#include <algorithm>\n\nstruct Luz{bool ligada;double bateria;};\nvoid atualizar(Luz& l,bool toggle,double dt){\n    if(toggle&&l.bateria>0)l.ligada=!l.ligada;\n    if(l.ligada&&dt>0)l.bateria=std::max(0.0,l.bateria-5*dt);\n    if(l.bateria<=0)l.ligada=false;\n}\n\nint main() {\n    if (!(([]{Luz l{false,100};atualizar(l,true,2);return l.ligada&&l.bateria==90;})())) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(([]{Luz l{true,2};atualizar(l,false,1);return !l.ligada&&l.bateria==0;})())) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(([]{Luz l{false,50};atualizar(l,false,10);return l.bateria==50;})())) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Liga e gasta",
      "Desliga ao zerar",
      "Desligada não gasta"
    ],
    "ue": "USpotLightComponent anexado à câmera, SetVisibility pela lógica, IA_Flashlight Started. Timer ou Tick com dt para bateria; desative luz quando zerar.",
    "bug": "Alternar em Triggered a cada frame; continuar emitindo luz sem bateria.",
    "challenge": "Implemente coleta de pilha e aviso de bateria baixa sem piscar rapidamente."
  },
  {
    "id": "ambiente",
    "title": "Interações com o ambiente",
    "category": "Interação",
    "requires": [
      "3.2",
      "6.5"
    ],
    "goal": "Ativar alavanca que controla energia de outro sistema sem acoplamento de estado visual.",
    "data": "alavanca ativa, interação autorizada, energia",
    "logic": "SE autorizado, inverter alavanca; energia segue o novo estado; senão manter.",
    "source": "#include <iostream>\n\nbool alavanca(bool ativa,bool autorizado){\n    return autorizado ? !ativa : ativa;\n}\n\nint main() {\n    if (!(alavanca(false,true))) { std::cerr << \"Falha 1\\n\"; return 1; }\n    if (!(!alavanca(true,true))) { std::cerr << \"Falha 2\\n\"; return 1; }\n    if (!(alavanca(true,false))) { std::cerr << \"Falha 3\\n\"; return 1; }\n    std::cout << \"OK\\n\";\n}\n",
    "tests": [
      "Ativa",
      "Desativa",
      "Rejeitada mantém estado"
    ],
    "ue": "ASwitchActor com função Interact e delegate OnPowerChanged(bool); conecte porta ou luz no editor via referência configurada, valide antes de bind. Atualize visual depois da mudança.",
    "bug": "Cada objeto alterna seu próprio bool sem receber o valor real do interruptor.",
    "challenge": "Conecte duas alavancas a um puzzle que exige ambas ativas."
  }
];
