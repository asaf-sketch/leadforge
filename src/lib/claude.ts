import Anthropic from "@anthropic-ai/sdk";

function getClient(): Anthropic {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("Missing ANTHROPIC_API_KEY environment variable");
  }
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
}

const MODEL = "claude-sonnet-4-5-20250514";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface GenerateEmailParams {
  recipientName: string;
  recipientCompany: string;
  recipientJobTitle: string;
  recipientIndustry: string;
  senderBusinessName: string;
  senderOffer: string;
  context?: string;
  /** Which email in the sequence (1 = initial, 2-4 = follow-ups) */
  sequenceStep?: number;
  /** The subject line from the initial email (for follow-ups to reply in-thread) */
  originalSubject?: string;
}

export interface GenerateMetaEmailParams {
  recipientName: string;
  recipientCompany: string;
  recipientIndustry: string;
}

export interface EmailResult {
  subject: string;
  body: string;
}

// ─── Client outreach email generation ────────────────────────────────────────

// Follow-up sequence prompts — each step has a different angle
const SEQUENCE_PROMPTS: Record<number, string> = {
  1: `Write a B2B outreach email. Be concise, punchy, and personalized. No fluff. No generic openers like "I hope this email finds you well." Get to the point in 3-5 sentences max.`,

  2: `Write a SHORT follow-up email (this is email #2 in a sequence — they didn't reply to the first one).
Rules:
- 2-3 sentences MAX
- Don't repeat the original pitch
- Try a different angle: share a quick insight, stat, or mini case study relevant to their industry
- Keep it casual and low-pressure
- Subject should be "Re: [original subject]" to keep it in the same thread`,

  3: `Write a SHORT follow-up email (this is email #3 in a sequence — they haven't replied to 2 previous emails).
Rules:
- 2-3 sentences MAX
- Use social proof: mention a result you achieved for a similar company/industry
- Ask a simple yes/no question to make replying easy
- Subject should be "Re: [original subject]" to keep it in the same thread`,

  4: `Write a FINAL break-up email (this is the last email — they haven't replied to 3 previous emails).
Rules:
- 2 sentences MAX
- Be direct: "Closing the loop" or "Last note from me"
- Give them an easy out while leaving the door open
- No hard sell — if they're interested, they'll reply
- Subject should be "Re: [original subject]" to keep it in the same thread`,
};

export async function generateEmail(
  params: GenerateEmailParams
): Promise<EmailResult> {
  const {
    recipientName,
    recipientCompany,
    recipientJobTitle,
    recipientIndustry,
    senderBusinessName,
    senderOffer,
    context,
    sequenceStep = 1,
    originalSubject,
  } = params;

  const prompt = SEQUENCE_PROMPTS[sequenceStep] || SEQUENCE_PROMPTS[1];

  const response = await getClient().messages.create({
    model: MODEL,
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `${prompt}

RECIPIENT:
- Name: ${recipientName}
- Company: ${recipientCompany}
- Job Title: ${recipientJobTitle}
- Industry: ${recipientIndustry}

SENDER:
- Business: ${senderBusinessName}
- Offer: ${senderOffer}
${context ? `\nADDITIONAL CONTEXT:\n${context}` : ""}
${originalSubject ? `\nORIGINAL SUBJECT LINE (use "Re: ${originalSubject}" as subject):\n${originalSubject}` : ""}

Return ONLY valid JSON in this exact format, nothing else:
{"subject": "...", "body": "..."}`,
      },
    ],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";
  const parsed = JSON.parse(text) as EmailResult;
  return parsed;
}

// ─── LeadForge meta email (self-selling AI pitch) ────────────────────────────

export async function generateMetaEmail(
  params: GenerateMetaEmailParams
): Promise<EmailResult> {
  const { recipientName, recipientCompany, recipientIndustry } = params;

  const response = await getClient().messages.create({
    model: MODEL,
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `Write a B2B outreach email from LeadForge — an AI-powered lead generation service that costs $499/month and delivers qualified leads on autopilot.

The hook: THIS email was written by our AI. The recipient is literally experiencing the product right now. If this email got their attention, imagine what it could do for their business.

Be concise, clever, self-aware. 3-5 sentences max. Make the meta angle the centerpiece — don't be preachy about it, just let it land naturally.

RECIPIENT:
- Name: ${recipientName}
- Company: ${recipientCompany}
- Industry: ${recipientIndustry}

Return ONLY valid JSON in this exact format, nothing else:
{"subject": "...", "body": "..."}`,
      },
    ],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";
  const parsed = JSON.parse(text) as EmailResult;
  return parsed;
}
