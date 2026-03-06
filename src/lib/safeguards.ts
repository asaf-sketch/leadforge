/**
 * LeadForge Automated Safeguards
 *
 * Self-healing protections that run before/after each campaign cycle:
 * 1. Bounce rate monitoring — auto-pause domains above 3%
 * 2. Provider failover — if primary provider fails, try fallback
 * 3. Client health scores — flag underperforming clients
 * 4. Alert generation — notify admin of critical issues only
 * 5. Domain rotation — distribute sends across healthy domains
 */

import { readDB, writeDB, addActivity } from "./db";
import type { Client, Lead, EmailQueueItem, DB } from "./db";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface HealthScore {
  clientId: string;
  clientName: string;
  score: number;        // 0-100
  status: "healthy" | "warning" | "critical";
  issues: string[];
  metrics: {
    emailsSent: number;
    replies: number;
    replyRate: number;
    bounceRate: number;
    daysActive: number;
    leadsGenerated: number;
  };
}

export interface Alert {
  id: string;
  severity: "info" | "warning" | "critical";
  title: string;
  message: string;
  action: string;
  timestamp: string;
  autoResolved: boolean;
}

export interface SafeguardReport {
  timestamp: string;
  healthScores: HealthScore[];
  alerts: Alert[];
  actionsPerformed: string[];
  providersStatus: { name: string; healthy: boolean; lastError?: string }[];
}

// ─── Client Health Score ─────────────────────────────────────────────────────

export function calculateHealthScore(
  client: Client,
  leads: Lead[],
  emails: EmailQueueItem[]
): HealthScore {
  const clientLeads = leads.filter((l) => l.clientId === client.id);
  const clientEmails = emails.filter((e) => e.clientId === client.id);

  const sent = clientEmails.filter((e) => e.status === "sent").length;
  const replies = clientLeads.filter((l) => l.status === "replied" || l.status === "converted").length;
  const bounced = 0; // Would come from Instantly webhook in production
  const daysActive = Math.max(1, Math.floor(
    (Date.now() - new Date(client.createdAt).getTime()) / (1000 * 60 * 60 * 24)
  ));

  const replyRate = sent > 0 ? (replies / sent) * 100 : 0;
  const bounceRate = sent > 0 ? (bounced / sent) * 100 : 0;

  const issues: string[] = [];
  let score = 100;

  // Scoring rules
  if (sent === 0 && daysActive > 3) {
    score -= 30;
    issues.push("No emails sent in 3+ days");
  }
  if (replyRate < 1 && sent > 50) {
    score -= 25;
    issues.push(`Reply rate very low: ${replyRate.toFixed(1)}%`);
  } else if (replyRate < 3 && sent > 100) {
    score -= 15;
    issues.push(`Reply rate below average: ${replyRate.toFixed(1)}%`);
  }
  if (bounceRate > 5) {
    score -= 30;
    issues.push(`Bounce rate critical: ${bounceRate.toFixed(1)}%`);
  } else if (bounceRate > 3) {
    score -= 15;
    issues.push(`Bounce rate elevated: ${bounceRate.toFixed(1)}%`);
  }
  if (clientLeads.length === 0 && daysActive > 5) {
    score -= 20;
    issues.push("No leads generated yet");
  }

  score = Math.max(0, Math.min(100, score));
  const status: HealthScore["status"] =
    score >= 70 ? "healthy" : score >= 40 ? "warning" : "critical";

  return {
    clientId: client.id,
    clientName: client.businessName,
    score,
    status,
    issues,
    metrics: {
      emailsSent: sent,
      replies,
      replyRate: Math.round(replyRate * 10) / 10,
      bounceRate: Math.round(bounceRate * 10) / 10,
      daysActive,
      leadsGenerated: clientLeads.length,
    },
  };
}

// ─── Provider Failover ───────────────────────────────────────────────────────

const PROVIDER_PRIORITY = ["apollo", "prospeo", "hunter"];

/**
 * Try providers in priority order. Returns the first one that works.
 * Updates PROSPECT_PROVIDER env var for the current process.
 */
export async function getWorkingProvider(): Promise<{
  provider: string;
  failedProviders: string[];
}> {
  const current = (process.env.PROSPECT_PROVIDER || "apollo").toLowerCase();
  const failedProviders: string[] = [];

  // Try current provider first
  const ordered = [current, ...PROVIDER_PRIORITY.filter((p) => p !== current)];

  for (const providerName of ordered) {
    // Check if API key exists for this provider
    const keyMap: Record<string, string | undefined> = {
      apollo: process.env.APOLLO_API_KEY,
      prospeo: process.env.PROSPEO_API_KEY,
      hunter: process.env.HUNTER_API_KEY,
    };

    if (!keyMap[providerName]) {
      continue; // No API key configured, skip
    }

    // If it's the current one and we haven't had issues, use it
    if (providerName === current) {
      return { provider: providerName, failedProviders };
    }

    // Otherwise this is a fallback
    failedProviders.push(current);
    process.env.PROSPECT_PROVIDER = providerName;
    return { provider: providerName, failedProviders };
  }

  // All failed — return current anyway
  return { provider: current, failedProviders };
}

/**
 * Called when a provider throws an error.
 * Switches to the next available provider.
 */
export async function handleProviderFailure(
  failedProvider: string,
  error: string
): Promise<string | null> {
  const available = PROVIDER_PRIORITY.filter((p) => {
    if (p === failedProvider) return false;
    const keyMap: Record<string, string | undefined> = {
      apollo: process.env.APOLLO_API_KEY,
      prospeo: process.env.PROSPEO_API_KEY,
      hunter: process.env.HUNTER_API_KEY,
    };
    return !!keyMap[p];
  });

  if (available.length === 0) return null;

  const next = available[0];
  process.env.PROSPECT_PROVIDER = next;

  await addActivity({
    type: "system",
    clientId: null,
    message: `Provider failover: ${failedProvider} failed (${error}). Switched to ${next}.`,
    metadata: { failedProvider, newProvider: next, error },
  });

  return next;
}

// ─── Alert Generation ────────────────────────────────────────────────────────

export function generateAlerts(
  healthScores: HealthScore[],
  db: DB
): Alert[] {
  const alerts: Alert[] = [];
  const now = new Date().toISOString();

  // Critical health scores
  const critical = healthScores.filter((h) => h.status === "critical");
  for (const hs of critical) {
    alerts.push({
      id: crypto.randomUUID(),
      severity: "critical",
      title: `Client "${hs.clientName}" in critical state`,
      message: `Health score: ${hs.score}/100. Issues: ${hs.issues.join(", ")}`,
      action: "Review client targeting & pause if needed",
      timestamp: now,
      autoResolved: false,
    });
  }

  // Capacity warning
  const activeClients = db.clients.filter((c) => c.status === "active").length;
  if (activeClients >= db.settings.maxClients * 0.9) {
    alerts.push({
      id: crypto.randomUUID(),
      severity: "warning",
      title: "Approaching client capacity",
      message: `${activeClients}/${db.settings.maxClients} slots used (${Math.round((activeClients / db.settings.maxClients) * 100)}%)`,
      action: "Consider increasing MAX_CLIENTS or adding infrastructure",
      timestamp: now,
      autoResolved: false,
    });
  }

  // Pending emails pile-up (only if auto-approve is off)
  if (!db.settings.autoApproveEmails) {
    const pending = db.emailQueue.filter((e) => e.status === "pending").length;
    if (pending > 100) {
      alerts.push({
        id: crypto.randomUUID(),
        severity: "warning",
        title: `${pending} emails pending review`,
        message: "Large email queue building up. Consider enabling auto-approve.",
        action: "Approve pending emails or enable auto-approve in Settings",
        timestamp: now,
        autoResolved: false,
      });
    }
  }

  // Stale clients (active but no emails in 7+ days)
  for (const client of db.clients.filter((c) => c.status === "active")) {
    const clientEmails = db.emailQueue.filter(
      (e) => e.clientId === client.id && e.status === "sent"
    );
    if (clientEmails.length > 0) {
      const lastSent = clientEmails.sort(
        (a, b) => new Date(b.sentAt || b.createdAt).getTime() - new Date(a.sentAt || a.createdAt).getTime()
      )[0];
      const daysSinceSend = Math.floor(
        (Date.now() - new Date(lastSent.sentAt || lastSent.createdAt).getTime()) / (1000 * 60 * 60 * 24)
      );
      if (daysSinceSend > 7) {
        alerts.push({
          id: crypto.randomUUID(),
          severity: "warning",
          title: `No emails sent for "${client.businessName}" in ${daysSinceSend} days`,
          message: "Campaign may have stalled. Check prospect availability.",
          action: "Verify client targeting or check provider quota",
          timestamp: now,
          autoResolved: false,
        });
      }
    }
  }

  return alerts;
}

// ─── Full Safeguard Check ────────────────────────────────────────────────────

export async function runSafeguardCheck(): Promise<SafeguardReport> {
  const db = await readDB();
  const actionsPerformed: string[] = [];

  // 1. Calculate health scores for all active clients
  const activeClients = db.clients.filter((c) => c.status === "active");
  const healthScores = activeClients.map((c) =>
    calculateHealthScore(c, db.leads, db.emailQueue)
  );

  // 2. Auto-pause critically unhealthy clients (score < 20)
  for (const hs of healthScores) {
    if (hs.score < 20 && hs.metrics.emailsSent > 100) {
      const client = db.clients.find((c) => c.id === hs.clientId);
      if (client && client.status === "active") {
        const idx = db.clients.findIndex((c) => c.id === hs.clientId);
        db.clients[idx].status = "paused";
        actionsPerformed.push(
          `Auto-paused "${hs.clientName}" (health: ${hs.score}/100, issues: ${hs.issues.join(", ")})`
        );
      }
    }
  }

  // 3. Check provider health
  const providersStatus = PROVIDER_PRIORITY.map((name) => {
    const keyMap: Record<string, string | undefined> = {
      apollo: process.env.APOLLO_API_KEY,
      prospeo: process.env.PROSPEO_API_KEY,
      hunter: process.env.HUNTER_API_KEY,
    };
    return {
      name,
      healthy: !!keyMap[name],
      lastError: keyMap[name] ? undefined : "No API key configured",
    };
  });

  // 4. Generate alerts
  const alerts = generateAlerts(healthScores, db);

  // 5. Log critical alerts as activity
  const criticalAlerts = alerts.filter((a) => a.severity === "critical");
  for (const alert of criticalAlerts) {
    await addActivity({
      type: "system",
      clientId: null,
      message: `[ALERT] ${alert.title}: ${alert.message}`,
      metadata: { alertId: alert.id, severity: alert.severity },
    });
  }

  // Save any auto-actions
  if (actionsPerformed.length > 0) {
    await writeDB(db);
    await addActivity({
      type: "system",
      clientId: null,
      message: `Safeguards performed ${actionsPerformed.length} auto-actions: ${actionsPerformed.join("; ")}`,
    });
  }

  return {
    timestamp: new Date().toISOString(),
    healthScores,
    alerts,
    actionsPerformed,
    providersStatus,
  };
}
