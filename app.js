const products = [
  { 
    id: 1, name: "Walnut End-Grain Cutting Board", species: "Black Walnut", price: 125.00, dimensions: "18\" x 12\" x 1.5\"", desc: "A heavy, durable board with stunning grain patterns.",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4a3728"/><stop offset="100%" stop-color="#2d1e14"/></linearGradient><pattern id="grain1" width="100" height="20" patternUnits="userSpaceOnUse"><path d="M0 10 Q 50 0, 100 10 T 200 10" stroke="#3d2b1f" fill="none" stroke-width="1"/></pattern></defs><rect width="200" height="150" fill="url(#g1)"/><rect width="200" height="150" fill="url(#grain1)" opacity="0.4"/><path d="M0 20 Q 100 40, 200 20 M0 60 Q 100 80, 200 60 M0 100 Q 100 120, 200 100" stroke="#3d2b1f" fill="none" opacity="0.5"/></svg>`
  },
  { 
    id: 2, name: "Live-Edge Black Walnut Dining Table", species: "Black Walnut", price: 2450.00, dimensions: "72\" x 36\" x 30\"", desc: "The centerpiece of any dining room, showcasing natural edges.",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#3d2b1f"/><stop offset="100%" stop-color="#1a0f0a"/></linearGradient></defs><rect width="200" height="40" y="50" fill="url(#g2)"/><path d="M0 50 Q 20 45, 40 50 T 80 50 T 120 50 T 160 50 T 200 50" stroke="#2d1e14" fill="none" stroke-width="3"/><rect x="40" y="90" width="10" height="50" fill="#2d1e14"/><rect x="150" y="90" width="10" height="50" fill="#2d1e14"/></svg>`
  },
  { 
    id: 3, name: "Dovetail Maple Jewelry Box", species: "Hard Maple", price: 85.00, dimensions: "10\" x 6\" x 4\"", desc: "Exquisite dovetail joinery with a smooth satin finish.",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e8dcc0"/><stop offset="100%" stop-color="#c5b386"/></linearGradient></defs><rect width="120" height="80" x="40" y="35" fill="url(#g3)" stroke="#a8966d" stroke-width="2"/><path d="M40 35 L60 45 M40 45 L60 35 M140 35 L160 45 M140 45 L160 35" stroke="#a8966d" stroke-width="1"/></svg>`
  },
  { 
    id: 4, name: "White Oak Bookshelf", species: "White Oak", price: 550.00, dimensions: "36\" x 12\" x 72\"", desc: "Minimalist design with timeless strength.",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#d9c5a0"/><stop offset="100%" stop-color="#b8a078"/></linearGradient></defs><rect width="100" height="140" x="50" y="5" fill="url(#g4)"/><rect width="100" height="10" y="35" x="50" fill="#b8a078"/><rect width="100" height="10" y="70" x="50" fill="#b8a078"/><rect width="100" height="10" y="105" x="50" fill="#b8a078"/></svg>`
  },
  { 
    id: 5, name: "Cherry Wood Pour-Over Stand", species: "Black Cherry", price: 45.00, dimensions: "8\" x 8\" x 10\"", desc: "Elevate your morning ritual with handcrafted elegance.",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g5" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#8b4513"/><stop offset="100%" stop-color="#5d2e0a"/></linearGradient></defs><circle cx="100" cy="60" r="30" fill="url(#g5)"/><path d="M100 90 L80 140 M100 90 L120 140" stroke="#5d2e0a" stroke-width="5"/></svg>`
  },
  { 
    id: 6, name: "Ash Wood Desk Organizer", species: "White Ash", price: 65.00, dimensions: "12\" x 8\" x 5\"", desc: "Keep your workspace organized with natural textures.",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g6" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e5e4e2"/><stop offset="100%" stop-color="#d1d0ce"/></linearGradient></defs><rect width="140" height="60" x="30" y="45" fill="url(#g6)" stroke="#b0b0b0"/><rect width="120" height="40" x="40" y="55" fill="rgba(0,0,0,0.05)"/></svg>`
  },
  { 
    id: 7, name: "Cedar Outdoor Bench", species: "Western Red Cedar", price: 320.00, dimensions: "48\" x 15\" x 18\"", desc: "Weather-resistant beauty for your garden or patio.",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g7" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#a0522d"/><stop offset="100%" stop-color="#8b4513"/></linearGradient></defs><rect width="160" height="20" x="20" y="70" fill="url(#g7)"/><rect width="15" height="40" x="30" y="70" fill="#8b4513"/><rect width="15" height="40" x="155" y="70" fill="#8b4513"/></svg>`
  },
  { 
    id: 8, name: "Mahogany Chess Set", species: "African Mahogany", price: 195.00, dimensions: "16\" x 16\" x 3\"", desc: "A masterpiece of strategy and craftsmanship.",
    svg: `<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g8" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4e2c23"/><stop offset="100%" stop-color="#2a1814"/></linearGradient></defs><rect width="120" height="120" x="40" y="15" fill="url(#g8)"/><path d="M40 15 H160 V135 H40 Z" stroke="#ffffff" opacity="0.1"/><path d="M40 45 H160 M40 75 H160 M40 105 H160" stroke="#ffffff" opacity="0.1"/></svg>`
  }
];

let cart = JSON.parse(localStorage.getItem('timber_cart')) || [];

function init() {
  renderProducts();
  updateCartUI();
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDrawers();
  });
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div style="width:100%; height:250px; border-radius:8px; margin-bottom:1rem; overflow:hidden; background:#1a1a1a;">
        ${p.svg}
      </div>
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

// Fix: Close cart when clicking overlay
document.getElementById('drawer-overlay').addEventListener('click', closeAllDrawers);

window.onload = init;
