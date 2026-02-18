import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Check, Building2, TrendingUp, Users, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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

// Import assets
import bottleSide from "@assets/side_1771299653277.png";

const formSchema = z.object({
  name: z.string().min(2, { message: "Nome obrigatório" }),
  email: z.string().email({ message: "Email inválido" }),
  phone: z.string().min(10, { message: "Telefone inválido" }),
  businessName: z.string().min(2, { message: "Nome do estabelecimento obrigatório" }),
  city: z.string().min(2, { message: "Cidade obrigatória" }),
  message: z.string().optional(),
});

export default function PartnersPage() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await apiRequest("POST", "/api/partners", values);
      toast({
        title: "Solicitação enviada!",
        description: "Recebemos seu cadastro e vamos entrar em contato pelo WhatsApp comercial.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Falha ao enviar cadastro",
        description: error instanceof Error ? error.message : "Tente novamente em alguns instantes.",
        variant: "destructive",
      });
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      {/* Navigation (Simple) */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <a href="/" className="text-2xl font-serif font-bold text-gold tracking-wider">TRICORIUM®</a>
          <a href="/" className="text-sm font-medium hover:text-gold">Voltar ao Site</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gold/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/10 text-gold text-xs font-bold tracking-widest uppercase">
                Para Profissionais
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
                Leve o melhor tratamento capilar para o seu <span className="text-gradient-gold">Salão ou Barbearia</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Torne-se um parceiro oficial Tricorium® e ofereça aos seus clientes a tecnologia mais avançada em nutrição capilar, com margens de lucro exclusivas para o seu negócio.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 pt-6">
                {[
                  { icon: TrendingUp, title: "Alta Rentabilidade", desc: "Margens exclusivas para revenda" },
                  { icon: Building2, title: "Ponto de Venda", desc: "Material de apoio e display" },
                  { icon: Users, title: "Fidelização", desc: "Resultados reais para seus clientes" },
                  { icon: Check, title: "Produto Premium", desc: "Qualidade garantida e aprovada" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center shrink-0 text-gold">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative lg:h-[600px] flex items-center justify-center">
               <div className="absolute inset-0 bg-gold/10 blur-[100px] rounded-full opacity-40" />
               <img 
                  src={bottleSide} 
                  alt="Tricorium Bottle" 
                  className="relative z-10 w-full max-w-md drop-shadow-2xl transform hover:scale-105 transition-transform duration-700"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-card border-t border-border" id="cadastro">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-background border border-border rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif font-bold mb-4">Seja um Parceiro</h2>
              <p className="text-muted-foreground">
                Preencha o formulário abaixo e nossa equipe comercial entrará em contato com condições especiais.
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome do Responsável</FormLabel>
                        <FormControl>
                          <Input placeholder="Seu nome" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="businessName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome do Estabelecimento</FormLabel>
                        <FormControl>
                          <Input placeholder="Salão / Barbearia" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Comercial</FormLabel>
                        <FormControl>
                          <Input placeholder="email@empresa.com" {...field} />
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
                        <FormLabel>WhatsApp</FormLabel>
                        <FormControl>
                          <Input placeholder="(00) 00000-0000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cidade / UF</FormLabel>
                      <FormControl>
                        <Input placeholder="São Paulo - SP" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mensagem (Opcional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Conte um pouco sobre seu negócio..." 
                          className="min-h-[100px]"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full bg-gold hover:bg-gold/90 text-background font-bold h-12">
                  Enviar Solicitação
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-8 border-t border-border text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} Tricorium. Todos os direitos reservados.</p>
          <p className="mt-2 text-xs opacity-60">Área exclusiva para cadastro de parceiros comerciais (B2B).</p>
        </div>
      </footer>
    </div>
  );
}
