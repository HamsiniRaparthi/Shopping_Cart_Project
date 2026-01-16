/* ---------------- FRONT-END UI LOGIC ---------------- */

const currencySymbol = '$';

/* ---------------- DRAW PRODUCTS ---------------- */

function drawProducts() {
    const productList = document.querySelector('.products');
    if (!productList) return;

    let productItems = '';

    products.forEach((product) => {
        productItems += `
        <div class="product">
            <h3>${product.name}</h3>
            <p>price: ${currencySymbol}${product.price}</p>
            <img src="${product.image}" alt="${product.name}">
            <button class="add-to-cart" data-id="${product.productId}">
                ADD TO CART
            </button>
        </div>
        `;
    });

    productList.innerHTML = productItems;
}

/* ---------------- DRAW CART ---------------- */

function drawCart() {
    const cartList = document.querySelector('.cart');
    if (!cartList) return;

    let cartItems = '';

    if (cart.length === 0) {
        cartItems = '<p>Cart is empty</p>';
    } else {
        cart.forEach((product) => {
            cartItems += `
            <div class="cart-item">
                <div class="item-info">
                    <h3>${product.name}</h3>
                    <p>price: ${currencySymbol}${product.price}</p>
                    <p>quantity: ${product.quantity}</p>
                    <p>total: ${currencySymbol}${product.price * product.quantity}</p>
                </div>

                <div class="item-actions">
                    <button class="qup" data-id="${product.productId}">+</button>
                    <button class="qdown" data-id="${product.productId}">-</button>
                    <button class="remove" data-id="${product.productId}">
                        REMOVE
                    </button>
                </div>
            </div>
            `;
        });
    }

    cartList.innerHTML = cartItems;
    drawCheckout();
}

/* ---------------- DRAW CHECKOUT ---------------- */

function drawCheckout() {
    const checkout = document.querySelector('.cart-total');
    if (!checkout) return;

    checkout.innerHTML =
        `Cart Total: ${currencySymbol}${cartTotal()}`;
}

/* ---------------- INITIAL DRAW ---------------- */

drawProducts();
drawCart();

/* ---------------- PRODUCT EVENTS ---------------- */

const productContainer = document.querySelector('.products');

if (productContainer) {
    productContainer.addEventListener('click', function (e) {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.dataset.id);
            addProductToCart(productId);
            drawCart();
        }
    });
}

/* ---------------- CART EVENTS ---------------- */

const cartContainer = document.querySelector('.cart');

if (cartContainer) {
    cartContainer.addEventListener('click', function (e) {
        const productId = parseInt(e.target.dataset.id);

        if (e.target.classList.contains('qup')) {
            increaseQuantity(productId);
            drawCart();
        }

        if (e.target.classList.contains('qdown')) {
            decreaseQuantity(productId);
            drawCart();
        }

        if (e.target.classList.contains('remove')) {
            removeProductFromCart(productId);
            drawCart();
        }
    });
}

/* ---------------- PAYMENT ---------------- */

const payBtn = document.querySelector('.pay');

if (payBtn) {
    payBtn.addEventListener('click', function (e) {
        e.preventDefault();

        // ❗ Prevent payment if cart total is 0
        if (cartTotal() === 0) {
            return;
        }

        const cashInput = document.querySelector('.received');
        const summary = document.querySelector('.pay-summary');

        if (!cashInput || !summary) return;

        const amount = parseFloat(cashInput.value);
        if (isNaN(amount)) return;

        const result = pay(amount);

        let receiptHTML = '';
        receiptHTML += `<p>Cash Received: ${currencySymbol}${amount}</p>`;

        if (result < 0) {
            receiptHTML += `
                <p>Remaining Balance: ${currencySymbol}${Math.abs(result)}</p>
                <p>Please pay additional amount.</p>
            `;
        } else {
            receiptHTML += `
                <p>Cash Returned: ${currencySymbol}${result}</p>
                <p>Thank you!</p>
            `;
        }

        receiptHTML += `<hr>`;
        summary.innerHTML += receiptHTML;

        cashInput.value = '';
        drawCart();
    });
}

/* ---------------- EMPTY CART ---------------- */

const emptyBtn = document.querySelector('.empty-btn');

if (emptyBtn) {
    emptyBtn.addEventListener('click', function () {
        emptyCart();
        drawCart();

        const summary = document.querySelector('.pay-summary');
        if (summary) summary.innerHTML = '';
    });
}
