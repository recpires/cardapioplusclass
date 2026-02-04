// Dados extraídos do novo PDF (4 Cardápios)
const menus = {
  1: [
    {
      day: "Segunda",
      items: [
        { type: "Salada", text: "Alface, mix de pepino com tomate e milho" }, // [cite: 3]
        { type: "Guarnição", text: "Arroz e feijão" }, // [cite: 3]
        { type: "Prato Principal", text: "Ovo mexido com cenoura ralada" }, // [cite: 3]
        { type: "Sobremesa", text: "Banana" }, // [cite: 3]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 4]
      ],
    },
    {
      day: "Terça",
      items: [
        { type: "Salada", text: "Alface e tomate" }, // [cite: 5]
        { type: "Guarnição", text: "Arroz, feijão e batata sautê" }, // [cite: 6]
        { type: "Prato Principal", text: "Muffins de legumes" }, // [cite: 8]
        { type: "Sobremesa", text: "Gelatina de morango" }, // [cite: 8]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 10]
      ],
    },
    {
      day: "Quarta",
      items: [
        { type: "Salada", text: "Alface, tomate, mix de cenoura e repolho" }, // [cite: 11]
        { type: "Guarnição", text: "Arroz, farofa e couve" }, // [cite: 12]
        { type: "Prato Principal", text: "Feijoada vegetariana" }, // [cite: 13]
        { type: "Sobremesa", text: "Laranja" }, // [cite: 13]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 14]
      ],
    },
    {
      day: "Quinta",
      items: [
        { type: "Salada", text: "Tomate com milho e alface" }, // [cite: 15]
        { type: "Guarnição", text: "Arroz, feijão e batata smile" }, // [cite: 17]
        { type: "Prato Principal", text: "Carne vegetal ao molho sugo" }, // [cite: 17]
        { type: "Sobremesa", text: "Salada de frutas (banana, manga, uva)" }, // [cite: 17]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 17]
      ],
    },
    {
      day: "Sexta",
      items: [
        { type: "Salada", text: "Alface e tomate" }, // [cite: 18]
        { type: "Guarnição", text: "Arroz, feijão e purê de abóbora" }, // [cite: 19]
        { type: "Prato Principal", text: "Mini quibe" }, // [cite: 21]
        { type: "Sobremesa", text: "Gelatina" }, // [cite: 22]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 23]
      ],
    },
  ],
  2: [
    {
      day: "Segunda",
      items: [
        { type: "Salada", text: "Alface, tomate, cenoura com beterraba" }, // [cite: 26]
        { type: "Guarnição", text: "Arroz, feijão e abobrinha refogada" }, // [cite: 27]
        { type: "Prato Principal", text: "Omelete de pizza" }, // [cite: 28]
        { type: "Sobremesa", text: "Gelatina" }, // [cite: 29]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 30]
      ],
    },
    {
      day: "Terça",
      items: [
        { type: "Salada", text: "Alface, tomate e pepino" }, // [cite: 31]
        { type: "Guarnição", text: "Arroz, feijão e legumes jardineira" }, // [cite: 32]
        { type: "Prato Principal", text: "Nuggets" }, // [cite: 34]
        { type: "Sobremesa", text: "Melancia" }, // [cite: 35]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 36]
      ],
    },
    {
      day: "Quarta",
      items: [
        { type: "Salada", text: "Alface e tomate" }, // [cite: 37]
        { type: "Guarnição", text: "Arroz, feijão, cenoura cozida refogada" }, // [cite: 38]
        { type: "Prato Principal", text: "Almôndegas ao molho sugo" }, // [cite: 39]
        { type: "Sobremesa", text: "Salada de frutas" }, // [cite: 40]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 40]
      ],
    },
    {
      day: "Quinta",
      items: [
        { type: "Salada", text: "Alface, tomate e cenoura com milho" }, // [cite: 41]
        { type: "Guarnição", text: "Arroz e feijão" }, // [cite: 41]
        { type: "Prato Principal", text: "Ovo frito e purê de batata" }, // [cite: 42]
        { type: "Sobremesa", text: "Gelatina" }, // [cite: 43]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 44]
      ],
    },
    {
      day: "Sexta",
      items: [
        { type: "Salada", text: "Alface, tomate e pepino" }, // [cite: 45]
        { type: "Guarnição", text: "Arroz, feijão e farofa de cenoura" }, // [cite: 46]
        { type: "Prato Principal", text: "Carne com batata ao molho" }, // [cite: 47]
        { type: "Sobremesa", text: "Gelatina de fruta" }, // [cite: 47]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 48]
      ],
    },
  ],
  3: [
    {
      day: "Segunda",
      items: [
        { type: "Salada", text: "Mix de alface, beterraba ralada e tomate" }, // [cite: 50]
        { type: "Guarnição", text: "Arroz e feijão" }, // [cite: 50]
        { type: "Prato Principal", text: "Omelete com cenoura" }, // [cite: 51]
        { type: "Sobremesa", text: "Melancia" }, // [cite: 52]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 53]
      ],
    },
    {
      day: "Terça",
      items: [
        { type: "Salada", text: "Alface, tomate e pepino" }, // [cite: 54]
        { type: "Guarnição", text: "Arroz, feijão e espaguete" }, // [cite: 55]
        {
          type: "Prato Principal",
          text: "Almôndegas vegetais ao molho de tomate",
        }, // [cite: 57, 58]
        { type: "Sobremesa", text: "Gelatina de fruta" }, // [cite: 59]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 59]
      ],
    },
    {
      day: "Quarta",
      items: [
        { type: "Salada", text: "Alface e tomate" }, // [cite: 60]
        { type: "Guarnição", text: "Arroz, farofa e couve" }, // [cite: 61]
        { type: "Prato Principal", text: "Feijoada vegetariana" }, // [cite: 62]
        { type: "Sobremesa", text: "Laranja" }, // [cite: 63]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 64]
      ],
    },
    {
      day: "Quinta",
      items: [
        { type: "Salada", text: "Alface, tomate e cenoura ralada" }, // [cite: 65]
        { type: "Guarnição", text: "Arroz, feijão e batata palha" }, // [cite: 66]
        { type: "Prato Principal", text: "Estrogonofe de proteína vegetal" }, // [cite: 67]
        { type: "Sobremesa", text: "Gelatina" }, // [cite: 69]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 70]
      ],
    },
    {
      day: "Sexta",
      items: [
        { type: "Salada", text: "Pepino, tomate e beterraba ralada" }, // [cite: 71]
        { type: "Guarnição", text: "Arroz e feijão" }, // [cite: 72]
        { type: "Prato Principal", text: "Lasanha de queijo com brócolis" }, // [cite: 74]
        { type: "Sobremesa", text: "Melão" }, // [cite: 75]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 76]
      ],
    },
  ],
  4: [
    {
      day: "Segunda",
      items: [
        { type: "Salada", text: "Alface e tomate" }, // [cite: 78]
        { type: "Guarnição", text: "Arroz, feijão, brócolis com cenoura" }, // [cite: 79]
        {
          type: "Prato Principal",
          text: "Macarrão parafuso ao molho bolonhesa",
        }, // [cite: 80, 82]
        { type: "Sobremesa", text: "Gelatina de fruta" }, // [cite: 83]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 84]
      ],
    },
    {
      day: "Terça",
      items: [
        { type: "Salada", text: "Alface, tomate e pepino" }, // [cite: 85]
        { type: "Guarnição", text: "Arroz e feijão" }, // [cite: 86]
        { type: "Prato Principal", text: "Escondidinho de PVT gratinado" }, // [cite: 87]
        { type: "Sobremesa", text: "Gelatina" }, // [cite: 88]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 89]
      ],
    },
    {
      day: "Quarta",
      items: [
        { type: "Salada", text: "Alface e tomate com milho" }, // [cite: 90]
        { type: "Guarnição", text: "Arroz, feijão e batata rústica assada" }, // [cite: 91]
        { type: "Prato Principal", text: "Ovo cozido" }, // [cite: 92]
        { type: "Sobremesa", text: "Gelatina de fruta" }, // [cite: 93]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 94]
      ],
    },
    {
      day: "Quinta",
      items: [
        { type: "Salada", text: "Alface, tomate e repolho com cenoura" }, // [cite: 95]
        { type: "Guarnição", text: "Arroz, feijão e abobrinha refogada" }, // [cite: 96]
        { type: "Prato Principal", text: "Quiche com milho" }, // [cite: 97]
        { type: "Sobremesa", text: "Salada de frutas (manga, maçã e banana)" }, // [cite: 98]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 98]
      ],
    },
    {
      day: "Sexta",
      items: [
        { type: "Salada", text: "Alface, tomate e pepino" }, // [cite: 100]
        { type: "Guarnição", text: "Arroz, feijão e purê de batata" }, // [cite: 101]
        { type: "Prato Principal", text: "Panqueca de proteína vegetal" }, // [cite: 102]
        { type: "Sobremesa", text: "Gelatina de fruta" }, // [cite: 103]
        { type: "Bebida", text: "Suco de fruta concentrado" }, // [cite: 104]
      ],
    },
  ],
};

let currentMenuId = 1;

function getIconForType(type) {
  if (type.includes("Salada")) return "fa-carrot";
  if (type.includes("Guarnição")) return "fa-bowl-rice";
  if (type.includes("Prato")) return "fa-utensils";
  if (type.includes("Sobremesa")) return "fa-ice-cream";
  if (type.includes("Bebida")) return "fa-glass-water"; // Novo ícone para bebida
  return "fa-circle-check";
}

function switchMenu(menuId) {
  currentMenuId = menuId;

  // Atualiza botões
  document
    .querySelectorAll(".switch-btn")
    .forEach((btn) => btn.classList.remove("active"));
  // Garante que o índice exista antes de tentar acessar
  if (document.querySelectorAll(".switch-btn")[menuId - 1]) {
    document
      .querySelectorAll(".switch-btn")
      [menuId - 1].classList.add("active");
  }

  renderMenu();
}

function renderMenu() {
  const grid = document.getElementById("lunch-grid");
  grid.innerHTML = "";

  const menuData = menus[currentMenuId];

  // Dia da semana JS: 0=Domingo, 1=Segunda ... 5=Sexta
  const today = new Date().getDay();
  const mapDayToIndex = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4 }; // Mapeia getDay() para índice do array

  menuData.forEach((dayData, index) => {
    const card = document.createElement("div");

    // Verifica se é o dia atual para destacar
    let isToday = false;
    if (today >= 1 && today <= 5) {
      if (mapDayToIndex[today] === index) {
        isToday = true;
        card.classList.add("today");
      }
    }

    card.className = `lunch-card ${isToday ? "today" : ""}`;

    // Monta o HTML dos itens
    let itemsHtml = "";
    dayData.items.forEach((item) => {
      itemsHtml += `
                <div class="meal-item">
                    <i class="fa-solid ${getIconForType(item.type)}"></i>
                    <div>
                        <span class="label">${item.type}:</span>
                        <span>${item.text}</span>
                    </div>
                </div>
            `;
    });

    // HTML final do cartão
    card.innerHTML = `
            <div class="day-badge">
                ${dayData.day} ${isToday ? '<br><span style="font-size:0.6em; margin-top:5px; display:block"> (Hoje)</span>' : ""}
            </div>
            <div class="meal-details">
                ${itemsHtml}
            </div>
        `;

    grid.appendChild(card);
  });
}

// Inicializa
document.addEventListener("DOMContentLoaded", () => {
  switchMenu(1); // Começa com o cardápio 1
});
