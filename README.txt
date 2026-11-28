MEU PEQUENO UNIVERSO — site de memórias e portfólio

COMO ABRIR
1. Extraia o arquivo ZIP.
2. Abra a pasta meu_site_memorias.
3. Clique duas vezes em index.html (ou abra pelo VS Code com Live Server).

ESTRUTURA
- index.html: estrutura e conteúdo das páginas.
- css/style.css: cores, fontes, tamanhos e layout.
- js/script.js: linha do tempo, busca e janelas interativas.
- assets/img/: coloque aqui suas fotografias.

PRIMEIRAS ALTERAÇÕES
- No index.html, troque "seu nome aqui" pelo seu nome ou assinatura escolhida.
- Para colocar uma foto na capa, substitua o bloco .photo-placeholder por:
  <img src="assets/img/minha-foto.jpg" alt="Minha lembrança" class="cover-photo">
  Depois acrescente no CSS:
  .cover-photo { width:100%; height:270px; object-fit:cover; }
- No js/script.js, personalize os textos do objeto memories.
- No mesmo arquivo, edite a lista essays com os títulos, categorias e descrições das 15 redações.
- Depois, substitua o texto de exemplo de openEssay pelos textos completos das redações.

OBSERVAÇÃO
O site já está responsivo para celular e computador. As fontes do Google Fonts precisam de internet para carregar; sem internet, serão usadas fontes alternativas.
