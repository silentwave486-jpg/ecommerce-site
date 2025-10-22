// Add item to cart
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to cart`);
}

// Display cart items
function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartList = document.getElementById("cartItems");
  let total = 0;
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = "<li>Your cart is empty.</li>";
  } else {
    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      const li = document.createElement("li");
      li.innerHTML = `
        <div class="item-info">
          <strong>${item.name}</strong><br>
          KES ${item.price} × ${item.quantity} = KES ${item.price * item.quantity}
        </div>
        <div class="controls">
          <button onclick="increaseQuantity(${index})">+</button>
          <button onclick="decreaseQuantity(${index})">−</button>
          <button onclick="removeItem(${index})">Remove</button>
        </div>
      `;
      cartList.appendChild(li);
    });
  }

  const totalElement = document.getElementById("total");
  if (totalElement) totalElement.textContent = total;

  localStorage.setItem("cart", JSON.stringify(cart));
}

// Increase item quantity
function increaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart[index].quantity += 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Decrease item quantity
function decreaseQuantity(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index].quantity > 1) {
    cart[index].quantity -= 1;
  } else {
    cart.splice(index, 1);
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Remove item completely
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Prepare checkout data
function prepareCheckout() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const totalElement = document.getElementById("checkoutTotal");
  const orderInput = document.getElementById("orderData");

  if (totalElement) totalElement.textContent = total;
  if (orderInput) orderInput.value = JSON.stringify(cart);
}