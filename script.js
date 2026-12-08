document.addEventListener('DOMContentLoaded', () => {
    // Número oficial de WhatsApp de EMBOBA TÉ (Formato internacional sin +: 521 + 10 dígitos)
    // Nota: Reemplaza los ceros por el número local de Tlapacoyan (lada 225) cuando lo tengas activo.
    const WHATSAPP_NUMBER = '5212250000000';

    /* =========================================================
       1. CATÁLOGO EXTENSO Y VARIADO (12 PRODUCTOS)
       ========================================================= */
    const PRODUCTS = [
        {
            id: 'brown-sugar-tapioca',
            name: 'Brown Sugar Tapioca',
            category: 'tapioca',
            categoryLabel: 'Bebidas con Tapioca',
            price: 65,
            badge: 'Más Vendido',
            desc: 'Leche cremosa con jarabe artesanal de azúcar mascabo y perlas de tapioca calientitas.',
            img: 'https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'taro-tapioca',
            name: 'Taro Cremoso con Tapioca',
            category: 'tapioca',
            categoryLabel: 'Bebidas con Tapioca',
            price: 68,
            badge: 'Favorito',
            desc: 'Batido suave de taro estilo frappe con notas avainilladas y doble porción de perlas.',
            img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'matcha-tapioca',
            name: 'Matcha Latte & Tapioca',
            category: 'tapioca',
            categoryLabel: 'Bebidas con Tapioca',
            price: 72,
            badge: 'Refrescante',
            desc: 'Té verde matcha ceremonial mezclado con leche fría y perlas de tapioca dulces.',
            img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'oreo-boba',
            name: 'Cookies & Cream Tapioca',
            category: 'tapioca',
            categoryLabel: 'Bebidas con Tapioca',
            price: 74,
            badge: 'Nuevo',
            desc: 'Frappe cremoso de galleta de chocolate, crema batida y tapioca al fondo.',
            img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'sago-mango',
            name: 'Sago de Mango Cremoso',
            category: 'sago',
            categoryLabel: 'Sago de Mango',
            price: 75,
            badge: 'Estrella',
            desc: 'Pulpa natural de mango maduro, leche de coco, perlas de sago y cubos de mango fresco.',
            img: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'sago-fresa-coco',
            name: 'Sago de Fresa & Coco',
            category: 'sago',
            categoryLabel: 'Sago & Frutales',
            price: 75,
            badge: 'Tropical',
            desc: 'Mezcla cremosa de fresas naturales con leche de coco y perlas cristalinas de sago.',
            img: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'te-frutal-maracuya',
            name: 'Té Helado Maracuyá & Mango',
            category: 'sago',
            categoryLabel: 'Sago & Frutales',
            price: 62,
            badge: 'Súper Fresco',
            desc: 'Infusión fría de té jazmín con pulpa tropical de maracuyá y popping boba explosiva.',
            img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'crepa-suprema',
            name: 'Crepa Emboba Suprema',
            category: 'crepas',
            categoryLabel: 'Crepas Artesanales',
            price: 70,
            badge: 'Recién Hecha',
            desc: 'Crepa dorada rellena de crema de avellana, fresas frescas, plátano y chispas.',
            img: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'crepa-kinder-ferrero',
            name: 'Crepa Chocolate & Nuez',
            category: 'crepas',
            categoryLabel: 'Crepas Artesanales',
            price: 78,
            badge: 'Antojo Top',
            desc: 'Doble chocolate derretido, trozos de nuez caramelizada y toque de queso crema.',
            img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'crepa-salada',
            name: 'Crepa Jamón, Queso & Champiñón',
            category: 'crepas',
            categoryLabel: 'Crepas Artesanales',
            price: 75,
            badge: 'Salada',
            desc: 'Queso gouda gratinado, jamón de pavo, champiñones salteados y aderezo de la casa.',
            img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'mini-hotcakes',
            name: 'Mini Hotcakes con Fruta (12 pzas)',
            category: 'postres',
            categoryLabel: 'Postres & Extras',
            price: 65,
            badge: 'Para Compartir',
            desc: 'Esponjosos mini hotcakes bañados en lechera, chocolate, fresa y plátano.',
            img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=700&q=80'
        },
        {
            id: 'vaso-postre-frio',
            name: 'Fresas con Crema Emboba',
            category: 'postres',
            categoryLabel: 'Postres & Extras',
            price: 60,
            badge: 'Clásico',
            desc: 'Fresas frescas seleccionadas con nuestra crema dulce especial de la casa.',
            img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80'
        }
    ];

    const catalogGrid = document.getElementById('catalogGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const catalogSearch = document.getElementById('catalogSearch');

    let activeFilter = 'all';
    let searchQuery = '';

    function renderCatalog() {
        const filtered = PRODUCTS.filter(item => {
            const matchesCat = activeFilter === 'all' || item.category === activeFilter;
            const matchesSearch =
                item.name.toLowerCase().includes(searchQuery) ||
                item.desc.toLowerCase().includes(searchQuery) ||
                item.categoryLabel.toLowerCase().includes(searchQuery);
            return matchesCat && matchesSearch;
        });

        if (filtered.length === 0) {
            catalogGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 30px; font-weight:600;">No encontramos productos con "${searchQuery}". ¡Prueba con tapioca, mango o crepa!</p>`;
            return;
        }

        catalogGrid.innerHTML = filtered.map(item => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
          <span class="product-badge">${item.badge}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${item.categoryLabel}</span>
          <div class="product-header">
            <h3>${item.name}</h3>
            <span class="product-price">$${item.price}</span>
          </div>
          <p class="product-desc">${item.desc}</p>
          <div class="product-actions">
            <button type="button" class="btn-add-cart" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}">
              <i class="fa-solid fa-plus"></i> Agregar al Pedido
            </button>
          </div>
        </div>
      </article>
    `).join('');
    }

    renderCatalog();

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.dataset.filter;
            renderCatalog();
        });
    });

    catalogSearch.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderCatalog();
    });

    /* =========================================================
       2. CARRITO INTERACTIVO & VENTA POR WHATSAPP
       ========================================================= */
    let cart = [];
    let appliedDiscountPercent = 0;
    let appliedCouponCode = '';

    const cartDrawer = document.getElementById('cartDrawer');
    const cartBackdrop = document.getElementById('cartBackdrop');
    const openCartBtn = document.getElementById('openCartBtn');
    const floatingCartBtn = document.getElementById('floatingCartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartCount = document.getElementById('cartCount');
    const floatCount = document.getElementById('floatCount');
    const cartSubtotalEl = document.getElementById('cartSubtotal');
    const discountRow = document.getElementById('discountRow');
    const cartDiscountEl = document.getElementById('cartDiscount');
    const cartGrandTotalEl = document.getElementById('cartGrandTotal');
    const toast = document.getElementById('toast');

    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2400);
    }

    function openCart() {
        cartDrawer.classList.add('open');
        cartBackdrop.classList.add('open');
    }

    function closeCart() {
        cartDrawer.classList.remove('open');
        cartBackdrop.classList.remove('open');
    }

    openCartBtn.addEventListener('click', openCart);
    floatingCartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartBackdrop.addEventListener('click', closeCart);

    function addToCart(id, name, price) {
        const existing = cart.find(item => item.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ id, name, price: Number(price), qty: 1 });
        }
        updateCartUI();
        showToast(`🧋 ${name} agregado`);
    }

    // Delegación de clics para agregar desde catálogo, hero y promos
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-add-cart, .quick-add-btn');
        if (btn) {
            addToCart(btn.dataset.id, btn.dataset.name, btn.dataset.price);
        }
    });

    function updateCartUI() {
        const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
        cartCount.textContent = totalQty;
        floatCount.textContent = totalQty;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Tu carrito está vacío. ¡Agrega tus bebidas con tapioca, sago de mango o crepas favoritas!</p>`;
        } else {
            cartItemsContainer.innerHTML = cart.map((item, idx) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <span>$${item.price} c/u • Subtotal: $${item.price * item.qty}</span>
          </div>
          <div class="cart-qty-controls">
            <button type="button" onclick="changeQty(${idx}, -1)">-</button>
            <strong>${item.qty}</strong>
            <button type="button" onclick="changeQty(${idx}, 1)">+</button>
          </div>
        </div>
      `).join('');
        }

        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
        const discountAmount = Math.round(subtotal * (appliedDiscountPercent / 100));
        const grandTotal = subtotal - discountAmount;

        cartSubtotalEl.textContent = `$${subtotal} MXN`;
        if (discountAmount > 0) {
            discountRow.hidden = false;
            cartDiscountEl.textContent = `-$${discountAmount} MXN (${appliedCouponCode})`;
        } else {
            discountRow.hidden = true;
        }
        cartGrandTotalEl.textContent = `$${grandTotal} MXN`;
    }

    window.changeQty = (index, delta) => {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        updateCartUI();
    };

    /* =========================================================
       3. CUPONES DE PROMOCIÓN
       ========================================================= */
    const VALID_COUPONS = {
        'EMBOBA2X1': 15,
        'PERLASEXTRA': 10,
        'SAGOLOVER': 12
    };

    const couponInput = document.getElementById('couponInput');
    const applyCouponBtn = document.getElementById('applyCouponBtn');
    const couponFeedback = document.getElementById('couponFeedback');

    function applyCoupon(codeRaw) {
        const code = codeRaw.trim().toUpperCase();
        if (VALID_COUPONS[code]) {
            appliedDiscountPercent = VALID_COUPONS[code];
            appliedCouponCode = code;
            couponInput.value = code;
            couponFeedback.textContent = `✅ Cupón ${code} aplicado (${appliedDiscountPercent}% de descuento)`;
            couponFeedback.style.color = '#14532D';
            updateCartUI();
            showToast(`🎉 Cupón ${code} activado`);
        } else {
            couponFeedback.textContent = '❌ Cupón no válido. Prueba EMBOBA2X1 o PERLASEXTRA';
            couponFeedback.style.color = '#991B1B';
        }
    }

    applyCouponBtn.addEventListener('click', () => applyCoupon(couponInput.value));

    document.querySelectorAll('.btn-apply-coupon').forEach(btn => {
        btn.addEventListener('click', () => {
            applyCoupon(btn.dataset.code);
            openCart();
        });
    });

    /* =========================================================
       4. ENVÍO DIRECTO DE PEDIDO A WHATSAPP
       ========================================================= */
    document.getElementById('checkoutWhatsappBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('⚠️ Agrega al menos un producto primero');
            return;
        }

        const customerName = document.getElementById('waCustomerName').value.trim() || 'Cliente';
        const deliveryMode = document.getElementById('waDeliveryMode').value;
        const address = document.getElementById('waAddress').value.trim() || 'Por confirmar';

        const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
        const discountAmount = Math.round(subtotal * (appliedDiscountPercent / 100));
        const grandTotal = subtotal - discountAmount;

        const itemsList = cart.map(i => `• ${i.qty}x ${i.name} ($${i.price * i.qty})`).join('\n');

        let message = `¡Hola *EMBOBA TÉ*! 🧋✨ Quiero realizar el siguiente pedido:\n\n`;
        message += `*Cliente:* ${customerName}\n`;
        message += `*Modalidad:* ${deliveryMode}\n`;
        message += `*Dirección / Ref:* ${address}\n\n`;
        message += `*Detalle del pedido:*\n${itemsList}\n\n`;
        if (discountAmount > 0) {
            message += `*Cupón aplicado:* ${appliedCouponCode} (-$${discountAmount} MXN)\n`;
        }
        message += `*TOTAL ESTIMADO:* $${grandTotal} MXN\n\n`;
        message += `¡Bebe fresco, mantente fresco!`;

        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    document.getElementById('heroQuickWhatsapp').addEventListener('click', () => {
        const msg = '¡Hola EMBOBA TÉ! 🧋 Me gustaría ver las promociones del día y hacer un pedido en Tlapacoyan.';
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });

    /* =========================================================
       5. COTIZADOR PARA EVENTOS CON ENVÍO A WHATSAPP
       ========================================================= */
    const evTapioca = document.getElementById('evTapioca');
    const evSago = document.getElementById('evSago');
    const evCrepas = document.getElementById('evCrepas');
    const eventEstimate = document.getElementById('eventEstimate');
    const eventDiscountTag = document.getElementById('eventDiscountTag');

    function calcEventEstimate() {
        const t = Math.max(0, parseInt(evTapioca.value) || 0);
        const s = Math.max(0, parseInt(evSago.value) || 0);
        const c = Math.max(0, parseInt(evCrepas.value) || 0);
        const totalUnits = t + s + c;

        let total = (t * 65) + (s * 75) + (c * 70);
        if (totalUnits >= 15) {
            total = Math.round(total * 0.88);
            eventDiscountTag.textContent = `🎉 ¡12% de descuento aplicado por ${totalUnits} piezas!`;
        } else {
            eventDiscountTag.textContent = `Total de ${totalUnits} piezas (12% desc. desde 15 pzas)`;
        }
        eventEstimate.textContent = `$${total} MXN`;
        return { t, s, c, totalUnits, total };
    }

    [evTapioca, evSago, evCrepas].forEach(el => el.addEventListener('input', calcEventEstimate));
    calcEventEstimate();

    document.getElementById('eventQuoteForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('evName').value.trim();
        const date = document.getElementById('evDate').value;
        const details = document.getElementById('evDetails').value.trim() || 'Sin notas extra';
        const { t, s, c, total } = calcEventEstimate();

        const msg = `¡Hola *EMBOBA TÉ*! Solicito cotización para evento / pedido grupal:\n\n` +
            `• *Nombre:* ${name}\n` +
            `• *Fecha:* ${date}\n` +
            `• *Bebidas Tapioca:* ${t}\n` +
            `• *Sago de Mango:* ${s}\n` +
            `• *Crepas/Postres:* ${c}\n` +
            `• *Detalles:* ${details}\n` +
            `• *Estimado:* $${total} MXN`;

        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });

    /* =========================================================
       6. MENÚ MÓVIL, LIGHTBOX, HORARIO EN VIVO Y SCROLL
       ========================================================= */
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const header = document.getElementById('header');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('open'));
    });

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 30);
    });

    // Lightbox Galería
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');

    document.querySelectorAll('.gal-card').forEach(card => {
        card.addEventListener('click', () => {
            lightboxImg.src = card.querySelector('img').src;
            lightboxCaption.textContent = card.dataset.caption;
            lightbox.classList.add('open');
        });
    });

    document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) lightbox.classList.remove('open');
    });

    // Estado del horario (12:00 PM - 10:30 PM)
    const liveStoreStatus = document.getElementById('liveStoreStatus');
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    if (mins >= 720 && mins <= 1350) {
        liveStoreStatus.textContent = '🟢 Abierto ahora en Tlapacoyan';
        liveStoreStatus.style.backgroundColor = '#DCFCE7';
        liveStoreStatus.style.color = '#14532D';
    } else {
        liveStoreStatus.textContent = '🟡 Abrimos a las 12:00 PM';
    }

    document.getElementById('year').textContent = new Date().getFullYear();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
});