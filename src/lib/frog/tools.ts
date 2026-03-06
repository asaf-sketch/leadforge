import type Anthropic from "@anthropic-ai/sdk";

type Tool = Anthropic.Messages.Tool;

export const FROG_TOOLS: Tool[] = [
  // ─── Read Tools ─────────────────────────────────────────────────────────────
  {
    name: "get_dashboard_stats",
    description: "Get overview KPIs: total clients, active clients, MRR, total leads, total emails sent, pending emails count, total campaigns",
    input_schema: { type: "object" as const, properties: {}, required: [] },
  },
  {
    name: "list_clients",
    description: "List all clients with optional status filter. Returns client details including business name, industry, targets, status, and email/lead counts.",
    input_schema: {
      type: "object" as const,
      properties: {
        status: {
          type: "string",
          enum: ["onboarding", "active", "paused", "cancelled", "waitlisted"],
          description: "Filter by client status (optional, returns all if omitted)",
        },
      },
      required: [],
    },
  },
  {
    name: "get_client_detail",
    description: "Get full detail for a specific client including their leads, emails in queue, and recent activity",
    input_schema: {
      type: "object" as const,
      properties: {
        client_id: { type: "string", description: "Client ID" },
      },
      required: ["client_id"],
    },
  },
  {
    name: "list_email_queue",
    description: "List emails in the queue with optional filters by status and/or client",
    input_schema: {
      type: "object" as const,
      properties: {
        status: {
          type: "string",
          enum: ["pending", "approved", "rejected", "sent"],
          description: "Filter by email status",
        },
        client_id: { type: "string", description: "Filter by client ID" },
      },
      required: [],
    },
  },
  {
    name: "get_activity_log",
    description: "Get recent activity log entries with optional filters",
    input_schema: {
      type: "object" as const,
      properties: {
        limit: { type: "number", description: "Max entries to return (default 20)" },
        client_id: { type: "string", description: "Filter by client ID" },
        type: { type: "string", description: "Filter by activity type" },
      },
      required: [],
    },
  },
  {
    name: "get_settings",
    description: "Get current system settings (max clients, auto-approve, daily limits, follow-up config, global pause status)",
    input_schema: { type: "object" as const, properties: {}, required: [] },
  },
  {
    name: "run_health_check",
    description: "Run a full safeguard/health check on all active clients. Returns health scores, alerts, and any auto-actions taken.",
    input_schema: { type: "object" as const, properties: {}, required: [] },
  },
  {
    name: "get_automation_status",
    description: "Get recent automation runs and current schedule configuration",
    input_schema: { type: "object" as const, properties: {}, required: [] },
  },

  // ─── Write Tools ────────────────────────────────────────────────────────────
  {
    name: "update_settings",
    description: "Update system settings. Provide only the fields you want to change.",
    input_schema: {
      type: "object" as const,
      properties: {
        maxClients: { type: "number", description: "Maximum number of clients" },
        autoApproveEmails: { type: "boolean", description: "Auto-approve generated emails" },
        dailyEmailLimitPerClient: { type: "number", description: "Max emails per client per day" },
        globalPaused: { type: "boolean", description: "Pause all operations" },
        followUpEnabled: { type: "boolean", description: "Enable follow-up sequences" },
        followUpDelays: {
          type: "array",
          items: { type: "number" },
          description: "Days between follow-ups [step1→2, step2→3, step3→4]",
        },
      },
      required: [],
    },
  },
  {
    name: "pause_resume_client",
    description: "Pause or resume a specific client",
    input_schema: {
      type: "object" as const,
      properties: {
        client_id: { type: "string", description: "Client ID" },
        action: { type: "string", enum: ["pause", "resume"], description: "Pause or resume" },
      },
      required: ["client_id", "action"],
    },
  },
  {
    name: "review_emails",
    description: "Approve or reject emails in the queue. Can target specific IDs or all pending emails.",
    input_schema: {
      type: "object" as const,
      properties: {
        action: { type: "string", enum: ["approve", "reject"], description: "Approve or reject" },
        email_ids: {
          type: "array",
          items: { type: "string" },
          description: "Specific email IDs to review (if omitted, applies to ALL pending)",
        },
        client_id: { type: "string", description: "Only review emails for this client" },
      },
      required: ["action"],
    },
  },

  // ─── External API Tools ─────────────────────────────────────────────────────
  {
    name: "find_leads",
    description: "Search for new leads/prospects using the configured provider (Apollo.io). Returns matching prospects by industry, location, company size, and job titles.",
    input_schema: {
      type: "object" as const,
      properties: {
        client_id: { type: "string", description: "Find leads matching this client's ICP" },
        industry: { type: "string", description: "Target industry (overrides client setting)" },
        location: { type: "string", description: "Target location (overrides client setting)" },
        job_titles: {
          type: "array",
          items: { type: "string" },
          description: "Job titles to target",
        },
        limit: { type: "number", description: "Max leads to find (default 10)" },
      },
      required: [],
    },
  },
  {
    name: "generate_email",
    description: "Generate a personalized email for a specific lead using Claude AI",
    input_schema: {
      type: "object" as const,
      properties: {
        lead_id: { type: "string", description: "Lead ID to generate email for" },
        client_id: { type: "string", description: "Client ID (sender)" },
        sequence_step: { type: "number", description: "Sequence step 1-4 (default 1)" },
      },
      required: ["lead_id", "client_id"],
    },
  },
  {
    name: "send_approved_emails",
    description: "Send all approved emails via Instantly.ai. Requires INSTANTLY_API_KEY to be configured.",
    input_schema: { type: "object" as const, properties: {}, required: [] },
  },

  // ─── Automation Tools ───────────────────────────────────────────────────────
  {
    name: "run_daily_pipeline",
    description: "Run the daily campaign pipeline: find leads + generate emails for all active clients (or a specific one). This uses Claude API for email generation.",
    input_schema: {
      type: "object" as const,
      properties: {
        client_id: { type: "string", description: "Run for specific client only (optional, runs all if omitted)" },
      },
      required: [],
    },
  },
  {
    name: "update_automation_schedule",
    description: "Enable/disable and configure automation cron jobs",
    input_schema: {
      type: "object" as const,
      properties: {
        dailyPipelineEnabled: { type: "boolean" },
        dailyPipelineTime: { type: "string", description: "Time in HH:MM format" },
        sendApprovedEnabled: { type: "boolean" },
        sendApprovedInterval: { type: "number", description: "Minutes between send runs" },
      },
      required: [],
    },
  },
];
