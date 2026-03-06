import { Zap, ExternalLink, CheckCircle2 } from "lucide-react";

const steps = [
  {
    num: 1,
    title: "Stripe — Product + Webhook + API Keys",
    time: "15 min",
    tabs: ["Products", "Webhooks", "API Keys"],
    instructions: [
      "Tab: Stripe Products — Click '+ Add product'",
      "Name: 'LeadForge - Launch Plan'",
      "Description: 'AI-powered B2B email outreach — 30 personalized emails/day'",
      "Add Price: $99.00 / month, recurring",
      "Save — copy the Price ID (starts with price_)",
      "Tab: Stripe Webhooks — Click '+ Add endpoint'",
      "Endpoint URL: https://YOUR-DOMAIN.com/api/stripe/webhook",
      "Events: checkout.session.completed, customer.subscription.deleted, invoice.payment_failed",
      "Save — copy Webhook Signing Secret (starts with whsec_)",
      "Tab: Stripe API Keys — copy Publishable key (pk_live_) and Secret key (sk_live_)",
    ],
    envVars: [
      "STRIPE_SECRET_KEY=sk_live_...",
      "STRIPE_WEBHOOK_SECRET=whsec_...",
      "STRIPE_PRICE_ID=price_...",
      "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...",
    ],
    note: "Start with TEST keys (sk_test_, pk_test_). Switch to LIVE when ready.",
  },
  {
    num: 2,
    title: "Domains — Buy 3 Domains",
    time: "15 min",
    tabs: ["Namecheap"],
    instructions: [
      "Tab: Namecheap — search and buy 3 domains:",
      "1. leadforge.ai (or .com) — main website",
      "2. leadforge-mail.com — sending domain #1",
      "3. getleadforge.com — sending domain #2",
      "Main domain = website. Sending domains = outbound campaigns. NEVER send campaigns from main domain.",
      "DNS setup happens in steps 3 (Instantly) and 4 (Railway)",
    ],
    envVars: [],
    note: "Sending domains protect your main domain's reputation. If one gets flagged, the other continues.",
  },
  {
    num: 3,
    title: "Instantly — Email Sending Infrastructure",
    time: "20 min",
    tabs: ["Instantly"],
    instructions: [
      "Tab: Instantly — sign up or log in",
      "Pick Growth plan ($30/mo) or Hypergrowth ($77.6/mo)",
      "Go to Accounts → Add Email Account for each sending domain:",
      "  - asaf@leadforge-mail.com",
      "  - hello@getleadforge.com",
      "Instantly will guide you through DNS setup (SPF, DKIM, DMARC) for each domain",
      "For EACH sending domain, add DNS records at Namecheap:",
      "  - TXT record (SPF): v=spf1 include:instantly.ai ~all",
      "  - CNAME record (DKIM): Instantly provides the value",
      "  - TXT record (DMARC): v=DMARC1; p=none;",
      "Enable Warm-Up for all email accounts — this takes 14-21 days",
      "Go to Settings → API → copy the API key",
    ],
    envVars: [
      "INSTANTLY_API_KEY=...",
    ],
    note: "IMPORTANT: Do NOT send real emails until warm-up is done (14-21 days). Start warm-up NOW.",
  },
  {
    num: 4,
    title: "Apollo — Prospect Research",
    time: "10 min",
    tabs: ["Apollo"],
    instructions: [
      "Tab: Apollo — sign up or log in",
      "Free plan = 50 credits/month. Basic plan ($49/mo) = 900 credits/month",
      "For 20 clients × 30 prospects/day, you need ~900/day = paid plan",
      "Go to Settings → Integrations → API → generate API key",
      "Copy the API key",
    ],
    envVars: [
      "APOLLO_API_KEY=...",
    ],
    note: "Start with free tier for testing. Upgrade when you have paying clients.",
  },
  {
    num: 5,
    title: "Anthropic (Claude) — Email Generation",
    time: "5 min",
    tabs: ["Anthropic"],
    instructions: [
      "Tab: Anthropic Console — sign up or log in",
      "Create a new API key",
      "Add billing (pay-as-you-go)",
      "Cost: ~$0.003 per email = ~$2-3/month per client",
    ],
    envVars: [
      "ANTHROPIC_API_KEY=sk-ant-...",
    ],
    note: "",
  },
  {
    num: 6,
    title: "Railway — Deploy the App",
    time: "15 min",
    tabs: ["Railway"],
    instructions: [
      "First: push code to GitHub (git init, git add, git commit, git push)",
      "Tab: Railway — sign up or log in",
      "Click 'New Project' → 'Deploy from GitHub Repo'",
      "Select the leadforge repository",
      "Go to Variables tab — add ALL environment variables from steps 1-5:",
      "  ADMIN_PASSWORD=your_secure_password",
      "  STRIPE_SECRET_KEY=...",
      "  STRIPE_WEBHOOK_SECRET=...",
      "  STRIPE_PRICE_ID=...",
      "  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=...",
      "  INSTANTLY_API_KEY=...",
      "  APOLLO_API_KEY=...",
      "  ANTHROPIC_API_KEY=...",
      "  NEXT_PUBLIC_BASE_URL=https://leadforge.ai",
      "  NEXT_PUBLIC_APP_URL=https://leadforge.ai",
      "  PORT=4000",
      "Go to Settings → Domains → Add Custom Domain → leadforge.ai",
      "Railway gives you DNS values — add them at Namecheap:",
      "  CNAME: www → railway value",
      "  A record: @ → railway IP",
      "Wait for SSL certificate (automatic, few minutes)",
    ],
    envVars: [],
    note: "After deploy, test: https://leadforge.ai (landing page) and https://leadforge.ai/admin (dashboard)",
  },
];

export default function LaunchSetupPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
            <Zap className="h-4 w-4 text-emerald-600" />
          </div>
          <span className="text-[15px] font-semibold text-gray-900">LeadForge — Launch Setup Guide</span>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-6 py-10">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Go Live Checklist</h1>
          <p className="text-gray-500">Complete each step in order. Every tab you need is already open in this browser window.</p>
        </div>

        <div className="space-y-6">
          {steps.map((step) => (
            <div key={step.num} className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-white text-[13px] font-bold">
                    {step.num}
                  </div>
                  <div>
                    <h2 className="text-[16px] font-bold text-gray-900">{step.title}</h2>
                    <p className="text-[12px] text-gray-400">{step.time} — Tabs: {step.tabs.join(", ")}</p>
                  </div>
                </div>
              </div>

              <div className="px-6 py-5 space-y-4">
                <ol className="space-y-2">
                  {step.instructions.map((instruction, i) => (
                    <li key={i} className="flex gap-3 text-[14px]">
                      <span className="text-gray-300 font-mono text-[12px] mt-0.5 w-5 text-right flex-shrink-0">
                        {instruction.startsWith("  ") ? "" : `${i + 1}.`}
                      </span>
                      <span className={`${instruction.startsWith("  ") ? "text-gray-500 pl-2 font-mono text-[13px]" : "text-gray-700"}`}>
                        {instruction}
                      </span>
                    </li>
                  ))}
                </ol>

                {step.envVars.length > 0 && (
                  <div className="rounded-lg bg-gray-900 p-4">
                    <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-2 font-semibold">Environment Variables to Save</p>
                    {step.envVars.map((v) => (
                      <div key={v} className="font-mono text-[13px] text-emerald-400">{v}</div>
                    ))}
                  </div>
                )}

                {step.note && (
                  <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3">
                    <p className="text-[13px] text-amber-800">{step.note}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Final checklist */}
        <div className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Final Verification
          </h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {[
              "Landing page loads at your domain",
              "Stripe test checkout works (card: 4242 4242 4242 4242)",
              "Webhook receives events (check Stripe dashboard)",
              "Admin dashboard loads at /admin",
              "Onboarding form works after checkout",
              "Instantly email accounts connected",
              "Warm-up running on all sending accounts",
              "Apollo API returns prospects",
              "Claude API generates emails",
              "hello@leadforge.ai receives email",
            ].map((item) => (
              <label key={item} className="flex items-start gap-2 text-[13px] text-gray-700 cursor-pointer">
                <input type="checkbox" className="mt-0.5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500" />
                {item}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6 text-center text-[12px] text-gray-400 pb-10">
          This page is only visible locally. It will not be deployed to production.
        </div>
      </div>
    </div>
  );
}
