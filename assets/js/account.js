/**
 * RujeeMart Account & Tracking Controller
 */

window.Account = {
  defaultAddresses: [
    { id: 'addr_1', label: 'Home (Default)', name: 'Jinesh Chandra', street: '120 Bay St, Apt 405', city: 'Toronto', province: 'ON', postal: 'M5J 2N8', phone: '416-555-0144' },
    { id: 'addr_2', label: 'Office', name: 'Jinesh Chandra', street: '100 Yonge St, Suite 1200', city: 'Toronto', province: 'ON', postal: 'M5C 2W1', phone: '416-555-0199' }
  ],

  init() {
    this.initAddresses();
    this.initProfile();
    this.initOrdersHistory();
    this.initOrderDetail();
    this.initOrderTracking();
  },

  initAddresses() {
    const list = document.getElementById('account-addresses-list');
    if (!list) return;

    let addresses = this.defaultAddresses;
    try {
      const saved = localStorage.getItem('rujeemart_demo_addresses');
      if (saved) addresses = JSON.parse(saved);
      else localStorage.setItem('rujeemart_demo_addresses', JSON.stringify(addresses));
    } catch (e) {}

    this.renderAddresses(addresses, list);

    // Bind Address Form
    const form = document.getElementById('add-address-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const label = document.getElementById('addr-label').value;
        const name = document.getElementById('addr-name').value;
        const street = document.getElementById('addr-street').value;
        const city = document.getElementById('addr-city').value;
        const prov = document.getElementById('addr-province').value;
        const post = document.getElementById('addr-postal').value;
        const phone = document.getElementById('addr-phone').value;

        const newAddr = {
          id: 'addr_' + Date.now(),
          label, name, street, city, province: prov, postal: post, phone
        };

        addresses.push(newAddr);
        localStorage.setItem('rujeemart_demo_addresses', JSON.stringify(addresses));
        this.renderAddresses(addresses, list);
        form.reset();
        window.RujeeMart.showToast('Address Added', 'Your new address has been saved.', 'success');
      });
    }
  },

  renderAddresses(addresses, container) {
    if (addresses.length === 0) {
      container.innerHTML = '<p class="muted">No addresses saved yet.</p>';
      return;
    }

    let html = '';
    addresses.forEach((addr, idx) => {
      html += `
        <div class="checkout-panel" style="margin-bottom: var(--space-16);">
          <div class="mobile-wrap-row" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-8);">
            <h4 style="font-family: var(--font-headings); font-weight: var(--weight-body-bold);">${addr.label}</h4>
            ${idx === 0 ? '<span class="badge badge-new" style="background-color: var(--green-100); color: var(--green-900);">Default</span>' : ''}
          </div>
          <p style="font-size: var(--text-supporting); line-height: var(--lh-body); margin-bottom: var(--space-8);">
            <strong>${addr.name}</strong><br>
            ${addr.street}<br>
            ${addr.city}, ${addr.province} ${addr.postal}<br>
            Phone: ${addr.phone}
          </p>
          <button class="btn btn-tertiary" onclick="Account.deleteAddress('${addr.id}')" style="color: var(--sale); font-size: var(--text-micro);">Delete Address</button>
        </div>
      `;
    });
    container.innerHTML = html;
  },

  deleteAddress(id) {
    try {
      let saved = localStorage.getItem('rujeemart_demo_addresses');
      if (saved) {
        let list = JSON.parse(saved);
        list = list.filter(a => a.id !== id);
        localStorage.setItem('rujeemart_demo_addresses', JSON.stringify(list));
        window.RujeeMart.showToast('Address Deleted', 'Saved address removed.', 'info');
        const container = document.getElementById('account-addresses-list');
        if (container) this.renderAddresses(list, container);
      }
    } catch(e) {}
  },

  initProfile() {
    const form = document.getElementById('account-profile-form');
    if (!form) return;

    // Load defaults if any
    const savedName = localStorage.getItem('rujeemart_demo_user_name') || 'Jinesh Chandra';
    const savedEmail = localStorage.getItem('rujeemart_demo_user_email') || 'jinesh@rujeemart.ca';
    const savedPhone = localStorage.getItem('rujeemart_demo_user_phone') || '416-555-0144';

    document.getElementById('profile-name').value = savedName;
    document.getElementById('profile-email').value = savedEmail;
    document.getElementById('profile-phone').value = savedPhone;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('profile-name').value;
      const email = document.getElementById('profile-email').value;
      const phone = document.getElementById('profile-phone').value;

      localStorage.setItem('rujeemart_demo_user_name', name);
      localStorage.setItem('rujeemart_demo_user_email', email);
      localStorage.setItem('rujeemart_demo_user_phone', phone);

      window.RujeeMart.showToast('Profile Saved', 'Your account preferences have been updated.', 'success');
    });
  },

  initOrdersHistory() {
    const list = document.getElementById('account-orders-list');
    if (!list) return;

    let history = this.getMockOrderHistory();
    this.renderOrdersHistory(history, list);
  },

  getMockOrderHistory() {
    let history = [];
    try {
      const saved = localStorage.getItem('rujeemart_demo_orders_history');
      if (saved) {
        history = JSON.parse(saved);
      } else {
        // Seed a demo order history
        history = [
          {
            orderId: 'RM-DEMO-1042',
            date: '2026-08-10',
            total: 3548, // in cents
            items: [
              { name: 'Samahan Herbal Tea', quantity: 2, priceCents: 1499 }
            ],
            trackingStatus: 'delivered'
          },
          {
            orderId: 'RM-DEMO-0985',
            date: '2026-06-15',
            total: 2149,
            items: [
              { name: 'Premium Red Basmati Rice', quantity: 1, priceCents: 899 },
              { name: 'Roasted Curry Powder', quantity: 1, priceCents: 450 }
            ],
            trackingStatus: 'delivered'
          }
        ];
        localStorage.setItem('rujeemart_demo_orders_history', JSON.stringify(history));
      }
    } catch (e) {}
    return history;
  },

  renderOrdersHistory(history, container) {
    if (history.length === 0) {
      container.innerHTML = `
        <div class="text-center" style="padding: var(--space-32) 0;">
          <p class="muted" style="margin-bottom: var(--space-16);">You haven't placed any orders yet.</p>
          <a href="shop.html" class="btn btn-primary">Place a Demo Order</a>
        </div>
      `;
      return;
    }

    let html = `
      <div class="responsive-table">
        <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: var(--text-supporting);">
          <thead>
            <tr style="border-bottom: 2px solid var(--border); color: var(--green-950);">
              <th style="padding: var(--space-12) var(--space-8);">Order ID</th>
              <th style="padding: var(--space-12) var(--space-8);">Date</th>
              <th style="padding: var(--space-12) var(--space-8);">Status</th>
              <th style="padding: var(--space-12) var(--space-8);">Total</th>
              <th style="padding: var(--space-12) var(--space-8); text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
    `;

    history.forEach(order => {
      const statusLabel = order.trackingStatus.toUpperCase();
      const statusBadge = order.trackingStatus === 'delivered' 
        ? `<span class="badge badge-new" style="background-color: var(--green-100); color: var(--green-900);">${statusLabel}</span>`
        : order.trackingStatus === 'shipped' || order.trackingStatus === 'out_for_delivery'
          ? `<span class="badge" style="background-color: var(--amber-100); color: var(--warning);">${statusLabel}</span>`
          : `<span class="badge" style="background-color: #e5f0fa; color: var(--focus);">${statusLabel}</span>`;

      html += `
        <tr style="border-bottom: 1px solid var(--border);">
          <td style="padding: var(--space-16) var(--space-8); font-weight: var(--weight-body-bold);">${order.orderId}</td>
          <td style="padding: var(--space-16) var(--space-8);">${order.date}</td>
          <td style="padding: var(--space-16) var(--space-8);">${statusBadge}</td>
          <td style="padding: var(--space-16) var(--space-8);">CAD $${(order.total / 100).toFixed(2)}</td>
          <td style="padding: var(--space-16) var(--space-8); text-align: right;">
            <a href="account-order.html?id=${order.orderId}" class="btn btn-secondary" style="height: 32px; padding: 0 var(--space-12); font-size: var(--text-micro);">Details</a>
          </td>
        </tr>
      `;
    });

    html += `</tbody></table></div>`;
    container.innerHTML = html;
  },

  initOrderDetail() {
    const panel = document.getElementById('account-order-detail-panel');
    if (!panel) return;

    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('id');
    
    if (!orderId) {
      panel.innerHTML = '<p class="muted">Order not specified.</p>';
      return;
    }

    const history = this.getMockOrderHistory();
    const order = history.find(o => o.orderId === orderId);

    if (!order) {
      panel.innerHTML = '<p class="muted">Order not found.</p>';
      return;
    }

    // Render detail
    let itemsHtml = '';
    order.items.forEach(item => {
      itemsHtml += `
        <div class="mobile-wrap-row" style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border); padding: var(--space-12) 0;">
          <div>
            <strong style="color: var(--green-950);">${item.name}</strong>
            <div class="muted" style="font-size: var(--text-micro);">Qty: ${item.quantity}</div>
          </div>
          <span style="font-weight: var(--weight-body-bold);">CAD $${((item.priceCents * item.quantity) / 100).toFixed(2)}</span>
        </div>
      `;
    });

    const sub = order.subtotal || order.items.reduce((s, i) => s + (i.priceCents * i.quantity), 0);
    const shp = order.shipping || 0;
    const tx = order.tax || 0;
    const disc = order.discount || 0;
    const tot = order.total;

    let detailHtml = `
      <div class="mobile-wrap-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-24); border-bottom: 1px solid var(--border); padding-bottom: var(--space-16);">
        <div>
          <h2 style="font-size: var(--text-h3-desktop);">Order ${order.orderId}</h2>
          <p class="muted">Placed on ${order.date}</p>
        </div>
        <a href="track-order.html?id=${order.orderId}" class="btn btn-primary" style="height: 38px; padding: 0 var(--space-16); font-size: var(--text-supporting);">Track Delivery</a>
      </div>

      <div class="checkout-panel" style="margin-bottom: var(--space-24);">
        <h3 style="font-size: var(--text-supporting); margin-bottom: var(--space-16); text-transform: uppercase;">Items Ordered</h3>
        ${itemsHtml}
      </div>

      <div class="checkout-panel">
        <h3 style="font-size: var(--text-supporting); margin-bottom: var(--space-16); text-transform: uppercase;">Summary</h3>
        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-8);">
          <span>Subtotal</span>
          <span>CAD $${(sub / 100).toFixed(2)}</span>
        </div>
        ${disc > 0 ? `
        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-8); color: var(--sale);">
          <span>Discount Applied</span>
          <span>- CAD $${(disc / 100).toFixed(2)}</span>
        </div>
        ` : ''}
        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-8);">
          <span>Shipping (Estimated)</span>
          <span>${shp === 0 ? 'Free' : `CAD $${(shp / 100).toFixed(2)}`}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-8);">
          <span>Taxes (HST/GST)</span>
          <span>CAD $${(tx / 100).toFixed(2)}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-family: var(--font-headings); font-size: var(--text-body-large); font-weight: var(--weight-h1); border-top: 1px solid var(--border); padding-top: var(--space-12); margin-top: var(--space-12); color: var(--green-950);">
          <span>Grand Total</span>
          <span>CAD $${(tot / 100).toFixed(2)}</span>
        </div>
      </div>
    `;

    panel.innerHTML = detailHtml;
  },

  initOrderTracking() {
    const trackingWrapper = document.getElementById('tracking-timeline-wrapper');
    if (!trackingWrapper) return;

    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('id');

    if (orderId) {
      this.simulateTracking(orderId, trackingWrapper);
    }

    const form = document.getElementById('track-order-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const idInput = document.getElementById('track-order-id').value.trim();
        if (idInput) {
          window.location.href = `track-order.html?id=${encodeURIComponent(idInput)}`;
        }
      });
    }
  },

  simulateTracking(orderId, container) {
    const history = this.getMockOrderHistory();
    // Check local history or find in mocked list
    let order = history.find(o => o.orderId === orderId);
    
    if (!order) {
      // Create a dummy dynamic order for any searched order ID in search view
      order = {
        orderId,
        date: new Date().toLocaleDateString('en-CA'),
        total: 4500,
        trackingStatus: 'confirmed',
        items: [{ name: 'Ceylon Cinnamon Sticks', priceCents: 950, quantity: 1 }]
      };
    }

    // Determine status steps index
    // Steps: Confirmed -> Packed -> Shipped -> Out for delivery -> Delivered
    const steps = ['confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered'];
    
    // Simulating tracking updates: If last order was created recently, we can simulate its status
    let currentStatusIndex = steps.indexOf(order.trackingStatus);
    if (currentStatusIndex === -1) currentStatusIndex = 0;

    // Simulate progress: If it is 'confirmed' (from a checkout order), let's make it 'packed' or 'shipped' for interactive demo
    if (order.trackingStatus === 'confirmed') {
      currentStatusIndex = 1; // packed
    }

    let stepsHtml = '';
    steps.forEach((step, idx) => {
      let stepClass = '';
      if (idx === currentStatusIndex) stepClass = 'active';
      else if (idx < currentStatusIndex) stepClass = 'complete';

      const label = step.replace(/_/g, ' ').toUpperCase();
      const stepIndicator = idx < currentStatusIndex ? '&#10003;' : (idx + 1);

      stepsHtml += `
        <div class="timeline-step ${stepClass}">
          <div class="timeline-dot">${stepIndicator}</div>
          <div class="timeline-label">${label}</div>
        </div>
      `;
    });

    container.innerHTML = `
      <div class="checkout-panel" style="margin-bottom: var(--space-32);">
        <h2 style="font-size: var(--text-h3-desktop); margin-bottom: var(--space-8);">Status of Order ${order.orderId}</h2>
        <p class="muted">Estimated Delivery: <strong>Calculated at checkout</strong></p>
        
        <div class="timeline">
          ${stepsHtml}
        </div>
      </div>

      <div class="checkout-panel">
        <h3 style="font-size: var(--text-supporting); margin-bottom: var(--space-16); text-transform: uppercase;">Troubleshooting</h3>
        <ul class="footer-links" style="padding-left: var(--space-16); list-style: disc; color: var(--muted);">
          <li style="margin-bottom: var(--space-8);"><a href="faq.html" style="color: var(--green-800); text-decoration: underline;">Where is my package?</a></li>
          <li style="margin-bottom: var(--space-8);"><a href="delivery.html" style="color: var(--green-800); text-decoration: underline;">Review delivery times.</a></li>
          <li style="margin-bottom: 0;"><a href="contact.html" style="color: var(--green-800); text-decoration: underline;">Contact RujeeMart Customer Support.</a></li>
        </ul>
      </div>
    `;
  }
};

// Initialize
Account.init();
