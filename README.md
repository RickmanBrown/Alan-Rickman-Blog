# Alan Rickman Blog

Site em português em homenagem ao ator Alan Rickman, feito com HTML, CSS e JavaScript puro.

Para ver, abra `paginas/index.html` no navegador. Não é preciso instalar nada.

## Estrutura

- `paginas/`: as sete páginas em português, o `style.css` e o `script.js` (menu, tema claro/escuro e quiz)
- `paginas/en/` e `paginas/de/`: as mesmas páginas em inglês e alemão
- `paginas/quiz/`: as perguntas do quiz em cada idioma (`pt.js`, `en.js`, `de.js`)
- `paginas/img/`: fotos e ilustrações

O botão no cabeçalho alterna entre os modos claro e escuro. A escolha fica salva no navegador; na primeira visita, o site segue o tema do sistema.

O seletor PT · EN · DE no cabeçalho leva à mesma página no outro idioma. Ao mudar um texto, lembre de mudar também nas outras duas versões.

As perguntas do quiz ficam em `paginas/quiz/`, um arquivo por idioma, na mesma ordem nos três. A primeira opção de cada pergunta é a certa; o site embaralha a ordem na tela. No modo "Todos", cada rodada sorteia 15 perguntas.

## Créditos das fotos

Fotos do Wikimedia Commons, redimensionadas:

- `alan-rickman-bio.jpg` e `teatro-seminar.jpg`: Marie-Lan Nguyen, CC BY 2.0
- `teatro-borkman.jpg`: Marie-Lan Nguyen, CC BY 3.0
- `teatro-rachel-corrie.jpg`: Kaihsu, domínio público

As ilustrações em SVG foram criadas para este site.

Galeria da Biografia e memorial (também do Wikimedia Commons, redimensionadas):

- `galeria-2007-tribeca.jpg`: David Shankbone e Suzelfe, CC BY-SA 3.0
- `galeria-2011-brooklyn.jpg`: Marie-Lan Nguyen, CC BY 3.0
- `galeria-2011-inverno.jpg` e `galeria-2011-autografos.jpg`: Marie-Lan Nguyen, CC BY 2.0
- `galeria-2014-toronto.jpg`: cybermelli, CC BY-SA 2.0
- `galeria-2015-dublin.jpg`: Dublin International Film Festival, CC BY 3.0
- `memorial-kings-cross.jpg`: lespounder, CC BY-SA 2.0

## Imagens de filmes

As seis fotos de personagens usadas em `cinema.html` pertencem aos estúdios e não têm licença livre. Estão aqui em um projeto de portfólio sem fins comerciais. Para retirá-las, troque `.jpg` por `.svg` em `cinema.html`: as ilustrações originais continuam na pasta.
