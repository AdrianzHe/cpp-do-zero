/* C++ do Zero — app. Tudo em modo escuro, sem servidor.
   Progresso em localStorage + exportar/importar JSON.
   Revisão espaçada: 1, 3 e 7 dias depois de concluir a lição. */
(function () {
  "use strict";
  var KEY = "cpp-zero-v1";
  var INTERVALS = [1, 3, 7]; // dias
  var storageWarning = "";
  var preserveOriginal = false;
  var state = load();
  var quizState = {}; // semana -> {answers: [], done: bool}
  var flashState = { week: "all", idx: 0, flipped: false, order: [] };

  function blank() {
    return { completed: {}, reviews: {}, notes: {}, quiz: {}, miniDone: {},
      ex: {}, xp: 0, streak: { last: null, count: 0 }, treino: {}, warm: null, best: 0, fer: null, edu02: EDU02.blank(), edu03: EDU03.blank(), edu07: EDU07.blank() };
  }
  // Keep the legacy storage key and exercise IDs. Validate before replacing any data.
  function isMap(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }
  function dateOK(v) { return typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v; }
  function numOK(v) { return Number.isSafeInteger(v) && v >= 0; }
  function ensure(s) {
    if (!isMap(s) || !Object.prototype.hasOwnProperty.call(s, "completed") || !isMap(s.completed)) throw new Error("Formato de progresso inválido");
    var b = blank();
    Object.keys(b).forEach(function (k) { if (s[k] === undefined || s[k] === null) s[k] = b[k]; });
    ["completed", "reviews", "notes", "quiz", "miniDone", "ex", "treino", "streak"].forEach(function (k) {
      if (!isMap(s[k])) throw new Error("Campo inválido: " + k);
      if (Object.keys(s[k]).some(function (x) { return ["__proto__", "constructor", "prototype"].includes(x); })) throw new Error("Chave inválida");
    });
    function every(k, fn) { if (!Object.values(s[k]).every(fn)) throw new Error("Campo inválido: " + k); }
    every("completed", dateOK);
    every("reviews", function (v) { return Array.isArray(v) && v.every(dateOK); });
    every("notes", function (v) { return typeof v === "string"; });
    every("miniDone", function (v) { return typeof v === "boolean"; });
    function scoreOK(v) { return isMap(v) && numOK(v.score) && numOK(v.total) && v.score <= v.total && dateOK(v.date); }
    every("quiz", scoreOK); every("treino", scoreOK);
    every("ex", function (v) { return isMap(v) && numOK(v.box) && v.box <= 5 && numOK(v.ok) && numOK(v.err) && (v.last === null || dateOK(v.last)) && (v.due === null || dateOK(v.due)); });
    if (!numOK(s.xp) || !numOK(s.best) || !numOK(s.streak.count) || !(s.streak.last === null || dateOK(s.streak.last)) || !(s.warm === null || dateOK(s.warm)) || !(s.fer === null || dateOK(s.fer))) throw new Error("Estatísticas inválidas");
    EDU02.validate(s.edu02);
    EDU03.validate(s.edu03);
    EDU07.validate(s.edu07);
    return s;
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      return ensure(JSON.parse(raw));
    } catch (e) {
      preserveOriginal = true;
      storageWarning = "Não foi possível carregar o progresso salvo. O original não será sobrescrito automaticamente. Exporte o progresso original pela tela de recuperação.";
      return blank();
    }
  }
  function save(force) {
    try {
      if (preserveOriginal && !force) { renderProgressMini(); return false; }
      localStorage.setItem(KEY, JSON.stringify(state));
      preserveOriginal = false;
      storageWarning = "";
      renderProgressMini(); return true;
    } catch (e) { storageWarning = "Não foi possível gravar o progresso. Exporte uma cópia antes de fechar a página."; renderProgressMini(); return false; }
  }

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function isMobile() {
    try { return (typeof window.matchMedia === "function" && window.matchMedia("(max-width: 860px)").matches) || "ontouchstart" in window; }
    catch (e) { return false; }
  }
  function todayStr(d) { var t = d || new Date(); return t.getFullYear() + "-" + String(t.getMonth()+1).padStart(2,"0") + "-" + String(t.getDate()).padStart(2,"0"); }
  function addDays(iso, n) { var d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return todayStr(d); }
  function allLessons() { return CURSO.semanas.flatMap(function (w) { return w.licoes; }); }
  function readyLessons() { return allLessons().filter(function (l) { return l.pronto !== false; }); }
  function findLesson(id) {
    for (var i = 0; i < CURSO.semanas.length; i++) {
      var w = CURSO.semanas[i];
      for (var j = 0; j < w.licoes.length; j++) if (w.licoes[j].id === id) return { week: w, lesson: w.licoes[j] };
    }
    return null;
  }
  function findWeek(n) { return CURSO.semanas.find(function (w) { return w.n === n; }); }
  function isDone(id) { return !!state.completed[id]; }
  function toggleDone(id) {
    if (state.completed[id]) { delete state.completed[id]; delete state.reviews[id]; }
    else { state.completed[id] = todayStr(); if (!state.reviews[id]) state.reviews[id] = []; }
    save(); renderSidebar();
  }
  // Revisão espaçada
  function reviewStage(id) { return (state.reviews[id] || []).length; }
  function nextDue(id) {
    if (!state.completed[id]) return null;
    var stage = reviewStage(id);
    if (stage >= INTERVALS.length) return null; // ciclo de revisões encerrado, não comprova domínio
    var base = stage === 0 ? state.completed[id] : state.reviews[id][state.reviews[id].length - 1];
    return addDays(base, INTERVALS[stage]);
  }
  function dueList() {
    var today = todayStr();
    return readyLessons().filter(function (l) { return isDone(l.id) && nextDue(l.id) && nextDue(l.id) <= today; });
  }
  function upcomingList() {
    var today = todayStr();
    return readyLessons().filter(function (l) { return isDone(l.id) && nextDue(l.id) && nextDue(l.id) > today; })
      .sort(function (a, b) { return nextDue(a.id) < nextDue(b.id) ? -1 : 1; });
  }
  function markReviewed(id) {
    if (!state.completed[id] || !nextDue(id) || nextDue(id) > todayStr()) return;
    if (!state.reviews[id]) state.reviews[id] = [];
    state.reviews[id].push(todayStr());
    save(); renderSidebar();
  }

  // Destaque simples de sintaxe C++
  function highlight(code) {
    var e = esc(code);
    var re = /(\/\/[^\n]*)|(&quot;(?:[^&]|&(?!quot;))*?&quot;)|(#\w+|\b(?:using|namespace|class|struct|public|private|protected|void|int|float|double|char|bool|auto|const|new|delete|nullptr|if|else|switch|case|default|break|continue|for|while|do|return|true|false|static|virtual|override|template|typename|enum|std|cout|cin|endl|getline|string|vector|static_cast)\b)|\b(\d+(?:\.\d+)?f?)\b/g;
    return e.replace(re, function (m, com, str, kw, num) {
      if (com) return '<span class="tok-c">' + com + "</span>";
      if (str) return '<span class="tok-s">' + str + "</span>";
      if (kw) return '<span class="tok-k">' + kw + "</span>";
      if (num) return '<span class="tok-n">' + num + "</span>";
      return m;
    });
  }
  function codeBlock(title, code, obs) {
    return '<div class="card"><h3>' + esc(title) + '</h3><pre><code>' + highlight(code) + "</code></pre>" +
      (obs ? '<p class="muted small">' + esc(obs) + "</p>" : "") + "</div>";
  }

  // ---------- Menu lateral ----------
  function renderSidebar() {
    var sb = $("sidebar");
    var html = '<button class="menu-close" id="menu-close" type="button">Fechar menu (Esc)</button><input class="nav-search" id="navSearch" type="text" placeholder="Buscar lição… (ex.: switch)" aria-label="Buscar lição">';
    html += '<button class="nav-item" data-go="home">🏠 Início e progresso</button>';
    html += '<button class="nav-item" data-go="aquecimento">🔥 Aquecimento de hoje <span class="badge">' + (state.warm === todayStr() ? "feito ✓" : "5 min") + '</span></button>';
    html += '<button class="nav-item" data-go="relampago">⚡ Desafio relâmpago</button>';
    html += '<button class="nav-item" data-go="ferramenta">🧭 Qual ferramenta?</button>';
    html += '<button class="nav-item" data-go="pensar2">🧠 Aprender a pensar como programador</button>';
    html += '<button class="nav-item" data-go="professor">💡 Professor de C++</button>';
    html += '<button class="nav-item" data-go="laboratorio">💻 Laboratório de código C++</button>';
    html += '<button class="nav-item" data-go="unreal">🎮 Laboratório Unreal Engine 5</button>';
    html += '<button class="nav-item" data-go="mecanicas">📚 Biblioteca de mecânicas</button>';
    html += '<button class="nav-item" data-go="visualizar">▶ Entenda o que o código faz</button>';
    html += '<button class="nav-item" data-go="competencias">📊 Mapa de competências</button>';
    html += '<button class="nav-item" data-go="mapa">🗺️ Mapa de ferramentas</button>';
    html += '<button class="nav-item" data-go="revisao">🔁 Revisão espaçada <span class="badge">' + dueList().length + ' para hoje</span></button>';
    html += '<button class="nav-item" data-go="flash">🃏 Flashcards</button>';
    html += '<button class="nav-item" data-go="caderno">📓 Caderno de erros</button>';
    html += '<button class="nav-item" data-go="acessibilidade">Acessibilidade</button>';
    html += '<button class="nav-item" data-go="progresso">💾 Exportar / importar progresso</button>';
    html += '<hr class="sep">';
    CURSO.semanas.forEach(function (w) {
      var done = w.licoes.filter(function (l) { return isDone(l.id); }).length;
      var ready = w.licoes.filter(function (l) { return l.pronto !== false; }).length;
      html += '<button class="week-head" data-week="' + w.n + '"><span><span class="n">Semana ' + w.n + '</span> — ' + esc(w.titulo) + '</span><span class="muted small">' + done + "/" + w.licoes.length + "</span></button>";
      html += '<div class="week-lessons" data-lessons="' + w.n + '">';
      w.licoes.forEach(function (l) {
        var soon = l.pronto === false;
        html += '<button class="lesson-link ' + (isDone(l.id) ? "done " : "") + (soon ? "soon" : "") + '" data-lesson="' + l.id + '"><span class="check">' + (isDone(l.id) ? "✓" : "") + "</span><span>" + esc(l.titulo) + (soon ? ' <span class="badge">em breve</span>' : "") + "</span></button>";
      });
      html += '<button class="lesson-link" data-review="' + w.n + '"><span class="check">★</span><span>Revisão da semana' + (w.mini ? " + mini projeto" : " + prova") + "</span></button>";
      html += "</div>";
    });
    html += '<p class="muted small" style="padding:12px 8px">CPP-EDU-09 · 60 aulas · 9 projetos Unreal · 30 mecânicas.</p>';
    sb.innerHTML = html;
    var close = $("menu-close"); if (close) close.addEventListener("click", function(){closeMenu(true);});
    var search = $("navSearch");
    if (search) search.addEventListener("input", function () {
      var q = search.value.toLowerCase();
      document.querySelectorAll(".lesson-link[data-lesson]").forEach(function (el) {
        el.style.display = el.textContent.toLowerCase().indexOf(q) === -1 ? "none" : "";
      });
    });
    sb.querySelectorAll("[data-go]").forEach(function (el) { el.addEventListener("click", function () { go(el.getAttribute("data-go")); closeMenu(); }); });
    sb.querySelectorAll("[data-lesson]").forEach(function (el) { el.addEventListener("click", function () { go("licao/" + el.getAttribute("data-lesson")); closeMenu(); }); });
    sb.querySelectorAll("[data-review]").forEach(function (el) { el.addEventListener("click", function () { go("semana/" + el.getAttribute("data-review")); closeMenu(); }); });
    sb.querySelectorAll("[data-week]").forEach(function (el) { el.addEventListener("click", function () { go("semana/" + el.getAttribute("data-week")); closeMenu(); }); });
    renderProgressMini();
    updateCurrentNav();
  }
  function renderProgressMini() {
    var el = $("progressMini");
    if (el) el.textContent = (storageWarning ? "⚠ Progresso não salvo · " : "") + "🔥 " + streakNow() + " · Nv " + levelOf(state.xp) + " · " + state.xp + " XP";
  }

  // ---------- Navegação ----------
  function go(r) { if(location.hash === "#/" + r){route();} else location.hash = "#/" + r; }
  function syncMenu() {
    var sb=$("sidebar"), mobile=window.matchMedia("(max-width: 860px)").matches, open=mobile&&sb.classList.contains("open");
    if(!mobile){sb.classList.remove("open");$("scrim").classList.add("hidden");}
    sb.inert=mobile&&!open;
    $("content").inert=open; document.querySelector(".topbar").inert=open; $("skip-content").inert=open;
    $("hamburger").setAttribute("aria-expanded", String(open));
    $("hamburger").setAttribute("aria-label",open?"Fechar menu":"Abrir menu");
  }
  function closeMenu(restore) {
    var wasOpen=$("sidebar").classList.contains("open");
    $("sidebar").classList.remove("open"); $("scrim").classList.add("hidden");
    syncMenu(); if(restore&&wasOpen) $("hamburger").focus();
  }
  function route(initial) {
    closeMenu(false); renderRoute();
    updateCurrentNav();
    var main=$("content"), heading=main.querySelector("h1"); main.setAttribute("aria-label",heading?heading.textContent:"Conteúdo do curso");
    if(initial!==false)main.focus({preventScroll:true}); window.scrollTo(0,0);
  }
  function updateCurrentNav() {
    var h=location.hash.replace(/^#\/?/,"")||"home";
    $("sidebar").querySelectorAll("[data-go],[data-lesson],[data-week],[data-review]").forEach(function(el){
      var dest=el.dataset.go||(el.dataset.lesson?"licao/"+el.dataset.lesson:"semana/"+(el.dataset.week||el.dataset.review));
      if(dest===h)el.setAttribute("aria-current","page");else el.removeAttribute("aria-current");
    });
  }
  function renderRoute() {
    stopRelampago();
    var h = location.hash.replace(/^#\/?/, "");
    if (!h) return renderHome();
    var parts = h.split("/");
    if (parts[0] === "acessibilidade") return EDU08.render($("content"));
    if (parts[0] === "aquecimento") return renderAquecimento();
    if (parts[0] === "relampago") return renderRelampago();
    if (parts[0] === "ferramenta") return renderFerramenta();
    if (parts[0] === "pensar2") return renderEduCatalog(false);
    if (parts[0] === "professor") return renderEduCatalog(true);
    if (parts[0] === "laboratorio") { EDU03.editor($("content"),state.edu03,save); window.scrollTo(0,0); return; }
    if (parts[0] === "visualizar") { EDU03.trace($("content")); window.scrollTo(0,0); return; }
    if (parts[0] === "unreal" || parts[0] === "mecanicas") {
      var target = $("content");
      if (parts[0] === "unreal") { if (parts[1]) EDU07.project(target,state,parts[1],save); else EDU07.catalog(target,state); }
      else { if (parts[1]) EDU07.mechanic(target,state,parts[1],save,go); else EDU07.library(target); }
      bindGo(target); window.scrollTo(0,0); return;
    }
    if (parts[0] === "competencias") return renderEduCompetencies();
    if (parts[0] === "pratica2") return renderEduTask(parts[1]);
    if (parts[0] === "mapa") return renderMapa();
    if (parts[0] === "licao") {
      if (PASSO.has(parts[1]) && parts[2] !== "texto") return PASSO.render($("content"), parts[1], go, nextLessonId(parts[1]));
      return renderLesson(parts[1]);
    }
    if (parts[0] === "semana") return renderWeek(parseInt(parts[1], 10));
    if (parts[0] === "revisao") return renderRevisao();
    if (parts[0] === "flash") return renderFlashcards();
    if (parts[0] === "caderno") return renderCaderno();
    if (parts[0] === "progresso") return renderProgresso();
    return renderHome();
  }

  function nextLessonId(id) {
    var list = readyLessons();
    var i = list.findIndex(function (l) { return l.id === id; });
    return i >= 0 && i + 1 < list.length ? list[i + 1].id : null;
  }
  function prevLessonId(id) {
    var list = readyLessons();
    var i = list.findIndex(function (l) { return l.id === id; });
    return i > 0 ? list[i - 1].id : null;
  }

  // ---------- Início ----------
  function renderHome() {
    var ready = readyLessons(), done = ready.filter(function (l) { return isDone(l.id); }).length;
    var pct = ready.length ? Math.round(done / ready.length * 100) : 0;
    var due = dueList(), up = upcomingList();
    var next = ready.find(function (l) { return !isDone(l.id); });
    var c = $("content");
    var html = "";
    html += "<h1>C++ do Zero até a Unreal Engine 5</h1>";
    html += '<p class="muted">Aprenda fazendo: cada lição tem um treino curto com exercícios que você resolve no toque ou digitando, e o app oferece feedback didático. A versão estática não compila C++; o auxiliar local opcional permite testar C++ real. Nenhum desses registros comprova domínio sozinho. Do zero absoluto até programar jogos na Unreal Engine 5.</p>';
    {
      html += xpCard();
      html += eduDashboard();
      html += EDU07.dashboard(state);
      html += '<div class="quick">'
        + '<button data-go="licao/' + (next ? next.id : "1.1") + '"><b>▶ Continuar</b>' + (next ? esc(next.titulo) : "Começar") + '</button>'
        + '<button data-go="aquecimento"><b>🔥 Aquecimento</b>' + (state.warm === todayStr() ? "Feito hoje ✓ (dá para repetir)" : "5 minutos de repetição") + '</button>'
        + '<button data-go="relampago"><b>⚡ Relâmpago</b>' + (EDU08.untimed()?'10 perguntas sem tempo':'60 segundos • recorde: '+state.best) + '</button>'
        + '<button data-go="ferramenta"><b>🧭 Qual ferramenta?</b>Aprender a decidir qual código usar</button>'
        + '<button data-go="mapa"><b>🗺️ Mapa de ferramentas</b>Situação → código</button>'
        + '<button data-go="flash"><b>🃏 Flashcards</b>Revisar rápido</button>'
        + '<button data-go="caderno"><b>📓 Caderno de erros</b>Ver minhas anotações</button></div>';
    }
    html += '<div class="card"><h2>Seu progresso</h2><div class="progressbar"><span style="width:' + pct + '%"></span></div>'
      + "<p><b>" + pct + "%</b> — " + done + " de " + ready.length + " lições prontas estudadas. Plano completo: " + allLessons().length + " lições em 12 semanas; " + ready.length + " estão disponíveis nesta versão. Marcar como estudada não comprova domínio.</p>"
      + '<div class="btnrow">' + (next ? '<button class="btn" data-go="licao/' + next.id + '">Continuar: ' + esc(next.titulo) + '</button>' : '<button class="btn" data-go="licao/1.1">Começar pela Semana 1</button>')
      + '<button class="btn secondary" data-go="revisao">Ver revisão de hoje</button></div></div>';
    html += '<div class="kpi">'
      + '<div class="box"><div class="num">' + done + '</div><div class="lbl">lições estudadas</div></div>'
      + '<div class="box"><div class="num">' + due.length + '</div><div class="lbl">para revisar hoje</div></div>'
      + '<div class="box"><div class="num">' + Object.keys(state.notes).filter(function (k) { return state.notes[k]; }).length + '</div><div class="lbl">anotações no caderno</div></div>'
      + '<div class="box"><div class="num">' + Object.keys(state.quiz).length + '</div><div class="lbl">provas feitas</div></div></div>';
    if (due.length) {
      html += '<div class="card"><h2>🔁 Para revisar hoje</h2><p>Revisão espaçada: revisamos 1, 3 e 7 dias depois de concluir. Revisar na hora certa faz a memória durar.</p><ul class="clean">';
      due.forEach(function (l) { html += '<li><button class="btn ghost" data-go="licao/' + l.id + '">' + esc(l.titulo) + '</button> <button class="btn secondary" data-reviewed="' + l.id + '">Já revisei ✓</button></li>'; });
      html += "</ul></div>";
    } else {
      html += '<div class="card"><h2>🔁 Revisão espaçada</h2><p>Nada para revisar hoje. Conclua uma lição e ela volta aqui depois de 1 dia, depois de 3 dias e depois de 7 dias.</p></div>';
    }
    if (up.length) {
      html += '<div class="card"><h2>Próximas revisões</h2><p class="muted small">' + up.slice(0, 5).map(function (l) { return esc(l.titulo) + " — " + nextDue(l.id); }).join("<br>") + "</p></div>";
    }
    html += '<div class="card"><h2>Como funciona o plano</h2><ol class="steps">'
      + "<li><b>Semanas 1 a 3 (prontas):</b> primeiro programa, variáveis e decisões (if, else, switch).</li>"
      + "<li><b>Semanas 4 a 7 (disponíveis):</b> laços, funções, coleções e memória.</li><li><b>Semanas 8 a 10 (disponíveis):</b> classes, orientação a objetos, depuração e C++ moderno.</li><li><b>Semanas 11 e 12 (disponíveis):</b> Unreal Engine 5 com C++.</li>"
      + "<li><b>Mini projetos:</b> ficha de personagem, combate, inventário e primeiro jogo na Unreal. A trilha paralela oferece nove projetos adicionais.</li>"
      + "<li><b>Objetivo da prática:</b> escreva, compile e teste suas soluções sem consultar o exemplo.</li>"
      + "<li><b>Provas:</b> 5 questões sorteadas nas semanas disponíveis, com feedback ao finalizar.</li></ol>"
      + '<p class="muted small">Seu progresso fica salvo neste aparelho (localStorage). Para levar do PC para o iPhone, use <b>Exportar / importar progresso</b> no menu.</p></div>';
    html += '<p class="footer-note">Funciona offline depois do primeiro carregamento. Para instalar no iPhone: Safari → Compartilhar → Adicionar à Tela de Início. Veja o passo a passo no arquivo README.md do projeto.</p>';
    c.innerHTML = html;
    bindGo(c); bindReviewed(c);
  }
  function bindGo(root) {
    root.querySelectorAll("[data-go]").forEach(function (el) { el.addEventListener("click", function () { go(el.getAttribute("data-go")); }); });
  }
  function bindReviewed(root) {
    root.querySelectorAll("[data-reviewed]").forEach(function (el) { el.addEventListener("click", function () { markReviewed(el.getAttribute("data-reviewed")); route(); }); });
  }

  // ---------- Lição ----------
  function renderLesson(id) {
    var found = findLesson(id);
    var c = $("content");
    if (!found) { c.innerHTML = "<h1>Lição não encontrada</h1><p>Volte ao início e escolha uma lição no menu.</p>"; bindGo(c); return; }
    var w = found.week, l = found.lesson;
    if (l.pronto === false) {
      c.innerHTML = "<p class='muted'>Semana " + w.n + " • Dia " + l.dia + " • Em breve</p>"
        + "<h1>" + esc(l.titulo) + "</h1>"
        + '<div class="callout"><b>Esta lição ainda não está pronta.</b> Ela faz parte das Semanas 11 e 12, que já estão no menu com título e objetivo. As próximas aulas serão desenvolvidas nas fases de expansão.</div>'
        + "<p><b>Objetivo:</b> " + esc(l.objetivo) + "</p>"

        + '<div class="btnrow"><button class="btn" data-go="home">Voltar ao início</button></div>';
      bindGo(c); return;
    }
    var html = "";
    html += "<p class='muted'>Semana " + w.n + " — " + esc(w.titulo) + " • Dia " + l.dia + " • cerca de " + l.minutos + " minutos</p>";
    html += "<h1>" + esc(l.titulo) + "</h1>";
    html += '<div class="callout"><b>Objetivo desta lição:</b> ' + esc(l.objetivo) + "<br><b>Como saber que aprendi:</b> " + esc(l.aprendi) + "</div>";
    var E = EDU02_LESSONS[l.id];
    if (E) html += eduIntro(E);
    var P = trainOf(l);
    html += '<details class="card" open><summary class="sum"><b>📖 Explicação completa</b></summary>';
    (l.blocos || []).forEach(function (b) {
      if (b.h) html += "<h3>" + esc(b.h) + "</h3>";
      html += "<p>" + esc(b.t) + "</p>";
    });
    if (w.n >= 11) html += '<div class="callout"><b>Ambiente: Unreal Engine 5 no PC.</b> Os trechos da aula exigem um projeto UE. O desafio de transferência é C++17 puro e funciona no laboratório. No iPhone, estude e prepare rascunhos; não registre execução que não ocorreu.</div>';
    if (l.codigo) html += codeBlock(l.codigo.titulo, l.codigo.texto, l.codigo.obs);
    html += "</details>";
    if (E) html += eduReflectionHTML(l.id, "prediction", "4. Preveja antes de executar");
    if (E) html += eduTaskLink(E.tasks[0], "5–6. Raciocínio, escrita e prática no PC");
    if (E) html += eduReflectionHTML(l.id, "debug", "7. Encontre e corrija o bug");
    if (P) {
      html += '<div class="card"><h2>⚡ Em 30 segundos</h2><p>' + esc(P.resumo) + "</p></div>";
      html += '<div class="card" id="treinoCard"><h2>8. 🎮 Treino de reconhecimento e revisão <span class="muted small">' + P.ex.length + " exercícios • uns 10 minutos</span></h2><div id=\"treinoHost\"></div></div>";
      html += '<p class="muted small">🧭 Não sabe qual código usar? <button class="btn secondary mini" data-go="mapa">Abrir o Mapa de ferramentas</button></p>';
    }
    if (l.exercicio || l.dica || l.solucao) {
      html += '<details class="card"><summary class="sum"><b>Prática guiada complementar (material original)</b></summary>';
      if (l.exercicio) {
        html += "<p><b>" + esc(l.exercicio.titulo) + "</b></p><p>" + esc(l.exercicio.texto) + "</p>";
        if (l.exercicio.passos) { html += '<ol class="steps">' + l.exercicio.passos.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>"; }
      }
      if (l.dica) html += '<details class="inner"><summary class="sum"><b>💡 Dica (tente primeiro sem ela)</b></summary><p>' + esc(l.dica) + "</p></details>";
      if (l.solucao) {
        html += '<details class="inner" id="solucao"><summary class="sum"><b>👀 Ver solução da prática guiada antiga (não comprova autonomia)</b></summary>'
          + "<pre><code>" + highlight(l.solucao.texto) + "</code></pre><p>" + esc(l.solucao.nota || "") + "</p></details>";
      }
      html += "</details>";
    }
    if (E) html += eduReflectionHTML(l.id, "recall", "9. Recuperação ativa");
    if (E) html += eduTaskLink(E.tasks[1], "10. Transferência: resolva um problema novo");
    if (E) html += '<p class="muted">11. Teste e registre evidências nos desafios. 12. Consulte o <button class="btn secondary mini" data-go="competencias">mapa de competências</button>. Marcar como estudada continua separado da prática.</p>';
    // Caderno de erros
    var note = state.notes[l.id] || "";
    var due = nextDue(l.id);
    html += '<div class="card"><h2>📓 Caderno de erros — esta lição</h2>'
      + '<p class="muted small">Errou alguma coisa? Anote aqui: “errei porque…” — escrever o motivo do erro é o que faz você não repetir ele.</p>'
      + '<label for="noteField">Errei porque…</label>'
      + '<textarea id="noteField" placeholder="Ex.: errei porque usei = no lugar de == e o programa guardou o valor em vez de comparar.">' + esc(note) + "</textarea>"
      + '<p class="note-saved" id="noteSaved"></p>'
      + (due ? "<p class='muted small'>Próxima revisão desta lição: <b>" + due + "</b> (revisão " + (reviewStage(l.id) + 1) + " de 3).</p>" : "")
      + "</div>";
    html += '<div class="btnrow"><button class="btn" id="doneBtn">' + (isDone(l.id) ? "✓ Estudada — desmarcar" : "Marcar como estudada") + "</button>"
      + (due && due <= todayStr() && isDone(l.id) ? '<button class="btn secondary" id="reviewedBtn">Já revisei hoje ✓</button>' : "")
      + "</div>";
    var prev = prevLessonId(l.id), next = nextLessonId(l.id);
    html += '<div class="btnrow">'
      + (prev ? '<button class="btn secondary" data-go="licao/' + prev + '">← Lição anterior</button>' : "")
      + (next ? '<button class="btn secondary" data-go="licao/' + next + '">Próxima lição →</button>' : "")
      + '<button class="btn secondary" data-go="semana/' + w.n + '">Revisão da Semana ' + w.n + "</button></div>";
    if (l.flashcards && l.flashcards.length) {
      html += '<div class="card"><h3>🃏 Flashcards desta lição</h3><p class="muted small">' + l.flashcards.length + " cartões — toque para virar. Veja todos em Flashcards, no menu.</p></div>";
    }
    c.innerHTML = html;
    bindGo(c);
    if (E) bindEduReflections(l.id);
    var oldSolution = $("solucao");
    if (oldSolution && E) oldSolution.addEventListener("toggle", function () { if (oldSolution.open) { state.edu02.legacyHelp[l.id]=true; save(); } });
    if (P) startLessonTreino(l, P);
    $("doneBtn").addEventListener("click", function () { toggleDone(l.id); renderLesson(l.id); });
    var rb = $("reviewedBtn"); if (rb) rb.addEventListener("click", function () { markReviewed(l.id); renderLesson(l.id); });
    var nf = $("noteField");
    nf.addEventListener("input", function () {
      state.notes[l.id] = nf.value; save();
      var s = $("noteSaved"); if (s) s.textContent = "Anotação atualizada. Confira se há aviso de armazenamento no topo.";
    });
    window.scrollTo(0, 0);
  }

  // ---------- Semana: prova + erros + mini projeto ----------
  function renderWeek(n) {
    var w = findWeek(n); var c = $("content");
    if (!w) { c.innerHTML = "<h1>Semana não encontrada</h1>"; return; }
    var html = "<p class='muted'>Semana " + w.n + " de 12</p><h1>" + esc(w.titulo) + "</h1><p>" + esc(w.subtitulo) + "</p>";
    html += '<div class="callout"><b>Objetivo da semana:</b> ' + esc(w.objetivo) + "</div>";
    html += "<h2>Lições</h2><ul class='clean'>";
    w.licoes.forEach(function (l) {
      html += "<li>" + (isDone(l.id) ? "✓ " : "○ ") + "<a href='#/licao/" + l.id + "'>" + esc(l.titulo) + "</a>" + (l.pronto === false ? ' <span class="badge">em breve</span>' : "") + " — <span class='muted small'>" + esc(l.objetivo) + "</span></li>";
    });
    html += "</ul>";
    if (w.erros && w.erros.length) {
      html += "<h2>⚠️ Erros comuns de iniciante (neste bloco)</h2><ul class='clean'>" + w.erros.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul>";
    }
    if (w.mini) {
      html += '<div class="card"><h2>🎮 Mini projeto — ' + esc(w.mini.titulo) + '</h2><p>' + esc(w.mini.descricao) + "</p>";
      if (w.mini.pc) html += '<p><span class="badge pc">💻 Fazer no PC</span></p>';
      html += '<ol class="steps">' + w.mini.passos.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>";
      if (w.mini.desafio) html += "<p><b>Desafio:</b> " + esc(w.mini.desafio) + "</p>";
      html += (w.licoes.every(function (l) { return l.pronto !== false; }) ? '<div class="btnrow"><button class="btn secondary" id="miniBtn">' + (state.miniDone[w.n] ? "✓ Mini projeto concluído — desmarcar" : "Marcar mini projeto como concluído") + "</button></div>" : "<p>Projeto planejado; ainda não pode ser concluído nesta versão.</p>") + "</div>";
    }
    // Prova
    if (w.quiz && w.quiz.length) {
      html += '<div class="card" id="quizCard"><h2>📝 Prova da Semana ' + w.n + " — 5 questões</h2>";
      var saved = state.quiz[w.n];
      if (saved) html += "<p>Última nota: <b>" + saved.score + "/" + saved.total + "</b> (" + esc(saved.date) + "). Pode refazer quando quiser. " + (saved.version === 2 ? "" : "Nota histórica da versão anterior.") + "</p>";
      html += '<div id="quizBox"></div><div class="btnrow"><button class="btn" id="startQuiz">Começar a prova</button></div></div>';
    } else {
      html += '<div class="card"><h2>📝 Prova da Semana ' + w.n + "</h2><p>A prova ainda não está disponível. Será desenvolvida junto com as aulas desta semana.</p></div>";
    }
    html += '<div class="btnrow"><button class="btn secondary" data-go="home">← Início</button></div>';
    c.innerHTML = html; bindGo(c);
    var mb = $("miniBtn"); if (mb) mb.addEventListener("click", function () { state.miniDone[w.n] = !state.miniDone[w.n]; save(); renderWeek(w.n); });
    var sq = $("startQuiz"); if (sq) sq.addEventListener("click", function () { startQuiz(w); });
    window.scrollTo(0, 0);
  }
  function startQuiz(w) {
    var questions = shuffle(w.quiz).slice(0, 5);
    var st = quizState[w.n] = { questions: questions, answers: new Array(questions.length).fill(null), done: false };
    var box = $("quizBox"); if (!box) return;
    var html = "<p>Responda todas as questões. As perguntas e alternativas mudam a cada tentativa. Esta prova avalia reconhecimento, não escrita de código.</p>";
    questions.forEach(function (q, i) {
      html += '<div class="card"><p><b>Questão ' + (i+1) + ' de ' + questions.length + ':</b> ' + esc(q.p) + '</p>';
      shuffle(q.op.map(function (_, j) { return j; })).forEach(function (j) {
        html += '<button class="opt" data-q="' + i + '" data-o="' + j + '" aria-pressed="false">' + esc(q.op[j]) + '</button>';
      });
      html += '<p class="muted small quiz-exp hidden" data-exp="' + i + '"></p></div>';
    });
    html += '<div class="btnrow"><button class="btn" id="finishQuiz">Ver minha nota</button></div><p id="quizResult" role="status"></p>';
    box.innerHTML = html;
    box.querySelectorAll(".opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (st.done) return;
        var qi = +btn.dataset.q, oi = +btn.dataset.o;
        st.answers[qi] = oi;
        btn.closest(".card").querySelectorAll(".opt").forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); b.classList.toggle("selected", b === btn); });
      });
    });
    $("finishQuiz").addEventListener("click", function () {
      if (st.done) return;
      if (st.answers.includes(null)) { $("quizResult").textContent = "Responda todas as questões antes de concluir."; return; }
      st.done = true;
      var score = st.answers.filter(function (a,i) { return a === questions[i].certa; }).length;
      questions.forEach(function (q,i) {
        box.querySelectorAll('[data-q="' + i + '"]').forEach(function (b) {
          var j = +b.dataset.o; b.disabled = true;
          if (j === q.certa) { b.classList.add("correct"); b.textContent += " ✓ Correta"; }
          else if (j === st.answers[i]) { b.classList.add("wrong"); b.textContent += " ✗ Sua resposta"; }
        });
        var exp = box.querySelector('[data-exp="' + i + '"]'); exp.textContent = q.exp; exp.classList.remove("hidden");
      });
      state.quiz[w.n] = { score: score, total: questions.length, date: todayStr(), version: 2 }; save();
      $("finishQuiz").disabled = true;
      $("quizResult").textContent = "Sua nota: " + score + "/" + questions.length + ". " + (score === questions.length ? "Todos os itens corretos. Agora escreva e teste uma mecânica sem consultar a solução." : "Revise os erros e tente novamente. A prova não mede domínio de programação.");
    });
  }

  // ---------- Revisão espaçada ----------
  function renderRevisao() {
    var c = $("content");
    var due = dueList(), up = upcomingList();
    var html = "<h1>🔁 Revisão espaçada</h1><p>Depois de concluir uma lição, ela volta para revisão depois de <b>1 dia</b>, depois de <b>3 dias</b> e depois de <b>7 dias</b>. Revisar na hora certa é o que faz a memória durar — não precisa revisar tudo todo dia.</p>";
    html += '<div class="card"><h2>Para revisar hoje (' + due.length + ")</h2>";
    if (!due.length) html += "<p>Nada para hoje. 🎉 Quando concluir lições novas, elas aparecem aqui nos dias certos.</p>";
    else {
      html += "<ul class='clean'>";
      due.forEach(function (l) {
        html += '<li><b>' + esc(l.titulo) + '</b> — revisão ' + (reviewStage(l.id) + 1) + " de 3<br>"
          + '<button class="btn ghost" data-go="licao/' + l.id + '">Revisar lição</button> '
          + '<button class="btn secondary" data-reviewed="' + l.id + '">Já revisei ✓</button></li>';
      });
      html += "</ul>";
    }
    html += "</div>";
    html += '<div class="card"><h2>Próximas revisões</h2>';
    if (!up.length) html += "<p class='muted'>Nenhuma revisão agendada.</p>";
    else html += "<ul class='clean'>" + up.map(function (l) { return "<li>" + esc(l.titulo) + " — <b>" + nextDue(l.id) + "</b> (revisão " + (reviewStage(l.id) + 1) + " de 3)</li>"; }).join("") + "</ul>";
    html += "</div>";
    html += '<div class="card"><h2>Como revisar bem (5 a 10 minutos)</h2><ol class="steps"><li>Abra a lição e tente lembrar o conceito antes de reler.</li><li>Refaça o exercício de cabeça ou no papel.</li><li>Se lembrar sem olhar, marque “Já revisei”.</li><li>Se não lembrar, releia a explicação e o exemplo — e deixe ela voltar no próximo intervalo.</li></ol></div>';
    c.innerHTML = html; bindGo(c); bindReviewed(c);
  }

  // ---------- Flashcards ----------
  function allCards() {
    var cards = [];
    readyLessons().forEach(function (l) {
      (l.flashcards || []).forEach(function (f) { cards.push({ week: l.id.split(".")[0], lesson: l.titulo, q: f.p, a: f.r }); });
    });
    return cards;
  }
  function flashDeck() {
    var cards = allCards();
    if (flashState.week !== "all") cards = cards.filter(function (x) { return x.week === String(flashState.week); });
    if (!flashState.order.length || flashState.order.length !== cards.length) {
      flashState.order = cards.map(function (_, i) { return i; });
    }
    return { cards: cards, order: flashState.order };
  }
  function renderFlashcards() {
    var c = $("content");
    var deck = flashDeck();
    var cards = deck.cards;
    if (!cards.length) { c.innerHTML = "<h1>🃏 Flashcards</h1><p>Ainda não há cartões. Conclua as lições das Semanas 1 a 3 para liberar os cartões.</p>"; return; }
    if (flashState.idx >= cards.length) flashState.idx = 0;
    var card = cards[deck.order[flashState.idx]];
    var html = "<h1>🃏 Flashcards</h1><p class='muted'>Toque no cartão para virar. Tente responder antes de virar — é assim que a memória fica forte.</p>";
    html += '<label for="flashWeek">Filtrar por semana</label><select id="flashWeek" style="width:100%;background:#1c212b;border:1px solid #2a3140;border-radius:10px;padding:12px;min-height:48px"><option value="all">Todas as semanas</option>' + Array.from(new Set(allCards().map(function (x) { return x.week; }))).map(function (w) { return '<option value="' + w + '">Semana ' + w + '</option>'; }).join('') + '</select>';
    html += '<p class="muted">Cartão ' + (flashState.idx + 1) + " de " + cards.length + " • " + esc(card.lesson) + "</p>";
    html += '<button class="flash" id="flashCard"><span class="q">' + (flashState.flipped ? esc(card.a) : esc(card.q)) + '</span><span class="muted small">' + (flashState.flipped ? "Resposta — toque para ver a pergunta" : "Pergunta — toque para ver a resposta") + "</span></button>";
    html += '<div class="btnrow"><button class="btn secondary" id="flashPrev">← Anterior</button><button class="btn" id="flashNext">Próximo →</button><button class="btn secondary" id="flashShuffle">Embaralhar</button></div>';
    c.innerHTML = html;
    var sel = $("flashWeek"); sel.value = String(flashState.week);
    sel.addEventListener("change", function () { flashState.week = sel.value; flashState.idx = 0; flashState.flipped = false; flashState.order = []; renderFlashcards(); });
    $("flashCard").addEventListener("click", function () { flashState.flipped = !flashState.flipped; renderFlashcards(); });
    $("flashNext").addEventListener("click", function () { flashState.idx = (flashState.idx + 1) % cards.length; flashState.flipped = false; renderFlashcards(); });
    $("flashPrev").addEventListener("click", function () { flashState.idx = (flashState.idx - 1 + cards.length) % cards.length; flashState.flipped = false; renderFlashcards(); });
    $("flashShuffle").addEventListener("click", function () {
      var o = flashState.order.slice();
      for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; }
      flashState.order = o; flashState.idx = 0; flashState.flipped = false; renderFlashcards();
    });
  }

  // ---------- Caderno de erros ----------
  function renderCaderno() {
    var c = $("content");
    var ids = Object.keys(state.notes).filter(function (k) { return state.notes[k] && state.notes[k].trim(); });
    var html = "<h1>📓 Caderno de erros</h1><p>Tudo que você anotou com “errei porque…”. Antes de uma prova ou de um mini projeto, releia este caderno — ele é o resumo dos seus aprendizados.</p>";
    if (!ids.length) html += '<div class="card"><p>Seu caderno ainda está vazio. Quando errar alguma coisa numa lição, anote no campo “Errei porque…” no fim da lição — a anotação aparece aqui.</p></div>';
    ids.forEach(function (id) {
      var f = findLesson(id);
      html += '<div class="card"><h3>' + (f ? esc(f.lesson.titulo) : esc(id)) + '</h3><p>' + esc(state.notes[id]) + "</p>"
        + (f ? '<button class="btn ghost" data-go="licao/' + id + '">Abrir a lição</button>' : "") + "</div>";
    });
    c.innerHTML = html; bindGo(c);
  }

  // ---------- Progresso: exportar / importar ----------
  function renderProgresso() {
    var c = $("content");
    var ready = readyLessons(), done = ready.filter(function (l) { return isDone(l.id); }).length;
    var html = "<h1>💾 Seu progresso</h1><p>" + done + " de " + ready.length + " lições prontas estudadas. O progresso fica salvo neste aparelho. Use a exportação para levar do PC para o iPhone (e vice-versa).</p>";
    html += '<div class="card"><h2>Exportar progresso</h2><p class="muted small">Copie o código abaixo ou baixe o arquivo. Ele contém lições estudadas, revisões, notas do caderno, notas das provas, pontos (XP), sequência, histórico de treino, rascunhos, tentativas, dicas e evidências autodeclaradas.</p>'
      + '<textarea id="exportBox" aria-label="JSON do progresso atual" readonly></textarea>'
      + '<div class="btnrow"><button class="btn" id="copyBtn">Copiar código</button><button class="btn secondary" id="dlBtn">Baixar arquivo JSON</button></div><p class="note-saved" id="copyMsg" role="status"></p></div>';
    html += '<div class="card"><h2>Importar progresso</h2><p class="muted small">Cole o código exportado de outro aparelho, ou escolha o arquivo JSON. Isso substitui o progresso deste aparelho — exporte antes, por segurança.</p>'
      + '<textarea id="importBox" aria-label="JSON do progresso a importar" placeholder="Cole aqui o código exportado…"></textarea>'
      + '<div class="btnrow"><button class="btn" id="importBtn">Importar código colado</button><button class="btn secondary" id="pickImportFile" type="button">Escolher arquivo JSON</button><input type="file" id="importFile" accept=".json,application/json" class="hidden"></div>'
      + '<p class="note-saved" id="importMsg" role="status"></p></div>';
    html += '<div class="card"><h2>Recomeçar do zero</h2><p class="muted small">Apaga todo o progresso, notas e provas deste aparelho. Não dá para desfazer — exporte antes se quiser guardar.</p><div class="btnrow"><button class="btn secondary" id="resetBtn">Apagar todo o progresso</button></div></div>';
    c.innerHTML = html;
    $("exportBox").value = JSON.stringify(state, null, 2);
    if (storageWarning) {
      var raw = ""; try { raw = localStorage.getItem(KEY) || ""; } catch (e) {}
      var warn = document.createElement("div"); warn.className = "callout"; warn.textContent = storageWarning;
      if (raw) { var label = document.createElement("p"); label.textContent = "Cópia original (não alterada):"; warn.appendChild(label); var field = document.createElement("textarea"); field.value = raw; field.readOnly = true; warn.appendChild(field); }
      c.prepend(warn);
    }
    $("copyBtn").addEventListener("click", async function () {
      var box = $("exportBox"), msg = $("copyMsg");
      box.focus(); box.select();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(box.value);
        else if (!document.execCommand("copy")) throw new Error("Cópia indisponível");
        msg.textContent = "Código copiado ✓ — cole no outro aparelho, em Importar progresso.";
      } catch (_) { msg.textContent = "Texto selecionado. Use Ctrl+C ou Copiar no menu do dispositivo."; }
    });
    $("dlBtn").addEventListener("click", function () {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "cpp-do-zero-progresso.json"; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    function doImport(text) {
      try {
        var s = JSON.parse(text);
        if (!s || typeof s !== "object" || !s.completed) throw new Error("formato");
        var candidate = ensure(s);
        if (!confirm("Substituir o progresso atual? Exporte antes se precisar guardá-lo.")) return;
        var previous = state;
        state = candidate;
        if (!save(true)) { state = previous; throw new Error("Falha ao salvar"); }
        renderSidebar(); renderProgresso();
        $("importMsg").textContent = "Progresso importado ✓ — confira no início.";
      } catch (e) { $("importMsg").textContent = "Não foi possível importar. Confira o formato e o armazenamento; o progresso anterior não foi substituído."; }
    }
    $("importBtn").addEventListener("click", function () { doImport($("importBox").value); });
    $("pickImportFile").addEventListener("click", function () { $("importFile").click(); });
    $("importFile").addEventListener("change", function (e) {
      var f = e.target.files[0]; if (!f) return;
      e.target.value = "";
      var r = new FileReader(); r.onload = function () { if ($("importMsg")) doImport(String(r.result)); };
      r.onerror = function () { var msg = $("importMsg"); if (msg) msg.textContent = "Não foi possível ler o arquivo. Tente novamente."; };
      r.readAsText(f);
    });
    $("resetBtn").addEventListener("click", function () {
      if (confirm("Apagar todo o progresso, notas e provas deste aparelho?")) {
        var previous = state; state = blank(); if (!save(true)) state = previous; renderSidebar(); renderProgresso();
      }
    });
  }

  // ================= Treino interativo =================
  // Exercícios que rodam dentro do app: quiz, lacuna, erro, ordenar, digitar.
  // Repetição: caixas de Leitner (1, 2, 4, 8, 15 dias). Errou → volta para a caixa 0 e reaparece no aquecimento.
  var LEITNER = [0, 1, 2, 4, 8, 15];
  var relTimer = null;

  function trainOf(l) { return (typeof PRATICA !== "undefined" && PRATICA[l.id]) ? PRATICA[l.id] : null; }
  function exId(lid, i) { return lid + "#" + i; }
  function levelOf(xp) { return Math.floor(xp / 100) + 1; }
  function streakNow() {
    var s = state.streak, t = todayStr();
    if (!s || !s.last) return 0;
    return (s.last === t || addDays(s.last, 1) === t) ? s.count : 0;
  }
  function touchStreak() {
    var t = todayStr(), s = state.streak;
    if (s.last === t) return;
    s.count = (s.last && addDays(s.last, 1) === t) ? s.count + 1 : 1;
    s.last = t;
  }
  function shuffle(a) {
    var o = a.slice();
    for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; }
    return o;
  }
  function allExercises() {
    var out = [];
    readyLessons().forEach(function (l) {
      var p = trainOf(l); if (!p) return;
      p.ex.forEach(function (ex, i) { out.push({ id: exId(l.id, i), lesson: l, ex: ex }); });
    });
    if (typeof PENSAR !== "undefined") {
      var pl = { id: "pensar", titulo: "Qual ferramenta?" };
      PENSAR.forEach(function (ex, i) { out.push({ id: "P" + i, lesson: pl, ex: ex }); });
    }
    return out;
  }
  function xpCard() {
    var xp = state.xp, into = xp % 100;
    return '<div class="card xp"><div class="xp-row"><div><div class="xp-big">⭐ Nível ' + levelOf(xp) + '</div>'
      + '<div class="muted small">' + into + ' / 100 XP para o próximo nível</div></div>'
      + '<div class="xp-streak">🔥 ' + streakNow() + '<div class="muted small">dias seguidos</div></div></div>'
      + '<div class="progressbar"><span style="width:' + into + '%"></span></div></div>';
  }
  // Registra o resultado de um exercício: atualiza a caixa de repetição e dá XP.
  function record(id, firstTry, revealed) {
    var e = state.ex[id] || { box: 0, ok: 0, err: 0, last: null, due: null };
    e.revealed = (numOK(e.revealed) ? e.revealed : 0) + (revealed ? 1 : 0);
    if (firstTry) { e.box = Math.min(e.box + 1, LEITNER.length - 1); e.ok++; } else { e.box = 0; e.err++; }
    e.last = todayStr(); e.due = addDays(e.last, LEITNER[e.box]);
    state.ex[id] = e;
    var gain = revealed ? 0 : (firstTry ? 10 : 4);
    state.xp += gain; touchStreak(); save();
    return gain;
  }

  // Validação didática: compara tokens, não executa C++. Mantém limites de tokens e literais.
  function normCode(s) {
    var source = String(s == null ? "" : s).trim();
    var include = source.match(/^#[ \t]*include[ \t]*(<[^>\r\n]+>)$/);
    if (include) return JSON.stringify(["#include", include[1]]);
    // The curated exercises use ordinary string/character literals, basic operators and comments.
    // Unsupported syntax is never inferred to be a valid alternative.
    var tokens = source.match(/\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\r\n]|\\.)*"|'(?:[^'\\\r\n]|\\.)*'|[A-Za-z_][A-Za-z_0-9]*|(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?[fFuUlL]*|<<=|>>=|::|<<|>>|\+\+|--|&&|\|\||==|!=|<=|>=|\+=|-=|\*=|\/=|%=|->|[^\s]/g) || [];
    // Preserve preprocessor and comment line boundaries; examples with these are compared literally by line.
    if (/^\s*#|\/\//m.test(source)) return JSON.stringify([source.replace(/\r\n/g,"\n").split("\n").map(function (l) { return l.trim(); })]);
    return JSON.stringify(tokens);
  }
  function countOf(txt, re) { return (String(txt).match(re) || []).length; }
  function checkTyped(txt, ex) {
    var u = normCode(txt), list = ex.aceita.map(normCode), i, a;
    if (list.indexOf(u) !== -1) return { ok: true };
    for (i = 0; i < list.length; i++) {
      a = list[i];
      if (a.toLowerCase() === u.toLowerCase()) return { ok: false, msg: "Quase! Em C++ as letras maiúsculas e minúsculas importam. Confira letra por letra." };
    }
    for (i = 0; i < list.length; i++) {
      a = list[i];
      if (a.replace(/;/g, "") === u.replace(/;/g, "")) return { ok: false, msg: "Confira os pontos e vírgulas (;). Declarações e expressões precisam deles; blocos normalmente não." };
    }
    if (countOf(txt, /["“”]/g) % 2 === 1) return { ok: false, msg: "Confira as aspas: todo texto abre e fecha com aspas duplas." };
    if (countOf(txt, /\(/g) !== countOf(txt, /\)/g)) return { ok: false, msg: "Confira os parênteses: cada ( precisa de um )." };
    if (countOf(txt, /\{/g) !== countOf(txt, /\}/g)) return { ok: false, msg: "Confira as chaves: cada { precisa de um }." };
    return { ok: false, msg: "A resposta não coincide com os modelos cadastrados. Pode ser outra solução válida; teste em um compilador real. Confira os símbolos e as aspas retas." };
  }
  window.CSZ = { normCode: normCode, checkTyped: checkTyped };

  function addBtn(act, label, cls, fn) {
    var b = document.createElement("button");
    b.className = "btn " + (cls || ""); b.textContent = label;
    b.addEventListener("click", fn); act.appendChild(b);
    return b;
  }

  // Estrutura comum de um exercício: enunciado, área do exercício, feedback e botões.
  function exShell(host, ex, build, onDone) {
    var attempts = 0, finished = false, revealBtn = null;
    host.innerHTML = '<div class="ex"><p class="ex-p"><b>' + esc(ex.p) + '</b></p><div class="ex-body"></div>'
      + '<div class="ex-fb" aria-live="polite"></div><div class="btnrow ex-actions"></div></div>';
    var body = host.querySelector(".ex-body"), fb = host.querySelector(".ex-fb"), act = host.querySelector(".ex-actions");
    function say(html) { fb.innerHTML += html; }
    function finish(revealed) {
      if (finished) return; finished = true;
      revealBtn = null; act.innerHTML = "";
      onDone({ firstTry: attempts <= 1 && !revealed, revealed: !!revealed }, act, say);
    }
    var api = {
      body: body, act: act,
      note: function (msg) { fb.className = "ex-fb"; fb.textContent = msg; },
      right: function () {
        if (finished) return; attempts++;
        fb.className = "ex-fb ok"; fb.innerHTML = (ex.t === "digitar" ? "✓ Compatível com a resposta-modelo (não compilado). " : "✓ Certo! ") + esc(ex.exp || "");
        finish(false);
      },
      wrong: function (msg, revealFn) {
        if (finished) return; attempts++;
        fb.className = "ex-fb bad"; fb.textContent = msg;
        if (attempts >= 2 && !revealBtn) {
          revealBtn = addBtn(act, "Ver a resposta", "secondary", function () {
            revealFn();
            fb.className = "ex-fb"; fb.innerHTML = "👀 Esta é a resposta. " + esc(ex.exp || "") + " Esse exercício volta no aquecimento para você tentar de novo.";
            finish(true);
          });
        }
      }
    };
    build(ex, api);
  }

  function lockAll(root) { root.querySelectorAll("button, select, textarea").forEach(function (el) { el.disabled = true; }); }

  var BUILDERS = {
    quiz: function (ex, api) {
      var order = ex.op.map(function (_, i) { return i; });
      if (!ex.fixo) order = shuffle(order);
      var html = ex.cod ? "<pre><code>" + highlight(ex.cod) + "</code></pre>" : "";
      order.forEach(function (i) { html += '<button class="opt" data-i="' + i + '">' + esc(ex.op[i]) + "</button>"; });
      api.body.innerHTML = html;
      var btns = api.body.querySelectorAll(".opt");
      function reveal() {
        btns.forEach(function (b) { if (+b.getAttribute("data-i") === ex.certa) b.classList.add("correct"); });
        lockAll(api.body);
      }
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          if (+b.getAttribute("data-i") === ex.certa) { b.classList.add("correct"); lockAll(api.body); api.right(); }
          else { b.classList.add("wrong"); b.disabled = true; api.wrong("✗ Ainda não. Tente outra opção.", reveal); }
        });
      });
    },

    lacuna: function (ex, api) {
      var parts = ex.cod.split("___"), html = '<pre class="ex-code"><code>';
      parts.forEach(function (seg, i) {
        html += highlight(seg);
        if (i < parts.length - 1) {
          html += '<select class="blank" aria-label="Espaço ' + (i + 1) + '"><option value="">…</option>'
            + ex.brancos[i].op.map(function (o, j) { return '<option value="' + j + '">' + esc(o) + "</option>"; }).join("") + "</select>";
        }
      });
      api.body.innerHTML = html + "</code></pre>";
      var sels = api.body.querySelectorAll("select");
      function reveal() { sels.forEach(function (s, i) { s.value = String(ex.brancos[i].certa); s.className = "blank good"; s.disabled = true; }); }
      addBtn(api.act, "Conferir", "", function () {
        var allOk = true, empty = false;
        sels.forEach(function (s, i) {
          s.className = "blank";
          if (s.value === "") { empty = true; return; }
          if (+s.value === ex.brancos[i].certa) s.className = "blank good"; else { s.className = "blank bad"; allOk = false; }
        });
        if (empty) return api.note("Escolha uma opção em todos os espaços.");
        if (allOk) { lockAll(api.body); api.right(); } else api.wrong("✗ Algum espaço está errado (em vermelho). Troque e confira de novo.", reveal);
      });
    },

    casar: function (ex, api) {
      var html = '<div class="casar">';
      ex.passos.forEach(function (ps, i) {
        html += '<div class="casar-row"><span class="casar-n">' + (i + 1) + '</span><span class="casar-t">' + esc(ps.txt) + "</span>"
          + '<select class="blank" aria-label="Ferramenta do passo ' + (i + 1) + '"><option value="">Escolher…</option>'
          + ex.op.map(function (o, j) { return '<option value="' + j + '">' + esc(o) + "</option>"; }).join("") + "</select></div>";
      });
      api.body.innerHTML = html + "</div>";
      var sels = api.body.querySelectorAll("select");
      function reveal() { sels.forEach(function (s, i) { s.value = String(ex.passos[i].certa); s.className = "blank good"; s.disabled = true; }); }
      addBtn(api.act, "Conferir", "", function () {
        var allOk = true, empty = false;
        sels.forEach(function (s, i) {
          s.className = "blank";
          if (s.value === "") { empty = true; return; }
          if (+s.value === ex.passos[i].certa) s.className = "blank good"; else { s.className = "blank bad"; allOk = false; }
        });
        if (empty) return api.note("Escolha uma ferramenta para cada passo.");
        if (allOk) { lockAll(api.body); api.right(); } else api.wrong("✗ Algum passo está com a ferramenta errada (em vermelho). Troque e confira de novo.", reveal);
      });
    },

    erro: function (ex, api) {
      var lines = ex.cod.split("\n"), html = '<div class="ex-lines">';
      lines.forEach(function (ln, i) {
        html += '<button class="ex-line" data-n="' + (i + 1) + '" aria-pressed="false"><span class="no">' + (i + 1) + "</span><code>" + highlight(ln) + "</code></button>";
      });
      api.body.innerHTML = html + "</div>";
      var btns = api.body.querySelectorAll(".ex-line");
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          var on = b.classList.toggle("sel"); b.setAttribute("aria-pressed", String(on));
        });
      });
      function mark() {
        btns.forEach(function (b) {
          var n = +b.getAttribute("data-n"), should = ex.erradas.indexOf(n) !== -1, sel = b.classList.contains("sel");
          b.classList.remove("sel");
          if (should) b.classList.add("ok"); else if (sel) b.classList.add("bad");
        });
        lockAll(api.body);
      }
      addBtn(api.act, "Conferir", "", function () {
        var picked = [];
        btns.forEach(function (b) { if (b.classList.contains("sel")) picked.push(+b.getAttribute("data-n")); });
        if (!picked.length) return api.note("Toque nas linhas que têm erro e depois em Conferir.");
        var want = ex.erradas.slice().sort().join(","), got = picked.sort().join(",");
        if (want === got) { mark(); api.right(); }
        else api.wrong("✗ Não é bem isso. Há " + ex.erradas.length + " linha" + (ex.erradas.length > 1 ? "s" : "") + " com erro. Leia de novo, linha por linha.", mark);
      });
    },

    ordenar: function (ex, api) {
      var correct = ex.linhas, n = correct.length, chosen = [], pool;
      pool = shuffle(correct.map(function (_, i) { return i; }));
      if (n > 1 && pool.every(function (v, i) { return v === i; })) pool = pool.reverse();
      api.body.innerHTML = '<p class="muted small">Sua ordem (toque numa linha para tirar dela):</p><div class="ord-ans"></div>'
        + '<p class="muted small">Linhas disponíveis (toque para colocar):</p><div class="ord-pool"></div>';
      var ans = api.body.querySelector(".ord-ans"), pl = api.body.querySelector(".ord-pool"), marks = null;
      function draw() {
        ans.innerHTML = chosen.length ? "" : '<p class="muted small ord-empty">Ainda vazio.</p>';
        chosen.forEach(function (idx, k) {
          var cls = "ord-item" + (marks ? (marks[k] ? " ok" : " bad") : "");
          ans.insertAdjacentHTML("beforeend", '<button class="' + cls + '" data-k="' + k + '"><span class="no">' + (k + 1) + "</span><code>" + highlight(correct[idx]) + "</code></button>");
        });
        pl.innerHTML = "";
        pool.forEach(function (idx) {
          if (chosen.indexOf(idx) === -1) pl.insertAdjacentHTML("beforeend", '<button class="ord-chip" data-i="' + idx + '"><code>' + highlight(correct[idx]) + "</code></button>");
        });
        ans.querySelectorAll(".ord-item").forEach(function (b) {
          b.addEventListener("click", function () { chosen.splice(+b.getAttribute("data-k"), 1); marks = null; draw(); });
        });
        pl.querySelectorAll(".ord-chip").forEach(function (b) {
          b.addEventListener("click", function () { chosen.push(+b.getAttribute("data-i")); marks = null; draw(); });
        });
      }
      function reveal() { chosen = correct.map(function (_, i) { return i; }); marks = chosen.map(function () { return true; }); draw(); lockAll(api.body); }
      draw();
      addBtn(api.act, "Conferir", "", function () {
        if (chosen.length < n) return api.note("Coloque todas as " + n + " linhas na sua ordem e depois confira.");
        marks = chosen.map(function (idx, k) { return correct[idx] === correct[k]; });
        var ok = marks.every(Boolean);
        draw();
        if (ok) { lockAll(api.body); api.right(); }
        else api.wrong("✗ As linhas em vermelho estão na posição errada. Toque nelas para tirar e tente de novo.", reveal);
      });
    },

    digitar: function (ex, api) {
      var rows = Math.max(2, ex.aceita[0].split("\n").length + 1);
      api.body.innerHTML = '<textarea class="ex-input" rows="' + rows + '" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Escreva o código aqui" placeholder="Escreva o seu código aqui…"></textarea><p class="muted small">Comparação com respostas-modelo, sem compilação. Uma solução diferente pode ser válida. Teste no Visual Studio.</p>'
        + (ex.dica ? '<details class="inner"><summary class="sum"><b>💡 Dica</b></summary><p>' + esc(ex.dica) + "</p></details>" : "");
      var ta = api.body.querySelector("textarea");
      function showOut() {
        if (ex.saida) api.body.insertAdjacentHTML("beforeend", '<div class="term"><div class="term-h">Saída esperada (ilustrativa, não executada)</div><pre>' + esc(ex.saida) + "</pre></div>");
      }
      addBtn(api.act, "Conferir", "", function () {
        if (!ta.value.trim()) return api.note("Escreva o código primeiro e depois confira.");
        var r = checkTyped(ta.value, ex);
        if (r.ok) { ta.disabled = true; api.right(); showOut(); }
        else api.wrong("✗ " + r.msg, function () { ta.value = ex.aceita[0]; ta.disabled = true; showOut(); });
      });
    }
  };

  // Roda uma lista de exercícios, um por vez, com barra de progresso.
  function runSession(host, items, opts) {
    var idx = 0, firsts = 0, gainSum = 0, revealed = 0;
    function show() {
      if (idx >= items.length) return opts.onFinish({ total: items.length, firsts: firsts, gain: gainSum, revealed: revealed });
      var it = items[idx];
      host.innerHTML = '<div class="ex-prog"><span>Exercício ' + (idx + 1) + " de " + items.length + "</span>"
        + (opts.showLesson ? '<span class="muted small">' + esc(it.lesson.titulo) + "</span>" : "") + "</div>"
        + '<div class="progressbar thin"><span style="width:' + Math.round(idx / items.length * 100) + '%"></span></div><div class="ex-host"></div>';
      var build = BUILDERS[it.ex.t];
      if (!build) { idx++; return show(); }
      exShell(host.querySelector(".ex-host"), it.ex, build, function (res, act, say) {
        var gain = record(it.id, res.firstTry, res.revealed);
        if (res.firstTry) firsts++;
        if (res.revealed) revealed++;
        gainSum += gain;
        say(gain ? ' <span class="xp-gain">+' + gain + " XP</span>" : "");
        var b = addBtn(act, idx + 1 < items.length ? "Próximo →" : "Ver resultado", "", function () { idx++; show(); });
        try { b.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
      });
    }
    show();
  }

  function summaryHtml(r, bonus, titulo) {
    var pct = r.total ? Math.round(r.firsts / r.total * 100) : 0;
    var msg = pct === 100 ? "Perfeito! Tudo de primeira. 🎉"
      : pct >= 60 ? "Muito bom! O que você errou volta no aquecimento para fixar."
      : "Tudo bem errar: é assim que a memória aprende. Os que você errou voltam no aquecimento.";
    return "<h3>" + titulo + "</h3><p>Acertos de primeira: <b>" + r.firsts + "/" + r.total + "</b> · Respostas reveladas: " + r.revealed + "</p><p>XP não comprova domínio de programação.</p>"
      + '<p class="xp-gain">+' + (r.gain + bonus) + " XP" + (bonus ? " (com bônus de " + bonus + ")" : "") + '</p><p class="muted">' + msg + "</p>";
  }

  // ---- Treino de uma lição ----
  function startLessonTreino(l, P) {
    var host = $("treinoHost"); if (!host) return;
    function begin() {
      var items = P.ex.map(function (ex, i) { return { id: exId(l.id, i), ex: ex, lesson: l }; });
      runSession(host, items, { onFinish: function (r) {
        var bonus = state.treino[l.id] ? 0 : 20;
        state.xp += bonus; state.treino[l.id] = { date: todayStr(), score: r.firsts, total: r.total };
        save();
        var next = nextLessonId(l.id);
        host.innerHTML = summaryHtml(r, bonus, "🎉 Treino completo!") + '<div class="btnrow" id="trBtns"></div>';
        var row = $("trBtns");
        if (!isDone(l.id)) addBtn(row, "Marcar lição como estudada ✓", "", function () { toggleDone(l.id); renderLesson(l.id); });
        addBtn(row, "Refazer treino", "secondary", begin);
        if (next) addBtn(row, "Próxima lição →", "secondary", function () { go("licao/" + next); });
      } });
    }
    var prev = state.treino[l.id];
    if (prev) {
      host.innerHTML = "<p>✓ Treino concluído em " + esc(prev.date) + " — <b>" + prev.score + "/" + prev.total + "</b> de primeira.</p>"
        + '<div class="btnrow" id="trBtns"></div>';
      addBtn($("trBtns"), "Refazer treino", "", begin);
    } else begin();
  }

  // ---- Aquecimento diário (repetição espaçada dos exercícios) ----
  function warmupItems(n) {
    var today = todayStr();
    var seen = allExercises().filter(function (x) { return state.ex[x.id]; });
    var due = seen.filter(function (x) { return state.ex[x.id].due <= today; });
    due.sort(function (a, b) { return state.ex[a.id].box - state.ex[b.id].box; });
    var picked = due.slice(0, n);
    if (picked.length < n) {
      var rest = shuffle(seen.filter(function (x) { return picked.indexOf(x) === -1; }));
      picked = picked.concat(rest.slice(0, n - picked.length));
    }
    return shuffle(picked);
  }
  function renderAquecimento() {
    var c = $("content"), items = warmupItems(6);
    if (!items.length) {
      c.innerHTML = '<h1>🔥 Aquecimento de hoje</h1><div class="card"><p>Ainda não há o que repetir. Faça o treino de uma lição e, a partir daí, o aquecimento traz de volta os exercícios que você precisa fixar — os que você mais erra aparecem primeiro.</p>'
        + '<div class="btnrow"><button class="btn" data-go="licao/1.1">Ir para a primeira lição</button></div></div>';
      bindGo(c); return;
    }
    c.innerHTML = '<h1>🔥 Aquecimento de hoje</h1><p class="muted">6 exercícios do que você já viu, 5 minutos. Os que você mais erra aparecem primeiro. Repetir é como a memória fixa — não é perda de tempo.</p><div class="card"><div id="warmHost"></div></div>';
    var host = $("warmHost");
    runSession(host, items, { showLesson: true, onFinish: function (r) {
      var bonus = state.warm === todayStr() ? 0 : 15;
      state.xp += bonus; state.warm = todayStr(); touchStreak(); save(); renderSidebar();
      host.innerHTML = summaryHtml(r, bonus, "🔥 Aquecimento feito!") + '<div class="btnrow" id="wBtns"></div>';
      addBtn($("wBtns"), "Repetir mais 6", "", function () { renderAquecimento(); });
      addBtn($("wBtns"), "Voltar ao início", "secondary", function () { go("home"); });
    } });
    window.scrollTo(0, 0);
  }

  // ---- Qual ferramenta? (como decidir qual código usar) ----
  function pensarItems(n) {
    var today = todayStr();
    var all = allExercises().filter(function (x) { return x.lesson.id === "pensar"; });
    var due = all.filter(function (x) { return state.ex[x.id] && state.ex[x.id].due <= today; });
    due.sort(function (a, b) { return state.ex[a.id].box - state.ex[b.id].box; });
    var picked = due.slice(0, Math.floor(n / 2));
    var unseen = shuffle(all.filter(function (x) { return !state.ex[x.id] && picked.indexOf(x) === -1; }));
    picked = picked.concat(unseen.slice(0, n - picked.length));
    if (picked.length < n) {
      var rest = shuffle(all.filter(function (x) { return picked.indexOf(x) === -1; }));
      picked = picked.concat(rest.slice(0, n - picked.length));
    }
    return shuffle(picked);
  }
  function metodoCard() {
    if (typeof MAPA === "undefined") return "";
    var m = MAPA.metodo;
    return '<div class="card"><h2>' + esc(m.titulo) + '</h2><ol class="steps">'
      + m.passos.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ol></div>";
  }
  function renderFerramenta() {
    var c = $("content");
    c.innerHTML = '<h1>🧭 Qual ferramenta?</h1>'
      + '<p class="muted">O treino que ninguém dá: olhar um problema, quebrar em passos e decidir <b>qual código usar</b>, <b>quando</b> e <b>onde</b>. 8 exercícios por rodada.</p>'
      + metodoCard()
      + '<div class="card"><div id="ferHost"></div></div>'
      + '<div class="btnrow"><button class="btn secondary" data-go="mapa">🗺️ Abrir o Mapa de ferramentas</button></div>';
    bindGo(c);
    var host = $("ferHost");
    runSession(host, pensarItems(8), { onFinish: function (r) {
      var bonus = state.fer === todayStr() ? 0 : 15;
      state.xp += bonus; state.fer = todayStr(); state.treino["pensar"] = { date: todayStr(), score: r.firsts, total: r.total };
      touchStreak(); save(); renderSidebar();
      host.innerHTML = summaryHtml(r, bonus, "🧭 Rodada completa!") + '<div class="btnrow" id="ferBtns"></div>';
      addBtn($("ferBtns"), "Mais 8", "", function () { renderFerramenta(); });
      addBtn($("ferBtns"), "Mapa de ferramentas", "secondary", function () { go("mapa"); });
      addBtn($("ferBtns"), "Voltar ao início", "secondary", function () { go("home"); });
    } });
    window.scrollTo(0, 0);
  }
  function renderMapa() {
    var c = $("content");
    if (typeof MAPA === "undefined") { c.innerHTML = "<h1>🗺️ Mapa de ferramentas</h1><p>Mapa indisponível.</p>"; return; }
    var m = MAPA, html = '<h1>🗺️ Mapa de ferramentas</h1>'
      + '<p class="muted">Quando travar, volte aqui. Ninguém decora todos os comandos: o que importa é saber <b>que tipo de ferramenta</b> o seu passo pede.</p>';
    html += metodoCard();
    html += '<div class="card"><h3>Exemplo: ' + esc(m.metodo.exemplo.pedido) + "</h3><ol class=\"steps\">"
      + m.metodo.exemplo.passos.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ol>"
      + "<pre><code>" + highlight(m.metodo.exemplo.codigo) + "</code></pre><p class=\"muted small\">" + esc(m.metodo.exemplo.obs) + "</p></div>";
    html += "<h2>As ferramentas</h2>";
    m.ferramentas.forEach(function (f) {
      html += '<div class="card"><h3>' + esc(f.nome) + ' <span class="badge">' + esc(f.semana) + "</span></h3>"
        + "<p><b>Pergunte:</b> " + esc(f.pergunta) + "</p><p>" + esc(f.quando) + "</p>"
        + "<pre><code>" + highlight(f.codigo) + "</code></pre><p class=\"muted small\">" + esc(f.cuidado) + "</p></div>";
    });
    html += '<div class="card"><h2>' + esc(m.onde.titulo) + "</h2>"
      + m.onde.texto.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("")
      + "<pre><code>" + highlight(m.onde.codigo) + "</code></pre><p class=\"muted small\">" + esc(m.onde.obs) + "</p></div>";
    html += '<div class="btnrow"><button class="btn" data-go="ferramenta">🧭 Treinar agora</button></div>';
    c.innerHTML = html; bindGo(c); window.scrollTo(0, 0);
  }

  // ---- Desafio relâmpago: 60 segundos de perguntas rápidas ----
  var relSession = 0;
  function stopRelampago() { relSession++; if (relTimer !== null) { clearInterval(relTimer); relTimer = null; } }
  function renderRelampago() {
    var c = $("content"), untimed=EDU08.untimed();
    c.innerHTML = '<h1>⚡ Desafio relâmpago</h1><p class="muted">'+(untimed?'Responda 10 perguntas no seu ritmo. Confira a resposta antes de avançar. O recorde cronometrado não será alterado.':'Você tem 60 segundos para acertar o máximo de perguntas. Confira o feedback e avance manualmente. Recorde: <b>'+state.best+'</b>.')+'</p><div class="card" id="relHost"><div class="btnrow"><button class="btn" id="relStart">'+(untimed?'Começar sem tempo':'Começar (60 s)')+'</button><button class="btn secondary" data-go="acessibilidade">Alterar ritmo</button></div></div>';
    $("relStart").addEventListener("click", startRelampago);bindGo(c);
  }
  function startRelampago() {
    stopRelampago();var session=relSession,host=$("relHost"),untimed=EDU08.untimed();
    var pool=allExercises().filter(function(x){return x.ex.t==="quiz";});
    var seen=pool.filter(function(x){return state.treino[x.lesson.id]||isDone(x.lesson.id);});
    if(seen.length>=8)pool=seen;if(!pool.length){host.innerHTML="<p>Ainda não há perguntas.</p>";return;}
    pool=shuffle(pool);var total=Math.min(10,pool.length),i=0,score=0,wrong=0,deadline=Date.now()+60000;
    host.innerHTML='<div class="rel-top"><span id="relScore">Acertos: 0</span><span id="relTime" class="rel-time">'+(untimed?'Sem cronômetro':'60 s')+'</span></div>'+(untimed?'':'<div class="progressbar" aria-hidden="true"><span id="relBar" style="width:100%"></span></div>')+'<div id="relQ"></div><p id="rel-feedback" role="status"></p><button class="btn secondary" id="relNext" disabled>Próxima pergunta</button>';
    function q(){if(session!==relSession)return;if(untimed&&i>=total){end();return;}if(i>=pool.length){pool=shuffle(pool);i=0;}
      var ex=pool[i++].ex,box=$("relQ");if(!box)return;var order=ex.op.map(function(_,k){return k;});if(!ex.fixo)order=shuffle(order);
      var html=(untimed?'<p>Pergunta '+i+' de '+total+'</p>':'')+'<p class="ex-p" tabindex="-1"><b>'+esc(ex.p)+'</b></p>'+(ex.cod?'<pre><code>'+highlight(ex.cod)+'</code></pre>':'');
      order.forEach(function(k){html+='<button class="opt" data-k="'+k+'">'+esc(ex.op[k])+'</button>';});box.innerHTML=html;$("rel-feedback").textContent='';$("relNext").disabled=true;$("relNext").textContent=untimed&&i===total?'Finalizar prática':'Próxima pergunta';box.querySelector('.ex-p').focus();
      var locked=false;box.querySelectorAll('.opt').forEach(function(b){b.addEventListener('click',function(){if(locked||session!==relSession)return;if(!untimed&&Date.now()>=deadline){end();return;}locked=true;var ok=+b.dataset.k===ex.certa;if(ok){score++;}else{wrong++;b.classList.add('wrong');}
        box.querySelectorAll('.opt').forEach(function(o){o.disabled=true;if(+o.dataset.k===ex.certa)o.classList.add('correct');});$("relScore").textContent='Acertos: '+score;$("rel-feedback").textContent=ok?'Correta.':'Incorreta. Resposta correta: '+ex.op[ex.certa];$("relNext").disabled=false;$("relNext").focus();});});
    }
    function end(){if(session!==relSession)return;stopRelampago();var novo=!untimed&&score>state.best;if(novo)state.best=score;var gain=score*2;state.xp+=gain;touchStreak();save();host.innerHTML='<h2 tabindex="-1">'+(untimed?'Prática concluída':'Tempo encerrado')+'</h2><p>Você acertou <b>'+score+'</b> e errou <b>'+wrong+'</b>. '+(untimed?'Recorde cronometrado preservado.':novo?'Novo recorde!':'Seu recorde: '+state.best)+'</p><p class="xp-gain">+'+gain+' XP</p><div class="btnrow" id="relBtns"></div>';addBtn($("relBtns"),"Jogar de novo","",startRelampago);addBtn($("relBtns"),"Voltar ao início","secondary",function(){go("home");});host.querySelector('h2').focus();}
    $("relNext").onclick=q;
    if(!untimed)relTimer=setInterval(function(){var left=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(session!==relSession)return;$("relTime").textContent=left+' s';$("relBar").style.width=(left/60*100)+'%';if(!left)end();},250);
    q();
  }

  // ---------- CPP-EDU-02: learning path, structured coach, and evidence ----------
  function eduDashboard() {
    var x=EDU02.stats(state.edu02);
    return '<div class="card edu-panel"><h2>Prática e autonomia</h2><div class="edu-metrics"><div><b>'+x.attempted+'/'+EDU02.tasks.length+'</b><span>desafios tentados</span></div><div><b>'+x.verified+'</b><span>práticas autodeclaradas</span></div><div><b>'+x.independent+'</b><span>sem dicas ou ajuda declarada</span></div><div><b>'+x.assisted+'</b><span>com ajuda</span></div></div><p class="muted">Estes resultados são autodeclarados. Os testes reais do laboratório ficam separados no mapa de competências. XP e provas antigas não contam como domínio.</p><div class="btnrow"><button class="btn" data-go="pensar2">Praticar raciocínio</button><button class="btn secondary" data-go="competencias">Ver competências</button></div></div>';
  }
  function eduIntro(e) {
    return '<div class="card edu-panel"><h2>1. Por que isso existe?</h2><p>'+esc(e.why)+'</p><h3>2. Entenda o fluxo</h3><div class="edu-flow">'+e.visual.map(function(v,i){return (i?' <span aria-hidden="true">→</span> ':'')+'<span class="edu-node">'+esc(v)+'</span>';}).join('')+'</div><h3>3. Sintaxe e significado</h3><p>'+esc(e.syntax)+'</p></div>';
  }
  function eduTaskLink(t,label) {
    return '<div class="card edu-panel"><h2>'+esc(label)+'</h2><h3>'+esc(t.title)+'</h3><p class="edu-preserve">'+esc(t.prompt)+'</p><p class="muted">'+esc(EDU02.status(state.edu02.tasks[t.id]))+'</p><button class="btn" data-go="pratica2/'+t.id+'">Abrir desafio e escrever</button></div>';
  }
  function eduReflectionHTML(id,kind,label) {
    var q=EDU02_LESSONS[id][kind], key=id+'.'+kind, r=state.edu02.reflections[key]||EDU02.freshReflection();
    return '<div class="card edu-panel"><h2>'+esc(label)+'</h2><p class="edu-preserve">'+esc(q.question)+'</p><label for="edu-ref-'+kind+'">Escreva sua resposta antes de conferir</label><textarea id="edu-ref-'+kind+'" maxlength="20000" rows="3" spellcheck="false">'+esc(r.answer)+'</textarea><button class="btn secondary" id="edu-reveal-'+kind+'" '+(r.revealed?'disabled':'')+'>Registrar resposta e conferir</button><div class="edu-feedback" id="edu-fb-'+kind+'" aria-live="polite">'+(r.revealed?'<p><b>Sua tentativa antes da resposta:</b></p><pre>'+esc(r.snapshot)+'</pre><p><b>Resposta explicada:</b> '+esc(q.answer)+'</p><p>Compare por conta própria. Isso não é uma correção automática.</p>':'')+'</div></div>';
  }
  function bindEduReflections(id) {
    ['prediction','debug','recall'].forEach(function(kind){
      var key=id+'.'+kind, box=$('edu-ref-'+kind), btn=$('edu-reveal-'+kind), fb=$('edu-fb-'+kind); if(!box||!btn||!fb)return;
      function r(){return state.edu02.reflections[key]||(state.edu02.reflections[key]=EDU02.freshReflection());}
      box.addEventListener('input',function(){r().answer=box.value;save();});
      btn.addEventListener('click',function(){var v=r();v.answer=box.value;if(!v.answer.trim()){fb.textContent='Escreva uma tentativa primeiro.';return;} if(v.revealed)return;v.snapshot=v.answer;v.revealed=true;save();btn.disabled=true;fb.innerHTML='<p><b>Sua tentativa:</b></p><pre>'+esc(v.snapshot)+'</pre><p><b>Resposta explicada:</b> '+esc(EDU02_LESSONS[id][kind].answer)+'</p><p>Compare por conta própria; não há correção automática.</p>';});
    });
  }
  function renderEduCatalog(coach) {
    var c=$('content'), html='<h1>'+(coach?'Professor de C++':'Aprender a pensar como programador')+'</h1><p>'+(coach?'Orientação estruturada, sem IA conectada: tente, receba perguntas específicas e avance uma dica por vez.':'Antes de escrever, identifique dados, regras, entradas, saídas e casos de teste. Os desafios abaixo praticam essa sequência.')+'</p><div class="card"><h2>O método</h2><ol class="steps"><li>Descreva o problema em suas palavras.</li><li>Identifique dados e estado.</li><li>Defina regras e caminhos.</li><li>Escreva pseudocódigo.</li><li>Implemente e teste.</li><li>Explique por que funciona e tente outra situação.</li></ol></div>';
    readyLessons().forEach(function(l){var e=EDU02_LESSONS[l.id];if(!e)return;html+='<div class="card"><h2>'+esc(l.id+' · '+l.titulo)+'</h2><p>'+esc(e.why)+'</p><div class="btnrow"><button class="btn secondary" data-go="licao/'+l.id+'">Revisar aula</button></div>'; e.tasks.forEach(function(t){html+='<div class="edu-listitem"><b>'+esc(t.title)+'</b><span class="muted">'+esc(EDU02.status(state.edu02.tasks[t.id]))+'</span><button class="btn secondary" data-go="pratica2/'+t.id+'">'+(coach?'Receber orientação':'Resolver desafio')+'</button></div>';});html+='</div>';});
    c.innerHTML=html;bindGo(c);window.scrollTo(0,0);
  }
  function renderEduCompetencies() {
    var c=$('content'), html='<h1>Mapa de competências</h1>'+eduDashboard()+'<p>Os resultados de execução real no auxiliar local são apresentados separadamente. Não há status “domínio comprovado”. Uma tentativa independente é uma evidência autodeclarada, não certificação. Dicas e soluções vistas ficam registradas. O histórico antigo continua disponível, mas não é convertido em evidências.</p>';
    readyLessons().forEach(function(l){var e=EDU02_LESSONS[l.id];if(!e)return;var a=e.tasks.map(function(t){return state.edu02.tasks[t.id];});var status=a.every(function(r){return r&&EDU02.independent(r);})?'Prática e transferência autodeclaradas sem ajuda registrada':a.every(function(r){return r&&r.evidence;})?'Prática e transferência com ajuda':a.some(function(r){return r&&r.evidence;})?'Prática parcial':a.some(function(r){return r&&r.attempts;})?'Em prática':isDone(l.id)?'Estudado, prática pendente':'Não estudado / sem tentativa';var next=EDU02.recommended(state.edu02,l.id);html+='<div class="card"><h3>'+esc(l.id+' · '+l.titulo)+'</h3><p><b>'+esc(status)+'</b></p><p>'+e.tasks.map(function(t){return esc(t.title+': '+EDU02.status(state.edu02.tasks[t.id])+(t.kind==='cpp'?' · '+EDU03.summary(state.edu03,t.id,state.edu02.tasks[t.id]):''));}).join('<br>')+'</p>'+ (next?'<button class="btn secondary" data-go="pratica2/'+next+'">Próxima prática recomendada</button>':'<button class="btn secondary" data-go="licao/'+l.id+'">Revisar aula</button>')+'</div>';});
    c.innerHTML=html;bindGo(c);window.scrollTo(0,0);
  }
  function renderEduTask(id,keepScroll) {
    var c=$('content'), t=Object.prototype.hasOwnProperty.call(EDU02.lookup,id)?EDU02.lookup[id]:null;
    if(!t){c.innerHTML='<h1>Desafio não encontrado</h1><button class="btn" data-go="pensar2">Voltar</button>';bindGo(c);return;}
    var r=EDU02.get(state.edu02,id), lessonId=id.split('.').slice(0,2).join('.'), e=EDU02_LESSONS[lessonId];
    var html='<p class="muted">Aula '+esc(lessonId)+' · '+(id.endsWith('.transfer')?'Transferência':'Prática principal')+'</p><h1>'+esc(t.title)+'</h1><div class="card edu-panel"><p class="edu-preserve">'+esc(t.prompt)+'</p><p><b>Critério:</b> '+(t.kind==='cpp'?'Escreva um programa C++ completo, compile no PC e teste cada caso.':t.kind==='ue'?'Implemente no projeto Unreal Engine 5, compile com UBT e teste no editor ou no executável conforme o enunciado. Registre o código, os assets e os resultados reais.':'Descreva seus passos e simule os casos; '+(t.kind==='setup'?'execute a instalação e o projeto no PC.':'não é necessário C++ nesta atividade.'))+'</p><p class="muted">'+(t.kind==='ue'?'A Unreal Engine não é executada pelo auxiliar local. No iPhone, salve seu planejamento e código; deixe a prática pendente até testar no PC.':'O auxiliar local pode compilar e testar C++ no PC. A prática manual continua disponível. Soluções alternativas são aceitas pelos testes de saída, mas você precisa conferir as regras e os requisitos.')+'</p><h3>Planeje antes de escrever</h3><p>Que dados existem? Qual é a regra? Que resultado cada entrada deve produzir? Explique suas escolhas antes de testar.</p><label for="edu-draft">'+(t.kind==='cpp'?'Seu código C++':t.kind==='ue'?'Seu código Unreal / configuração de assets / registro':'Sua resposta / registro')+'</label><textarea class="edu-editor" id="edu-draft" rows="12" maxlength="20000" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off">'+esc(r.draft)+'</textarea><p class="muted" id="edu-save" aria-live="polite">Rascunho local · tentativas registradas: '+r.attempts+'</p><div class="btnrow"><button class="btn" id="edu-submit">Registrar tentativa</button><button class="btn secondary" id="edu-copy">Copiar rascunho</button></div><p id="edu-msg" aria-live="polite"></p></div>';
    html+='<div class="card edu-panel"><h2>Professor: dicas progressivas</h2><p class="muted">Registre uma tentativa antes de pedir ajuda. A ajuda vista fica registrada mesmo após sair da tela ou recomeçar. A quinta dica revela '+(t.kind==='ue'?'um roteiro de implementação com trecho de referência.':'a solução completa.')+'</p>';
    for(var i=0;i<Math.min(r.hint,4);i++)html+='<p><b>Dica '+(i+1)+':</b> '+esc(t.hints[i])+'</p>';
    if(r.hint===5)html+='<h3>'+ (t.kind==='ue'?'Roteiro de referência':'Solução explicada') +'</h3><pre><code>'+esc(t.solution)+'</code></pre><p>'+esc(t.explanation)+'</p>';
    html+='<button class="btn secondary" id="edu-hint" '+(r.hint>=5?'disabled':'')+'>'+(r.hint===4?'Revelar solução (registra ajuda)':'Pedir dica '+(r.hint+1))+'</button><p id="edu-hint-msg" aria-live="polite"></p></div>';
    if(t.kind==='cpp')html+='<div class="card edu-panel" id="edu-lab"></div>';
    html+='<div class="card edu-panel"><h2>Casos de teste</h2><p>Compare resultados esperados e observados. '+(t.kind==='cpp'?'No Visual Studio, compile o código registrado e execute uma vez por caso. Digite a entrada quando houver; copie a saída real.':t.kind==='ue'?'Execute cada cenário na Unreal e registre o resultado real. Não use previsão como evidência.':'Registre o resultado da sua simulação ou verificação real.')+'</p>';
    t.cases.forEach(function(test,i){html+='<div class="edu-test"><h3>Caso '+(i+1)+'</h3><p><b>Entrada / situação:</b></p><pre>'+esc(test.input||'(sem entrada)')+'</pre><p><b>Esperado:</b></p><pre>'+esc(test.expected)+'</pre><label for="edu-obs-'+i+'">Resultado observado por você</label><textarea id="edu-obs-'+i+'" maxlength="20000" rows="3" '+(!r.attempts?'disabled':'')+'>'+esc(r.observed[i]||'')+'</textarea></div>';});
    html+='<label class="edu-check"><input type="checkbox" id="edu-external" '+(r.externalHelp?'checked disabled':'')+'> Usei ajuda externa (IA, outra pessoa ou solução pronta) neste desafio. O registro é permanente para não confundir ajuda com autonomia.</label>';
    html+='<label class="edu-check"><input type="checkbox" id="edu-confirm" '+(r.confirmed?'checked ':'')+(!r.attempts?'disabled':'')+'> '+(t.kind==='cpp'?'Compilei e executei o código registrado, conferi todos os resultados e os requisitos do enunciado.':t.kind==='ue'?'Executei o projeto na Unreal, conferi os casos reais e os requisitos.':'Conferi todos os passos, resultados e requisitos, sem inventar evidência.')+'</label><button class="btn" id="edu-verify">Registrar prática autodeclarada</button><p id="edu-result" aria-live="polite">'+esc(EDU02.status(r))+'</p><p class="muted">'+(t.kind==='ue'?'Este registro é autodeclarado: não compila Unreal nem avalia automaticamente o resultado observado.':'Este registro manual compara apenas a saída informada. A execução real, quando disponível, aparece no painel de laboratório separado; não certifica autoria.')+' A autonomia é autodeclarada e considera dicas e ajuda externa registrada.</p></div>';
    if(r.attempts)html+='<details class="card"><summary class="sum">Última tentativa registrada (não é avaliação automática)</summary><pre>'+esc(r.snapshot)+'</pre></details>';
    html+='<div class="btnrow"><button class="btn secondary" data-go="licao/'+lessonId+'">Voltar à aula</button><button class="btn secondary" data-go="competencias">Mapa de competências</button></div>';
    c.innerHTML=html;bindGo(c);if(!keepScroll)window.scrollTo(0,0);
    var draft=$('edu-draft'), msg=$('edu-msg');
    if(t.kind==='cpp') EDU03.task($('edu-lab'),state.edu03,t,r,save);
    draft.addEventListener('input',function(){r.draft=draft.value;save();if($('edu-lab'))$('edu-lab').querySelector('[data-lab-summary]').textContent=EDU03.summary(state.edu03,t.id,r);$('edu-save').textContent='Rascunho atualizado. Registre nova tentativa antes de testar uma versão alterada.';});
    $('edu-submit').addEventListener('click',function(){r.draft=draft.value;if(!EDU02.submit(r,t)){msg.textContent='Escreva uma tentativa primeiro.';return;}save();renderEduTask(id,true);$('edu-msg').textContent='Tentativa registrada. Agora teste ou peça uma dica.';$('edu-submit').focus();});
    $('edu-copy').addEventListener('click',async function(){try{await navigator.clipboard.writeText(draft.value);msg.textContent='Rascunho copiado.';}catch(_){draft.focus();draft.select();msg.textContent='Texto selecionado. Use Copiar no menu do dispositivo.';}});
    $('edu-hint').addEventListener('click',function(){if(!EDU02.hint(r)){$('edu-hint-msg').textContent='Registre sua tentativa atual primeiro.';return;}save();renderEduTask(id,true);$('edu-hint-msg').textContent='Ajuda registrada.';if(!$('edu-hint').disabled)$('edu-hint').focus();else{$('edu-hint-msg').tabIndex=-1;$('edu-hint-msg').focus();}});
    t.cases.forEach(function(_,i){$('edu-obs-'+i).addEventListener('input',function(){r.observed[i]=this.value;r.evidence=null;r.confirmed=false;$('edu-confirm').checked=false;$('edu-result').textContent=EDU02.status(r);save();});});
    $('edu-external').addEventListener('change',function(){if(this.checked){r.externalHelp=true;r.evidence=null;this.disabled=true;save();$('edu-result').textContent=EDU02.status(r);}});
    $('edu-confirm').addEventListener('change',function(){r.confirmed=this.checked;if(!r.confirmed)r.evidence=null;$('edu-result').textContent=EDU02.status(r);save();});
    $('edu-verify').addEventListener('click',function(){if(!EDU02.verify(r,t)){$('edu-result').textContent=r.attempts&&r.observed.every(v=>v.trim())&&!EDU02.outputsMatch(r,t)?'Uma ou mais saídas registradas diferem das esperadas. Revise, corrija e teste de novo.':'Registre o rascunho atual, preencha cada resultado observado e confirme a conferência.';return;}save();$('edu-result').textContent=EDU02.status(r)+(t.kind==='ue'?' — registro manual salvo, não verificado pela plataforma Unreal.':' — registro salvo, não verificado por compilador.');});
  }
  // ---------- Início ----------
  function init() {
    renderSidebar();
    var ham=$("hamburger"),scrim=$("scrim"),sb=$("sidebar");
    ham.addEventListener("click",function(){var open=sb.classList.toggle("open");scrim.classList.toggle("hidden",!open);syncMenu();if(open)$("menu-close").focus();});
    scrim.addEventListener("click",function(){closeMenu(true);});
    $("a11y-shortcut").addEventListener("click",function(){go("acessibilidade");});
    $("skip-content").addEventListener("click",function(e){e.preventDefault();$("content").focus();});
    document.addEventListener("keydown",function(e){if(!sb.classList.contains("open"))return;if(e.key==="Escape"){e.preventDefault();closeMenu(true);}else if(e.key==="Tab"){var items=Array.from(sb.querySelectorAll('button:not(:disabled),input:not(:disabled),a[href]')).filter(el=>el.getClientRects().length);if(!items.length)return;var first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
    window.addEventListener("resize",syncMenu);syncMenu();
    if(typeof ResizeObserver!=="undefined")new ResizeObserver(function(){document.documentElement.style.setProperty('--header-height',document.querySelector('.topbar').offsetHeight+'px');}).observe(document.querySelector('.topbar'));
    // Make horizontally scrollable code reachable by keyboard, including later-rendered exercises.
    function enhance(){ $("content").querySelectorAll('pre:not([aria-hidden]):not([tabindex])').forEach(function(el){el.tabIndex=0;el.setAttribute('role','region');el.setAttribute('aria-label','Bloco de código ou saída');}); }
    new MutationObserver(enhance).observe($("content"),{childList:true,subtree:true});
    window.addEventListener("hashchange", route);
    route(false);
    if ("serviceWorker" in navigator && location.origin !== "http://127.0.0.1:8765" && (location.protocol === "https:" || location.protocol === "http:")) {
      var register = function () { navigator.serviceWorker.register("service-worker.js").catch(function (e) { console.warn("PWA: cache offline não instalado", e); }); };
      if (document.readyState === "complete") register();
      else window.addEventListener("load", register, {once:true});
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
