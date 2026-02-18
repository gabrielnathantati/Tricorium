import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Check, Shield, Lock, CreditCard, QrCode, ArrowLeft, Barcode } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

// Import bottle image for summary
import bottleFront from "@assets/IMG_5742_1771278712453.png";

// Schema for validation
const formSchema = z.object({
  email: z.string().email({ message: "Email inválido" }),
  firstName: z.string().min(2, { message: "Nome muito curto" }),
  lastName: z.string().min(2, { message: "Sobrenome muito curto" }),
  cpf: z.string().min(11, { message: "CPF inválido" }), // Simple length check
  phone: z.string().min(10, { message: "Telefone inválido" }),
  
  cep: z.string().min(8, { message: "CEP inválido" }),
  address: z.string().min(5, { message: "Endereço obrigatório" }),
  number: z.string().min(1, { message: "Número obrigatório" }),
  complement: z.string().optional(),
  city: z.string().min(2, { message: "Cidade obrigatória" }),
  state: z.string().length(2, { message: "UF inválida" }),
  
  paymentMethod: z.enum(["credit_card", "pix", "boleto"]),
  
  // Credit Card fields (conditional in real app, simplified here)
  ccNumber: z.string().optional(),
  ccName: z.string().optional(),
  ccExpiry: z.string().optional(),
  ccCvc: z.string().optional(),
});

type PlanType = {
  id: string;
  name: string;
  quantity: number;
  price: number;
  originalPrice: number;
  image: string;
};

const PLANS: Record<string, PlanType> = {
  "1": {
    id: "1",
    name: "Tratamento Inicial",
    quantity: 1,
    price: 119.00,
    originalPrice: 149.90,
    image: bottleFront,
  },
  "2": {
    id: "2",
    name: "Tratamento Essencial",
    quantity: 2,
    price: 197.00,
    originalPrice: 238.00,
    image: bottleFront,
  },
  "3": {
    id: "3",
    name: "Tratamento Completo",
    quantity: 3,
    price: 279.00,
    originalPrice: 357.00,
    image: bottleFront,
  }
};

export default function CheckoutPage() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Parse query params manually since wouter doesn't have a built-in hook for it
  const searchParams = new URLSearchParams(window.location.search);
  const planId = searchParams.get("plan") || "2"; // Default to plan 2
  
  const [selectedPlan, setSelectedPlan] = useState<PlanType>(PLANS[planId] || PLANS["2"]);
  const [step, setStep] = useState(1); // For potentially multi-step, though we'll do single page for now
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      paymentMethod: "credit_card",
    },
  });

  const paymentMethod = form.watch("paymentMethod");

  useEffect(() => {
    // Update plan if URL changes (simplified)
    if (PLANS[planId]) {
      setSelectedPlan(PLANS[planId]);
    }
  }, [planId]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const response = await apiRequest("POST", "/api/checkout", {
        planId: selectedPlan.id,
        paymentMethod: values.paymentMethod,
        customer: {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          cpf: values.cpf,
          phone: values.phone,
        },
        shipping: {
          cep: values.cep,
          address: values.address,
          number: values.number,
          complement: values.complement,
          city: values.city,
          state: values.state,
        },
      });

      const order = await response.json();

      toast({
        title: "Pedido criado no WooCommerce!",
        description: `Obrigado, ${values.firstName}. Pedido #${order.number || order.id} recebido com sucesso.`,
      });

      setTimeout(() => {
        setLocation("/");
      }, 3000);
    } catch (error) {
      toast({
        title: "Não foi possível concluir o pedido",
        description: error instanceof Error ? error.message : "Confira as configurações do WordPress/WooCommerce.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setLocation("/")} className="hover:bg-gold/10 hover:text-gold">
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="text-xl font-serif font-bold text-gold tracking-wider">TRICORIUM®</div>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-green-500 bg-green-500/10 px-3 py-1 rounded-full">
            <Lock className="w-3 h-3" />
            Checkout Seguro
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Form Column */}
          <div className="lg:col-span-2 space-y-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                
                {/* 1. Contact Info */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-card border border-border rounded-xl p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-gold text-background flex items-center justify-center font-bold">1</div>
                    <h2 className="text-xl font-bold font-serif text-white">Dados Pessoais</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="seu@email.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome</FormLabel>
                          <FormControl>
                            <Input placeholder="Primeiro nome" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sobrenome</FormLabel>
                          <FormControl>
                            <Input placeholder="Sobrenome" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="cpf"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>CPF</FormLabel>
                          <FormControl>
                            <Input placeholder="000.000.000-00" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Telefone / WhatsApp</FormLabel>
                          <FormControl>
                            <Input placeholder="(00) 00000-0000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </motion.div>

                {/* 2. Shipping Address */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-gold text-background flex items-center justify-center font-bold">2</div>
                    <h2 className="text-xl font-bold font-serif text-white">Endereço de Entrega</h2>
                  </div>

                  <div className="grid md:grid-cols-6 gap-4">
                    <FormField
                      control={form.control}
                      name="cep"
                      render={({ field }) => (
                        <FormItem className="col-span-2">
                          <FormLabel>CEP</FormLabel>
                          <FormControl>
                            <Input placeholder="00000-000" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <div className="col-span-4 flex items-end pb-2">
                        <a href="#" className="text-xs text-gold underline hover:text-white">Não sei meu CEP</a>
                     </div>

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem className="col-span-4">
                          <FormLabel>Endereço</FormLabel>
                          <FormControl>
                            <Input placeholder="Rua, Avenida..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="number"
                      render={({ field }) => (
                        <FormItem className="col-span-2">
                          <FormLabel>Número</FormLabel>
                          <FormControl>
                            <Input placeholder="123" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="complement"
                      render={({ field }) => (
                        <FormItem className="col-span-3">
                          <FormLabel>Complemento (Opcional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Apto, Bloco..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem className="col-span-2">
                          <FormLabel>Cidade</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="state"
                      render={({ field }) => (
                        <FormItem className="col-span-1">
                          <FormLabel>UF</FormLabel>
                          <FormControl>
                            <Input placeholder="SP" maxLength={2} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </motion.div>

                {/* 3. Payment */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-card border border-border rounded-xl p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-gold text-background flex items-center justify-center font-bold">3</div>
                    <h2 className="text-xl font-bold font-serif text-white">Pagamento</h2>
                  </div>

                  <FormField
                    control={form.control}
                    name="paymentMethod"
                    render={({ field }) => (
                      <FormItem className="space-y-4">
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-2 gap-4"
                          >
                            <div>
                              <RadioGroupItem value="credit_card" id="cc" className="peer sr-only" />
                              <Label
                                htmlFor="cc"
                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-gold [&:has([data-state=checked])]:border-gold cursor-pointer transition-all"
                              >
                                <CreditCard className="mb-3 h-6 w-6" />
                                Cartão de Crédito
                              </Label>
                            </div>
                            <div>
                              <RadioGroupItem value="pix" id="pix" className="peer sr-only" />
                              <Label
                                htmlFor="pix"
                                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-gold [&:has([data-state=checked])]:border-gold cursor-pointer transition-all"
                              >
                                <QrCode className="mb-3 h-6 w-6" />
                                PIX (5% OFF)
                              </Label>
                            </div>
                            <div className="col-span-2">
                              <RadioGroupItem value="boleto" id="boleto" className="peer sr-only" />
                              <Label
                                htmlFor="boleto"
                                className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-gold [&:has([data-state=checked])]:border-gold cursor-pointer transition-all"
                              >
                                <div className="flex items-center gap-3">
                                  <Barcode className="h-6 w-6" />
                                  <span>Boleto Bancário</span>
                                </div>
                              </Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {paymentMethod === "credit_card" && (
                     <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-top-2">
                       <FormField
                        control={form.control}
                        name="ccNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Número do Cartão</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Input placeholder="0000 0000 0000 0000" {...field} />
                                <div className="absolute right-3 top-2.5 flex gap-1">
                                    <div className="w-8 h-5 bg-white/20 rounded"></div>
                                    <div className="w-8 h-5 bg-white/20 rounded"></div>
                                </div>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="grid grid-cols-2 gap-4">
                         <FormField
                          control={form.control}
                          name="ccExpiry"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Validade</FormLabel>
                              <FormControl>
                                <Input placeholder="MM/AA" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                         <FormField
                          control={form.control}
                          name="ccCvc"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>CVC</FormLabel>
                              <FormControl>
                                <Input placeholder="123" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                       <FormField
                        control={form.control}
                        name="ccName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nome Impresso no Cartão</FormLabel>
                            <FormControl>
                              <Input placeholder="Como está no cartão" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                     </div>
                  )}

                   {paymentMethod === "pix" && (
                    <div className="mt-6 p-4 bg-gold/10 rounded-lg border border-gold/20 text-center animate-in fade-in slide-in-from-top-2">
                      <p className="text-sm text-gold font-bold mb-2">Desconto de 5% aplicado!</p>
                      <p className="text-xs text-muted-foreground">O código Pix será gerado após finalizar o pedido.</p>
                    </div>
                  )}

                  {paymentMethod === "boleto" && (
                    <div className="mt-6 p-4 bg-card rounded-lg border border-border text-center animate-in fade-in slide-in-from-top-2">
                      <p className="text-sm font-bold mb-2">Pagamento via Boleto</p>
                      <ul className="text-xs text-muted-foreground list-disc list-inside space-y-1">
                        <li>Vencimento em 3 dias úteis.</li>
                        <li>Pode levar até 72h para compensar.</li>
                        <li>O boleto será gerado na próxima tela.</li>
                      </ul>
                    </div>
                  )}
                </motion.div>

                <Button type="submit" size="lg" className="w-full h-16 text-lg font-bold bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-900/20">
                   FINALIZAR COMPRA
                </Button>
                
                <div className="flex justify-center items-center gap-4 text-muted-foreground opacity-60">
                   <Shield className="w-5 h-5" />
                   <span className="text-xs">Compra 100% Segura. Seus dados estão protegidos.</span>
                </div>

              </form>
            </Form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
             <div className="sticky top-24 bg-card border border-border rounded-xl p-6 shadow-xl">
               <h3 className="text-lg font-serif font-bold mb-4 border-b border-border pb-4">Resumo do Pedido</h3>
               
               <div className="flex gap-4 mb-6">
                 <div className="w-20 h-20 bg-background rounded-lg border border-border flex items-center justify-center p-2 relative">
                   <img src={selectedPlan.image} alt={selectedPlan.name} className="w-full h-full object-contain" />
                   <div className="absolute -top-2 -right-2 w-6 h-6 bg-gold text-background rounded-full flex items-center justify-center text-xs font-bold">
                     {selectedPlan.quantity}
                   </div>
                 </div>
                 <div>
                   <h4 className="font-bold text-white">{selectedPlan.name}</h4>
                   <p className="text-sm text-muted-foreground">{selectedPlan.quantity}x Tricorium® Hair</p>
                 </div>
               </div>
               
               <div className="space-y-3 text-sm border-t border-border pt-4">
                 <div className="flex justify-between">
                   <span className="text-muted-foreground">Subtotal</span>
                   <span>R$ {selectedPlan.originalPrice.toFixed(2)}</span>
                 </div>
                  <div className="flex justify-between text-green-500">
                   <span>Desconto</span>
                   <span>- R$ {(selectedPlan.originalPrice - selectedPlan.price).toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between">
                   <span className="text-muted-foreground">Frete</span>
                   <span className="text-green-500 font-medium">Grátis</span>
                 </div>
               </div>

                <div className="border-t border-border mt-4 pt-4">
                  <div className="flex justify-between items-end">
                     <span className="font-bold text-lg">Total</span>
                     <div className="text-right">
                       <span className="block text-xs text-muted-foreground line-through">R$ {selectedPlan.originalPrice.toFixed(2)}</span>
                       <span className="text-2xl font-bold text-gold">R$ {selectedPlan.price.toFixed(2)}</span>
                     </div>
                  </div>
                  <div className="text-right text-xs text-muted-foreground mt-1">
                    ou em até 12x no cartão
                  </div>
                </div>
                
                <div className="mt-6 bg-background/50 rounded-lg p-3 text-xs text-muted-foreground flex items-start gap-2">
                   <Check className="w-4 h-4 text-green-500 shrink-0" />
                   <p>Garantia de 30 dias: Satisfação garantida ou seu dinheiro de volta.</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
