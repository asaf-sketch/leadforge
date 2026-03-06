import { NextRequest, NextResponse } from "next/server";
import { getClients, addLeadsBulk } from "@/lib/db";
import { searchPeople } from "@/lib/apollo";

export const dynamic = "force-dynamic";

interface FindLeadsBody {
  clientId?: string;
  industry?: string;
  location?: string;
  companySize?: string;
  jobTitles?: string[];
  limit?: number;
}

export async function POST(request: NextRequest) {
  try {
    // Auth check
    const password = request.nextUrl.searchParams.get("password");
    const adminPassword = process.env.ADMIN_PASSWORD || "leadforge-admin-2026";
    if (password !== adminPassword) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as FindLeadsBody;

    let industry: string;
    let location: string;
    let companySize: string;
    let jobTitles: string[];
    let limit = body.limit || 25;
    let clientId = body.clientId;

    if (clientId) {
      // Look up the client's target criteria
      const clients = await getClients();
      const client = clients.find((c) => c.id === clientId);

      if (!client) {
        return NextResponse.json(
          { error: "Client not found" },
          { status: 404 }
        );
      }

      if (client.status !== "active") {
        return NextResponse.json(
          { error: `Client status is '${client.status}', must be 'active'` },
          { status: 400 }
        );
      }

      industry = client.targetIndustry;
      location = client.targetLocation;
      companySize = client.targetCompanySize;
      jobTitles = client.targetJobTitles;
    } else {
      // Use directly provided criteria
      if (!body.industry || !body.location || !body.companySize || !body.jobTitles) {
        return NextResponse.json(
          {
            error:
              "Either clientId or all of industry, location, companySize, jobTitles are required",
          },
          { status: 400 }
        );
      }

      industry = body.industry;
      location = body.location;
      companySize = body.companySize;
      jobTitles = body.jobTitles;
    }

    // Search Apollo for matching prospects
    const prospects = await searchPeople({
      industry,
      location,
      companySize,
      jobTitles,
      limit,
    });

    // Save all prospects in a single DB operation (avoids race conditions)
    const savedLeads = await addLeadsBulk(
      prospects.map((prospect) => ({
        clientId: clientId || "manual",
        name: prospect.name,
        email: prospect.email,
        company: prospect.company,
        jobTitle: prospect.jobTitle,
        status: "found" as const,
      }))
    );

    return NextResponse.json(
      {
        leads: savedLeads,
        total: savedLeads.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Leads Find] Error:", error);
    const message =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
