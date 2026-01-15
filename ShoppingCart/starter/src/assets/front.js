const currencySymbol = '$';


function drawProducts() {
    const productList = document.querySelector('.products');
    let productItems = '';
    products.forEach((product) => {
        productItems += `
        <div class="product">
            <h3>${product.name}</h3>
            <p>price: ${currencySymbol}${product.price}</p>
            <img src="${product.image}" alt="${product.name}" />
            <button class="add-to-cart" data-id="${product.productId}">ADD TO CART</button>
        </div>
        `;
    });
    
    if (products.length > 0 && productList) {
        productList.innerHTML = productItems;
    }
}


function drawCart() {
    const cartList = document.querySelector('.cart');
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
                    <p>total: ${currencySymbol}${product.quantity * product.price}</p>
                </div>
                <div class="item-actions">
                    <button class="qup" data-id="${product.productId}">+</button>
                    <button class="qdown" data-id="${product.productId}">-</button>
                    <button class="remove" data-id="${product.productId}">REMOVE</button>
                </div>
            </div>
            `;
        });
    }
    if (cartList) {
        cartList.innerHTML = cartItems;
    }
    drawCheckout();
}


function drawCheckout() {
    const checkout = document.querySelector('.cart-total');
    if (checkout) {
        checkout.innerHTML = 'Cart Total: ' + currencySymbol + cartTotal();
    }
}


drawProducts();
drawCart();


const productContainer = document.querySelector('.products');
if (productContainer) {
    productContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = parseInt(e.target.dataset.id);
            addProductToCart(productId);
            drawCart();
        }
    });
}


const cartContainer = document.querySelector('.cart');
if (cartContainer) {
    cartContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('qup')) {
            const productId = parseInt(e.target.dataset.id);
            increaseQuantity(productId);
            drawCart();
        } else if (e.target.classList.contains('qdown')) {
            const productId = parseInt(e.target.dataset.id);
            decreaseQuantity(productId);
            drawCart();
        } else if (e.target.classList.contains('remove')) {
            const productId = parseInt(e.target.dataset.id);
            removeProductFromCart(productId);
            drawCart();
        }
    });
}


const payBtn = document.querySelector('.pay');
if (payBtn) {
    payBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const cashInput = document.querySelector('.received');
        const summary = document.querySelector('.pay-summary');
        
        if (cashInput && summary) {
            const amount = parseFloat(cashInput.value);
            
           
            if (isNaN(amount)) return;

            const result = pay(amount); 
            
            let receiptHTML = '';
            
           
            receiptHTML += `<p>Cash Received: ${currencySymbol}${amount}</p>`;

      
            if (result < 0) {
                
                receiptHTML += `<p>Remaining Balance: ${result}${currencySymbol}</p>`;
                receiptHTML += `<p>Please pay additional amount.</p>`;
            } else {
               
                receiptHTML += `<p>Cash Returned: ${currencySymbol}${result}</p>`;
                receiptHTML += `<p>Thank you!</p>`;
            }
            
            receiptHTML += `<hr>`;

            
            summary.innerHTML += receiptHTML;
            
            
            cashInput.value = '';
        }
    });
}


const emptyBtn = document.querySelector('.empty-btn');
if (emptyBtn) {
    emptyBtn.addEventListener('click', () => {
        emptyCart();
        drawCart();
        
        const summary = document.querySelector('.pay-summary');
        if (summary) summary.innerHTML = ''; 
    });
}