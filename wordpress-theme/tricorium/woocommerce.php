<?php
if (!defined('ABSPATH')) {
    exit;
}

get_header();
?>
<main class="section">
  <div class="container card">
    <?php woocommerce_content(); ?>
  </div>
</main>
<?php
get_footer();
