/**
 * RujeeMart Shop Filters & Grid Controller
 */

window.ShopFilters = {
  products: [],
  filtered: [],
  activeFilters: {
    categories: [],
    brands: [],
    availability: [],
    priceRange: null, // { min, max }
  },
  currentSort: 'featured',

  init() {
    this.products = [...RUJEEMART_DATA.products];
    this.parseURL();
    this.bindEvents();
    this.renderFilterSidebar();
    this.applyFilters();
  },

  parseURL() {
    const params = new URLSearchParams(window.location.search);
    
    // Category slug
    const catSlug = params.get('slug');
    if (window.location.pathname.includes('category.html') && catSlug) {
      const cat = RUJEEMART_DATA.categories.find(c => c.slug === catSlug);
      if (cat) {
        this.activeFilters.categories = [cat.name];
        // Set H1 and page meta if elements exist
        const h1 = document.querySelector('.category-title');
        if (h1) h1.textContent = cat.name;
        const desc = document.querySelector('.category-description');
        if (desc) desc.textContent = cat.description;
      }
    }

    // Brand slug
    const brandSlug = params.get('slug');
    if (window.location.pathname.includes('brand.html') && brandSlug) {
      const brand = RUJEEMART_DATA.brands.find(b => b.slug === brandSlug);
      if (brand) {
        this.activeFilters.brands = [brand.name];
        const h1 = document.querySelector('.brand-title');
        if (h1) h1.textContent = `${brand.name} Collection`;
        const desc = document.querySelector('.brand-description');
        if (desc) desc.textContent = brand.description;
      }
    }

    // Search query
    const query = params.get('q');
    if (window.location.pathname.includes('search.html') && query) {
      const clean = query.trim().toLowerCase();
      this.products = this.products.filter(p => 
        p.name.toLowerCase().includes(clean) || 
        p.brand.toLowerCase().includes(clean) || 
        p.category.toLowerCase().includes(clean) ||
        (p.shortDescription && p.shortDescription.toLowerCase().includes(clean))
      );
      
      const title = document.querySelector('.search-query-title');
      if (title) title.textContent = `"${query}"`;
    }
  },

  bindEvents() {
    // Listen for filter checkbox changes
    document.addEventListener('change', (e) => {
      const filterInput = e.target.closest('.filter-checkbox');
      if (filterInput) {
        this.updateFiltersFromForm();
      }
    });

    // Sort select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        this.currentSort = e.target.value;
        this.applyFilters();
      });
    }

    // Clear all filters click
    document.addEventListener('click', (e) => {
      const clearBtn = e.target.closest('[data-action="clear-filters"]');
      if (clearBtn) {
        e.preventDefault();
        this.clearAll();
      }

      const activeChip = e.target.closest('.active-chip-remove');
      if (activeChip) {
        e.preventDefault();
        this.removeFilterChip(activeChip.dataset.type, activeChip.dataset.value);
      }
    });
  },

  updateFiltersFromForm() {
    // Categories
    const catChecked = Array.from(document.querySelectorAll('.filter-cat-input:checked')).map(el => el.value);
    this.activeFilters.categories = catChecked;

    // Brands
    const brandChecked = Array.from(document.querySelectorAll('.filter-brand-input:checked')).map(el => el.value);
    this.activeFilters.brands = brandChecked;

    // Availability
    const stockChecked = Array.from(document.querySelectorAll('.filter-stock-input:checked')).map(el => el.value);
    this.activeFilters.availability = stockChecked;

    // Price
    const priceRangeChecked = document.querySelector('.filter-price-input:checked');
    if (priceRangeChecked) {
      const min = parseFloat(priceRangeChecked.dataset.min);
      const max = parseFloat(priceRangeChecked.dataset.max);
      this.activeFilters.priceRange = { min, max };
    } else {
      this.activeFilters.priceRange = null;
    }

    this.applyFilters();
  },

  removeFilterChip(type, value) {
    if (type === 'price') {
      const checked = document.querySelector('.filter-price-input:checked');
      if (checked) checked.checked = false;
      this.activeFilters.priceRange = null;
    } else {
      const checkbox = document.querySelector(`input[value="${value}"]`);
      if (checkbox) checkbox.checked = false;
      
      if (type === 'category') {
        this.activeFilters.categories = this.activeFilters.categories.filter(v => v !== value);
      } else if (type === 'brand') {
        this.activeFilters.brands = this.activeFilters.brands.filter(v => v !== value);
      } else if (type === 'availability') {
        this.activeFilters.availability = this.activeFilters.availability.filter(v => v !== value);
      }
    }

    this.applyFilters();
  },

  clearAll() {
    document.querySelectorAll('.filter-sidebar input[type="checkbox"], .filter-sidebar input[type="radio"]').forEach(el => {
      el.checked = false;
    });
    this.activeFilters = {
      categories: [],
      brands: [],
      availability: [],
      priceRange: null
    };
    this.applyFilters();
  },

  applyFilters() {
    let result = [...this.products];

    // Filter by category
    if (this.activeFilters.categories.length > 0) {
      result = result.filter(p => this.activeFilters.categories.includes(p.category));
    }

    // Filter by brand
    if (this.activeFilters.brands.length > 0) {
      result = result.filter(p => this.activeFilters.brands.includes(p.brand));
    }

    // Filter by stock
    if (this.activeFilters.availability.length > 0) {
      result = result.filter(p => {
        if (this.activeFilters.availability.includes('in_stock') && p.stockStatus === 'in_stock') return true;
        if (this.activeFilters.availability.includes('low_stock') && p.stockStatus === 'low_stock') return true;
        return false;
      });
    }

    // Filter by price
    if (this.activeFilters.priceRange) {
      const { min, max } = this.activeFilters.priceRange;
      result = result.filter(p => p.price >= min && p.price <= max);
    }

    // Sort Results
    if (this.currentSort === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.currentSort === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (this.currentSort === 'rating') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (this.currentSort === 'alpha') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // Default / Featured: featured items first, then new
      result.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        if (a.newArrival && !b.newArrival) return -1;
        if (!a.newArrival && b.newArrival) return 1;
        return 0;
      });
    }

    this.filtered = result;
    this.renderGrid();
    this.renderActiveChips();
  },

  renderFilterSidebar() {
    const categoriesSection = document.getElementById('filter-categories-options');
    const brandsSection = document.getElementById('filter-brands-options');
    
    if (categoriesSection) {
      // Get counts of categories in catalog
      const catCount = {};
      this.products.forEach(p => catCount[p.category] = (catCount[p.category] || 0) + 1);

      categoriesSection.innerHTML = RUJEEMART_DATA.categories.map(c => {
        const count = catCount[c.name] || 0;
        const isChecked = this.activeFilters.categories.includes(c.name) ? 'checked' : '';
        return `
          <label class="form-checkbox">
            <input type="checkbox" class="filter-checkbox filter-cat-input" value="${c.name}" ${isChecked}>
            <span>${c.name} (${count})</span>
          </label>
        `;
      }).join('');
    }

    if (brandsSection) {
      const brandCount = {};
      this.products.forEach(p => brandCount[p.brand] = (brandCount[p.brand] || 0) + 1);

      brandsSection.innerHTML = RUJEEMART_DATA.brands.map(b => {
        const count = brandCount[b.name] || 0;
        const isChecked = this.activeFilters.brands.includes(b.name) ? 'checked' : '';
        return `
          <label class="form-checkbox">
            <input type="checkbox" class="filter-checkbox filter-brand-input" value="${b.name}" ${isChecked}>
            <span>${b.name} (${count})</span>
          </label>
        `;
      }).join('');
    }
  },

  renderGrid() {
    const container = document.getElementById('listings-grid');
    const countVal = document.getElementById('listings-count-val');
    
    if (countVal) {
      countVal.textContent = this.filtered.length;
    }

    if (!container) return;

    if (this.filtered.length === 0) {
      container.innerHTML = `
        <div class="grid-span-all text-center" style="grid-column: span 12; padding: var(--space-64) 0;">
          <h2 style="margin-bottom: var(--space-16);">No products match your filters</h2>
          <p class="muted" style="margin-bottom: var(--space-24);">Try clearing some choices, adjusting price limits, or resetting filters.</p>
          <button class="btn btn-primary" data-action="clear-filters">Reset All Filters</button>
        </div>
      `;
      return;
    }

    let html = '';
    this.filtered.forEach(p => {
      const isWishlisted = window.Wishlist ? window.Wishlist.has(p.id) : false;
      const wishlistClass = isWishlisted ? 'active' : '';
      const wishlistFill = isWishlisted ? 'currentColor' : 'none';

      const ratingHtml = p.rating 
        ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> <span>${p.rating}</span>`
        : '<span>No reviews yet</span>';

      const badgesHtml = p.deal 
        ? '<span class="badge badge-deal">Deal</span>'
        : p.newArrival 
          ? '<span class="badge badge-new">New</span>'
          : p.stockStatus === 'low_stock'
            ? '<span class="badge badge-low-stock">Low Stock</span>'
            : '';

      html += `
        <div class="product-card" data-id="${p.id}">
          <div class="product-card-img-wrapper">
            <svg class="product-card-img" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" stroke-width="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="9" x2="15" y2="9"></line>
              <line x1="9" y1="13" x2="15" y2="13"></line>
            </svg>
            <div class="product-badges">${badgesHtml}</div>
            <button class="btn-wishlist ${wishlistClass}" data-action="wishlist-toggle" data-id="${p.id}" aria-label="Add to wishlist">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${wishlistFill}" stroke="currentColor" stroke-width="2">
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
    });

    container.innerHTML = html;
    
    // Sync wishlist indicators
    if (window.Wishlist) window.Wishlist.syncUI();
  },

  renderActiveChips() {
    const container = document.getElementById('active-chips-container');
    if (!container) return;

    let html = '';
    let count = 0;

    // Category chips
    this.activeFilters.categories.forEach(cat => {
      html += `
        <span class="active-chip">
          Category: ${cat}
          <button class="active-chip-remove" data-type="category" data-value="${cat}">&times;</button>
        </span>
      `;
      count++;
    });

    // Brand chips
    this.activeFilters.brands.forEach(brand => {
      html += `
        <span class="active-chip">
          Brand: ${brand}
          <button class="active-chip-remove" data-type="brand" data-value="${brand}">&times;</button>
        </span>
      `;
      count++;
    });

    // Stock chips
    this.activeFilters.availability.forEach(avail => {
      const label = avail === 'in_stock' ? 'In Stock' : 'Low Stock';
      html += `
        <span class="active-chip">
          Availability: ${label}
          <button class="active-chip-remove" data-type="availability" data-value="${avail}">&times;</button>
        </span>
      `;
      count++;
    });

    // Price chips
    if (this.activeFilters.priceRange) {
      const { min, max } = this.activeFilters.priceRange;
      html += `
        <span class="active-chip">
          Price: CAD $${min} - CAD $${max}
          <button class="active-chip-remove" data-type="price">&times;</button>
        </span>
      `;
      count++;
    }

    if (count > 0) {
      html += `<button class="clear-all-filters" data-action="clear-filters">Clear All</button>`;
      container.innerHTML = html;
      container.style.display = 'flex';
    } else {
      container.style.display = 'none';
      container.innerHTML = '';
    }
  }
};

// Auto-init if appropriate container exists
if (document.getElementById('listings-grid') || document.getElementById('filter-categories-options')) {
  ShopFilters.init();
}
