import { promises as fs } from "fs";
import path from "path";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Client {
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

export interface Lead {
  id: string;
  clientId: string;
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  status: "found" | "emailed" | "replied" | "converted";
  createdAt: string;
  /** How many emails have been sent to this lead (1 = initial, 2-4 = follow-ups) */
  sequenceStep: number;
  /** When the last email was sent to this lead */
  lastEmailedAt: string | null;
  /** If true, no more follow-ups will be sent */
  sequenceComplete: boolean;
}

export interface Campaign {
  id: string;
  clientId: string;
  name: string;
  status: "draft" | "active" | "paused" | "completed";
  emailsSent: number;
  replies: number;
  leadsGenerated: number;
  createdAt: string;
}

export interface Settings {
  maxClients: number;
  autoApproveEmails: boolean;
  dailyEmailLimitPerClient: number;
  globalPaused: boolean;
  /** Enable multi-step follow-up sequences (4 emails over 14 days) */
  followUpEnabled: boolean;
  /** Days between each follow-up email [after step 1, after step 2, after step 3] */
  followUpDelays: [number, number, number];
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  type: "client_joined" | "client_paused" | "client_resumed" | "client_cancelled" | "client_waitlisted" | "email_generated" | "email_approved" | "email_rejected" | "email_sent" | "lead_found" | "campaign_started" | "settings_changed" | "system";
  clientId: string | null;
  message: string;
  metadata?: Record<string, unknown>;
}

export interface EmailQueueItem {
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
  /** Which step in the sequence this email is (1 = initial, 2-4 = follow-ups) */
  sequenceStep: number;
}

export interface MetaOutreach {
  id: string;
  prospectName: string;
  prospectEmail: string;
  prospectCompany: string;
  prospectIndustry: string;
  prospectJobTitle: string;
  status: "contacted" | "replied" | "demo_scheduled" | "converted" | "lost";
  sequenceStep: number;
  emails: { subject: string; body: string; sentAt: string; step: number }[];
  createdAt: string;
  lastContactAt: string | null;
  notes: string;
}

export interface CompanyGoals {
  clientTarget: number;
  mrrTarget: number;
  monthlyNewClientGoal: number;
}

export interface DB {
  clients: Client[];
  leads: Lead[];
  campaigns: Campaign[];
  settings: Settings;
  activityLog: ActivityLogEntry[];
  emailQueue: EmailQueueItem[];
  metaOutreach: MetaOutreach[];
  companyGoals: CompanyGoals;
}

// ─── Paths ───────────────────────────────────────────────────────────────────

const DB_PATH = path.resolve(process.cwd(), "data", "db.json");

const DEFAULT_SETTINGS: Settings = {
  maxClients: 20,
  autoApproveEmails: false,
  dailyEmailLimitPerClient: 30,
  globalPaused: false,
  followUpEnabled: true,
  followUpDelays: [3, 7, 14], // Day 3: follow-up #1, Day 7: #2, Day 14: break-up
};

const DEFAULT_GOALS: CompanyGoals = {
  clientTarget: 20,
  mrrTarget: 10000,
  monthlyNewClientGoal: 3,
};

const EMPTY_DB: DB = {
  clients: [],
  leads: [],
  campaigns: [],
  settings: DEFAULT_SETTINGS,
  activityLog: [],
  emailQueue: [],
  metaOutreach: [],
  companyGoals: DEFAULT_GOALS,
};

const ACTIVITY_LOG_CAP = 5000;

// ─── Core read/write ─────────────────────────────────────────────────────────

export async function readDB(): Promise<DB> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const data = JSON.parse(raw);
    // Ensure new fields exist for backward compat
    return {
      clients: data.clients || [],
      leads: data.leads || [],
      campaigns: data.campaigns || [],
      settings: { ...DEFAULT_SETTINGS, ...(data.settings || {}) },
      activityLog: data.activityLog || [],
      emailQueue: data.emailQueue || [],
      metaOutreach: data.metaOutreach || [],
      companyGoals: { ...DEFAULT_GOALS, ...(data.companyGoals || {}) },
    };
  } catch {
    // File doesn't exist or is corrupt — initialize
    await writeDB(EMPTY_DB);
    return { ...EMPTY_DB };
  }
}

export async function writeDB(data: DB): Promise<void> {
  const dir = path.dirname(DB_PATH);
  await fs.mkdir(dir, { recursive: true });
  const tmpPath = DB_PATH + ".tmp";
  await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf-8");
  await fs.rename(tmpPath, DB_PATH);
}

// Bulk add leads in a single read/write cycle (avoids race conditions)
export async function addLeadsBulk(
  leads: Omit<Lead, "id" | "createdAt" | "sequenceStep" | "lastEmailedAt" | "sequenceComplete">[]
): Promise<Lead[]> {
  const db = await readDB();
  const newLeads: Lead[] = leads.map((lead) => ({
    ...lead,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    sequenceStep: 0,
    lastEmailedAt: null,
    sequenceComplete: false,
  }));
  db.leads.push(...newLeads);
  await writeDB(db);
  return newLeads;
}

// Bulk update email queue items in a single read/write cycle
export async function bulkUpdateEmailQueue(
  ids: string[],
  updates: Partial<Pick<EmailQueueItem, "status" | "reviewedAt" | "sentAt">>
): Promise<EmailQueueItem[]> {
  const db = await readDB();
  const updated: EmailQueueItem[] = [];
  for (const id of ids) {
    const idx = db.emailQueue.findIndex((e) => e.id === id);
    if (idx !== -1) {
      db.emailQueue[idx] = { ...db.emailQueue[idx], ...updates };
      updated.push(db.emailQueue[idx]);
    }
  }
  if (updated.length > 0) await writeDB(db);
  return updated;
}

// ─── Clients ─────────────────────────────────────────────────────────────────

export async function getClients(): Promise<Client[]> {
  const db = await readDB();
  return db.clients;
}

export async function addClient(
  client: Omit<Client, "id" | "createdAt" | "leadsGenerated" | "emailsSent">
): Promise<Client> {
  const db = await readDB();
  const newClient: Client = {
    ...client,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    leadsGenerated: 0,
    emailsSent: 0,
  };
  db.clients.push(newClient);
  await writeDB(db);
  return newClient;
}

export async function updateClient(
  id: string,
  updates: Partial<Omit<Client, "id" | "createdAt">>
): Promise<Client | null> {
  const db = await readDB();
  const idx = db.clients.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  db.clients[idx] = { ...db.clients[idx], ...updates };
  await writeDB(db);
  return db.clients[idx];
}

// ─── Leads ───────────────────────────────────────────────────────────────────

export async function getLeads(clientId?: string): Promise<Lead[]> {
  const db = await readDB();
  if (clientId) return db.leads.filter((l) => l.clientId === clientId);
  return db.leads;
}

export async function addLead(
  lead: Omit<Lead, "id" | "createdAt" | "sequenceStep" | "lastEmailedAt" | "sequenceComplete">
): Promise<Lead> {
  const db = await readDB();
  const newLead: Lead = {
    ...lead,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    sequenceStep: 0,
    lastEmailedAt: null,
    sequenceComplete: false,
  };
  db.leads.push(newLead);
  await writeDB(db);
  return newLead;
}

export async function updateLead(
  id: string,
  updates: Partial<Omit<Lead, "id" | "createdAt">>
): Promise<Lead | null> {
  const db = await readDB();
  const idx = db.leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  db.leads[idx] = { ...db.leads[idx], ...updates };
  await writeDB(db);
  return db.leads[idx];
}

// ─── Campaigns ───────────────────────────────────────────────────────────────

export async function getCampaigns(clientId?: string): Promise<Campaign[]> {
  const db = await readDB();
  if (clientId) return db.campaigns.filter((c) => c.clientId === clientId);
  return db.campaigns;
}

export async function addCampaign(
  campaign: Omit<Campaign, "id" | "createdAt" | "emailsSent" | "replies" | "leadsGenerated">
): Promise<Campaign> {
  const db = await readDB();
  const newCampaign: Campaign = {
    ...campaign,
    id: crypto.randomUUID(),
    emailsSent: 0,
    replies: 0,
    leadsGenerated: 0,
    createdAt: new Date().toISOString(),
  };
  db.campaigns.push(newCampaign);
  await writeDB(db);
  return newCampaign;
}

export async function updateCampaign(
  id: string,
  updates: Partial<Omit<Campaign, "id" | "createdAt">>
): Promise<Campaign | null> {
  const db = await readDB();
  const idx = db.campaigns.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  db.campaigns[idx] = { ...db.campaigns[idx], ...updates };
  await writeDB(db);
  return db.campaigns[idx];
}

// ─── Settings ────────────────────────────────────────────────────────────────

export async function getSettings(): Promise<Settings> {
  const db = await readDB();
  return db.settings;
}

export async function updateSettings(
  updates: Partial<Settings>
): Promise<Settings> {
  const db = await readDB();
  db.settings = { ...db.settings, ...updates };
  await writeDB(db);
  return db.settings;
}

// ─── Activity Log ────────────────────────────────────────────────────────────

export async function getActivityLog(
  options?: { clientId?: string; type?: string; limit?: number; offset?: number }
): Promise<{ entries: ActivityLogEntry[]; total: number }> {
  const db = await readDB();
  let entries = [...db.activityLog].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  if (options?.clientId) {
    entries = entries.filter((e) => e.clientId === options.clientId);
  }
  if (options?.type) {
    entries = entries.filter((e) => e.type === options.type);
  }

  const total = entries.length;
  const offset = options?.offset || 0;
  const limit = options?.limit || 50;
  entries = entries.slice(offset, offset + limit);

  return { entries, total };
}

export async function addActivity(
  entry: Omit<ActivityLogEntry, "id" | "timestamp">
): Promise<ActivityLogEntry> {
  const db = await readDB();
  const newEntry: ActivityLogEntry = {
    ...entry,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  };
  db.activityLog.push(newEntry);
  // Cap at 5000 entries
  if (db.activityLog.length > ACTIVITY_LOG_CAP) {
    db.activityLog = db.activityLog
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, ACTIVITY_LOG_CAP);
  }
  await writeDB(db);
  return newEntry;
}

// ─── Email Queue ─────────────────────────────────────────────────────────────

export async function getEmailQueue(
  options?: { clientId?: string; status?: string }
): Promise<EmailQueueItem[]> {
  const db = await readDB();
  let items = db.emailQueue;
  if (options?.clientId) {
    items = items.filter((e) => e.clientId === options.clientId);
  }
  if (options?.status) {
    items = items.filter((e) => e.status === options.status);
  }
  return items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function addEmailToQueue(
  item: Omit<EmailQueueItem, "id" | "createdAt" | "reviewedAt" | "sentAt" | "sequenceStep"> & { sequenceStep?: number }
): Promise<EmailQueueItem> {
  const db = await readDB();
  const newItem: EmailQueueItem = {
    ...item,
    sequenceStep: item.sequenceStep ?? 1,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    reviewedAt: null,
    sentAt: null,
  };
  db.emailQueue.push(newItem);
  await writeDB(db);
  return newItem;
}

export async function updateEmailQueueItem(
  id: string,
  updates: Partial<Pick<EmailQueueItem, "status" | "reviewedAt" | "sentAt">>
): Promise<EmailQueueItem | null> {
  const db = await readDB();
  const idx = db.emailQueue.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  db.emailQueue[idx] = { ...db.emailQueue[idx], ...updates };
  await writeDB(db);
  return db.emailQueue[idx];
}

// ─── Meta Outreach ──────────────────────────────────────────────────────────

export async function getMetaOutreach(): Promise<MetaOutreach[]> {
  const db = await readDB();
  return db.metaOutreach;
}

// ─── Company Goals ──────────────────────────────────────────────────────────

export async function getCompanyGoals(): Promise<CompanyGoals> {
  const db = await readDB();
  return db.companyGoals;
}

export async function updateCompanyGoals(
  updates: Partial<CompanyGoals>
): Promise<CompanyGoals> {
  const db = await readDB();
  db.companyGoals = { ...db.companyGoals, ...updates };
  await writeDB(db);
  return db.companyGoals;
}
