/* ================= TEMA CLARO / ESCURO ================= */
const raiz = document.documentElement;
const botaoTema = document.getElementById("tema-botao");

function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  botaoTema.setAttribute("aria-label", tema === "escuro" ? "Ativar modo claro" : "Ativar modo escuro");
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
  hamburguer.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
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
// A primeira opção de cada pergunta é a certa; a ordem é embaralhada na tela.
const PERGUNTAS = [
  // Alan Rickman
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Em que ano Alan Rickman nasceu?", opcoes: ["1946", "1940", "1952", "1958"], explicacao: "Ele nasceu em 21 de fevereiro de 1946, no oeste de Londres." },
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Antes de ser ator, qual era a profissão dele?", opcoes: ["Designer gráfico", "Professor de música", "Jornalista", "Arquiteto"], explicacao: "Ele abriu com amigos o estúdio de design Graphiti e só entrou na escola de teatro aos 26 anos." },
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Em que escola de teatro ele estudou?", opcoes: ["RADA", "Juilliard", "LAMDA", "Actors Studio"], explicacao: "Estudou na Royal Academy of Dramatic Art, em Londres, da qual depois foi vice-presidente." },
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Quem foi sua companheira por mais de 50 anos?", opcoes: ["Rima Horton", "Emma Thompson", "Lindsay Duncan", "Helen Mirren"], explicacao: "Eles se conheceram em 1965 e se casaram em uma cerimônia discreta em Nova York, em 2012." },
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Qual peça o levou à Broadway e lhe deu a primeira indicação ao Tony?", opcoes: ["As Ligações Perigosas", "Hamlet", "Vidas Privadas", "Seminar"], explicacao: "Como o Visconde de Valmont, na montagem da Royal Shakespeare Company que chegou à Broadway em 1987." },
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Por qual papel na TV ele ganhou o Emmy e o Globo de Ouro?", opcoes: ["Rasputin", "O rei Luís XIV", "Marco Antônio", "Coronel Brandon"], explicacao: "Pelo telefilme Rasputin (1996), da HBO." },

  // Duro de Matar
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Em que prédio Hans Gruber faz os reféns?", opcoes: ["Nakatomi Plaza", "Empire State Building", "Chrysler Building", "Trump Tower"], explicacao: "O arranha-céu em Los Angeles onde acontecia a festa de fim de ano da empresa Nakatomi." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "O que Hans Gruber quer de verdade?", opcoes: ["Roubar títulos ao portador guardados no cofre", "Libertar presos políticos", "Sequestrar o dono da empresa", "Destruir o prédio"], explicacao: "As exigências políticas eram fachada. O alvo eram 640 milhões de dólares em títulos ao portador." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Quando dá de cara com John McClane, Hans finge ser quem?", opcoes: ["Um refém americano que fugiu", "Um policial", "Um segurança do prédio", "Um repórter"], explicacao: "Ele imita o sotaque americano e diz se chamar Bill Clay, nome que leu no painel de funcionários." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Em que noite se passa Duro de Matar?", opcoes: ["Véspera de Natal", "Réveillon", "Halloween", "Dia de Ação de Graças"], explicacao: "O assalto acontece durante a festa de Natal da empresa." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Quem interpreta John McClane, o rival de Hans?", opcoes: ["Bruce Willis", "Mel Gibson", "Harrison Ford", "Sylvester Stallone"], explicacao: "Bruce Willis, que viveria McClane em mais quatro filmes." },

  // Robin Hood
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Qual prêmio ele ganhou como o Xerife de Nottingham?", opcoes: ["BAFTA de melhor ator coadjuvante", "Oscar de melhor ator coadjuvante", "Globo de Ouro de melhor ator", "Emmy de melhor ator"], explicacao: "Ao receber o BAFTA, disse que o prêmio era um lembrete de que sutileza não é tudo." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Com o que o Xerife ameaça arrancar o coração de Robin Hood?", opcoes: ["Uma colher", "Uma espada", "Um garfo", "Uma flecha"], explicacao: "E explica: porque é cega, e assim dói mais." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Entre as ordens irritadas que dá, o que o Xerife manda cancelar?", opcoes: ["O Natal", "O torneio de arco e flecha", "A colheita", "A missa de domingo"], explicacao: "“E cancelem o Natal!” é uma das falas mais lembradas do filme." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Com quem o Xerife tenta se casar à força?", opcoes: ["Lady Marian", "A rainha", "A bruxa Mortianna", "A irmã de Robin"], explicacao: "Ele força Lady Marian a um casamento para ter direito ao trono." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Quem interpreta Robin Hood no filme?", opcoes: ["Kevin Costner", "Russell Crowe", "Errol Flynn", "Cary Elwes"], explicacao: "Kevin Costner, em Robin Hood: O Príncipe dos Ladrões (1991)." },

  // Razão e Sensibilidade
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Por quem o Coronel Brandon é apaixonado?", opcoes: ["Marianne Dashwood", "Elinor Dashwood", "Lucy Steele", "Margaret Dashwood"], explicacao: "Marianne, vivida por Kate Winslet." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Quem é o rival de Brandon pelo amor de Marianne?", opcoes: ["John Willoughby", "Edward Ferrars", "Sr. Darcy", "Sir John Middleton"], explicacao: "O charmoso Willoughby, que acaba abandonando Marianne." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Quem dirigiu Razão e Sensibilidade (1995)?", opcoes: ["Ang Lee", "Kenneth Branagh", "Joe Wright", "James Ivory"], explicacao: "Ang Lee. O filme venceu o Urso de Ouro no Festival de Berlim." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Quem escreveu o roteiro, ganhou o Oscar por ele e ainda vive Elinor?", opcoes: ["Emma Thompson", "Kate Winslet", "Helena Bonham Carter", "Judi Dench"], explicacao: "Emma Thompson, que voltaria a contracenar com ele em Simplesmente Amor." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Qual autora escreveu o romance que inspirou o filme?", opcoes: ["Jane Austen", "Charlotte Brontë", "George Eliot", "Virginia Woolf"], explicacao: "Jane Austen publicou Razão e Sensibilidade em 1811." },

  // Heróis Fora de Órbita
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Qual personagem Alexander Dane interpretava na série Galaxy Quest?", opcoes: ["Dr. Lazarus", "Comandante Taggart", "Tenente Madison", "Sargento Chen"], explicacao: "Um alienígena com uma prótese na cabeça, papel que o ator dentro do filme detesta." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Complete o bordão do Dr. Lazarus: “Pelo martelo de ___…”", opcoes: ["Grabthar", "Thor", "Warvan", "Sarris"], explicacao: "“Pelo martelo de Grabthar, pelos filhos de Warvan, você será vingado!”" },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Antes da série, de qual papel no teatro Alexander se orgulha?", opcoes: ["Ricardo III", "Hamlet", "Rei Lear", "Macbeth"], explicacao: "Ele vive repetindo que fez Ricardo III e teve cinco chamadas ao palco." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Que povo alienígena acredita que a série é real?", opcoes: ["Os thermianos", "Os klingons", "Os vulcanos", "Os wookiees"], explicacao: "Os thermianos assistiram aos episódios como se fossem documentos históricos." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Quem interpreta o comandante da nave?", opcoes: ["Tim Allen", "Bill Murray", "Steve Martin", "Robin Williams"], explicacao: "Tim Allen vive Jason Nesmith, o vaidoso Comandante Taggart." },

  // Harry Potter
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Qual matéria Snape ensina nos primeiros filmes?", opcoes: ["Poções", "Transfiguração", "Herbologia", "Feitiços"], explicacao: "Só em O Enigma do Príncipe ele assume Defesa Contra as Artes das Trevas." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "A quem Snape se refere quando responde “Sempre” a Dumbledore?", opcoes: ["Lily Potter", "Hermione Granger", "Narcisa Malfoy", "Minerva McGonagall"], explicacao: "É a confissão do amor que ele guardou por Lily a vida toda." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Qual é a forma do Patrono de Snape?", opcoes: ["Uma corça", "Uma fênix", "Uma serpente", "Um lobo"], explicacao: "A mesma forma do Patrono de Lily." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Qual apelido Snape usava quando era aluno?", opcoes: ["Príncipe Mestiço", "Rabicho", "Almofadinhas", "Pontas"], explicacao: "Ele anotava seu livro de Poções como “Príncipe Mestiço”. Os outros três apelidos eram dos Marotos." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "O que Snape entrega a Harry antes de morrer?", opcoes: ["Lágrimas com suas memórias", "A Varinha das Varinhas", "A Capa da Invisibilidade", "Seu livro de Poções"], explicacao: "Pela Penseira, Harry descobre toda a verdade sobre ele." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Em quantos filmes da saga Rickman viveu Snape?", opcoes: ["Oito", "Seis", "Sete", "Cinco"], explicacao: "Em todos os oito, de 2001 a 2011." },

  // Sweeney Todd
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Quem dirigiu Sweeney Todd (2007)?", opcoes: ["Tim Burton", "Rob Marshall", "Baz Luhrmann", "Tom Hooper"], explicacao: "Tim Burton, em parceria mais uma vez com Johnny Depp." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Quem vive Sweeney Todd, o barbeiro que quer se vingar de Turpin?", opcoes: ["Johnny Depp", "Hugh Jackman", "Gerard Butler", "Ewan McGregor"], explicacao: "Johnny Depp foi indicado ao Oscar pelo papel." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Com quem o Juiz Turpin pretende se casar?", opcoes: ["Johanna, sua protegida", "Mrs. Lovett, a dona da loja de tortas", "A filha do bedel", "Uma condessa francesa"], explicacao: "Johanna é a filha de Sweeney, criada por Turpin depois que ele mandou o barbeiro para o exílio." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Qual é o nome do bedel, braço direito de Turpin?", opcoes: ["Bamford", "Pirelli", "Toby", "Anthony"], explicacao: "O bedel Bamford é vivido por Timothy Spall, o Rabicho de Harry Potter." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Quem compôs o musical que deu origem ao filme?", opcoes: ["Stephen Sondheim", "Andrew Lloyd Webber", "Leonard Bernstein", "Cole Porter"], explicacao: "O musical de Sondheim estreou na Broadway em 1979." },

  // Outros papéis
  { tema: "Outros papéis", personagem: "Harry, em Simplesmente Amor", pergunta: "Karen encontra um colar no casaco do marido. Que presente ela ganha no Natal?", opcoes: ["Um CD de Joni Mitchell", "O colar", "Um livro de poemas", "Um perfume"], explicacao: "O colar era para Mia, a secretária. A cena de Emma Thompson ao som de Joni Mitchell é inesquecível." },
  { tema: "Outros papéis", personagem: "O Guia do Mochileiro das Galáxias", pergunta: "A qual personagem Rickman empresta a voz em O Guia do Mochileiro das Galáxias (2005)?", opcoes: ["Marvin, o robô deprimido", "Deep Thought, o supercomputador", "Zaphod Beeblebrox", "O narrador do Guia"], explicacao: "A voz melancólica dele foi feita sob medida para o androide paranoico." },
  { tema: "Outros papéis", personagem: "Alice no País das Maravilhas", pergunta: "Em Alice no País das Maravilhas (2010), de quem é a voz de Rickman?", opcoes: ["Absolem, a lagarta azul", "O Gato de Cheshire", "O Coelho Branco", "O Chapeleiro Maluco"], explicacao: "Ele voltou ao papel em Alice Através do Espelho, lançado após sua morte." },
  { tema: "Outros papéis", personagem: "Dogma", pergunta: "Em Dogma (1999), Rickman interpreta qual ser celestial?", opcoes: ["Metatron, a voz de Deus", "Loki, o anjo da morte", "Bartleby, um anjo caído", "Rufus, o 13º apóstolo"], explicacao: "Metatron é o anjo que fala em nome de Deus. Os outros três são personagens de Matt Damon, Ben Affleck e Chris Rock." },
  { tema: "Outros papéis", personagem: "Um Pouco de Caos", pergunta: "Em Um Pouco de Caos (2014), que ele também dirigiu, Rickman vive qual rei?", opcoes: ["Luís XIV", "Henrique VIII", "Jorge III", "Luís XVI"], explicacao: "O Rei Sol, ao lado de Kate Winslet como uma paisagista dos jardins de Versalhes." },
];

const quiz = document.getElementById("quiz");

if (quiz) {
  const filtros = document.getElementById("quiz-filtros");
  const TODOS = "Todos";
  const TAMANHO_TODOS = 10;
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
    topo.append(criar("span", "", `Pergunta ${indice + 1} de ${rodada.length}`), criar("span", "", `${acertos} ${acertos === 1 ? "acerto" : "acertos"}`));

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
        criar("strong", acertou ? "acertou" : "errou", acertou ? "Certo! " : `Não foi dessa vez. A resposta é: ${atual.certa}. `),
        document.createTextNode(atual.explicacao)
      );

      const ultima = indice === rodada.length - 1;
      const proxima = criar("button", "botao", ultima ? "Ver resultado" : "Próxima pergunta");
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
    let mensagem;
    if (taxa === 1) mensagem = "Always. Você sabe tudo sobre ele.";
    else if (taxa >= 0.7) mensagem = "Pelo martelo de Grabthar, que conhecimento!";
    else if (taxa >= 0.4) mensagem = "Nada mal. Vale rever alguns filmes.";
    else mensagem = "Até o Snape daria uma segunda chance. Tente de novo.";

    const resultado = criar("div", "quiz-resultado");
    const titulo = criar("h2", "", `${acertos} de ${total}`);
    titulo.tabIndex = -1;
    resultado.append(titulo, criar("p", "", mensagem));

    const rodape = criar("div", "quiz-rodape");
    const denovo = criar("button", "botao", "Jogar de novo");
    denovo.type = "button";
    denovo.addEventListener("click", () => iniciar(temaAtual));
    rodape.append(denovo);

    if (temaAtual !== TODOS) {
      const todos = criar("button", "botao botao-secundario", "Jogar com todos os filmes");
      todos.type = "button";
      todos.addEventListener("click", () => iniciar(TODOS));
      rodape.append(todos);
    }

    quiz.replaceChildren(resultado, rodape);
    titulo.focus();
  }

  iniciar(TODOS);
}
