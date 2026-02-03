// Dados extraídos da imagem
const menus = {
    1: [
        {
            day: "Segunda",
            items: [
                { type: "Salada", text: "Tomate e pepino" },
                { type: "Guarnição", text: "Arroz com brócolis" },
                { type: "Prato Principal", text: "Feijão e omelete de forno" },
                { type: "Sobremesa", text: "Gelatina natural" }
            ]
        },
        {
            day: "Terça",
            items: [
                { type: "Salada", text: "Brócolis" },
                { type: "Guarnição", text: "Arroz e feijão" },
                { type: "Prato Principal", text: "Lasanha com queijo e molho vermelho" },
                { type: "Sobremesa", text: "Fruta" }
            ]
        },
        {
            day: "Quarta",
            items: [
                { type: "Guarnição", text: "Arroz com cenoura" },
                { type: "Prato Principal", text: "Feijoada vegetariana, couve e farofa" },
                { type: "Sobremesa", text: "Laranja" }
            ]
        },
        {
            day: "Quinta",
            items: [
                { type: "Salada", text: "Repolho" },
                { type: "Guarnição", text: "Legumes assados, arroz e feijão" },
                { type: "Prato Principal", text: "Nuggets de grão de bico" },
            ]
        },
        {
            day: "Sexta",
            items: [
                { type: "Salada", text: "Tomate e pepino" },
                { type: "Guarnição", text: "Ovos mexidos" },
                { type: "Prato Principal", text: "Nhoque de batata ao sugo" },
                { type: "Sobremesa", text: "Sorvete de banana natural" }
            ]
        }
    ],
    2: [
        {
            day: "Segunda",
            items: [
                { type: "Salada", text: "Tomate, pepino e milho verde" },
                { type: "Guarnição", text: "Batata palito assada" },
                { type: "Prato Principal", text: "Arroz, feijão, strogonoff vegetariano" }
            ]
        },
        {
            day: "Terça",
            items: [
                { type: "Salada", text: "Tomate" },
                { type: "Guarnição", text: "Omelete com brócolis" },
                { type: "Prato Principal", text: "Macarrão ao sugo" },
                { type: "Sobremesa", text: "Fruta" }
            ]
        },
        {
            day: "Quarta",
            items: [
                { type: "Guarnição", text: "Farofa com cenoura e alho" },
                { type: "Prato Principal", text: "Feijoada vegetariana, couve e arroz" },
                { type: "Sobremesa", text: "Laranja" }
            ]
        },
        {
            day: "Quinta",
            items: [
                { type: "Salada", text: "Couve-flor" },
                { type: "Guarnição", text: "Arroz e feijão" },
                { type: "Prato Principal", text: "Panqueca recheada com ovos mexidos e queijo" },
                { type: "Sobremesa", text: "Gelatina" }
            ]
        },
        {
            day: "Sexta",
            items: [
                { type: "Salada", text: "Cenoura com ovos de codorna" },
                { type: "Guarnição", text: "Macarrão alho e óleo com brócolis" },
                { type: "Prato Principal", text: "Quibe assado" }
            ]
        }
    ]
};

let currentMenuId = 1;

function getIconForType(type) {
    if (type.includes("Salada")) return "fa-carrot";
    if (type.includes("Guarnição")) return "fa-bowl-rice";
    if (type.includes("Prato")) return "fa-utensils";
    if (type.includes("Sobremesa")) return "fa-ice-cream";
    return "fa-circle-check";
}

function switchMenu(menuId) {
    currentMenuId = menuId;
    
    // Atualiza botões
    document.querySelectorAll('.switch-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.switch-btn')[menuId - 1].classList.add('active');

    renderMenu();
}

function renderMenu() {
    const grid = document.getElementById('lunch-grid');
    grid.innerHTML = '';
    
    const menuData = menus[currentMenuId];
    
    // Dia da semana JS: 0=Domingo, 1=Segunda ... 5=Sexta
    const today = new Date().getDay();
    const mapDayToIndex = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4 }; // Mapeia getDay() para índice do array

    menuData.forEach((dayData, index) => {
        const card = document.createElement('div');
        
        // Verifica se é o dia atual para destacar
        let isToday = false;
        if (today >= 1 && today <= 5) {
            if (mapDayToIndex[today] === index) {
                isToday = true;
                card.classList.add('today');
            }
        }

        card.className = `lunch-card ${isToday ? 'today' : ''}`;

        // Monta o HTML dos itens
        let itemsHtml = '';
        dayData.items.forEach(item => {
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
                ${dayData.day} ${isToday ? '<br><span style="font-size:0.6em; margin-top:5px; display:block"> (Hoje)</span>' : ''}
            </div>
            <div class="meal-details">
                ${itemsHtml}
            </div>
        `;

        grid.appendChild(card);
    });
}

// Inicializa
document.addEventListener('DOMContentLoaded', () => {
    switchMenu(1); // Começa com o cardápio 1
});