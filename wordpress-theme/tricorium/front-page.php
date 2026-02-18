<?php
if (!defined('ABSPATH')) {
    exit;
}

get_header();

$product_single = (int) get_option('tricorium_product_single_id', 0);
$product_kit2 = (int) get_option('tricorium_product_kit2_id', 0);
$product_kit3 = (int) get_option('tricorium_product_kit3_id', 0);
?>
<section class="hero">
  <div class="container hero-grid">
    <div>
      <h1>Nutrição capilar premium para sua rotina diária.</h1>
      <p>TRICORIUM é suplemento alimentar que auxilia na manutenção da saúde dos cabelos, com fórmula de biotina, zinco e complexo B.</p>
      <div class="nav-links">
        <?php if ($product_kit2 > 0): ?>
          <a class="btn btn-primary" href="<?php echo tricorium_checkout_link_for_product($product_kit2); ?>">Comprar agora</a>
        <?php endif; ?>
        <a class="btn btn-outline" href="#formula">Conhecer a fórmula</a>
      </div>
      <p class="notice">Suplemento alimentar. Este produto não é um medicamento.</p>
    </div>
    <div class="card">
      <h3>Como usar</h3>
      <p>Ingerir 1 cápsula ao dia. Embalagem com 60 cápsulas.</p>
      <h3>Fórmula</h3>
      <p>Biotina, Zinco, Complexo B, Selênio e aminoácidos.</p>
    </div>
  </div>
</section>

<section class="section" id="beneficios">
  <div class="container">
    <h2>Benefícios</h2>
    <div class="grid-3">
      <div class="card"><h3>Saúde dos cabelos</h3><p>Micronutrientes essenciais para rotina nutricional capilar.</p></div>
      <div class="card"><h3>Fórmula equilibrada</h3><p>Composição pensada para uso diário e contínuo.</p></div>
      <div class="card"><h3>Praticidade</h3><p>Uma cápsula por dia, sem complicação.</p></div>
    </div>
  </div>
</section>

<section class="section" id="formula">
  <div class="container">
    <h2>Ofertas</h2>
    <div class="grid-3">
      <article class="card offer-card">
        <h3>Tratamento Inicial</h3>
        <p class="price">R$ 119,00</p>
        <p class="price-old">R$ 149,90</p>
        <?php if ($product_single > 0): ?>
          <a class="btn btn-primary" href="<?php echo tricorium_checkout_link_for_product($product_single); ?>">Comprar 1 unidade</a>
        <?php endif; ?>
      </article>
      <article class="card offer-card">
        <h3>Tratamento Essencial</h3>
        <p class="price">R$ 197,00</p>
        <p class="price-old">R$ 238,00</p>
        <?php if ($product_kit2 > 0): ?>
          <a class="btn btn-primary" href="<?php echo tricorium_checkout_link_for_product($product_kit2); ?>">Comprar kit 2</a>
        <?php endif; ?>
      </article>
      <article class="card offer-card">
        <h3>Tratamento Completo</h3>
        <p class="price">R$ 279,00</p>
        <p class="price-old">R$ 357,00</p>
        <?php if ($product_kit3 > 0): ?>
          <a class="btn btn-primary" href="<?php echo tricorium_checkout_link_for_product($product_kit3); ?>">Comprar kit 3</a>
        <?php endif; ?>
      </article>
    </div>
  </div>
</section>
<?php
get_footer();
