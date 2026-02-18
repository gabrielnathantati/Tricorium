import type { Express } from "express";
import { type Server } from "http";
import { z } from "zod";
import { WordPressWooService } from "./wordpress";

const checkoutSchema = z.object({
  planId: z.enum(["1", "2", "3"]),
  paymentMethod: z.enum(["credit_card", "pix", "boleto"]),
  customer: z.object({
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    email: z.string().email(),
    cpf: z.string().min(11),
    phone: z.string().min(10),
  }),
  shipping: z.object({
    cep: z.string().min(8),
    address: z.string().min(3),
    number: z.string().min(1),
    complement: z.string().optional(),
    city: z.string().min(2),
    state: z.string().length(2),
  }),
});

const partnerLeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  businessName: z.string().min(2),
  city: z.string().min(2),
  message: z.string().optional(),
});

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/checkout", async (req, res) => {
    try {
      const payload = checkoutSchema.parse(req.body);
      const wp = new WordPressWooService();
      const order = await wp.createOrder(payload);

      res.status(201).json({
        id: order.id,
        number: order.number,
        status: order.status,
        total: order.total,
        paymentMethod: order.payment_method,
        createdAt: order.date_created,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao finalizar compra";
      res.status(400).json({ message });
    }
  });

  app.post("/api/partners", async (req, res) => {
    try {
      const payload = partnerLeadSchema.parse(req.body);
      const wp = new WordPressWooService();
      const delivery = await wp.submitPartnerLead(payload);

      res.status(201).json({
        success: true,
        delivery,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao enviar lead de parceiro";
      res.status(400).json({ message });
    }
  });

  app.get("/api/admin/summary", async (_req, res) => {
    try {
      const wp = new WordPressWooService();
      const summary = await wp.getAdminSummary();
      res.json(summary);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Erro ao buscar painel";
      res.status(400).json({ message });
    }
  });

  return httpServer;
}
