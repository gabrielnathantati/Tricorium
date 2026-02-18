<?php
/*
Template Name: Parceiros
*/
if (!defined('ABSPATH')) {
    exit;
}

get_header();
$status = isset($_GET['status']) ? sanitize_text_field(wp_unslash($_GET['status'])) : '';
?>
<main class="section">
  <div class="container">
    <div class="card" style="margin-bottom: 1rem;">
      <h1>Seja parceiro TRICORIUM</h1>
      <p>Margens exclusivas para salões e barbearias. Cadastre-se e nosso time comercial entra em contato pelo WhatsApp.</p>
      <p class="notice">Canal B2B para revenda oficial.</p>

      <?php if ($status === 'ok') : ?>
        <p class="btn btn-primary" style="display:inline-flex;">Cadastro enviado com sucesso.</p>
      <?php elseif ($status === 'erro') : ?>
        <p class="btn btn-outline" style="display:inline-flex;">Não foi possível enviar agora. Tente novamente.</p>
      <?php endif; ?>
    </div>

    <form class="card partner-form" method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
      <input type="hidden" name="action" value="tricorium_partner_form" />
      <?php wp_nonce_field('tricorium_partner_form', 'tricorium_partner_nonce'); ?>

      <div class="row">
        <div><input type="text" name="name" required placeholder="Nome do responsável"></div>
        <div><input type="text" name="business_name" required placeholder="Estabelecimento"></div>
      </div>
      <div class="row">
        <div><input type="email" name="email" required placeholder="E-mail"></div>
        <div><input type="text" name="phone" required placeholder="WhatsApp"></div>
      </div>
      <div class="row">
        <div><input type="text" name="city" required placeholder="Cidade/UF"></div>
        <div></div>
      </div>
      <div style="margin-bottom:.8rem;"><textarea name="message" rows="4" placeholder="Mensagem (opcional)"></textarea></div>

      <button class="btn btn-primary" type="submit">Enviar solicitação</button>
    </form>
  </div>
</main>
<?php
get_footer();
