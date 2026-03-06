/**
 * LeadForge Self-Outreach Script
 *
 * This script IS the business. It:
 * 1. Finds B2B businesses via Apollo.io
 * 2. Generates the "meta pitch" email via Claude (the email IS the demo)
 * 3. Adds them to an Instantly.ai campaign
 *
 * Run: npm run outreach
 */

import { searchPeople } from "../src/lib/apollo";
import { generateMetaEmail } from "../src/lib/claude";
import { addLeadToCampaign, createCampaign, listCampaigns } from "../src/lib/instantly";
import * as fs from "fs/promises";
import * as path from "path";

// --- Configuration ---
const TARGETS = [
  {
    name: "Commercial Cleaning",
    industry: "Facilities Management",
    jobTitles: ["Owner", "CEO", "Founder", "President"],
    location: "United States",
    companySize: "11-50",
  },
  {
    name: "IT Services",
    industry: "Information Technology",
    jobTitles: ["Owner", "CEO", "Managing Director", "Founder"],
    location: "United States",
    companySize: "11-100",
  },
  {
    name: "Marketing Agencies",
    industry: "Marketing and Advertising",
    jobTitles: ["Owner", "CEO", "Founder", "Managing Director"],
    location: "United States",
    companySize: "5-50",
  },
  {
    name: "Accounting Firms",
    industry: "Accounting",
    jobTitles: ["Managing Partner", "Owner", "Founder", "Principal"],
    location: "United States",
    companySize: "5-50",
  },
  {
    name: "Recruiting Agencies",
    industry: "Staffing and Recruiting",
    jobTitles: ["Owner", "CEO", "Founder", "Managing Director"],
    location: "United States",
    companySize: "5-50",
  },
];

const DAILY_LIMIT = 200;
const CAMPAIGN_NAME = "LeadForge Meta Outreach";

// --- Logging ---
function log(msg: string) {
  const ts = new Date().toISOString().slice(0, 19);
  console.log(`[${ts}] ${msg}`);
}

// --- Main ---
async function main() {
  log("=== LeadForge Outreach Script ===");
  log(`Daily limit: ${DAILY_LIMIT} emails`);

  // Check env
  if (!process.env.APOLLO_API_KEY) {
    console.error("ERROR: APOLLO_API_KEY not set. Add it to .env.local");
    process.exit(1);
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("ERROR: ANTHROPIC_API_KEY not set. Add it to .env.local");
    process.exit(1);
  }
  if (!process.env.INSTANTLY_API_KEY) {
    console.error("ERROR: INSTANTLY_API_KEY not set. Add it to .env.local");
    process.exit(1);
  }

  // Load already-contacted list to avoid duplicates
  const contactedPath = path.join(process.cwd(), "data", "contacted.json");
  let contacted: Set<string>;
  try {
    const data = await fs.readFile(contactedPath, "utf-8");
    contacted = new Set(JSON.parse(data));
  } catch {
    contacted = new Set();
  }
  log(`Already contacted: ${contacted.size} prospects`);

  // Find or create Instantly campaign
  let campaignId: string;
  const campaigns = await listCampaigns();
  const existing = campaigns.find((c: { name: string }) => c.name === CAMPAIGN_NAME);
  if (existing) {
    campaignId = existing.id;
    log(`Using existing campaign: ${campaignId}`);
  } else {
    const senderEmail = process.env.LEADFORGE_SENDER_EMAIL || "outreach@leadforge.ai";
    campaignId = await createCampaign(CAMPAIGN_NAME, senderEmail);
    log(`Created new campaign: ${campaignId}`);
  }

  // Find prospects from each target industry
  let totalAdded = 0;
  const leadsPerTarget = Math.ceil(DAILY_LIMIT / TARGETS.length);

  for (const target of TARGETS) {
    if (totalAdded >= DAILY_LIMIT) break;

    log(`\nSearching: ${target.name}...`);
    const remaining = Math.min(leadsPerTarget, DAILY_LIMIT - totalAdded);

    try {
      const prospects = await searchPeople({
        industry: target.industry,
        location: target.location,
        companySize: target.companySize,
        jobTitles: target.jobTitles,
        limit: remaining,
      });

      log(`Found ${prospects.length} prospects in ${target.name}`);

      // Filter out already contacted
      const fresh = prospects.filter((p) => p.email && !contacted.has(p.email));
      log(`${fresh.length} new prospects (after dedup)`);

      for (const prospect of fresh) {
        if (totalAdded >= DAILY_LIMIT) break;

        try {
          // Generate personalized meta email
          const email = await generateMetaEmail({
            recipientName: prospect.name.split(" ")[0],
            recipientCompany: prospect.company,
            recipientIndustry: target.name,
          });

          // Add to Instantly campaign
          await addLeadToCampaign(campaignId, {
            email: prospect.email,
            firstName: prospect.name.split(" ")[0],
            lastName: prospect.name.split(" ").slice(1).join(" "),
            companyName: prospect.company,
            variables: {
              subject: email.subject,
              body: email.body,
              industry: target.name,
            },
          });

          contacted.add(prospect.email);
          totalAdded++;

          if (totalAdded % 10 === 0) {
            log(`Progress: ${totalAdded}/${DAILY_LIMIT} emails queued`);
          }

          // Small delay to be respectful to APIs
          await new Promise((r) => setTimeout(r, 500));
        } catch (err) {
          log(`Error processing ${prospect.email}: ${err}`);
          continue;
        }
      }
    } catch (err) {
      log(`Error searching ${target.name}: ${err}`);
      continue;
    }
  }

  // Save contacted list
  await fs.writeFile(contactedPath, JSON.stringify([...contacted], null, 2));

  log(`\n=== Done! ===`);
  log(`Total queued today: ${totalAdded}`);
  log(`Total contacted all-time: ${contacted.size}`);
  log(`Campaign ID: ${campaignId}`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
