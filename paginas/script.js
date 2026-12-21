/* ================= MENU ================= */
const menu = document.getElementById("menu");
const hamburguer = document.getElementById("hamburguer");
const nav = document.getElementById("nav");
const linksMenu = document.querySelectorAll(".nav a");

// Só a página inicial tem o menu transparente no topo
if (document.querySelector(".hero")) {
  const atualizarMenu = () => menu.classList.toggle("fixo", window.scrollY > 80);
  window.addEventListener("scroll", atualizarMenu, { passive: true });
  atualizarMenu();
}

function alternarMenu(aberto) {
  hamburguer.classList.toggle("ativo", aberto);
  nav.classList.toggle("ativo", aberto);
  hamburguer.setAttribute("aria-expanded", String(aberto));
  hamburguer.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
}

hamburguer.addEventListener("click", () => {
  alternarMenu(!nav.classList.contains("ativo"));
});

linksMenu.forEach((link) => {
  link.addEventListener("click", () => alternarMenu(false));
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && nav.classList.contains("ativo")) {
    alternarMenu(false);
    hamburguer.focus();
  }
});

/* ================= MURAL (COMUNIDADE) ================= */
const formMural = document.getElementById("mural-form");

if (formMural) {
  const CHAVE = "rickman-mural";
  const lista = document.getElementById("mural-lista");
  const status = document.getElementById("mural-status");
  const campoNome = document.getElementById("mural-nome");
  const campoPapel = document.getElementById("mural-papel");
  const campoTexto = document.getElementById("mural-texto");

  const ler = () => {
    try {
      const salvas = JSON.parse(localStorage.getItem(CHAVE));
      return Array.isArray(salvas) ? salvas : [];
    } catch {
      return [];
    }
  };

  const salvar = (mensagens) => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(mensagens));
      return true;
    } catch {
      status.textContent = "Não foi possível salvar. Verifique se o navegador permite guardar dados deste site.";
      return false;
    }
  };

  // textContent evita que uma mensagem com HTML seja executada na página
  const criar = (tag, classe, texto) => {
    const elemento = document.createElement(tag);
    elemento.className = classe;
    elemento.textContent = texto;
    return elemento;
  };

  const mostrar = () => {
    lista.replaceChildren(
      ...ler().map((mensagem) => {
        const item = criar("article", "mensagem", "");
        const data = new Date(mensagem.id).toLocaleDateString("pt-BR");
        const autor = [mensagem.nome, mensagem.papel, data].filter(Boolean).join(", ");
        const apagar = criar("button", "mensagem-apagar", "Apagar");
        apagar.type = "button";
        apagar.setAttribute("aria-label", `Apagar mensagem de ${mensagem.nome}`);
        apagar.addEventListener("click", () => {
          if (salvar(ler().filter((outra) => outra.id !== mensagem.id))) {
            status.textContent = "Mensagem apagada.";
            mostrar();
          }
        });
        item.append(
          criar("p", "mensagem-texto", mensagem.texto),
          criar("p", "mensagem-autor", autor),
          apagar
        );
        return item;
      })
    );
  };

  formMural.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nome = campoNome.value.trim();
    const texto = campoTexto.value.trim();
    if (!nome || !texto) {
      status.textContent = "Preencha o nome e a mensagem.";
      return;
    }
    const nova = { id: Date.now(), nome, papel: campoPapel.value, texto };
    if (salvar([nova, ...ler()])) {
      formMural.reset();
      status.textContent = "Homenagem publicada. Obrigado!";
      mostrar();
    }
  });

  mostrar();
}
