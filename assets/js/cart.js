/**
 * RujeeMart Cart Controller
 * Uses Cents-based math for calculations to prevent floating point errors
 */

const CART_STORAGE_KEY = 'rujeemart_demo_cart';

window.Cart = {
  items: [],

  init() {
    this.load();
    this.bindEvents();
    this.renderDrawer();
    this.updateCounters();
    this.checkShippingMeter();
  },

  load() {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      this.items = data ? JSON.parse(data) : [];
    } catch (e) {
      this.items = [];
    }
  },

  save() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
    this.updateCounters();
    this.checkShippingMeter();
  },

  bindEvents() {
    // Global delegation for Add to Cart
    document.addEventListener('click', (e) => {
      const atcBtn = e.target.closest('[data-action="add-to-cart"]');
      if (atcBtn) {
        const id = atcBtn.dataset.id;
        const qty = parseInt(atcBtn.dataset.qty || 1, 10);
        this.add(id, qty);
      }
      
      const qtyBtn = e.target.closest('[data-stepper]');
      if (qtyBtn) {
        const action = qtyBtn.dataset.stepper;
        const input = qtyBtn.closest('.quantity-stepper').querySelector('.stepper-input');
        const id = qtyBtn.closest('[data-id]').dataset.id;
        let val = parseInt(input.value, 10);
        
        if (action === 'plus') val += 1;
        if (action === 'minus') val = Math.max(1, val - 1);
        
        input.value = val;
        if (id) {
          this.updateQty(id, val);
        }
      }
    });

    // Drawer triggers
    document.querySelectorAll('[data-action="toggle-cart"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleDrawer();
      });
    });

    document.querySelector('.cart-drawer-close')?.addEventListener('click', () => {
      this.closeDrawer();
    });

    document.querySelector('.cart-drawer-overlay')?.addEventListener('click', () => {
      this.closeDrawer();
    });
  },

  add(productId, qty = 1) {
    const product = RUJEEMART_DATA.products.find(p => p.id === productId);
    if (!product) return;

    const existing = this.items.find(item => item.id === productId);
    if (existing) {
      existing.quantity += qty;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        priceCents: Math.round(product.price * 100),
        compareAtCents: product.compareAt ? Math.round(product.compareAt * 100) : null,
        size: product.size,
        image: product.images[0] || 'assets/images/products/placeholder.svg',
        quantity: qty
      });
    }

    this.save();
    this.renderDrawer();
    
    // Announcement for accessibility
    const msg = `Added ${qty} of ${product.name} to cart.`;
    this.announce(msg);
    
    // Success alert
    window.RujeeMart.showToast('Product Added', `${product.name} is now in your cart.`);
    
    // Open drawer
    this.toggleDrawer(true);
  },

  updateQty(productId, qty) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(1, qty);
      this.save();
      this.renderDrawer();
      this.updateCartPage();
    }
  },

  remove(productId) {
    const item = this.items.find(item => item.id === productId);
    if (!item) return;

    this.items = this.items.filter(item => item.id !== productId);
    this.save();
    this.renderDrawer();
    this.updateCartPage();
    window.RujeeMart.showToast('Product Removed', `${item.name} has been removed.`);
  },

  clear() {
    this.items = [];
    this.save();
    this.renderDrawer();
    this.updateCartPage();
  },

  toggleDrawer(forceState = null) {
    const drawer = document.querySelector('.cart-drawer');
    const overlay = document.querySelector('.cart-drawer-overlay');
    if (!drawer || !overlay) return;

    const isActive = drawer.classList.contains('active');
    const targetState = forceState !== null ? forceState : !isActive;

    if (targetState) {
      drawer.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      // Focus trapping
      drawer.focus();
    } else {
      drawer.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  },

  closeDrawer() {
    this.toggleDrawer(false);
  },

  getTotals() {
    const subtotal = this.items.reduce((sum, item) => sum + (item.priceCents * item.quantity), 0);
    
    // Shipping threshold rules
    const threshold = RUJEEMART_DATA.settings.freeShippingThresholdCents;
    let shipping = 0;
    
    if (subtotal > 0) {
      shipping = subtotal >= threshold ? 0 : RUJEEMART_DATA.settings.shippingRates[0].chargeCents;
    }
    
    // Apply promo if exists
    let discount = 0;
    const activePromoCode = localStorage.getItem('rujeemart_demo_promo_code');
    if (activePromoCode) {
      const promo = RUJEEMART_DATA.settings.promoCodes[activePromoCode];
      if (promo && subtotal >= promo.minOrderCents) {
        if (promo.type === 'percentage') {
          discount = Math.round(subtotal * (promo.value / 100));
        } else if (promo.type === 'fixed') {
          discount = promo.value;
        } else if (promo.type === 'free_shipping') {
          shipping = 0;
        }
      }
    }
    
    // Estimated tax 13% (HST average)
    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = Math.round(taxableAmount * 0.13);
    const total = taxableAmount + shipping + tax;

    return { subtotal, shipping, discount, tax, total };
  },

  updateCounters() {
    const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  checkShippingMeter() {
    const meterFill = document.querySelector('.shipping-meter-fill');
    const meterText = document.querySelector('.shipping-meter-text');
    if (!meterFill || !meterText) return;

    const subtotal = this.items.reduce((sum, item) => sum + (item.priceCents * item.quantity), 0);
    const threshold = RUJEEMART_DATA.settings.freeShippingThresholdCents;

    if (subtotal >= threshold || subtotal === 0) {
      meterFill.style.width = '100%';
      meterText.innerHTML = `You qualify for <span>Free Shipping</span>!`;
    } else {
      const pct = (subtotal / threshold) * 100;
      meterFill.style.width = `${pct}%`;
      const diff = threshold - subtotal;
      meterText.innerHTML = `Add <span>CAD $${(diff / 100).toFixed(2)}</span> more for Free Shipping.`;
    }
  },

  renderDrawer() {
    const container = document.querySelector('.cart-drawer-items');
    const totalEl = document.querySelector('.cart-drawer-subtotal-val');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-drawer-empty">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <div class="cart-drawer-empty-text">Your cart is empty</div>
          <p>Sri Lankan spices & cooking essentials await.</p>
        </div>
      `;
      if (totalEl) totalEl.textContent = 'CAD $0.00';
      document.querySelector('.cart-drawer-footer').style.display = 'none';
      return;
    }

    document.querySelector('.cart-drawer-footer').style.display = 'block';
    
    let html = '';
    this.items.forEach(item => {
      html += `
        <div class="cart-drawer-item" data-id="${item.id}">
          <div class="cart-drawer-item-img">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" stroke-width="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="9" x2="15" y2="9"></line>
              <line x1="9" y1="13" x2="15" y2="13"></line>
            </svg>
          </div>
          <div class="cart-drawer-item-details">
            <div class="cart-drawer-item-title">
              <a href="product.html?slug=${this.getSlugForId(item.id)}">${item.name}</a>
            </div>
            <div class="cart-drawer-item-meta">${item.brand} | ${item.size}</div>
            <div class="cart-drawer-item-bottom">
              <div class="quantity-stepper" style="height: 32px;">
                <button class="stepper-btn" data-stepper="minus" style="width: 28px;">-</button>
                <input type="text" class="stepper-input" value="${item.quantity}" readonly style="width: 28px;">
                <button class="stepper-btn" data-stepper="plus" style="width: 28px;">+</button>
              </div>
              <div class="cart-drawer-item-price">CAD $${((item.priceCents * item.quantity) / 100).toFixed(2)}</div>
            </div>
            <button class="cart-drawer-item-remove" onclick="Cart.remove('${item.id}')">Remove</button>
          </div>
        </div>
      `;
    });

    container.innerHTML = html;
    
    const totals = this.getTotals();
    if (totalEl) {
      totalEl.textContent = `CAD $${(totals.subtotal / 100).toFixed(2)}`;
    }
  },

  // Helper to fetch details page slug from global data
  getSlugForId(id) {
    const p = RUJEEMART_DATA.products.find(p => p.id === id);
    return p ? p.slug : '';
  },

  announce(msg) {
    let region = document.getElementById('aria-live-announcer');
    if (!region) {
      region = document.createElement('div');
      region.id = 'aria-live-announcer';
      region.className = 'visually-hidden';
      region.setAttribute('aria-live', 'polite');
      document.body.appendChild(region);
    }
    region.textContent = msg;
  },

  // Interface syncing with main /cart.html page
  updateCartPage() {
    const listContainer = document.getElementById('cart-items-list');
    if (!listContainer) return; // Not on the cart page

    if (this.items.length === 0) {
      document.getElementById('cart-page-content').innerHTML = `
        <div class="text-center" style="padding: var(--space-64) 0;">
          <h2 style="margin-bottom: var(--space-16);">Your shopping cart is empty</h2>
          <p class="muted" style="margin-bottom: var(--space-24);">You haven't added any products to your basket yet.</p>
          <a href="shop.html" class="btn btn-primary">Start Shopping</a>
        </div>
      `;
      return;
    }

    let html = '';
    this.items.forEach(item => {
      html += `
        <tr data-id="${item.id}">
          <td style="padding: var(--space-16) 0; border-bottom: 1px solid var(--border);">
            <div style="display: flex; gap: var(--space-16); align-items: center;">
              <div class="cart-drawer-item-img" style="width: 60px; height: 60px;">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" stroke-width="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                </svg>
              </div>
              <div>
                <a href="product.html?slug=${this.getSlugForId(item.id)}" style="font-weight: var(--weight-body-bold); color: var(--green-950);">${item.name}</a>
                <div class="muted" style="font-size: var(--text-micro);">${item.brand} | ${item.size}</div>
              </div>
            </div>
          </td>
          <td style="padding: var(--space-16) 0; border-bottom: 1px solid var(--border);">
            CAD $${(item.priceCents / 100).toFixed(2)}
          </td>
          <td style="padding: var(--space-16) 0; border-bottom: 1px solid var(--border);">
            <div class="quantity-stepper" style="height: 36px; width: 110px;">
              <button class="stepper-btn" data-stepper="minus">-</button>
              <input type="text" class="stepper-input" value="${item.quantity}" readonly>
              <button class="stepper-btn" data-stepper="plus">+</button>
            </div>
          </td>
          <td style="padding: var(--space-16) 0; border-bottom: 1px solid var(--border); font-weight: var(--weight-h3);">
            CAD $${((item.priceCents * item.quantity) / 100).toFixed(2)}
          </td>
          <td style="padding: var(--space-16) 0; border-bottom: 1px solid var(--border); text-align: right;">
            <button class="btn btn-tertiary" onclick="Cart.remove('${item.id}')" style="color: var(--sale);">Remove</button>
          </td>
        </tr>
      `;
    });

    listContainer.innerHTML = html;
    this.renderSummary();
  },

  renderSummary() {
    const subtotalEl = document.getElementById('cart-subtotal-val');
    const shippingEl = document.getElementById('cart-shipping-val');
    const taxEl = document.getElementById('cart-tax-val');
    const discountEl = document.getElementById('cart-discount-val');
    const discountRow = document.getElementById('cart-discount-row');
    const totalEl = document.getElementById('cart-total-val');

    if (!subtotalEl) return;

    const totals = this.getTotals();
    subtotalEl.textContent = `CAD $${(totals.subtotal / 100).toFixed(2)}`;
    
    if (totals.shipping === 0) {
      shippingEl.textContent = 'Free';
    } else {
      shippingEl.textContent = `CAD $${(totals.shipping / 100).toFixed(2)}`;
    }
    
    taxEl.textContent = `CAD $${(totals.tax / 100).toFixed(2)}`;
    
    if (totals.discount > 0) {
      if (discountRow) discountRow.style.display = 'flex';
      if (discountEl) discountEl.textContent = `- CAD $${(totals.discount / 100).toFixed(2)}`;
    } else {
      if (discountRow) discountRow.style.display = 'none';
    }
    
    totalEl.textContent = `CAD $${(totals.total / 100).toFixed(2)}`;
  }
};

// Initialize on load
Cart.init();
