const CATALOG = {
  'pair-brain-gains': {
    title: 'Book 1 Pair: Brain Gains (EN + HI)',
    sub: '2 Full Workbooks • 134 Pages • Logic, Memory & Focus',
    price: 199,
    demoFiles: [
      { label: 'Book 1 (English) — 60 Days of Brain Gains.pdf', lang: 'EN', url: '../60-Days-of-Brain-Gains-Workbook.pdf' },
      { label: 'Book 1 (Hindi) — दिमाग़ी पावर गेम.pdf', lang: 'HI', url: '../Hindi-Book1-60-Days-Brain-Gains.pdf' },
    ],
  },
  'pair-big-feelings': {
    title: 'Book 2 Pair: Big-Feelings Taming (EN + HI)',
    sub: '2 Full Workbooks • 134 Pages • EQ, Calm & Bedtime Peace',
    price: 199,
    demoFiles: [
      { label: 'Book 2 (English) — 60 Days of Big-Feelings Taming.pdf', lang: 'EN', url: '../60-Days-of-Big-Feelings-Taming-Workbook.pdf' },
      { label: 'Book 2 (Hindi) — 60 शांत दिन.pdf', lang: 'HI', url: '../Hindi-Book2-60-Days-Big-Feelings-Taming.pdf' },
    ],
  },
  'pair-little-ceo': {
    title: 'Book 3 Pair: Little CEO Training (EN + HI)',
    sub: '2 Full Workbooks • 134 Pages • Money, Habits & Manners',
    price: 199,
    demoFiles: [
      { label: 'Book 3 (English) — 60 Days of Little CEO Training.pdf', lang: 'EN', url: '../60-Days-of-Little-CEO-Training-Workbook.pdf' },
      { label: 'Book 3 (Hindi) — नन्हा CEO बूटकैम्प.pdf', lang: 'HI', url: '../Hindi-Book3-60-Days-Little-CEO.pdf' },
    ],
  },
  'mega-bundle-all-3': {
    title: 'MEGA BUNDLE: All 3 Pairs (6 Workbooks • EN + HI)',
    sub: 'All 6 Full Workbooks • 402 Printable Pages • Save ₹348!',
    price: 249,
    demoFiles: [
      { label: 'Book 1 (English) — 60 Days of Brain Gains.pdf', lang: 'EN', url: '../60-Days-of-Brain-Gains-Workbook.pdf' },
      { label: 'Book 1 (Hindi) — दिमाग़ी पावर गेम.pdf', lang: 'HI', url: '../Hindi-Book1-60-Days-Brain-Gains.pdf' },
      { label: 'Book 2 (English) — 60 Days of Big-Feelings Taming.pdf', lang: 'EN', url: '../60-Days-of-Big-Feelings-Taming-Workbook.pdf' },
      { label: 'Book 2 (Hindi) — 60 शांत दिन.pdf', lang: 'HI', url: '../Hindi-Book2-60-Days-Big-Feelings-Taming.pdf' },
      { label: 'Book 3 (English) — 60 Days of Little CEO Training.pdf', lang: 'EN', url: '../60-Days-of-Little-CEO-Training-Workbook.pdf' },
      { label: 'Book 3 (Hindi) — नन्हा CEO बूटकैम्प.pdf', lang: 'HI', url: '../Hindi-Book3-60-Days-Little-CEO.pdf' },
    ],
  },
};

const PREVIEWS = {
  b1: {
    title: '60 Days of Brain Gains',
    sub: 'So You Can Drink Your Coffee Hot — 67 US Letter pages each in English & Hindi.',
    bullets: [
      '✅ 2-Page Parent Field Guide (Prefrontal Cortex science)',
      '✅ 60-Day Hot Coffee & Brain Gains Visual Tracker',
      '✅ 60 Unique Missions + Sketchpad + Bonus Code',
      '✅ Complete Answer Key + Graduation Certificate',
    ],
  },
  b2: {
    title: '60 Days of Big-Feelings Taming',
    sub: 'So Nobody Cries Because the Toast Was Cut Wrong — 67 pages each in English & Hindi.',
    bullets: [
      '✅ Dr. Dan Siegel “Name It to Tame It” Parent Guide',
      '✅ Mood Thermometers & Finger-Trace Breathing Trails',
      '✅ Bedtime Worry-Monster Jars & “Power of YET” Flips',
      '✅ Parent Coaching Notes + Brave Heart Certificate',
    ],
  },
  b3: {
    title: '60 Days of Little CEO Training',
    sub: 'So They Don’t Move Back In at 32 — 67 pages each in English & Hindi (with ₹ Rupees in Hindi!).',
    bullets: [
      '✅ Cambridge Age-7 Money Habits Parent Guide',
      '✅ Save / Spend / Share 3-Jar Math & Profit Ledgers',
      '✅ Zero-Nagging Morning Routines & Classy Manners',
      '✅ Answer Key + Certified Little CEO Diploma',
    ],
  },
};

let currentSku = 'mega-bundle-all-3';
let previewBook = 'b1';
let previewLang = 'en';

function isLiveSupabase() {
  const cfg = window.STORE_CONFIG || {};
  return cfg.SUPABASE_URL && !cfg.SUPABASE_URL.includes('YOUR_SUPABASE_URL') && cfg.SUPABASE_ANON_KEY && !cfg.SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY');
}

// Optional Meta Pixel Initialization if configured
(function initPixel() {
  const pid = window.STORE_CONFIG?.META_PIXEL_ID;
  if (!pid || pid.includes('YOUR_META_PIXEL_ID')) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', pid);
  window.fbq('track', 'PageView');
})();

function trackPixel(event, params) {
  if (typeof window.fbq === 'function') {
    window.fbq('track', event, params);
  }
}

window.selectPain = function (type, btn) {
  document.querySelectorAll('.pain-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  const title = document.getElementById('match-title');
  const desc = document.getElementById('match-desc');
  const cta = document.getElementById('match-btn');

  if (type === 'coffee') {
    title.textContent = 'Recommended: Book 1 Pair — 60 Days of Brain Gains (EN + HI)';
    desc.textContent = '10 puzzle engines (mazes, ciphers, Stroop traps, memory trays) engineered for independent morning focus.';
    cta.textContent = 'Unlock Book 1 Pair • ₹199';
    cta.onclick = () => openCheckout('pair-brain-gains');
  } else if (type === 'meltdown') {
    title.textContent = 'Recommended: Book 2 Pair — Big-Feelings Taming (EN + HI)';
    desc.textContent = 'Body-signal maps, finger-trace breathing trails, Power of YET flips & bedtime worry-monster jars.';
    cta.textContent = 'Unlock Book 2 Pair • ₹199';
    cta.onclick = () => openCheckout('pair-big-feelings');
  } else if (type === 'ceo') {
    title.textContent = 'Recommended: Book 3 Pair — Little CEO Training (EN + HI)';
    desc.textContent = 'Save/Spend/Share 3-jar allowance math, ₹150 smart grocery budgets, ad-busters & classy manners.';
    cta.textContent = 'Unlock Book 3 Pair • ₹199';
    cta.onclick = () => openCheckout('pair-little-ceo');
  } else {
    title.textContent = 'Best Choice: The 6-Book Mega Bundle (All 3 Pairs • EN + HI)';
    desc.textContent = 'Get all 6 workbooks (402 printable pages) for ₹249—that is under ₹42 per workbook!';
    cta.textContent = 'Get All 6 Books • ₹249';
    cta.onclick = () => openCheckout('mega-bundle-all-3');
  }
};

function refreshPreview() {
  const info = PREVIEWS[previewBook];
  document.getElementById('prev-title').textContent = info.title;
  document.getElementById('prev-sub').textContent = info.sub;
  document.getElementById('prev-bullets').innerHTML = info.bullets.map((b) => `<li>${b}</li>`).join('');
  document.getElementById('prev-img').src = `assets/samples/${previewBook}-${previewLang}.png`;
}

window.setPreviewBook = function (book, btn) {
  previewBook = book;
  btn.parentElement.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  refreshPreview();
};

window.setPreviewLang = function (lang) {
  previewLang = lang;
  document.getElementById('lang-en-btn').classList.toggle('active', lang === 'en');
  document.getElementById('lang-hi-btn').classList.toggle('active', lang === 'hi');
  refreshPreview();
};

function updateCheckoutUI() {
  const item = CATALOG[currentSku];
  document.getElementById('co-title').textContent = item.title;
  document.getElementById('co-sub').textContent = item.sub;
  document.getElementById('co-price').textContent = `₹${item.price}`;
  document.getElementById('pay-submit-btn').textContent = isLiveSupabase()
    ? `Pay Safely via UPI / Card • ₹${item.price}`
    : `Test Demo Checkout • ₹${item.price}`;
  document.getElementById('upsell-box').style.display = currentSku === 'mega-bundle-all-3' ? 'none' : 'flex';
  document.getElementById('demo-badge').style.display = isLiveSupabase() ? 'none' : 'block';
}

window.openCheckout = function (sku) {
  currentSku = sku;
  document.getElementById('checkout-step-form').style.display = 'block';
  document.getElementById('checkout-step-success').style.display = 'none';
  updateCheckoutUI();
  document.getElementById('checkout-modal').classList.add('open');
  trackPixel('InitiateCheckout', { value: CATALOG[sku].price, currency: 'INR', content_ids: [sku] });
};

window.closeCheckout = function () {
  document.getElementById('checkout-modal').classList.remove('open');
};

window.openPolicy = function (key) {
  document.querySelectorAll('.pol-sec').forEach((el) => {
    el.style.display = el.id === `pol-${key}` ? 'block' : 'none';
  });
  document.getElementById('policy-modal').classList.add('open');
};

window.closePolicy = function () {
  document.getElementById('policy-modal').classList.remove('open');
};

window.switchToBundle = function () {
  currentSku = 'mega-bundle-all-3';
  updateCheckoutUI();
};

function showDownloads(downloads, buyerName) {
  document.getElementById('checkout-step-form').style.display = 'none';
  document.getElementById('checkout-step-success').style.display = 'block';
  document.getElementById('success-sub').textContent = `Thank you, ${buyerName}! Click any button below to download your printable PDFs:`;
  document.getElementById('download-links').innerHTML = downloads
    .map(
      (d) => `
      <a class="dl-btn" href="${d.url}" target="_blank" rel="noopener" download>
        <span>📄 ${d.label}</span>
        <span class="dl-badge">${d.lang} PDF</span>
      </a>`
    )
    .join('');
}

function supabaseHeaders(key) {
  const h = {
    'Content-Type': 'application/json',
    apikey: key,
  };
  // Only attach Authorization Bearer for legacy JWT anon keys (starts with eyJ),
  // never for new sb_publishable_ keys.
  if (key && key.startsWith('eyJ')) {
    h.Authorization = `Bearer ${key}`;
  }
  return h;
}

window.handleCheckoutSubmit = async function (e) {
  e.preventDefault();
  const buyerName = document.getElementById('buyer-name').value.trim();
  const buyerEmail = document.getElementById('buyer-email').value.trim();
  const buyerPhone = document.getElementById('buyer-phone').value.trim();
  const btn = document.getElementById('pay-submit-btn');

  if (!isLiveSupabase()) {
    // Local Demo Mode (no backend configured yet)
    trackPixel('Purchase', { value: CATALOG[currentSku].price, currency: 'INR', content_ids: [currentSku] });
    showDownloads(CATALOG[currentSku].demoFiles, buyerName);
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Creating Secure Order...';

  try {
    const cfg = window.STORE_CONFIG;
    const baseUrl = cfg.SUPABASE_URL.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');
    const params = new URLSearchParams(window.location.search);
    const createRes = await fetch(`${baseUrl}/functions/v1/create-order`, {
      method: 'POST',
      headers: supabaseHeaders(cfg.SUPABASE_ANON_KEY),
      body: JSON.stringify({
        sku: currentSku,
        buyerName,
        buyerEmail,
        buyerPhone,
        utmSource: params.get('utm_source'),
        utmCampaign: params.get('utm_campaign'),
        fbclid: params.get('fbclid'),
      }),
    });

    const orderData = await createRes.json();
    if (!createRes.ok) throw new Error(orderData.error || 'Failed to create order.');

    const rp = new window.Razorpay({
      key: orderData.razorpayKeyId,
      amount: orderData.amountPaise,
      currency: orderData.currency,
      name: cfg.BRAND_NAME,
      description: orderData.productTitle,
      order_id: orderData.razorpayOrderId,
      prefill: { name: buyerName, email: buyerEmail, contact: buyerPhone },
      theme: { color: '#E07A5F' },
      handler: async function (response) {
        btn.textContent = 'Verifying & Unlocking PDFs...';
        const verRes = await fetch(`${baseUrl}/functions/v1/verify-payment`, {
          method: 'POST',
          headers: supabaseHeaders(cfg.SUPABASE_ANON_KEY),
          body: JSON.stringify(response),
        });
        const verData = await verRes.json();
        if (!verRes.ok || !verData.verified) {
          alert('Payment verification failed. Please contact support with Payment ID: ' + response.razorpay_payment_id);
          return;
        }
        trackPixel('Purchase', { value: verData.amountInr, currency: 'INR', content_ids: [currentSku] });
        showDownloads(verData.downloads, verData.buyerName);
      },
    });
    rp.open();
  } catch (err) {
    alert(err.message || 'Something went wrong.');
  } finally {
    btn.disabled = false;
    updateCheckoutUI();
  }
};
