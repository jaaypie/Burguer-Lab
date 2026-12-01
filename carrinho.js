const cartItemsList = document.getElementById('cart-items-list');
const cartTotalEl = document.getElementById('cart-total');
const checkoutArea = document.getElementById('checkout-area');
const clearCartBtn = document.getElementById('clear-cart-btn');
const paymentSelect = document.getElementById('payment-method');
const changeGroup = document.getElementById('change-group');
const orderForm = document.getElementById('order-form');
const orderSuccess = document.getElementById('order-success');
const orderSummaryMsg = document.getElementById('order-summary-msg');

const STORAGE_KEY = 'burguerLabCart';

function getCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function saveCart(cartData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartData));
    renderCart();
}

function formatBRL(value) {
    const num = Number(value) || 0;
    return `R$ ${num.toFixed(2).replace('.', ',')}`;
}

function renderCart() {
    const cart = getCart();
    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div class="empty-cart">
                <p>Seu carrinho está vazio no momento.</p>
                <a href="cardapio.html" class="btn-primary">Escolher Lanches</a>
            </div>
        `;
        checkoutArea.style.display = 'none';
        return;
    }

    checkoutArea.style.display = 'block';
    let total = 0;

    cart.forEach((item, index) => {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 1;
        const subtotal = price * quantity;
        total += subtotal;

        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');
        itemDiv.innerHTML = `
            <div class="item-info">
                <img src="${item.imgSrc || ''}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p class="unit-price">${formatBRL(price)} cada</p>
                </div>
            </div>

            <div class="item-controls">
                <button type="button" class="qty-btn" data-action="decrease" data-index="${index}">-</button>
                <span class="qty-number">${quantity}</span>
                <button type="button" class="qty-btn" data-action="increase" data-index="${index}">+</button>
                <span class="item-subtotal">${formatBRL(subtotal)}</span>
                <button type="button" class="remove-btn" data-action="remove" data-index="${index}">✕</button>
            </div>
        `;
        cartItemsList.appendChild(itemDiv);
    });

    cartTotalEl.textContent = formatBRL(total);
}

// Botões de +, - e remover item
cartItemsList.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const action = button.getAttribute('data-action');
    const index = Number(button.getAttribute('data-index'));
    const cart = getCart();

    if (!cart[index]) return;

    if (action === 'increase') {
        cart[index].quantity += 1;
    } else if (action === 'decrease') {
        cart[index].quantity -= 1;
        if (cart[index].quantity <= 0) cart.splice(index, 1);
    } else if (action === 'remove') {
        cart.splice(index, 1);
    }

    saveCart(cart);
});

// Esvaziar carrinho
clearCartBtn.addEventListener('click', () => {
    saveCart([]);
});

// Mostra o campo "Troco para quanto?" se escolher Dinheiro
paymentSelect.addEventListener('change', () => {
    changeGroup.style.display = paymentSelect.value === 'Dinheiro' ? 'flex' : 'none';
});

// Finalizar pedido
orderForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('customer-name').value;
    const address = document.getElementById('customer-address').value;
    const payment = paymentSelect.value;
    const totalText = cartTotalEl.textContent;

    // Limpa o carrinho após confirmar
    localStorage.removeItem(STORAGE_KEY);
    cartItemsList.innerHTML = '';
    checkoutArea.style.display = 'none';

    orderSummaryMsg.innerHTML = `
        Obrigado, <strong>${name}</strong>!<br>
        Seu pedido no valor de <strong>${totalText}</strong> (${payment}) já entrou em preparo e será entregue em:<br>
        <em>${address}</em>
    `;
    orderSuccess.style.display = 'block';
});

renderCart();