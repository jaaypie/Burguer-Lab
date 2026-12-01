const highlightsGrid = document.getElementById('highlights-grid');
const cartCount = document.getElementById('cart-count');
const heroAddBtn = document.getElementById('hero-add-btn');

// Produto principal do banner
const heroProduct = {
    name: 'SMASH GOLD',
    price: 34.90,
    imgSrc: './img/IMG-Slide01-removebg-preview.png'
};

// Lista de produtos em destaque da semana
const highlights = [
    {
        id: 301,
        badge: '🔥 Edição Limitada',
        rating: '★ 4.9',
        name: 'CRISPY HONEY',
        description: 'Sobrecoxa de frango empanada ultra crocante, glaceada no mel picante da casa, salada coleslaw cremosa e picles artesanais.',
        price: 32.90,
        imgSrc: './img/IMG-Slide02-removebg-preview.png'
    },
    {
        id: 302,
        badge: '👑 Rei da Brasa',
        rating: '★ 5.0',
        name: 'MONSTER BBQ',
        description: 'Triplo smash burger defumado, queijo gouda maçaricado, bacon em tiras, onion rings crocantes e barbecue artesanal.',
        price: 42.90,
        imgSrc: './img/IMG-Slide03-removebg-preview.png'
    },
    {
        id: 303,
        badge: '🏆 Combo Campeão',
        rating: '★ 4.9',
        name: 'COMBO SMASH GOLD',
        description: 'Smash Gold completo acompanhado de batata frita crinkle temperada e Coca-Cola Lata 350ml trincando.',
        price: 44.90,
        imgSrc: './img/Combo-01-removebg-preview.png'
    },
    {
        id: 304,
        badge: '✨ Escolha do Chef',
        rating: '★ 4.8',
        name: 'COMBO TRUFFLE LAB',
        description: 'Duplo smash com queijo brie empanado, maionese de trufas negras, cogumelos salteados, batata canoa e soda de frutas vermelhas.',
        price: 52.90,
        imgSrc: './img/Combo-05-removebg-preview.png'
    },
    {
        id: 305,
        badge: '💑 Favorito Casal',
        rating: '★ 4.9',
        name: 'COMBO DUO SMASH & CRISPY',
        description: '1 Smash Gold + 1 Crispy Honey + 2 porções de batata frita crinkle + 2 maioneses verdes + 2 refrigerantes lata.',
        price: 79.90,
        imgSrc: './img/Combo-09-removebg-preview.png'
    },
    {
        id: 306,
        badge: '🥤 Sobremesa #1',
        rating: '★ 4.9',
        name: 'MILKSHAKE DE MORANGO',
        description: 'Sorvete artesanal cremoso batido com calda de morango da casa, pedaços da fruta fresca e cobertura de chantilly.',
        price: 19.90,
        imgSrc: './img/Milkshake-de-morango-removebg-preview.png'
    }
];

let cart = JSON.parse(localStorage.getItem('burguerLabCart')) || [];

function updateCartBadge() {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function addItemToCart(product, buttonEl) {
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

// Clique no botão do banner principal
heroAddBtn.addEventListener('click', () => {
    addItemToCart(heroProduct, heroAddBtn);
});

// Renderiza os cards da grade de destaques
function renderHighlights() {
    highlightsGrid.innerHTML = '';

    highlights.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('highlight-card');
        card.innerHTML = `
            <div>
                <div class="card-top-bar">
                    <span class="rank-badge">${item.badge}</span>
                    <span class="rating">${item.rating}</span>
                </div>
                <div class="card-img">
                    <img src="${item.imgSrc}" alt="${item.name}">
                </div>
                <h3 class="card-title">${item.name}</h3>
                <p class="card-desc">${item.description}</p>
            </div>
            <div class="card-footer">
                <span class="card-price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                <button class="add-btn" data-id="${item.id}">+ Adicionar</button>
            </div>
        `;
        highlightsGrid.appendChild(card);
    });

    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = Number(btn.getAttribute('data-id'));
            const selected = highlights.find(h => h.id === id);
            if (selected) addItemToCart(selected, btn);
        });
    });
}

updateCartBadge();
renderHighlights();