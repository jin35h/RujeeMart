/**
 * RujeeMart Checkout Flow Controller
 */

window.Checkout = {
  currentStep: 1, // 1: Contact, 2: Shipping, 3: Payment, 4: Review
  shippingRates: [
    { id: 'std', name: 'Standard Delivery', priceCents: 999, days: '3-5 business days' },
    { id: 'exp', name: 'Express Delivery', priceCents: 1899, days: '1-2 business days' }
  ],
  selectedRateId: 'std',

  init() {
    if (!document.getElementById('checkout-steps-form')) return;
    
    this.renderSummary();
    this.bindEvents();
    this.showStep(1);
  },

  bindEvents() {
    // Nav buttons
    document.querySelectorAll('[data-action="next-step"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.nextStep();
      });
    });

    document.querySelectorAll('[data-action="prev-step"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.prevStep();
      });
    });

    // Shipping selection
    document.addEventListener('change', (e) => {
      const rateInput = e.target.closest('.shipping-rate-input');
      if (rateInput) {
        this.selectedRateId = rateInput.value;
        this.renderSummary();
      }
    });

    // Form submission (final step)
    const form = document.getElementById('checkout-steps-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitOrder();
      });
    }

    // Coupon input on checkout page
    document.getElementById('checkout-coupon-btn')?.addEventListener('click', (e) => {
      e.preventDefault();
      const input = document.getElementById('checkout-coupon-input');
      const code = input.value.trim().toUpperCase();
      
      if (RUJEEMART_DATA.settings.promoCodes[code]) {
        localStorage.setItem('rujeemart_demo_promo_code', code);
        this.renderSummary();
        window.RujeeMart.showToast('Coupon Applied', `Code "${code}" has been applied.`, 'success');
        input.value = '';
      } else {
        window.RujeeMart.showToast('Invalid Coupon', 'The promo code entered is invalid or expired.', 'error');
      }
    });
  },

  showStep(stepNum) {
    this.currentStep = stepNum;
    
    // Toggle active classes on steps nav
    document.querySelectorAll('.checkout-step-nav-item').forEach((item, idx) => {
      if (idx + 1 === stepNum) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Toggle panels visibility
    document.querySelectorAll('.checkout-step-panel').forEach((panel, idx) => {
      if (idx + 1 === stepNum) {
        panel.style.display = 'block';
      } else {
        panel.style.display = 'none';
      }
    });

    // If step 4 (Review), compile data
    if (stepNum === 4) {
      this.compileReviewPanel();
    }

    // Scroll to top of form
    document.getElementById('checkout-steps-form').scrollIntoView({ behavior: 'smooth' });
  },

  nextStep() {
    if (this.validateStep(this.currentStep)) {
      this.showStep(this.currentStep + 1);
    }
  },

  prevStep() {
    if (this.currentStep > 1) {
      this.showStep(this.currentStep - 1);
    }
  },

  validateStep(stepNum) {
    // Simple validation per step
    let isValid = true;
    const errors = [];

    if (stepNum === 1) {
      const email = document.getElementById('checkout-email');
      if (!email.value || !email.value.includes('@')) {
        isValid = false;
        errors.push('Please enter a valid email address.');
        email.style.borderColor = 'var(--error)';
      } else {
        email.style.borderColor = '';
      }
    } else if (stepNum === 2) {
      const firstName = document.getElementById('checkout-firstname');
      const lastName = document.getElementById('checkout-lastname');
      const address = document.getElementById('checkout-address');
      const city = document.getElementById('checkout-city');
      const postalCode = document.getElementById('checkout-postal');
      
      const fields = [firstName, lastName, address, city, postalCode];
      
      fields.forEach(f => {
        if (!f.value.trim()) {
          isValid = false;
          f.style.borderColor = 'var(--error)';
        } else {
          f.style.borderColor = '';
        }
      });

      if (!isValid) {
        errors.push('All address fields are required.');
      }
      
      // Basic Canadian postal code validation (A1A 1A1 or A1A1A1)
      if (postalCode.value) {
        const cleanedPc = postalCode.value.replace(/\s+/g, '').toUpperCase();
        const pcRegex = /^[A-Z]\d[A-Z]\d[A-Z]\d$/;
        if (!pcRegex.test(cleanedPc)) {
          isValid = false;
          postalCode.style.borderColor = 'var(--error)';
          errors.push('Please enter a valid Canadian postal code (e.g. M5C 2W1).');
        }
      }
    } else if (stepNum === 3) {
      const cardName = document.getElementById('checkout-cardname');
      const cardNumber = document.getElementById('checkout-cardnumber');
      const cardExpiry = document.getElementById('checkout-cardexpiry');
      const cardCvv = document.getElementById('checkout-cardcvv');
      
      const fields = [cardName, cardNumber, cardExpiry, cardCvv];
      fields.forEach(f => {
        if (!f.value.trim()) {
          isValid = false;
          f.style.borderColor = 'var(--error)';
        } else {
          f.style.borderColor = '';
        }
      });
      
      if (!isValid) {
        errors.push('Please fill in card details. (Remember: this is a mockup - enter dummy values).');
      }
    }

    if (!isValid) {
      alert(errors.join('\n'));
    }
    
    return isValid;
  },

  compileReviewPanel() {
    const email = document.getElementById('checkout-email').value;
    const name = `${document.getElementById('checkout-firstname').value} ${document.getElementById('checkout-lastname').value}`;
    const address = `${document.getElementById('checkout-address').value}, ${document.getElementById('checkout-city').value}, ${document.getElementById('checkout-province').value}, ${document.getElementById('checkout-postal').value}`;
    const rate = this.shippingRates.find(r => r.id === this.selectedRateId);

    document.getElementById('review-contact-val').innerHTML = `<strong>Email:</strong> ${email}`;
    document.getElementById('review-shipping-val').innerHTML = `<strong>Ship To:</strong> ${name}<br>${address}`;
    document.getElementById('review-method-val').innerHTML = `<strong>Method:</strong> ${rate.name} (${rate.days})`;
  },

  renderSummary() {
    const summaryContainer = document.getElementById('checkout-summary-items');
    if (!summaryContainer) return;

    const items = window.Cart ? window.Cart.items : [];
    if (items.length === 0) {
      summaryContainer.innerHTML = '<p class="muted">No items in cart</p>';
      return;
    }

    let html = '';
    items.forEach(item => {
      html += `
        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-12); font-size: var(--text-supporting);">
          <span style="max-width: 70%;">${item.name} <span class="muted">x${item.quantity}</span></span>
          <span style="font-weight: var(--weight-body-bold);">CAD $${((item.priceCents * item.quantity) / 100).toFixed(2)}</span>
        </div>
      `;
    });
    summaryContainer.innerHTML = html;

    // Get math from Cart but replace shipping with checkout selected rate
    const subtotal = items.reduce((sum, item) => sum + (item.priceCents * item.quantity), 0);
    const selectedRate = this.shippingRates.find(r => r.id === this.selectedRateId);
    let shipping = selectedRate.priceCents;
    
    // Free shipping threshold check
    const threshold = RUJEEMART_DATA.settings.freeShippingThresholdCents;
    if (subtotal >= threshold) {
      shipping = 0;
    }
    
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

    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = Math.round(taxableAmount * 0.13);
    const total = taxableAmount + shipping + tax;

    document.getElementById('checkout-subtotal-val').textContent = `CAD $${(subtotal / 100).toFixed(2)}`;
    
    if (shipping === 0) {
      document.getElementById('checkout-shipping-val').textContent = 'Free';
    } else {
      document.getElementById('checkout-shipping-val').textContent = `CAD $${(shipping / 100).toFixed(2)}`;
    }
    
    document.getElementById('checkout-tax-val').textContent = `CAD $${(tax / 100).toFixed(2)}`;
    
    if (discount > 0) {
      document.getElementById('checkout-discount-row').style.display = 'flex';
      document.getElementById('checkout-discount-val').textContent = `- CAD $${(discount / 100).toFixed(2)}`;
    } else {
      document.getElementById('checkout-discount-row').style.display = 'none';
    }

    document.getElementById('checkout-total-val').textContent = `CAD $${(total / 100).toFixed(2)}`;
  },

  submitOrder() {
    const orderId = `RM-DEMO-${Math.floor(1000 + Math.random() * 9000)}`;
    const email = document.getElementById('checkout-email').value;
    const name = `${document.getElementById('checkout-firstname').value} ${document.getElementById('checkout-lastname').value}`;
    const address = `${document.getElementById('checkout-address').value}, ${document.getElementById('checkout-city').value}, ${document.getElementById('checkout-province').value}, ${document.getElementById('checkout-postal').value}`;
    const totals = this.getTotalsData();

    const orderData = {
      orderId,
      date: new Date().toLocaleDateString('en-CA'),
      email,
      name,
      address,
      items: [...window.Cart.items],
      shipping: totals.shipping,
      tax: totals.tax,
      discount: totals.discount,
      subtotal: totals.subtotal,
      total: totals.total,
      trackingStatus: 'confirmed' // Confirmed -> Packed -> Shipped -> Out for delivery -> Delivered
    };

    // Save order data to local history
    localStorage.setItem('rujeemart_demo_last_order', JSON.stringify(orderData));
    
    // Save to user orders list
    let ordersList = [];
    try {
      const hist = localStorage.getItem('rujeemart_demo_orders_history');
      if (hist) ordersList = JSON.parse(hist);
    } catch (e) {}
    
    ordersList.unshift(orderData);
    localStorage.setItem('rujeemart_demo_orders_history', JSON.stringify(ordersList));

    // Clear cart & active promo
    if (window.Cart) window.Cart.clear();
    localStorage.removeItem('rujeemart_demo_promo_code');

    // Redirect to confirmation
    window.location.href = `order-confirmation.html`;
  },

  getTotalsData() {
    const items = window.Cart ? window.Cart.items : [];
    const subtotal = items.reduce((sum, item) => sum + (item.priceCents * item.quantity), 0);
    const selectedRate = this.shippingRates.find(r => r.id === this.selectedRateId);
    let shipping = selectedRate.priceCents;
    
    const threshold = RUJEEMART_DATA.settings.freeShippingThresholdCents;
    if (subtotal >= threshold) {
      shipping = 0;
    }
    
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

    const taxableAmount = Math.max(0, subtotal - discount);
    const tax = Math.round(taxableAmount * 0.13);
    const total = taxableAmount + shipping + tax;

    return { subtotal, shipping, discount, tax, total };
  }
};

// Initialize
Checkout.init();
