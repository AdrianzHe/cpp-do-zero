/* Modo passo a passo (semana 1): uma ideia por tela. O texto original continua em #/licao/ID/texto. */
const PASSO = (() => {
'use strict';
const fala = (t, h) => ({k:'fala', t, h});
const esc_ = (t, q, op, certa, exp) => ({k:'escolha', t, q, op, certa, exp});
const ordem = (t, q, pecas, exp) => ({k:'ordem', t, q, pecas, exp});
const pc = (t, h, ex) => ({k:'pc', t, h, ex});

const AULAS = {
'1.1': {titulo:'Dando ordens a um robô', passos:[
  fala('Imagine um robô 🤖','<p>Ele faz <b>exatamente</b> o que você manda. Não adivinha nada.</p><p>Programar é escrever a lista de ordens dele.</p>'),
  fala('Uma ordem de cada vez','<p>O robô lê de <b>cima para baixo</b>, como você lê uma receita.</p>'),
  ordem('Monte as ordens','O personagem quer passar pela porta. Toque na ordem certa.',['Andar até a chave','Pegar a chave','Andar até a porta','Abrir a porta'],'Sem a chave na mão, a porta não abre. A ordem importa.'),
  esc_('Adivinhe 🔮','As ordens são: "abrir a porta" e depois "pegar a chave". O que acontece?',['A porta abre normalmente','O robô tenta abrir sem ter a chave','O robô troca a ordem sozinho'],1,'Ele não conserta a sua lista. Faz do jeito que está.'),
  fala('O tradutor','<p>O computador não entende o que você escreve em C++. O <b>compilador</b> é o tradutor.</p><p>Você <b>escreve</b> → ele <b>traduz</b> → o programa <b>roda</b>.</p>'),
  esc_('Lembra?','Quem traduz o seu código?',['O compilador','O teclado','A placa de vídeo'],0,'Se o tradutor não entende alguma parte, ele avisa com um erro.')
]},
'1.2': {titulo:'A mesa de trabalho', passos:[
  fala('Onde escrever','<p>O <b>Visual Studio</b> (ícone roxo) é a sua mesa de trabalho. O azul é o VS Code, que é outro programa.</p>'),
  pc('Abra um projeto','<p>Se ainda não instalou: baixe o <b>Visual Studio Community</b> no site da Microsoft e marque <b>Desenvolvimento para desktop com C++</b>.</p><ol><li>Criar um novo projeto</li><li>Aplicativo de Console (C++)</li><li>Nome: Arena</li><li>Criar</li></ol>'),
  fala('O que apareceu?','<p>Um robô pronto. O texto <b>verde</b> são bilhetes para pessoas: o robô ignora.</p>'),
  pc('Faça o robô falar','<p>Segure <b>Ctrl</b> e aperte <b>F5</b>. Em alguns notebooks, segure também <b>Fn</b>.</p><p>A janela preta mostra o que o robô disse.</p>'),
  pc('Troque a fala','<p>Mude <b>só o que está entre as aspas</b> para <b>Arena pronta</b>. Deixe a barrinha com n. Rode de novo.</p>'),
  esc_('Lembra?','Qual atalho manda o robô rodar e deixa a janela aberta?',['Ctrl + C','Ctrl + F5','Alt + F4'],1,'Ctrl + F5. Você vai usar toda hora.')
]},
'1.3': {titulo:'Fazendo o robô falar', passos:[
  fala('A porta de entrada 🚪','<p><b>main</b> é a porta por onde o robô começa. O que está entre <b>{ }</b> é o quarto onde ficam as ordens.</p>'),
  fala('O alto-falante 📢','<p><b>cout</b> é o alto-falante. As setinhas <b>&lt;&lt;</b> empurram a frase para dentro dele.</p><p><b>std::</b> é o sobrenome da família dele.</p>'),
  fala('Balão e ponto final','<p><b>Aspas</b> são o balão de fala: o robô mostra o que está dentro, igualzinho.</p><p><b>;</b> é o "acabei!" de cada ordem.</p>'),
  esc_('Adivinhe 🔮','Se você colocar 3 dentro das aspas de uma fala, o robô...',['espera 3 segundos','mostra o 3','fala 3 vezes'],1,'Dentro do balão, tudo é só desenho para mostrar.'),
  esc_('Conte nos dedos ✋','Duas falas. Quantos "acabei!" (;) você precisa?',['Um','Dois','Nenhum'],1,'Um para cada ordem.'),
  ordem('Monte uma fala','Toque nas peças na ordem certa.',['std::','cout','<<','"Oi"',';'],'Família, alto-falante, setinhas, balão, acabei.'),
  pc('Sua vez: tela de carregamento','<p>No projeto, faça o robô dizer <b>Carregando mapa</b> e, embaixo, <b>Mapa pronto</b>.</p><p>A barrinha com n (\\n) é o "Enter" do robô.</p><p>Tente digitar, sem copiar.</p>','std::cout << "Carregando mapa\\n";\nstd::cout << "Mapa pronto\\n";'),
  fala('Desafio extra: a soneca 😴','<p>Para o robô esperar, ele precisa de duas caixas de ferramentas no topo: <b>thread</b> e <b>chrono</b>.</p><p>A ordem é um endereço: <b>família → este robô → durma por → 3 segundos</b>.</p>'),
  pc('Coloque a soneca','<p>Ponha a soneca <b>entre</b> as duas falas, um pedaço por vez. Depois rode.</p>','#include <thread>\n#include <chrono>\n\nstd::this_thread::sleep_for(std::chrono::seconds(3));'),
  esc_('Lembra?','A soneca está ANTES das duas falas. O que acontece?',['Fala, espera, fala','Espera e depois as duas falas juntas','As duas falas e depois espera'],1,'De cima para baixo: primeiro dorme, depois fala.')
]},
'1.4': {titulo:'Detetive de erros', passos:[
  esc_('Antes de tudo: lembra?','Para que serve o ; ?',['Mostrar texto','Dizer que a ordem acabou','Pular linha'],1,'É o "acabei!" de cada ordem.'),
  fala('Erro é pista 🔍','<p>Quando o compilador não entende, ele diz <b>o que estranhou</b> e <b>em qual linha</b>. Não é bronca.</p>'),
  fala('Três regras de detetive','<ol><li>Olhe o <b>primeiro</b> erro da lista.</li><li>Olhe a linha indicada <b>e a de cima</b>.</li><li>Conserte uma coisa e rode de novo.</li></ol><p>Se perguntar se quer rodar a versão anterior, responda <b>Não</b>.</p>'),
  pc('Crime 1: suma com um ;','<p>No seu programa que funciona, apague um <b>;</b>. Aperte Ctrl + F5 e leia o erro. Depois conserte.</p>'),
  pc('Crime 2: quebre um balão','<p>Apague as aspas que <b>fecham</b> uma frase. Rode, leia o erro e conserte.</p>'),
  pc('Crime 3: erre o nome','<p>Troque <b>cout</b> por <b>cot</b>. Rode, leia o erro e conserte.</p><p>Dica: Ctrl + Z desfaz.</p>'),
  esc_('Caso final','O erro aponta a linha 8, mas a linha 8 parece certa. O que fazer?',['Apagar tudo','Olhar a linha 7','Reinstalar o programa'],1,'Muitas vezes o ; faltou na linha de cima.')
]},
'1.5': {titulo:'Bilhetes e truques', passos:[
  esc_('Antes de tudo: lembra?','O erro diz que "cot" não é membro de std. O que houve?',['Faltou ;','O nome foi escrito errado','Faltaram as chaves'],1,'O robô não conhece nenhum "cot".'),
  fala('Bilhete invisível 📝','<p>Tudo depois de <b>//</b> na linha é bilhete para pessoas. O robô pula.</p>'),
  esc_('Adivinhe 🔮','Se você puser // antes de uma fala, ela...',['aparece na tela','não acontece','aparece duas vezes'],1,'Virou bilhete. O robô não lê.'),
  pc('Teste o bilhete','<p>Coloque <b>//</b> antes de uma fala e rode. Depois tire.</p>'),
  fala('Enter dentro do balão','<p><b>\\n</b> pula de linha. Uma ordem só pode mostrar duas linhas.</p>'),
  pc('Menu de pausa 🎮','<p>Mostre <b>PAUSA</b>, <b>1 Continuar</b> e <b>2 Sair</b>, cada um em uma linha. Escreva um bilhete explicando o menu.</p>','// menu de pausa\nstd::cout << "PAUSA\\n1 Continuar\\n2 Sair\\n";'),
  esc_('Lembra?','O que faz \\n dentro das aspas?',['Pula de linha','Escreve a letra n','Termina a ordem'],0,'É o "Enter" do robô.')
]}
};

const KEY = 'cpp-passo-v1';
const e = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function ler(){ try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(_) { return {}; } }
function guardar(id,i){ try { const s=ler(); s[id]=i; localStorage.setItem(KEY, JSON.stringify(s)); } catch(_) {} }
const has = id => Object.prototype.hasOwnProperty.call(AULAS,id);

function render(root, id, go, proxima) {
  const aula = AULAS[id], total = aula.passos.length;
  let i = Number(ler()[id]) || 0;
  if (i < 0 || i > total) i = 0;

  function mostrar() {
    guardar(id,i);
    if (i === total) return fim();
    const p = aula.passos[i];
    root.innerHTML = `<p class="muted">${e(id)} · ${e(aula.titulo)} · passo ${i+1} de ${total}</p>
      <progress max="${total}" value="${i}" style="width:100%"></progress>
      <section class="card"><h1>${e(p.t)}</h1><div id="corpo"></div><p id="retorno" aria-live="polite"></p></section>
      <div class="btnrow">${i?'<button class="btn secondary" id="voltar">← Voltar</button>':''}<button class="btn" id="seguir">Próximo →</button></div>
      <p><button class="btn ghost mini" id="texto">Ver texto completo da aula</button></p>`;
    const q = s => root.querySelector(s), corpo = q('#corpo'), ret = q('#retorno'), seguir = q('#seguir');
    seguir.onclick = () => { i++; mostrar(); };
    if (i) q('#voltar').onclick = () => { i--; mostrar(); };
    q('#texto').onclick = () => go('licao/'+id+'/texto');

    if (p.k === 'fala') corpo.innerHTML = p.h;
    if (p.k === 'pc') {
      corpo.innerHTML = '<p class="muted">💻 No computador</p>' + p.h
        + (p.ex ? `<details><summary>Travei depois de tentar: mostrar um exemplo</summary><pre><code>${e(p.ex)}</code></pre></details>` : '');
      seguir.textContent = 'Consegui →';
      const depois = document.createElement('button');
      depois.className = 'btn secondary'; depois.textContent = 'Fazer depois';
      depois.onclick = seguir.onclick; seguir.after(depois);
    }
    if (p.k === 'escolha') {
      seguir.disabled = true;
      corpo.innerHTML = `<p>${e(p.q)}</p>`;
      p.op.forEach((o,n) => {
        const b = document.createElement('button');
        b.className = 'btn secondary'; b.style.cssText = 'display:block;width:100%;margin:8px 0;text-align:left';
        b.textContent = o;
        b.onclick = () => {
          if (n === p.certa) { ret.textContent = '✅ Isso! ' + p.exp; seguir.disabled = false; }
          else ret.textContent = '🤔 Ainda não. Pense e tente outra.';
        };
        corpo.appendChild(b);
      });
    }
    if (p.k === 'ordem') {
      seguir.disabled = true;
      let feito = 0;
      corpo.innerHTML = `<p>${e(p.q)}</p><pre id="montado">…</pre><div class="btnrow" id="pecas"></div>`;
      // ordem fixa e embaralhada: inverte os índices pares e ímpares
      const idx = p.pecas.map((_,n)=>n);
      [...idx.filter(n=>n%2).reverse(), ...idx.filter(n=>!(n%2)).reverse()].forEach(n => {
        const b = document.createElement('button');
        b.className = 'btn secondary'; b.textContent = p.pecas[n];
        b.onclick = () => {
          if (n !== feito) { ret.textContent = '🤔 Essa vem em outro momento.'; return; }
          feito++; b.disabled = true; ret.textContent = '';
          const linha = p.pecas[0].endsWith('::');
          q('#montado').textContent = p.pecas.slice(0,feito).join(linha ? ' ' : '\n').replace(':: ','::').replace(' ;',';');
          if (feito === p.pecas.length) { ret.textContent = '✅ Montou! ' + p.exp; seguir.disabled = false; }
        };
        q('#pecas').appendChild(b);
      });
    }
    window.scrollTo(0,0);
  }

  function fim() {
    root.innerHTML = `<section class="card"><h1>Terminou! 🎉</h1>
      <p>Antes de sair, conte em voz alta <b>uma coisa</b> que você aprendeu, como se ensinasse uma criança.</p>
      <p>Amanhã, refaça esta aula. Repetir é o que faz grudar.</p></section>
      <div class="btnrow"><button class="btn secondary" id="denovo">Refazer</button><button class="btn secondary" id="texto">Texto completo e exercícios</button>${proxima?'<button class="btn" id="prox">Próxima aula →</button>':''}</div>`;
    root.querySelector('#denovo').onclick = () => { i=0; mostrar(); };
    root.querySelector('#texto').onclick = () => go('licao/'+id+'/texto');
    if (proxima) root.querySelector('#prox').onclick = () => go('licao/'+proxima);
    window.scrollTo(0,0);
  }
  mostrar();
}
return {has, render, AULAS};
})();
