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
            $is_spicy = get_post_meta($p->get_id(), '_orbitdine_spicy', true) === '1';
            $is_protein = get_post_meta($p->get_id(), '_orbitdine_protein', true) === '1';
            $tags = ['all'];
            if ($diet === 'veg') {
                $tags[] = 'veg';
            } else {
                $tags[] = 'non_veg';
            }
            if ($is_spicy) {
                $tags[] = 'spicy';
            }
            if ($is_protein) {
                $tags[] = 'protein';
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

    $preset_mode = $vendor_user_id ? get_user_meta($vendor_user_id, '_orbitdine_service_mode', true) : '';
    if (!$preset_mode && $active_vendor && !empty($active_vendor['service_mode'])) {
        $preset_mode = $active_vendor['service_mode'];
    }
    $preset_mode    = in_array($preset_mode, ['both', 'dine_in', 'pickup'], true) ? $preset_mode : 'both';
    $table_no       = isset($_GET['table']) ? sanitize_text_field($_GET['table']) : '';
    $effective_mode = ($table_no !== '' || $preset_mode === 'dine_in') ? 'dine_in' : 'pickup';

    wp_localize_script('orbitdine-app', 'OrbitDineData', [
        'restUrl'      => esc_url_raw(rest_url('dine/v1')),
        'siteUrl'      => esc_url_raw(home_url('/')),
        'currency'     => function_exists('get_woocommerce_currency_symbol') ? get_woocommerce_currency_symbol() : '₹',
        'products'     => $items,
        'activeVendor' => $active_vendor,
        'serviceMode'  => $effective_mode,
        'tableNo'      => $table_no,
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

    register_rest_route('dine/v1', '/vendor/analytics', [
        'methods'             => 'GET',
        'callback'            => 'orbitdine_vendor_analytics',
        'permission_callback' => 'orbitdine_vendor_can_manage_dishes',
    ]);

    register_rest_route('dine/v1', '/vendor/template', [
        'methods'             => ['GET', 'POST'],
        'callback'            => 'orbitdine_vendor_template_handler',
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
    update_post_meta($product_id, '_orbitdine_spicy', !empty($_POST['is_spicy']) ? '1' : '0');
    update_post_meta($product_id, '_orbitdine_protein', !empty($_POST['is_protein']) ? '1' : '0');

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

function orbitdine_get_customer_templates() {
    return [
        'cosmic' => [
            'key'     => 'cosmic',
            'name'    => 'Orbit Cosmic',
            'tagline' => 'Deep Space • Flame Orange & Teal',
            'bg'      => '#0b0d13',
            'accent'  => '#ff6b35',
            'accent2' => '#2ec4b6',
        ],
        'royal' => [
            'key'     => 'royal',
            'name'    => 'Royal Saffron',
            'tagline' => 'Fine Dining • Saffron Gold & Velvet',
            'bg'      => '#120b0e',
            'accent'  => '#f59e0b',
            'accent2' => '#fbbf24',
        ],
        'emerald' => [
            'key'     => 'emerald',
            'name'    => 'Botanical Garden',
            'tagline' => 'Organic Cafe • Emerald & Fresh Mint',
            'bg'      => '#081410',
            'accent'  => '#10b981',
            'accent2' => '#a3e635',
        ],
        'bistro' => [
            'key'     => 'bistro',
            'name'    => 'Midnight Bistro',
            'tagline' => 'Modern Lounge • Neon Magenta & Cyan',
            'bg'      => '#0a0b1a',
            'accent'  => '#ec4899',
            'accent2' => '#06b6d4',
        ],
    ];
}

function orbitdine_vendor_template_handler($request) {
    $user_id   = get_current_user_id();
    $user      = wp_get_current_user();
    $slug      = get_user_meta($user_id, '_orbitdine_vendor_slug', true) ?: sanitize_title($user->display_name);
    $templates = orbitdine_get_customer_templates();

    if ($request->get_method() === 'POST') {
        $params = $request->get_json_params();
        if (isset($params['service_mode'])) {
            $sm = sanitize_key($params['service_mode']);
            if (in_array($sm, ['both', 'dine_in', 'pickup'], true)) {
                update_user_meta($user_id, '_orbitdine_service_mode', $sm);
                $vendors = get_option('orbitdine_vendors', []);
                if (isset($vendors[$slug])) {
                    $vendors[$slug]['service_mode'] = $sm;
                    update_option('orbitdine_vendors', $vendors, false);
                }
            }
        }
        if (isset($params['template'])) {
            $tpl = sanitize_key($params['template']);
            if (!isset($templates[$tpl])) {
                return new WP_Error('invalid_template', 'Invalid template selected.', ['status' => 400]);
            }
            update_user_meta($user_id, '_orbitdine_theme_template', $tpl);
        }
        $current_tpl = get_user_meta($user_id, '_orbitdine_theme_template', true) ?: 'cosmic';
        $current_sm  = get_user_meta($user_id, '_orbitdine_service_mode', true) ?: 'both';
        return [
            'success'      => true,
            'template'     => $current_tpl,
            'service_mode' => $current_sm,
            'store_url'    => home_url('/?vendor=' . $slug),
            'templates'    => array_values($templates),
        ];
    }

    $current    = get_user_meta($user_id, '_orbitdine_theme_template', true) ?: 'cosmic';
    $current_sm = get_user_meta($user_id, '_orbitdine_service_mode', true) ?: 'both';
    if (!isset($templates[$current])) $current = 'cosmic';

    return [
        'success'      => true,
        'template'     => $current,
        'service_mode' => $current_sm,
        'store_url'    => home_url('/?vendor=' . $slug),
        'templates'    => array_values($templates),
    ];
}

function orbitdine_vendor_analytics() {
    $user_id  = get_current_user_id();
    $user     = wp_get_current_user();
    $slug     = get_user_meta($user_id, '_orbitdine_vendor_slug', true) ?: sanitize_title($user->display_name);
    $store_info = function_exists('dokan_get_store_info') ? dokan_get_store_info($user_id) : [];
    $store_name = !empty($store_info['store_name']) ? $store_info['store_name'] : ($user->display_name ?: 'My Kitchen');

    $currency = function_exists('get_woocommerce_currency_symbol') ? get_woocommerce_currency_symbol() : '₹';

    $products = class_exists('WooCommerce')
        ? wc_get_products(['author' => $user_id, 'limit' => 100, 'status' => 'publish'])
        : [];
    $vendor_product_ids = [];
    $product_lookup = [];
    foreach ($products as $p) {
        $pid = $p->get_id();
        $vendor_product_ids[$pid] = true;
        $product_lookup[$pid] = [
            'id'    => $pid,
            'name'  => $p->get_name(),
            'price' => (float) $p->get_price(),
            'image' => wp_get_attachment_image_url($p->get_image_id(), 'thumbnail')
                ?: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80',
        ];
    }

    // Prepare 7-day buckets
    $days = [];
    for ($i = 6; $i >= 0; $i--) {
        $ts  = strtotime("-{$i} days", current_time('timestamp'));
        $key = date('Y-m-d', $ts);
        $days[$key] = [
            'date'    => $key,
            'label'   => date('D', $ts),
            'revenue' => 0.0,
            'profit'  => 0.0,
            'orders'  => 0,
        ];
    }

    $total_revenue = 0.0;
    $total_orders  = 0;
    $active_orders = 0;
    $dish_sales    = [];
    $recent_orders = [];

    if (class_exists('WooCommerce')) {
        $orders = wc_get_orders([
            'limit'   => 120,
            'orderby' => 'date',
            'order'   => 'DESC',
            'status'  => ['completed', 'processing', 'on-hold', 'pending'],
        ]);

        foreach ($orders as $order) {
            $order_vendor_total = 0.0;
            $has_vendor_item    = false;

            foreach ($order->get_items() as $item) {
                $pid = (int) $item->get_product_id();
                $is_mine = isset($vendor_product_ids[$pid]) || ((int) get_post_field('post_author', $pid) === $user_id);
                if (!$is_mine) continue;

                $has_vendor_item = true;
                $qty  = max(1, (int) $item->get_quantity());
                $line = (float) $item->get_total();
                $order_vendor_total += $line;

                if (!isset($dish_sales[$pid])) {
                    $info = $product_lookup[$pid] ?? [
                        'id'    => $pid,
                        'name'  => $item->get_name(),
                        'price' => $qty > 0 ? round($line / $qty, 2) : 0,
                        'image' => 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80',
                    ];
                    $dish_sales[$pid] = [
                        'id'      => $pid,
                        'name'    => $info['name'],
                        'image'   => $info['image'],
                        'price'   => $info['price'],
                        'qty'     => 0,
                        'revenue' => 0.0,
                    ];
                }
                $dish_sales[$pid]['qty']     += $qty;
                $dish_sales[$pid]['revenue'] += $line;
            }

            if (!$has_vendor_item) continue;

            $total_orders++;
            $total_revenue += $order_vendor_total;
            $status = $order->get_status();
            if (in_array($status, ['processing', 'pending', 'on-hold'], true)) {
                $active_orders++;
            }

            $created = $order->get_date_created();
            $day_key = $created ? $created->date('Y-m-d') : '';
            if ($day_key && isset($days[$day_key])) {
                $days[$day_key]['revenue'] += $order_vendor_total;
                $days[$day_key]['profit']  += round($order_vendor_total * 0.68, 2);
                $days[$day_key]['orders']  += 1;
            }

            if (count($recent_orders) < 5) {
                $recent_orders[] = [
                    'id'       => $order->get_id(),
                    'number'   => $order->get_order_number(),
                    'customer' => $order->get_billing_first_name() ?: 'Guest',
                    'mode'     => $order->get_meta('_service_mode') ?: 'pickup',
                    'table'    => $order->get_meta('_table_number') ?: '',
                    'status'   => $status,
                    'total'    => round($order_vendor_total, 2),
                    'time'     => $created ? $created->date('d M, h:i A') : '',
                ];
            }
        }
    }

    usort($dish_sales, function ($a, $b) {
        if ($b['qty'] === $a['qty']) {
            return $b['revenue'] <=> $a['revenue'];
        }
        return $b['qty'] <=> $a['qty'];
    });
    $top_dishes = array_slice(array_values($dish_sales), 0, 5);

    // Fallback: if no orders yet, show top published dishes with 0 sales so card isn't empty
    if (empty($top_dishes) && !empty($product_lookup)) {
        foreach (array_slice(array_values($product_lookup), 0, 4) as $p) {
            $top_dishes[] = [
                'id'      => $p['id'],
                'name'    => $p['name'],
                'image'   => $p['image'],
                'price'   => $p['price'],
                'qty'     => 0,
                'revenue' => 0.0,
            ];
        }
    }

    $est_profit = round($total_revenue * 0.68, 2);

    $banner_id  = !empty($store_info['banner']) ? (int) $store_info['banner'] : 0;
    $banner_url = $banner_id ? (wp_get_attachment_image_url($banner_id, 'large') ?: '') : '';
    $logo_id    = !empty($store_info['gravatar']) ? (int) $store_info['gravatar'] : 0;
    $logo_url   = $logo_id ? (wp_get_attachment_image_url($logo_id, 'thumbnail') ?: '') : '';

    return [
        'store_name' => $store_name,
        'banner_url' => $banner_url,
        'logo_url'   => $logo_url,
        'currency'   => $currency,
        'urls'       => [
            'store'    => home_url('/?vendor=' . $slug),
            'add_dish' => function_exists('dokan_get_navigation_url') ? dokan_get_navigation_url('menu-dishes') : home_url('/dashboard/menu-dishes/'),
            'orders'   => function_exists('dokan_get_navigation_url') ? dokan_get_navigation_url('orders') : home_url('/dashboard/orders/'),
            'qr'       => function_exists('dokan_get_navigation_url') ? dokan_get_navigation_url('table-qr') : home_url('/dashboard/table-qr/'),
        ],
        'stats' => [
            'total_revenue' => round($total_revenue, 2),
            'est_profit'    => $est_profit,
            'total_orders'  => $total_orders,
            'active_orders' => $active_orders,
            'total_dishes'  => count($products),
        ],
        'chart_7d'      => array_values($days),
        'top_dishes'    => $top_dishes,
        'recent_orders' => $recent_orders,
    ];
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

    // Running table bill: if ordering from a table with a phone number, append to open unpaid order until completed/cleared
    if (($mode === 'dine_in' || $table !== '') && $phone !== '') {
        $open_orders = wc_get_orders([
            'billing_phone' => $phone,
            'status'        => ['pending', 'processing', 'on-hold'],
            'limit'         => 10,
            'orderby'       => 'date',
            'order'         => 'DESC',
        ]);
        foreach ($open_orders as $existing_order) {
            $ex_mode  = $existing_order->get_meta('_service_mode');
            $ex_table = (string) $existing_order->get_meta('_table_number');
            if ($ex_mode === 'dine_in' && ($table === '' || $ex_table === '' || $ex_table === $table)) {
                foreach ($items as $item) {
                    $product = wc_get_product(intval($item['id']));
                    if ($product) {
                        $item_id = $existing_order->add_product($product, max(1, intval($item['qty'] ?? 1)));
                        if (!empty($item['removed'])) {
                            wc_add_order_item_meta(
                                $item_id,
                                'Removed Ingredients',
                                implode(', ', array_map('sanitize_text_field', $item['removed']))
                            );
                        }
                    }
                }
                if ($name && $name !== 'Guest') {
                    $existing_order->set_billing_first_name($name);
                }
                $existing_order->calculate_totals();
                $existing_order->add_order_note('Additional items added to table bill by ' . $name . ' (' . $phone . ')');
                $existing_order->save();

                $ex_token = $existing_order->get_meta('_tracking_token') ?: $token;
                if (!$existing_order->get_meta('_tracking_token')) {
                    $existing_order->update_meta_data('_tracking_token', $ex_token);
                    $existing_order->save();
                }

                return [
                    'token'        => $ex_token,
                    'order_number' => $existing_order->get_order_number(),
                    'track_url'    => home_url('/?track=' . $ex_token),
                    'appended'     => true,
                    'total'        => (float) $existing_order->get_total(),
                ];
            }
        }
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
        'appended'     => false,
        'total'        => (float) $order->get_total(),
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
                'total'        => (float) $order->get_total(),
                'currency'     => function_exists('get_woocommerce_currency_symbol') ? get_woocommerce_currency_symbol() : '₹',
                'item_count'   => (int) $order->get_item_count(),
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

function orbitdine_is_admin_endpoint_request() {
    if (function_exists('wp_doing_ajax') && wp_doing_ajax()) return true;
    if (defined('DOING_AJAX') && DOING_AJAX) return true;
    if (function_exists('wp_doing_cron') && wp_doing_cron()) return true;
    if (defined('REST_REQUEST') && REST_REQUEST) return true;

    global $pagenow;
    $allowed_pages = ['admin-ajax.php', 'admin-post.php', 'async-upload.php', 'media-upload.php'];
    if (isset($pagenow) && in_array($pagenow, $allowed_pages, true)) return true;

    $script = $_SERVER['SCRIPT_NAME'] ?? '';
    foreach ($allowed_pages as $p) {
        if ($script !== '' && substr($script, -strlen($p)) === $p) return true;
    }
    return false;
}

// Ensure sellers can upload files to Media Library (store banner, logo, dish images)
add_action('init', function () {
    $role = get_role('seller');
    if ($role && !$role->has_cap('upload_files')) {
        $role->add_cap('upload_files');
    }
}, 20);

// Let WooCommerce/Dokan block wp-admin for sellers cleanly, while allowing AJAX/media uploads
add_filter('woocommerce_prevent_admin_access', function ($prevent_access) {
    if (orbitdine_is_admin_endpoint_request()) {
        return false;
    }
    $user = wp_get_current_user();
    if ($user && in_array('seller', (array) $user->roles, true) && !current_user_can('manage_options')) {
        return true;
    }
    return $prevent_access;
}, 20);

// 2. If a vendor manually visits /wp-admin/, bounce them back to /dashboard/ safely
add_action('admin_init', function () {
    if (!is_admin()) return;
    if (orbitdine_is_admin_endpoint_request()) return;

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

    $user_id   = get_current_user_id();
    $dish_page = max(1, intval($_GET['dish_page'] ?? 1));
    $per_page  = 25;
    $cats      = taxonomy_exists('product_cat')
        ? get_terms(['taxonomy' => 'product_cat', 'hide_empty' => false])
        : [];

    $dishes      = [];
    $total_dishes = 0;
    $total_pages  = 1;
    if (class_exists('WooCommerce')) {
        $results = wc_get_products([
            'author'   => $user_id,
            'limit'    => $per_page,
            'page'     => $dish_page,
            'paginate' => true,
            'status'   => ['publish', 'draft', 'pending'],
        ]);
        $dishes       = $results->products ?? [];
        $total_dishes = (int) ($results->total ?? count($dishes));
        $total_pages  = max(1, (int) ($results->max_num_pages ?? 1));
    }

    if (function_exists('dokan_get_template_part')) {
        do_action('dokan_dashboard_wrap_start');
        echo '<div class="dokan-dashboard-wrap">';
        dokan_get_template_part('global/dashboard-nav', '', ['active_menu' => 'menu-dishes']);
        echo '<div class="dokan-dashboard-content">';
    }
    ?>
    <style>
      .od-dish-wrap { padding: 20px; color: #1e293b; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
      .od-dish-card {
        background: linear-gradient(180deg, #ffffff 0%, #fffaf5 100%);
        border: 1px solid rgba(255, 107, 53, 0.25); border-top: 4px solid #ff6b35;
        border-radius: 16px; padding: 22px; margin-bottom: 22px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
      }
      .od-dish-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
      .od-dish-lbl { display: block; font-size: 12px; font-weight: 700; color: #334155 !important; margin-bottom: 6px; text-transform: uppercase; }
      .od-dish-inp { width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; color: #0f172a !important; background: #fff; }
      .od-dish-inp:focus { outline: none; border-color: #ff6b35; box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.14); }
      .od-dish-btn {
        background: linear-gradient(135deg, #ff6b35, #ff9f1c); color: #fff !important;
        border: none; padding: 11px 22px; border-radius: 999px; font-weight: 700; cursor: pointer;
        box-shadow: 0 6px 18px rgba(255, 107, 53, 0.32); transition: transform 0.2s, box-shadow 0.2s;
      }
      .od-dish-btn:hover { transform: translateY(-1px); box-shadow: 0 10px 24px rgba(255, 107, 53, 0.42); }
      .od-dish-btn:disabled { opacity: 0.6; cursor: not-allowed; }
      .od-dish-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
      .od-dish-item {
        background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden;
        display: flex; flex-direction: column; transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
      }
      .od-dish-item:hover { transform: translateY(-3px); border-color: #ff9f1c; box-shadow: 0 12px 26px rgba(0, 0, 0, 0.22); }
      .od-dish-item img { width: 100%; height: 150px; object-fit: cover; background: #f1f5f9; }
      .od-dish-item-body { padding: 14px; flex: 1; display: flex; flex-direction: column; gap: 6px; }
      .od-chip-box {
        display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
        width: 100%; min-height: 44px; padding: 7px 10px;
        border: 1px solid #cbd5e1; border-radius: 8px; background: #fff; cursor: text;
      }
      .od-chip-box:focus-within { border-color: #ff6b35; box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.14); }
      .od-chip {
        display: inline-flex; align-items: center; gap: 6px;
        background: #fff7ed; color: #9a3412 !important; border: 1px solid #fdba74;
        border-radius: 999px; padding: 4px 10px; font-size: 13px; font-weight: 600;
      }
      .od-chip-x {
        background: none; border: none; color: #ea580c !important; cursor: pointer;
        font-size: 15px; line-height: 1; padding: 0 2px; font-weight: 800;
      }
      .od-chip-x:hover { color: #dc2626 !important; }
      .od-chip-input {
        flex: 1; min-width: 170px; border: none !important; outline: none !important;
        font-size: 14px; color: #0f172a !important; background: transparent !important; padding: 3px 2px;
      }
      .od-preset-wrap { margin-top: 10px; }
      .od-preset-lbl { font-size: 11px; font-weight: 700; color: #64748b !important; text-transform: uppercase; margin-bottom: 6px; display: block; }
      .od-preset-list { display: flex; flex-wrap: wrap; gap: 6px; }
      .od-preset-pill {
        display: inline-flex; align-items: center; gap: 5px;
        background: #f8fafc; color: #1e293b !important; border: 1px solid #cbd5e1;
        border-radius: 999px; padding: 4px 10px; font-size: 12px; font-weight: 600;
        cursor: pointer; transition: 0.15s;
      }
      .od-preset-pill:hover { border-color: #2ec4b6; background: #f0fdfa; }
      .od-preset-pill.selected { background: linear-gradient(135deg, #ff6b35, #ff9f1c); color: #fff !important; border-color: #ff6b35; }
      .od-pager {
        display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
        gap: 12px; margin-top: 20px; padding: 14px 18px;
        background: #141722; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 14px; color: #cbd5e1;
      }
      .od-pager-links { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
      .od-page-btn {
        padding: 6px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 700;
        text-decoration: none; background: #1d2130; color: #f8fafc !important;
        border: 1px solid rgba(255, 255, 255, 0.1); transition: 0.2s;
      }
      .od-page-btn:hover { border-color: #2ec4b6; color: #2ec4b6 !important; }
      .od-page-btn.active {
        background: linear-gradient(135deg, #ff6b35, #ff9f1c); color: #fff !important;
        border-color: transparent; box-shadow: 0 4px 12px rgba(255, 107, 53, 0.35);
      }
    </style>

    <div class="od-dish-wrap od-custom-tab-wrap">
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
            <label class="od-dish-lbl" for="odIngChipInput">Main Ingredients (type &amp; press Enter, Tab, or Comma)</label>
            <input type="hidden" id="odDishIng" name="ingredients" value="">
            <div class="od-chip-box" id="odIngChipBox">
              <input class="od-chip-input" id="odIngChipInput" type="text" placeholder="Type ingredient & press Enter / Tab / Comma...">
            </div>
            <div class="od-preset-wrap">
              <span class="od-preset-lbl">Quick-Pick Indian Ingredients:</span>
              <div class="od-preset-list" id="odIngPresets"></div>
            </div>
          </div>

          <div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
            <span class="od-dish-lbl" style="margin:0;">Dish Highlights:</span>
            <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;font-size:13px;font-weight:600;color:#1e293b;">
              <input type="checkbox" id="odDishSpicy" name="is_spicy" value="1" style="accent-color:#ff6b35;"> 🌶️ Spicy
            </label>
            <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;font-size:13px;font-weight:600;color:#1e293b;">
              <input type="checkbox" id="odDishProtein" name="is_protein" value="1" style="accent-color:#2ec4b6;"> 💪 High Protein
            </label>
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

      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin:0 0 14px;">
        <h3 style="margin:0;color:#f8fafc;">Your Menu Dishes (<?php echo $total_dishes; ?>)</h3>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <input id="odDishSearch" type="search" placeholder="Search dishes..." style="padding:7px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.16);background:#141722;color:#f8fafc;font-size:13px;min-width:190px;outline:none;">
          <button type="button" class="od-preset-pill selected od-dish-filter-btn" data-diet="all">All</button>
          <button type="button" class="od-preset-pill od-dish-filter-btn" data-diet="veg">🟢 Veg</button>
          <button type="button" class="od-preset-pill od-dish-filter-btn" data-diet="non_veg">🔴 Non-Veg</button>
        </div>
      </div>
      <div class="od-dish-list">
        <?php foreach ($dishes as $d):
          $d_id    = $d->get_id();
          $d_img   = wp_get_attachment_image_url($d->get_image_id(), 'medium') ?: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80';
          $d_ing   = function_exists('get_field') ? get_field('main_ingredients', $d_id) : get_post_meta($d_id, 'main_ingredients', true);
          $d_cats  = $d->get_category_ids();
          $d_cat   = !empty($d_cats) ? $d_cats[0] : 0;
          $d_diet  = get_post_meta($d_id, '_orbitdine_diet', true) ?: 'veg';
          $d_spicy = get_post_meta($d_id, '_orbitdine_spicy', true) === '1' ? '1' : '0';
          $d_prot  = get_post_meta($d_id, '_orbitdine_protein', true) === '1' ? '1' : '0';
          $d_reg   = $d->get_regular_price() ?: $d->get_price();
          $d_sale  = $d->get_sale_price();
        ?>
          <div class="od-dish-item" data-name="<?php echo esc_attr(strtolower($d->get_name())); ?>" data-diet="<?php echo esc_attr($d_diet); ?>">
            <img src="<?php echo esc_url($d_img); ?>" alt="<?php echo esc_attr($d->get_name()); ?>">
            <div class="od-dish-item-body">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <strong style="font-size:15px;color:#0f172a;"><?php echo esc_html($d->get_name()); ?></strong>
                <span style="font-size:11px;font-weight:700;padding:2px 7px;border-radius:999px;background:<?php echo $d_diet === 'veg' ? '#dcfce7;color:#15803d' : '#fee2e2;color:#b91c1c'; ?>;">
                  <?php echo $d_diet === 'veg' ? 'VEG' : 'NON-VEG'; ?>
                </span>
              </div>
              <?php if ($d_spicy === '1' || $d_prot === '1'): ?>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <?php if ($d_spicy === '1'): ?><span style="font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;background:#fff7ed;color:#c2410c;">🌶️ Spicy</span><?php endif; ?>
                  <?php if ($d_prot === '1'): ?><span style="font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;background:#f0fdfa;color:#0f766e;">💪 High Protein</span><?php endif; ?>
                </div>
              <?php endif; ?>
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
                  data-spicy="<?php echo esc_attr($d_spicy); ?>"
                  data-protein="<?php echo esc_attr($d_prot); ?>"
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

      <?php if ($total_dishes > 0):
        $start_idx = (($dish_page - 1) * $per_page) + 1;
        $end_idx   = min($total_dishes, $dish_page * $per_page);
        $base_page_url = function_exists('dokan_get_navigation_url') ? dokan_get_navigation_url('menu-dishes') : home_url('/dashboard/menu-dishes/');
      ?>
        <div class="od-pager">
          <span style="font-size:12.5px;">Showing <?php echo $start_idx; ?>–<?php echo $end_idx; ?> of <?php echo $total_dishes; ?> dishes • 25 per page</span>
          <?php if ($total_pages > 1): ?>
            <div class="od-pager-links">
              <?php if ($dish_page > 1): ?>
                <a class="od-page-btn" href="<?php echo esc_url(add_query_arg('dish_page', $dish_page - 1, $base_page_url)); ?>">← Prev</a>
              <?php endif; ?>
              <?php for ($p = 1; $p <= $total_pages; $p++): ?>
                <a class="od-page-btn <?php echo $p === $dish_page ? 'active' : ''; ?>" href="<?php echo esc_url(add_query_arg('dish_page', $p, $base_page_url)); ?>"><?php echo $p; ?></a>
              <?php endfor; ?>
              <?php if ($dish_page < $total_pages): ?>
                <a class="od-page-btn" href="<?php echo esc_url(add_query_arg('dish_page', $dish_page + 1, $base_page_url)); ?>">Next →</a>
              <?php endif; ?>
            </div>
          <?php endif; ?>
        </div>
      <?php endif; ?>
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
      const ingHidden = document.getElementById('odDishIng');
      const ingBox = document.getElementById('odIngChipBox');
      const ingInput = document.getElementById('odIngChipInput');
      const ingPresetsEl = document.getElementById('odIngPresets');

      const indianPresets = [
        { name: 'Paneer', icon: '🧀' },
        { name: 'Chicken', icon: '🍗' },
        { name: 'Mutton', icon: '🍖' },
        { name: 'Garlic', icon: '🧄' },
        { name: 'Ginger', icon: '🫚' },
        { name: 'Onion', icon: '🧅' },
        { name: 'Tomato', icon: '🍅' },
        { name: 'Red Chili', icon: '🌶️' },
        { name: 'Green Chili', icon: '🌶️' },
        { name: 'Capsicum', icon: '🫑' },
        { name: 'Coriander', icon: '🌿' },
        { name: 'Mint', icon: '🌱' },
        { name: 'Curry Leaves', icon: '🍃' },
        { name: 'Butter', icon: '🧈' },
        { name: 'Ghee', icon: '🫙' },
        { name: 'Cream', icon: '🥛' },
        { name: 'Curd', icon: '🥣' },
        { name: 'Coconut', icon: '🥥' },
        { name: 'Potato', icon: '🥔' },
        { name: 'Green Peas', icon: '🫛' },
        { name: 'Cashew', icon: '🌰' },
        { name: 'Garam Masala', icon: '✨' },
        { name: 'Lemon', icon: '🍋' },
        { name: 'Egg', icon: '🥚' },
        { name: 'Basmati Rice', icon: '🍚' },
        { name: 'Cheese', icon: '🧀' },
        { name: 'Mushroom', icon: '🍄' },
        { name: 'Prawns', icon: '🍤' },
        { name: 'Fish', icon: '🐟' },
        { name: 'Salt', icon: '🧂' }
      ];

      function getIngIcon(name) {
        const t = (name || '').toLowerCase();
        for (let i = 0; i < indianPresets.length; i++) {
          if (t.includes(indianPresets[i].name.toLowerCase())) return indianPresets[i].icon;
        }
        if (t.includes('chili') || t.includes('chilli') || t.includes('peri') || t.includes('pepper')) return '🌶️';
        if (t.includes('masala') || t.includes('spice') || t.includes('cumin') || t.includes('turmeric')) return '✨';
        if (t.includes('oil') || t.includes('sauce')) return '🫙';
        if (t.includes('herb') || t.includes('spinach') || t.includes('palak') || t.includes('methi')) return '🌿';
        if (t.includes('yogurt') || t.includes('dahi') || t.includes('milk')) return '🥛';
        if (t.includes('rice') || t.includes('biryani')) return '🍚';
        if (t.includes('corn')) return '🌽';
        if (t.includes('honey')) return '🍯';
        return '🥘';
      }

      let ingChips = [];

      function renderIngChips() {
        ingBox.querySelectorAll('.od-chip').forEach(function (c) { c.remove(); });
        ingChips.forEach(function (name, idx) {
          const chip = document.createElement('span');
          chip.className = 'od-chip';
          chip.innerHTML = '<span>' + getIngIcon(name) + '</span><span></span><button type="button" class="od-chip-x" aria-label="Remove">×</button>';
          chip.querySelectorAll('span')[1].textContent = name;
          chip.querySelector('.od-chip-x').addEventListener('click', function (e) {
            e.stopPropagation();
            ingChips.splice(idx, 1);
            renderIngChips();
          });
          ingBox.insertBefore(chip, ingInput);
        });
        ingHidden.value = ingChips.join(', ');
        renderIngPresets();
      }

      function renderIngPresets() {
        const lowerSet = new Set(ingChips.map(function (c) { return c.toLowerCase(); }));
        ingPresetsEl.innerHTML = '';
        indianPresets.forEach(function (p) {
          const pill = document.createElement('button');
          pill.type = 'button';
          const isSel = lowerSet.has(p.name.toLowerCase());
          pill.className = 'od-preset-pill' + (isSel ? ' selected' : '');
          pill.textContent = p.icon + ' ' + p.name;
          pill.addEventListener('click', function () {
            const idx = ingChips.findIndex(function (c) { return c.toLowerCase() === p.name.toLowerCase(); });
            if (idx >= 0) {
              ingChips.splice(idx, 1);
            } else {
              ingChips.push(p.name);
            }
            renderIngChips();
          });
          ingPresetsEl.appendChild(pill);
        });
      }

      function addChipsFromText(raw) {
        if (!raw) return;
        raw.split(',').forEach(function (part) {
          const clean = part.trim();
          if (!clean) return;
          const exists = ingChips.some(function (c) { return c.toLowerCase() === clean.toLowerCase(); });
          if (!exists) ingChips.push(clean);
        });
        renderIngChips();
      }

      function setChipsFromString(str) {
        ingChips = [];
        addChipsFromText(str || '');
      }

      ingBox.addEventListener('click', function () { ingInput.focus(); });

      ingInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ',' || (e.key === 'Tab' && ingInput.value.trim() !== '')) {
          e.preventDefault();
          addChipsFromText(ingInput.value);
          ingInput.value = '';
        } else if (e.key === 'Backspace' && ingInput.value === '' && ingChips.length > 0) {
          ingChips.pop();
          renderIngChips();
        }
      });

      ingInput.addEventListener('input', function () {
        if (ingInput.value.includes(',')) {
          addChipsFromText(ingInput.value);
          ingInput.value = '';
        }
      });

      renderIngChips();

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
        if (ingInput.value.trim() !== '') {
          addChipsFromText(ingInput.value);
          ingInput.value = '';
        }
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
          document.getElementById('odDishSpicy').checked = editBtn.dataset.spicy === '1';
          document.getElementById('odDishProtein').checked = editBtn.dataset.protein === '1';
          document.getElementById('odDishDesc').value = editBtn.dataset.desc;
          setChipsFromString(editBtn.dataset.ing || '');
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
        setChipsFromString('');
        document.getElementById('odDishSpicy').checked = false;
        document.getElementById('odDishProtein').checked = false;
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
      const dishSearch = document.getElementById('odDishSearch');
      let activeDishDiet = 'all';
      function filterDishCards() {
        const q = (dishSearch ? dishSearch.value : '').trim().toLowerCase();
        document.querySelectorAll('.od-dish-item').forEach(function (card) {
          const nameOk = !q || (card.dataset.name || '').includes(q);
          const dietOk = activeDishDiet === 'all' || card.dataset.diet === activeDishDiet;
          card.style.display = (nameOk && dietOk) ? 'flex' : 'none';
        });
      }
      if (dishSearch) dishSearch.addEventListener('input', filterDishCards);
      document.querySelectorAll('.od-dish-filter-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          document.querySelectorAll('.od-dish-filter-btn').forEach(function (x) { x.classList.remove('selected'); });
          b.classList.add('selected');
          activeDishDiet = b.dataset.diet;
          filterDishCards();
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

    echo '<style>@media print { aside, header, nav, .od-no-print { display: none !important; } body { background: #fff !important; } .od-qr-wrap { position: static !important; border: none !important; background: #fff !important; color: #000 !important; } .od-qr-wrap * { color: #000 !important; } }</style>';
    echo '<div class="od-qr-wrap od-custom-tab-wrap" style="padding:24px;background:#0f121b;border:1px solid rgba(255,159,28,0.22);border-radius:22px;color:#f8fafc;">';
    echo '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px;">';
    echo '<h2 style="margin:0;color:#f8fafc;">Your Table Links &amp; QR Codes</h2>';
    echo '<button type="button" class="od-no-print" onclick="window.print()" style="background:linear-gradient(135deg,#ff6b35,#ff9f1c);color:#fff;border:none;padding:9px 18px;border-radius:999px;font-weight:700;cursor:pointer;">🖨️ Print All Table QRs</button>';
    echo '</div>';
    echo '<p class="od-no-print" style="color:#94a3b8;margin-bottom:10px;">Print any QR code below and place it on the matching table. Customers scanning it will automatically tag their table number.</p>';
    echo '<p style="margin-bottom:16px;"><strong>Main Menu / Counter Link:</strong> <a target="_blank" style="color:#2ec4b6;" href="' . esc_url($base_url) . '">' . esc_html($base_url) . '</a></p>';
    echo '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:16px;">';

    for ($i = 1; $i <= $tables; $i++) {
        $url = $base_url . '&table=' . $i;
        $qr  = 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=' . urlencode($url);
        echo '<div style="background:#161a28;border:1px solid rgba(255,255,255,0.1);border-radius:14px;padding:14px;text-align:center;">';
        echo '<strong style="color:#ff9f1c;">Table #' . $i . '</strong><br>';
        echo '<img src="' . esc_url($qr) . '" alt="Table ' . $i . ' QR" style="margin:10px auto;width:140px;height:140px;border-radius:8px;background:#fff;padding:6px;"><br>';
        echo '<a target="_blank" href="' . esc_url($url) . '" style="font-size:12px;color:#2ec4b6;font-weight:700;text-decoration:none;">Open Table Link ↗</a>';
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

// Default Dokan Orders listing to 25 per page
add_filter('dokan_orders_per_page', function () {
    return 25;
}, 99);

add_filter('dokan_get_seller_orders_args', function ($args) {
    $args['limit'] = 25;
    return $args;
}, 99);

// Default Dokan Products listing to 25 per page
add_filter('dokan_product_listing_post_per_page', function () {
    return 25;
}, 99);

add_filter('dokan_product_listing_query', function ($args) {
    $args['posts_per_page'] = 25;
    return $args;
}, 99);

// 6. OrbitDine Vendor Dashboard styling + Chef Command Center UI
add_action('wp_head', function () {
    if (!is_user_logged_in()) return;
    ?>
    <style>
      #dokan-vendor-dashboard-root main,
      .dokan-dashboard-wrap .dokan-dashboard-content {
        border-top: 4px solid #ff6b35 !important;
      }
      #dokan-vendor-dashboard-root main thead th,
      .dokan-dashboard-content table thead th {
        background: #fff7ed !important;
        color: #9a3412 !important;
      }
      .dokan-btn-theme,
      a.dokan-btn-theme,
      button.dokan-btn-theme {
        background: linear-gradient(135deg, #ff6b35, #ff9f1c) !important;
        border-color: #ff6b35 !important;
        color: #fff !important;
      }
      #dokan-vendor-dashboard-root aside a[aria-current="page"],
      #dokan-vendor-dashboard-root aside [class*="bg-purple"],
      #dokan-vendor-dashboard-root aside [class*="bg-indigo"],
      #dokan-vendor-dashboard-root aside .active {
        background: linear-gradient(135deg, #ff6b35, #ff9f1c) !important;
        color: #ffffff !important;
      }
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
      .dokan-dashboard-wrap .dokan-dashboard-content {
        padding: 20px 24px !important;
        box-sizing: border-box !important;
        max-width: 100% !important;
        overflow-x: hidden !important;
      }
      .media-modal, .media-modal * {
        color: #1e293b;
      }
      body.od-is-overview #dokan-vendor-dashboard-root main,
      body.od-is-overview .dokan-dashboard-wrap .dokan-dashboard-content,
      body.od-is-custom-tab .dokan-dashboard-wrap {
        display: none !important;
      }
      #odVendorCommandCenter.od-cc-floating,
      .od-custom-tab-wrap.od-cc-floating {
        position: absolute;
        z-index: 15;
        margin-bottom: 40px;
        transition: left 0.2s ease;
      }
      .od-cc-banner {
        position: relative;
        border-radius: 16px;
        padding: 22px 20px;
        margin-bottom: 20px;
        background-size: cover;
        background-position: center;
        border: 1px solid rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      .od-cc-logo {
        width: 52px; height: 52px; border-radius: 14px; object-fit: cover;
        border: 2px solid rgba(255, 159, 28, 0.7); flex-shrink: 0;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);
      }

      /* Sleek OrbitDine Sidebar & Dashboard Surface */
      .dokan-dashboard-wrap {
        background: transparent !important;
        gap: 20px;
      }
      .dokan-dashboard-wrap .dokan-dash-sidebar {
        background: #141722 !important;
        border: 1px solid rgba(255, 255, 255, 0.08) !important;
        border-radius: 18px !important;
        overflow: hidden !important;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4) !important;
      }
      .dokan-dashboard-wrap .dokan-dash-sidebar ul.dokan-dashboard-menu li a {
        color: #cbd5e1 !important;
        transition: background 0.2s, color 0.2s, padding-left 0.2s !important;
      }
      .dokan-dashboard-wrap .dokan-dash-sidebar ul.dokan-dashboard-menu li.active a,
      .dokan-dashboard-wrap .dokan-dash-sidebar ul.dokan-dashboard-menu li a:hover {
        background: linear-gradient(90deg, rgba(255, 107, 53, 0.22), rgba(46, 196, 182, 0.08)) !important;
        color: #fff !important;
        border-left: 3px solid #ff6b35 !important;
      }

      /* ---- OrbitDine Chef Command Center (#odVendorCommandCenter) ---- */
      #odVendorCommandCenter,
      #odVendorCommandCenter * {
        box-sizing: border-box;
      }
      #odVendorCommandCenter {
        background: radial-gradient(circle at 10% 0%, rgba(255, 107, 53, 0.16), transparent 45%),
                    radial-gradient(circle at 95% 15%, rgba(46, 196, 182, 0.14), transparent 45%),
                    #0f121b;
        border: 1px solid rgba(255, 159, 28, 0.25);
        border-radius: 22px;
        padding: 24px;
        margin-bottom: 24px;
        color: #f8fafc !important;
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.48);
        animation: odDashFade 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      #odVendorCommandCenter h1,
      #odVendorCommandCenter h2,
      #odVendorCommandCenter h3,
      #odVendorCommandCenter h4,
      #odVendorCommandCenter p,
      #odVendorCommandCenter span,
      #odVendorCommandCenter div {
        color: inherit !important;
      }
      @keyframes odDashFade {
        from { opacity: 0; transform: translateY(14px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      .od-cc-head {
        display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
        gap: 14px; margin-bottom: 22px;
      }
      .od-cc-title-wrap { display: flex; flex-direction: column; gap: 4px; }
      .od-cc-live-pill {
        display: inline-flex; align-items: center; gap: 8px; width: fit-content;
        background: rgba(46, 196, 182, 0.14); border: 1px solid rgba(46, 196, 182, 0.38);
        color: #2ec4b6 !important; padding: 4px 12px; border-radius: 999px;
        font-size: 11px; font-weight: 800; letter-spacing: 0.5px; text-transform: uppercase;
      }
      .od-cc-dot {
        width: 8px; height: 8px; border-radius: 50%; background: #2ec4b6;
        box-shadow: 0 0 0 0 rgba(46, 196, 182, 0.7);
        animation: odPulseDot 1.8s infinite;
      }
      @keyframes odPulseDot {
        0%   { box-shadow: 0 0 0 0 rgba(46, 196, 182, 0.7); }
        70%  { box-shadow: 0 0 0 8px rgba(46, 196, 182, 0); }
        100% { box-shadow: 0 0 0 0 rgba(46, 196, 182, 0); }
      }
      .od-cc-actions { display: flex; flex-wrap: wrap; gap: 8px; }
      .od-cc-btn {
        background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(255, 255, 255, 0.14);
        color: #f8fafc !important; padding: 8px 14px; border-radius: 999px;
        font-size: 12.5px; font-weight: 700; text-decoration: none;
        transition: transform 0.2s, border-color 0.2s, background 0.2s;
      }
      .od-cc-btn:hover { transform: translateY(-2px); border-color: #2ec4b6; background: rgba(46, 196, 182, 0.12); }
      .od-cc-btn-hot {
        background: linear-gradient(135deg, #ff6b35, #ff9f1c); border: none;
        box-shadow: 0 6px 20px rgba(255, 107, 53, 0.35);
      }

      /* KPI Grid */
      .od-cc-kpis {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
        gap: 14px; margin-bottom: 20px;
      }
      .od-cc-kpi {
        background: #161a28; border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 16px; padding: 16px; position: relative; overflow: hidden;
        transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
      }
      .od-cc-kpi:hover {
        transform: translateY(-4px);
        border-color: rgba(255, 159, 28, 0.45);
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
      }
      .od-cc-kpi-lbl { font-size: 12px; color: #94a3b8 !important; font-weight: 600; }
      .od-cc-kpi-val {
        font-size: 24px; font-weight: 900; margin: 6px 0 4px;
        background: linear-gradient(135deg, #ffffff, #cbd5e1);
        -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      }
      .od-cc-kpi-sub { font-size: 11.5px; color: #2ec4b6 !important; font-weight: 700; }

      /* Main 2-Col Analytics */
      .od-cc-grid {
        display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
        gap: 16px;
      }
      @media (max-width: 900px) {
        .od-cc-grid { grid-template-columns: 1fr; }
      }
      .od-cc-panel {
        background: #161a28; border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 18px; padding: 18px;
      }
      .od-cc-panel-head {
        display: flex; justify-content: space-between; align-items: center;
        margin-bottom: 14px; gap: 10px;
      }
      .od-cc-panel-title { font-size: 15px; font-weight: 800; }
      .od-cc-badge {
        font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px;
        background: rgba(255, 107, 53, 0.16); color: #ff9f1c !important;
        border: 1px solid rgba(255, 159, 28, 0.3);
      }

      /* Profit Chart */
      .od-chart-box { position: relative; width: 100%; height: 210px; }
      .od-chart-svg { width: 100%; height: 100%; overflow: visible; }
      .od-chart-line {
        stroke-dasharray: 1000; stroke-dashoffset: 1000;
        animation: odDrawLine 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      @keyframes odDrawLine { to { stroke-dashoffset: 0; } }
      .od-chart-dot { cursor: pointer; transition: r 0.2s; }
      .od-chart-dot:hover { r: 7; }
      .od-chart-tip {
        position: absolute; pointer-events: none; opacity: 0;
        background: #0b0d13; border: 1px solid #2ec4b6; border-radius: 10px;
        padding: 7px 10px; font-size: 11.5px; white-space: nowrap;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55); transition: opacity 0.15s;
        z-index: 10;
      }

      /* Top Selling Dishes */
      .od-top-list { display: flex; flex-direction: column; gap: 11px; }
      .od-top-item {
        display: flex; align-items: center; gap: 11px;
        background: rgba(255, 255, 255, 0.03); padding: 9px 11px; border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.05);
      }
      .od-top-rank {
        width: 24px; height: 24px; border-radius: 50%; display: flex;
        align-items: center; justify-content: center; font-size: 11px; font-weight: 900;
        background: rgba(255, 159, 28, 0.18); color: #ff9f1c !important; flex-shrink: 0;
      }
      .od-top-img {
        width: 38px; height: 38px; border-radius: 10px; object-fit: cover; flex-shrink: 0;
      }
      .od-top-info { flex: 1; min-width: 0; }
      .od-top-name {
        font-size: 13px; font-weight: 700; white-space: nowrap;
        overflow: hidden; text-overflow: ellipsis;
      }
      .od-top-bar-bg {
        height: 5px; border-radius: 999px; background: rgba(255, 255, 255, 0.08);
        margin-top: 5px; overflow: hidden;
      }
      .od-top-bar-fill {
        height: 100%; border-radius: 999px;
        background: linear-gradient(90deg, #ff6b35, #2ec4b6);
        transition: width 1s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .od-top-meta { text-align: right; font-size: 11.5px; flex-shrink: 0; }

      /* Recent Orders */
      .od-recent-wrap { margin-top: 16px; }
      .od-recent-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }
      .od-recent-card {
        background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 12px; padding: 11px 13px; display: flex; flex-direction: column; gap: 4px;
      }
      .od-status-pill {
        font-size: 10.5px; font-weight: 800; padding: 2px 8px; border-radius: 999px;
        text-transform: uppercase; width: fit-content;
        background: rgba(46, 196, 182, 0.16); color: #2ec4b6 !important;
      }
      .od-status-pill.processing, .od-status-pill.pending {
        background: rgba(255, 159, 28, 0.18); color: #ff9f1c !important;
      }
    </style>
    <?php
});

add_action('wp_footer', function () {
    if (!is_user_logged_in()) return;
    ?>
    <script>
    (function () {
      // Default Dokan React orders/products REST requests to 25 per page
      if (window.fetch) {
        const origFetch = window.fetch.bind(window);
        window.fetch = function (input, init) {
          try {
            const urlStr = typeof input === 'string' ? input : (input && input.url ? input.url : '');
            if (urlStr && urlStr.includes('/dokan/v') && (urlStr.includes('/orders') || urlStr.includes('/products'))) {
              const u = new URL(urlStr, window.location.origin);
              if (!u.searchParams.has('per_page') || u.searchParams.get('per_page') === '10') {
                u.searchParams.set('per_page', '25');
                input = typeof input === 'string' ? u.toString() : new Request(u.toString(), input);
              }
            }
          } catch (e) {}
          return origFetch(input, init);
        };
      }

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

        // 6. Hide "Add new product" button on Products page (vendors use Add Dishes instead)
        root.querySelectorAll('a, button').forEach(function (el) {
          const t = (el.textContent || '').trim().toLowerCase();
          const href = (el.getAttribute('href') || '').toLowerCase();
          if (t === 'add new product' || t.includes('add new product') || href.includes('new-product') || el.classList.contains('dokan-add-product-link')) {
            el.style.display = 'none';
          }
        });
      }

      const restAnalyticsUrl = '<?php echo esc_js(esc_url_raw(rest_url('dine/v1/vendor/analytics'))); ?>';
      const restNonce = '<?php echo esc_js(wp_create_nonce('wp_rest')); ?>';
      let cachedAnalytics = null;

      function isDashboardOverview() {
        const p = window.location.pathname.replace(/\/+$/, '');
        if (!p.endsWith('/dashboard')) return false;
        const hash = (window.location.hash || '').replace(/^#\/?/, '').trim();
        if (hash !== '') return false;
        const qs = new URLSearchParams(window.location.search);
        if (qs.has('tab') || qs.has('page')) return false;
        return true;
      }

      function animateCount(el, target, prefix) {
        const duration = 700;
        const start = performance.now();
        function step(now) {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = Math.round(target * eased);
          el.textContent = (prefix || '') + val.toLocaleString('en-IN');
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }

      function buildProfitChart(days, cur) {
        const w = 520, h = 190, padX = 28, padY = 22;
        const maxVal = Math.max(100, ...days.map(function (d) { return Math.max(d.revenue, d.profit); }));
        const stepX = (w - padX * 2) / Math.max(1, days.length - 1);

        const revPts = days.map(function (d, i) {
          const x = padX + i * stepX;
          const y = h - padY - ((d.revenue / maxVal) * (h - padY * 2));
          return { x: x, y: y, d: d };
        });
        const profPts = days.map(function (d, i) {
          const x = padX + i * stepX;
          const y = h - padY - ((d.profit / maxVal) * (h - padY * 2));
          return { x: x, y: y, d: d };
        });

        function toPath(pts) {
          return pts.map(function (p, i) { return (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
        }
        const revPath = toPath(revPts);
        const profPath = toPath(profPts);
        const areaPath = revPath + ' L' + revPts[revPts.length - 1].x.toFixed(1) + ',' + (h - padY) + ' L' + revPts[0].x.toFixed(1) + ',' + (h - padY) + ' Z';

        const dotsHtml = revPts.map(function (p, idx) {
          return '<circle class="od-chart-dot" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="#ff9f1c" stroke="#0f121b" stroke-width="2" data-idx="' + idx + '"></circle>' +
                 '<circle class="od-chart-dot" cx="' + profPts[idx].x.toFixed(1) + '" cy="' + profPts[idx].y.toFixed(1) + '" r="4" fill="#2ec4b6" stroke="#0f121b" stroke-width="2" data-idx="' + idx + '"></circle>' +
                 '<text x="' + p.x.toFixed(1) + '" y="' + (h - 4) + '" text-anchor="middle" fill="#94a3b8" font-size="10.5">' + p.d.label + '</text>';
        }).join('');

        return '<svg class="od-chart-svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' +
          '<defs>' +
            '<linearGradient id="odRevGrad" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#ff6b35" stop-opacity="0.38"/>' +
              '<stop offset="100%" stop-color="#ff6b35" stop-opacity="0"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<line x1="' + padX + '" y1="' + (h - padY) + '" x2="' + (w - padX) + '" y2="' + (h - padY) + '" stroke="rgba(255,255,255,0.08)"/>' +
          '<path d="' + areaPath + '" fill="url(#odRevGrad)"/>' +
          '<path class="od-chart-line" d="' + revPath + '" fill="none" stroke="#ff9f1c" stroke-width="3" stroke-linecap="round"/>' +
          '<path class="od-chart-line" d="' + profPath + '" fill="none" stroke="#2ec4b6" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>' +
          dotsHtml +
        '</svg><div class="od-chart-tip" id="odChartTip"></div>';
      }

      function renderCommandCenter(container, d) {
        let wrap = document.getElementById('odVendorCommandCenter');
        if (!wrap) {
          wrap = document.createElement('section');
          wrap.id = 'odVendorCommandCenter';
          container.prepend(wrap);
        }

        const cur = d.currency || '₹';
        const maxQty = Math.max(1, ...(d.top_dishes || []).map(function (x) { return x.qty; }));
        const medals = ['🥇', '🥈', '🥉'];

        const topHtml = (d.top_dishes && d.top_dishes.length)
          ? d.top_dishes.map(function (dish, i) {
              const pct = dish.qty > 0 ? Math.max(12, Math.round((dish.qty / maxQty) * 100)) : 8;
              return '<div class="od-top-item">' +
                '<div class="od-top-rank">' + (medals[i] || ('#' + (i + 1))) + '</div>' +
                '<img class="od-top-img" src="' + dish.image + '" alt="">' +
                '<div class="od-top-info">' +
                  '<div class="od-top-name">' + dish.name + '</div>' +
                  '<div class="od-top-bar-bg"><div class="od-top-bar-fill" style="width:' + pct + '%"></div></div>' +
                '</div>' +
                '<div class="od-top-meta">' +
                  '<div style="font-weight:800;color:#ff9f1c;">' + dish.qty + ' sold</div>' +
                  '<div style="color:#94a3b8;">' + cur + dish.revenue.toLocaleString('en-IN') + '</div>' +
                '</div>' +
              '</div>';
            }).join('')
          : '<p style="color:#94a3b8;font-size:13px;">Add dishes to see your top-selling leaderboard here.</p>';

        const recentHtml = (d.recent_orders && d.recent_orders.length)
          ? d.recent_orders.map(function (o) {
              const modeTxt = o.mode === 'dine_in' && o.table ? ('Table #' + o.table) : 'Self-Pickup';
              return '<div class="od-recent-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;">' +
                  '<strong style="font-size:13px;">Order #' + o.number + '</strong>' +
                  '<span class="od-status-pill ' + o.status + '">' + o.status + '</span>' +
                '</div>' +
                '<div style="font-size:12px;color:#94a3b8;">' + o.customer + ' • ' + modeTxt + '</div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">' +
                  '<span style="font-weight:800;color:#2ec4b6;">' + cur + o.total.toLocaleString('en-IN') + '</span>' +
                  '<span style="font-size:11px;color:#64748b;">' + o.time + '</span>' +
                '</div>' +
              '</div>';
            }).join('')
          : '<p style="color:#94a3b8;font-size:13px;">No orders yet — share your Table QR or Live Menu link to start receiving orders!</p>';

        const bannerStyle = d.banner_url
          ? 'background-image: linear-gradient(90deg, rgba(15,18,27,0.92) 0%, rgba(15,18,27,0.62) 60%, rgba(15,18,27,0.82) 100%), url(\'' + d.banner_url + '\');'
          : 'background: linear-gradient(135deg, rgba(255,107,53,0.18), rgba(46,196,182,0.14));';
        const logoHtml = d.logo_url
          ? '<img class="od-cc-logo" src="' + d.logo_url + '" alt="">'
          : '';

        wrap.innerHTML =
          '<div class="od-cc-banner" style="' + bannerStyle + '">' +
            '<div class="od-cc-head" style="margin-bottom:0;">' +
              '<div style="display:flex;align-items:center;gap:14px;">' +
                logoHtml +
                '<div class="od-cc-title-wrap">' +
                  '<span class="od-cc-live-pill"><span class="od-cc-dot"></span> Kitchen Live</span>' +
                  '<h2 style="margin:4px 0 0;font-size:22px;font-weight:900;">' + (logoHtml ? '' : '👨‍🍳 ') + d.store_name + ' — Command Center</h2>' +
                '</div>' +
              '</div>' +
              '<div class="od-cc-actions">' +
                '<a class="od-cc-btn od-cc-btn-hot" href="' + d.urls.add_dish + '">+ Add Dish</a>' +
                '<a class="od-cc-btn" href="' + d.urls.qr + '">📱 Table QR</a>' +
                '<a class="od-cc-btn" href="' + d.urls.orders + '">📦 Orders</a>' +
                '<a class="od-cc-btn" target="_blank" href="' + d.urls.store + '">👀 Live Menu ↗</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="od-cc-kpis">' +
            '<div class="od-cc-kpi"><div class="od-cc-kpi-lbl">💰 Total Revenue</div><div class="od-cc-kpi-val" data-count="' + d.stats.total_revenue + '" data-prefix="' + cur + '">' + cur + '0</div><div class="od-cc-kpi-sub">All-time sales</div></div>' +
            '<div class="od-cc-kpi"><div class="od-cc-kpi-lbl">📈 Est. Net Profit</div><div class="od-cc-kpi-val" data-count="' + d.stats.est_profit + '" data-prefix="' + cur + '">' + cur + '0</div><div class="od-cc-kpi-sub">~68% margin est.</div></div>' +
            '<div class="od-cc-kpi"><div class="od-cc-kpi-lbl">🔥 Kitchen Orders</div><div class="od-cc-kpi-val" data-count="' + d.stats.total_orders + '" data-prefix="">0</div><div class="od-cc-kpi-sub">' + d.stats.active_orders + ' active in kitchen</div></div>' +
            '<div class="od-cc-kpi"><div class="od-cc-kpi-lbl">🍽️ Published Dishes</div><div class="od-cc-kpi-val" data-count="' + d.stats.total_dishes + '" data-prefix="">0</div><div class="od-cc-kpi-sub">Live on 360° menu</div></div>' +
          '</div>' +
          '<div class="od-cc-grid">' +
            '<div class="od-cc-panel">' +
              '<div class="od-cc-panel-head">' +
                '<span class="od-cc-panel-title">📊 7-Day Revenue & Profit Trend</span>' +
                '<span class="od-cc-badge">🟠 Revenue &nbsp; 🟢 Est. Profit</span>' +
              '</div>' +
              '<div class="od-chart-box" id="odChartBox">' + buildProfitChart(d.chart_7d, cur) + '</div>' +
            '</div>' +
            '<div class="od-cc-panel">' +
              '<div class="od-cc-panel-head">' +
                '<span class="od-cc-panel-title">🏆 Most Selling Dishes</span>' +
                '<span class="od-cc-badge">Top ' + (d.top_dishes ? d.top_dishes.length : 0) + '</span>' +
              '</div>' +
              '<div class="od-top-list">' + topHtml + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="od-cc-panel od-recent-wrap">' +
            '<div class="od-cc-panel-head">' +
              '<span class="od-cc-panel-title">⚡ Recent Kitchen Orders</span>' +
              '<a href="' + d.urls.orders + '" style="font-size:12px;color:#2ec4b6;font-weight:700;text-decoration:none;">View All →</a>' +
            '</div>' +
            '<div class="od-recent-list">' + recentHtml + '</div>' +
          '</div>';

        wrap.querySelectorAll('.od-cc-kpi-val').forEach(function (el) {
          animateCount(el, parseFloat(el.dataset.count || '0'), el.dataset.prefix || '');
        });

        const tip = document.getElementById('odChartTip');
        const box = document.getElementById('odChartBox');
        if (tip && box) {
          box.querySelectorAll('.od-chart-dot').forEach(function (dot) {
            dot.addEventListener('mouseenter', function () {
              const day = d.chart_7d[parseInt(dot.dataset.idx, 10)];
              if (!day) return;
              tip.innerHTML = '<strong>' + day.date + '</strong><br>Rev: ' + cur + day.revenue.toLocaleString('en-IN') +
                              '<br>Profit: ' + cur + day.profit.toLocaleString('en-IN') +
                              '<br>Orders: ' + day.orders;
              tip.style.left = Math.min(box.clientWidth - 130, Math.max(8, dot.cx.baseVal.value - 45)) + 'px';
              tip.style.top = Math.max(4, dot.cy.baseVal.value - 64) + 'px';
              tip.style.opacity = '1';
            });
            dot.addEventListener('mouseleave', function () { tip.style.opacity = '0'; });
          });
        }
      }

      function getDashboardChromeBounds() {
        let sidebarRight = 0;
        let headerBottom = 0;

        document.querySelectorAll('aside, nav, header, div').forEach(function (el) {
          if (el.id === 'odVendorCommandCenter') return;
          const cs = window.getComputedStyle(el);
          if (cs.position !== 'fixed' && cs.position !== 'sticky') return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (r.left <= 5 && r.height > 250 && r.width >= 48 && r.width <= 320) {
            if (r.right > sidebarRight) sidebarRight = r.right;
          }
          if (r.top <= 50 && r.height >= 40 && r.height <= 115 && r.width > 300) {
            if (r.bottom > headerBottom) headerBottom = r.bottom;
          }
        });

        if (window.innerWidth < 768 && sidebarRight > 120) {
          sidebarRight = 0;
        }
        return { sidebarRight: sidebarRight, headerBottom: headerBottom };
      }

      function positionCommandCenter(wrap) {
        if (!wrap) return;
        const bounds = getDashboardChromeBounds();
        wrap.classList.add('od-cc-floating');
        wrap.style.left = Math.round(bounds.sidebarRight + 20) + 'px';
        wrap.style.top = Math.round(bounds.headerBottom + 20) + 'px';
        wrap.style.right = '20px';
      }

      async function mountCommandCenter() {
        const existing = document.getElementById('odVendorCommandCenter');
        if (!isDashboardOverview()) {
          document.body.classList.remove('od-is-overview');
          if (existing) existing.style.display = 'none';
          return;
        }
        const hasDashboard = document.getElementById('dokan-vendor-dashboard-root') ||
                             document.querySelector('.dokan-dashboard-wrap');
        if (!hasDashboard) return;

        document.body.classList.add('od-is-overview');
        if (existing) {
          if (existing.parentElement !== document.body) {
            document.body.appendChild(existing);
          }
          existing.style.display = 'block';
          positionCommandCenter(existing);
          return;
        }
        try {
          if (!cachedAnalytics) {
            const res = await fetch(restAnalyticsUrl, {
              headers: { 'X-WP-Nonce': restNonce },
              credentials: 'same-origin'
            });
            if (!res.ok) return;
            cachedAnalytics = await res.json();
          }
          renderCommandCenter(document.body, cachedAnalytics);
          const created = document.getElementById('odVendorCommandCenter');
          if (created) {
            positionCommandCenter(created);
          }
        } catch (e) {}
      }

      const odSidebarSvgs = {
        dishes: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
        qr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>',
        settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>'
      };

      function updateSidebarIcons() {
        document.querySelectorAll('aside a, nav a, .dokan-dash-sidebar a, #dokan-vendor-dashboard-root a').forEach(function (link) {
          if (link.dataset.odIcon === '1') return;
          const href = (link.getAttribute('href') || '').toLowerCase();
          let svgHtml = null;
          if (href.includes('menu-dishes')) svgHtml = odSidebarSvgs.dishes;
          else if (href.includes('table-qr')) svgHtml = odSidebarSvgs.qr;
          else if (href.includes('/settings')) svgHtml = odSidebarSvgs.settings;
          if (!svgHtml) return;

          const oldIcon = link.querySelector('svg, i');
          if (oldIcon) {
            const tmp = document.createElement('span');
            tmp.innerHTML = svgHtml;
            if (tmp.firstChild) {
              oldIcon.replaceWith(tmp.firstChild);
              link.dataset.odIcon = '1';
            }
          }
        });
      }

      function mountCustomTab() {
        const customWrap = document.querySelector('.od-custom-tab-wrap');
        if (!customWrap) {
          document.body.classList.remove('od-is-custom-tab');
          return;
        }
        const bounds = getDashboardChromeBounds();
        if (bounds.sidebarRight > 0 || bounds.headerBottom > 0) {
          document.body.classList.add('od-is-custom-tab');
          if (customWrap.parentElement !== document.body) {
            document.body.appendChild(customWrap);
          }
          positionCommandCenter(customWrap);
        }
      }

      function alignDokanMain() {
        if (isDashboardOverview() || document.querySelector('.od-custom-tab-wrap')) return;
        const main = document.querySelector('#dokan-vendor-dashboard-root main') ||
                     document.querySelector('#dokan-vendor-dashboard-root [role="main"]') ||
                     document.querySelector('.dokan-dashboard-wrap .dokan-dashboard-content');
        if (!main) return;
        const bounds = getDashboardChromeBounds();
        if (bounds.sidebarRight === 0 && bounds.headerBottom === 0) return;

        const op = main.offsetParent || document.body;
        const opRect = op.getBoundingClientRect();
        const targetLeft = Math.round((bounds.sidebarRight + 20) - opRect.left);
        const targetTop = Math.round((bounds.headerBottom + 20) - opRect.top);
        const targetWidth = Math.max(280, Math.round(document.documentElement.clientWidth - bounds.sidebarRight - 40));

        main.style.setProperty('position', 'absolute', 'important');
        main.style.setProperty('left', targetLeft + 'px', 'important');
        main.style.setProperty('top', targetTop + 'px', 'important');
        main.style.setProperty('width', targetWidth + 'px', 'important');
        main.style.setProperty('max-width', targetWidth + 'px', 'important');
        main.style.setProperty('margin', '0 0 40px 0', 'important');
        main.style.setProperty('padding', '24px', 'important');
        main.style.setProperty('background', '#f8fafc', 'important');
        main.style.setProperty('color', '#1e293b', 'important');
        main.style.setProperty('border-radius', '18px', 'important');
        main.style.setProperty('box-shadow', '0 16px 40px rgba(0, 0, 0, 0.35)', 'important');
        main.style.setProperty('z-index', '15', 'important');
      }

      const restTemplateUrl = '<?php echo esc_js(esc_url_raw(rest_url('dine/v1/vendor/template'))); ?>';
      let cachedTemplateData = null;

      async function mountSettingsTemplatePicker() {
        const isSettings = window.location.href.toLowerCase().includes('settings');
        const existing = document.getElementById('odTemplatePicker');
        if (!isSettings) {
          if (existing) existing.style.display = 'none';
          return;
        }
        const main = document.querySelector('#dokan-vendor-dashboard-root main') ||
                     document.querySelector('#dokan-vendor-dashboard-root [role="main"]') ||
                     document.querySelector('.dokan-dashboard-wrap .dokan-dashboard-content');
        if (!main) return;

        if (existing) {
          existing.style.display = 'block';
          return;
        }

        try {
          if (!cachedTemplateData) {
            const res = await fetch(restTemplateUrl, {
              headers: { 'X-WP-Nonce': restNonce },
              credentials: 'same-origin'
            });
            if (!res.ok) return;
            cachedTemplateData = await res.json();
          }
          const d = cachedTemplateData;
          const wrap = document.createElement('div');
          wrap.id = 'odTemplatePicker';
          wrap.style.cssText = 'background:#0f121b;border:1px solid rgba(255,159,28,0.28);border-radius:18px;padding:20px;margin-bottom:22px;color:#f8fafc;';

          function drawPicker() {
            const cardsHtml = (d.templates || []).map(function (t) {
              const active = t.key === d.template;
              return '<div class="od-tpl-card" style="background:' + t.bg + ';border:2px solid ' + (active ? t.accent : 'rgba(255,255,255,0.12)') + ';border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px;position:relative;">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
                  '<strong style="color:#fff;font-size:14px;">' + t.name + '</strong>' +
                  (active ? '<span style="font-size:10px;font-weight:800;padding:2px 8px;border-radius:999px;background:' + t.accent + ';color:#fff;">ACTIVE</span>' : '') +
                '</div>' +
                '<div style="font-size:11.5px;color:#cbd5e1;">' + t.tagline + '</div>' +
                '<div style="display:flex;gap:6px;margin:2px 0;">' +
                  '<span style="width:20px;height:8px;border-radius:999px;background:' + t.accent + ';"></span>' +
                  '<span style="width:20px;height:8px;border-radius:999px;background:' + t.accent2 + ';"></span>' +
                '</div>' +
                '<div style="display:flex;gap:8px;margin-top:auto;padding-top:6px;">' +
                  '<button type="button" class="od-tpl-apply" data-key="' + t.key + '" style="flex:1;padding:6px 10px;border-radius:999px;border:none;cursor:pointer;font-size:12px;font-weight:700;background:' + (active ? 'rgba(255,255,255,0.14)' : 'linear-gradient(135deg,' + t.accent + ',' + t.accent2 + ')') + ';color:#fff;">' + (active ? '✓ Active' : 'Use Template') + '</button>' +
                  '<a target="_blank" href="' + d.store_url + '&theme=' + t.key + '" style="padding:6px 10px;border-radius:999px;border:1px solid rgba(255,255,255,0.2);color:#e2e8f0;font-size:11.5px;font-weight:700;text-decoration:none;">Preview ↗</a>' +
                '</div>' +
              '</div>';
            }).join('');

            wrap.innerHTML =
              '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">' +
                '<div>' +
                  '<h3 style="margin:0;color:#fff;font-size:17px;font-weight:800;">🎨 Customer Menu Storefront Templates</h3>' +
                  '<p style="margin:4px 0 0;color:#94a3b8;font-size:12.5px;">Choose a premium look &amp; feel and preset your ordering mode.</p>' +
                '</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
                  '<select id="odServiceModeSelect" style="padding:7px 12px;border-radius:999px;background:#161a28;border:1px solid rgba(255,159,28,0.4);color:#fff;font-size:12px;font-weight:700;cursor:pointer;">' +
                    '<option value="both"' + (d.service_mode === 'both' ? ' selected' : '') + '>🍽️/🛍️ Both (Table QR = Dine-In, Link = Pickup)</option>' +
                    '<option value="dine_in"' + (d.service_mode === 'dine_in' ? ' selected' : '') + '>🍽️ Dine-In Table Service Only</option>' +
                    '<option value="pickup"' + (d.service_mode === 'pickup' ? ' selected' : '') + '>🛍️ Self-Pickup Counter Only</option>' +
                  '</select>' +
                  '<a target="_blank" href="' + d.store_url + '" style="padding:7px 14px;border-radius:999px;background:rgba(46,196,182,0.16);border:1px solid rgba(46,196,182,0.4);color:#2ec4b6;font-size:12px;font-weight:700;text-decoration:none;">Open Live Store ↗</a>' +
                '</div>' +
              '</div>' +
              '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">' + cardsHtml + '</div>';

            const smSelect = document.getElementById('odServiceModeSelect');
            if (smSelect) {
              smSelect.addEventListener('change', async function () {
                try {
                  const res = await fetch(restTemplateUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': restNonce },
                    credentials: 'same-origin',
                    body: JSON.stringify({ service_mode: smSelect.value })
                  });
                  const json = await res.json();
                  if (res.ok && json.success) {
                    d.service_mode = json.service_mode;
                  }
                } catch (e) {}
              });
            }

            wrap.querySelectorAll('.od-tpl-apply').forEach(function (btn) {
              btn.addEventListener('click', async function () {
                const key = btn.dataset.key;
                btn.disabled = true;
                btn.textContent = 'Saving...';
                try {
                  const res = await fetch(restTemplateUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': restNonce },
                    credentials: 'same-origin',
                    body: JSON.stringify({ template: key })
                  });
                  const json = await res.json();
                  if (res.ok && json.success) {
                    d.template = json.template;
                    drawPicker();
                  }
                } catch (e) {
                  btn.disabled = false;
                  btn.textContent = 'Use Template';
                }
              });
            });
          }

          drawPicker();
          main.prepend(wrap);
        } catch (e) {}
      }

      document.addEventListener('DOMContentLoaded', function () {
        let lastHref = window.location.href;
        function syncAll() {
          cleanDokanFields();
          updateSidebarIcons();
          mountCommandCenter();
          mountCustomTab();
          alignDokanMain();
          mountSettingsTemplatePicker();
        }
        syncAll();
        setTimeout(syncAll, 600);
        setTimeout(syncAll, 1500);
        document.addEventListener('click', function () {
          setTimeout(syncAll, 250);
        });
        window.addEventListener('resize', function () {
          const el = document.getElementById('odVendorCommandCenter');
          if (el) positionCommandCenter(el);
          const tab = document.querySelector('.od-custom-tab-wrap.od-cc-floating');
          if (tab) positionCommandCenter(tab);
          alignDokanMain();
        });
        window.addEventListener('popstate', function () {
          setTimeout(syncAll, 150);
        });
        window.addEventListener('hashchange', function () {
          setTimeout(syncAll, 150);
        });
        setInterval(function () {
          if (window.location.href !== lastHref) {
            lastHref = window.location.href;
            syncAll();
          }
        }, 350);
      });
    })();
    </script>
    <?php
});