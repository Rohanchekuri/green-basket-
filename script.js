let cartItems = [];

// Load products from the backend
async function loadProducts() {
  const res = await fetch('/api/products');
  const products = await res.json();

  const productList = document.getElementById('product-list');
  productList.innerHTML = '';

  products.forEach((product) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <button onclick="addToCart('${product.name}')">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Add item to cart
function addToCart(item) {
  cartItems.push(item);
  updateCart();
}

function updateCart() {
  const cart = document.getElementById('cart');
  cart.innerHTML = '';
  cartItems.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    cart.appendChild(li);
  });
}

// Load products on page load
loadProducts();
