const cart = {};
const cartEl = document.getElementById("cart");
const totalEl = document.getElementById("total");

function add(name, price) {
  if (!cart[name]) {
    cart[name] = { qty: 1, price };
  } else {
    cart[name].qty++;
  }
  render();
}

function render() {
  cartEl.innerHTML = "";
  let total = 0;

  for (const name in cart) {
    const item = cart[name];
    total += item.qty * item.price;

    const li = document.createElement("li");
    li.textContent = `${name} × ${item.qty}`;
    cartEl.appendChild(li);
  }

  totalEl.textContent = `總金額：NT$${total}`;
}
