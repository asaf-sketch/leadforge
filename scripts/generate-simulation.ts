/**
 * LeadForge — 6-Month Simulation Data Generator
 *
 * Generates realistic simulation data spanning September 2025 → March 2026.
 * Replaces ALL existing data in data/db.json.
 *
 * Run: npx tsx scripts/generate-simulation.ts
 */

import { writeFileSync, mkdirSync } from "fs";
import path from "path";
import crypto from "crypto";

// ─── Types (mirrored from db.ts) ──────────────────────────────────────────────

interface Client {
  id: string;
  email: string;
  businessName: string;
  industry: string;
  targetIndustry: string;
  targetLocation: string;
  targetCompanySize: string;
  targetJobTitles: string[];
  offer: string;
  website: string;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  status: "onboarding" | "active" | "paused" | "cancelled" | "waitlisted";
  createdAt: string;
  leadsGenerated: number;
  emailsSent: number;
}

interface Lead {
  id: string;
  clientId: string;
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  status: "found" | "emailed" | "replied" | "converted";
  createdAt: string;
  sequenceStep: number;
  lastEmailedAt: string | null;
  sequenceComplete: boolean;
}

interface Campaign {
  id: string;
  clientId: string;
  name: string;
  status: "draft" | "active" | "paused" | "completed";
  emailsSent: number;
  replies: number;
  leadsGenerated: number;
  createdAt: string;
}

interface Settings {
  maxClients: number;
  autoApproveEmails: boolean;
  dailyEmailLimitPerClient: number;
  globalPaused: boolean;
  followUpEnabled: boolean;
  followUpDelays: [number, number, number];
}

interface ActivityLogEntry {
  id: string;
  timestamp: string;
  type: "client_joined" | "client_paused" | "client_resumed" | "client_cancelled" | "client_waitlisted" | "email_generated" | "email_approved" | "email_rejected" | "email_sent" | "lead_found" | "campaign_started" | "settings_changed" | "system";
  clientId: string | null;
  message: string;
  metadata?: Record<string, unknown>;
}

interface EmailQueueItem {
  id: string;
  clientId: string;
  leadEmail: string;
  leadName: string;
  leadCompany: string;
  leadJobTitle: string;
  subject: string;
  body: string;
  status: "pending" | "approved" | "rejected" | "sent";
  createdAt: string;
  reviewedAt: string | null;
  sentAt: string | null;
  sequenceStep: number;
}

interface DB {
  clients: Client[];
  leads: Lead[];
  campaigns: Campaign[];
  settings: Settings;
  activityLog: ActivityLogEntry[];
  emailQueue: EmailQueueItem[];
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const uuid = () => crypto.randomUUID();

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Returns a random date between two dates */
function randomDate(start: Date, end: Date): Date {
  const s = start.getTime();
  const e = end.getTime();
  return new Date(s + Math.random() * (e - s));
}

/** Adds days to a date */
function addDays(d: Date, days: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + days);
  return r;
}

/** Adds hours to a date */
function addHours(d: Date, hours: number): Date {
  const r = new Date(d);
  r.setHours(r.getHours() + hours);
  return r;
}

/** Makes a slug from a company name */
function companySlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 20);
}

/** Makes an email from a person name and company */
function makeEmail(firstName: string, lastName: string, company: string): string {
  const slug = companySlug(company);
  const formats = [
    `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${slug}.com`,
    `${firstName[0].toLowerCase()}${lastName.toLowerCase()}@${slug}.com`,
    `${firstName.toLowerCase()}@${slug}.com`,
    `${firstName[0].toLowerCase()}.${lastName.toLowerCase()}@${slug}.io`,
    `${firstName.toLowerCase()}.${lastName[0].toLowerCase()}@${slug}.com`,
  ];
  return pick(formats);
}

// ─── Name & Company Pools ─────────────────────────────────────────────────────

const FIRST_NAMES = [
  "James", "Jennifer", "Michael", "Sarah", "David", "Emily", "Robert", "Lisa",
  "Daniel", "Amanda", "Christopher", "Jessica", "Matthew", "Ashley", "Andrew",
  "Megan", "Joshua", "Stephanie", "Ryan", "Nicole", "Brandon", "Rachel",
  "Kevin", "Lauren", "Nathan", "Samantha", "Brian", "Katherine", "Justin",
  "Melissa", "Anthony", "Christina", "Timothy", "Rebecca", "Mark", "Laura",
  "Steven", "Brittany", "Eric", "Andrea", "Patrick", "Heather", "Greg",
  "Diana", "Carlos", "Maria", "Francisco", "Elena", "Jorge", "Patricia",
  "Raj", "Priya", "Ankit", "Meera", "Wei", "Lin", "Hiroshi", "Yuki",
  "Thomas", "Karen", "Scott", "Michelle", "Derek", "Tanya", "Aaron",
  "Olivia", "Troy", "Hannah", "Brent", "Victoria", "Chad", "Allison",
  "Keith", "Natalie", "Dale", "Christine", "Wayne", "Sandra", "Philip",
  "Diane", "Oscar", "Vanessa", "Ivan", "Brenda", "Liam", "Sophia",
  "Ethan", "Ava", "Noah", "Isabella", "Mason", "Chloe", "Lucas", "Emma",
];

const LAST_NAMES = [
  "Anderson", "Baker", "Campbell", "Davis", "Edwards", "Foster", "Garcia",
  "Hayes", "Iverson", "Johnson", "Kim", "Lopez", "Martinez", "Nguyen",
  "O'Brien", "Parker", "Quinn", "Rodriguez", "Smith", "Thompson", "Upton",
  "Vasquez", "Walsh", "Xu", "Young", "Zhang", "Patel", "Sharma", "Chen",
  "Nakamura", "Rivera", "Kowalski", "Delgado", "Ross", "Freeman", "Cooper",
  "Reed", "Bailey", "Bell", "Murphy", "Howard", "Sanders", "Bennett",
  "Collins", "Peterson", "Gray", "Watson", "Brooks", "Kelly", "Price",
  "Morris", "Powell", "Sullivan", "Russell", "Hart", "Fox", "Burke",
  "Douglas", "Lane", "Watts", "Hunt", "Bishop", "Marsh", "Newman",
  "Wolfe", "Frost", "Monroe", "Soto", "Vargas", "Reeves", "Dunn",
  "Gibson", "Fleming", "Mason", "Barber", "Fields", "Hicks", "Lowe",
];

// ─── Industry-specific company/title pools ────────────────────────────────────

// Client 1: BrightClean Commercial — targets Real Estate / Property Management
const BRIGHTCLEAN_COMPANIES = [
  "Meridian Properties", "Dallas Realty Group", "WestPark Office Center",
  "Sunbelt Facilities Management", "Prime Commercial Partners", "Plaza Management Co",
  "Lone Star Towers", "Texas Commercial REIT", "Heritage Square Management",
  "Pinnacle Property Group", "Summit Office Holdings", "Crescent Real Estate",
  "Urban Core Properties", "Landmark Building Services", "Metro Park Management",
  "Crossroads Commercial", "Capitol Realty Advisors", "DFW Business Centers",
  "Parkview Office Group", "Sterling Property Solutions", "Highline Asset Management",
  "Central Square Properties", "Oakmont Real Estate", "Preston Hollow Commercial",
  "Gateway Office Park", "Victory Park Management", "Addison Circle Properties",
  "Cedar Springs Realty", "Uptown Office Collective", "Trinity Place Holdings",
  "Grand Prairie Commercial", "Arlington Business Parks", "Southlake Property Group",
  "Plano Executive Suites", "Frisco Office Management", "McKinney Realty Partners",
  "Fort Worth Business Alliance", "Oak Cliff Real Estate", "Deep Ellum Properties",
  "Lakewood Office Center",
];
const BRIGHTCLEAN_TITLES = ["Facility Manager", "Office Manager", "Operations Director", "Building Manager", "Property Manager", "Director of Facilities"];

// Client 2: TechVault Solutions — targets Healthcare, Legal, Finance
const TECHVAULT_COMPANIES = [
  "HealthFirst Medical Group", "Austin Regional Clinic", "White & Collar LLP",
  "Capital Finance Partners", "MedTech Associates", "Lone Star Legal Group",
  "Southwest Health Systems", "Premier Law Group", "Austin Capital Advisors",
  "Blackstone Medical Center", "Patterson & Associates Law", "Texas Financial Services",
  "Hill Country Medical", "Davis Wright Legal", "Pinnacle Wealth Management",
  "Central Texas Healthcare", "Morrison & Foerster LLP", "Republic Bank Holdings",
  "Baylor Health Partners", "Stanton Legal Counsel", "First Horizon Financial",
  "Methodist Health System", "Clark & Associates Law", "Bridgepoint Capital Group",
  "Seton Medical Network", "Reed Smith Legal", "Gulf Coast Financial",
  "Heart of Texas Medical", "Austin Legal Collective", "Silvergate Capital",
  "Cornerstone Health", "Phillips & Associates", "Bancorp Financial Group",
];
const TECHVAULT_TITLES = ["CTO", "IT Director", "VP of Technology", "Director of IT", "Chief Information Officer", "IT Manager"];

// Client 3: Apex Consulting Group — targets Manufacturing, Logistics, Retail
const APEX_COMPANIES = [
  "GlobalTech Manufacturing", "Southwest Logistics Corp", "Metro Retail Holdings",
  "Pacific Coast Industries", "Summit Supply Chain", "National Retail Solutions",
  "Precision Parts Inc", "Atlas Distribution", "Cornerstone Retail Group",
  "Alliance Manufacturing", "Vector Logistics", "Premier Retail Brands",
  "Continental Industries", "Eagle Transport Systems", "Horizon Consumer Products",
  "Apex Industrial Solutions", "Crossway Distribution", "Sterling Retail Corp",
  "Titan Manufacturing Group", "RapidRoute Logistics", "Haven Department Stores",
  "Keystone Products Inc", "Compass Freight Services", "Maplewood Retail",
];
const APEX_TITLES = ["CEO", "COO", "VP of Operations", "Director of Strategy", "Chief Strategy Officer", "Managing Director"];

// Client 4: GreenField Landscaping — targets Commercial Property, HOAs, Corporate
const GREENFIELD_COMPANIES = [
  "Parkside Corporate Campus", "Lakewood HOA Management", "MetroWest Business Park",
  "Sunrise Property Management", "The Galleria at Southfield", "Corporate Green Properties",
  "Silverado Ranch HOA", "Westchester Office Center", "Bayshore Business Estates",
  "Mountain View Corporate", "Oakdale Commons HOA", "Regency Office Park",
  "Willow Creek Estates HOA", "Canyon Ridge Management", "Riverwalk Business Center",
];
const GREENFIELD_TITLES = ["Property Manager", "Facilities Director", "HOA Board President", "Operations Manager", "Grounds Manager", "Director of Property Operations"];

// Client 5: DataSync Analytics — targets Marketing, E-commerce, SaaS
const DATASYNC_COMPANIES = [
  "PulseDigital Marketing", "ShopStream Commerce", "CloudMetrics SaaS",
  "BrightWave Agency", "CartFlow E-commerce", "AnalytiCore Software",
  "PixelPath Media", "TradeWind Commerce", "InsightLoop Analytics",
  "DataDriven Marketing Co", "RetailEdge Digital", "SaaS Foundry",
  "NeonBrand Agency", "DropShip Masters", "Metric Stack",
];
const DATASYNC_TITLES = ["VP of Marketing", "Head of Data", "Director of Analytics", "CMO", "Head of Growth", "Director of E-commerce"];

// Client 6: Pacific Legal Partners — targets Startups, Real Estate, Small Biz
const PACIFIC_COMPANIES = [
  "LaunchRocket Ventures", "Bay Area Development Co", "SmallBiz Nation Inc",
  "Westside Realty Investments", "TechStart Accelerator", "Golden Gate Enterprises",
  "Pacific Rim Properties", "FreshStart Startups", "NorCal Property Group",
  "Silicon Coast Ventures", "Harbor View Development", "Redwood Capital",
  "Mission District Realty", "SkyDeck Incubator", "Embarcadero Holdings",
  "Sunset Capital Partners", "Twin Peaks Ventures", "Peninsula Business Group",
  "Oakland Industrial Holdings", "Marin County Properties",
];
const PACIFIC_TITLES = ["CEO", "Founder", "General Counsel", "CFO", "Managing Partner", "Director of Operations"];

// ─── Client Definitions ───────────────────────────────────────────────────────

interface ClientDef {
  email: string;
  businessName: string;
  industry: string;
  targetIndustry: string;
  targetLocation: string;
  targetCompanySize: string;
  targetJobTitles: string[];
  offer: string;
  website: string;
  status: Client["status"];
  monthsActive: number; // how many months active
  startDate: Date;
  leadCount: number;
  companies: string[];
  titles: string[];
  senderName: string; // who signs the emails
  campaignDefs: { name: string; status: Campaign["status"] }[];
}

const SIM_START = new Date("2025-09-15T10:00:00.000Z"); // oldest client
const NOW = new Date("2026-03-05T12:00:00.000Z");

const CLIENT_DEFS: ClientDef[] = [
  {
    email: "mike@brightclean.com",
    businessName: "BrightClean Commercial",
    industry: "Commercial Cleaning",
    targetIndustry: "Real Estate, Property Management",
    targetLocation: "Dallas-Fort Worth, TX",
    targetCompanySize: "50-500 employees",
    targetJobTitles: ["Facility Manager", "Office Manager", "Operations Director"],
    offer: "Daily commercial cleaning and janitorial services for office buildings and business parks. Flat-rate pricing starting at $2,500/month with a 100% satisfaction guarantee.",
    website: "brightcleancommercial.com",
    status: "active",
    monthsActive: 5,
    startDate: new Date("2025-10-01T09:00:00.000Z"),
    leadCount: 150,
    companies: BRIGHTCLEAN_COMPANIES,
    titles: BRIGHTCLEAN_TITLES,
    senderName: "Mike",
    campaignDefs: [
      { name: "BrightClean — Dallas Facility Managers Q4", status: "completed" },
      { name: "BrightClean — DFW Office Parks Winter", status: "completed" },
      { name: "BrightClean — Property Managers Q1 2026", status: "active" },
    ],
  },
  {
    email: "sarah@techvault.io",
    businessName: "TechVault Solutions",
    industry: "IT Services / MSP",
    targetIndustry: "Healthcare, Legal, Finance",
    targetLocation: "Austin, TX",
    targetCompanySize: "20-200 employees",
    targetJobTitles: ["CTO", "IT Director", "VP of Technology"],
    offer: "Managed IT services and cybersecurity for mid-market companies. HIPAA and SOC2 compliant. Flat-rate $3,000-$8,000/month including 24/7 monitoring.",
    website: "techvault.io",
    status: "active",
    monthsActive: 4,
    startDate: new Date("2025-11-01T14:00:00.000Z"),
    leadCount: 100,
    companies: TECHVAULT_COMPANIES,
    titles: TECHVAULT_TITLES,
    senderName: "Sarah",
    campaignDefs: [
      { name: "TechVault — Austin Healthcare IT", status: "completed" },
      { name: "TechVault — Legal Firms Cybersecurity", status: "active" },
      { name: "TechVault — Financial Services IT", status: "active" },
    ],
  },
  {
    email: "jason@apexconsulting.com",
    businessName: "Apex Consulting Group",
    industry: "Management Consulting",
    targetIndustry: "Manufacturing, Logistics, Retail",
    targetLocation: "United States",
    targetCompanySize: "100-5000 employees",
    targetJobTitles: ["CEO", "COO", "VP of Operations"],
    offer: "Operational excellence consulting for mid-market companies. Supply chain optimization, process re-engineering, and digital transformation. Engagements from $25K.",
    website: "apexconsultinggroup.com",
    status: "active",
    monthsActive: 3,
    startDate: new Date("2025-12-01T11:00:00.000Z"),
    leadCount: 70,
    companies: APEX_COMPANIES,
    titles: APEX_TITLES,
    senderName: "Jason",
    campaignDefs: [
      { name: "Apex — Manufacturing Ops Leaders", status: "active" },
      { name: "Apex — Logistics Decision Makers", status: "active" },
    ],
  },
  {
    email: "maria@greenfieldlandscaping.com",
    businessName: "GreenField Landscaping",
    industry: "Commercial Landscaping",
    targetIndustry: "Commercial Property, HOAs, Corporate Campuses",
    targetLocation: "Phoenix, AZ",
    targetCompanySize: "20-500 employees",
    targetJobTitles: ["Property Manager", "Facilities Director", "HOA Board President"],
    offer: "Full-service commercial landscaping for business parks, HOA communities, and corporate campuses. Weekly maintenance, irrigation, seasonal planting. Starting at $1,800/month.",
    website: "greenfieldlandscaping.com",
    status: "active",
    monthsActive: 2,
    startDate: new Date("2026-01-05T10:00:00.000Z"),
    leadCount: 40,
    companies: GREENFIELD_COMPANIES,
    titles: GREENFIELD_TITLES,
    senderName: "Maria",
    campaignDefs: [
      { name: "GreenField — Phoenix Property Managers", status: "active" },
    ],
  },
  {
    email: "alex@datasyncanalytics.com",
    businessName: "DataSync Analytics",
    industry: "Data Analytics / SaaS",
    targetIndustry: "Marketing Agencies, E-commerce, SaaS",
    targetLocation: "New York, NY",
    targetCompanySize: "20-500 employees",
    targetJobTitles: ["VP of Marketing", "Head of Data", "Director of Analytics"],
    offer: "AI-powered analytics dashboard that unifies marketing data from 50+ sources. Self-serve insights, automated reporting, predictive attribution. Plans from $499/month.",
    website: "datasyncanalytics.com",
    status: "active",
    monthsActive: 1,
    startDate: new Date("2026-02-01T16:00:00.000Z"),
    leadCount: 15,
    companies: DATASYNC_COMPANIES,
    titles: DATASYNC_TITLES,
    senderName: "Alex",
    campaignDefs: [
      { name: "DataSync — NYC Marketing Leaders", status: "active" },
    ],
  },
  {
    email: "david@pacificlegalpartners.com",
    businessName: "Pacific Legal Partners",
    industry: "Law Firm",
    targetIndustry: "Startups, Real Estate, Small Business",
    targetLocation: "San Francisco, CA",
    targetCompanySize: "5-200 employees",
    targetJobTitles: ["CEO", "Founder", "General Counsel"],
    offer: "Business law services for startups and small businesses. Entity formation, contracts, IP protection, real estate transactions. Fixed-fee packages from $2,000.",
    website: "pacificlegalpartners.com",
    status: "paused",
    monthsActive: 2, // active for 2 months then paused
    startDate: new Date("2025-11-15T09:00:00.000Z"),
    leadCount: 50,
    companies: PACIFIC_COMPANIES,
    titles: PACIFIC_TITLES,
    senderName: "David",
    campaignDefs: [
      { name: "Pacific Legal — SF Startup Founders", status: "paused" },
      { name: "Pacific Legal — Bay Area Real Estate", status: "paused" },
    ],
  },
];

// ─── Email Body Templates ─────────────────────────────────────────────────────

interface EmailTemplateArgs {
  leadName: string;
  firstName: string;
  company: string;
  jobTitle: string;
  clientBusiness: string;
  offer: string;
  senderName: string;
  industry: string;
  targetIndustry: string;
}

function generateStep1Subject(args: EmailTemplateArgs): string {
  const subjects = [
    `Quick question about ${args.company}'s operations`,
    `${args.company} — thought you'd want to see this`,
    `Idea for ${args.company}`,
    `${args.firstName}, quick thought for ${args.company}`,
    `Question for the ${args.jobTitle} at ${args.company}`,
    `Could ${args.company} use help with this?`,
    `Something I noticed about ${args.company}`,
    `${args.firstName} — saw ${args.company} and had to reach out`,
  ];
  return pick(subjects);
}

function generateStep1Body(args: EmailTemplateArgs): string {
  const bodies = [
    `Hi ${args.firstName},\n\nI came across ${args.company} and noticed you're leading ${args.jobTitle.toLowerCase().includes("director") || args.jobTitle.toLowerCase().includes("vp") ? "the team" : "operations"} there. Impressive work.\n\nAt ${args.clientBusiness}, we help companies like yours with ${args.offer.split(".")[0].toLowerCase()}. We've been seeing strong results with similar organizations in ${args.targetIndustry.split(",")[0]}.\n\nWould it make sense to chat for 15 minutes this week?\n\nBest,\n${args.senderName}`,

    `Hi ${args.firstName},\n\nAs ${args.jobTitle} at ${args.company}, you're probably dealing with the same challenges we hear from other ${args.targetIndustry.split(",")[0]} leaders — tight budgets, rising expectations, and limited bandwidth.\n\n${args.clientBusiness} specializes in exactly this space. ${args.offer.split(".").slice(0, 2).join(". ")}.\n\nWorth a quick conversation?\n\nBest,\n${args.senderName}`,

    `Hi ${args.firstName},\n\nI've been working with several companies in the ${args.targetIndustry.split(",")[0]} space, and ${args.company} caught my eye.\n\nWe help organizations like yours ${args.offer.split(".")[0].toLowerCase()}. Our clients typically see measurable results within the first 90 days.\n\nDo you have 10 minutes this week for a quick call?\n\nBest,\n${args.senderName}`,

    `Hi ${args.firstName},\n\nI noticed ${args.company} has been growing — congrats on the momentum. With growth often comes new operational challenges, and that's exactly where ${args.clientBusiness} can help.\n\n${args.offer.split(".").slice(0, 2).join(". ")}.\n\nWould you be open to a brief conversation to see if there's a fit?\n\nBest,\n${args.senderName}`,

    `Hi ${args.firstName},\n\nRunning ${args.jobTitle.toLowerCase().includes("ceo") || args.jobTitle.toLowerCase().includes("founder") || args.jobTitle.toLowerCase().includes("owner") ? "a company" : "a department"} at ${args.company} is no small task, especially in today's environment.\n\nAt ${args.clientBusiness}, we work with ${args.targetIndustry.split(",")[0]} organizations to ${args.offer.split(".")[0].toLowerCase()}. I think there could be a natural fit here.\n\nMind if I send over a quick overview of how we could help?\n\nBest,\n${args.senderName}`,
  ];
  return pick(bodies);
}

function generateStep2Subject(originalSubject: string): string {
  return `Re: ${originalSubject}`;
}

function generateStep2Body(args: EmailTemplateArgs): string {
  const bodies = [
    `Hi ${args.firstName},\n\nJust following up on my note from a few days ago. I know your inbox is busy, so I'll keep this short.\n\nWe recently helped a ${args.targetIndustry.split(",")[0]} company similar to ${args.company} reduce their costs by 30% while improving outcomes. Happy to share the details if you're interested.\n\nWorth a quick chat?\n\n${args.senderName}`,

    `Hi ${args.firstName},\n\nWanted to circle back — I reached out last week about how ${args.clientBusiness} could help ${args.company}.\n\nI totally understand if the timing isn't right. But if ${args.offer.split(".")[0].toLowerCase()} is on your radar, I'd love to connect for a quick 10-minute call.\n\nNo pressure either way.\n\n${args.senderName}`,

    `Hi ${args.firstName},\n\nBumping this to the top of your inbox. I genuinely think ${args.clientBusiness} could be a great fit for ${args.company}.\n\nWe've worked with similar ${args.targetIndustry.split(",")[0]} organizations and the feedback has been excellent. Would love to show you what we've done.\n\nFree this week for a brief call?\n\n${args.senderName}`,
  ];
  return pick(bodies);
}

function generateStep3Body(args: EmailTemplateArgs): string {
  const bodies = [
    `Hi ${args.firstName},\n\nI wanted to share a quick case study. We worked with a ${args.targetIndustry.split(",")[0]} company (similar size to ${args.company}) and helped them achieve a 40% improvement in their core metrics within 6 months.\n\nThe ${args.jobTitle} there said it was one of the best decisions they made last year. I think we could deliver similar results for ${args.company}.\n\nWould you be open to a 15-minute call to explore this?\n\n${args.senderName}`,

    `Hi ${args.firstName},\n\nThird time's the charm? I promise I'm not trying to be annoying — I just genuinely believe ${args.clientBusiness} can help ${args.company}.\n\nOne of our current clients in ${args.targetIndustry.split(",")[0]} told me last week: "I wish we had started sooner." Their results have been outstanding.\n\nIf there's any interest at all, I'd love to connect. If not, no hard feelings.\n\n${args.senderName}`,

    `Hi ${args.firstName},\n\nI've been reaching out because I truly think there's a great fit between ${args.clientBusiness} and ${args.company}.\n\nHere's one data point: companies we work with in the ${args.targetIndustry.split(",")[0]} space typically see ROI within the first quarter. No long-term contracts, no risk.\n\nWorth 10 minutes of your time?\n\n${args.senderName}`,
  ];
  return pick(bodies);
}

function generateStep4Body(args: EmailTemplateArgs): string {
  const bodies = [
    `Hi ${args.firstName},\n\nI've reached out a few times and haven't heard back, so I'll assume the timing isn't right. Totally understand — you're busy running things at ${args.company}.\n\nI'll close out my file for now. If anything changes and you'd like to explore how ${args.clientBusiness} can help, my door is always open.\n\nWishing you and the ${args.company} team all the best.\n\n${args.senderName}`,

    `Hi ${args.firstName},\n\nThis will be my last email — I don't want to crowd your inbox. If ${args.offer.split(".")[0].toLowerCase()} ever becomes a priority for ${args.company}, feel free to reach out anytime.\n\nI genuinely enjoyed learning about ${args.company} and hope we can connect in the future.\n\nAll the best,\n${args.senderName}`,

    `Hi ${args.firstName},\n\nI'll keep this brief — I've reached out a few times and I respect that you're busy. I'm going to stop following up, but wanted to leave the door open.\n\nIf ${args.company} ever needs help with ${args.offer.split(".")[0].toLowerCase()}, just reply to this thread and we'll pick right up.\n\nTake care,\n${args.senderName}`,
  ];
  return pick(bodies);
}

// ─── Main Generator ───────────────────────────────────────────────────────────

function generate(): DB {
  const clients: Client[] = [];
  const leads: Lead[] = [];
  const campaigns: Campaign[] = [];
  const emailQueue: EmailQueueItem[] = [];
  const activityLog: ActivityLogEntry[] = [];

  // Track used names to avoid duplicates
  const usedNames = new Set<string>();
  function getUniqueName(): { first: string; last: string; full: string } {
    let first: string, last: string, full: string;
    let attempts = 0;
    do {
      first = pick(FIRST_NAMES);
      last = pick(LAST_NAMES);
      full = `${first} ${last}`;
      attempts++;
      if (attempts > 500) {
        // Add a middle initial to make unique
        const mid = String.fromCharCode(65 + randomInt(0, 25));
        full = `${first} ${mid}. ${last}`;
        break;
      }
    } while (usedNames.has(full));
    usedNames.add(full);
    return { first, last, full };
  }

  // ── Generate Clients ──────────────────────────────────────────────────────

  for (const def of CLIENT_DEFS) {
    const clientId = uuid();

    // Figure out actual email/lead counts based on lead generation
    let totalEmailsSent = 0;

    const client: Client = {
      id: clientId,
      email: def.email,
      businessName: def.businessName,
      industry: def.industry,
      targetIndustry: def.targetIndustry,
      targetLocation: def.targetLocation,
      targetCompanySize: def.targetCompanySize,
      targetJobTitles: def.targetJobTitles,
      offer: def.offer,
      website: def.website,
      stripeCustomerId: `cus_sim_${uuid().slice(0, 8)}`,
      stripeSubscriptionId: `sub_sim_${uuid().slice(0, 8)}`,
      status: def.status,
      createdAt: def.startDate.toISOString(),
      leadsGenerated: 0, // will be set after leads generated
      emailsSent: 0,     // will be set after emails generated
    };

    // ── Generate Leads for this client ────────────────────────────────────

    const clientLeads: Lead[] = [];
    const companyPool = shuffle([...def.companies]);
    const endDate = def.status === "paused"
      ? addDays(def.startDate, def.monthsActive * 30) // paused clients stop generating leads
      : NOW;

    for (let i = 0; i < def.leadCount; i++) {
      const { first, last, full } = getUniqueName();
      const company = companyPool[i % companyPool.length];
      const jobTitle = pick(def.titles);
      const email = makeEmail(first, last, company);

      // Determine lead status with realistic distribution
      let status: Lead["status"];
      const roll = Math.random();
      if (i < def.leadCount * 0.17) {
        // Newest leads are "found" (~17%)
        status = "found";
      } else if (roll < 0.70) {
        status = "emailed";
      } else if (roll < 0.87) {
        status = "replied";
      } else {
        status = "converted";
      }

      // Make the newest leads "found" — they should be the most recent ones
      const isNewest = i < def.leadCount * 0.17;

      // Determine creation date (spread over the client's active period)
      let createdAt: Date;
      if (isNewest) {
        // Recent found leads
        createdAt = randomDate(addDays(endDate, -14), endDate);
        status = "found";
      } else {
        createdAt = randomDate(def.startDate, endDate);
      }

      // Determine sequence step based on status
      let sequenceStep = 0;
      let lastEmailedAt: string | null = null;
      let sequenceComplete = false;

      if (status === "emailed") {
        sequenceStep = pick([1, 1, 1, 2, 2, 3, 4]);
        lastEmailedAt = addDays(createdAt, sequenceStep * 3).toISOString();
        sequenceComplete = sequenceStep >= 4;
      } else if (status === "replied") {
        sequenceStep = pick([1, 2, 2, 3]);
        lastEmailedAt = addDays(createdAt, sequenceStep * 3).toISOString();
        sequenceComplete = true;
      } else if (status === "converted") {
        sequenceStep = pick([1, 2, 3]);
        lastEmailedAt = addDays(createdAt, sequenceStep * 3).toISOString();
        sequenceComplete = true;
      }

      const lead: Lead = {
        id: uuid(),
        clientId,
        name: full,
        email,
        company,
        jobTitle,
        status,
        createdAt: createdAt.toISOString(),
        sequenceStep,
        lastEmailedAt,
        sequenceComplete,
      };

      clientLeads.push(lead);
    }

    leads.push(...clientLeads);

    // ── Generate Emails for leads that are emailed/replied/converted ────

    const emailableLeads = clientLeads.filter(l => l.status !== "found");
    let clientEmailCount = 0;

    for (const lead of emailableLeads) {
      const nameParts = lead.name.split(" ");
      const firstName = nameParts[0];

      const templateArgs: EmailTemplateArgs = {
        leadName: lead.name,
        firstName,
        company: lead.company,
        jobTitle: lead.jobTitle,
        clientBusiness: def.businessName,
        offer: def.offer,
        senderName: def.senderName,
        industry: def.industry,
        targetIndustry: def.targetIndustry,
      };

      const leadCreated = new Date(lead.createdAt);
      const step1Subject = generateStep1Subject(templateArgs);

      // Step 1: Initial outreach — always exists for emailed+ leads
      const step1CreatedAt = addHours(leadCreated, randomInt(1, 8));
      const step1ReviewedAt = addHours(step1CreatedAt, randomInt(1, 24));
      const step1SentAt = addHours(step1ReviewedAt, randomInt(0, 4));

      // Decide if this email was rejected (~5-10%)
      const step1Rejected = Math.random() < 0.07;

      const step1Email: EmailQueueItem = {
        id: uuid(),
        clientId,
        leadEmail: lead.email,
        leadName: lead.name,
        leadCompany: lead.company,
        leadJobTitle: lead.jobTitle,
        subject: step1Subject,
        body: generateStep1Body(templateArgs),
        status: step1Rejected ? "rejected" : "sent",
        createdAt: step1CreatedAt.toISOString(),
        reviewedAt: step1ReviewedAt.toISOString(),
        sentAt: step1Rejected ? null : step1SentAt.toISOString(),
        sequenceStep: 1,
      };
      emailQueue.push(step1Email);
      if (!step1Rejected) clientEmailCount++;

      // If rejected, skip further steps
      if (step1Rejected) continue;

      // Step 2: Follow-up #1
      if (lead.sequenceStep >= 2) {
        const step2CreatedAt = addDays(step1SentAt, 3 + randomInt(0, 1));
        const step2ReviewedAt = addHours(step2CreatedAt, randomInt(1, 12));
        const step2SentAt = addHours(step2ReviewedAt, randomInt(0, 3));
        const step2Rejected = Math.random() < 0.04;

        const step2Email: EmailQueueItem = {
          id: uuid(),
          clientId,
          leadEmail: lead.email,
          leadName: lead.name,
          leadCompany: lead.company,
          leadJobTitle: lead.jobTitle,
          subject: generateStep2Subject(step1Subject),
          body: generateStep2Body(templateArgs),
          status: step2Rejected ? "rejected" : "sent",
          createdAt: step2CreatedAt.toISOString(),
          reviewedAt: step2ReviewedAt.toISOString(),
          sentAt: step2Rejected ? null : step2SentAt.toISOString(),
          sequenceStep: 2,
        };
        emailQueue.push(step2Email);
        if (!step2Rejected) clientEmailCount++;
      }

      // Step 3: Follow-up #2
      if (lead.sequenceStep >= 3) {
        const step3CreatedAt = addDays(step1SentAt, 10 + randomInt(0, 2));
        const step3ReviewedAt = addHours(step3CreatedAt, randomInt(1, 12));
        const step3SentAt = addHours(step3ReviewedAt, randomInt(0, 3));
        const step3Rejected = Math.random() < 0.03;

        const step3Email: EmailQueueItem = {
          id: uuid(),
          clientId,
          leadEmail: lead.email,
          leadName: lead.name,
          leadCompany: lead.company,
          leadJobTitle: lead.jobTitle,
          subject: generateStep2Subject(step1Subject), // keep Re: thread
          body: generateStep3Body(templateArgs),
          status: step3Rejected ? "rejected" : "sent",
          createdAt: step3CreatedAt.toISOString(),
          reviewedAt: step3ReviewedAt.toISOString(),
          sentAt: step3Rejected ? null : step3SentAt.toISOString(),
          sequenceStep: 3,
        };
        emailQueue.push(step3Email);
        if (!step3Rejected) clientEmailCount++;
      }

      // Step 4: Break-up email
      if (lead.sequenceStep >= 4) {
        const step4CreatedAt = addDays(step1SentAt, 17 + randomInt(0, 3));
        const step4ReviewedAt = addHours(step4CreatedAt, randomInt(1, 12));
        const step4SentAt = addHours(step4ReviewedAt, randomInt(0, 3));

        const step4Email: EmailQueueItem = {
          id: uuid(),
          clientId,
          leadEmail: lead.email,
          leadName: lead.name,
          leadCompany: lead.company,
          leadJobTitle: lead.jobTitle,
          subject: generateStep2Subject(step1Subject),
          body: generateStep4Body(templateArgs),
          status: "sent",
          createdAt: step4CreatedAt.toISOString(),
          reviewedAt: step4ReviewedAt.toISOString(),
          sentAt: step4SentAt.toISOString(),
          sequenceStep: 4,
        };
        emailQueue.push(step4Email);
        clientEmailCount++;
      }
    }

    totalEmailsSent = clientEmailCount;

    // ── Generate PENDING emails for recent clients ─────────────────────

    const isPendingClient = ["DataSync Analytics", "GreenField Landscaping"].includes(def.businessName);
    if (isPendingClient) {
      const pendingCount = randomInt(5, 8);
      for (let p = 0; p < pendingCount; p++) {
        const { first, last, full } = getUniqueName();
        const company = pick(def.companies);
        const jobTitle = pick(def.titles);
        const email = makeEmail(first, last, company);

        const templateArgs: EmailTemplateArgs = {
          leadName: full,
          firstName: first,
          company,
          jobTitle,
          clientBusiness: def.businessName,
          offer: def.offer,
          senderName: def.senderName,
          industry: def.industry,
          targetIndustry: def.targetIndustry,
        };

        const pendingDate = randomDate(addDays(NOW, -3), NOW);
        const step = pick([1, 1, 1, 2]);

        const pendingEmail: EmailQueueItem = {
          id: uuid(),
          clientId,
          leadEmail: email,
          leadName: full,
          leadCompany: company,
          leadJobTitle: jobTitle,
          subject: step === 1 ? generateStep1Subject(templateArgs) : `Re: ${generateStep1Subject(templateArgs)}`,
          body: step === 1 ? generateStep1Body(templateArgs) : generateStep2Body(templateArgs),
          status: "pending",
          createdAt: pendingDate.toISOString(),
          reviewedAt: null,
          sentAt: null,
          sequenceStep: step,
        };
        emailQueue.push(pendingEmail);
      }
    }

    // Update client totals
    client.leadsGenerated = clientLeads.length;
    client.emailsSent = totalEmailsSent;
    clients.push(client);

    // ── Generate Campaigns ─────────────────────────────────────────────

    const leadsPerCampaign = Math.ceil(def.leadCount / def.campaignDefs.length);
    for (let ci = 0; ci < def.campaignDefs.length; ci++) {
      const cDef = def.campaignDefs[ci];
      const campLeadCount = ci === def.campaignDefs.length - 1
        ? def.leadCount - leadsPerCampaign * ci
        : leadsPerCampaign;

      const campEmailsSent = Math.round(totalEmailsSent / def.campaignDefs.length * (1 + (Math.random() - 0.5) * 0.3));
      const campReplies = Math.round(campLeadCount * (0.1 + Math.random() * 0.1));

      const campCreatedAt = addDays(def.startDate, ci * 30);

      const campaign: Campaign = {
        id: uuid(),
        clientId,
        name: cDef.name,
        status: cDef.status,
        emailsSent: campEmailsSent,
        replies: campReplies,
        leadsGenerated: campLeadCount,
        createdAt: campCreatedAt.toISOString(),
      };
      campaigns.push(campaign);

      // Activity: campaign started
      activityLog.push({
        id: uuid(),
        timestamp: campCreatedAt.toISOString(),
        type: "campaign_started",
        clientId,
        message: `Campaign '${cDef.name}' launched`,
      });
    }

    // ── Activity: client joined ────────────────────────────────────────

    activityLog.push({
      id: uuid(),
      timestamp: def.startDate.toISOString(),
      type: "client_joined",
      clientId,
      message: `${def.businessName} signed up and activated`,
    });

    // If paused, add pause activity
    if (def.status === "paused") {
      const pauseDate = addDays(def.startDate, def.monthsActive * 30);
      activityLog.push({
        id: uuid(),
        timestamp: pauseDate.toISOString(),
        type: "client_paused",
        clientId,
        message: `${def.businessName} paused their account (low lead conversion rate)`,
      });
    }
  }

  // ── Generate additional activity log entries ──────────────────────────────

  // Spread email_generated events across 6 months
  const emailGenEntries = 80;
  for (let i = 0; i < emailGenEntries; i++) {
    const client = pick(clients);
    const date = randomDate(new Date(client.createdAt), NOW);
    const lead = pick(leads.filter(l => l.clientId === client.id));
    if (!lead) continue;

    activityLog.push({
      id: uuid(),
      timestamp: date.toISOString(),
      type: "email_generated",
      clientId: client.id,
      message: `Email generated for ${lead.name} at ${lead.company}`,
    });
  }

  // email_sent events
  const emailSentEntries = 40;
  for (let i = 0; i < emailSentEntries; i++) {
    const client = pick(clients);
    const date = randomDate(new Date(client.createdAt), NOW);
    const lead = pick(leads.filter(l => l.clientId === client.id && l.status !== "found"));
    if (!lead) continue;

    activityLog.push({
      id: uuid(),
      timestamp: date.toISOString(),
      type: "email_sent",
      clientId: client.id,
      message: `Email sent to ${lead.name} at ${lead.company}`,
    });
  }

  // email_approved events
  const emailApprovedEntries = 25;
  for (let i = 0; i < emailApprovedEntries; i++) {
    const client = pick(clients);
    const date = randomDate(new Date(client.createdAt), NOW);
    const lead = pick(leads.filter(l => l.clientId === client.id && l.status !== "found"));
    if (!lead) continue;

    activityLog.push({
      id: uuid(),
      timestamp: date.toISOString(),
      type: "email_approved",
      clientId: client.id,
      message: `Email to ${lead.name} (${lead.company}) approved for sending`,
    });
  }

  // email_rejected events (fewer)
  const emailRejectedEntries = 8;
  for (let i = 0; i < emailRejectedEntries; i++) {
    const client = pick(clients);
    const date = randomDate(new Date(client.createdAt), NOW);

    activityLog.push({
      id: uuid(),
      timestamp: date.toISOString(),
      type: "email_rejected",
      clientId: client.id,
      message: `Email rejected — tone too aggressive, needs revision`,
    });
  }

  // lead_found events
  const leadFoundEntries = 30;
  for (let i = 0; i < leadFoundEntries; i++) {
    const client = pick(clients);
    const date = randomDate(new Date(client.createdAt), NOW);
    const lead = pick(leads.filter(l => l.clientId === client.id));
    if (!lead) continue;

    activityLog.push({
      id: uuid(),
      timestamp: date.toISOString(),
      type: "lead_found",
      clientId: client.id,
      message: `New lead found: ${lead.name} (${lead.jobTitle}) at ${lead.company}`,
    });
  }

  // system events
  const systemEvents = [
    { date: new Date("2025-10-01T08:00:00.000Z"), msg: "LeadForge system initialized — v1.0 deployed" },
    { date: new Date("2025-10-15T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 12 emails queued" },
    { date: new Date("2025-11-01T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 28 emails queued" },
    { date: new Date("2025-11-10T03:00:00.000Z"), msg: "Safeguard triggered: daily email limit reached for 1 client" },
    { date: new Date("2025-11-20T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 35 emails queued" },
    { date: new Date("2025-12-01T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 42 emails queued" },
    { date: new Date("2025-12-15T04:30:00.000Z"), msg: "Provider failover: primary email provider rate-limited, switched to backup SMTP" },
    { date: new Date("2025-12-20T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 50 emails queued" },
    { date: new Date("2026-01-01T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 55 emails queued" },
    { date: new Date("2026-01-10T06:00:00.000Z"), msg: "Safeguard triggered: bounce rate above 5% for 1 campaign, auto-paused" },
    { date: new Date("2026-01-20T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 48 emails queued" },
    { date: new Date("2026-02-01T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 60 emails queued" },
    { date: new Date("2026-02-10T02:15:00.000Z"), msg: "Provider failover: DNS resolution failed for backup SMTP, restored to primary" },
    { date: new Date("2026-02-15T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 65 emails queued" },
    { date: new Date("2026-03-01T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 70 emails queued" },
    { date: new Date("2026-03-05T06:00:00.000Z"), msg: "Campaign runner: daily cycle completed, 58 emails queued" },
    { date: new Date("2026-03-05T08:00:00.000Z"), msg: "LeadForge system health check: all services operational" },
  ];

  for (const evt of systemEvents) {
    activityLog.push({
      id: uuid(),
      timestamp: evt.date.toISOString(),
      type: "system",
      clientId: null,
      message: evt.msg,
    });
  }

  // settings_changed events
  activityLog.push({
    id: uuid(),
    timestamp: new Date("2025-10-05T14:00:00.000Z").toISOString(),
    type: "settings_changed",
    clientId: null,
    message: "Settings updated: dailyEmailLimitPerClient changed from 20 to 30",
    metadata: { dailyEmailLimitPerClient: 30, previousValue: 20 },
  });

  activityLog.push({
    id: uuid(),
    timestamp: new Date("2025-12-10T09:00:00.000Z").toISOString(),
    type: "settings_changed",
    clientId: null,
    message: "Settings updated: followUpEnabled turned on, followUpDelays set to [3, 7, 14]",
    metadata: { followUpEnabled: true, followUpDelays: [3, 7, 14] },
  });

  activityLog.push({
    id: uuid(),
    timestamp: new Date("2026-01-15T11:00:00.000Z").toISOString(),
    type: "settings_changed",
    clientId: null,
    message: "Settings updated: maxClients increased from 10 to 20",
    metadata: { maxClients: 20, previousValue: 10 },
  });

  // Sort activity log chronologically (oldest → newest)
  activityLog.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  // ── Settings ────────────────────────────────────────────────────────────────

  const settings: Settings = {
    maxClients: 20,
    autoApproveEmails: false,
    dailyEmailLimitPerClient: 30,
    globalPaused: false,
    followUpEnabled: true,
    followUpDelays: [3, 7, 14],
  };

  return {
    clients,
    leads,
    campaigns,
    settings,
    activityLog,
    emailQueue,
  };
}

// ─── Run ──────────────────────────────────────────────────────────────────────

function main() {
  console.log("====================================");
  console.log("  LeadForge Simulation Generator");
  console.log("  6-Month Dataset (Sep 2025 → Mar 2026)");
  console.log("====================================\n");

  console.log("Generating data...\n");

  const db = generate();

  // Write to db.json
  const dbPath = path.resolve(__dirname, "..", "data", "db.json");
  const dir = path.dirname(dbPath);
  mkdirSync(dir, { recursive: true });
  writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");

  // ── Summary Stats ───────────────────────────────────────────────────────

  console.log("--- Summary ---\n");
  console.log(`Clients: ${db.clients.length}`);
  for (const c of db.clients) {
    const cLeads = db.leads.filter(l => l.clientId === c.id);
    const cEmails = db.emailQueue.filter(e => e.clientId === c.id);
    const pending = cEmails.filter(e => e.status === "pending").length;
    const sent = cEmails.filter(e => e.status === "sent").length;
    const rejected = cEmails.filter(e => e.status === "rejected").length;
    const found = cLeads.filter(l => l.status === "found").length;
    const emailed = cLeads.filter(l => l.status === "emailed").length;
    const replied = cLeads.filter(l => l.status === "replied").length;
    const converted = cLeads.filter(l => l.status === "converted").length;

    console.log(`\n  ${c.businessName} [${c.status.toUpperCase()}]`);
    console.log(`    Leads: ${cLeads.length} (found: ${found}, emailed: ${emailed}, replied: ${replied}, converted: ${converted})`);
    console.log(`    Emails: ${cEmails.length} total (sent: ${sent}, pending: ${pending}, rejected: ${rejected})`);
    console.log(`    Client stats: leadsGenerated=${c.leadsGenerated}, emailsSent=${c.emailsSent}`);
  }

  console.log(`\nTotal Leads: ${db.leads.length}`);
  console.log(`Total Emails in Queue: ${db.emailQueue.length}`);
  console.log(`  - Pending: ${db.emailQueue.filter(e => e.status === "pending").length}`);
  console.log(`  - Sent: ${db.emailQueue.filter(e => e.status === "sent").length}`);
  console.log(`  - Rejected: ${db.emailQueue.filter(e => e.status === "rejected").length}`);
  console.log(`  - Approved: ${db.emailQueue.filter(e => e.status === "approved").length}`);
  console.log(`Total Campaigns: ${db.campaigns.length}`);
  console.log(`Activity Log Entries: ${db.activityLog.length}`);
  console.log(`\nData written to: ${dbPath}`);
  console.log("\nDone!");
}

main();
