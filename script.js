/* ══════════════════════════════════════════════════════════
   CAFÉ LUMIÈRE — script.js
   ══════════════════════════════════════════════════════════
   ÍNDICE:
   1.  Datos: productos, combos, testimonios
   2.  Estado de la app (carrito, favoritos, filtro)
   3.  Render: productos
   4.  Render: combos
   5.  Render: testimonios
   6.  Lógica del carrito
   7.  UI del carrito (actualizar pantalla)
   8.  Favoritos
   9.  Toast (notificaciones)
   10. Marquee (texto desplazable)
   11. Navbar (scroll)
   12. Cursor personalizado
   13. Inicialización
   ══════════════════════════════════════════════════════════ */


/* ══════════════════════════════════════════════════════════
   1. DATOS
   ══════════════════════════════════════════════════════════
   Aquí puedes agregar, editar o eliminar productos.
   Campos de cada producto:
     id       → número único (no repetir)
     name     → nombre del producto
     cat      → categoría: 'cafes' | 'waffles' | 'crepes' | 'postres' | 'bebidas'
     label    → etiqueta badge (ej: 'Nuevo', 'Favorito') — dejar '' para no mostrar
     price    → precio en COP (número, sin puntos)
     desc     → descripción corta
     img      → URL de la imagen
     emoji    → emoji que acompaña la categoría
   ══════════════════════════════════════════════════════════ */

const products = [
  {
    id: 1,
    name: 'Espresso Clásico',
    cat: 'cafes',
    label: 'Favorito',
    price: 9800,
    desc: 'Concentrado perfecto extraído de granos de origen único de Huila.',
    img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=85',
    emoji: '☕'
  },
  {
    id: 2,
    name: 'Latte de Vainilla',
    cat: 'cafes',
    label: '',
    price: 14500,
    desc: 'Espresso suave con leche vaporizada y toque de vainilla artesanal.',
    img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=85',
    emoji: '☕'
  },
  {
    id: 3,
    name: 'Cappuccino de Arte',
    cat: 'cafes',
    label: '',
    price: 13800,
    desc: 'Espuma sedosa con latte art hecho a mano por nuestros baristas.',
    img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&q=85',
    emoji: '☕'
  },
  {
    id: 4,
    name: 'Waffle Belga Clásico',
    cat: 'waffles',
    label: 'Nuevo',
    price: 22000,
    desc: 'Masa artesanal con mantequilla de Normandía, sirope de maple y fresas.',
    img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&q=85',
    emoji: '🧇'
  },
  {
    id: 5,
    name: 'Waffle Red Velvet',
    cat: 'waffles',
    label: 'Especial',
    price: 26000,
    desc: 'Masa de terciopelo rojo con crema de queso, frutos rojos y polvo de oro.',
    img: 'https://images.unsplash.com/photo-1569347631434-50af5e7e9e9e?w=600&q=85',
    emoji: '🧇'
  },
  {
    id: 6,
    name: 'Crêpe Nutella & Fresas',
    cat: 'crepes',
    label: '',
    price: 19800,
    desc: 'Crêpe finísima con Nutella artesanal, fresas frescas y chantilly.',
    img: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&q=85',
    emoji: '🥞'
  },
  {
    id: 7,
    name: 'Crêpe Salado Pollo',
    cat: 'crepes',
    label: '',
    price: 23000,
    desc: 'Crêpe integral rellena de pollo grillado, espinacas y queso gruyère.',
    img: 'https://images.unsplash.com/photo-1548340748-6fe13b1d82a5?w=600&q=85',
    emoji: '🥞'
  },
  {
    id: 8,
    name: 'Cheesecake de Frutas',
    cat: 'postres',
    label: 'Chef recomienda',
    price: 17500,
    desc: 'Base de galleta graham con crema de queso y coulis de maracuyá.',
    img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=85',
    emoji: '🍰'
  },
  {
    id: 9,
    name: 'Frappé de Caramelo',
    cat: 'bebidas',
    label: '',
    price: 16800,
    desc: 'Café frío batido con caramelo artesanal, leche cremosa y chantilly.',
    img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&q=85',
    emoji: '🥤'
  },
  {
    id: 10,
    name: 'Matcha Latte Frío',
    cat: 'bebidas',
    label: 'Vegano',
    price: 15500,
    desc: 'Matcha japonés ceremonial con leche de avena y hielo cristal.',
    img: 'https://images.unsplash.com/photo-1582052688519-90a6f4c0a2f7?w=600&q=85',
    emoji: '🥤'
  },
  {
    id: 11,
    name: 'Cold Brew 24hrs',
    cat: 'cafes',
    label: '',
    price: 13500,
    desc: 'Infusión en frío durante 24 horas para un café suave y sin acidez.',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=85',
    emoji: '☕'
  },
  {
    id: 12,
    name: 'Brownie Caliente',
    cat: 'postres',
    label: '',
    price: 12500,
    desc: 'Brownie de chocolate belga con helado de vainilla y salsa de caramelo.',
    img: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&q=85',
    emoji: '🍰'
  },
];

/* ── Combos ─────────────────────────────────────────────────
   Campos:
     id    → número único (usar 101, 102, etc. para diferenciar de productos)
     name  → nombre del combo
     tag   → etiqueta de tipo (ej: 'Desayuno', 'Romántico')
     price → precio en COP
     img   → URL de la imagen
     desc  → descripción corta de lo que incluye
   ─────────────────────────────────────────────────────────── */
const combos = [
  {
    id: 101,
    name: 'Combo Mañana',
    tag: 'Desayuno',
    price: 32000,
    img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&q=85',
    desc: 'Café + Waffle + Jugo natural'
  },
  {
    id: 102,
    name: 'Combo Tarde',
    tag: 'Lunch',
    price: 45000,
    img: 'https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=800&q=85',
    desc: '2 Crêpes + Bebida fría + Postre'
  },
  {
    id: 103,
    name: 'Combo Para Dos',
    tag: 'Romántico',
    price: 68000,
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=85',
    desc: '2 Cafés + 2 Waffles + 2 Postres'
  },
];

/* ── Testimonios ─────────────────────────────────────────────
   Campos:
     text   → texto del testimonio
     name   → nombre del cliente
     sub    → descripción del cliente (ciudad, profesión, etc.)
     rating → estrellas del 1 al 5
     img    → URL del avatar
   ─────────────────────────────────────────────────────────── */
const testimonials = [
  {
    text: 'Los waffles de Café Lumière son simplemente los mejores que he probado en mi vida. La textura, el sabor... todo es perfecto.',
    name: 'Valentina Torres',
    sub: 'Cliente frecuente · Pereira',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80'
  },
  {
    text: 'El ambiente es increíble, la atención impecable y el café de especialidad es de otro nivel. Ya es mi lugar favorito para trabajar.',
    name: 'Sebastián Mora',
    sub: 'Emprendedor · Pereira',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80'
  },
  {
    text: 'Vine de Bogotá específicamente a conocer este café y valió cada segundo del viaje. La crêpe de Nutella es la mejor del mundo.',
    name: 'Camila Ríos',
    sub: 'Viajera foodie · Bogotá',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80'
  },
];


/* ══════════════════════════════════════════════════════════
   2. ESTADO DE LA APP
   ══════════════════════════════════════════════════════════ */
let cart          = [];          // Array de items en el carrito
let favorites     = new Set();   // Set de IDs de productos favoritos
let currentFilter = 'todos';     // Filtro activo en el menú


/* ══════════════════════════════════════════════════════════
   3. RENDER: PRODUCTOS
   ══════════════════════════════════════════════════════════ */

/**
 * Renderiza las tarjetas de producto en el grid.
 * @param {string} filter - Categoría a mostrar ('todos' o nombre de categoría)
 */
function renderProducts(filter = 'todos') {
  const grid     = document.getElementById('productsGrid');
  const filtered = filter === 'todos'
    ? products
    : products.filter(p => p.cat === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-cat="${p.cat}">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${p.label ? `<div class="product-badge">${p.label}</div>` : ''}
        <button
          class="product-fav ${favorites.has(p.id) ? 'active' : ''}"
          onclick="toggleFav(${p.id}, this)"
          title="Favorito"
        >
          ${favorites.has(p.id) ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="product-body">
        <div class="product-category">${p.emoji} ${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price">$${p.price.toLocaleString()} <span>COP</span></div>
          <button class="add-btn" onclick="addToCart(${p.id})" title="Agregar al carrito">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

/**
 * Filtra los productos al hacer clic en un botón de categoría.
 * @param {string} cat  - Categoría a filtrar
 * @param {Element} btn - Botón que fue clickeado (para activarlo)
 */
function filterProducts(cat, btn) {
  // Desactivar todos los botones y activar el seleccionado
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = cat;
  renderProducts(cat);
}


/* ══════════════════════════════════════════════════════════
   4. RENDER: COMBOS
   ══════════════════════════════════════════════════════════ */

/**
 * Renderiza las tarjetas de combos en el grid.
 */
function renderCombos() {
  document.getElementById('combosGrid').innerHTML = combos.map(c => `
    <div class="combo-card">
      <img src="${c.img}" alt="${c.name}" loading="lazy">
      <div class="combo-overlay"></div>
      <div class="combo-content">
        <div class="combo-tag">✦ ${c.tag}</div>
        <div class="combo-name">${c.name}</div>
        <div class="combo-price">${c.desc} · $${c.price.toLocaleString()} COP</div>
      </div>
      <button class="combo-add" onclick="addComboToCart(${c.id})">+</button>
    </div>
  `).join('');
}


/* ══════════════════════════════════════════════════════════
   5. RENDER: TESTIMONIOS
   ══════════════════════════════════════════════════════════ */

/**
 * Renderiza las tarjetas de testimonios.
 */
function renderTestimonials() {
  document.getElementById('testimonialsGrid').innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-stars">${'★'.repeat(t.rating)}</div>
      <div class="testimonial-text">"${t.text}"</div>
      <div class="testimonial-author">
        <div class="testimonial-avatar">
          <img src="${t.img}" alt="${t.name}">
        </div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-sub">${t.sub}</div>
        </div>
      </div>
    </div>
  `).join('');
}


/* ══════════════════════════════════════════════════════════
   6. LÓGICA DEL CARRITO
   ══════════════════════════════════════════════════════════ */

/**
 * Agrega un producto al carrito (o incrementa su cantidad si ya existe).
 * @param {number} id - ID del producto
 */
function addToCart(id) {
  const product  = products.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`☕ ${product.name} añadido`);
  bumpCount();
}

/**
 * Agrega un combo al carrito (o incrementa su cantidad si ya existe).
 * @param {number} id - ID del combo
 */
function addComboToCart(id) {
  const combo    = combos.find(x => x.id === id);
  const existing = cart.find(x => x.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...combo, qty: 1 });
  }

  updateCartUI();
  showToast(`✨ ${combo.name} añadido`);
  bumpCount();
}

/**
 * Cambia la cantidad de un item del carrito.
 * Si la cantidad llega a 0, el item se elimina.
 * @param {number} id    - ID del item
 * @param {number} delta - Cantidad a sumar (+1) o restar (-1)
 */
function updateQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter(x => x.id !== id);
  }

  updateCartUI();
}

/**
 * Elimina un item del carrito completamente.
 * @param {number} id - ID del item a eliminar
 */
function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

/**
 * Abre o cierra el drawer del carrito.
 */
function toggleCart() {
  const overlay = document.getElementById('cartOverlay');
  const drawer  = document.getElementById('cartDrawer');

  overlay.classList.toggle('open');
  drawer.classList.toggle('open');

  // Bloquear el scroll del body cuando el carrito está abierto
  document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
}

/**
 * Finaliza el pedido (aquí puedes conectar con un sistema de pagos real).
 */
function checkout() {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Reemplaza este alert con tu lógica de pago real (p.ej. Wompi, Mercado Pago, etc.)
  alert(`✅ ¡Pedido confirmado!\n\nTotal: $${total.toLocaleString()} COP\n\nGracias por elegir Café Lumière. Tu pedido está en camino ☕`);

  cart = [];
  updateCartUI();
  toggleCart();
}


/* ══════════════════════════════════════════════════════════
   7. UI DEL CARRITO (actualizar pantalla)
   ══════════════════════════════════════════════════════════ */

/**
 * Actualiza toda la interfaz del carrito:
 * - Contador de items en la navbar
 * - Lista de items dentro del drawer
 * - Total y subtotal
 * - Estado vacío si no hay items
 */
function updateCartUI() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Actualizar número en el botón de la navbar
  document.getElementById('cartCount').textContent = totalItems;

  const footer  = document.getElementById('cartFooter');
  const itemsEl = document.getElementById('cartItems');

  if (cart.length === 0) {
    // Mostrar estado vacío
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">☕</div>
        <div class="cart-empty-title">Tu carrito está vacío</div>
        <p style="font-size:14px; color:var(--latte); margin-top:8px">
          Agrega productos deliciosos desde nuestro menú
        </p>
      </div>
    `;
    footer.style.display = 'none';

  } else {
    // Renderizar lista de items
    itemsEl.innerHTML = cart.map(i => `
      <div class="cart-item">
        <div class="cart-item-img">
          <img src="${i.img}" alt="${i.name}">
        </div>
        <div>
          <div class="cart-item-name">${i.name}</div>
          <div class="cart-item-cat">${i.tag || i.cat}</div>
          <div class="cart-qty">
            <button class="qty-btn" onclick="updateQty(${i.id}, -1)">−</button>
            <span class="qty-num">${i.qty}</span>
            <button class="qty-btn" onclick="updateQty(${i.id}, +1)">+</button>
          </div>
        </div>
        <div>
          <div class="cart-item-price">$${(i.price * i.qty).toLocaleString()}</div>
          <button class="cart-remove" onclick="removeItem(${i.id})">Eliminar</button>
        </div>
      </div>
    `).join('');

    // Actualizar totales
    footer.style.display = 'block';
    document.getElementById('cartSubtotal').textContent = `$${totalPrice.toLocaleString()}`;
    document.getElementById('cartTotal').textContent    = `$${totalPrice.toLocaleString()} COP`;
  }
}

/**
 * Anima el contador de items del carrito con un efecto "bump".
 */
function bumpCount() {
  const el = document.getElementById('cartCount');
  el.classList.remove('bump');
  void el.offsetWidth; // Forzar reflow para reiniciar la animación
  el.classList.add('bump');
}


/* ══════════════════════════════════════════════════════════
   8. FAVORITOS
   ══════════════════════════════════════════════════════════ */

/**
 * Alterna el estado de favorito de un producto.
 * @param {number}  id  - ID del producto
 * @param {Element} btn - Botón de corazón que fue clickeado
 */
function toggleFav(id, btn) {
  if (favorites.has(id)) {
    favorites.delete(id);
    btn.textContent = '🤍';
    btn.classList.remove('active');
  } else {
    favorites.add(id);
    btn.textContent = '❤️';
    btn.classList.add('active');
  }
}


/* ══════════════════════════════════════════════════════════
   9. TOAST (notificaciones)
   ══════════════════════════════════════════════════════════ */

/**
 * Muestra una notificación temporal en la parte inferior de la pantalla.
 * @param {string} msg - Mensaje a mostrar
 */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}


/* ══════════════════════════════════════════════════════════
   10. MARQUEE
   ══════════════════════════════════════════════════════════ */

// Texto que aparece en la banda desplazable — edita aquí para cambiarlo
const marqueeItems = [
  'Café de especialidad',
  'Waffles belgas',
  'Crêpes artesanales',
  'Cold brew 24hrs',
  'Postres del día',
  'Ingredientes naturales',
  'Baristas certificados',
  'Café de origen'
];

(function initMarquee() {
  const track = document.getElementById('marqueeTrack');
  // Duplicamos 4 veces para que el loop sea continuo y sin saltos
  const repeated = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];
  track.innerHTML = repeated
    .map(item => `<span class="marquee-item">${item}<span class="marquee-dot"></span></span>`)
    .join('');
})();


/* ══════════════════════════════════════════════════════════
   11. NAVBAR (comportamiento al hacer scroll)
   ══════════════════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  // Agrega la clase 'scrolled' cuando el usuario baja más de 50px
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});


/* ══════════════════════════════════════════════════════════
   12. CURSOR PERSONALIZADO
   ══════════════════════════════════════════════════════════ */
(function initCursor() {
  const cursor = document.getElementById('cursor');

  // Mover el cursor con el ratón
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });

  // Agrandar el cursor al pasar por elementos interactivos
  document.querySelectorAll('a, button, .product-card, .combo-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });
})();


/* ══════════════════════════════════════════════════════════
   13. INICIALIZACIÓN
   Llamar todas las funciones de render al cargar la página
   ══════════════════════════════════════════════════════════ */
renderProducts();
renderCombos();
renderTestimonials();
updateCartUI();
