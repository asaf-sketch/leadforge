import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { addClient, getClients, updateClient, getSettings, addActivity } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!stripeSecretKey || !webhookSecret) {
      console.error("[Stripe Webhook] Missing STRIPE_SECRET_KEY or STRIPE_WEBHOOK_SECRET");
      return NextResponse.json(
        { error: "Stripe webhook is not configured" },
        { status: 500 }
      );
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2025-02-24.acacia",
    });

    // Read the raw body as text for signature verification
    const body = await request.text();
    const signature = request.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing stripe-signature header" },
        { status: 400 }
      );
    }

    // Verify the webhook signature
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Invalid signature";
      console.error("[Stripe Webhook] Signature verification failed:", message);
      return NextResponse.json(
        { error: `Webhook signature verification failed: ${message}` },
        { status: 400 }
      );
    }

    // Handle the event
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const customerId = session.customer as string;
        const subscriptionId = session.subscription as string;
        const email = session.customer_details?.email ?? "";

        console.log(
          `[Stripe Webhook] Checkout completed for customer: ${customerId}`
        );

        // Check for duplicate webhook (idempotency)
        const settings = await getSettings();
        const clients = await getClients();
        const existingClient = clients.find((c) => c.stripeCustomerId === customerId);
        if (existingClient) {
          console.log(`[Stripe Webhook] Client already exists for customer ${customerId}, skipping`);
          break;
        }

        // MAX_CLIENTS check
        const activeCount = clients.filter(
          (c) => c.status === "active" || c.status === "onboarding"
        ).length;
        const status = activeCount >= settings.maxClients ? "waitlisted" : "onboarding";

        // Create a new client in the database
        const newClient = await addClient({
          email,
          businessName: "",
          industry: "",
          targetIndustry: "",
          targetLocation: "",
          targetCompanySize: "",
          targetJobTitles: [],
          offer: "",
          website: "",
          stripeCustomerId: customerId,
          stripeSubscriptionId: subscriptionId,
          status: status as "onboarding" | "waitlisted",
        });

        await addActivity({
          type: status === "waitlisted" ? "client_waitlisted" : "client_joined",
          clientId: newClient.id,
          message: status === "waitlisted"
            ? `New signup waitlisted (capacity ${settings.maxClients} reached)`
            : `New signup from ${email} (onboarding)`,
        });

        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;

        console.log(
          `[Stripe Webhook] Subscription deleted for customer: ${customerId}`
        );

        // Find and update the client's status to cancelled
        const clients = await getClients();
        const client = clients.find(
          (c) => c.stripeCustomerId === customerId
        );

        if (client) {
          await updateClient(client.id, { status: "cancelled" });
          await addActivity({
            type: "client_cancelled",
            clientId: client.id,
            message: `${client.businessName || client.email} cancelled subscription`,
          });
        } else {
          console.warn(
            `[Stripe Webhook] No client found for customer: ${customerId}`
          );
        }

        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;

        console.log(
          `[Stripe Webhook] Payment failed for customer: ${customerId}`
        );

        const allClients = await getClients();
        const failedClient = allClients.find(
          (c) => c.stripeCustomerId === customerId
        );

        if (failedClient) {
          await addActivity({
            type: "system",
            clientId: failedClient.id,
            message: `Payment failed for ${failedClient.businessName || failedClient.email}. Stripe will retry automatically.`,
            metadata: { invoiceId: invoice.id, attemptCount: invoice.attempt_count },
          });
        }

        break;
      }

      case "invoice.payment_succeeded": {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId = invoice.customer as string;

        console.log(
          `[Stripe Webhook] Payment succeeded for customer: ${customerId}`
        );

        const paidClients = await getClients();
        const paidClient = paidClients.find(
          (c) => c.stripeCustomerId === customerId
        );

        if (paidClient && paidClient.status === "paused") {
          // If was paused due to payment issue, could reactivate
          await addActivity({
            type: "system",
            clientId: paidClient.id,
            message: `Payment received from ${paidClient.businessName || paidClient.email} ($${((invoice.amount_paid || 0) / 100).toFixed(2)})`,
          });
        }

        break;
      }

      default:
        console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error("[Stripe Webhook] Error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
