const cartContainer = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
const clearCartBtn = document.getElementById("clear-cart");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartDisplay() {
  cartContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML =
      '<h5 class="text-center text-muted">Your cart is empty 🪴</h5>';
  }

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const col = document.createElement("div");
    col.className =
      "col-12 d-flex align-items-center border p-2 bg-white rounded shadow-sm";

    col.innerHTML = `
      <img src="${item.image}" alt="${item.title}" width="80" class="me-3">
      <div class="flex-grow-1">
        <h6>${item.title}</h6>
        <p class="text-muted mb-1">Rs ${item.price}</p>
        <div>
          <button class="btn btn-sm btn-outline-secondary decrease">-</button>
          <span class="mx-2">${item.quantity}</span>
          <button class="btn btn-sm btn-outline-secondary increase">+</button>
          <button class="btn btn-sm btn-danger float-end remove">Remove</button>
        </div>
      </div>
    `;

    // Quantity controls
    col.querySelector(".increase").addEventListener("click", () => {
      item.quantity++;
      saveCart();
    });

    col.querySelector(".decrease").addEventListener("click", () => {
      if (item.quantity > 1) item.quantity--;
      else cart.splice(index, 1);
      saveCart();
    });

    col.querySelector(".remove").addEventListener("click", () => {
      cart.splice(index, 1);
      saveCart();
    });

    cartContainer.appendChild(col);
  });

  totalElement.textContent = total;
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartDisplay();
}

// 🧹 Clear Cart Button
clearCartBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is already empty!");
    return;
  }

  if (confirm("Are you sure you want to clear your cart?")) {
    cart = [];
    localStorage.removeItem("cart");
    updateCartDisplay();
  }
});

updateCartDisplay();
