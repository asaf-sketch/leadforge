# LeadForge Launch Checklist

## Asaf's Tasks (Manual)

### Stripe Setup
- [ ] Create Stripe account at stripe.com
- [ ] Copy business description from STRIPE-SETUP.md
- [ ] Copy product description from STRIPE-SETUP.md
- [ ] Copy fulfillment description from STRIPE-SETUP.md
- [ ] Set statement descriptor: "LEADFORGE MARKETING"
- [ ] Enable Stripe Radar (fraud prevention)
- [ ] Create subscription products ($499 Starter, $999 Growth)
- [ ] Enable customer receipt emails
- [ ] Add STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET to .env

### Virtual Address
- [ ] Open iPostal1 account in Miami, FL
- [ ] Get the full address
- [ ] Send address to Claude to update website + legal pages

### Domain & Email
- [ ] Purchase domain: leadforge.ai (or alternative)
- [ ] Set up email: hello@leadforge.ai
- [ ] Set up DNS records (MX, SPF, DKIM, DMARC)
- [ ] Purchase 2 warm-up domains (leadforge-mail.com, etc.)
- [ ] Set up mailboxes on warm-up domains via Instantly

### API Keys
- [ ] Get Apollo API key → add to .env as APOLLO_API_KEY
- [ ] Get Anthropic (Claude) API key → add to .env as ANTHROPIC_API_KEY
- [ ] Get Instantly API key → add to .env as INSTANTLY_API_KEY
- [ ] (Optional) Get Prospeo API key → PROSPEO_API_KEY
- [ ] (Optional) Get Hunter API key → HUNTER_API_KEY

### Legal
- [ ] Register LLC in Florida (or existing entity)
- [ ] Update company name in legal pages if different from "LeadForge LLC"

### Hosting
- [ ] Deploy to Vercel / VPS
- [ ] Connect domain
- [ ] Set environment variables on hosting platform
- [ ] Verify all pages load in production

### Pre-Launch Testing
- [ ] Test Stripe checkout flow end-to-end
- [ ] Test onboarding form submission
- [ ] Verify admin dashboard works with real data
- [ ] Run one test campaign manually
- [ ] Verify email delivery & deliverability

---

## Claude's Tasks (Already Done ✅)

- [x] Landing page with agency language (Stripe-compliant)
- [x] Terms of Service page
- [x] Privacy Policy page
- [x] Refund Policy page
- [x] About page
- [x] Services section on landing page
- [x] Multi-tier pricing (Starter $499 / Growth $999 / Enterprise custom)
- [x] Footer with legal links, address, company name
- [x] Stripe setup copy-paste guide (STRIPE-SETUP.md)
- [x] Blog with 3 SEO articles
- [x] Admin dashboard with 5 tabs
- [x] Email approval queue system
- [x] Follow-up email sequence system (4 emails over 14 days)
- [x] Prospect provider abstraction (Apollo/Prospeo/Hunter)
- [x] Automated safeguards system
- [x] Campaign runner script
- [x] Email sender script
- [x] Financial dashboard
- [x] Operations playbook
- [x] Business plan

---

## After Address Update (Claude will do)
- [ ] Update Footer component with full Miami address
- [ ] Update Terms of Service — replace [ADDRESS — TO BE UPDATED]
- [ ] Update Privacy Policy — replace [ADDRESS — TO BE UPDATED]
- [ ] Update Refund Policy — replace [ADDRESS — TO BE UPDATED]
- [ ] Update About page with full address
- [ ] Regenerate PDF with updated address
