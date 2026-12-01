const bebidasGrid = document.getElementById('bebidas-grid');
const tabButtons = document.querySelectorAll('.tab-btn');
const cartCount = document.getElementById('cart-count');

const bebidas = [
    {
        id: 201,
        type: 'refrigerantes',
        tag: 'Lata 350ml',
        name: 'COCA-COLA ORIGINAL',
        description: 'Lata 350ml super gelada para acompanhar seu burger artesanal.',
        price: 6.90,
        imgSrc: './img/Cocacola-removebg-preview.png'
    },
    {
        id: 202,
        type: 'refrigerantes',
        tag: 'Lata 350ml',
        name: 'COCA-COLA ZERO',
        description: 'Lata 350ml sem açúcar, trincando de gelada.',
        price: 6.90,
        imgSrc: './img/Cocacola-zero-removebg-preview.png'
    },
    {
        id: 203,
        type: 'refrigerantes',
        tag: 'Lata 350ml',
        name: 'FANTA LARANJA',
        description: 'Refrigerante sabor laranja gelado em lata de 350ml.',
        price: 6.50,
        imgSrc: './img/Fanta-laranja-removebg-preview.png'
    },
    {
        id: 204,
        type: 'refrigerantes',
        tag: 'Lata 350ml',
        name: 'FANTA UVA',
        description: 'Refrigerante sabor uva gelado em lata de 350ml.',
        price: 6.50,
        imgSrc: './img/Fanta-uva-removebg-preview.png'
    },
    {
        id: 205,
        type: 'refrigerantes',
        tag: 'Lata 350ml',
        name: 'SPRITE LIMÃO',
        description: 'Refrescante refrigerante de limão gelado em lata de 350ml.',
        price: 6.50,
        imgSrc: './img/Sprite-removebg-preview.png'
    },
    {
        id: 206,
        type: 'refrigerantes',
        tag: 'Lata 350ml',
        name: 'GUARANÁ ANTARCTICA',
        description: 'O clássico guaraná brasileiro gelado em lata de 350ml.',
        price: 6.50,
        imgSrc: './img/Guarana-antartica-removebg-preview.png',
    },
    {
        id: 207,
        type: 'acai',
        tag: 'Garrafa 500ml',
        name: 'AÇAÍ NA GARRAFA LAB',
        description: 'Açaí cremoso batido na hora com xarope de guaraná natural, pronto para beber (500ml).',
        price: 16.90,
        imgSrc: './img/açai-removebg-preview.png'
    },
    {
        id: 208,
        type: 'milkshakes',
        tag: 'Cremoso 500ml',
        name: 'MILKSHAKE DE CHOCOLATE',
        description: 'Sorvete artesanal de chocolate belga batido com calda intensa de cacau e chantilly.',
        price: 19.90,
        imgSrc: './img/Milkshake-chocolate-removebg-preview.png'
    },
    {
        id: 209,
        type: 'milkshakes',
        tag: 'Cremoso 500ml',
        name: 'MILKSHAKE DE MORANGO',
        description: 'Sorvete cremoso de morango com pedaços da fruta, calda artesanal e chantilly.',
        price: 19.90,
        imgSrc: './img/Milkshake-de-morango-removebg-preview.png'
    }
];

let cart = JSON.parse(localStorage.getItem('burguerLabCart')) || [];

function updateCartBadge() {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function renderBebidas(typeFilter = 'todos') {
    bebidasGrid.innerHTML = '';

    const filtered = typeFilter === 'todos'
        ? bebidas
        : bebidas.filter(item => item.type === typeFilter);

    filtered.forEach(bebida => {
        const card = document.createElement('div');
        card.classList.add('menu-card');
        card.innerHTML = `
            <div>
                <span class="card-tag">${bebida.tag}</span>
                <div class="card-img">
                    <img src="${bebida.imgSrc}" alt="${bebida.name}">
                </div>
                <h3 class="card-title">${bebida.name}</h3>
                <p class="card-desc">${bebida.description}</p>
            </div>
            <div class="card-footer">
                <span class="card-price">R$ ${bebida.price.toFixed(2).replace('.', ',')}</span>
                <button class="add-btn" data-id="${bebida.id}">+ Adicionar</button>
            </div>
        `;
        bebidasGrid.appendChild(card);
    });

    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = Number(btn.getAttribute('data-id'));
            addBebidaToCart(id, btn);
        });
    });
}

function addBebidaToCart(bebidaId, buttonEl) {
    const bebida = bebidas.find(b => b.id === bebidaId);
    if (!bebida) return;

    const existingItem = cart.find(item => item.name === bebida.name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: bebida.name,
            price: bebida.price,
            imgSrc: bebida.imgSrc,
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
        renderBebidas(btn.getAttribute('data-type'));
    });
});

updateCartBadge();
renderBebidas('todos');