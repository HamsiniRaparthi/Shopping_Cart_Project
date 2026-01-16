/* ---------------- PRODUCTS ---------------- */

const products = [
  {
    name: "Carton of Cherries",
    price: 4,
    quantity: 0,
    productId: 100,
    image: "images/cherry.jpg"
  },
  {
    name: "Carton of Strawberries",
    price: 5,
    quantity: 0,
    productId: 102,
    image: "images/strawberry.jpg"
  },
  {
    name: "Bag of Oranges",
    price: 10,
    quantity: 0,
    productId: 101,
    image: "images/orange.jpg"
  }
];

/* ---------------- CART ---------------- */

let cart = [];

/* ---------------- CART FUNCTIONS ---------------- */

function addProductToCart(productId) {
  const product = products.find(function (item) {
    return item.productId === productId;
  });

  const cartItem = cart.find(function (item) {
    return item.productId === productId;
  });

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }
}

function increaseQuantity(productId) {
  const product = products.find(function (item) {
    return item.productId === productId;
  });

  if (product) {
    product.quantity += 1;
  }
}

function decreaseQuantity(productId) {
  const product = products.find(function (item) {
    return item.productId === productId;
  });

  if (product) {
    product.quantity -= 1;

    if (product.quantity === 0) {
      removeProductFromCart(productId);
    }
  }
}

function removeProductFromCart(productId) {
  const product = products.find(function (item) {
    return item.productId === productId;
  });

  if (product) {
    product.quantity = 0;
  }

  const index = cart.findIndex(function (item) {
    return item.productId === productId;
  });

  if (index !== -1) {
    cart.splice(index, 1);
  }
}

function emptyCart() {
  cart.forEach(function (product) {
    product.quantity = 0;
  });
  cart = [];
}

/* ---------------- CHECKOUT ---------------- */

/* Global variable required by reviewer */
let totalPaid = 0;

function cartTotal() {
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].quantity;
  }

  return total;
}

function pay(amount) {
  totalPaid += amount;

  const balance = totalPaid - cartTotal();

  if (balance >= 0) {
    // payment complete → reset for next customer
    totalPaid = 0;
    emptyCart();
  }

  return balance;
}

/* ---------------- EXPORTS FOR TESTING ---------------- */

if (typeof module !== "undefined") {
  module.exports = {
    products,
    cart,
    addProductToCart,
    increaseQuantity,
    decreaseQuantity,
    removeProductFromCart,
    cartTotal,
    pay,
    emptyCart
  };
}
