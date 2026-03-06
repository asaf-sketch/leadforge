const BASE_URL = "https://api.instantly.ai/api/v1";

function getApiKey(): string {
  const key = process.env.INSTANTLY_API_KEY;
  if (!key) throw new Error("Missing INSTANTLY_API_KEY environment variable");
  return key;
}

// ─── Types ───────────────────────────────────────────────────────────────────

export interface LeadData {
  email: string;
  firstName: string;
  lastName: string;
  companyName: string;
  variables?: Record<string, string>;
}

export interface CampaignStats {
  campaign_id: string;
  campaign_name: string;
  total_leads: number;
  contacted: number;
  emails_sent: number;
  emails_read: number;
  replies: number;
  bounced: number;
}

export interface CampaignSummary {
  id: string;
  name: string;
  status: string;
  created_at: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function buildUrl(endpoint: string, extraParams?: Record<string, string>): string {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.set("api_key", getApiKey());
  if (extraParams) {
    for (const [key, value] of Object.entries(extraParams)) {
      url.searchParams.set(key, value);
    }
  }
  return url.toString();
}

async function apiRequest<T>(
  endpoint: string,
  options: {
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    body?: unknown;
    queryParams?: Record<string, string>;
  } = {}
): Promise<T> {
  const { method = "GET", body, queryParams } = options;
  const url = buildUrl(endpoint, queryParams);

  const fetchOptions: RequestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (body) {
    fetchOptions.body = JSON.stringify(body);
  }

  const response = await fetch(url, fetchOptions);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Instantly API error (${response.status}): ${errorText}`
    );
  }

  return response.json() as Promise<T>;
}

// ─── Add lead to campaign ────────────────────────────────────────────────────

export async function addLeadToCampaign(
  campaignId: string,
  lead: LeadData
): Promise<void> {
  await apiRequest("/lead/add", {
    method: "POST",
    body: {
      campaign_id: campaignId,
      email: lead.email,
      first_name: lead.firstName,
      last_name: lead.lastName,
      company_name: lead.companyName,
      custom_variables: lead.variables ?? {},
    },
  });
}

// ─── Create campaign ─────────────────────────────────────────────────────────

export async function createCampaign(
  name: string,
  senderEmail: string
): Promise<string> {
  const result = await apiRequest<{ id: string }>("/campaign/add", {
    method: "POST",
    body: {
      name,
      sender_email: senderEmail,
    },
  });

  return result.id;
}

// ─── Get campaign analytics ──────────────────────────────────────────────────

export async function getCampaignAnalytics(
  campaignId: string
): Promise<CampaignStats> {
  const result = await apiRequest<CampaignStats>("/analytics/campaign/summary", {
    method: "GET",
    queryParams: {
      campaign_id: campaignId,
    },
  });

  return result;
}

// ─── List all campaigns ──────────────────────────────────────────────────────

export async function listCampaigns(): Promise<CampaignSummary[]> {
  const result = await apiRequest<CampaignSummary[]>("/campaign/list", {
    method: "GET",
  });

  return result;
}
