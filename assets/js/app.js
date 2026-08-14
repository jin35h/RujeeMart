/**
 * RujeeMart Prototype Core Application Bootstrap
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderSticky();
  initMobileBottomNav();
  initAccordions();
  initCookieBanner();
  initScrollTransitions();
});

// Sticky header behavior
function initHeaderSticky() {
  const header = document.querySelector('header.site-header');
  if (!header) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  });
}

// Active link highlighting for bottom mobile nav
function initMobileBottomNav() {
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.mobile-nav-item');
  
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href && currentPath.endsWith(href)) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

// Collapsible accordion boxes (used in FAQs and details)
function initAccordions() {
  document.addEventListener('click', (e) => {
    const header = e.target.closest('.accordion-header');
    if (!header) return;
    
    const accordion = header.closest('.accordion');
    if (!accordion) return;
    
    const isExpanded = accordion.classList.contains('active');
    
    // Toggle active state
    accordion.classList.toggle('active');
    header.setAttribute('aria-expanded', !isExpanded);
  });
}

// GDPR Cookie consent mockup
function initCookieBanner() {
  const banner = document.getElementById('cookie-consent-banner');
  if (!banner) return;
  
  const consentGiven = localStorage.getItem('rujeemart_demo_cookie_consent');
  if (!consentGiven) {
    banner.style.display = 'block';
  }
  
  document.getElementById('cookie-accept-btn')?.addEventListener('click', () => {
    localStorage.setItem('rujeemart_demo_cookie_consent', 'accepted');
    banner.style.display = 'none';
  });
  
  document.getElementById('cookie-reject-btn')?.addEventListener('click', () => {
    localStorage.setItem('rujeemart_demo_cookie_consent', 'rejected');
    banner.style.display = 'none';
  });
}

// Subtle scroll reveal animation helper
function initScrollTransitions() {
  // Check reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
  });
}

// Global System Toast Alerts
window.RujeeMart = {
  showToast(title, message, type = 'success') {
    let container = document.getElementById('toast-notification-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-notification-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    
    toast.innerHTML = `
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" aria-label="Close alert">&times;</button>
    `;
    
    container.appendChild(toast);
    
    // Bind close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.remove();
    });
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
      toast.style.animation = 'fadeOut 300ms forwards';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  },
  
  // Format price helper
  formatMoney(cents) {
    return `CAD $${(cents / 100).toFixed(2)}`;
  }
};

// CSS FadeOut animation injection
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeOut {
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(10px); }
  }
`;
document.head.appendChild(style);
