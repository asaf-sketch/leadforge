# LeadForge — Launch Guide

Complete step-by-step instructions to go from code to live service.

---

## Prerequisites

- [ ] Domain purchased (e.g., leadforge.ai)
- [ ] Stripe account
- [ ] GitHub account
- [ ] Instantly.ai account
- [ ] Apollo.io account
- [ ] Anthropic API key (Claude)

---

## Step 1: Stripe Setup (15 min)

You can use your existing Stripe account — just create a new Product for LeadForge.

### 1.1 Create the Product
1. Go to https://dashboard.stripe.com/products
2. Click **+ Add product**
3. Fill in:
   - **Name:** `LeadForge - Launch Plan`
   - **Description:** `AI-powered B2B email outreach — 30 personalized emails/day`
4. Under **Pricing**, add TWO prices:
   - **Price 1 (Launch):** $99/month, recurring → this is the first month
   - **Price 2 (Standard):** $499/month, recurring → this is after trial
5. Save and copy the **Price ID** for the $99 price (starts with `price_`)

### 1.2 Create Webhook Endpoint
1. Go to https://dashboard.stripe.com/webhooks
2. Click **+ Add endpoint**
3. URL: `https://yourdomain.com/api/stripe/webhook`
4. Select events:
   - `checkout.session.completed`
   - `customer.subscription.deleted`
   - `invoice.payment_failed`
5. Copy the **Webhook Signing Secret** (starts with `whsec_`)

### 1.3 Get API Keys
1. Go to https://dashboard.stripe.com/apikeys
2. Copy:
   - **Publishable key** (starts with `pk_live_`)
   - **Secret key** (starts with `sk_live_`)

### 1.4 Note Down These Values
```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID=price_...        (the $99 one)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

> **Important:** Start in TEST mode first (`sk_test_`, `pk_test_`). Switch to LIVE when ready.

---

## Step 2: Domain & Email Setup (30 min)

### 2.1 Buy Domains
You need 3 domains:
- **Main domain** — `leadforge.ai` (or .com) — for the website
- **Sending domain 1** — `leadforge-mail.com` — for cold email sending
- **Sending domain 2** — `getleadforge.com` — backup sending domain

Buy from Namecheap, GoDaddy, or Cloudflare Registrar.

### 2.2 Why 3 Domains?
- Your **main domain** hosts the website and receives business email. You NEVER send cold email from this domain.
- **Sending domains** are used by Instantly to send outreach. If one gets flagged, the other continues.
- This protects your main domain's reputation.

### 2.3 DNS Records for Main Domain
Point your main domain to Railway:
1. In your domain registrar, add:
   - **CNAME** record: `www` → (Railway will give you a value)
   - **A** record: `@` → (Railway will give you the IP)
2. Railway provides these values after you add a custom domain (Step 4).

### 2.4 Email for Main Domain
Set up email receiving on the main domain (for hello@leadforge.ai):
- **Option A:** Google Workspace — $7/month, professional
- **Option B:** Zoho Mail — Free for 1 user
- **Option C:** Cloudflare Email Routing — Free, forwards to your Gmail

---

## Step 3: Instantly.ai Setup (20 min)

Instantly is the email sending infrastructure.

### 3.1 Create Account
1. Go to https://instantly.ai and sign up
2. Pick the Growth plan ($30/month for 1000 emails/month) or Hypergrowth ($77.6/month for 25,000)

### 3.2 Connect Sending Domains
1. Go to **Accounts** → **Add Email Account**
2. For each sending domain, create 1-2 email accounts:
   - `asaf@leadforge-mail.com`
   - `hello@getleadforge.com`
3. Instantly will guide you through DNS setup (SPF, DKIM, DMARC) for each domain

### 3.3 DNS Records for Sending Domains
For EACH sending domain, add these DNS records (Instantly provides exact values):
- **TXT** record for SPF: `v=spf1 include:instantly.ai ~all`
- **CNAME** record for DKIM: Instantly provides this
- **TXT** record for DMARC: `v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.com`

### 3.4 Warm-Up
1. Enable **Warm-Up** for each email account in Instantly
2. Let it run for **14-21 days** before sending real campaigns
3. Start sending real emails only after warm-up is done
4. Begin with 5-10 emails/day, increase to 30/day over 2 weeks

### 3.5 Get API Key
1. Go to **Settings** → **API**
2. Copy the API key

```
INSTANTLY_API_KEY=...
```

---

## Step 4: Railway Deployment (15 min)

### 4.1 Push to GitHub
```bash
cd leadforge
git init
git add .
git commit -m "Initial commit — LeadForge v1"
git remote add origin https://github.com/YOUR_USERNAME/leadforge.git
git push -u origin main
```

**Important:** Make sure `.env` is in `.gitignore` (never push secrets to GitHub).

### 4.2 Create Railway Project
1. Go to https://railway.app and sign up
2. Click **New Project** → **Deploy from GitHub Repo**
3. Select the `leadforge` repository
4. Railway auto-detects it's a Next.js app

### 4.3 Add Environment Variables
In Railway dashboard → your project → **Variables**, add ALL of these:
```
ADMIN_PASSWORD=your_secure_password_here
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
INSTANTLY_API_KEY=...
APOLLO_API_KEY=...
ANTHROPIC_API_KEY=sk-ant-...
NEXT_PUBLIC_BASE_URL=https://leadforge.ai
PORT=4000
```

### 4.4 Add Custom Domain
1. In Railway → **Settings** → **Domains**
2. Click **Add Custom Domain**
3. Enter `leadforge.ai`
4. Railway gives you DNS values — add them in your domain registrar (Step 2.3)
5. Wait for SSL certificate (automatic, takes a few minutes)

### 4.5 Set Up Cron Jobs
Railway supports cron via `railway.toml` or you can use an external cron service.

Create `railway.toml` in project root:
```toml
[build]
builder = "nixpacks"

[deploy]
startCommand = "npm start"
```

For cron jobs, use https://cron-job.org (free):
- **Campaign Runner:** `GET https://leadforge.ai/api/campaigns?password=YOUR_PASSWORD` — Every day at 9:00 AM EST
- **Send Approved:** Call the send-approved script endpoint — Every 30 minutes

> Alternative: We can create an API route `/api/cron/run` that runs both scripts, protected by a secret key.

### 4.6 Verify Deployment
1. Visit `https://leadforge.ai` — landing page should load
2. Visit `https://leadforge.ai/admin` — login with your ADMIN_PASSWORD
3. Test Stripe checkout in test mode
4. Check Stripe webhook delivery in Stripe dashboard

---

## Step 5: Apollo.io Setup (10 min)

Apollo provides prospect data (names, emails, companies, job titles).

### 5.1 Create Account
1. Go to https://apollo.io and sign up
2. Free plan gives 50 credits/month
3. Basic plan ($49/month) gives 900 credits/month — recommended

### 5.2 Get API Key
1. Go to **Settings** → **Integrations** → **API**
2. Generate and copy the API key

```
APOLLO_API_KEY=...
```

---

## Step 6: Anthropic (Claude) API Setup (5 min)

Claude generates the personalized emails.

### 6.1 Get API Key
1. Go to https://console.anthropic.com
2. Create an API key
3. Add billing (pay-as-you-go, ~$0.003 per email generated)

```
ANTHROPIC_API_KEY=sk-ant-...
```

---

## Step 7: Go-Live Checklist

### Before First Client:
- [ ] Landing page live at leadforge.ai
- [ ] Stripe checkout works (test with test card `4242 4242 4242 4242`)
- [ ] Stripe webhook receives events
- [ ] Admin dashboard accessible and data loads
- [ ] Email sending domains set up in Instantly
- [ ] Warm-up running for at least 14 days
- [ ] Apollo API returning prospect results
- [ ] Claude API generating emails
- [ ] Cron jobs running (campaign runner + send approved)
- [ ] hello@leadforge.ai receiving email

### Before Sending Cold Emails:
- [ ] Sending domains fully warmed up (21 days recommended)
- [ ] SPF/DKIM/DMARC passing for all sending domains (check with mail-tester.com)
- [ ] Auto-approve is OFF (review first emails manually)
- [ ] CAN-SPAM compliant: physical address + unsubscribe link in every email

### Stripe Live Mode:
- [ ] Switch all `sk_test_` keys to `sk_live_` keys
- [ ] Update webhook endpoint to use live signing secret
- [ ] Test one real $1 charge to yourself, then refund it

---

## Step 8: First Client Onboarding Flow

When someone pays on the website:
1. Stripe checkout → webhook fires → client created in DB with status "onboarding"
2. Client fills onboarding form (business name, industry, targeting, offer)
3. Status changes to "active"
4. Campaign runner finds prospects via Apollo next morning
5. Claude generates personalized emails
6. Emails go to approval queue (if auto-approve is off)
7. You review and approve in admin dashboard
8. send-approved script sends via Instantly
9. You monitor replies and leads in the dashboard

---

## Monthly Costs Summary

| Service | Cost | Notes |
|---------|------|-------|
| Railway | $5 | Hobby plan |
| Instantly | $30-78 | Depends on volume |
| Apollo | $0-49 | Free tier for first few clients |
| Claude API | ~$5-15 | ~$0.003/email × 30/day × 20 clients |
| Sending domains (×2) | ~$20/year | One-time annual |
| Main domain | ~$12/year | One-time annual |
| Email (Google Workspace) | $7 | Optional, can use free alternative |
| **Total** | **~$50-155/month** | |

With even 1 client at $99/month, you're profitable. At 5 clients you're at ~$500-2500/month revenue vs ~$100/month costs.

---

## Quick Reference — All Environment Variables

```env
# Admin
ADMIN_PASSWORD=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_ID=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Instantly (email sending)
INSTANTLY_API_KEY=

# Apollo (prospect research)
APOLLO_API_KEY=

# Anthropic (email generation)
ANTHROPIC_API_KEY=

# App
NEXT_PUBLIC_BASE_URL=https://leadforge.ai
PORT=4000
```
