/* ================= TEXTOS DA INTERFACE ================= */
const TEXTOS = {
  pt: {
    temaEscuro: "Ativar modo escuro",
    temaClaro: "Ativar modo claro",
    abrirMenu: "Abrir menu",
    fecharMenu: "Fechar menu",
    todos: "Todos",
    pergunta: (i, n) => `Pergunta ${i} de ${n}`,
    acertos: (n) => `${n} ${n === 1 ? "acerto" : "acertos"}`,
    certo: "Certo! ",
    errado: (resposta) => `Não foi dessa vez. A resposta é: ${resposta}. `,
    proxima: "Próxima pergunta",
    verResultado: "Ver resultado",
    jogarDeNovo: "Jogar de novo",
    jogarTodos: "Jogar com todos os filmes",
    placar: (a, n) => `${a} de ${n}`,
    mensagens: ["Always. Você sabe tudo sobre ele.", "Pelo martelo de Grabthar, que conhecimento!", "Nada mal. Vale rever alguns filmes.", "Até o Snape daria uma segunda chance. Tente de novo."],
  },
  en: {
    temaEscuro: "Switch to dark mode",
    temaClaro: "Switch to light mode",
    abrirMenu: "Open menu",
    fecharMenu: "Close menu",
    todos: "All",
    pergunta: (i, n) => `Question ${i} of ${n}`,
    acertos: (n) => `${n} correct`,
    certo: "Correct! ",
    errado: (resposta) => `Not this time. The answer is: ${resposta}. `,
    proxima: "Next question",
    verResultado: "See result",
    jogarDeNovo: "Play again",
    jogarTodos: "Play with all films",
    placar: (a, n) => `${a} of ${n}`,
    mensagens: ["Always. You know everything about him.", "By Grabthar's hammer, what knowledge!", "Not bad. A few films are worth rewatching.", "Even Snape would give you a second chance. Try again."],
  },
  de: {
    temaEscuro: "Dunklen Modus aktivieren",
    temaClaro: "Hellen Modus aktivieren",
    abrirMenu: "Menü öffnen",
    fecharMenu: "Menü schließen",
    todos: "Alle",
    pergunta: (i, n) => `Frage ${i} von ${n}`,
    acertos: (n) => `${n} richtig`,
    certo: "Richtig! ",
    errado: (resposta) => `Diesmal nicht. Die Antwort lautet: ${resposta}. `,
    proxima: "Nächste Frage",
    verResultado: "Ergebnis ansehen",
    jogarDeNovo: "Nochmal spielen",
    jogarTodos: "Mit allen Filmen spielen",
    placar: (a, n) => `${a} von ${n}`,
    mensagens: ["Always. Du weißt alles über ihn.", "Bei Grabthars Hammer, was für ein Wissen!", "Nicht schlecht. Ein paar Filme lohnen sich noch einmal.", "Selbst Snape würde dir eine zweite Chance geben. Versuch es nochmal."],
  },
};

const raiz = document.documentElement;
const T = TEXTOS[raiz.lang.slice(0, 2)] || TEXTOS.pt;

/* ================= TEMA CLARO / ESCURO ================= */
const botaoTema = document.getElementById("tema-botao");

function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  botaoTema.setAttribute("aria-label", tema === "escuro" ? T.temaClaro : T.temaEscuro);
}

aplicarTema(raiz.dataset.tema === "escuro" ? "escuro" : "claro");

botaoTema.addEventListener("click", () => {
  const novo = raiz.dataset.tema === "escuro" ? "claro" : "escuro";
  aplicarTema(novo);
  try {
    localStorage.setItem("tema", novo);
  } catch {
    // Sem armazenamento, o tema vale só até fechar a página
  }
});

/* ================= MENU ================= */
const hamburguer = document.getElementById("hamburguer");
const nav = document.getElementById("nav");

function alternarMenu(aberto) {
  hamburguer.classList.toggle("ativo", aberto);
  nav.classList.toggle("ativo", aberto);
  hamburguer.setAttribute("aria-expanded", String(aberto));
  hamburguer.setAttribute("aria-label", aberto ? T.fecharMenu : T.abrirMenu);
}

hamburguer.addEventListener("click", () => alternarMenu(!nav.classList.contains("ativo")));

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => alternarMenu(false)));

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && nav.classList.contains("ativo")) {
    alternarMenu(false);
    hamburguer.focus();
  }
});

document.addEventListener("click", (evento) => {
  if (nav.classList.contains("ativo") && !document.getElementById("menu").contains(evento.target)) {
    alternarMenu(false);
  }
});

/* ================= QUIZ ================= */
// As perguntas ficam em quiz/pt.js, quiz/en.js e quiz/de.js, carregados só na página do quiz.
// Em cada pergunta, a primeira opção é a certa; a ordem é embaralhada na tela.
const quiz = document.getElementById("quiz");

if (quiz && typeof PERGUNTAS !== "undefined") {
  const filtros = document.getElementById("quiz-filtros");
  const TODOS = T.todos;
  const TAMANHO_TODOS = 15;
  const temas = [TODOS, ...new Set(PERGUNTAS.map((p) => p.tema))];

  let temaAtual = TODOS;
  let rodada = [];
  let indice = 0;
  let acertos = 0;

  const embaralhar = (lista) => {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  };

  const criar = (tag, classe, texto) => {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  };

  const botoesFiltro = temas.map((tema) => {
    const botao = criar("button", "filtro", tema);
    botao.type = "button";
    botao.addEventListener("click", () => iniciar(tema));
    filtros.append(botao);
    return botao;
  });

  function iniciar(tema) {
    temaAtual = tema;
    botoesFiltro.forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === tema)));
    const escolhidas = tema === TODOS ? embaralhar(PERGUNTAS).slice(0, TAMANHO_TODOS) : embaralhar(PERGUNTAS.filter((p) => p.tema === tema));
    rodada = escolhidas.map((p) => ({ ...p, certa: p.opcoes[0], opcoes: embaralhar(p.opcoes) }));
    indice = 0;
    acertos = 0;
    mostrarPergunta();
  }

  function mostrarPergunta() {
    const atual = rodada[indice];

    const topo = criar("div", "quiz-topo");
    topo.append(criar("span", "", T.pergunta(indice + 1, rodada.length)), criar("span", "", T.acertos(acertos)));

    const barra = criar("div", "quiz-barra");
    const preenchimento = criar("span");
    preenchimento.style.width = `${(indice / rodada.length) * 100}%`;
    barra.append(preenchimento);

    const titulo = criar("h2", "quiz-pergunta", atual.pergunta);
    titulo.tabIndex = -1;

    const feedback = criar("p", "quiz-feedback");
    feedback.setAttribute("role", "status");

    const rodape = criar("div", "quiz-rodape");

    const lista = criar("ul", "quiz-opcoes");
    const botoes = atual.opcoes.map((opcao) => {
      const item = criar("li");
      const botao = criar("button", "opcao", opcao);
      botao.type = "button";
      botao.addEventListener("click", () => responder(opcao));
      item.append(botao);
      lista.append(item);
      return botao;
    });

    function responder(escolha) {
      const acertou = escolha === atual.certa;
      if (acertou) acertos++;

      botoes.forEach((botao) => {
        botao.disabled = true;
        if (botao.textContent === atual.certa) botao.classList.add("certa");
        else if (botao.textContent === escolha) botao.classList.add("errada");
        else botao.classList.add("apagada");
      });

      feedback.replaceChildren(
        criar("strong", acertou ? "acertou" : "errou", acertou ? T.certo : T.errado(atual.certa)),
        document.createTextNode(atual.explicacao)
      );

      const ultima = indice === rodada.length - 1;
      const proxima = criar("button", "botao", ultima ? T.verResultado : T.proxima);
      proxima.type = "button";
      proxima.addEventListener("click", () => {
        indice++;
        if (ultima) mostrarResultado();
        else mostrarPergunta();
      });
      rodape.append(proxima);
      proxima.focus();
    }

    quiz.replaceChildren(topo, barra, criar("p", "quiz-personagem", `${atual.tema} · ${atual.personagem}`), titulo, lista, feedback, rodape);
    if (indice > 0) titulo.focus();
  }

  function mostrarResultado() {
    const total = rodada.length;
    const taxa = acertos / total;
    const [perfeito, otimo, bom, fraco] = T.mensagens;
    const mensagem = taxa === 1 ? perfeito : taxa >= 0.7 ? otimo : taxa >= 0.4 ? bom : fraco;

    const resultado = criar("div", "quiz-resultado");
    const titulo = criar("h2", "", T.placar(acertos, total));
    titulo.tabIndex = -1;
    resultado.append(titulo, criar("p", "", mensagem));

    const rodape = criar("div", "quiz-rodape");
    const denovo = criar("button", "botao", T.jogarDeNovo);
    denovo.type = "button";
    denovo.addEventListener("click", () => iniciar(temaAtual));
    rodape.append(denovo);

    if (temaAtual !== TODOS) {
      const todos = criar("button", "botao botao-secundario", T.jogarTodos);
      todos.type = "button";
      todos.addEventListener("click", () => iniciar(TODOS));
      rodape.append(todos);
    }

    quiz.replaceChildren(resultado, rodape);
    titulo.focus();
  }

  iniciar(TODOS);
}
