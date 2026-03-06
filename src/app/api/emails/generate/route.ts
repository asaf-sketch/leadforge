import { NextRequest, NextResponse } from "next/server";
import { getClients, getLeads } from "@/lib/db";
import { generateEmail } from "@/lib/claude";

export const dynamic = "force-dynamic";

interface GenerateEmailBody {
  leadId?: string;
  clientId?: string;
  recipientName?: string;
  recipientCompany?: string;
  senderBusiness?: string;
  senderOffer?: string;
}

export async function POST(request: NextRequest) {
  try {
    const password = request.nextUrl.searchParams.get("password");
    const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
    if (password !== adminPassword) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as GenerateEmailBody;

    let recipientName: string;
    let recipientCompany: string;
    let recipientJobTitle = "";
    let recipientIndustry = "";
    let senderBusinessName: string;
    let senderOffer: string;

    if (body.leadId && body.clientId) {
      // Look up lead and client from DB
      const [leads, clients] = await Promise.all([
        getLeads(body.clientId),
        getClients(),
      ]);

      const lead = leads.find((l) => l.id === body.leadId);
      if (!lead) {
        return NextResponse.json(
          { error: "Lead not found" },
          { status: 404 }
        );
      }

      const client = clients.find((c) => c.id === body.clientId);
      if (!client) {
        return NextResponse.json(
          { error: "Client not found" },
          { status: 404 }
        );
      }

      recipientName = lead.name;
      recipientCompany = lead.company;
      recipientJobTitle = lead.jobTitle;
      recipientIndustry = client.targetIndustry;
      senderBusinessName = client.businessName;
      senderOffer = client.offer;
    } else if (body.recipientName && body.recipientCompany && body.senderBusiness && body.senderOffer) {
      // Use directly provided details
      recipientName = body.recipientName;
      recipientCompany = body.recipientCompany;
      senderBusinessName = body.senderBusiness;
      senderOffer = body.senderOffer;
    } else {
      return NextResponse.json(
        {
          error:
            "Either leadId+clientId or recipientName+recipientCompany+senderBusiness+senderOffer are required",
        },
        { status: 400 }
      );
    }

    // Generate personalized email using Claude
    const result = await generateEmail({
      recipientName,
      recipientCompany,
      recipientJobTitle,
      recipientIndustry,
      senderBusinessName,
      senderOffer,
    });

    return NextResponse.json(
      {
        subject: result.subject,
        body: result.body,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Email Generate] Error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
