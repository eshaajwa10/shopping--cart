// Display products
function displayProducts() {
  const productList = document.getElementById("product-list");
  productList.innerHTML = "";

  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "bg-white p-4 shadow rounded";
    div.innerHTML = `
      <img src="${product.image}" class="w-full h-40 object-cover mb-2 rounded">
      <h3 class="font-bold">${product.name}</h3>
      <p>${product.description}</p>
      <p class="text-blue-600 font-bold">$${product.price}</p>
      <button onclick="addToCart(${product.id})" class="bg-blue-500 text-white px-4 py-2 mt-2 rounded">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Display cart
function displayCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "flex justify-between items-center border-b py-2";
    div.innerHTML = `
      <span>${item.name} (x${item.quantity})</span>
      <input type="number" min="1" value="${item.quantity}" 
        onchange="updateQuantity(${item.id}, this.value)" 
        class="w-16 border rounded p-1 text-center">
      <span>$${item.price * item.quantity}</span>
    `;
    cartItems.appendChild(div);
  });

  document.getElementById("cart-count").innerText = cart.length;
  document.getElementById("cart-total").innerText = calculateTotal();
}

// Update UI
function updateUI() {
  displayCart();
}

// Event Listeners
document.getElementById("clear-cart").addEventListener("click", clearCart);
document.getElementById("checkout").addEventListener("click", () => {
  alert("Checkout Successful!\nTotal: $" + calculateTotal());
  clearCart();
});

// Init
displayProducts();






function displayCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";

  cart.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `
      ${item.name} 
      <input type="number" min="1" value="${item.quantity}" onchange="updateQuantity(${item.id}, this.value)">
      = $${item.price * item.quantity}
    `;
    cartItems.appendChild(div);
  });

  document.getElementById("cart-count").innerText = cart.length;

  // Calculate total
  let total = calculateTotal();

  // Apply promo if already used
  if (appliedPromo === "ostad10") {
    total = total * 0.9;
  } else if (appliedPromo === "ostad50") {
    total = total * 0.5;
  }

  document.getElementById("cart-total").innerText = total.toFixed(2);
}

// Apply Promo
document.getElementById("apply-promo").addEventListener("click", () => {
  const code = document.getElementById("promo-code").value.trim().toLowerCase();
  const msg = document.getElementById("promo-message");

  if (appliedPromo) {
    msg.textContent = "Promo code already applied!";
    msg.style.color = "red";
    return;
  }

  if (code === "ostad10" || code === "ostad50") {
    appliedPromo = code;
    msg.textContent = `Promo applied: ${code}`;
    msg.style.color = "green";
  } else {
    msg.textContent = "Invalid Promo Code";
    msg.style.color = "red";
  }

  updateUI();
});

// Checkout
document.getElementById("checkout").addEventListener("click", () => {
  alert("Checkout Successful!\nTotal: $" + document.getElementById("cart-total").innerText);
  clearCart();
  appliedPromo = null; // reset promo after checkout
  document.getElementById("promo-message").textContent = "";
  document.getElementById("promo-code").value = "";
});
