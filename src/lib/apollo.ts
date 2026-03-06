const APOLLO_BASE_URL = "https://api.apollo.io/api/v1";

function getApiKey(): string {
  const key = process.env.APOLLO_API_KEY;
  if (!key) throw new Error("Missing APOLLO_API_KEY environment variable");
  return key;
}

// ─── Types ───────────────────────────────────────────────────────────────────

export interface ApolloSearchParams {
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
}

interface ApolloPersonResult {
  first_name?: string;
  last_name?: string;
  email?: string;
  organization?: {
    name?: string;
  };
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

// ─── Company size mapping ────────────────────────────────────────────────────
// Apollo uses employee range strings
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

// ─── Search ──────────────────────────────────────────────────────────────────

export async function searchPeople(
  params: ApolloSearchParams
): Promise<Prospect[]> {
  const { industry, location, companySize, jobTitles, limit = 25 } = params;

  const allProspects: Prospect[] = [];
  let page = 1;
  const perPage = Math.min(limit, 100); // Apollo max per page is 100

  while (allProspects.length < limit) {
    const response = await fetch(`${APOLLO_BASE_URL}/mixed_people/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-cache",
        "X-Api-Key": getApiKey(),
      },
      body: JSON.stringify({
        page,
        per_page: perPage,
        person_titles: jobTitles,
        person_locations: [location],
        organization_industry_tag_ids: [], // handled by q_organization_keyword_tags
        q_organization_keyword_tags: [industry],
        organization_num_employees_ranges: mapCompanySize(companySize),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Apollo API error (${response.status}): ${errorText}`
      );
    }

    const data = (await response.json()) as ApolloSearchResponse;

    if (!data.people || data.people.length === 0) break;

    const mapped = data.people
      .filter((p) => p.email) // Only prospects with emails
      .map((p): Prospect => ({
        name: [p.first_name, p.last_name].filter(Boolean).join(" "),
        email: p.email!,
        company: p.organization?.name ?? "",
        jobTitle: p.title ?? "",
        location: [p.city, p.state, p.country].filter(Boolean).join(", "),
        linkedinUrl: p.linkedin_url ?? "",
      }));

    allProspects.push(...mapped);

    // Stop if we've reached the last page
    if (page >= data.pagination.total_pages) break;
    page++;
  }

  // Trim to exact limit requested
  return allProspects.slice(0, limit);
}
