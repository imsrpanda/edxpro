<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <?php wp_head(); ?>
</head>
<?php
$view           = isset($_GET['view']) ? sanitize_text_field($_GET['view']) : '';
$track_token    = isset($_GET['track']) ? sanitize_text_field($_GET['track']) : '';
$table_no       = isset($_GET['table']) ? sanitize_text_field($_GET['table']) : '';
$vendor_slug    = isset($_GET['vendor']) ? sanitize_title($_GET['vendor']) : '';
$vendors        = get_option('orbitdine_vendors', []);
$vendor_info    = ($vendor_slug && isset($vendors[$vendor_slug])) ? $vendors[$vendor_slug] : null;
$vendor_user_id = ($vendor_info && !empty($vendor_info['user_id'])) ? (int) $vendor_info['user_id'] : 0;

if (function_exists('dokan_is_store_page') && dokan_is_store_page()) {
  $store_slug = get_query_var('store');
  $store_user = $store_slug ? get_user_by('slug', $store_slug) : get_userdata(get_query_var('author'));
  if ($store_user) {
    $vendor_user_id = (int) $store_user->ID;
    $store_info     = function_exists('dokan_get_store_info') ? dokan_get_store_info($vendor_user_id) : [];
    $vendor_info    = [
      'user_id' => $vendor_user_id,
      'name'    => !empty($store_info['store_name']) ? $store_info['store_name'] : $store_user->display_name,
      'slug'    => $store_user->user_nicename,
    ];
  }
} elseif ($vendor_slug && !$vendor_info) {
  $u = get_user_by('slug', $vendor_slug);
  if ($u) {
    $vendor_user_id = (int) $u->ID;
    $store_info     = function_exists('dokan_get_store_info') ? dokan_get_store_info($vendor_user_id) : [];
    $vendor_info    = [
      'user_id' => $vendor_user_id,
      'name'    => !empty($store_info['store_name']) ? $store_info['store_name'] : $u->display_name,
      'slug'    => $u->user_nicename,
    ];
  }
}

$vendor_banner = '';
$vendor_logo   = '';
if ($vendor_user_id && function_exists('dokan_get_store_info')) {
  $s_info = dokan_get_store_info($vendor_user_id);
  if (!empty($s_info['banner'])) {
    $vendor_banner = wp_get_attachment_image_url((int) $s_info['banner'], 'large') ?: '';
  }
  if (!empty($s_info['gravatar'])) {
    $vendor_logo = wp_get_attachment_image_url((int) $s_info['gravatar'], 'thumbnail') ?: '';
  }
}

$is_menu = ($view === 'demo' || $vendor_info !== null);
$preset_mode = $vendor_user_id ? get_user_meta($vendor_user_id, '_orbitdine_service_mode', true) : '';
if (!$preset_mode && $vendor_info && !empty($vendor_info['service_mode'])) {
  $preset_mode = $vendor_info['service_mode'];
}
$preset_mode    = in_array($preset_mode, ['both', 'dine_in', 'pickup'], true) ? $preset_mode : 'both';
$effective_mode = ($table_no !== '' || $preset_mode === 'dine_in') ? 'dine_in' : 'pickup';
$allowed_tpls = ['cosmic', 'royal', 'emerald', 'bistro'];
$theme_param  = isset($_GET['theme']) ? sanitize_key($_GET['theme']) : '';
$saved_tpl    = $vendor_user_id ? get_user_meta($vendor_user_id, '_orbitdine_theme_template', true) : 'cosmic';
$customer_tpl = in_array($theme_param, $allowed_tpls, true) ? $theme_param : (in_array($saved_tpl, $allowed_tpls, true) ? $saved_tpl : 'cosmic');
$body_extra   = $is_menu ? ['od-tpl-' . $customer_tpl] : [];
?>
<body <?php body_class($body_extra); ?>>

<header class="od-header">
  <div class="od-brand">
    <a href="<?php echo esc_url(home_url('/')); ?>">
      <?php echo $vendor_info ? esc_html($vendor_info['name']) : 'Orbit<span>Dine</span>'; ?>
    </a>
    <?php if ($table_no): ?>
      <span class="od-table-badge">Table #<?php echo esc_html($table_no); ?></span>
    <?php endif; ?>
  </div>
  <div class="od-header-actions">
    <?php if ($is_menu): ?>
      <?php if ($view === 'demo' && !$vendor_info && !$table_no): ?>
        <a class="od-nav-btn" href="<?php echo esc_url(home_url('/?view=register')); ?>">+ Register Restaurant</a>
      <?php endif; ?>
      <button class="od-cart-btn" id="odOpenCart">Cart (<span id="odCartCount">0</span>)</button>
    <?php elseif ($view === 'register' || $view === 'login' || $track_token): ?>
      <a class="od-nav-btn" href="<?php echo esc_url(home_url('/')); ?>">← Home</a>
      <a class="od-nav-btn" href="<?php echo esc_url(home_url('/?view=demo')); ?>">Try Live Demo</a>
    <?php else: ?>
      <a class="od-nav-btn" href="<?php echo esc_url(home_url('/?view=demo')); ?>">Live Demo</a>
      <?php if (is_user_logged_in()): ?>
        <a class="od-nav-btn" href="<?php echo esc_url(orbitdine_get_vendor_dashboard_url()); ?>">Vendor Dashboard</a>
      <?php else: ?>
        <a class="od-nav-btn" href="<?php echo esc_url(home_url('/?view=login')); ?>">Vendor Sign In</a>
      <?php endif; ?>
      <a class="od-cart-btn" href="<?php echo esc_url(home_url('/?view=register')); ?>">Register Your Restaurant</a>
    <?php endif; ?>
  </div>
</header>

<main class="od-container">

  <?php if ($view === 'register'): ?>
    <section class="od-wizard-wrap">
      <div class="od-stepper">
        <div class="od-step-pill active" id="stepPill1">1. Vendor Account</div>
        <div class="od-step-pill" id="stepPill2">2. Restaurant Info</div>
        <div class="od-step-pill" id="stepPill3">3. Demo & Store Setup</div>
      </div>

      <div class="od-panel" id="odStep1">
        <h2>Register Your Restaurant</h2>
        <p style="color:var(--muted);font-size:0.9rem;margin-top:4px;">Create your free vendor account to launch your 360° menu, Table QR codes, and WhatsApp order tracker.</p>
        <div class="od-form-grid">
          <div><label class="od-label">Owner / Manager Name</label><input class="od-input" id="regOwner" type="text" placeholder="e.g. Rahul Sharma"></div>
          <div><label class="od-label">Email Address</label><input class="od-input" id="regEmail" type="email" placeholder="owner@myrestaurant.in"></div>
          <div><label class="od-label">Password</label><input class="od-input" id="regPass" type="password" placeholder="Create a strong password"></div>
        </div>
        <button class="od-btn-primary" id="toStep2Btn">Next: Restaurant Details →</button>
      </div>

      <div class="od-panel od-hidden" id="odStep2">
        <h2>Tell Us About Your Restaurant</h2>
        <p style="color:var(--muted);font-size:0.9rem;margin-top:4px;">We'll build your live storefront demo and generate your Table QR links.</p>
        <div class="od-form-grid">
          <div><label class="od-label">Restaurant Name</label><input class="od-input" id="regRestName" type="text" placeholder="e.g. Spice Route Kitchen"></div>
          <div><label class="od-label">WhatsApp Number (for free alerts)</label><input class="od-input" id="regWhatsApp" type="tel" placeholder="9876543210"></div>
          <div><label class="od-label">Cuisine Type</label><input class="od-input" id="regCuisine" type="text" placeholder="e.g. North Indian, Cafe, Fast Food"></div>
          <div><label class="od-label">Number of Tables</label><input class="od-input" id="regTables" type="number" min="1" max="100" value="8"></div>
          <div>
            <label class="od-label">Order Service Mode</label>
            <select class="od-input" id="regMode">
              <option value="both">Both Dine-In (Table QR) & Self-Pickup</option>
              <option value="pickup">Self-Pickup Counter Only</option>
              <option value="dine_in">Dine-In Table Service Only</option>
            </select>
          </div>
        </div>
        <div style="display:flex;gap:12px;margin-top:8px;">
          <button class="od-nav-btn" id="backToStep1Btn">← Back</button>
          <button class="od-btn-primary" id="submitVendorBtn">Complete Registration & Build Demo →</button>
        </div>
        <p id="regError" style="color:#ef4444;font-size:0.85rem;margin-top:10px;"></p>
      </div>

      <div class="od-panel od-hidden" id="odStep3">
        <span class="od-table-badge">🎉 Store Created Successfully</span>
        <h2 style="margin-top:12px;" id="setupStoreTitle">Your Store Is Ready!</h2>
        <div class="od-setup-grid">
          <div class="od-setup-card">
            <h4>1. Your Live Storefront Link</h4>
            <div class="od-link-box" id="setupStoreUrl"></div>
            <a class="od-btn-primary" id="previewDemoBtn" target="_blank" style="padding:9px 18px;font-size:0.85rem;">Open Live Demo Page ↗</a>
          </div>
          <div class="od-setup-card">
            <h4>2. Sample Table QR Links</h4>
            <div class="od-qr-row" id="setupQrLinks"></div>
          </div>
          <div class="od-setup-card">
            <h4>3. How to Add Your Menu Items</h4>
            <ol>
              <li>Open your WP / Dokan Vendor Dashboard.</li>
              <li>Add a Simple Product (dish name, photo, price).</li>
              <li>Fill <code>main_ingredients</code> (comma-separated) for the 360° sun/clock menu.</li>
            </ol>
          </div>
          <div class="od-setup-card">
            <h4>4. Counter & WhatsApp Flow (₹0 Cost)</h4>
            <ul>
              <li>Place counter orders from a tablet using your store URL.</li>
              <li>Customers track via a private link with a manual <strong>Refresh</strong> button.</li>
              <li>Tap the green WhatsApp button to send ready alerts via <code>wa.me</code>.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

  <?php elseif ($view === 'login'): ?>
    <section class="od-login-wrap">
      <div class="od-login-ambient" aria-hidden="true">
        <span class="od-float-item od-fi-1">🔥</span>
        <span class="od-float-item od-fi-2">🍳</span>
        <span class="od-float-item od-fi-3">🌿</span>
        <span class="od-float-item od-fi-4">🌶️</span>
        <span class="od-float-item od-fi-5">🍽️</span>
      </div>

      <div class="od-login-card" id="odLoginCard">
        <div class="od-cloche-stage" aria-hidden="true">
          <div class="od-cloche-ring"></div>
          <div class="od-steam-group">
            <span class="od-steam od-s1"></span>
            <span class="od-steam od-s2"></span>
            <span class="od-steam od-s3"></span>
          </div>
          <div class="od-cloche-core">👨‍🍳</div>
        </div>

        <div class="od-login-head">
          <span class="od-eyebrow" style="margin-bottom:12px;">✨ Kitchen Command Center</span>
          <h2>Welcome Back, Chef</h2>
          <p>Sign in to manage your 360° menu, live orders, and table QR codes.</p>
        </div>

        <?php if (is_user_logged_in()): ?>
          <div style="text-align:center;margin-top:16px;">
            <p style="color:var(--teal);font-weight:600;margin-bottom:16px;">You're already signed in!</p>
            <a class="od-btn-primary od-login-submit" href="<?php echo esc_url(orbitdine_get_vendor_dashboard_url()); ?>">Open Vendor Dashboard →</a>
          </div>
        <?php else: ?>
          <form id="odLoginForm" class="od-login-form" novalidate>
            <div class="od-field">
              <label class="od-label" for="odLoginUser">Email or Username</label>
              <input class="od-input od-login-inp" id="odLoginUser" name="username" type="text" autocomplete="username" placeholder="chef@restaurant.in" required>
            </div>

            <div class="od-field">
              <label class="od-label" for="odLoginPass">Password</label>
              <div class="od-pass-wrap">
                <input class="od-input od-login-inp" id="odLoginPass" name="password" type="password" autocomplete="current-password" placeholder="••••••••" required style="margin-bottom:0;padding-right:44px;">
                <button type="button" class="od-pass-toggle" id="odTogglePass" aria-label="Show password">👁️</button>
              </div>
            </div>

            <div class="od-login-opts">
              <label class="od-remember">
                <input type="checkbox" id="odRememberMe" checked>
                <span>Keep kitchen signed in</span>
              </label>
              <a class="od-forgot-link" href="<?php echo esc_url(wp_lostpassword_url()); ?>">Forgot password?</a>
            </div>

            <p id="odLoginError" class="od-login-error" role="alert"></p>

            <button type="submit" class="od-btn-primary od-login-submit" id="odLoginSubmitBtn">
              <span class="od-btn-text">Enter Kitchen Dashboard →</span>
            </button>
          </form>

          <div class="od-login-foot">
            New restaurant on OrbitDine?
            <a href="<?php echo esc_url(home_url('/?view=register')); ?>">Register Free →</a>
          </div>
        <?php endif; ?>
      </div>
    </section>

  <?php elseif ($track_token): ?>
    <section class="od-track-card" data-token="<?php echo esc_attr($track_token); ?>">
      <p style="color:var(--muted);font-size:0.85rem;">Live Order Tracker</p>
      <h1 id="odTrackOrderNo" style="font-size:1.7rem;margin:6px 0;">Order #...</h1>
      <div class="od-progress-ring" id="odProgressRing" style="--pct: 35%;">
        <div class="od-progress-inner">
          <div id="odTrackEmoji" style="font-size:2rem;">🔥</div>
          <div id="odTrackLabel" style="font-weight:800;font-size:0.95rem;margin-top:4px;">Preparing</div>
        </div>
      </div>
      <p id="odTrackMeta" style="color:var(--muted);font-size:0.88rem;margin-top:8px;">Tap Refresh to check the latest kitchen status.</p>
      <button class="od-refresh-btn" id="odRefreshBtn"><span id="odRefreshIcon">↻</span> Refresh Status</button>
      <div id="odWhatsappWrap"></div>
      <p id="odLastChecked" style="color:var(--muted);font-size:0.78rem;margin-top:14px;"></p>
    </section>

  <?php elseif ($is_menu): ?>
    <?php
      $hero_style = $vendor_banner
        ? 'background-image: linear-gradient(90deg, rgba(11,13,19,0.92) 0%, rgba(11,13,19,0.68) 65%, rgba(11,13,19,0.88) 100%), url(\'' . esc_url($vendor_banner) . '\'); background-size: cover; background-position: center;'
        : '';
    ?>
    <section class="od-hero <?php echo $vendor_banner ? 'od-hero-branded' : ''; ?>" style="<?php echo $hero_style; ?>">
      <div style="display:flex;align-items:center;gap:16px;">
        <?php if ($vendor_logo): ?>
          <img src="<?php echo esc_url($vendor_logo); ?>" alt="" style="width:62px;height:62px;border-radius:16px;object-fit:cover;border:2px solid var(--accent-2);box-shadow:0 8px 24px rgba(0,0,0,0.45);flex-shrink:0;">
        <?php endif; ?>
        <div>
          <h1><?php echo $vendor_info ? esc_html($vendor_info['name'] . ' — Live Menu') : 'Interactive Customer Demo Menu'; ?></h1>
          <p>Hover or tap any square dish to morph it into a glowing sun/clock with its ingredients orbiting around it. Tap any ingredient to toggle it off, then add straight to cart.</p>
        </div>
      </div>
      <div class="od-table-badge" style="padding:8px 14px;font-size:0.84rem;">
        <?php
        if ($effective_mode === 'dine_in') {
          echo $table_no ? '🍽️ Dine-In • Table #' . esc_html($table_no) : '🍽️ Dine-In Table Service';
        } else {
          echo '🛍️ Self-Pickup';
        }
        ?>
      </div>
    </section>

    <div class="od-filters" id="odFilters">
      <button class="od-filter-pill active" data-filter="all">All Dishes</button>
      <button class="od-filter-pill" data-filter="veg">🟢 Veg</button>
      <button class="od-filter-pill" data-filter="non_veg">🔴 Non-Veg</button>
      <button class="od-filter-pill" data-filter="spicy">🌶️ Spicy</button>
      <button class="od-filter-pill" data-filter="protein">💪 High Protein</button>
    </div>

    <div class="od-grid" id="odMenuGrid"></div>

  <?php elseif (!is_front_page() && (is_page() || is_singular())): ?>
    <section class="od-panel" style="margin: 24px 0;">
      <?php
      while (have_posts()) :
        the_post();
        the_content();
      endwhile;
      ?>
    </section>

  <?php else: ?>
    <section class="od-landing-hero">
      <div class="od-eyebrow">⚡ Zero Monthly Fees • Built for Modern Restaurants</div>
      <h1>Turn Every Table Into an <span class="od-gradient-text">Interactive Ordering Experience</span></h1>
      <p>Launch your restaurant's own QR ordering menu with a 360° sun/clock ingredient customizer, private order tracking links, and instant WhatsApp pickup alerts—without paying Firebase or aggregator commissions.</p>
      <div class="od-cta-stack">
        <a class="od-btn-primary od-cta-primary-lg" href="<?php echo esc_url(home_url('/?view=register')); ?>">Register Your Restaurant Free →</a>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
          <a class="od-btn-secondary" href="<?php echo esc_url(home_url('/?view=demo')); ?>">👀 See Live Customer Demo (Order & Track)</a>
          <?php if (is_user_logged_in()): ?>
            <a class="od-btn-secondary" href="<?php echo esc_url(orbitdine_get_vendor_dashboard_url()); ?>">🏪 Open Vendor Dashboard →</a>
          <?php else: ?>
            <a class="od-btn-secondary" href="<?php echo esc_url(home_url('/?view=login')); ?>">🔑 Vendor Sign In →</a>
          <?php endif; ?>
        </div>
      </div>

      <div class="od-stats-bar">
        <div class="od-stat-card"><div class="od-stat-num">₹0</div><div class="od-stat-lbl">Firebase / API Fees</div></div>
        <div class="od-stat-card"><div class="od-stat-num">360°</div><div class="od-stat-lbl">Sun/Clock Menu</div></div>
        <div class="od-stat-card"><div class="od-stat-num">2 Min</div><div class="od-stat-lbl">Restaurant Setup</div></div>
        <div class="od-stat-card"><div class="od-stat-num">1-Click</div><div class="od-stat-lbl">Free WhatsApp Alerts</div></div>
      </div>
    </section>

    <section class="od-preview-showcase">
      <div class="od-section-title" style="margin:28px 0 22px;">
        <h2>Try the 360° Sun/Clock Menu</h2>
        <p>Hover or tap the dish below to see ingredients orbit in real time.</p>
      </div>
      <div style="max-width:340px;margin:0 auto;">
        <article class="od-card od-preview-card">
          <span class="od-diet-badge veg">🟢 VEG</span>
          <div class="od-sun-stage">
            <div class="od-sun-rays"></div>
            <div class="od-clock-halo"></div>
            <div class="od-dish-orb">
              <img src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80" alt="Smoked Paneer Tikka Bowl">
            </div>
            <button type="button" class="od-orbit-ing" style="--tx:0px; --ty:-102px; transition-delay:0ms;">🧀 Paneer</button>
            <button type="button" class="od-orbit-ing" style="--tx:88px; --ty:-51px; transition-delay:35ms;">🌶️ Red Chili</button>
            <button type="button" class="od-orbit-ing" style="--tx:88px; --ty:51px; transition-delay:70ms;">🥛 Yogurt</button>
            <button type="button" class="od-orbit-ing" style="--tx:0px; --ty:102px; transition-delay:105ms;">🌱 Mint</button>
            <button type="button" class="od-orbit-ing" style="--tx:-88px; --ty:51px; transition-delay:140ms;">🫑 Bell Pepper</button>
            <button type="button" class="od-orbit-ing" style="--tx:-88px; --ty:-51px; transition-delay:175ms;">✨ Masala</button>
          </div>
          <h3 class="od-card-title">Smoked Paneer Tikka Bowl</h3>
          <div class="od-card-meta">Spice Hub • Hover/tap dish to customize ingredients</div>
          <div class="od-card-footer">
            <div><span class="od-price">₹249</span> <span class="od-old-price">₹289</span> <span class="od-off-badge">14% OFF</span></div>
            <a class="od-explore-btn" href="<?php echo esc_url(home_url('/?view=demo')); ?>" style="text-decoration:none;">Try Full Demo →</a>
          </div>
        </article>
      </div>
    </section>

    <div class="od-section-title">
      <h2>Everything Your Restaurant Needs</h2>
      <p>Designed for both dine-in table service and fast self-pickup counters.</p>
    </div>
    <section class="od-feature-grid">
      <div class="od-feature-card">
        <div class="od-feature-icon">☀️</div>
        <h3>Sun / Clock Morph Menu</h3>
        <p>Square dishes smoothly transform into a glowing circular sun with orbiting ingredients on hover or tap—customize right inside the card.</p>
      </div>
      <div class="od-feature-card">
        <div class="od-feature-icon">📱</div>
        <h3>Table QR & Counter Flow</h3>
        <p>Print unique QR links per table or enter walk-in orders from a billing tablet. Both generate the exact same private tracking link.</p>
      </div>
      <div class="od-feature-card">
        <div class="od-feature-icon">🔄</div>
        <h3>Manual-Refresh Order Tracker</h3>
        <p>Customers get a clean circular progress ring with a spinning Refresh button—real-time feel with zero paid WebSocket bills.</p>
      </div>
      <div class="od-feature-card">
        <div class="od-feature-icon">💬</div>
        <h3>Free WhatsApp Ready Alerts</h3>
        <p>Tap one button when food is ready to open WhatsApp with the customer's order number and tracking link pre-filled.</p>
      </div>
    </section>

    <div class="od-section-title">
      <h2>How It Works</h2>
      <p>Go live in four simple steps.</p>
    </div>
    <section class="od-flow-grid">
      <div class="od-flow-step"><div class="od-flow-num">Step 01</div><h4>Register Free</h4><p style="font-size:0.86rem;color:var(--muted);margin-top:4px;">Enter your restaurant info, tables count, and WhatsApp number.</p></div>
      <div class="od-flow-step"><div class="od-flow-num">Step 02</div><h4>Get Store & QR Links</h4><p style="font-size:0.86rem;color:var(--muted);margin-top:4px;">Instantly receive your live demo page and table-specific QR URLs.</p></div>
      <div class="od-flow-step"><div class="od-flow-num">Step 03</div><h4>Add Your Dishes</h4><p style="font-size:0.86rem;color:var(--muted);margin-top:4px;">Upload simple products and comma-separated ingredients in WP/Dokan.</p></div>
      <div class="od-flow-step"><div class="od-flow-num">Step 04</div><h4>Accept & Track Orders</h4><p style="font-size:0.86rem;color:var(--muted);margin-top:4px;">Customers order, refresh their live status, and get notified on WhatsApp.</p></div>
    </section>
  <?php endif; ?>

</main>

<div class="od-backdrop" id="odCartBackdrop"></div>
<aside class="od-drawer" id="odCartDrawer">
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <h2>Your Order</h2>
    <button class="od-close" id="odCloseCart">×</button>
  </div>
  <div class="od-drawer-items" id="odCartItems"></div>
  <div class="od-drawer-footer">
    <div class="od-cart-total-row" id="odCartTotal"></div>
    <input class="od-input" id="odCustName" type="text" placeholder="Your Name *" required>
    <input class="od-input" id="odCustPhone" type="tel" placeholder="WhatsApp Number * (e.g. 9876543210)" required>
    <?php if ($effective_mode === 'dine_in' && $table_no === ''): ?>
      <input class="od-input" id="odTableInput" type="text" placeholder="Table # *" value="">
    <?php else: ?>
      <input id="odTableInput" type="hidden" value="<?php echo esc_attr($table_no); ?>">
    <?php endif; ?>
    <button class="od-btn-primary" id="odPlaceOrderBtn" style="width:100%;">Place Order &amp; Get Track Link</button>
  </div>
</aside>

<?php wp_footer(); ?>
</body>
</html>