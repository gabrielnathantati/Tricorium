<?php
if (!defined('ABSPATH')) {
    exit;
}

get_header();
?>
<main class="section">
  <div class="container card">
    <h1><?php esc_html_e('Blog', 'tricorium'); ?></h1>
    <?php if (have_posts()) : while (have_posts()) : the_post(); ?>
      <article>
        <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
      </article>
    <?php endwhile; else : ?>
      <p><?php esc_html_e('Nenhum conteúdo encontrado.', 'tricorium'); ?></p>
    <?php endif; ?>
  </div>
</main>
<?php
get_footer();
