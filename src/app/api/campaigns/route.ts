import { NextRequest, NextResponse } from "next/server";
import { getClients, getCampaigns, addCampaign } from "@/lib/db";

export const dynamic = "force-dynamic";

// ─── POST: Create a new campaign ────────────────────────────────────────────

interface CreateCampaignBody {
  clientId: string;
  name: string;
}

export async function POST(request: NextRequest) {
  try {
    const password = request.nextUrl.searchParams.get("password");
    const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
    if (password !== adminPassword) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as CreateCampaignBody;

    if (!body.clientId || !body.name) {
      return NextResponse.json(
        { error: "clientId and name are required" },
        { status: 400 }
      );
    }

    // Verify the client exists
    const clients = await getClients();
    const client = clients.find((c) => c.id === body.clientId);

    if (!client) {
      return NextResponse.json(
        { error: "Client not found" },
        { status: 404 }
      );
    }

    // Create campaign in Instantly (if configured)
    let instantlyId: string | null = null;
    try {
      // Dynamically import instantly to handle cases where the module isn't ready yet
      const { createCampaign: createInstantlyCampaign } = await import(
        "@/lib/instantly"
      );
      const senderEmail = process.env.LEADFORGE_SENDER_EMAIL || "outreach@leadforge.ai";
      const id = await createInstantlyCampaign(body.name, senderEmail);
      instantlyId = id ?? null;
    } catch (err) {
      // Instantly integration is optional -- log and continue
      console.warn(
        "[Campaigns] Instantly integration not available:",
        err instanceof Error ? err.message : err
      );
    }

    // Save campaign to local DB
    const campaign = await addCampaign({
      clientId: body.clientId,
      name: body.name,
      status: "draft",
    });

    return NextResponse.json(
      {
        campaign,
        instantlyId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[Campaigns POST] Error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// ─── GET: List campaigns ────────────────────────────────────────────────────

export async function GET(request: NextRequest) {
  try {
    const password = request.nextUrl.searchParams.get("password");
    const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
    if (password !== adminPassword) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const clientId = searchParams.get("clientId") ?? undefined;

    const campaigns = await getCampaigns(clientId);

    return NextResponse.json({ campaigns }, { status: 200 });
  } catch (error) {
    console.error("[Campaigns GET] Error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
