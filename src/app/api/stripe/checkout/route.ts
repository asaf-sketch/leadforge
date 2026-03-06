import { NextResponse } from "next/server";
import Stripe from "stripe";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeSecretKey) {
      return NextResponse.json(
        { error: "Stripe is not configured" },
        { status: 500 }
      );
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2025-02-24.acacia",
    });

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const successUrl = `${appUrl}/onboarding?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = appUrl;

    // Use configured price ID, or create an ad-hoc price if not set
    let lineItems: Stripe.Checkout.SessionCreateParams.LineItem[];

    if (process.env.STRIPE_PRICE_ID) {
      lineItems = [
        {
          price: process.env.STRIPE_PRICE_ID,
          quantity: 1,
        },
      ];
    } else {
      // Ad-hoc price: $99/month launch price
      lineItems = [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "LeadForge - Launch Plan",
              description:
                "AI-powered B2B email outreach — 30 personalized emails/day. First month $99, then $499/mo.",
            },
            unit_amount: 9900, // $99.00 in cents (launch price)
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ];
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: lineItems,
      success_url: successUrl,
      cancel_url: cancelUrl,
      custom_text: {
        submit: {
          message: "This subscription automatically renews monthly until cancelled. You can cancel anytime by emailing hello@leadforge.ai. By subscribing you agree to our Terms of Service and Refund Policy.",
        },
      },
      consent_collection: {
        terms_of_service: "required",
      },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Failed to create checkout session" },
        { status: 500 }
      );
    }

    return NextResponse.redirect(session.url);
  } catch (error) {
    console.error("[Stripe Checkout] Error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
