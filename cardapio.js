const menuGrid = document.getElementById('menu-grid');
const tabButtons = document.querySelectorAll('.tab-btn');
const cartCount = document.getElementById('cart-count');

// Banco de dados do cardápio (você pode editar ou adicionar novos itens aqui)
const products = [
    {
        id: 1,
        category: 'burgers',
        tag: 'Individual',
        name: 'Double Bacon Melt',
        description: 'Pão brioche selado na manteiga, dois suculentos blends bovinos de 160g, queijo cheddar derretido em dobro, fatias generosas de bacon crocante e cebola caramelizada no ponto certo.',
        price: 34.90,
        imgSrc: './img/Individual01-removebg-preview.png'
    },
    {
        id: 2,
        category: 'burgers',
        tag: 'Individual',
        name: 'Truffle Forest',
        description: 'Blend bovino artesanal servido no pão brioche tostado, coberto com queijo suíço derretido, cogumelos salteados na manteiga, folhas frescas de rúcula e maionese de trufas negras.',
        price: 32.90,
        imgSrc: './img/Individual02-removebg-preview.png'
    },
    {
        id: 3,
        category: 'burgers',
        tag: 'Individual',
        name: 'Diablo Jalapeño',
        description: 'Pão com gergelim, hambúrguer bovino grelhado no fogo, queijo pepper jack picante, rodelas frescas de pimenta jalapeño, anéis de cebola empanados super crocantes e molho chipotle defumado.',
        price: 42.90,
        imgSrc: './img/Individual03-removebg-preview.png'
    },

    {
        id: 4,
        category: 'burgers',
        tag: 'Individual',
        name: 'Classic House Smash',
        description: 'Pão de batata macio, dois discos prensados na chapa com crosta caramelizada, queijo prato americano derretido, picles agridoce, cebola picada e o tradicional molho especial da casa.',
        price: 42.90,
        imgSrc: './img/Individual04-removebg-preview.png'
    },

    {
        id: 5,
        category: 'burgers',
        tag: 'Individual',
        name: 'Gorgonzola Royale',
        description: 'Pão brioche escuro, hambúrguer alto e suculento, creme e lascas de queijo gorgonzola intenso, tiras de bacon defumado e um toque agridoce de geleia artesanal de figo.',
        price: 42.90,
        imgSrc: './img/Individual05-removebg-preview.png'
    },
    {
        id: 6,
        category: 'burgers',
        tag: 'Individual',
        name: 'Crunchy Ranch Chicken',
        description: 'Filé de peito de frango empanado e frito até ficar extremamente crocante, servido no pão brioche com salada coleslaw refrescante, picles fatiados e molho cremoso de alho e ervas.',
        price: 42.90,
        imgSrc: './img/Individual06-removebg-preview.png'
    },

    {
        id: 7,
        category: 'combos',
        size: 'casal',
        tag: 'Para 2 Pessoas • Churrasco',
        name: 'COMBO DUPLO BRASA BBQ',
        description: '2 Monster BBQ + 1 Porção Grande de Batata com Cheddar e Bacon + 2 Copos de Refrigerante Gelado com Limão.',
        price: 96.90,
        imgSrc: './img/Combo-10-removebg-preview.png'
    },
    {
        id: 8,
        category: 'combos',
        size: 'combo',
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
        size: 'galera',
        tag: 'Para 3 Pessoas • Variado',
        name: 'COMBO TRIO LAB',
        description: '1 Smash Gold + 1 Blue Gorgonzola + 1 Tex-Mex Fire + 2 Porções Grandes de Fritas + 3 Refrigerantes Lata.',
        price: 124.90,
        imgSrc: './img/Combo-11-removebg-preview.png'
    },

    {
        id: 11,
        category: 'combos',
        size: 'individual',
        tag: 'Apimentado Mexicano',
        name: 'COMBO TEX-MEX FIRE',
        description: 'Burger 180g com cheddar cremoso, pimenta jalapeño, guacamole fresco e nachos crocantes + Batata Frita + Sprite Lata 350ml.',
        price: 46.90,
        imgSrc: './img/Combo-06-removebg-preview.png'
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
    
    {
        id: 13,
        category: 'bebidas',
         tag: 'Lata 350ml',
        name: 'PEPSI TWIST',
        description: 'Refrigerante sabor limão gelado em lata de 350ml.',
        price: 6.50,
        imgSrc: './img/Pepsi-twist-removebg-preview.png'
    },

    {
        id: 14,
        category: 'bebidas',
         tag: 'Lata 350ml',
        name: 'PEPSI',
        description: 'Refrigerante sabor cola gelado em lata de 350ml.',
        price: 6.50,
        imgSrc: './img/Pepsi-removebg-preview.png'
    },
    {
        id: 16,
        category: 'bebidas',
        tag: 'Lata 350ml',
        name: 'PEPSI ZERO',
        description: 'Refrigerante sabor sem açucar gelado em lata de 350ml.',
        price: 7.50,
        imgSrc: './img/Pepsi-zero-removebg-preview.png'
    },
    {
        id: 15,
        category: 'bebidas',
        tag: 'Lata 350ml',
        name: 'SUKITA LARANJA',
        description: 'Refrigerante sabor laranja gelado em lata de 350ml.',
        price: 6.90,
        imgSrc: './img/Sukita-laranja-removebg-preview.png'
    },
    {
        id: 17,
        category: 'bebidas',
        tag: 'Lata 350ml',
        name: 'SUKITA UVA',
        description: 'Refrigerante sabor uva gelado em lata de 350ml.',
        price: 6.90,
        imgSrc: './img/Sukita-uva-removebg-preview.png'
    },
    {    
        id: 18,
        category: 'bebidas',
        tag: 'Lata 350ml',
        name: 'SODA',
        description: 'Refrigerante sabor limão gelado em lata de 350ml.',
        price: 8.50,
        imgSrc: './img/Soda-removebg-preview.png'
    },
    
    
];

let cart = JSON.parse(localStorage.getItem('burguerLabCart')) || [];

function updateCartBadge() {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function renderMenu(categoryFilter = 'todos') {
    menuGrid.innerHTML = '';

    const filtered = categoryFilter === 'todos'
        ? products
        : products.filter(item => item.category === categoryFilter);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('menu-card');
        card.innerHTML = `
            <div>
                <span class="card-tag">${product.tag}</span>
                <div class="card-img">
                    <img src="${product.imgSrc}" alt="${product.name}">
                </div>
                <h3 class="card-title">${product.name}</h3>
                <p class="card-desc">${product.description}</p>
            </div>
            <div class="card-footer">
                <span class="card-price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                <button class="add-btn" data-id="${product.id}">+ Adicionar</button>
            </div>
        `;
        menuGrid.appendChild(card);
    });

    // Ativa o clique nos botões recém-criados
    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = Number(btn.getAttribute('data-id'));
            addToCart(id, btn);
        });
    });
}

function addToCart(productId, buttonEl) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.name === product.name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            imgSrc: product.imgSrc,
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

// Eventos das abas de filtro
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMenu(btn.getAttribute('data-category'));
    });
});

// Verifica se veio alguma categoria pela URL (ex: cardapio.html?cat=combos)
const urlParams = new URLSearchParams(window.location.search);
const initialCategory = urlParams.get('cat') || 'todos';

tabButtons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-category') === initialCategory);
});

updateCartBadge();
renderMenu(initialCategory);