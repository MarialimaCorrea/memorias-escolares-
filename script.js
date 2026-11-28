const memories = {
  infancia: {eyebrow:"antes de tudo",title:"Infância",text:"Aqui começa a sua história. Conte sobre as brincadeiras, as pessoas, os lugares e as pequenas coisas que fizeram parte da sua infância. Você também pode inserir fotos de família, desenhos ou lembranças dessa época."},
  fundamental: {eyebrow:"novas descobertas",title:"Ensino Fundamental",text:"Conte como foi crescer, aprender coisas novas, fazer amizades e descobrir seus interesses. Escolha algumas lembranças que representem essa fase."},
  primeiro: {eyebrow:"2023 • 1º ano",title:"Novos começos",text:"Como foi chegar ao Ensino Médio? Escreva sobre suas expectativas, primeiras impressões, amizades e acontecimentos marcantes."},
  segundo: {eyebrow:"2024 • 2º ano",title:"Entre mudanças",text:"Registre os desafios, as conquistas e as mudanças que aconteceram nesse período. O que você aprendeu sobre si mesma?" },
  terceiro: {eyebrow:"2025–2026 • 3º ano",title:"O último capítulo?",text:"Conte como está sendo concluir o Ensino Médio. Quais momentos você quer guardar? O que espera levar dessa etapa para o futuro?"}
};

// Substitua os temas e os textos de exemplo pelas suas 15 redações.
const essays = [
  ["O valor da educação","Educação","Uma reflexão sobre o papel da educação na sociedade."],
  ["Desafios ambientais","Meio ambiente","Uma discussão sobre preservação e responsabilidade ambiental."],
  ["Cultura e memória","Sociedade","A importância de preservar histórias e patrimônios."],
  ["Juventude e tecnologia","Tecnologia","Os impactos da tecnologia no cotidiano dos jovens."],
  ["Desigualdade social","Sociedade","Uma análise dos obstáculos à construção de uma sociedade mais justa."],
  ["Saúde e qualidade de vida","Saúde","Reflexões sobre bem-estar e acesso à saúde."],
  ["O futuro das cidades","Urbanismo","Uma reflexão sobre espaços urbanos e cidadania."],
  ["Consumo consciente","Meio ambiente","A relação entre hábitos de consumo e sustentabilidade."],
  ["A força da leitura","Educação","Como a leitura amplia repertórios e perspectivas."],
  ["Inclusão e diversidade","Sociedade","A importância do respeito às diferenças."],
  ["Desafios da comunicação","Tecnologia","O papel da informação na sociedade contemporânea."],
  ["Patrimônio histórico","Cultura","A preservação da memória coletiva."],
  ["Cidadania digital","Tecnologia","Direitos, deveres e responsabilidade no ambiente digital."],
  ["Ciência e sociedade","Ciência","Como o conhecimento científico transforma o mundo."],
  ["Novos caminhos","Reflexão","Uma reflexão final sobre aprendizados e perspectivas."]
];

const memoryModal = document.querySelector("#memoryModal");
document.querySelectorAll(".memory-open").forEach(button => {
  button.addEventListener("click", () => {
    const item = memories[button.dataset.memory];
    document.querySelector("#memoryEyebrow").textContent = item.eyebrow;
    document.querySelector("#memoryTitle").textContent = item.title;
    document.querySelector("#memoryText").textContent = item.text;
    memoryModal.showModal();
  });
});

function renderEssays(list) {
  const grid = document.querySelector("#essayGrid");
  grid.innerHTML = "";
  document.querySelector("#essayCount").textContent = list.length;
  if (!list.length) {
    grid.innerHTML = '<p class="empty-state">Nenhuma redação encontrada. Tente outra palavra.</p>';
    return;
  }
  list.forEach((essay) => {
    const [title, tag, description] = essay;
    const originalIndex = essays.indexOf(essay);
    const card = document.createElement("button");
    card.className = "essay-card";
    card.type = "button";
    card.innerHTML = `<div class="essay-card-top"><span class="essay-index">TEXTO ${String(originalIndex + 1).padStart(2,"0")}</span><span class="essay-tag">${tag}</span></div><h3>${title}</h3><p>${description}</p><span class="essay-arrow">↗</span>`;
    card.addEventListener("click", () => openEssay(essay, originalIndex));
    grid.appendChild(card);
  });
}

function openEssay(essay, index) {
  document.querySelector("#essayModalNumber").textContent = `REDAÇÃO ${String(index + 1).padStart(2,"0")}`;
  document.querySelector("#essayModalTitle").textContent = essay[0];
  document.querySelector("#essayModalContent").textContent =
    "Insira aqui o texto completo desta redação.\\n\\n" +
    "Você pode organizar o texto em parágrafos e manter a formatação simples para facilitar a leitura.\\n\\n" +
    "Quando tiver suas redações prontas, substitua este conteúdo pelo texto original.";
  document.querySelector("#essayModal").showModal();
}

document.querySelector("#essaySearch").addEventListener("input", event => {
  const term = event.target.value.toLocaleLowerCase("pt-BR").trim();
  renderEssays(essays.filter(item => item.join(" ").toLocaleLowerCase("pt-BR").includes(term)));
});

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, {rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section => observer.observe(section));

renderEssays(essays);
