# Tema WordPress Tricorium

Este diretório contém o tema WordPress da Tricorium pronto para uso com WooCommerce.

## Instalação
1. Compacte a pasta `tricorium` em `.zip`.
2. No WordPress: Aparência → Temas → Adicionar tema → Enviar tema.
3. Ative o tema.
4. Instale/ative o WooCommerce.

## Configurações recomendadas
- Compatível com Elementor (Theme Builder / locations registrados automaticamente).
- Criar página inicial e definir como página estática usando o template padrão (`front-page.php`).
- Criar página "Parceiros" e atribuir o template **Parceiros**.
- Definir IDs de produto em:
  - `tricorium_product_single_id`
  - `tricorium_product_kit2_id`
  - `tricorium_product_kit3_id`

Você pode definir essas opções via WP-CLI:

```bash
wp option update tricorium_product_single_id 123
wp option update tricorium_product_kit2_id 124
wp option update tricorium_product_kit3_id 125
```

## Compliance
- O texto principal já inclui aviso obrigatório: "Suplemento alimentar. Este produto não é um medicamento."
- Evite inserir alegações proibidas pela Anvisa em páginas/produtos.
