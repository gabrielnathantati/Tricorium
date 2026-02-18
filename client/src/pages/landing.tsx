import { motion } from "framer-motion";
import { Check, Shield, Truck, AlertCircle, ShoppingBag, Star, ChevronRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { ProductViewer } from "@/components/product-viewer";
import { WhatsAppButton } from "@/components/whatsapp-button";

// Import assets (mapped in vite.config.ts)
import bottleFront from "@assets/IMG_5742_1771278712453.png";
import bottleSide from "@assets/side_1771299653277.png";
import bottleBack from "@assets/backside_1771299656526.png";
import nutritionalInfo from "@assets/IMG_5748_1771278712451.jpeg";
import logoFooter from "@assets/BDEE005E-95CF-466E-8B35-E140E63E341F_(1)_(1)_1771356790682.png";
import growthImg from "@assets/growth_v2.jpg";
import strengthImg from "@assets/strength_v2.jpg";
import volumeImg from "@assets/volume_v2.jpg";

export default function LandingPage() {
  const productImages = [bottleFront, bottleSide, bottleBack];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <WhatsAppButton />
      {/* Navigation */}
      <div className="fixed w-full z-50">
        <div className="bg-gold text-background text-center py-1.5 text-xs font-bold uppercase tracking-widest">
          Frete grátis acima de R$ 199,00
        </div>
        <nav className="bg-background/80 backdrop-blur-md border-b border-border/40">
          <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="text-2xl font-serif font-bold text-gold tracking-wider">TRICORIUM®</div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#beneficios" className="hover:text-gold transition-colors">Benefícios</a>
            <a href="#formula" className="hover:text-gold transition-colors">Fórmula</a>
            <a href="#ofertas" className="hover:text-gold transition-colors">Ofertas</a>
            <a href="/parceiros" className="hover:text-gold transition-colors">Seja Parceiro</a>
            <a href="#ofertas">
              <Button className="bg-gold text-background hover:bg-gold/90 font-bold">
                Comprar Agora
              </Button>
            </a>
          </div>

          <Sheet>
            <SheetTrigger className="md:hidden p-2">
              <Menu className="w-6 h-6 text-gold" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-card border-l-border">
              <div className="flex flex-col gap-6 mt-10">
                <a href="#beneficios" className="text-lg font-medium hover:text-gold">Benefícios</a>
                <a href="#formula" className="text-lg font-medium hover:text-gold">Fórmula</a>
                <a href="#ofertas" className="text-lg font-medium hover:text-gold">Ofertas</a>
                <a href="/parceiros" className="text-lg font-medium hover:text-gold">Seja Parceiro</a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-gold/10 via-background to-background opacity-50" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1 space-y-6 lg:space-y-8 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 text-gold text-[10px] lg:text-xs font-bold tracking-widest uppercase mb-4 lg:mb-6">
                  <Star className="w-3 h-3 fill-gold" />
                  Tecnologia Capilar Avançada
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight">
                  Fortalece. <br/>
                  <span className="text-gradient-gold">Nutre.</span> <br/>
                  Protege.
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed mt-4 mx-auto lg:mx-0">
                  Suplemento alimentar que auxilia na manutenção da saúde dos cabelos, pele e unhas. Ciência e natureza para revitalizar seus fios desde a raiz.
                </p>
                <p className="text-[10px] sm:text-xs text-muted-foreground/60 mt-2 uppercase tracking-wide">
                  Suplemento Alimentar em Cápsulas • Não é medicamento
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 lg:mt-8 justify-center lg:justify-start"
              >
                <a href="#ofertas" className="w-full sm:w-auto">
                  <Button size="lg" className="bg-gold text-background hover:bg-gold/90 font-bold h-12 sm:h-14 px-8 text-sm sm:text-base w-full sm:w-auto">
                    Comprar Agora
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
                <a href="#formula" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="border-gold/30 text-gold hover:bg-gold/5 h-12 sm:h-14 px-8 text-sm sm:text-base w-full sm:w-auto">
                    Conhecer a Fórmula
                  </Button>
                </a>
              </motion.div>

              <div className="grid grid-cols-3 gap-2 sm:gap-6 pt-6 sm:pt-8 border-t border-border/50">
                <div className="text-center lg:text-left">
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">30 dias</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground">Garantia total</p>
                </div>
                <div className="text-center lg:text-left">
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">60</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground">Cápsulas/pote</p>
                </div>
                <div className="text-center lg:text-left">
                  <h4 className="text-xl sm:text-2xl font-serif font-bold text-white">100%</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground">Original</p>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 flex justify-center relative mt-8 lg:mt-0"
            >
              <div className="w-full max-w-[280px] sm:max-w-md lg:max-w-full mx-auto">
                <ProductViewer images={productImages} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-16 sm:py-24 bg-card/30 border-y border-border/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold mb-4 sm:mb-6">Por que escolher Tricorium?</h2>
            <p className="text-muted-foreground text-base sm:text-lg">
              Uma fórmula desenvolvida especificamente para combater a queda e acelerar o crescimento saudável.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Acelera o Crescimento",
                desc: "Estimula os folículos capilares para um crescimento mais rápido e saudável.",
                image: growthImg
              },
              {
                title: "Combate a Queda",
                desc: "Fortalece a raiz e reduz drasticamente a queda diária dos fios.",
                image: strengthImg
              },
              {
                title: "Brilho e Volume",
                desc: "Nutrientes essenciais que devolvem a vida, o brilho e o volume natural.",
                image: volumeImg
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="relative overflow-hidden rounded-2xl bg-card border border-border hover:border-gold/30 transition-all group h-[300px]"
              >
                <div className="absolute inset-0 z-0">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-serif font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-gray-200 leading-relaxed font-medium text-shadow-sm">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formula/Ingredients Section */}
      <section id="formula" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-gold rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity blur-lg" />
              <img 
                src={nutritionalInfo} 
                alt="Informação Nutricional" 
                className="relative rounded-2xl shadow-2xl w-full border border-border"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-serif font-bold">
                Ciência em cada dose
              </h2>
              <p className="text-lg text-muted-foreground">
                Nossa fórmula exclusiva combina ingredientes poderosos para resultados visíveis. Suplemento alimentar rico em Biotina, Zinco e Vitaminas.
              </p>
              
              {/* Usage Block */}
              <div className="grid grid-cols-2 gap-4 my-6">
                <div className="bg-card border border-border rounded-xl p-4">
                  <h4 className="text-gold font-bold mb-1">Como Usar</h4>
                  <p className="text-sm text-muted-foreground">Ingerir 1 cápsula ao dia.</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4">
                   <h4 className="text-gold font-bold mb-1">Embalagem</h4>
                   <p className="text-sm text-muted-foreground">Contém 60 cápsulas (2 meses).</p>
                </div>
              </div>

              <ul className="space-y-4">
                {[
                  "Biotina (45µg) - 150% do VD",
                  "L-Cisteína (100mg)",
                  "Metilsulfonilmetano (150mg)",
                  "Zinco (25mg) - 227% do VD",
                  "Selênio e Vitaminas do Complexo B"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-lg">
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                      <Check className="w-4 h-4" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="p-6 bg-gold/10 rounded-xl border border-gold/20 mt-8">
                <p className="text-sm text-gold font-medium">
                  Não contém glúten. Zero açúcares. Fórmula concentrada.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section (Social Proof) */}
      <section className="py-24 bg-card/50 border-y border-border/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Quem usa, recomenda</h2>
            <p className="text-muted-foreground text-lg">
              Histórias reais de quem transformou a saúde dos cabelos com Tricorium®.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Mariana S.",
                role: "Cliente Verificada",
                text: "Senti a diferença na textura do meu cabelo em menos de 30 dias. Ele está mais encorpado e brilhante. Recomendo muito!",
                stars: 5
              },
              {
                name: "Carlos E.",
                role: "Cliente Verificado",
                text: "A queda diminuiu drasticamente. Já tinha tentado outros suplementos, mas esse foi o único que realmente entregou resultado.",
                stars: 5
              },
              {
                name: "Fernanda L.",
                role: "Cliente Verificada",
                text: "Amei! Além do cabelo, minhas unhas estão super fortes. O atendimento no WhatsApp também foi excelente.",
                stars: 5
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-background border border-border hover:border-gold/30 transition-all shadow-sm"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(item.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-muted-foreground italic mb-6">"{item.text}"</p>
                <div>
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <span className="text-xs text-green-500 font-medium flex items-center gap-1">
                    <Check className="w-3 h-3" /> {item.role}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="ofertas" className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Escolha seu Tratamento</h2>
            <p className="text-muted-foreground text-lg">
              Invista na saúde do seu cabelo com condições exclusivas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* 1 Unit */}
            <div className="relative p-8 rounded-2xl bg-background border border-border hover:border-gold/30 transition-all group">
              <h3 className="text-2xl font-serif font-bold mb-2">Tratamento Inicial</h3>
              <p className="text-muted-foreground mb-6">1 Pote (60 cápsulas)</p>
              <div className="mb-6">
                <span className="text-sm text-muted-foreground line-through">De R$ 149,90</span>
                <div className="text-4xl font-bold text-white mt-1">R$ 119,00</div>
              </div>
              <a href="/checkout?plan=1">
                <Button className="w-full bg-secondary hover:bg-gold hover:text-background text-white font-bold h-12 transition-colors">
                  Comprar 1 Unidade
                </Button>
              </a>
            </div>

            {/* 2 Units - Featured */}
            <div className="relative p-8 rounded-2xl bg-background border border-gold shadow-2xl shadow-gold/10 transform scale-105 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-background px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                Mais Vendido
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2 text-gold">Tratamento Essencial</h3>
              <p className="text-muted-foreground mb-6">2 Potes (120 cápsulas)</p>
              <div className="mb-6">
                <span className="text-sm text-muted-foreground line-through">De R$ 238,00</span>
                <div className="text-5xl font-bold text-white mt-1">R$ 197,00</div>
                <p className="text-gold text-sm mt-2 font-bold">Economize R$ 41,00</p>
              </div>
              <a href="/checkout?plan=2">
                <Button className="w-full bg-gold hover:bg-gold/90 text-background font-bold h-14 text-lg">
                  Comprar 2 Unidades
                </Button>
              </a>
            </div>

            {/* 3 Units */}
            <div className="relative p-8 rounded-2xl bg-background border border-border hover:border-gold/30 transition-all group">
              <h3 className="text-2xl font-serif font-bold mb-2">Tratamento Completo</h3>
              <p className="text-muted-foreground mb-6">3 Potes (180 cápsulas)</p>
              <div className="mb-6">
                <span className="text-sm text-muted-foreground line-through">De R$ 357,00</span>
                <div className="text-4xl font-bold text-white mt-1">R$ 279,00</div>
                <p className="text-green-500 text-sm mt-2 font-bold">Melhor Custo-Benefício</p>
              </div>
              <a href="/checkout?plan=3">
                <Button className="w-full bg-secondary hover:bg-gold hover:text-background text-white font-bold h-12 transition-colors">
                  Comprar 3 Unidades
                </Button>
              </a>
            </div>
          </div>
          
          <div className="mt-12 text-center text-sm text-muted-foreground">
            <p>Frete calculado no checkout • Pagamento seguro via Cartão ou Pix</p>
          </div>
        </div>
      </section>

      {/* Policies Section */}
      <section id="faq" className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-serif font-bold mb-12 text-center">Política de Troca e Devolução</h2>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            <AccordionItem value="item-1" className="border border-border rounded-lg px-6 bg-card/50">
              <AccordionTrigger className="text-lg font-medium hover:text-gold">1️⃣ Direito de Arrependimento</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Conforme o artigo 49 do Código de Defesa do Consumidor, o cliente pode solicitar a devolução do produto no prazo de até 7 (sete) dias corridos após o recebimento.
                <ul className="list-disc list-inside mt-4 space-y-2">
                  <li>O produto deve estar lacrado.</li>
                  <li>Não pode apresentar indícios de uso.</li>
                  <li>Deve estar na embalagem original e acompanhar nota fiscal.</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border border-border rounded-lg px-6 bg-card/50">
              <AccordionTrigger className="text-lg font-medium hover:text-gold">2️⃣ Produto com Defeito</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Caso o produto apresente defeito de fabricação, o cliente poderá solicitar a troca no prazo de até 30 dias corridos a partir do recebimento.
                <p className="mt-2">Envie foto do produto e número do pedido. Após análise, poderá ser realizada troca por novo produto ou reembolso.</p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border border-border rounded-lg px-6 bg-card/50">
              <AccordionTrigger className="text-lg font-medium hover:text-gold">3️⃣ Produto Violado ou Aberto</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Por se tratar de suplemento alimentar, não realizamos troca ou devolução de produtos abertos ou violados, exceto em caso de defeito comprovado. Essa medida é necessária por questões sanitárias e de segurança do consumidor.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border border-border rounded-lg px-6 bg-card/50">
              <AccordionTrigger className="text-lg font-medium hover:text-gold">4️⃣ Prazos e Custos</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                <div className="space-y-4">
                  <div>
                    <strong className="text-white">Reembolso:</strong>
                    <ul className="list-disc list-inside mt-2">
                      <li>Cartão de crédito: estorno em até 7 dias úteis.</li>
                      <li>Pix ou boleto: reembolso em até 5 dias úteis.</li>
                    </ul>
                  </div>
                  <div>
                    <strong className="text-white">Envio:</strong>
                    <p className="mt-1">Em caso de arrependimento (7 dias), o frete é por nossa conta. Erros de endereço podem gerar cobrança de reenvio.</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="mb-6">
                 <img src={logoFooter} alt="TRICORIUM Logo" className="h-16 w-auto opacity-90" />
              </div>
              <p className="text-muted-foreground max-w-xs">
                Sua dose diária de autoestima. Tecnologia e nutrição para cabelos mais fortes e saudáveis.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Links Rápidos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#beneficios" className="hover:text-gold">Benefícios</a></li>
                <li><a href="#formula" className="hover:text-gold">Fórmula</a></li>
                <li><a href="#ofertas" className="hover:text-gold">Comprar</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Contato</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Tempo de resposta: até 2 dias úteis</li>
                <li>WhatsApp: (19) 99781-3636</li>
                <li>sac@tricorium.com.br</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border/50 py-8 mb-4">
             <div className="max-w-4xl mx-auto text-center space-y-4">
                <p className="text-xs text-muted-foreground/60 leading-relaxed">
                  <strong>AVISO LEGAL:</strong> Este produto é um suplemento alimentar, não é um medicamento. Não excede a recomendação diária de consumo indicada na embalagem. Mantenha fora do alcance de crianças. Este produto não deve ser consumido por gestantes, lactantes e crianças. Isento de registro conforme RDC 240/2018.
                </p>
                <div className="flex justify-center gap-6 text-xs text-muted-foreground">
                  <a href="#" className="hover:text-gold">Política de Privacidade</a>
                  <a href="#" className="hover:text-gold">Termos de Uso</a>
                  <a href="#" className="hover:text-gold">Trocas e Devoluções</a>
                  <a href="/admin" className="hover:text-gold">Meus Pedidos</a>
                </div>
             </div>
          </div>

          <div className="pt-4 border-t border-border/20 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Tricorium. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
