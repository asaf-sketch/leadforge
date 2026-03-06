import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getClients } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const password = request.nextUrl.searchParams.get("password");
  const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
  if (password !== adminPassword) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const clients = await getClients();
    const client = clients.find((c) => c.id === id);
    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecretKey || !client.stripeCustomerId) {
      // Return demo data if Stripe not configured or no customer ID
      return NextResponse.json({
        subscription: {
          status: client.status === "active" ? "active" : client.status,
          plan: "$499/month",
          currentPeriodStart: client.createdAt,
          currentPeriodEnd: null,
          cancelAtPeriodEnd: false,
        },
        invoices: [],
        totalPaid: 0,
      });
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2025-02-24.acacia",
    });

    // Fetch subscription details
    let subscription = null;
    if (client.stripeSubscriptionId) {
      try {
        const sub = await stripe.subscriptions.retrieve(client.stripeSubscriptionId);
        subscription = {
          status: sub.status,
          plan: sub.items.data[0]
            ? `$${(sub.items.data[0].price.unit_amount! / 100).toFixed(0)}/month`
            : "$499/month",
          currentPeriodStart: new Date(sub.current_period_start * 1000).toISOString(),
          currentPeriodEnd: new Date(sub.current_period_end * 1000).toISOString(),
          cancelAtPeriodEnd: sub.cancel_at_period_end,
        };
      } catch {
        // Subscription may not exist in test/demo mode
        subscription = {
          status: client.status === "active" ? "active" : client.status,
          plan: "$499/month",
          currentPeriodStart: client.createdAt,
          currentPeriodEnd: null,
          cancelAtPeriodEnd: false,
        };
      }
    }

    // Fetch invoices
    let invoices: {
      id: string;
      number: string | null;
      date: string;
      amount: number;
      status: string;
      pdfUrl: string | null;
      hostedUrl: string | null;
    }[] = [];
    let totalPaid = 0;

    try {
      const stripeInvoices = await stripe.invoices.list({
        customer: client.stripeCustomerId,
        limit: 24,
      });

      invoices = stripeInvoices.data.map((inv) => ({
        id: inv.id,
        number: inv.number,
        date: new Date(inv.created * 1000).toISOString(),
        amount: (inv.amount_paid || 0) / 100,
        status: inv.status || "unknown",
        pdfUrl: inv.invoice_pdf || null,
        hostedUrl: inv.hosted_invoice_url || null,
      }));

      totalPaid = invoices
        .filter((inv) => inv.status === "paid")
        .reduce((sum, inv) => sum + inv.amount, 0);
    } catch {
      // Invoices may not exist in test/demo mode
    }

    return NextResponse.json({
      subscription: subscription || {
        status: client.status,
        plan: "$499/month",
        currentPeriodStart: client.createdAt,
        currentPeriodEnd: null,
        cancelAtPeriodEnd: false,
      },
      invoices,
      totalPaid,
    });
  } catch (error) {
    console.error("Billing API error:", error);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
