import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getClients, addClient, updateClient, getSettings, addActivity } from "@/lib/db";

export const dynamic = "force-dynamic";

interface OnboardingBody {
  sessionId: string;
  businessName: string;
  industry: string;
  targetIndustry: string;
  targetLocation: string;
  targetCompanySize: string;
  targetJobTitles: string[];
  offer: string;
  website: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as OnboardingBody;

    const {
      sessionId,
      businessName,
      industry,
      targetIndustry,
      targetLocation,
      targetCompanySize,
      targetJobTitles,
      offer,
      website,
    } = body;

    if (!sessionId) {
      return NextResponse.json(
        { error: "sessionId is required" },
        { status: 400 }
      );
    }

    if (!businessName) {
      return NextResponse.json(
        { error: "businessName is required" },
        { status: 400 }
      );
    }

    // Retrieve the Stripe checkout session to get the customer ID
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

    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const customerId = session.customer as string;
    const subscriptionId = session.subscription as string;
    const email = session.customer_details?.email ?? "";

    // Look for existing client created by webhook
    const clients = await getClients();
    const existingClient = clients.find(
      (c) => c.stripeCustomerId === customerId
    );

    // MAX_CLIENTS check
    const settings = await getSettings();
    const activeCount = clients.filter(
      (c) => c.status === "active" || c.status === "onboarding"
    ).length;
    const isAtCapacity = activeCount >= settings.maxClients && !existingClient;

    const businessDetails = {
      businessName,
      industry,
      targetIndustry,
      targetLocation,
      targetCompanySize,
      targetJobTitles: targetJobTitles || [],
      offer: offer || "",
      website: website || "",
      status: isAtCapacity ? ("waitlisted" as const) : ("active" as const),
    };

    let clientId: string;

    if (existingClient) {
      // Update the existing client (created by webhook) with business details
      await updateClient(existingClient.id, businessDetails);
      clientId = existingClient.id;
    } else {
      // Webhook hasn't fired yet -- create the client now
      const newClient = await addClient({
        email,
        stripeCustomerId: customerId,
        stripeSubscriptionId: subscriptionId,
        ...businessDetails,
      });
      clientId = newClient.id;
    }

    // Log activity
    await addActivity({
      type: isAtCapacity ? "client_waitlisted" : "client_joined",
      clientId,
      message: isAtCapacity
        ? `${businessName} waitlisted (capacity ${settings.maxClients} reached)`
        : `${businessName} completed onboarding and activated`,
    });

    return NextResponse.json({ success: true, clientId, waitlisted: isAtCapacity }, { status: 200 });
  } catch (error) {
    console.error("[Onboarding] Error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
