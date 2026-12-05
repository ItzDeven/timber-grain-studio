const products = [
  { id: 1, name: "Walnut End-Grain Cutting Board", species: "Black Walnut", price: 125.00, dimensions: "18\" x 12\" x 1.5\"", img: "https://images.unsplash.com/photo-1606791775433-0d39f4c7e0a3?auto=format&fit=crop&q=80&w=600", desc: "A heavy, durable board with stunning grain patterns." },
  { id: 2, name: "Live-Edge Black Walnut Dining Table", species: "Black Walnut", price: 2450.00, dimensions: "72\" x 36\" x 30\"", img: "https://images.unsplash.com/photo-1533090189127-a12b9290d21b?auto=format&fit=crop&q=80&w=600", desc: "The centerpiece of any dining room, showcasing natural edges." },
  { id: 3, name: "Dovetail Maple Jewelry Box", species: "Hard Maple", price: 85.00, dimensions: "10\" x 6\" x 4\"", img: "https://images.unsplash.com/photo-1582555162733-9f0e0b3d0a0c?auto=format&fit=crop&q=80&w=600", desc: "Exquisite dovetail joinery with a smooth satin finish." },
  { id: 4, name: "White Oak Bookshelf", species: "White Oak", price: 550.00, dimensions: "36\" x 12\" x 72\"", img: "https://images.unsplash.com/photo-1594620300565-da8e2d73f1a7?auto=format&fit=crop&q=80&w=600", desc: "Minimalist design with timeless strength." },
  { id: 5, name: "Cherry Wood Pour-Over Stand", species: "Black Cherry", price: 45.00, dimensions: "8\" x 8\" x 10\"", img: "https://images.unsplash.com/photo-1544787210-2c9c63b8f8d9?auto=format&fit=crop&q=80&w=600", desc: "Elevate your morning ritual with handcrafted elegance." },
  { id: 6, name: "Ash Wood Desk Organizer", species: "White Ash", price: 65.00, dimensions: "12\" x 8\" x 5\"", img: "https://images.unsplash.com/photo-1516962132610-f4a29d8e7c63?auto=format&fit=crop&q=80&w=600", desc: "Keep your workspace organized with natural textures." },
  { id: 7, name: "Cedar Outdoor Bench", species: "Western Red Cedar", price: 320.00, dimensions: "48\" x 15\" x 18\"", img: "https://images.unsplash.com/photo-1592150660576-2f3e6d6a3c3b?auto=format&fit=crop&q=80&w=600", desc: "Weather-resistant beauty for your garden or patio." },
  { id: 8, name: "Mahogany Chess Set", species: "African Mahogany", price: 195.00, dimensions: "16\" x 16\" x 3\"", img: "https://images.unsplash.com/photo-1529402477489-5b451bd2744c?auto=format&fit=crop&q=80&w=600", desc: "A masterpiece of strategy and craftsmanship." }
];

let cart = JSON.parse(localStorage.getItem('timber_cart')) || [];

function init() {
  renderProducts();
  updateCartUI();
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}" style="width:100%; height:250px; object-fit:cover; border-radius:8px; margin-bottom:1rem;">
      <span class="badge">${p.species}</span>
      <h3>${p.name}</h3>
      <p style="font-size: 0.85rem; margin-bottom: 1rem;">${p.dimensions}</p>
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-weight: 600; color: var(--accent);">$${p.price.toFixed(2)}</span>
        <div>
          <button class="btn btn-outline" onclick="openModal(${p.id})" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;">Specs</button>
          <button class="btn" onclick="addToCart(${p.id})" style="padding: 0.4rem 0.8rem; font-size: 0.75rem;">Add</button>
        </div>
      </div>
    </div>
  `).join('');
}

function openModal(id) {
  const p = products.find(x => x.id === id);
  document.getElementById('modal-title').innerText = p.name;
  document.getElementById('modal-desc').innerText = p.desc;
  document.getElementById('modal-specs').innerHTML = `
    <div style="display: flex; justify-content: space-between;"><span>Species:</span> <span>${p.species}</span></div>
    <div style="display: flex; justify-content: space-between;"><span>Dimensions:</span> <span>${p.dimensions}</span></div>
    <div style="display: flex; justify-content: space-between;"><span>Price:</span> <span>$${p.price.toFixed(2)}</span></div>
  `;
  document.getElementById('spec-modal').classList.add('active');
}

function closeModal() {
  document.getElementById('spec-modal').classList.remove('active');
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  cart.push(p);
  updateCartUI();
  toggleCart();
}

function toggleCart() {
  document.getElementById('cart-drawer').classList.toggle('active');
}

function updateCartUI() {
  localStorage.setItem('timber_cart', JSON.stringify(cart));
  const count = document.getElementById('cart-count');
  const itemsContainer = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('cart-subtotal');

  count.innerText = cart.length;
  
  if (cart.length === 0) {
    itemsContainer.innerHTML = '<p style="text-align:center; padding: 2rem 0;">Your cart is empty.</p>';
    subtotalEl.innerText = '$0.00';
    return;
  }

  let subtotal = 0;
  itemsContainer.innerHTML = cart.map((item, index) => {
    subtotal += item.price;
    return `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
        <div>
          <div style="font-weight: 600; font-size: 0.9rem;">${item.name}</div>
          <div style="font-size: 0.8rem; color: var(--muted);">$${item.price.toFixed(2)}</div>
        </div>
        <button onclick="removeFromCart(${index})" style="background: none; border: none; color: #ff4d4d; cursor: pointer;">Remove</button>
      </div>
    `;
  }).join('');

  subtotalEl.innerText = `$${subtotal.toFixed(2)}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function openDrawer(id) {
  document.getElementById('drawer-overlay').classList.add('active');
  const drawer = document.getElementById(id);
  if (drawer) {
    drawer.classList.add('active');
  }
}

function closeAllDrawers() {
  document.getElementById('drawer-overlay').classList.remove('active');
  document.querySelectorAll('.drawer').forEach(d => d.classList.remove('active'));
  document.getElementById('cart-drawer').classList.remove('active');
  closeModal();
}

window.onload = init;
