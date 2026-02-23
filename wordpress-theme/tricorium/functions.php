<?php
if (!defined('ABSPATH')) {
    exit;
}

function tricorium_setup(): void
{
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');
    add_theme_support('elementor');
    add_theme_support('html5', ['search-form', 'gallery', 'caption', 'script', 'style']);

    register_nav_menus([
        'primary' => __('Menu Principal', 'tricorium'),
        'footer'  => __('Menu Rodapé', 'tricorium'),
    ]);
}
add_action('after_setup_theme', 'tricorium_setup');

function tricorium_register_elementor_locations(): void
{
    if (!did_action('elementor/loaded')) {
        return;
    }

    if (!class_exists('\Elementor\Plugin')) {
        return;
    }

    $elementor_theme_manager = \Elementor\Plugin::$instance->modules_manager->get_modules('theme-builder');

    if (!$elementor_theme_manager) {
        return;
    }

    $elementor_theme_manager->register_locations();
}
add_action('wp', 'tricorium_register_elementor_locations');

function tricorium_enqueue_assets(): void
{
    wp_enqueue_style('tricorium-style', get_stylesheet_uri(), [], wp_get_theme()->get('Version'));
    wp_enqueue_script('tricorium-main', get_template_directory_uri() . '/assets/js/main.js', [], wp_get_theme()->get('Version'), true);
}
add_action('wp_enqueue_scripts', 'tricorium_enqueue_assets');

function tricorium_register_partner_post_type(): void
{
    register_post_type('partner_lead', [
        'label' => __('Leads Parceiros', 'tricorium'),
        'public' => false,
        'show_ui' => true,
        'supports' => ['title', 'custom-fields'],
        'menu_icon' => 'dashicons-groups',
    ]);
}
add_action('init', 'tricorium_register_partner_post_type');

function tricorium_handle_partner_form(): void
{
    if (!isset($_POST['tricorium_partner_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['tricorium_partner_nonce'])), 'tricorium_partner_form')) {
        wp_safe_redirect(home_url('/parceiros/?status=erro'));
        exit;
    }

    $name = sanitize_text_field(wp_unslash($_POST['name'] ?? ''));
    $email = sanitize_email(wp_unslash($_POST['email'] ?? ''));
    $phone = sanitize_text_field(wp_unslash($_POST['phone'] ?? ''));
    $business_name = sanitize_text_field(wp_unslash($_POST['business_name'] ?? ''));
    $city = sanitize_text_field(wp_unslash($_POST['city'] ?? ''));
    $message = sanitize_textarea_field(wp_unslash($_POST['message'] ?? ''));

    if (empty($name) || empty($email) || empty($phone) || empty($business_name) || empty($city)) {
        wp_safe_redirect(home_url('/parceiros/?status=erro'));
        exit;
    }

    $post_id = wp_insert_post([
        'post_type'   => 'partner_lead',
        'post_status' => 'publish',
        'post_title'  => $business_name . ' - ' . $name,
    ]);

    if (is_wp_error($post_id)) {
        wp_safe_redirect(home_url('/parceiros/?status=erro'));
        exit;
    }

    update_post_meta($post_id, 'name', $name);
    update_post_meta($post_id, 'email', $email);
    update_post_meta($post_id, 'phone', $phone);
    update_post_meta($post_id, 'business_name', $business_name);
    update_post_meta($post_id, 'city', $city);
    update_post_meta($post_id, 'message', $message);

    wp_safe_redirect(home_url('/parceiros/?status=ok'));
    exit;
}
add_action('admin_post_nopriv_tricorium_partner_form', 'tricorium_handle_partner_form');
add_action('admin_post_tricorium_partner_form', 'tricorium_handle_partner_form');

function tricorium_checkout_link_for_product(int $product_id): string
{
    return esc_url(wc_get_checkout_url() . '?add-to-cart=' . $product_id);
}
