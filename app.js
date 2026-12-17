const products = [
  {id:1,name:"Wireless Headphones",category:"Electronics",price:1499,emoji:"🎧",rating:"4.8",bg:"#eeeaff",tag:"BESTSELLER"},
  {id:2,name:"Classic Sneakers",category:"Fashion",price:2199,emoji:"👟",rating:"4.7",bg:"#fff0e7",tag:"POPULAR"},
  {id:3,name:"Smart Watch",category:"Electronics",price:1899,emoji:"⌚",rating:"4.6",bg:"#e8f3f2",tag:"NEW"},
  {id:4,name:"Everyday Backpack",category:"Accessories",price:999,emoji:"🎒",rating:"4.5",bg:"#f8eaf0",tag:""},
  {id:5,name:"Ceramic Coffee Mug",category:"Home",price:349,emoji:"☕",rating:"4.8",bg:"#f7f0e5",tag:""},
  {id:6,name:"Sunglasses",category:"Accessories",price:699,emoji:"🕶️",rating:"4.4",bg:"#eaf0fa",tag:"TRENDING"},
  {id:7,name:"Desk Lamp",category:"Home",price:849,emoji:"💡",rating:"4.6",bg:"#fff5dc",tag:""},
  {id:8,name:"Cotton T-Shirt",category:"Fashion",price:599,emoji:"👕",rating:"4.5",bg:"#eaf2e8",tag:""}
];
const money = n => "₹" + n.toLocaleString("en-IN");
let cart = JSON.parse(localStorage.getItem("shopease-cart") || "[]");
let activeCategory = "All";
let searchTerm = "";

const grid = document.getElementById("productGrid");
const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function saveCart() {
  localStorage.setItem("shopease-cart", JSON.stringify(cart));
  renderCart();
}
function renderProducts() {
  const filtered = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(searchTerm) || p.category.toLowerCase().includes(searchTerm))
  );
  document.getElementById("resultCount").textContent = `${filtered.length} products`;
  document.getElementById("emptyState").hidden = filtered.length !== 0;
  grid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-visual" style="background:${p.bg}">
        ${p.tag ? `<span class="label">${p.tag}</span>` : ""}
        <span role="img" aria-label="${p.name}">${p.emoji}</span>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3>${p.name}</h3>
        <span class="rating">★ ${p.rating} <span style="color:#999"> · Customer rating</span></span>
        <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">＋ Add</button></div>
      </div>
    </article>`).join("");
}
function addToCart(id) {
  const item = cart.find(x => x.id === id);
  if (item) item.qty++;
  else cart.push({id,qty:1});
  saveCart();
  showToast("Added to your cart");
}
function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart();
}
function renderCart() {
  const count = cart.reduce((sum,x) => sum + x.qty, 0);
  const total = cart.reduce((sum,x) => sum + products.find(p => p.id === x.id).price*x.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
  const container = document.getElementById("cartItems");
  if (!cart.length) {
    container.innerHTML = '<div class="cart-empty"><div style="font-size:42px">🛒</div><p>Your cart is empty.</p><small>Add something you love!</small></div>';
    return;
  }
  container.innerHTML = cart.map(x => {
    const p = products.find(p => p.id === x.id);
    return `<div class="cart-row">
      <div class="cart-emoji" style="background:${p.bg}">${p.emoji}</div>
      <div><h4>${p.name}</h4><small>${money(p.price)} each</small>
        <div class="qty"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><b>${x.qty}</b><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">＋</button></div>
      </div>
      <div style="text-align:right"><b>${money(p.price*x.qty)}</b><br><button class="remove" data-remove="${p.id}">Remove</button></div>
    </div>`;
  }).join("");
}
function openCart() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden","false");
  overlay.hidden = false;
}
function closeCart() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden","true");
  overlay.hidden = true;
}
grid.addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
document.getElementById("cartItems").addEventListener("click", e => {
  const qty = e.target.closest("[data-qty]");
  const remove = e.target.closest("[data-remove]");
  if (qty) changeQty(Number(qty.dataset.qty), Number(qty.dataset.delta));
  if (remove) { cart = cart.filter(x => x.id !== Number(remove.dataset.remove)); saveCart(); }
});
document.getElementById("categoryFilters").addEventListener("click", e => {
  const button = e.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input", e => {
  searchTerm = e.target.value.trim().toLowerCase();
  renderProducts();
});
document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) { showToast("Your cart is empty"); return; }
  const total = cart.reduce((sum,x) => sum + products.find(p => p.id === x.id).price*x.qty, 0);
  alert(`Thank you for trying ShopEase!\\n\\nDemo order total: ${money(total)}\\nNo payment has been taken.`);
  cart = [];
  saveCart();
  closeCart();
  showToast("Demo order placed successfully");
});
document.getElementById("year").textContent = new Date().getFullYear();

let installPrompt;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  installBtn.hidden = false;
});
installBtn.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installBtn.hidden = true;
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(() => console.log("ShopEase service worker registered"))
      .catch(error => console.error("Service worker registration failed:", error));
  });
}
renderProducts();
renderCart();
