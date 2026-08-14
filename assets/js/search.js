/**
 * RujeeMart Autocomplete Search Controller
 */

window.Search = {
  popularSearches: ['herbal', 'baby powder', 'curry powder', 'butter cake', 'cinnamon', 'samahan'],
  recentSearchesKey: 'rujeemart_demo_recent_searches',

  init() {
    this.bindEvents();
  },

  getRecentSearches() {
    try {
      const data = localStorage.getItem(this.recentSearchesKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  },

  addRecentSearch(query) {
    if (!query || query.trim().length < 2) return;
    const clean = query.trim().toLowerCase();
    let searches = this.getRecentSearches();
    searches = searches.filter(s => s !== clean);
    searches.unshift(clean);
    searches = searches.slice(0, 5); // Max 5 recent searches
    localStorage.setItem(this.recentSearchesKey, JSON.stringify(searches));
  },

  bindEvents() {
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
      const form = input.closest('.search-form');
      const suggestions = form ? form.querySelector('.search-suggestions') : null;
      
      if (!suggestions) return;
      
      input.addEventListener('focus', () => {
        this.renderSuggestions(input.value, suggestions);
      });
      
      input.addEventListener('input', (e) => {
        this.renderSuggestions(e.target.value, suggestions);
      });
      
      // Close overlay on click outside
      document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !suggestions.contains(e.target)) {
          suggestions.style.display = 'none';
        }
      });
      
      // Form submit
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value.trim();
        if (val) {
          this.addRecentSearch(val);
          window.location.href = `search.html?q=${encodeURIComponent(val)}`;
        }
      });
    });
  },

  renderSuggestions(query, container) {
    const trimmed = query.trim().toLowerCase();
    
    if (trimmed.length < 2) {
      // Render Popular & Recent searches
      const recent = this.getRecentSearches();
      
      let html = '';
      
      if (recent.length > 0) {
        html += `
          <div class="suggestion-section-title">Recent Searches</div>
          <ul class="suggestion-list">
            ${recent.map(s => `
              <li class="suggestion-item">
                <a href="search.html?q=${encodeURIComponent(s)}" class="suggestion-link" style="padding: var(--space-4) var(--space-8);">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: var(--space-8); color: var(--muted);"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  ${s}
                </a>
              </li>
            `).join('')}
          </ul>
        `;
      }
      
      html += `
        <div class="suggestion-section-title">Popular Searches</div>
        <ul class="suggestion-list">
          ${this.popularSearches.map(s => `
            <li class="suggestion-item">
              <a href="search.html?q=${encodeURIComponent(s)}" class="suggestion-link" style="padding: var(--space-4) var(--space-8);">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right: var(--space-8); color: var(--muted);"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                ${s}
              </a>
            </li>
          `).join('')}
        </ul>
      `;
      
      container.innerHTML = html;
      container.style.display = 'block';
      return;
    }
    
    // Filter Products, Categories, Brands
    const matchesProducts = RUJEEMART_DATA.products.filter(p => 
      p.name.toLowerCase().includes(trimmed) || 
      p.brand.toLowerCase().includes(trimmed) || 
      p.category.toLowerCase().includes(trimmed)
    ).slice(0, 5);
    
    const matchesCategories = RUJEEMART_DATA.categories.filter(c => 
      c.name.toLowerCase().includes(trimmed)
    ).slice(0, 2);
    
    const matchesBrands = RUJEEMART_DATA.brands.filter(b => 
      b.name.toLowerCase().includes(trimmed)
    ).slice(0, 2);
    
    let html = '';
    
    if (matchesProducts.length === 0 && matchesCategories.length === 0 && matchesBrands.length === 0) {
      container.innerHTML = `
        <div class="text-center muted" style="padding: var(--space-16) 0; font-size: var(--text-supporting);">
          No results found for "${query}"
        </div>
      `;
      container.style.display = 'block';
      return;
    }
    
    // Products
    if (matchesProducts.length > 0) {
      html += `<div class="suggestion-section-title">Products</div><ul class="suggestion-list">`;
      matchesProducts.forEach(p => {
        html += `
          <li class="suggestion-item">
            <a href="product.html?slug=${p.slug}" class="suggestion-link">
              <div class="suggestion-item-img">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green-800)" stroke-width="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                </svg>
              </div>
              <div class="suggestion-product-info">
                <div class="suggestion-product-name">${p.name}</div>
                <div class="suggestion-product-meta">${p.brand} | ${p.size}</div>
              </div>
              <div class="suggestion-product-price">CAD $${p.price.toFixed(2)}</div>
            </a>
          </li>
        `;
      });
      html += `</ul>`;
    }
    
    // Categories
    if (matchesCategories.length > 0) {
      html += `<div class="suggestion-section-title">Categories</div><ul class="suggestion-list">`;
      matchesCategories.forEach(c => {
        html += `
          <li class="suggestion-item">
            <a href="category.html?slug=${c.slug}" class="suggestion-link" style="padding: var(--space-8);">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--green-800);"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
              <span>${c.name}</span>
            </a>
          </li>
        `;
      });
      html += `</ul>`;
    }
    
    // Brands
    if (matchesBrands.length > 0) {
      html += `<div class="suggestion-section-title">Brands</div><ul class="suggestion-list">`;
      matchesBrands.forEach(b => {
        html += `
          <li class="suggestion-item">
            <a href="brand.html?slug=${b.slug}" class="suggestion-link" style="padding: var(--space-8);">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--amber-600);"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
              <span>${b.name}</span>
            </a>
          </li>
        `;
      });
      html += `</ul>`;
    }
    
    container.innerHTML = html;
    container.style.display = 'block';
  }
};

Search.init();
