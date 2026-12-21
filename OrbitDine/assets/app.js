document.addEventListener('DOMContentLoaded', () => {
  const data = window.OrbitDineData || { restUrl: '/wp-json/dine/v1', siteUrl: '/', currency: '₹', products: [] };
  const currency = data.currency || '₹';

  // ---- 0. Animated Restaurant Vendor Login (?view=login) ----
  const loginForm = document.getElementById('odLoginForm');
  if (loginForm) {
    const loginCard = document.getElementById('odLoginCard');
    const errEl = document.getElementById('odLoginError');
    const submitBtn = document.getElementById('odLoginSubmitBtn');
    const passInput = document.getElementById('odLoginPass');
    const togglePass = document.getElementById('odTogglePass');

    if (togglePass && passInput) {
      togglePass.addEventListener('click', () => {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        togglePass.textContent = isPass ? '🙈' : '👁️';
      });
    }

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      errEl.textContent = '';
      loginCard.classList.remove('shake');

      const username = document.getElementById('odLoginUser').value.trim();
      const password = passInput.value;
      const remember = document.getElementById('odRememberMe').checked;

      if (!username || !password) {
        errEl.textContent = 'Please enter your email/username and password.';
        void loginCard.offsetWidth;
        loginCard.classList.add('shake');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = '🔥 Opening Kitchen...';

      try {
        const res = await fetch(`${data.restUrl}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ username, password, remember }),
        });
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.message || 'Invalid email/username or password.');
        }
        submitBtn.textContent = '✓ Welcome Back!';
        window.location.href = json.redirect || '/dashboard/';
      } catch (err) {
        errEl.textContent = err.message;
        void loginCard.offsetWidth;
        loginCard.classList.add('shake');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enter Kitchen Dashboard →';
      }
    });
    return;
  }

  // ---- 1. Vendor Registration Wizard (?view=register) ----
  const step1 = document.getElementById('odStep1');
  if (step1) {
    const step2 = document.getElementById('odStep2');
    const step3 = document.getElementById('odStep3');
    const pill1 = document.getElementById('stepPill1');
    const pill2 = document.getElementById('stepPill2');
    const pill3 = document.getElementById('stepPill3');

    document.getElementById('toStep2Btn').addEventListener('click', () => {
      const email = document.getElementById('regEmail').value.trim();
      if (!email || !email.includes('@')) return alert('Please enter a valid email address.');
      step1.classList.add('od-hidden');
      step2.classList.remove('od-hidden');
      pill1.classList.replace('active', 'done');
      pill2.classList.add('active');
    });

    document.getElementById('backToStep1Btn').addEventListener('click', () => {
      step2.classList.add('od-hidden');
      step1.classList.remove('od-hidden');
      pill2.classList.remove('active');
      pill1.classList.replace('done', 'active');
    });

    document.getElementById('submitVendorBtn').addEventListener('click', async () => {
      const btn = document.getElementById('submitVendorBtn');
      const err = document.getElementById('regError');
      err.textContent = '';

      const payload = {
        owner: document.getElementById('regOwner').value.trim(),
        email: document.getElementById('regEmail').value.trim(),
        password: document.getElementById('regPass').value,
        restaurant_name: document.getElementById('regRestName').value.trim() || 'My Restaurant',
        whatsapp: document.getElementById('regWhatsApp').value.trim(),
        cuisine: document.getElementById('regCuisine').value.trim() || 'Multi-Cuisine',
        tables: parseInt(document.getElementById('regTables').value, 10) || 6,
        service_mode: document.getElementById('regMode').value,
      };

      btn.disabled = true;
      btn.textContent = 'Creating Store & Demo...';
      try {
        const res = await fetch(`${data.restUrl}/register-vendor`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const json = await res.json();
        if (!res.ok || !json.success) {
          throw new Error(json.message || 'Registration failed.');
        }

        document.getElementById('setupStoreTitle').textContent = `${json.vendor.name} Is Live!`;
        document.getElementById('setupStoreUrl').textContent = json.store_url;
        document.getElementById('previewDemoBtn').href = json.demo_url;

        const menuCard = document.querySelectorAll('.od-setup-card')[2];
        if (menuCard && !menuCard.querySelector('.od-dash-link')) {
          const dashLink = document.createElement('a');
          dashLink.className = 'od-btn-primary od-dash-link';
          dashLink.href = json.admin_url;
          dashLink.target = '_blank';
          dashLink.style.cssText = 'margin-top:12px;padding:8px 16px;font-size:0.84rem;';
          dashLink.textContent = 'Open Vendor Dashboard ↗';
          menuCard.appendChild(dashLink);
        }

        const qrRow = document.getElementById('setupQrLinks');
        const count = Math.min(json.vendor.tables, 6);
        qrRow.innerHTML = Array.from({ length: count }, (_, i) => {
          const t = i + 1;
          return `<a class="od-qr-chip" target="_blank" href="${json.store_url}&table=${t}">Table #${t} Link ↗</a>`;
        }).join('');

        step2.classList.add('od-hidden');
        step3.classList.remove('od-hidden');
        pill2.classList.replace('active', 'done');
        pill3.classList.add('active');
      } catch (e) {
        err.textContent = e.message;
        btn.disabled = false;
        btn.textContent = 'Complete Registration & Build Demo →';
      }
    });
    return;
  }

  // ---- 2. Tracking Page Logic (Manual Refresh) ----
  const trackCard = document.querySelector('.od-track-card');
  if (trackCard) {
    const token = trackCard.dataset.token;
    const refreshBtn = document.getElementById('odRefreshBtn');
    const refreshIcon = document.getElementById('odRefreshIcon');
    const lastChecked = document.getElementById('odLastChecked');

    const statusMap = {
      pending:    { pct: '20%', emoji: '🕒', label: 'Received' },
      processing: { pct: '55%', emoji: '🔥', label: 'Preparing' },
      preparing:  { pct: '55%', emoji: '🔥', label: 'Preparing' },
      completed:  { pct: '100%', emoji: '✅', label: 'Ready / Served' },
      ready:      { pct: '100%', emoji: '🔔', label: 'Ready for Pickup!' }
    };

    async function fetchStatus() {
      refreshBtn.disabled = true;
      refreshIcon.classList.add('od-spin');
      try {
        const res = await fetch(`${data.restUrl}/status/${encodeURIComponent(token)}`);
        const json = await res.json();
        const st = statusMap[json.status] || statusMap.preparing;
        document.getElementById('odTrackOrderNo').textContent = `Order #${json.order_number || token}`;
        document.getElementById('odProgressRing').style.setProperty('--pct', st.pct);
        document.getElementById('odTrackEmoji').textContent = st.emoji;
        document.getElementById('odTrackLabel').textContent = st.label;
        const baseMeta = json.mode === 'dine_in' && json.table
          ? `Dine-In • Table #${json.table}`
          : (json.mode === 'dine_in' ? 'Dine-In Service' : 'Self-Pickup at Counter');
        const billMeta = (typeof json.total === 'number' && json.total > 0)
          ? ` • ${json.item_count || 1} items • ${json.currency || currency}${json.total}`
          : '';
        document.getElementById('odTrackMeta').textContent = baseMeta + billMeta;

        if (json.phone) {
          const msg = encodeURIComponent(`Hi ${json.name || ''}, your order #${json.order_number} is ${st.label}! Track: ${window.location.href}`);
          document.getElementById('odWhatsappWrap').innerHTML =
            `<a class="od-whatsapp-btn" target="_blank" rel="noopener" href="https://wa.me/91${json.phone}?text=${msg}">Send WhatsApp Update (Free)</a>`;
        }
        lastChecked.textContent = `Last checked: ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`;
      } catch (e) {
        lastChecked.textContent = 'Could not reach server. Tap refresh to try again.';
      }
      setTimeout(() => {
        refreshIcon.classList.remove('od-spin');
        refreshBtn.disabled = false;
      }, 4000);
    }

    refreshBtn.addEventListener('click', fetchStatus);
    fetchStatus();
    return;
  }

  // ---- 2b. Landing Page Interactive 360° Preview Card ----
  const previewCard = document.querySelector('.od-preview-card');
  if (previewCard) {
    const stage = previewCard.querySelector('.od-sun-stage');
    if (stage) {
      stage.addEventListener('click', (e) => {
        if (e.target.classList.contains('od-orbit-ing')) {
          e.target.classList.toggle('removed');
          return;
        }
        previewCard.classList.toggle('active');
      });
    }
  }

  // ---- 3. Inline Sun/Clock Morph Menu & Cart ----
  const grid = document.getElementById('odMenuGrid');
  if (!grid) return;

  const demoProducts = [
    {
      id: 1, name: 'Smoked Paneer Tikka Bowl', price: 289, vendor: data.activeVendor?.name || 'Spice Hub',
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
      tags: ['all', 'veg', 'spicy', 'protein'],
      ingredients: ['Paneer', 'Red Chili', 'Yogurt', 'Mint', 'Bell Pepper', 'Masala']
    },
    {
      id: 2, name: 'Truffle Mushroom Flatbread', price: 349, vendor: data.activeVendor?.name || 'Woodfire Co.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
      tags: ['all', 'veg'],
      ingredients: ['Shiitake', 'Cheese', 'Garlic Oil', 'Thyme', 'Sourdough', 'Pepper']
    },
    {
      id: 3, name: 'Chargrilled Peri-Peri Chicken', price: 379, vendor: data.activeVendor?.name || 'Grill House',
      image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=600&q=80',
      tags: ['all', 'spicy', 'protein'],
      ingredients: ['Chicken', 'Peri-Peri', 'Lemon', 'Paprika', 'Oregano', 'Butter']
    },
    {
      id: 4, name: 'Crispy Avocado Ramen', price: 319, vendor: data.activeVendor?.name || 'Nori Bar',
      image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
      tags: ['all', 'veg', 'protein'],
      ingredients: ['Ramen', 'Avocado', 'Miso', 'Scallion', 'Sesame', 'Nori']
    }
  ];

  const products = (data.products && data.products.length > 0) ? data.products : demoProducts;
  let cart = [];

  function getIngredientIcon(name) {
    const t = (name || '').toLowerCase();
    const map = [
      ['paneer', '🧀'], ['cheese', '🧀'], ['chicken', '🍗'], ['mutton', '🍖'],
      ['garlic', '🧄'], ['ginger', '🫚'], ['onion', '🧅'], ['tomato', '🍅'],
      ['chili', '🌶️'], ['chilli', '🌶️'], ['peri', '🌶️'], ['pepper', '🌶️'],
      ['capsicum', '🫑'], ['coriander', '🌿'], ['mint', '🌱'], ['curry', '🍃'],
      ['spinach', '🌿'], ['palak', '🌿'], ['herb', '🌿'], ['oregano', '🌿'], ['thyme', '🌿'],
      ['butter', '🧈'], ['ghee', '🫙'], ['oil', '🫙'], ['sauce', '🫙'],
      ['cream', '🥛'], ['curd', '🥣'], ['yogurt', '🥛'], ['dahi', '🥣'],
      ['coconut', '🥥'], ['potato', '🥔'], ['peas', '🫛'], ['cashew', '🌰'],
      ['masala', '✨'], ['spice', '✨'], ['cumin', '✨'], ['turmeric', '✨'],
      ['lemon', '🍋'], ['egg', '🥚'], ['rice', '🍚'], ['biryani', '🍚'],
      ['ramen', '🍜'], ['avocado', '🥑'], ['mushroom', '🍄'], ['shiitake', '🍄'],
      ['prawns', '🍤'], ['fish', '🐟'], ['salt', '🧂'], ['honey', '🍯'],
      ['corn', '🌽'], ['sourdough', '🥖'], ['nori', '🍙'], ['sesame', '🌱'], ['miso', '🥣']
    ];
    for (let i = 0; i < map.length; i++) {
      if (t.includes(map[i][0])) return map[i][1];
    }
    return '🥘';
  }

  function renderMenu(filter = 'all') {
    grid.innerHTML = '';
    products.forEach((item) => {
      const card = document.createElement('article');
      const matches = filter === 'all' || (item.tags && item.tags.includes(filter));
      card.className = `od-card ${matches ? '' : 'dimmed'}`;

      const removedSet = new Set();
      const total = item.ingredients.length;
      const radius = 102;

      const orbitHtml = item.ingredients.map((ing, i) => {
        const angle = (i * (360 / total) - 90) * (Math.PI / 180);
        const tx = Math.round(Math.cos(angle) * radius);
        const ty = Math.round(Math.sin(angle) * radius);
        const icon = getIngredientIcon(ing);
        return `<button type="button" class="od-orbit-ing" data-ing="${ing}" style="--tx:${tx}px; --ty:${ty}px; transition-delay:${i * 35}ms;" title="Click to toggle ${ing}">${icon} ${ing}</button>`;
      }).join('');

      const isNonVeg = item.diet === 'non_veg' || (item.tags && item.tags.includes('non_veg'));
      const dietBadge = `<span class="od-diet-badge ${isNonVeg ? 'non-veg' : 'veg'}">${isNonVeg ? '🔴 NON-VEG' : '🟢 VEG'}</span>`;

      const hasDiscount = item.sale_price !== null && item.regular_price > item.sale_price;
      const pctOff = hasDiscount ? Math.round(((item.regular_price - item.sale_price) / item.regular_price) * 100) : 0;
      const priceHtml = hasDiscount
        ? `<div><span class="od-price">${currency}${item.sale_price}</span><span class="od-old-price">${currency}${item.regular_price}</span>${pctOff > 0 ? `<span class="od-off-badge">${pctOff}% OFF</span>` : ''}</div>`
        : `<span class="od-price">${currency}${item.price}</span>`;

      card.innerHTML = `
        ${dietBadge}
        <div class="od-sun-stage">
          <div class="od-sun-rays"></div>
          <div class="od-clock-halo"></div>
          <div class="od-dish-orb">
            <img src="${item.image}" alt="${item.name}">
          </div>
          ${orbitHtml}
        </div>
        <h3 class="od-card-title">${item.name}</h3>
        <div class="od-card-meta">${item.vendor} • Hover/tap dish to customize ingredients</div>
        <div class="od-card-footer">
          ${priceHtml}
          <button type="button" class="od-explore-btn">Add to Cart</button>
        </div>
      `;

      const stage = card.querySelector('.od-sun-stage');
      stage.addEventListener('click', (e) => {
        if (e.target.classList.contains('od-orbit-ing')) return;
        document.querySelectorAll('.od-card.active').forEach((c) => {
          if (c !== card) c.classList.remove('active');
        });
        card.classList.toggle('active');
      });

      card.querySelectorAll('.od-orbit-ing').forEach((ingBtn) => {
        ingBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const ing = ingBtn.dataset.ing;
          if (removedSet.has(ing)) {
            removedSet.delete(ing);
            ingBtn.classList.remove('removed');
          } else {
            removedSet.add(ing);
            ingBtn.classList.add('removed');
          }
        });
      });

      card.querySelector('.od-explore-btn').addEventListener('click', () => {
        const removedArr = Array.from(removedSet).sort();
        const key = `${item.id}::${removedArr.join('|')}`;
        const existing = cart.find((c) => c.key === key);
        if (existing) {
          existing.qty += 1;
        } else {
          cart.push({
            key,
            id: item.id,
            name: item.name,
            price: item.price,
            qty: 1,
            removed: removedArr,
          });
        }
        updateCartUI();
        const cartBtn = document.getElementById('odOpenCart');
        if (cartBtn) {
          cartBtn.classList.remove('od-cart-bump');
          void cartBtn.offsetWidth;
          cartBtn.classList.add('od-cart-bump');
        }
        card.classList.remove('active');
        const btn = card.querySelector('.od-explore-btn');
        const orig = btn.textContent;
        btn.textContent = 'Added ✓';
        setTimeout(() => { btn.textContent = orig; }, 900);
      });

      grid.appendChild(card);
    });
  }
  renderMenu();

  document.querySelectorAll('.od-filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.od-filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(btn.dataset.filter);
    });
  });

  const drawer = document.getElementById('odCartDrawer');
  const backdrop = document.getElementById('odCartBackdrop');
  function openCart() {
    drawer.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
  }
  function closeCart() {
    drawer.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }
  document.getElementById('odOpenCart').addEventListener('click', openCart);
  document.getElementById('odCloseCart').addEventListener('click', closeCart);
  if (backdrop) backdrop.addEventListener('click', closeCart);

  function updateCartUI() {
    const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
    const totalAmt = cart.reduce((sum, c) => sum + (c.price * c.qty), 0);
    document.getElementById('odCartCount').textContent = totalQty;
    const list = document.getElementById('odCartItems');
    const totalEl = document.getElementById('odCartTotal');

    if (cart.length === 0) {
      list.innerHTML = '<p style="color:var(--muted);">Your cart is empty.</p>';
      if (totalEl) totalEl.innerHTML = '';
      return;
    }
    list.innerHTML = cart.map((c, idx) => `
      <div class="od-cart-item">
        <div>
          <strong>${c.name}</strong>
          ${c.removed.length ? `<div style="font-size:0.75rem;color:#ef4444;">No: ${c.removed.join(', ')}</div>` : ''}
          <div class="od-qty-wrap">
            <button type="button" class="od-qty-btn" onclick="window._odQtyCart(${idx}, -1)">−</button>
            <span style="font-size:0.85rem;font-weight:700;min-width:18px;text-align:center;">${c.qty}</span>
            <button type="button" class="od-qty-btn" onclick="window._odQtyCart(${idx}, 1)">+</button>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="color:var(--teal);font-weight:700;">${currency}${c.price * c.qty}</div>
          <button style="background:none;border:none;color:var(--muted);cursor:pointer;font-size:0.75rem;" onclick="window._odRemoveCart(${idx})">Remove</button>
        </div>
      </div>
    `).join('');
    if (totalEl) {
      totalEl.innerHTML = `<span>Subtotal</span><span style="color:var(--teal);">${currency}${totalAmt}</span>`;
    }
  }
  window._odQtyCart = (idx, delta) => {
    if (!cart[idx]) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    updateCartUI();
  };
  window._odRemoveCart = (idx) => { cart.splice(idx, 1); updateCartUI(); };
  updateCartUI();

  const activeMode = data.serviceMode || 'pickup';

  const nameInput = document.getElementById('odCustName');
  const phoneInput = document.getElementById('odCustPhone');
  try {
    if (nameInput && !nameInput.value && localStorage.getItem('od_cust_name')) {
      nameInput.value = localStorage.getItem('od_cust_name');
    }
    if (phoneInput && !phoneInput.value && localStorage.getItem('od_cust_phone')) {
      phoneInput.value = localStorage.getItem('od_cust_phone');
    }
  } catch (e) {}

  [nameInput, phoneInput, document.getElementById('odTableInput')].forEach((inp) => {
    if (!inp) return;
    inp.addEventListener('focus', () => {
      setTimeout(() => {
        const placeBtn = document.getElementById('odPlaceOrderBtn');
        if (placeBtn) placeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 280);
    });
  });

  document.getElementById('odPlaceOrderBtn').addEventListener('click', async () => {
    if (cart.length === 0) return alert('Add at least one dish first!');
    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.replace(/[^0-9]/g, '') : '';
    const tableEl = document.getElementById('odTableInput');
    const table = tableEl ? tableEl.value.trim() : (data.tableNo || '');

    if (!name) {
      alert('Please enter your name.');
      if (nameInput) nameInput.focus();
      return;
    }
    if (!phone || phone.length < 8) {
      alert('Please enter a valid WhatsApp / phone number.');
      if (phoneInput) phoneInput.focus();
      return;
    }
    if (activeMode === 'dine_in' && !table) {
      alert('Please enter your Table #.');
      if (tableEl && tableEl.type !== 'hidden') tableEl.focus();
      return;
    }

    try {
      localStorage.setItem('od_cust_name', name);
      localStorage.setItem('od_cust_phone', phone);
    } catch (e) {}

    const btn = document.getElementById('odPlaceOrderBtn');
    btn.disabled = true;
    btn.textContent = 'Placing Order...';
    try {
      const res = await fetch(`${data.restUrl}/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, mode: activeMode, table, items: cart })
      });
      const json = await res.json();
      if (json.track_url) {
        window.location.href = json.track_url;
      }
    } catch (e) {
      alert('Failed to place order. Please try again.');
      btn.disabled = false;
      btn.textContent = 'Place Order & Get Track Link';
    }
  });
});