// CART STORAGE 
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// NAVBAR 
function toggleMenu() {
  const nav = document.querySelector("header nav");
  if (nav) nav.classList.toggle("show");
}

//ADD TO CART 
function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${name} added to cart!`);
}

// CART COUNT 
function updateCartCount() {
  const count = document.getElementById("cartCount");
  if (count) count.innerText = cart.length;
}

//DISPLAY CART 
function displayCart() {
  const cartItems = document.getElementById("cartItems");
  const totalPrice = document.getElementById("totalPrice");

  if (!cartItems || !totalPrice) return;

  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    totalPrice.innerText = "";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("p");
    div.innerHTML = `
      ${item.name} — ₹${item.price}
      <button onclick="removeItem(${index})">✕</button>
    `;
    cartItems.appendChild(div);
  });

  totalPrice.innerHTML = `<strong>Total Amount: ₹${total}</strong>`;
}

// REMOVE ITEM 
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  displayCart();
}

// DOWNLOAD INVOICE 
function downloadInvoice() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const invoiceItems = document.getElementById("invoiceItems");
  const invoiceTotal = document.getElementById("invoiceTotal");
  const invoiceDate = document.getElementById("invoiceDate");

  invoiceItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td align="right">₹${item.price}</td>
    `;
    invoiceItems.appendChild(row);
  });

  invoiceTotal.innerText = "₹" + total;
  invoiceDate.innerText = new Date().toLocaleString();

  const invoice = document.getElementById("invoice");
  invoice.style.display = "block";

  html2pdf()
    .from(invoice)
    .set({
      margin: 10,
      filename: `FurryWishes_Invoice_${Date.now()}.pdf`,
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4" }
    })
    .save()
    .then(() => {
      invoice.style.display = "none";
    });
}

// CHECKOUT 
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const confirmCheckout = confirm(
    "Are you sure you want to checkout?\nYour cart will be cleared."
  );

  if (!confirmCheckout) return;

  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();
  displayCart();

  alert("Thank you for your purchase!");
}

// INITIAL LOAD 
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  displayCart();
});
