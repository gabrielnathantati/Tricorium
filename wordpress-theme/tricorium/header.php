<?php
if (!defined('ABSPATH')) {
    exit;
}
?><!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<header class="site-header">
  <div class="container header-row">
    <a href="<?php echo esc_url(home_url('/')); ?>" class="brand">TRICORIUM®</a>
    <nav class="nav-links">
      <a href="<?php echo esc_url(home_url('/#beneficios')); ?>">Benefícios</a>
      <a href="<?php echo esc_url(home_url('/#formula')); ?>">Fórmula</a>
      <a href="<?php echo esc_url(home_url('/parceiros')); ?>">Parceiros</a>
      <a class="btn btn-outline" href="<?php echo esc_url(function_exists('wc_get_cart_url') ? wc_get_cart_url() : home_url('/')); ?>">Carrinho</a>
    </nav>
  </div>
</header>
