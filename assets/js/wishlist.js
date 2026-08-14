/**
 * RujeeMart Wishlist Controller
 */

const WISHLIST_STORAGE_KEY = 'rujeemart_demo_wishlist';

window.Wishlist = {
  items: [],

  init() {
    this.load();
    this.bindEvents();
    this.syncUI();
    this.updateCounters();
  },

  load() {
    try {
      const data = localStorage.getItem(WISHLIST_STORAGE_KEY);
      this.items = data ? JSON.parse(data) : [];
    } catch (e) {
      this.items = [];
    }
  },

  save() {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(this.items));
    this.updateCounters();
    this.syncUI();
  },

  bindEvents() {
    // Listen for toggle clicks
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="wishlist-toggle"]');
      if (btn) {
        e.preventDefault();
        const id = btn.dataset.id;
        this.toggle(id);
      }
    });
  },

  toggle(productId) {
    const index = this.items.indexOf(productId);
    const product = RUJEEMART_DATA.products.find(p => p.id === productId);
    
    if (index > -1) {
      // Remove
      this.items.splice(index, 1);
      this.save();
      if (product) {
        window.RujeeMart.showToast('Wishlist Updated', `${product.name} removed from wishlist.`, 'info');
      }
    } else {
      // Add
      this.items.push(productId);
      this.save();
      if (product) {
        window.RujeeMart.showToast('Wishlist Updated', `${product.name} added to wishlist.`, 'success');
      }
    }
    this.updateWishlistPage();
  },

  has(productId) {
    return this.items.includes(productId);
  },

  updateCounters() {
    const count = this.items.length;
    document.querySelectorAll('.wishlist-count').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  syncUI() {
    // Sync all wishlist buttons on the page
    document.querySelectorAll('[data-action="wishlist-toggle"]').forEach(btn => {
      const id = btn.dataset.id;
      if (this.has(id)) {
        btn.classList.add('active');
        const icon = btn.querySelector('svg');
        if (icon) {
          icon.setAttribute('fill', 'currentColor');
        }
      } else {
        btn.classList.remove('active');
        const icon = btn.querySelector('svg');
        if (icon) {
          icon.setAttribute('fill', 'none');
        }
      }
    });
  },

  updateWishlistPage() {
    const container = document.getElementById('wishlist-grid');
    if (!container) return; // Not on wishlist page

    if (this.items.length === 0) {
      container.parentElement.innerHTML = `
        <div class="text-center" style="padding: var(--space-64) 0;">
          <h2 style="margin-bottom: var(--space-16);">Your wishlist is empty</h2>
          <p class="muted" style="margin-bottom: var(--space-24);">Save products here while you compare, plan a recipe or wait for your next order.</p>
          <a href="shop.html" class="btn btn-primary">Explore Products</a>
        </div>
      `;
      return;
    }

    let html = '';
    this.items.forEach(id => {
      const p = RUJEEMART_DATA.products.find(p => p.id === id);
      if (p) {
        const ratingHtml = p.rating 
          ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> <span>${p.rating}</span>`
          : '<span>No reviews yet</span>';
        
        html += `
          <div class="product-card" data-id="${p.id}">
            <div class="product-card-img-wrapper">
              <svg class="product-card-img" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" stroke-width="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              </svg>
              <button class="btn-wishlist active" data-action="wishlist-toggle" data-id="${p.id}" aria-label="Remove from wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
            <div class="product-card-body">
              <div class="product-card-brand">${p.brand}</div>
              <h3 class="product-card-title"><a href="product.html?slug=${p.slug}">${p.name}</a></h3>
              <div class="product-card-size">${p.size}</div>
              <div class="product-card-rating">${ratingHtml}</div>
              <div class="product-card-prices">
                <span class="product-card-price">CAD $${p.price.toFixed(2)}</span>
                ${p.compareAt ? `<span class="product-card-compare">CAD $${p.compareAt.toFixed(2)}</span>` : ''}
              </div>
              <div class="product-card-action">
                <button class="btn btn-primary btn-full" data-action="add-to-cart" data-id="${p.id}">Add to Cart</button>
              </div>
            </div>
          </div>
        `;
      }
    });

    container.innerHTML = html;
    this.syncUI();
  }
};

// Initialize
Wishlist.init();
