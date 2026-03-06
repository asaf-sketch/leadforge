/**
 * Prospect Provider Abstraction Layer
 *
 * Decouples LeadForge from any specific data provider (Apollo, Prospeo, Hunter, etc.).
 * To switch providers: set PROSPECT_PROVIDER env var and add the corresponding API key.
 *
 * Supported providers:
 *   - apollo (default) — requires APOLLO_API_KEY
 *   - prospeo — requires PROSPEO_API_KEY
 *   - hunter — requires HUNTER_API_KEY
 */

// ─── Shared types ────────────────────────────────────────────────────────────

export interface ProspectSearchParams {
  industry: string;
  location: string;
  companySize: string;
  jobTitles: string[];
  limit?: number;
}

export interface Prospect {
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  location: string;
  linkedinUrl: string;
  source: string; // which provider found this prospect
}

export interface ProspectProvider {
  name: string;
  search(params: ProspectSearchParams): Promise<Prospect[]>;
}

// ─── Apollo Provider ─────────────────────────────────────────────────────────

function mapCompanySize(size: string): string[] {
  const sizeMap: Record<string, string[]> = {
    "1-10": ["1,10"],
    "11-50": ["11,50"],
    "51-200": ["51,200"],
    "201-500": ["201,500"],
    "501-1000": ["501,1000"],
    "1001-5000": ["1001,5000"],
    "5001+": ["5001,10000"],
  };
  return sizeMap[size] ?? [size];
}

interface ApolloPersonResult {
  first_name?: string;
  last_name?: string;
  email?: string;
  organization?: { name?: string };
  title?: string;
  city?: string;
  state?: string;
  country?: string;
  linkedin_url?: string;
}

interface ApolloSearchResponse {
  people: ApolloPersonResult[];
  pagination: {
    page: number;
    per_page: number;
    total_entries: number;
    total_pages: number;
  };
}

const apolloProvider: ProspectProvider = {
  name: "apollo",
  async search(params: ProspectSearchParams): Promise<Prospect[]> {
    const key = process.env.APOLLO_API_KEY;
    if (!key) throw new Error("Missing APOLLO_API_KEY environment variable");

    const { industry, location, companySize, jobTitles, limit = 25 } = params;
    const allProspects: Prospect[] = [];
    let page = 1;
    const perPage = Math.min(limit, 100);

    while (allProspects.length < limit) {
      const response = await fetch("https://api.apollo.io/api/v1/mixed_people/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-cache",
          "X-Api-Key": key,
        },
        body: JSON.stringify({
          page,
          per_page: perPage,
          person_titles: jobTitles,
          person_locations: [location],
          organization_industry_tag_ids: [],
          q_organization_keyword_tags: [industry],
          organization_num_employees_ranges: mapCompanySize(companySize),
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Apollo API error (${response.status}): ${errorText}`);
      }

      const data = (await response.json()) as ApolloSearchResponse;
      if (!data.people || data.people.length === 0) break;

      const mapped = data.people
        .filter((p) => p.email)
        .map((p): Prospect => ({
          name: [p.first_name, p.last_name].filter(Boolean).join(" "),
          email: p.email!,
          company: p.organization?.name ?? "",
          jobTitle: p.title ?? "",
          location: [p.city, p.state, p.country].filter(Boolean).join(", "),
          linkedinUrl: p.linkedin_url ?? "",
          source: "apollo",
        }));

      allProspects.push(...mapped);
      if (page >= data.pagination.total_pages) break;
      page++;
    }

    return allProspects.slice(0, limit);
  },
};

// ─── Prospeo Provider (placeholder — ready for activation) ───────────────────

const prospeoProvider: ProspectProvider = {
  name: "prospeo",
  async search(params: ProspectSearchParams): Promise<Prospect[]> {
    const key = process.env.PROSPEO_API_KEY;
    if (!key) throw new Error("Missing PROSPEO_API_KEY environment variable");

    const { industry, location, jobTitles, limit = 25 } = params;

    // Prospeo domain search API
    const response = await fetch("https://api.prospeo.io/linkedin-email-finder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-KEY": key,
      },
      body: JSON.stringify({
        titles: jobTitles,
        location,
        industry,
        limit,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Prospeo API error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const results = data.response?.results || data.results || [];

    return results.slice(0, limit).map((r: Record<string, string>): Prospect => ({
      name: r.full_name || r.name || "",
      email: r.email || "",
      company: r.company || r.organization || "",
      jobTitle: r.title || r.job_title || "",
      location: r.location || location,
      linkedinUrl: r.linkedin_url || r.linkedin || "",
      source: "prospeo",
    }));
  },
};

// ─── Hunter.io Provider (placeholder — ready for activation) ─────────────────

const hunterProvider: ProspectProvider = {
  name: "hunter",
  async search(params: ProspectSearchParams): Promise<Prospect[]> {
    const key = process.env.HUNTER_API_KEY;
    if (!key) throw new Error("Missing HUNTER_API_KEY environment variable");

    const { industry, location, jobTitles, limit = 25 } = params;

    // Hunter domain search API — searches by domain, not industry
    // This is a simplified integration; in production you'd build a domain list first
    const response = await fetch(
      `https://api.hunter.io/v2/domain-search?api_key=${key}&type=personal&limit=${limit}&seniority=senior,executive&department=executive`,
      { method: "GET" }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Hunter API error (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    const emails = data.data?.emails || [];

    return emails.slice(0, limit).map((e: Record<string, string>): Prospect => ({
      name: [e.first_name, e.last_name].filter(Boolean).join(" "),
      email: e.value || "",
      company: data.data?.organization || "",
      jobTitle: e.position || jobTitles[0] || "",
      location: location,
      linkedinUrl: e.linkedin || "",
      source: "hunter",
    }));
  },
};

// ─── Provider Registry ───────────────────────────────────────────────────────

const providers: Record<string, ProspectProvider> = {
  apollo: apolloProvider,
  prospeo: prospeoProvider,
  hunter: hunterProvider,
};

/**
 * Get the active prospect provider.
 * Set PROSPECT_PROVIDER env var to switch (default: "apollo").
 */
export function getProvider(): ProspectProvider {
  const name = (process.env.PROSPECT_PROVIDER || "apollo").toLowerCase();
  const provider = providers[name];
  if (!provider) {
    throw new Error(
      `Unknown prospect provider: "${name}". Available: ${Object.keys(providers).join(", ")}`
    );
  }
  return provider;
}

/**
 * Search for prospects using the active provider.
 * Drop-in replacement for the old searchPeople function.
 */
export async function searchProspects(params: ProspectSearchParams): Promise<Prospect[]> {
  const provider = getProvider();
  return provider.search(params);
}
