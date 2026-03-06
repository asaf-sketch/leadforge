import Stripe from "stripe";

function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("Missing STRIPE_SECRET_KEY environment variable");
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-02-24.acacia",
  });
}

// ─── Checkout ────────────────────────────────────────────────────────────────

export async function createCheckoutSession(
  successUrl: string,
  cancelUrl: string
): Promise<string> {
  const stripe = getStripe();
  const priceId = process.env.STRIPE_PRICE_ID;

  const lineItems = priceId
    ? [{ price: priceId, quantity: 1 }]
    : [{
        price_data: {
          currency: "usd",
          product_data: { name: "LeadForge — Campaign Management (Starter)" },
          unit_amount: 49900,
          recurring: { interval: "month" as const },
        },
        quantity: 1,
      }];

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: lineItems,
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  return session.url!;
}

// ─── Webhook handler ─────────────────────────────────────────────────────────

export interface WebhookResult {
  event: string;
  customerId?: string;
  subscriptionId?: string;
  email?: string;
}

export async function handleWebhook(
  body: string | Buffer,
  signature: string
): Promise<WebhookResult> {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;
  const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      return {
        event: "checkout.session.completed",
        customerId: session.customer as string,
        subscriptionId: session.subscription as string,
        email: session.customer_details?.email ?? undefined,
      };
    }

    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      return {
        event: "customer.subscription.deleted",
        customerId: subscription.customer as string,
        subscriptionId: subscription.id,
      };
    }

    default:
      return { event: event.type };
  }
}

export { getStripe };
