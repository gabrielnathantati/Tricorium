import { Buffer } from "node:buffer";

export type CheckoutCustomer = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cpf: string;
};

export type CheckoutAddress = {
  address: string;
  number: string;
  complement?: string;
  city: string;
  state: string;
  cep: string;
};

export type CheckoutOrderRequest = {
  planId: "1" | "2" | "3";
  paymentMethod: "pix" | "credit_card" | "boleto";
  customer: CheckoutCustomer;
  shipping: CheckoutAddress;
};

type WooLineItem = {
  product_id: number;
  quantity: number;
};

type WooOrderResponse = {
  id: number;
  status: string;
  number: string;
  total: string;
  payment_method: string;
  date_created: string;
};

const PLAN_MAP: Record<CheckoutOrderRequest["planId"], { quantity: number; envKey: string }> = {
  "1": { quantity: 1, envKey: "WC_PRODUCT_ID_1" },
  "2": { quantity: 2, envKey: "WC_PRODUCT_ID_2" },
  "3": { quantity: 3, envKey: "WC_PRODUCT_ID_3" },
};

function normalizeUrl(input: string): string {
  return input.replace(/\/$/, "");
}

function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export class WordPressWooService {
  private baseUrl: string;
  private wcKey: string;
  private wcSecret: string;

  constructor() {
    this.baseUrl = normalizeUrl(getRequiredEnv("WORDPRESS_URL"));
    this.wcKey = getRequiredEnv("WC_CONSUMER_KEY");
    this.wcSecret = getRequiredEnv("WC_CONSUMER_SECRET");
  }

  private get wcApiBase() {
    return `${this.baseUrl}/wp-json/wc/v3`;
  }

  private get wcAuthHeader() {
    const token = Buffer.from(`${this.wcKey}:${this.wcSecret}`).toString("base64");
    return `Basic ${token}`;
  }

  private async wcRequest<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${this.wcApiBase}${path}`, {
      ...init,
      headers: {
        Authorization: this.wcAuthHeader,
        "Content-Type": "application/json",
        ...(init?.headers || {}),
      },
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`WooCommerce API error ${response.status}: ${body}`);
    }

    return (await response.json()) as T;
  }

  async createOrder(data: CheckoutOrderRequest): Promise<WooOrderResponse> {
    const plan = PLAN_MAP[data.planId];
    const configuredProductId = process.env[plan.envKey];

    if (!configuredProductId) {
      throw new Error(`Configure ${plan.envKey} with the WooCommerce product id`);
    }

    const productId = Number(configuredProductId);
    if (Number.isNaN(productId)) {
      throw new Error(`${plan.envKey} must be a valid number`);
    }

    const lineItems: WooLineItem[] = [
      {
        product_id: productId,
        quantity: plan.quantity,
      },
    ];

    const payload = {
      payment_method: data.paymentMethod,
      payment_method_title: data.paymentMethod === "pix" ? "Pix" : data.paymentMethod === "boleto" ? "Boleto" : "Cartão de crédito",
      set_paid: false,
      customer_note: `CPF: ${data.customer.cpf}`,
      billing: {
        first_name: data.customer.firstName,
        last_name: data.customer.lastName,
        address_1: `${data.shipping.address}, ${data.shipping.number}`,
        address_2: data.shipping.complement || "",
        city: data.shipping.city,
        state: data.shipping.state,
        postcode: data.shipping.cep,
        country: "BR",
        email: data.customer.email,
        phone: data.customer.phone,
      },
      shipping: {
        first_name: data.customer.firstName,
        last_name: data.customer.lastName,
        address_1: `${data.shipping.address}, ${data.shipping.number}`,
        address_2: data.shipping.complement || "",
        city: data.shipping.city,
        state: data.shipping.state,
        postcode: data.shipping.cep,
        country: "BR",
      },
      line_items: lineItems,
      meta_data: [
        { key: "tricorium_plan", value: data.planId },
        { key: "customer_cpf", value: data.customer.cpf },
      ],
    };

    return this.wcRequest<WooOrderResponse>("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  async getAdminSummary() {
    const [orders, products] = await Promise.all([
      this.wcRequest<Array<{ id: number; status: string; total: string }>>("/orders?per_page=20"),
      this.wcRequest<Array<{ id: number; stock_status: string }>>("/products?per_page=50"),
    ]);

    const grossSales = orders.reduce((acc, order) => acc + Number(order.total || 0), 0);
    const pendingOrders = orders.filter((order) => ["pending", "on-hold", "processing"].includes(order.status)).length;
    const lowStock = products.filter((product) => product.stock_status === "onbackorder").length;

    return {
      grossSales,
      orderCount: orders.length,
      pendingOrders,
      lowStock,
      lastOrders: orders.slice(0, 5),
    };
  }

  async submitPartnerLead(lead: {
    name: string;
    email: string;
    phone: string;
    businessName: string;
    city: string;
    message?: string;
  }) {
    const webhook = process.env.WORDPRESS_PARTNER_WEBHOOK_URL;

    if (!webhook) {
      return {
        delivered: false,
        reason: "WORDPRESS_PARTNER_WEBHOOK_URL is not configured",
      };
    }

    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "tricorium-frontend",
        ...lead,
        createdAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Partner webhook error ${response.status}: ${body}`);
    }

    return {
      delivered: true,
    };
  }
}
