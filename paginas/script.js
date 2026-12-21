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
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Em que bairro de Londres ele cresceu?", opcoes: ["Acton", "Brixton", "Camden", "Hackney"], explicacao: "Ele nasceu no oeste de Londres e cresceu em Acton, em uma família de classe trabalhadora." },
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Qual foi o primeiro longa-metragem que ele dirigiu?", opcoes: ["Momento de Afeto", "Um Pouco de Caos", "Rasputin", "Eye in the Sky"], explicacao: "Momento de Afeto (The Winter Guest), de 1997, com Emma Thompson e a mãe dela, Phyllida Law." },
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "A voz de qual outro ator, somada à dele, formaria a “voz masculina perfeita”, segundo um estudo?", opcoes: ["Jeremy Irons", "Sean Connery", "Patrick Stewart", "Anthony Hopkins"], explicacao: "Um linguista e um engenheiro de som analisaram 50 vozes e chegaram à combinação de Rickman e Jeremy Irons." },
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Qual título ele recusou em 2008, segundo seus diários?", opcoes: ["Comandante da Ordem do Império Britânico (CBE)", "Cavaleiro (Sir)", "Doutor honoris causa", "Membro da Academia Real"], explicacao: "A recusa aparece em Madly, Deeply: The Alan Rickman Diaries, publicado em 2022." },
  { tema: "Alan Rickman", personagem: "O ator", pergunta: "Com que idade ele morreu, em janeiro de 2016?", opcoes: ["69 anos", "62 anos", "74 anos", "81 anos"], explicacao: "Ele morreu em Londres, em 14 de janeiro de 2016, de câncer no pâncreas." },

  // Duro de Matar
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Em que prédio Hans Gruber faz os reféns?", opcoes: ["Nakatomi Plaza", "Empire State Building", "Chrysler Building", "Trump Tower"], explicacao: "O arranha-céu em Los Angeles onde acontecia a festa de fim de ano da empresa Nakatomi." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "O que Hans Gruber quer de verdade?", opcoes: ["Roubar títulos ao portador guardados no cofre", "Libertar presos políticos", "Sequestrar o dono da empresa", "Destruir o prédio"], explicacao: "As exigências políticas eram fachada. O alvo eram 640 milhões de dólares em títulos ao portador." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Quando dá de cara com John McClane, Hans finge ser quem?", opcoes: ["Um refém americano que fugiu", "Um policial", "Um segurança do prédio", "Um repórter"], explicacao: "Ele imita o sotaque americano e diz se chamar Bill Clay, nome que leu no painel de funcionários." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Em que noite se passa Duro de Matar?", opcoes: ["Véspera de Natal", "Réveillon", "Halloween", "Dia de Ação de Graças"], explicacao: "O assalto acontece durante a festa de Natal da empresa." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Quem interpreta John McClane, o rival de Hans?", opcoes: ["Bruce Willis", "Mel Gibson", "Harrison Ford", "Sylvester Stallone"], explicacao: "Bruce Willis, que viveria McClane em mais quatro filmes." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Duro de Matar foi o que na carreira de Rickman?", opcoes: ["Seu primeiro longa-metragem", "Seu primeiro papel de herói", "Seu último filme nos EUA", "Seu primeiro trabalho como diretor"], explicacao: "Ele tinha 41 anos e vinha do teatro. Foi a estreia dele no cinema." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "O que McClane solta para que Hans despenque do prédio?", opcoes: ["O relógio de Holly", "Uma corda", "O cinto de Hans", "Um gancho"], explicacao: "Hans se agarra ao relógio no pulso de Holly, e McClane abre o fecho." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Que mensagem McClane escreve na camiseta de um dos capangas de Hans?", opcoes: ["“Agora eu tenho uma metralhadora. Ho-ho-ho.”", "“Feliz Natal, Hans.”", "“Yippee-ki-yay.”", "“Você é o próximo.”"], explicacao: "Ele manda o corpo pelo elevador, com o recado escrito na roupa." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Karl, o capanga mais furioso de Hans, quer vingar a morte de quem?", opcoes: ["Do irmão, Tony", "Do pai", "Do melhor amigo, Theo", "Da namorada"], explicacao: "Tony é o primeiro do bando a morrer nas mãos de McClane." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "No terceiro filme da série, o vilão é Simon, irmão de Hans. Quem o interpreta?", opcoes: ["Jeremy Irons", "Gary Oldman", "Alan Rickman", "Christopher Walken"], explicacao: "Jeremy Irons vive Simon Gruber em Duro de Matar: A Vingança (1995)." },
  { tema: "Duro de Matar", personagem: "Hans Gruber", pergunta: "Em que lugar Hans Gruber ficou na lista dos maiores vilões do American Film Institute?", opcoes: ["46º", "1º", "12º", "99º"], explicacao: "Ficou em 46º lugar entre os 50 maiores vilões do cinema." },

  // Robin Hood
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Qual prêmio ele ganhou como o Xerife de Nottingham?", opcoes: ["BAFTA de melhor ator coadjuvante", "Oscar de melhor ator coadjuvante", "Globo de Ouro de melhor ator", "Emmy de melhor ator"], explicacao: "Ao receber o BAFTA, disse que o prêmio era um lembrete de que sutileza não é tudo." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Com o que o Xerife ameaça arrancar o coração de Robin Hood?", opcoes: ["Uma colher", "Uma espada", "Um garfo", "Uma flecha"], explicacao: "E explica: porque é cega, e assim dói mais." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Entre as ordens irritadas que dá, o que o Xerife manda cancelar?", opcoes: ["O Natal", "O torneio de arco e flecha", "A colheita", "A missa de domingo"], explicacao: "“E cancelem o Natal!” é uma das falas mais lembradas do filme." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Com quem o Xerife tenta se casar à força?", opcoes: ["Lady Marian", "A rainha", "A bruxa Mortianna", "A irmã de Robin"], explicacao: "Ele força Lady Marian a um casamento para ter direito ao trono." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Quem interpreta Robin Hood no filme?", opcoes: ["Kevin Costner", "Russell Crowe", "Errol Flynn", "Cary Elwes"], explicacao: "Kevin Costner, em Robin Hood: O Príncipe dos Ladrões (1991)." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Quem é a feiticeira que aconselha o Xerife?", opcoes: ["Mortianna", "Morgana", "Maléfica", "Medusa"], explicacao: "Mortianna vive escondida no castelo e guia os planos do Xerife." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Qual é o parentesco de Guy de Gisborne com o Xerife?", opcoes: ["Primo", "Irmão", "Filho", "Tio"], explicacao: "No filme, Guy de Gisborne é primo do Xerife." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Quem interpreta Azeem, o companheiro mouro de Robin?", opcoes: ["Morgan Freeman", "Denzel Washington", "Samuel L. Jackson", "Danny Glover"], explicacao: "Morgan Freeman, que acompanha Robin desde a fuga de uma prisão em Jerusalém." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Qual cantor gravou a música-tema do filme?", opcoes: ["Bryan Adams", "Phil Collins", "Elton John", "Rod Stewart"], explicacao: "“(Everything I Do) I Do It for You” foi um dos maiores sucessos de 1991." },
  { tema: "Robin Hood", personagem: "Xerife de Nottingham", pergunta: "Em que ano Robin Hood: O Príncipe dos Ladrões foi lançado?", opcoes: ["1991", "1985", "1995", "1999"], explicacao: "Três anos depois de Duro de Matar." },

  // Razão e Sensibilidade
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Por quem o Coronel Brandon é apaixonado?", opcoes: ["Marianne Dashwood", "Elinor Dashwood", "Lucy Steele", "Margaret Dashwood"], explicacao: "Marianne, vivida por Kate Winslet." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Quem é o rival de Brandon pelo amor de Marianne?", opcoes: ["John Willoughby", "Edward Ferrars", "Sr. Darcy", "Sir John Middleton"], explicacao: "O charmoso Willoughby, que acaba abandonando Marianne." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Quem dirigiu Razão e Sensibilidade (1995)?", opcoes: ["Ang Lee", "Kenneth Branagh", "Joe Wright", "James Ivory"], explicacao: "Ang Lee. O filme venceu o Urso de Ouro no Festival de Berlim." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Quem escreveu o roteiro, ganhou o Oscar por ele e ainda vive Elinor?", opcoes: ["Emma Thompson", "Kate Winslet", "Helena Bonham Carter", "Judi Dench"], explicacao: "Emma Thompson, que voltaria a contracenar com ele em Simplesmente Amor." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Qual autora escreveu o romance que inspirou o filme?", opcoes: ["Jane Austen", "Charlotte Brontë", "George Eliot", "Virginia Woolf"], explicacao: "Jane Austen publicou Razão e Sensibilidade em 1811." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Como se chama a propriedade do Coronel Brandon?", opcoes: ["Delaford", "Pemberley", "Norland", "Barton"], explicacao: "Pemberley é de Orgulho e Preconceito. Norland e Barton são as casas das Dashwood." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "O que Brandon oferece a Edward Ferrars quando ele é deserdado?", opcoes: ["Uma paróquia em Delaford", "Um emprego no exército", "Dinheiro para viajar", "A mão da irmã"], explicacao: "Com a paróquia, Edward passa a ter como se sustentar." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Brandon carrega Marianne nos braços depois que ela...", opcoes: ["Caminha sob a chuva e adoece", "Cai do cavalo", "Desmaia em um baile", "Se perde no bosque"], explicacao: "Em Cleveland, Marianne sai sozinha na tempestade. Brandon a encontra e a leva de volta, já muito doente." },
  { tema: "Razão e Sensibilidade", personagem: "Coronel Brandon", pergunta: "Quem interpreta Edward Ferrars?", opcoes: ["Hugh Grant", "Colin Firth", "Greg Wise", "Hugh Laurie"], explicacao: "Hugh Grant. Greg Wise vive Willoughby, e Hugh Laurie, o Sr. Palmer." },

  // Heróis Fora de Órbita
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Qual personagem Alexander Dane interpretava na série Galaxy Quest?", opcoes: ["Dr. Lazarus", "Comandante Taggart", "Tenente Madison", "Sargento Chen"], explicacao: "Um alienígena com uma prótese na cabeça, papel que o ator dentro do filme detesta." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Complete o bordão do Dr. Lazarus: “Pelo martelo de ___…”", opcoes: ["Grabthar", "Thor", "Warvan", "Sarris"], explicacao: "“Pelo martelo de Grabthar, pelos filhos de Warvan, você será vingado!”" },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Antes da série, de qual papel no teatro Alexander se orgulha?", opcoes: ["Ricardo III", "Hamlet", "Rei Lear", "Macbeth"], explicacao: "Ele vive repetindo que fez Ricardo III e teve cinco chamadas ao palco." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Que povo alienígena acredita que a série é real?", opcoes: ["Os thermianos", "Os klingons", "Os vulcanos", "Os wookiees"], explicacao: "Os thermianos assistiram aos episódios como se fossem documentos históricos." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Quem interpreta o comandante da nave?", opcoes: ["Tim Allen", "Bill Murray", "Steve Martin", "Robin Williams"], explicacao: "Tim Allen vive Jason Nesmith, o vaidoso Comandante Taggart." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Qual série famosa o filme satiriza?", opcoes: ["Star Trek", "Star Wars", "Doctor Who", "Battlestar Galactica"], explicacao: "Os atores, a nave e as convenções de fãs fazem paródia carinhosa de Star Trek." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Para quem Alexander finalmente diz o bordão com sinceridade?", opcoes: ["Quellek, um thermiano que o admira", "O vilão Sarris", "Gwen DeMarco", "Um fã na convenção"], explicacao: "Ao ver o jovem Quellek morrer, ele diz as palavras de verdade pela primeira vez." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Quem interpreta Gwen DeMarco, a Tenente Madison?", opcoes: ["Sigourney Weaver", "Jamie Lee Curtis", "Geena Davis", "Michelle Pfeiffer"], explicacao: "Sigourney Weaver, que brinca com sua própria fama na ficção científica." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Quem vive Guy, o figurante que tem medo de morrer por ser um “tripulante sem nome”?", opcoes: ["Sam Rockwell", "Tony Shalhoub", "Justin Long", "Daryl Mitchell"], explicacao: "Sam Rockwell. Tony Shalhoub e Daryl Mitchell fazem outros membros da tripulação, e Justin Long é um dos fãs." },
  { tema: "Heróis Fora de Órbita", personagem: "Alexander Dane", pergunta: "Em que ano Heróis Fora de Órbita foi lançado?", opcoes: ["1999", "1993", "2003", "1987"], explicacao: "No fim de 1999, nos Estados Unidos." },

  // Harry Potter
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Qual matéria Snape ensina nos primeiros filmes?", opcoes: ["Poções", "Transfiguração", "Herbologia", "Feitiços"], explicacao: "Só em O Enigma do Príncipe ele assume Defesa Contra as Artes das Trevas." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "A quem Snape se refere quando responde “Sempre” a Dumbledore?", opcoes: ["Lily Potter", "Hermione Granger", "Narcisa Malfoy", "Minerva McGonagall"], explicacao: "É a confissão do amor que ele guardou por Lily a vida toda." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Qual é a forma do Patrono de Snape?", opcoes: ["Uma corça", "Uma fênix", "Uma serpente", "Um lobo"], explicacao: "A mesma forma do Patrono de Lily." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Qual apelido Snape usava quando era aluno?", opcoes: ["Príncipe Mestiço", "Rabicho", "Almofadinhas", "Pontas"], explicacao: "Ele anotava seu livro de Poções como “Príncipe Mestiço”. Os outros três apelidos eram dos Marotos." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "O que Snape entrega a Harry antes de morrer?", opcoes: ["Lágrimas com suas memórias", "A Varinha das Varinhas", "A Capa da Invisibilidade", "Seu livro de Poções"], explicacao: "Pela Penseira, Harry descobre toda a verdade sobre ele." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Em quantos filmes da saga Rickman viveu Snape?", opcoes: ["Oito", "Seis", "Sete", "Cinco"], explicacao: "Em todos os oito, de 2001 a 2011." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Ao substituir Lupin, em O Prisioneiro de Azkaban, Snape manda a turma abrir o livro em qual página?", opcoes: ["394", "293", "934", "143"], explicacao: "“Turn to page 394”: a aula é sobre lobisomens, uma indireta para Lupin." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "De qual casa de Hogwarts Snape é o diretor?", opcoes: ["Sonserina", "Grifinória", "Corvinal", "Lufa-Lufa"], explicacao: "Ele foi aluno da Sonserina e depois chefe da casa." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Quem Snape mata na Torre de Astronomia?", opcoes: ["Dumbledore", "Sirius Black", "Olho-Tonto Moody", "Lupin"], explicacao: "Era um plano combinado com o próprio Dumbledore." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Que cargo Snape ocupa em As Relíquias da Morte?", opcoes: ["Diretor de Hogwarts", "Ministro da Magia", "Professor de Herbologia", "Guarda de Azkaban"], explicacao: "Ele assume a direção da escola depois da morte de Dumbledore." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "Quem ataca Snape, a mando de Voldemort?", opcoes: ["A cobra Nagini", "Bellatrix Lestrange", "Lúcio Malfoy", "Rabicho"], explicacao: "Voldemort acredita que assim vai dominar a Varinha das Varinhas." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "O que Snape diz a Harry em seus últimos momentos, no filme?", opcoes: ["“Você tem os olhos da sua mãe.”", "“Sempre.”", "“Dez pontos a menos para a Grifinória.”", "“Fuja, Potter.”"], explicacao: "Ele morre olhando para os olhos de Harry, que são iguais aos de Lily." },
  { tema: "Harry Potter", personagem: "Severo Snape", pergunta: "O que J.K. Rowling contou só a Rickman, anos antes do fim dos livros?", opcoes: ["Um segredo do passado de Snape", "O final de Harry", "O nome do sétimo livro", "Quem seria o próximo diretor"], explicacao: "Ela revelou a ele o amor de Snape por Lily, para guiar a interpretação." },

  // Sweeney Todd
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Quem dirigiu Sweeney Todd (2007)?", opcoes: ["Tim Burton", "Rob Marshall", "Baz Luhrmann", "Tom Hooper"], explicacao: "Tim Burton, em parceria mais uma vez com Johnny Depp." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Quem vive Sweeney Todd, o barbeiro que quer se vingar de Turpin?", opcoes: ["Johnny Depp", "Hugh Jackman", "Gerard Butler", "Ewan McGregor"], explicacao: "Johnny Depp foi indicado ao Oscar pelo papel." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Com quem o Juiz Turpin pretende se casar?", opcoes: ["Johanna, sua protegida", "Mrs. Lovett, a dona da loja de tortas", "A filha do bedel", "Uma condessa francesa"], explicacao: "Johanna é a filha de Sweeney, criada por Turpin depois que ele mandou o barbeiro para o exílio." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Qual é o nome do bedel, braço direito de Turpin?", opcoes: ["Bamford", "Pirelli", "Toby", "Anthony"], explicacao: "O bedel Bamford é vivido por Timothy Spall, o Rabicho de Harry Potter." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Quem compôs o musical que deu origem ao filme?", opcoes: ["Stephen Sondheim", "Andrew Lloyd Webber", "Leonard Bernstein", "Cole Porter"], explicacao: "O musical de Sondheim estreou na Broadway em 1979." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Qual é o nome verdadeiro de Sweeney Todd?", opcoes: ["Benjamin Barker", "Anthony Hope", "Adolfo Pirelli", "Tobias Ragg"], explicacao: "Turpin o condenou injustamente para ficar com sua esposa, Lucy." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Qual canção Turpin e Sweeney cantam juntos na barbearia?", opcoes: ["“Pretty Women”", "“Johanna”", "“Epiphany”", "“A Little Priest”"], explicacao: "Um dueto sobre mulheres bonitas, cantado enquanto Sweeney prepara a navalha." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Quem interpreta Mrs. Lovett, a dona da loja de tortas?", opcoes: ["Helena Bonham Carter", "Emma Thompson", "Meryl Streep", "Kate Winslet"], explicacao: "Helena Bonham Carter, a Bellatrix de Harry Potter." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Quem interpreta o barbeiro rival Adolfo Pirelli?", opcoes: ["Sacha Baron Cohen", "Johnny Depp", "Jamie Campbell Bower", "Timothy Spall"], explicacao: "Sacha Baron Cohen, em um duelo de barbearia com Sweeney." },
  { tema: "Sweeney Todd", personagem: "Juiz Turpin", pergunta: "Como termina o Juiz Turpin?", opcoes: ["Morto por Sweeney na cadeira de barbeiro", "Preso pela polícia", "Fugindo para a França", "Perdoado por Johanna"], explicacao: "A vingança que move o filme inteiro se cumpre na cadeira de barbeiro." },

  // Outros papéis
  { tema: "Outros papéis", personagem: "Harry, em Simplesmente Amor", pergunta: "Karen encontra um colar no casaco do marido. Que presente ela ganha no Natal?", opcoes: ["Um CD de Joni Mitchell", "O colar", "Um livro de poemas", "Um perfume"], explicacao: "O colar era para Mia, a secretária. A cena de Emma Thompson ao som de Joni Mitchell é inesquecível." },
  { tema: "Outros papéis", personagem: "O Guia do Mochileiro das Galáxias", pergunta: "A qual personagem Rickman empresta a voz em O Guia do Mochileiro das Galáxias (2005)?", opcoes: ["Marvin, o robô deprimido", "Deep Thought, o supercomputador", "Zaphod Beeblebrox", "O narrador do Guia"], explicacao: "A voz melancólica dele foi feita sob medida para o androide paranoico." },
  { tema: "Outros papéis", personagem: "Alice no País das Maravilhas", pergunta: "Em Alice no País das Maravilhas (2010), de quem é a voz de Rickman?", opcoes: ["Absolem, a lagarta azul", "O Gato de Cheshire", "O Coelho Branco", "O Chapeleiro Maluco"], explicacao: "Ele voltou ao papel em Alice Através do Espelho, lançado após sua morte." },
  { tema: "Outros papéis", personagem: "Dogma", pergunta: "Em Dogma (1999), Rickman interpreta qual ser celestial?", opcoes: ["Metatron, a voz de Deus", "Loki, o anjo da morte", "Bartleby, um anjo caído", "Rufus, o 13º apóstolo"], explicacao: "Metatron é o anjo que fala em nome de Deus. Os outros três são personagens de Matt Damon, Ben Affleck e Chris Rock." },
  { tema: "Outros papéis", personagem: "Um Pouco de Caos", pergunta: "Em Um Pouco de Caos (2014), que ele também dirigiu, Rickman vive qual rei?", opcoes: ["Luís XIV", "Henrique VIII", "Jorge III", "Luís XVI"], explicacao: "O Rei Sol, ao lado de Kate Winslet como uma paisagista dos jardins de Versalhes." },
  { tema: "Outros papéis", personagem: "Simplesmente Amor", pergunta: "Quem dirigiu Simplesmente Amor (2003)?", opcoes: ["Richard Curtis", "Mike Newell", "Sharon Maguire", "Roger Michell"], explicacao: "Richard Curtis, roteirista de Quatro Casamentos e um Funeral e Um Lugar Chamado Notting Hill." },
  { tema: "Outros papéis", personagem: "Truly, Madly, Deeply", pergunta: "Em Truly, Madly, Deeply (1990), Jamie volta como fantasma para a mulher que ama. Que instrumento ele toca?", opcoes: ["Violoncelo", "Piano", "Violino", "Saxofone"], explicacao: "Ele e Juliet Stevenson tocam juntos em uma das cenas mais lembradas do filme." },
  { tema: "Outros papéis", personagem: "Michael Collins", pergunta: "Em Michael Collins (1996), Rickman vive qual líder irlandês?", opcoes: ["Éamon de Valera", "Michael Collins", "Charles Parnell", "James Connolly"], explicacao: "Michael Collins é Liam Neeson. Rickman faz o político rival Éamon de Valera." },
  { tema: "Outros papéis", personagem: "O Mordomo da Casa Branca", pergunta: "Em O Mordomo da Casa Branca (2013), qual presidente americano ele interpreta?", opcoes: ["Ronald Reagan", "Richard Nixon", "John F. Kennedy", "Jimmy Carter"], explicacao: "Jane Fonda faz Nancy Reagan." },
  { tema: "Outros papéis", personagem: "Perfume", pergunta: "Em Perfume: A História de um Assassino (2006), o personagem dele tenta proteger quem?", opcoes: ["A filha, Laura", "A esposa", "O rei da França", "O próprio Grenouille"], explicacao: "Ele é Antoine Richis, que foge com a filha para tentar salvá-la de Grenouille." },
  { tema: "Outros papéis", personagem: "Eye in the Sky", pergunta: "Em Eye in the Sky (2015), seu último filme em cena, ele vive...", opcoes: ["Um general britânico", "Um piloto de drone", "Um primeiro-ministro", "Um terrorista"], explicacao: "O Tenente-General Frank Benson, ao lado de Helen Mirren." },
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
