<?php
if (!defined('ABSPATH')) exit;

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');
});

// Render Dokan /store/vendor-name/ pages using OrbitDine's Sun/Clock Morph menu template
add_filter('template_include', function ($template) {
    if (function_exists('dokan_is_store_page') && dokan_is_store_page()) {
        return get_template_directory() . '/index.php';
    }
    return $template;
}, 999);

add_action('wp_enqueue_scripts', function () {
    wp_enqueue_style('orbitdine-style', get_stylesheet_uri(), [], '2.2.0');
    wp_enqueue_script('orbitdine-app', get_template_directory_uri() . '/assets/app.js', [], '2.2.0', true);

    $vendor_slug = isset($_GET['vendor']) ? sanitize_title($_GET['vendor']) : '';
    $vendors     = get_option('orbitdine_vendors', []);
    $active_vendor = ($vendor_slug && isset($vendors[$vendor_slug])) ? $vendors[$vendor_slug] : null;
    $vendor_user_id = 0;

    // Support Dokan /store/vendor-name/ pages
    if (function_exists('dokan_is_store_page') && dokan_is_store_page()) {
        $store_slug = get_query_var('store');
        $store_user = $store_slug ? get_user_by('slug', $store_slug) : get_userdata(get_query_var('author'));
        if ($store_user) {
            $vendor_user_id = (int) $store_user->ID;
            $store_info     = function_exists('dokan_get_store_info') ? dokan_get_store_info($vendor_user_id) : [];
            $active_vendor  = [
                'user_id' => $vendor_user_id,
                'slug'    => $store_user->user_nicename,
                'name'    => !empty($store_info['store_name']) ? $store_info['store_name'] : $store_user->display_name,
            ];
        }
    } elseif ($vendor_slug && !$active_vendor) {
        $u = get_user_by('slug', $vendor_slug);
        if ($u) {
            $vendor_user_id = (int) $u->ID;
            $store_info     = function_exists('dokan_get_store_info') ? dokan_get_store_info($vendor_user_id) : [];
            $active_vendor  = [
                'user_id' => $vendor_user_id,
                'slug'    => $u->user_nicename,
                'name'    => !empty($store_info['store_name']) ? $store_info['store_name'] : $u->display_name,
            ];
        }
    }

    $items = [];
    if (class_exists('WooCommerce')) {
        $query_args = ['limit' => 24, 'status' => 'publish'];

        if ($active_vendor) {
            if (!$vendor_user_id) {
                $vendor_user_id = !empty($active_vendor['user_id']) ? (int) $active_vendor['user_id'] : 0;
            }
            if (!$vendor_user_id) {
                $matched = get_users([
                    'search'         => $active_vendor['name'] ?? $vendor_slug,
                    'search_columns' => ['display_name', 'user_nicename'],
                    'number'         => 1,
                    'fields'         => 'ID',
                ]);
                $vendor_user_id = !empty($matched) ? (int) $matched[0] : 0;
            }
            $query_args['author'] = $vendor_user_id ?: -1;
        }

        $products = ($active_vendor && ($query_args['author'] ?? 0) === -1)
            ? []
            : wc_get_products($query_args);

        foreach ($products as $p) {
            $raw_ing = function_exists('get_field') ? get_field('main_ingredients', $p->get_id()) : '';
            if (!$raw_ing) {
                $raw_ing = get_post_meta($p->get_id(), 'main_ingredients', true);
            }
            $ingredients = $raw_ing
                ? array_map('trim', explode(',', $raw_ing))
                : ['Garlic', 'Fresh Herbs', 'Olive Oil', 'Sea Salt', 'Chili Flakes', 'Lemon'];
            $img = wp_get_attachment_image_url($p->get_image_id(), 'medium')
                ?: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80';
            $author_id = (int) get_post_field('post_author', $p->get_id());

            $diet = get_post_meta($p->get_id(), '_orbitdine_diet', true) ?: 'veg';
            $tags = ['all'];
            if ($diet === 'veg') {
                $tags[] = 'veg';
            } else {
                $tags[] = 'non_veg';
            }

            $items[] = [
                'id'            => $p->get_id(),
                'name'          => $p->get_name(),
                'price'         => (float) $p->get_price(),
                'regular_price' => (float) $p->get_regular_price(),
                'sale_price'    => $p->get_sale_price() !== '' ? (float) $p->get_sale_price() : null,
                'diet'          => $diet,
                'image'         => $img,
                'tags'          => $tags,
                'ingredients'   => array_slice($ingredients, 0, 8),
                'vendor'        => get_the_author_meta('display_name', $author_id) ?: 'Kitchen',
            ];
        }
    }

    wp_localize_script('orbitdine-app', 'OrbitDineData', [
        'restUrl'      => esc_url_raw(rest_url('dine/v1')),
        'siteUrl'      => esc_url_raw(home_url('/')),
        'currency'     => function_exists('get_woocommerce_currency_symbol') ? get_woocommerce_currency_symbol() : '₹',
        'products'     => $items,
        'activeVendor' => $active_vendor,
        'isLoggedIn'   => is_user_logged_in(),
    ]);
});

add_action('rest_api_init', function () {
    register_rest_route('dine/v1', '/login', [
        'methods'             => 'POST',
        'callback'            => 'orbitdine_vendor_login',
        'permission_callback' => '__return_true',
    ]);

    register_rest_route('dine/v1', '/register-vendor', [
        'methods'             => 'POST',
        'callback'            => 'orbitdine_register_vendor',
        'permission_callback' => '__return_true',
    ]);

    register_rest_route('dine/v1', '/order', [
        'methods'             => 'POST',
        'callback'            => 'orbitdine_create_order',
        'permission_callback' => '__return_true',
    ]);

    register_rest_route('dine/v1', '/status/(?P<token>[a-zA-Z0-9]+)', [
        'methods'             => 'GET',
        'callback'            => 'orbitdine_get_order_status',
        'permission_callback' => '__return_true',
    ]);

    register_rest_route('dine/v1', '/vendor/dish', [
        'methods'             => 'POST',
        'callback'            => 'orbitdine_vendor_save_dish',
        'permission_callback' => 'orbitdine_vendor_can_manage_dishes',
    ]);

    register_rest_route('dine/v1', '/vendor/dish/(?P<id>\d+)', [
        'methods'             => 'DELETE',
        'callback'            => 'orbitdine_vendor_delete_dish',
        'permission_callback' => 'orbitdine_vendor_can_manage_dishes',
    ]);
});

function orbitdine_vendor_can_manage_dishes() {
    if (!is_user_logged_in()) return false;
    $user = wp_get_current_user();
    return in_array('seller', (array) $user->roles, true) || current_user_can('manage_options');
}

function orbitdine_vendor_save_dish($request) {
    if (!class_exists('WooCommerce')) {
        return new WP_Error('no_wc', 'WooCommerce is not active.', ['status' => 500]);
    }

    $user_id       = get_current_user_id();
    $dish_id       = intval($_POST['dish_id'] ?? 0);
    $title         = sanitize_text_field(wp_unslash($_POST['title'] ?? ''));
    $regular_price = wc_format_decimal(wp_unslash($_POST['regular_price'] ?? ($_POST['price'] ?? '')));
    $sale_price    = wc_format_decimal(wp_unslash($_POST['sale_price'] ?? ''));
    $diet          = sanitize_text_field(wp_unslash($_POST['diet'] ?? 'veg'));
    $diet          = in_array($diet, ['veg', 'non_veg'], true) ? $diet : 'veg';
    $description   = sanitize_textarea_field(wp_unslash($_POST['description'] ?? ''));
    $ingredients   = sanitize_text_field(wp_unslash($_POST['ingredients'] ?? ''));
    $cat_raw       = wp_unslash($_POST['category_id'] ?? '0');
    $new_cat       = sanitize_text_field(wp_unslash($_POST['new_category'] ?? ''));
    $cat_id        = ($cat_raw === '__new__') ? 0 : intval($cat_raw);

    if ($new_cat !== '' && taxonomy_exists('product_cat')) {
        $existing_term = term_exists($new_cat, 'product_cat');
        if ($existing_term) {
            $cat_id = is_array($existing_term) ? intval($existing_term['term_id']) : intval($existing_term);
        } else {
            $created = wp_insert_term($new_cat, 'product_cat');
            if (!is_wp_error($created) && isset($created['term_id'])) {
                $cat_id = intval($created['term_id']);
            }
        }
    }

    if (empty($title) || $regular_price === '' || empty($description)) {
        return new WP_Error('missing_fields', 'Dish Name, Actual Price, and Description are required.', ['status' => 400]);
    }

    $has_upload = !empty($_FILES['image']) && !empty($_FILES['image']['name']);

    if ($dish_id > 0) {
        $existing = wc_get_product($dish_id);
        $author   = (int) get_post_field('post_author', $dish_id);
        if (!$existing || ($author !== $user_id && !current_user_can('manage_options'))) {
            return new WP_Error('forbidden', 'You do not have permission to edit this dish.', ['status' => 403]);
        }
        $product = $existing;
    } else {
        if (!$has_upload) {
            return new WP_Error('missing_image', 'Please upload a dish image.', ['status' => 400]);
        }
        $product = new WC_Product_Simple();
    }

    $product->set_name($title);
    $product->set_status('publish');
    $product->set_regular_price($regular_price);
    if ($sale_price !== '' && (float) $sale_price > 0 && (float) $sale_price < (float) $regular_price) {
        $product->set_sale_price($sale_price);
        $product->set_price($sale_price);
    } else {
        $product->set_sale_price('');
        $product->set_price($regular_price);
    }
    $product->set_description($description);
    $product->set_short_description($description);
    if ($cat_id > 0) {
        $product->set_category_ids([$cat_id]);
    }

    $product_id = $product->save();
    if (!$product_id) {
        return new WP_Error('save_failed', 'Could not save dish.', ['status' => 500]);
    }

    // Ensure post_author is the vendor
    wp_update_post([
        'ID'          => $product_id,
        'post_author' => $dish_id > 0 ? (int) get_post_field('post_author', $product_id) : $user_id,
    ]);

    if ($has_upload) {
        require_once ABSPATH . 'wp-admin/includes/image.php';
        require_once ABSPATH . 'wp-admin/includes/file.php';
        require_once ABSPATH . 'wp-admin/includes/media.php';

        $attach_id = media_handle_upload('image', $product_id);
        if (is_wp_error($attach_id)) {
            return new WP_Error('upload_failed', $attach_id->get_error_message(), ['status' => 400]);
        }
        $product->set_image_id($attach_id);
        $product->save();
    }

    if (function_exists('update_field')) {
        update_field('main_ingredients', $ingredients, $product_id);
    }
    update_post_meta($product_id, 'main_ingredients', $ingredients);
    update_post_meta($product_id, '_orbitdine_diet', $diet);

    return [
        'success' => true,
        'id'      => $product_id,
        'message' => $dish_id > 0 ? 'Dish updated and published!' : 'Dish added and published!',
    ];
}

function orbitdine_vendor_delete_dish($request) {
    $dish_id = intval($request['id']);
    $user_id = get_current_user_id();
    $author  = (int) get_post_field('post_author', $dish_id);

    if (!$dish_id || ($author !== $user_id && !current_user_can('manage_options'))) {
        return new WP_Error('forbidden', 'You cannot delete this dish.', ['status' => 403]);
    }

    wp_trash_post($dish_id);
    return ['success' => true];
}

function orbitdine_vendor_login($request) {
    $params   = $request->get_json_params();
    $username = sanitize_text_field($params['username'] ?? '');
    $password = $params['password'] ?? '';
    $remember = !empty($params['remember']);

    if ($username === '' || $password === '') {
        return new WP_Error('missing_credentials', 'Please enter your email/username and password.', ['status' => 400]);
    }

    $user = wp_signon([
        'user_login'    => $username,
        'user_password' => $password,
        'remember'      => $remember,
    ], is_ssl());

    if (is_wp_error($user)) {
        return new WP_Error('login_failed', 'Invalid email/username or password.', ['status' => 401]);
    }

    wp_set_current_user($user->ID);

    $redirect = orbitdine_get_vendor_dashboard_url();
    if (user_can($user, 'manage_options')) {
        $redirect = admin_url();
    }

    return [
        'success'  => true,
        'redirect' => $redirect,
    ];
}

function orbitdine_register_vendor($request) {
    $params    = $request->get_json_params();
    $owner     = sanitize_text_field($params['owner'] ?? 'Owner');
    $email     = sanitize_email($params['email'] ?? '');
    $password  = $params['password'] ?? wp_generate_password(12);
    $rest_name = sanitize_text_field($params['restaurant_name'] ?? 'My Restaurant');
    $whatsapp  = preg_replace('/[^0-9]/', '', $params['whatsapp'] ?? '');
    $cuisine   = sanitize_text_field($params['cuisine'] ?? 'Multi-Cuisine');
    $tables    = max(1, min(100, intval($params['tables'] ?? 8)));
    $mode      = sanitize_text_field($params['service_mode'] ?? 'both');
    $slug      = sanitize_title($rest_name);

    if (empty($email) || !is_email($email)) {
        return new WP_Error('invalid_email', 'Please enter a valid email address.', ['status' => 400]);
    }

    $user_id = email_exists($email);
    if (!$user_id) {
        $username = sanitize_user(current(explode('@', $email)) . '_' . wp_rand(10, 99));
        $user_id = wp_create_user($username, $password, $email);
        if (!is_wp_error($user_id)) {
            $user = new WP_User($user_id);
            $user->set_role(function_exists('dokan') ? 'seller' : 'contributor');
            wp_update_user(['ID' => $user_id, 'display_name' => $rest_name]);
            update_user_meta($user_id, '_orbitdine_whatsapp', $whatsapp);
            update_user_meta($user_id, '_orbitdine_tables', $tables);
            update_user_meta($user_id, '_orbitdine_vendor_slug', $slug);
            if (function_exists('dokan')) {
                update_user_meta($user_id, 'dokan_enable_selling', 'yes');
                update_user_meta($user_id, 'dokan_publishing', 'yes');
                update_user_meta($user_id, 'dokan_store_name', $rest_name);
            }
        }
    }

    $vendors = get_option('orbitdine_vendors', []);
    $vendors[$slug] = [
        'user_id'      => $user_id ? (int) $user_id : 0,
        'slug'         => $slug,
        'owner'        => $owner,
        'name'         => $rest_name,
        'whatsapp'     => $whatsapp,
        'cuisine'      => $cuisine,
        'tables'       => $tables,
        'service_mode' => $mode,
        'created_at'   => current_time('mysql'),
    ];
    update_option('orbitdine_vendors', $vendors, false);

    return [
        'success'   => true,
        'slug'      => $slug,
        'vendor'    => $vendors[$slug],
        'store_url' => home_url('/?vendor=' . $slug),
        'demo_url'  => home_url('/?vendor=' . $slug),
        'admin_url' => function_exists('dokan_get_navigation_url')
            ? dokan_get_navigation_url('products')
            : admin_url('edit.php?post_type=product'),
    ];
}

function orbitdine_create_order($request) {
    $params = $request->get_json_params();
    $name   = sanitize_text_field($params['name'] ?? 'Guest');
    $phone  = preg_replace('/[^0-9]/', '', $params['phone'] ?? '');
    $mode   = sanitize_text_field($params['mode'] ?? 'pickup');
    $table  = sanitize_text_field($params['table'] ?? '');
    $items  = $params['items'] ?? [];
    $token  = strtolower(wp_generate_password(6, false, false));

    if (!class_exists('WooCommerce')) {
        $demo_orders = get_option('orbitdine_demo_orders', []);
        $order_no = count($demo_orders) + 101;
        $demo_orders[$token] = [
            'order_number' => $order_no,
            'name'         => $name,
            'phone'        => $phone,
            'mode'         => $mode,
            'table'        => $table,
            'status'       => 'preparing',
            'updated_at'   => current_time('h:i A'),
        ];
        update_option('orbitdine_demo_orders', $demo_orders, false);
        return [
            'token'        => $token,
            'order_number' => $order_no,
            'track_url'    => home_url('/?track=' . $token),
        ];
    }

    $order = wc_create_order();
    foreach ($items as $item) {
        $product = wc_get_product(intval($item['id']));
        if ($product) {
            $item_id = $order->add_product($product, max(1, intval($item['qty'] ?? 1)));
            if (!empty($item['removed'])) {
                wc_add_order_item_meta(
                    $item_id,
                    'Removed Ingredients',
                    implode(', ', array_map('sanitize_text_field', $item['removed']))
                );
            }
        }
    }

    $order->set_billing_first_name($name);
    $order->set_billing_phone($phone);
    $order->update_meta_data('_tracking_token', $token);
    $order->update_meta_data('_service_mode', $mode);
    $order->update_meta_data('_table_number', $table);
    $order->calculate_totals();
    $order->update_status('processing', 'Order placed via OrbitDine');
    $order->save();

    return [
        'token'        => $token,
        'order_number' => $order->get_order_number(),
        'track_url'    => home_url('/?track=' . $token),
    ];
}

function orbitdine_get_order_status($request) {
    $token = sanitize_text_field($request['token']);

    if (class_exists('WooCommerce')) {
        $orders = wc_get_orders([
            'meta_key'   => '_tracking_token',
            'meta_value' => $token,
            'limit'      => 1,
        ]);
        if (!empty($orders)) {
            $order = $orders[0];
            return [
                'order_number' => $order->get_order_number(),
                'name'         => $order->get_billing_first_name(),
                'phone'        => $order->get_billing_phone(),
                'mode'         => $order->get_meta('_service_mode'),
                'table'        => $order->get_meta('_table_number'),
                'status'       => $order->get_status(),
                'updated_at'   => $order->get_date_modified()->date('h:i A'),
            ];
        }
    }

    $demo_orders = get_option('orbitdine_demo_orders', []);
    if (isset($demo_orders[$token])) {
        return $demo_orders[$token];
    }

    return new WP_Error('not_found', 'Order not found', ['status' => 404]);
}

// Helper: Resolve Dokan vendor dashboard URL safely (never returns wp-admin)
function orbitdine_get_vendor_dashboard_url() {
    if (function_exists('dokan_get_navigation_url')) {
        $url = dokan_get_navigation_url();
        if ($url && strpos($url, 'wp-admin') === false) {
            return $url;
        }
    }
    return home_url('/dashboard/');
}

// 1. Send Dokan vendors straight to /dashboard/ on login (WP login + WooCommerce/Dokan frontend login)
add_filter('login_redirect', function ($redirect_to, $request, $user) {
    if (!is_wp_error($user) && isset($user->roles) && in_array('seller', (array) $user->roles, true) && !user_can($user, 'manage_options')) {
        return orbitdine_get_vendor_dashboard_url();
    }
    return $redirect_to;
}, 20, 3);

add_filter('woocommerce_login_redirect', function ($redirect, $user) {
    if (!is_wp_error($user) && isset($user->roles) && in_array('seller', (array) $user->roles, true) && !user_can($user, 'manage_options')) {
        return orbitdine_get_vendor_dashboard_url();
    }
    return $redirect;
}, 20, 2);

// Let WooCommerce/Dokan block wp-admin for sellers cleanly, with a safe fallback redirect
add_filter('woocommerce_prevent_admin_access', function ($prevent_access) {
    $user = wp_get_current_user();
    if ($user && in_array('seller', (array) $user->roles, true) && !current_user_can('manage_options')) {
        return true;
    }
    return $prevent_access;
}, 20);

// 2. If a vendor manually visits /wp-admin/, bounce them back to /dashboard/ safely
add_action('admin_init', function () {
    if (!is_admin()) return;
    if (function_exists('wp_doing_ajax') && wp_doing_ajax()) return;
    if (defined('DOING_AJAX') && DOING_AJAX) return;
    if (function_exists('wp_doing_cron') && wp_doing_cron()) return;
    if (defined('REST_REQUEST') && REST_REQUEST) return;

    global $pagenow;
    if (isset($pagenow) && $pagenow === 'admin-post.php') return;

    $user = wp_get_current_user();
    if ($user && in_array('seller', (array) $user->roles, true) && !current_user_can('manage_options')) {
        $url = orbitdine_get_vendor_dashboard_url();
        if ($url && strpos($url, 'wp-admin') === false) {
            wp_safe_redirect($url);
            exit;
        }
    }
});

// 3. Allow all Dokan vendors (sellers) to publish products directly without admin review
add_action('set_user_role', function ($user_id, $role) {
    if ($role === 'seller') {
        update_user_meta($user_id, 'dokan_enable_selling', 'yes');
        update_user_meta($user_id, 'dokan_publishing', 'yes');
    }
}, 10, 2);

add_filter('dokan_get_default_product_status', function ($status) {
    return 'publish';
});

add_filter('dokan_new_product_status', function ($status) {
    return 'publish';
});

// 4. Add custom "Add Dishes" & "Table QR & Links" tabs to the Dokan Vendor Dashboard and remove Withdraw
add_filter('dokan_get_dashboard_nav', function ($urls) {
    unset($urls['withdraw']);
    if (!function_exists('dokan_get_navigation_url')) return $urls;
    $urls['menu_dishes'] = [
        'title'      => 'Add Dishes',
        'icon'       => '<i class="fas fa-utensils"></i>',
        'url'        => dokan_get_navigation_url('menu-dishes'),
        'pos'        => 25,
        'permission' => 'dokan_view_overview_menu',
    ];
    $urls['table_qr'] = [
        'title'      => 'Table QR & Links',
        'icon'       => '<i class="fas fa-qrcode"></i>',
        'url'        => dokan_get_navigation_url('table-qr'),
        'pos'        => 55,
        'permission' => 'dokan_view_overview_menu',
    ];
    return $urls;
}, 99);

// Remove Payment tab from Dokan Vendor Dashboard Settings
add_filter('dokan_get_dashboard_settings_nav', function ($settings_sub) {
    unset($settings_sub['payment']);
    return $settings_sub;
}, 99);

add_filter('dokan_query_var_filter', function ($vars) {
    $vars['menu-dishes'] = 'menu-dishes';
    $vars['table-qr']    = 'table-qr';
    return $vars;
});

// Flush rewrite rules once when theme updates so /dashboard/menu-dishes/ resolves immediately
add_action('init', function () {
    if (get_option('orbitdine_rewrite_ver') !== '2.2.1') {
        flush_rewrite_rules(false);
        update_option('orbitdine_rewrite_ver', '2.2.1');
    }
}, 99);

add_action('dokan_load_custom_template', function ($query_vars) {
    if (!isset($query_vars['menu-dishes'])) return;

    $user_id = get_current_user_id();
    $cats    = taxonomy_exists('product_cat')
        ? get_terms(['taxonomy' => 'product_cat', 'hide_empty' => false])
        : [];
    $dishes  = class_exists('WooCommerce')
        ? wc_get_products(['author' => $user_id, 'limit' => 50, 'status' => ['publish', 'draft', 'pending']])
        : [];

    if (function_exists('dokan_get_template_part')) {
        do_action('dokan_dashboard_wrap_start');
        echo '<div class="dokan-dashboard-wrap">';
        dokan_get_template_part('global/dashboard-nav', '', ['active_menu' => 'menu-dishes']);
        echo '<div class="dokan-dashboard-content">';
    }
    ?>
    <style>
      .od-dish-wrap { padding: 20px; color: #1e293b; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
      .od-dish-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 20px; }
      .od-dish-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
      .od-dish-lbl { display: block; font-size: 12px; font-weight: 700; color: #334155 !important; margin-bottom: 6px; text-transform: uppercase; }
      .od-dish-inp { width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; color: #0f172a !important; background: #fff; }
      .od-dish-btn { background: #7047eb; color: #fff !important; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 600; cursor: pointer; }
      .od-dish-btn:disabled { opacity: 0.6; cursor: not-allowed; }
      .od-dish-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
      .od-dish-item { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; }
      .od-dish-item img { width: 100%; height: 150px; object-fit: cover; background: #f1f5f9; }
      .od-dish-item-body { padding: 14px; flex: 1; display: flex; flex-direction: column; gap: 6px; }
    </style>

    <div class="od-dish-wrap">
      <div class="od-dish-card">
        <h2 id="odDishFormTitle" style="margin:0 0 14px;color:#0f172a;">Add Menu Dish</h2>
        <form id="odDishForm" enctype="multipart/form-data">
          <input type="hidden" id="odDishId" name="dish_id" value="0">
          <div class="od-dish-grid">
            <div>
              <label class="od-dish-lbl" for="odDishTitle">Dish Name *</label>
              <input class="od-dish-inp" id="odDishTitle" name="title" type="text" placeholder="e.g. Chilli Chicken" required>
            </div>
            <div>
              <label class="od-dish-lbl" for="odDishDiet">Veg / Non-Veg *</label>
              <select class="od-dish-inp" id="odDishDiet" name="diet">
                <option value="veg">🟢 Veg</option>
                <option value="non_veg">🔴 Non-Veg</option>
              </select>
            </div>
            <div>
              <label class="od-dish-lbl" for="odDishPrice">Actual Price (₹) *</label>
              <input class="od-dish-inp" id="odDishPrice" name="regular_price" type="number" step="0.01" min="1" placeholder="e.g. 299" required>
            </div>
            <div>
              <label class="od-dish-lbl" for="odDishSalePrice">Discounted Price (₹)</label>
              <input class="od-dish-inp" id="odDishSalePrice" name="sale_price" type="number" step="0.01" min="1" placeholder="Optional (e.g. 249)">
            </div>
            <div>
              <label class="od-dish-lbl" for="odDishCat">Category</label>
              <select class="od-dish-inp" id="odDishCat" name="category_id">
                <option value="0">Uncategorized</option>
                <?php if (!is_wp_error($cats)): foreach ($cats as $cat): ?>
                  <option value="<?php echo esc_attr($cat->term_id); ?>"><?php echo esc_html($cat->name); ?></option>
                <?php endforeach; endif; ?>
                <option value="__new__">+ Add New Category...</option>
              </select>
              <input class="od-dish-inp" id="odNewCatInput" name="new_category" type="text" placeholder="e.g. Starters, Biryani, Beverages" style="display:none;margin-top:8px;">
            </div>
            <div>
              <label class="od-dish-lbl" for="odDishImg">Dish Image <span id="odImgReq">*</span></label>
              <input class="od-dish-inp" id="odDishImg" name="image" type="file" accept="image/*" style="padding:7px;">
            </div>
          </div>

          <div style="margin-top:14px;">
            <label class="od-dish-lbl" for="odDishIng">Main Ingredients (comma-separated for 360° Sun Menu)</label>
            <input class="od-dish-inp" id="odDishIng" name="ingredients" type="text" placeholder="e.g. Chicken, Garlic, Red Chili, Soy Sauce, Spring Onion">
          </div>

          <div style="margin-top:14px;">
            <label class="od-dish-lbl" for="odDishDesc">Description *</label>
            <textarea class="od-dish-inp" id="odDishDesc" name="description" rows="3" placeholder="Short appetizing description of the dish..." required></textarea>
          </div>

          <div style="margin-top:16px;display:flex;gap:10px;align-items:center;">
            <button type="submit" class="od-dish-btn" id="odDishSubmitBtn">Save &amp; Publish Dish</button>
            <button type="button" id="odDishCancelBtn" style="display:none;background:#e2e8f0;color:#1e293b;border:none;padding:10px 16px;border-radius:8px;cursor:pointer;">Cancel Edit</button>
            <span id="odDishMsg" style="font-size:13px;font-weight:600;"></span>
          </div>
        </form>
      </div>

      <h3 style="margin:0 0 12px;color:#0f172a;">Your Menu Dishes (<?php echo count($dishes); ?>)</h3>
      <div class="od-dish-list">
        <?php foreach ($dishes as $d):
          $d_id    = $d->get_id();
          $d_img   = wp_get_attachment_image_url($d->get_image_id(), 'medium') ?: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80';
          $d_ing   = function_exists('get_field') ? get_field('main_ingredients', $d_id) : get_post_meta($d_id, 'main_ingredients', true);
          $d_cats  = $d->get_category_ids();
          $d_cat   = !empty($d_cats) ? $d_cats[0] : 0;
          $d_diet  = get_post_meta($d_id, '_orbitdine_diet', true) ?: 'veg';
          $d_reg   = $d->get_regular_price() ?: $d->get_price();
          $d_sale  = $d->get_sale_price();
        ?>
          <div class="od-dish-item">
            <img src="<?php echo esc_url($d_img); ?>" alt="<?php echo esc_attr($d->get_name()); ?>">
            <div class="od-dish-item-body">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <strong style="font-size:15px;color:#0f172a;"><?php echo esc_html($d->get_name()); ?></strong>
                <span style="font-size:11px;font-weight:700;padding:2px 7px;border-radius:999px;background:<?php echo $d_diet === 'veg' ? '#dcfce7;color:#15803d' : '#fee2e2;color:#b91c1c'; ?>;">
                  <?php echo $d_diet === 'veg' ? 'VEG' : 'NON-VEG'; ?>
                </span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <?php if ($d_sale !== '' && (float) $d_sale < (float) $d_reg): ?>
                  <span style="color:#0d9488;font-weight:700;">₹<?php echo esc_html($d_sale); ?></span>
                  <span style="color:#94a3b8;text-decoration:line-through;font-size:13px;">₹<?php echo esc_html($d_reg); ?></span>
                <?php else: ?>
                  <span style="color:#0d9488;font-weight:700;">₹<?php echo esc_html($d_reg); ?></span>
                <?php endif; ?>
              </div>
              <?php if ($d_ing): ?>
                <span style="font-size:12px;color:#64748b;"><?php echo esc_html($d_ing); ?></span>
              <?php endif; ?>
              <div style="margin-top:auto;padding-top:8px;display:flex;gap:8px;">
                <button type="button" class="od-edit-dish"
                  data-id="<?php echo esc_attr($d_id); ?>"
                  data-title="<?php echo esc_attr($d->get_name()); ?>"
                  data-regular="<?php echo esc_attr($d_reg); ?>"
                  data-sale="<?php echo esc_attr($d_sale); ?>"
                  data-diet="<?php echo esc_attr($d_diet); ?>"
                  data-desc="<?php echo esc_attr($d->get_description()); ?>"
                  data-ing="<?php echo esc_attr($d_ing); ?>"
                  data-cat="<?php echo esc_attr($d_cat); ?>"
                  style="flex:1;padding:6px 10px;border:1px solid #cbd5e1;border-radius:6px;background:#f8fafc;color:#1e293b;cursor:pointer;font-size:12px;">Edit</button>
                <button type="button" class="od-del-dish" data-id="<?php echo esc_attr($d_id); ?>"
                  style="padding:6px 10px;border:1px solid #fecaca;border-radius:6px;background:#fef2f2;color:#dc2626;cursor:pointer;font-size:12px;">Delete</button>
              </div>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>

    <script>
    (function () {
      const nonce = '<?php echo esc_js(wp_create_nonce('wp_rest')); ?>';
      const restBase = '<?php echo esc_js(esc_url_raw(rest_url('dine/v1/vendor/dish'))); ?>';
      const form = document.getElementById('odDishForm');
      const msg = document.getElementById('odDishMsg');
      const btn = document.getElementById('odDishSubmitBtn');
      const cancelBtn = document.getElementById('odDishCancelBtn');
      const catSelect = document.getElementById('odDishCat');
      const newCatInput = document.getElementById('odNewCatInput');

      catSelect.addEventListener('change', function () {
        if (catSelect.value === '__new__') {
          newCatInput.style.display = 'block';
          newCatInput.required = true;
          newCatInput.focus();
        } else {
          newCatInput.style.display = 'none';
          newCatInput.required = false;
          newCatInput.value = '';
        }
      });

      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        msg.textContent = '';
        btn.disabled = true;
        btn.textContent = 'Saving...';

        try {
          const fd = new FormData(form);
          const res = await fetch(restBase, {
            method: 'POST',
            headers: { 'X-WP-Nonce': nonce },
            body: fd,
            credentials: 'same-origin'
          });
          const json = await res.json();
          if (!res.ok || !json.success) throw new Error(json.message || 'Could not save dish.');
          msg.style.color = '#16a34a';
          msg.textContent = json.message;
          setTimeout(function () { window.location.reload(); }, 500);
        } catch (err) {
          msg.style.color = '#dc2626';
          msg.textContent = err.message;
          btn.disabled = false;
          btn.textContent = 'Save & Publish Dish';
        }
      });

      document.querySelectorAll('.od-edit-dish').forEach(function (editBtn) {
        editBtn.addEventListener('click', function () {
          document.getElementById('odDishId').value = editBtn.dataset.id;
          document.getElementById('odDishTitle').value = editBtn.dataset.title;
          document.getElementById('odDishPrice').value = editBtn.dataset.regular;
          document.getElementById('odDishSalePrice').value = editBtn.dataset.sale || '';
          document.getElementById('odDishDiet').value = editBtn.dataset.diet || 'veg';
          document.getElementById('odDishDesc').value = editBtn.dataset.desc;
          document.getElementById('odDishIng').value = editBtn.dataset.ing;
          document.getElementById('odDishCat').value = editBtn.dataset.cat;
          newCatInput.style.display = 'none';
          newCatInput.required = false;
          newCatInput.value = '';
          document.getElementById('odDishFormTitle').textContent = 'Edit Dish #' + editBtn.dataset.id;
          document.getElementById('odImgReq').textContent = '(optional to keep current)';
          cancelBtn.style.display = 'inline-block';
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });

      cancelBtn.addEventListener('click', function () {
        form.reset();
        newCatInput.style.display = 'none';
        newCatInput.required = false;
        document.getElementById('odDishId').value = '0';
        document.getElementById('odDishFormTitle').textContent = 'Add Menu Dish';
        document.getElementById('odImgReq').textContent = '*';
        cancelBtn.style.display = 'none';
      });

      document.querySelectorAll('.od-del-dish').forEach(function (delBtn) {
        delBtn.addEventListener('click', async function () {
          if (!confirm('Remove this dish from your menu?')) return;
          const res = await fetch(restBase + '/' + delBtn.dataset.id, {
            method: 'DELETE',
            headers: { 'X-WP-Nonce': nonce },
            credentials: 'same-origin'
          });
          if (res.ok) window.location.reload();
        });
      });
    })();
    </script>
    <?php
    if (function_exists('dokan_get_template_part')) {
        echo '</div></div>';
        do_action('dokan_dashboard_wrap_end');
    }
});

add_action('dokan_load_custom_template', function ($query_vars) {
    if (!isset($query_vars['table-qr'])) return;

    $user_id  = get_current_user_id();
    $tables   = max(1, intval(get_user_meta($user_id, '_orbitdine_tables', true) ?: 8));
    $user     = wp_get_current_user();
    $slug     = get_user_meta($user_id, '_orbitdine_vendor_slug', true) ?: sanitize_title($user->display_name);
    $base_url = home_url('/?vendor=' . $slug);

    if (function_exists('dokan_get_template_part')) {
        do_action('dokan_dashboard_wrap_start');
        echo '<div class="dokan-dashboard-wrap">';
        dokan_get_template_part('global/dashboard-nav', '', ['active_menu' => 'table-qr']);
        echo '<div class="dokan-dashboard-content">';
    }

    echo '<div style="padding:20px;"><h2>Your Table Links & QR Codes</h2>';
    echo '<p>Print any QR code below and place it on the matching table. Customers scanning it will automatically tag their table number.</p>';
    echo '<p><strong>Main Menu / Counter Link:</strong> <a target="_blank" href="' . esc_url($base_url) . '">' . esc_html($base_url) . '</a></p>';
    echo '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:16px;margin-top:16px;">';

    for ($i = 1; $i <= $tables; $i++) {
        $url = $base_url . '&table=' . $i;
        $qr  = 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' . urlencode($url);
        echo '<div style="border:1px solid #ddd;border-radius:10px;padding:12px;text-align:center;">';
        echo '<strong>Table #' . $i . '</strong><br>';
        echo '<img src="' . esc_url($qr) . '" alt="Table ' . $i . ' QR" style="margin:8px 0;width:140px;height:140px;"><br>';
        echo '<a target="_blank" href="' . esc_url($url) . '" style="font-size:12px;">Open Table Link ↗</a>';
        echo '</div>';
    }
    echo '</div></div>';

    if (function_exists('dokan_get_template_part')) {
        echo '</div></div>';
        do_action('dokan_dashboard_wrap_end');
    }
});

// 5. Disable non-restaurant product features natively in WooCommerce (SKU, Virtual/Downloadable, Tags, Brands)
add_filter('wc_product_sku_enabled', '__return_false');

add_filter('product_type_options', function ($options) {
    unset($options['virtual'], $options['downloadable']);
    return $options;
});

add_action('init', function () {
    unregister_taxonomy_for_object_type('product_tag', 'product');
    unregister_taxonomy_for_object_type('product_brand', 'product');
}, 99);

// 6. Fix OrbitDine dark-theme text contrast & card padding inside Dokan 5 React Vendor Dashboard
add_action('wp_head', function () {
    if (!is_user_logged_in()) return;
    ?>
    <style>
      #dokan-vendor-dashboard-root main,
      #dokan-vendor-dashboard-root form,
      #dokan-vendor-dashboard-root [class*="bg-white"] {
        color: #1e293b !important;
      }
      #dokan-vendor-dashboard-root main label,
      #dokan-vendor-dashboard-root main p,
      #dokan-vendor-dashboard-root main h1,
      #dokan-vendor-dashboard-root main h2,
      #dokan-vendor-dashboard-root main h3,
      #dokan-vendor-dashboard-root main h4,
      #dokan-vendor-dashboard-root form label,
      #dokan-vendor-dashboard-root form p,
      #dokan-vendor-dashboard-root form span:not([class*="bg-"]):not([class*="badge"]),
      .dokan-dashboard-wrap label {
        color: #1e293b !important;
      }
      #dokan-vendor-dashboard-root input,
      #dokan-vendor-dashboard-root textarea,
      #dokan-vendor-dashboard-root select {
        color: #0f172a !important;
      }
      #dokan-vendor-dashboard-root main,
      .dokan-dashboard-wrap .dokan-dashboard-content {
        padding: 20px 24px !important;
        box-sizing: border-box !important;
        max-width: 100% !important;
        overflow-x: hidden !important;
      }
    </style>
    <?php
});

add_action('wp_footer', function () {
    if (!is_user_logged_in()) return;
    ?>
    <script>
    (function () {
      const keepWords = ['title', 'price', 'sale price', 'cost', 'categories', 'category', 'description', 'ingredient', 'feature image', 'status', 'visibility'];

      function isSafeToHide(el) {
        if (!el || el.tagName === 'FORM' || el.tagName === 'MAIN' || el.tagName === 'BODY' || el.id === 'dokan-vendor-dashboard-root') return false;
        const txt = (el.innerText || '').toLowerCase();
        return !keepWords.some(function (k) { return txt.includes(k); });
      }

      function hideSingleFieldFrom(el) {
        if (!el) return;
        let box = el;
        for (let i = 0; i < 4; i++) {
          const p = box.parentElement;
          if (!p || !isSafeToHide(p)) break;
          if (p.querySelectorAll('input:not([type="checkbox"]), select, textarea').length > 1) break;
          box = p;
        }
        if (isSafeToHide(box)) box.style.display = 'none';
      }

      function cleanDokanFields() {
        const root = document.getElementById('dokan-vendor-dashboard-root') || document.querySelector('.dokan-dashboard-wrap');
        if (!root) return;

        // 1. Permalink slug input
        root.querySelectorAll('input[placeholder*="slug" i], input[name="post_name"]').forEach(hideSingleFieldFrom);

        // 2. SKU / GST inputs
        root.querySelectorAll('input[placeholder*="sku" i], input[name="_sku"], [name*="gst" i], [id*="gst" i]').forEach(hideSingleFieldFrom);

        // 3. Digital Product Options (Downloadable / Virtual checkboxes)
        root.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
          const lbl = cb.closest('label') || cb.parentElement;
          const txt = (lbl ? lbl.textContent : '').toLowerCase();
          if (txt.includes('downloadable') || txt.includes('virtual')) {
            hideSingleFieldFrom(cb);
          }
        });

        // 4. Tags / Brands placeholders & "Choose Variable..." helper text
        root.querySelectorAll('p, span, div').forEach(function (el) {
          if (el.children.length > 0) return;
          const t = (el.textContent || '').trim().toLowerCase();
          if (t === 'select product tags' || t === 'select product brands') {
            hideSingleFieldFrom(el);
          } else if (t.includes('choose variable if your product has multiple attributes')) {
            el.style.display = 'none';
          }
        });

        // 5. Hide Withdraw & Settings > Payment nav items if rendered by Dokan React router
        root.querySelectorAll('a[href*="/withdraw"], a[href*="/settings/payment"]').forEach(function (link) {
          const item = link.closest('li') || link;
          item.style.display = 'none';
        });
      }

      document.addEventListener('DOMContentLoaded', function () {
        cleanDokanFields();
        setTimeout(cleanDokanFields, 600);
        setTimeout(cleanDokanFields, 1500);
        document.addEventListener('click', function () {
          setTimeout(cleanDokanFields, 350);
        });
      });
    })();
    </script>
    <?php
});