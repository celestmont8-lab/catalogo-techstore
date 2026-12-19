/**
 * Catalogo TechStore - Script principal
 * Maneja el renderizado de productos, filtros, búsqueda, ordenamiento,
 * modal de detalle y carrito de compras.
 */

// ============================
// Datos de productos
// ============================
const PRODUCTS = [
  {
    id: 1,
    name: "Laptop ProBook 15",
    category: "laptops",
    categoryLabel: "Laptops",
    price: 899.99,
    originalPrice: 1099.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80&auto=format&fit=crop",
    description: "Laptop potente con procesador de última generación, 16GB de RAM y SSD de 512GB. Ideal para trabajo y estudio con una pantalla Full HD de 15.6 pulgadas.",
    stock: 12,
    badge: "Oferta",
    featured: true
  },
  {
    id: 2,
    name: "Smartphone Galaxy X",
    category: "smartphones",
    categoryLabel: "Smartphones",
    price: 699.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80&auto=format&fit=crop",
    description: "Smartphone con pantalla AMOLED de 6.5 pulgadas, cámara triple de 64MP y batería de larga duración. Rendimiento fluido para tu día a día.",
    stock: 18,
    badge: "Nuevo",
    featured: true
  },
  {
    id: 3,
    name: "Auriculares SoundMax",
    category: "audio",
    categoryLabel: "Audio",
    price: 149.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop",
    description: "Auriculares inalámbricos con cancelación de ruido activa, sonido de alta fidelidad y hasta 30 horas de batería. Comodidad garantizada.",
    stock: 25,
    badge: "Oferta",
    featured: true
  },
  {
    id: 4,
    name: "Smartwatch FitPro",
    category: "wearables",
    categoryLabel: "Wearables",
    price: 249.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop",
    description: "Reloj inteligente con monitoreo de salud, GPS integrado y resistencia al agua. Acompaña tu rutina de ejercicio y tu día a día.",
    stock: 10,
    badge: "Popular",
    featured: false
  },
  {
    id: 5,
    name: "Cámara Vision 4K",
    category: "accesorios",
    categoryLabel: "Accesorios",
    price: 549.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80&auto=format&fit=crop",
    description: "Cámara compacta con grabación 4K, lente de alta precisión y estabilización de imagen. Captura tus mejores momentos con calidad profesional.",
    stock: 7,
    badge: null,
    featured: false
  },
  {
    id: 6,
    name: "Tablet Air 10",
    category: "laptops",
    categoryLabel: "Laptops",
    price: 429.99,
    originalPrice: 499.99,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80&auto=format&fit=crop",
    description: "Tablet ligera con pantalla de 10 pulgadas, ideal para entretenimiento, lectura y productividad. Batería de larga duración y diseño elegante.",
    stock: 15,
    badge: "Oferta",
    featured: true
  },
  {
    id: 7,
    name: "Teclado Mecánico RGB",
    category: "accesorios",
    categoryLabel: "Accesorios",
    price: 89.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80&auto=format&fit=crop",
    description: "Teclado mecánico con iluminación RGB personalizable, switches precisos y diseño ergonómico. Perfecto para gaming y trabajo.",
    stock: 30,
    badge: null,
    featured: false
  },
  {
    id: 8,
    name: "Mouse Ergo Wireless",
    category: "accesorios",
    categoryLabel: "Accesorios",
    price: 59.99,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80&auto=format&fit=crop",
    description: "Mouse inalámbrico ergonómico con sensor de alta precisión y batería recargable. Diseñado para ofrecer comodidad durante horas de uso.",
    stock: 22,
    badge: "Nuevo",
    featured: false
  }
];

// ============================
// Estado de la aplicación
// ============================
const state = {
  category: "all",
  search: "",
  sort: "featured",
  cart: [],
  activeProduct: null,
  modalQty: 1
};

// ============================
// Utilidades
// ============================
function formatPrice(price) {
  return "$" + price.toFixed(2);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}

function getBadgeClass(badge) {
  const map = {
    "Oferta": "badge-offer",
    "Nuevo": "badge-new",
    "Popular": "badge-popular"
  };
  return map[badge] || "";
}

// ============================
// Renderizado de productos
// ============================
function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.category !== "all") {
    list = list.filter(p => p.category === state.category);
  }

  const query = state.search.trim().toLowerCase();
  if (query) {
    list = list.filter(p => {
      const haystack = `${p.name} ${p.categoryLabel} ${p.description}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  switch (state.sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "name":
      list.sort((a, b) => a.name.localeCompare(b.name, "es"));
      break;
    case "featured":
    default:
      list.sort((a, b) => {
        if (a.featured === b.featured) return a.id - b.id;
        return a.featured ? -1 : 1;
      });
      break;
  }

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const emptyState = document.getElementById("emptyState");
  const resultsCount = document.getElementById("resultsCount");
  const products = getFilteredProducts();

  resultsCount.textContent = `${products.length} producto${products.length === 1 ? "" : "s"}`;

  if (products.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = products.map(product => {
    const badgeHtml = product.badge
      ? `<span class="product-badge ${getBadgeClass(product.badge)}">${escapeHtml(product.badge)}</span>`
      : "";
    const originalPriceHtml = product.originalPrice
      ? `<span class="product-price-original">${formatPrice(product.originalPrice)}</span>`
      : "";
    const stockLabel = product.stock > 0
      ? `<span class="product-stock in-stock">En stock</span>`
      : `<span class="product-stock out-of-stock">Agotado</span>`;

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-image-wrap">
          <img 
            src="${product.image}" 
            alt="${escapeHtml(product.name)}" 
            class="product-image" 
            loading="lazy"
          >
          ${badgeHtml}
          <button class="product-quick-view" data-action="quick-view" data-id="${product.id}" aria-label="Vista rápida de ${escapeHtml(product.name)}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" stroke="currentColor" stroke-width="1.8"/>
              <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/>
            </svg>
            <span>Vista rápida</span>
          </button>
        </div>
        <div class="product-body">
          <p class="product-category">${escapeHtml(product.categoryLabel)}</p>
          <h3 class="product-name">
            <button class="product-name-btn" data-action="quick-view" data-id="${product.id}">
              ${escapeHtml(product.name)}
            </button>
          </h3>
          <p class="product-description">${escapeHtml(product.description)}</p>
          <div class="product-meta">
            <div class="product-price-wrap">
              <span class="product-price">${formatPrice(product.price)}</span>
              ${originalPriceHtml}
            </div>
            ${stockLabel}
          </div>
          <button 
            class="btn btn-primary product-add-btn" 
            data-action="add-to-cart" 
            data-id="${product.id}"
            ${product.stock === 0 ? "disabled" : ""}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 5h2l2.1 9.2a2 2 0 0 0 2 1.6h6.9a2 2 0 0 0 1.9-1.4L20 8H7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="10" cy="19" r="1.5" fill="currentColor"/>
              <circle cx="17" cy="19" r="1.5" fill="currentColor"/>
            </svg>
            <span>${product.stock === 0 ? "Agotado" : "Agregar al carrito"}</span>
          </button>
        </div>
      </article>
    `;
  }).join("");
}

// ============================
// Modal de producto
// ============================
function openProductModal(productId) {
  const product = getProductById(productId);
  if (!product) return;

  state.activeProduct = product;
  state.modalQty = 1;

  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalImage").alt = product.name;
  document.getElementById("modalCategory").textContent = product.categoryLabel;
  document.getElementById("modalTitle").textContent = product.name;
  document.getElementById("modalDescription").textContent = product.description;
  document.getElementById("modalPrice").textContent = formatPrice(product.price);

  const stockEl = document.getElementById("modalStock");
  if (product.stock > 0) {
    stockEl.textContent = `En stock (${product.stock} disponibles)`;
    stockEl.className = "modal-stock";
  } else {
    stockEl.textContent = "Agotado";
    stockEl.className = "modal-stock out";
  }

  document.getElementById("qtyValue").textContent = "1";
  const addBtn = document.getElementById("modalAddToCart");
  addBtn.disabled = product.stock === 0;
  addBtn.textContent = product.stock === 0 ? "Agotado" : "Agregar al carrito";

  const modal = document.getElementById("productModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  state.activeProduct = null;
  restoreBodyScroll();
}

function updateModalQty(delta) {
  if (!state.activeProduct) return;
  const max = Math.max(1, state.activeProduct.stock);
  state.modalQty = Math.min(max, Math.max(1, state.modalQty + delta));
  document.getElementById("qtyValue").textContent = String(state.modalQty);
}

// ============================
// Carrito
// ============================
function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product || product.stock === 0) return;

  const existing = state.cart.find(item => item.id === product.id);
  const currentQty = existing ? existing.quantity : 0;
  const allowed = Math.max(0, product.stock - currentQty);
  const toAdd = Math.min(quantity, allowed);

  if (toAdd <= 0) {
    showToast("Ya tienes la cantidad máxima disponible en el carrito.", "error");
    return;
  }

  if (existing) {
    existing.quantity += toAdd;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: toAdd
    });
  }

  renderCart();
  showToast(`${product.name} se agregó al carrito.`, "success");
  pulseCartCount();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== Number(productId));
  renderCart();
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(i => i.id === Number(productId));
  const product = getProductById(productId);
  if (!item || !product) return;

  const next = item.quantity + delta;
  if (next <= 0) {
    removeFromCart(productId);
    return;
  }
  if (next > product.stock) {
    showToast("No hay más unidades disponibles.", "error");
    return;
  }
  item.quantity = next;
  renderCart();
}

function clearCart() {
  state.cart = [];
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const countEl = document.getElementById("cartCount");
  const checkoutBtn = document.getElementById("checkoutBtn");

  countEl.textContent = String(getCartCount());
  totalEl.textContent = formatPrice(getCartTotal());
  checkoutBtn.disabled = state.cart.length === 0;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon" aria-hidden="true">
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 5h2l2.1 9.2a2 2 0 0 0 2 1.6h6.9a2 2 0 0 0 1.9-1.4L20 8H7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="10" cy="19" r="1.5" fill="currentColor"/>
            <circle cx="17" cy="19" r="1.5" fill="currentColor"/>
          </svg>
        </div>
        <p>Tu carrito está vacío</p>
        <span>Agrega productos para comenzar tu compra.</span>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-img" loading="lazy">
      <div class="cart-item-info">
        <p class="cart-item-name">${escapeHtml(item.name)}</p>
        <p class="cart-item-price">${formatPrice(item.price)}</p>
        <div class="cart-item-controls">
          <div class="cart-qty" aria-label="Cantidad de ${escapeHtml(item.name)}">
            <button class="cart-qty-btn" data-action="cart-decrease" data-id="${item.id}" aria-label="Disminuir cantidad">−</button>
            <span class="cart-qty-value">${item.quantity}</span>
            <button class="cart-qty-btn" data-action="cart-increase" data-id="${item.id}" aria-label="Aumentar cantidad">+</button>
          </div>
          <button class="cart-item-remove" data-action="cart-remove" data-id="${item.id}">Eliminar</button>
        </div>
      </div>
      <div class="cart-item-subtotal">${formatPrice(item.price * item.quantity)}</div>
    </div>
  `).join("");
}

function openCart() {
  const overlay = document.getElementById("cartOverlay");
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  const overlay = document.getElementById("cartOverlay");
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  restoreBodyScroll();
}

function restoreBodyScroll() {
  const modalOpen = document.getElementById("productModal").classList.contains("open");
  const cartOpen = document.getElementById("cartOverlay").classList.contains("open");
  document.body.style.overflow = (modalOpen || cartOpen) ? "hidden" : "";
}

function pulseCartCount() {
  const countEl = document.getElementById("cartCount");
  countEl.classList.remove("pop");
  // Force reflow to restart animation
  void countEl.offsetWidth;
  countEl.classList.add("pop");
}

// ============================
// Toast
// ============================
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  const icon = type === "success"
    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="m8 12 3 3 5-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  toast.innerHTML = `
    <span class="toast-icon">${icon}</span>
    <span class="toast-message">${escapeHtml(message)}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2800);
}

// ============================
// Eventos
// ============================
function bindEvents() {
  // Búsqueda
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  // Ordenamiento
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Filtros de categoría
  document.getElementById("categoryFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    const category = btn.dataset.category;
    if (!category) return;

    state.category = category;
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.category === category);
      b.setAttribute("aria-pressed", b.dataset.category === category ? "true" : "false");
    });
    renderProducts();
  });

  // Limpiar filtros
  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    state.category = "all";
    state.search = "";
    state.sort = "featured";
    document.getElementById("searchInput").value = "";
    document.getElementById("sortSelect").value = "featured";
    document.querySelectorAll(".filter-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.category === "all");
    });
    renderProducts();
  });

  // Delegación en grid de productos
  document.getElementById("productsGrid").addEventListener("click", (e) => {
    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const id = actionEl.dataset.id;
    const action = actionEl.dataset.action;

    if (action === "quick-view") {
      openProductModal(id);
    } else if (action === "add-to-cart") {
      addToCart(id, 1);
    }
  });

  // Modal
  document.getElementById("modalClose").addEventListener("click", closeProductModal);
  document.getElementById("productModal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeProductModal();
  });

  document.getElementById("qtyDecrease").addEventListener("click", () => updateModalQty(-1));
  document.getElementById("qtyIncrease").addEventListener("click", () => updateModalQty(1));
  document.getElementById("modalAddToCart").addEventListener("click", () => {
    if (!state.activeProduct) return;
    addToCart(state.activeProduct.id, state.modalQty);
    closeProductModal();
  });

  // Carrito
  document.getElementById("cartBtn").addEventListener("click", openCart);
  document.getElementById("cartClose").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeCart();
  });

  document.getElementById("cartItems").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;

    if (action === "cart-increase") updateCartQty(id, 1);
    if (action === "cart-decrease") updateCartQty(id, -1);
    if (action === "cart-remove") removeFromCart(id);
  });

  document.getElementById("clearCartBtn").addEventListener("click", () => {
    if (state.cart.length === 0) return;
    clearCart();
    showToast("El carrito se vació.", "success");
  });

  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) return;
    const total = formatPrice(getCartTotal());
    const count = getCartCount();
    clearCart();
    closeCart();
    showToast(`¡Gracias por tu compra! (${count} producto${count === 1 ? "" : "s"} - ${total})`, "success");
  });

  // Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Cerrar menú móvil al hacer click en un enlace
  mobileNav.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;
    mobileNav.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });

  // Cerrar con Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (document.getElementById("productModal").classList.contains("open")) {
        closeProductModal();
        return;
      }
      if (document.getElementById("cartOverlay").classList.contains("open")) {
        closeCart();
        return;
      }
      if (mobileNav.classList.contains("open")) {
        mobileNav.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    }
  });
}

// ============================
// Inicialización
// ============================
function init() {
  renderProducts();
  renderCart();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
