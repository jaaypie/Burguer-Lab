const combosGrid = document.getElementById('combos-grid');
const tabButtons = document.querySelectorAll('.tab-btn');
const cartCount = document.getElementById('cart-count');

const combos = [
    {
        id: 1,
        category: 'combos',
        size: 'individual',
        tag: 'Clássico Cheddar',
        name: 'COMBO SMASH GOLD',
        description: 'Smash Gold (duplo cheddar derretido, bacon crocante e cebola caramelizada) + Batata Frita Crinkle + Coca-Cola Lata 350ml.',
        price: 44.90,
        imgSrc: './img/Combo-01-removebg-preview.png'
    },
    {
        id: 2,
        category: 'combos',
        size: 'individual',
        tag: 'Agridoce Picante',
        name: 'COMBO CRISPY HONEY',
        description: 'Crispy Honey (frango empanado glaceado no mel picante e coleslaw) + Batata Rústica com Alecrim + Sprite Lata 350ml.',
        price: 42.90,
        imgSrc: './img/Combo-02-removebg-preview.png'
    },
    {
        id: 3,
        category: 'combos',
        size: 'individual',
        tag: 'Defumado na Brasa',
        name: 'COMBO MONSTER BBQ',
        description: 'Monster BBQ (triplo smash defumado, queijo gouda e barbecue artesanal) + Onion Rings Crocantes + Guaraná Antarctica Lata.',
        price: 54.90,
        imgSrc: './img/Combo-03-removebg-preview.png'
    },
    {
        id: 4,
        category: 'combos',
        size: 'individual',
        tag: 'Sabor Intenso',
        name: 'COMBO BLUE GORGONZOLA',
        description: 'Burger 180g na brasa com creme de gorgonzola, farofa de bacon e rúcula + Batata Frita com Páprica + Ice Tea Pêssego.',
        price: 48.90,
        imgSrc: './img/Combo-04-removebg-preview.png'
    },
    {
        id: 5,
        category: 'combos',
        size: 'individual',
        tag: 'Gourmet Trufado',
        name: 'COMBO TRUFFLE LAB',
        description: 'Duplo smash com queijo brie empanado, maionese de trufas negras e cogumelos salteados + Batata Canoa + Soda Frutas Vermelhas.',
        price: 52.90,
        imgSrc: './img/Combo-05-removebg-preview.png'
    },
    {
        id: 6,
        category: 'combos',
        size: 'individual',
        tag: 'Apimentado Mexicano',
        name: 'COMBO TEX-MEX FIRE',
        description: 'Burger 180g com cheddar cremoso, pimenta jalapeño, guacamole fresco e nachos crocantes + Batata Frita + Sprite Lata 350ml.',
        price: 46.90,
        imgSrc: './img/Combo-06-removebg-preview.png'
    },
    {
        id: 7,
        category: 'combos',
        size: 'individual',
        tag: 'Alho & Ervas',
        name: 'COMBO GARLIC SUPREME',
        description: 'Duplo smash com queijo prato maçaricado, pasta de alho assado e cebola crispy + Nuggets Artesanais (6 un.) + Coca-Cola Zero Lata.',
        price: 45.90,
        imgSrc: './img/Combo-07-removebg-preview.png'
    },
    {
        id: 8,
        category: 'combos',
        size: 'individual',
        tag: '100% Vegetariano',
        name: 'COMBO GREEN LAB',
        description: 'Burger de grão-de-bico e cogumelos defumados, queijo coalho grelhado e geleia de pimenta + Batata Rústica + Suco Natural Laranja.',
        price: 43.90,
        imgSrc: './img/Combo-08-removebg-preview.png'
    },
    {
        id: 9,
        category: 'combos',
        size: 'casal',
        tag: 'Para 2 Pessoas • Clássicos',
        name: 'COMBO DUO SMASH & CRISPY',
        description: '1 Smash Gold + 1 Crispy Honey + 2 Porções de Batata Frita Crinkle + 2 Maioneses Verdes + 2 Refrigerantes Lata à escolha.',
        price: 79.90,
        imgSrc: './img/Combo-09-removebg-preview.png'
    },
    {
        id: 10,
        category: 'combos',
        size: 'casal',
        tag: 'Para 2 Pessoas • Churrasco',
        name: 'COMBO DUPLO BRASA BBQ',
        description: '2 Monster BBQ + 1 Porção Grande de Batata com Cheddar e Bacon + 2 Copos de Refrigerante Gelado com Limão.',
        price: 96.90,
        imgSrc: './img/Combo-10-removebg-preview.png'
    },
    {
        id: 11,
        category: 'combos',
        size: 'galera',
        tag: 'Para 3 Pessoas • Variado',
        name: 'COMBO TRIO LAB',
        description: '1 Smash Gold + 1 Blue Gorgonzola + 1 Tex-Mex Fire + 2 Porções Grandes de Fritas + 3 Refrigerantes Lata.',
        price: 124.90,
        imgSrc: './img/Combo-11-removebg-preview.png'
    },
    {
        id: 12,
        category: 'combos',
        size: 'galera',
        tag: 'Para 4 Pessoas • Box Completo',
        name: 'BOX EXPERIÊNCIA 4X4',
        description: '2 Smash Gold + 1 Crispy Honey + 1 Monster BBQ + Box com Batata Cheddar Bacon e Onion Rings + 1 Refrigerante 2L.',
        price: 154.90,
        imgSrc: './img/Combo-12-removebg-preview.png'
    },
    
];

let cart = JSON.parse(localStorage.getItem('burguerLabCart')) || [];

function updateCartBadge() {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function renderCombos(sizeFilter = 'todos') {
    combosGrid.innerHTML = '';

    const filtered = sizeFilter === 'todos'
        ? combos
        : combos.filter(combo => combo.size === sizeFilter);

    filtered.forEach(combo => {
        const card = document.createElement('div');
        card.classList.add('menu-card');
        card.innerHTML = `
            <div>
                <span class="card-tag">${combo.tag}</span>
                <div class="card-img">
                    <img src="${combo.imgSrc}" alt="${combo.name}">
                </div>
                <h3 class="card-title">${combo.name}</h3>
                <p class="card-desc">${combo.description}</p>
            </div>
            <div class="card-footer">
                <span class="card-price">R$ ${combo.price.toFixed(2).replace('.', ',')}</span>
                <button class="add-btn" data-id="${combo.id}">+ Adicionar</button>
            </div>
        `;
        combosGrid.appendChild(card);
    });

    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = Number(btn.getAttribute('data-id'));
            addComboToCart(id, btn);
        });
    });
}

function addComboToCart(comboId, buttonEl) {
    const combo = combos.find(c => c.id === comboId);
    if (!combo) return;

    const existingItem = cart.find(item => item.name === combo.name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: combo.name,
            price: combo.price,
            imgSrc: combo.imgSrc,
            quantity: 1
        });
    }

    localStorage.setItem('burguerLabCart', JSON.stringify(cart));
    updateCartBadge();

    const originalText = buttonEl.textContent;
    buttonEl.textContent = 'Adicionado!';
    setTimeout(() => {
        buttonEl.textContent = originalText;
    }, 900);
}

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderCombos(btn.getAttribute('data-size'));
    });
});

updateCartBadge();
renderCombos('todos');