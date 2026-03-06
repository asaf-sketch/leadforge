"use client";

import { useState } from "react";
import {
  Zap,
  Search,
  PenTool,
  Inbox,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Target,
  Shield,
  X,
  BarChart3,
  Users,
  Mail,
  Headphones,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  FAQ data                                                           */
/* ------------------------------------------------------------------ */
const faqs = [
  {
    q: "What exactly does LeadForge do?",
    a: "We're a B2B marketing agency that manages outbound campaigns for your business. We handle everything — prospect research, campaign creation, personalized messaging, and campaign delivery. You focus on closing deals, we focus on filling your pipeline.",
  },
  {
    q: "Is outbound email marketing legal?",
    a: "Absolutely. B2B outbound marketing is fully legal under CAN-SPAM and GDPR when done correctly. Every campaign we manage includes proper sender identification, business address, and opt-out mechanisms. We maintain strict compliance on every send.",
  },
  {
    q: "How soon can I expect to see results?",
    a: "Most clients begin seeing engaged prospects within the first 1–2 weeks of their campaign launch. Results vary by industry, offer, and target market — but our personalized approach consistently outperforms generic outreach.",
  },
  {
    q: "What if I want to cancel?",
    a: "You can cancel anytime with written notice. Your campaigns remain active through the end of your current billing period. No lock-in contracts, no cancellation fees.",
  },
  {
    q: "Do I need to provide anything to get started?",
    a: "Just a short onboarding form describing your ideal customer profile — industry, company size, job titles, geography. We handle the rest: prospect research, campaign strategy, message creation, and delivery.",
  },
  {
    q: "Can I review campaigns before they go out?",
    a: "Yes. By default, every campaign goes through an approval queue where you review and approve messaging before delivery. You can also enable auto-approve once you're confident in the quality.",
  },
  {
    q: "How is this different from hiring a marketing freelancer?",
    a: "We combine AI-powered research and personalization with dedicated campaign infrastructure. You get the quality of a senior marketing strategist with the speed and consistency of automation — at a fraction of the cost of a full-time hire.",
  },
];

/* ------------------------------------------------------------------ */
/*  Services data                                                      */
/* ------------------------------------------------------------------ */
const services = [
  {
    icon: Search,
    title: "Prospect Research",
    desc: "We identify and verify decision-makers who match your ideal customer profile. Real companies, real contacts, verified information.",
  },
  {
    icon: PenTool,
    title: "Campaign Creation",
    desc: "AI-powered personalized messaging that references real details about each prospect. Not templates — individually crafted outreach.",
  },
  {
    icon: Mail,
    title: "Campaign Management",
    desc: "End-to-end campaign delivery with dedicated infrastructure, deliverability optimization, and multi-step follow-up sequences.",
  },
  {
    icon: BarChart3,
    title: "Reporting & Analytics",
    desc: "Full visibility into campaign performance — engagement metrics, prospect responses, pipeline tracking, and monthly reports.",
  },
];

/* ------------------------------------------------------------------ */
/*  Pricing tiers                                                      */
/* ------------------------------------------------------------------ */
const pricingTiers = [
  {
    name: "Starter",
    price: "$499",
    period: "/month",
    introPrice: "$99 first month",
    desc: "For small teams getting started with outbound marketing.",
    features: [
      "Campaign setup & strategy",
      "Prospect research & list building",
      "Personalized campaign creation",
      "Dedicated sending infrastructure",
      "Deliverability optimization",
      "Campaign approval queue",
      "Monthly performance report",
      "Email support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    price: "$999",
    period: "/month",
    desc: "For growing companies ready to scale their pipeline.",
    features: [
      "Everything in Starter, plus:",
      "Advanced prospect targeting",
      "Multi-step outreach sequences",
      "A/B campaign testing",
      "CRM integration support",
      "Weekly performance reports",
      "Priority support",
      "Dedicated account manager",
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For organizations with complex outbound needs.",
    features: [
      "Everything in Growth, plus:",
      "Custom campaign strategy",
      "Multiple market segments",
      "Advanced analytics & reporting",
      "API access",
      "Custom integrations",
      "Dedicated success team",
      "SLA guarantee",
    ],
    cta: "Contact Us",
    popular: false,
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* ── Nav ────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
              <Zap className="h-4 w-4 text-emerald-600" />
            </div>
            <span className="text-[15px] font-semibold text-gray-900 tracking-tight">
              LeadForge
            </span>
          </a>
          <div className="hidden sm:flex items-center gap-8">
            <a href="#services" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
              Services
            </a>
            <a href="#how-it-works" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
              How it works
            </a>
            <a href="#pricing" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
              Pricing
            </a>
            <a href="#faq" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
              FAQ
            </a>
            <a href="/blog" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
              Blog
            </a>
            <a href="/contact" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
              Contact
            </a>
            <a
              href="/api/stripe/checkout"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-[13px] font-medium text-white transition-all duration-200 hover:bg-emerald-700 shadow-sm"
            >
              Get Started
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
          {/* Mobile CTA */}
          <a
            href="/api/stripe/checkout"
            className="sm:hidden inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-[13px] font-medium text-white hover:bg-emerald-700 shadow-sm"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 px-6 sm:pt-40 sm:pb-28">
        {/* Subtle gradient mesh */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-emerald-100/40 blur-[120px]" />
          <div className="absolute -top-20 -left-20 h-[400px] w-[400px] rounded-full bg-blue-50/50 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-200/60 bg-emerald-50/50 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-emerald-700">
              B2B Lead Generation & Campaign Management
            </span>
          </div>

          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl font-extrabold leading-[1.05] tracking-[-0.03em] text-gray-900">
            Your pipeline,
            <br />
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              fully managed.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-[17px] sm:text-lg text-gray-500 leading-relaxed">
            We help B2B companies generate new business opportunities through
            targeted outbound marketing campaigns. Prospect research, personalized
            outreach, and campaign management — all done for you.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/api/stripe/checkout"
              className="group flex items-center gap-2.5 rounded-xl bg-emerald-600 px-8 py-4 text-[15px] font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/25"
            >
              Start Your Campaign
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <span className="text-[13px] text-gray-400">
              Monthly retainer &middot; No lock-in contract &middot; Cancel anytime
            </span>
          </div>

          {/* Launch badge */}
          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-5 py-2">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-[12px] font-semibold text-amber-800">
                Now onboarding new clients — limited availability
              </span>
            </div>
          </div>

          {/* Trusted by */}
          <div className="mt-16">
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-gray-300 text-center mb-5">
              Trusted by B2B companies across industries
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {["BrightClean Commercial", "TechVault Solutions", "Apex Consulting", "GreenField Landscaping", "DataSync Analytics", "Pacific Legal Partners"].map((name) => (
                <span key={name} className="text-[13px] font-semibold text-gray-300 tracking-tight hover:text-gray-400 transition-colors duration-200">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Results Bar ─────────────────────────────────────── */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-gray-100 bg-gray-50/50 overflow-hidden divide-x divide-y lg:divide-y-0 divide-gray-100">
            {[
              { value: "2,500+", label: "Prospects reached" },
              { value: "38%", label: "Average open rate" },
              { value: "12%", label: "Reply rate" },
              { value: "6", label: "Active clients" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center py-8 px-4">
                <span className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                  {stat.value}
                </span>
                <span className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ───────────────────────────────────────────── */}
      <section id="services" className="px-6 pb-28">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
              Our services
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Everything you need to fill your pipeline.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-gray-500">
              A complete outbound marketing solution — from identifying the right
              prospects to managing multi-step campaigns that generate real conversations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {services.map((svc) => (
              <div
                key={svc.title}
                className="rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-200 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-50"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 mb-5">
                  <svc.icon className="h-5 w-5 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{svc.title}</h3>
                <p className="text-[14px] text-gray-500 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Meta Pitch / Email Demo ───────────────────────── */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
              See it in action
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              This is what we send on your behalf.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-gray-500">
              Every message is individually researched and crafted. No generic templates.
              Relevant, personalized outreach that starts real business conversations.
            </p>
          </div>

          {/* macOS-style mail window */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-gray-200/50 overflow-hidden">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-4 text-[11px] text-gray-400 font-medium">
                Mail &mdash; Inbox
              </span>
            </div>
            {/* Email header */}
            <div className="border-b border-gray-100 px-6 py-4 space-y-1.5">
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-semibold text-gray-900">
                  Quick question about Acme&apos;s growth plans
                </p>
                <span className="text-[11px] text-gray-400">2:14 PM</span>
              </div>
              <div className="flex gap-6">
                <p className="text-[12px] text-gray-400">
                  <span className="text-gray-500">From:</span> sarah@brightclean-services.com
                </p>
                <p className="text-[12px] text-gray-400">
                  <span className="text-gray-500">To:</span> john@acme-facilities.com
                </p>
              </div>
            </div>
            {/* Email body */}
            <div className="px-6 py-6 text-[14px] leading-[1.75] text-gray-600">
              <p>Hi John,</p>
              <br />
              <p>
                Saw that Acme Facilities just signed the new downtown Phoenix
                complex &mdash; congrats, that&apos;s a big win. Managing
                janitorial for 200K+ sqft across multiple tenants is exactly
                the kind of project we specialize in.
              </p>
              <br />
              <p>
                We&apos;ve been handling commercial cleaning for Class A office
                buildings in the Southwest for 8 years, and we just expanded our
                crew capacity in the Phoenix metro. I&apos;d love to see if
                there&apos;s a fit &mdash; even if it&apos;s just for overflow
                or a specific building in the portfolio.
              </p>
              <br />
              <p>
                Worth a quick 10-minute call this week?
              </p>
              <br />
              <p className="text-gray-400">
                Best,
                <br />
                Sarah Martinez
                <br />
                BrightClean Commercial Services
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-[12px] text-gray-400">
            <Shield className="h-3.5 w-3.5" />
            <span>Sent from your client&apos;s domain. Every message individually researched and crafted by AI.</span>
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────── */}
      <section id="how-it-works" className="px-6 pb-28">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              From onboarding to results in four steps.
            </h2>
          </div>

          {/* Vertical timeline */}
          <div className="relative">
            <div className="absolute left-[23px] top-4 bottom-4 w-px bg-gradient-to-b from-emerald-300 via-emerald-200 to-transparent" />

            <div className="space-y-12">
              {[
                {
                  icon: Target,
                  step: "01",
                  title: "Define your ideal customer",
                  desc: "Share your target market details — industry, company size, job titles, geography. A short onboarding form that takes five minutes.",
                },
                {
                  icon: Search,
                  step: "02",
                  title: "We research your prospects",
                  desc: "Our team identifies and verifies decision-makers who match your ideal customer profile. Real companies, verified contacts, qualified prospects.",
                },
                {
                  icon: PenTool,
                  step: "03",
                  title: "Personalized campaigns are created",
                  desc: "Each outreach message references something specific about the prospect — their company, their role, their market. Individually crafted, not templated.",
                },
                {
                  icon: Inbox,
                  step: "04",
                  title: "Interested prospects reach out to you",
                  desc: "Engaged prospects respond directly to your inbox. You pick up the conversation and close the deal. We handle the rest.",
                },
              ].map((item) => (
                <div key={item.step} className="relative flex gap-6">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-emerald-200 bg-white shadow-sm">
                    <item.icon className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div className="pt-1 pb-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-gray-400">
                      Step {item.step}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] text-gray-500 leading-relaxed max-w-md">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────── */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
              Client Results
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Real results from real businesses.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "LeadForge filled our pipeline with qualified facility managers in DFW. We landed 3 new contracts in the first month alone.",
                name: "Mike Thornton",
                title: "Owner, BrightClean Commercial",
                metric: "3 new contracts",
              },
              {
                quote: "The personalized emails actually sound like me. Prospects respond because it feels genuine, not like a mass blast. Game changer for our consulting practice.",
                name: "Jason Park",
                title: "Managing Partner, Apex Consulting",
                metric: "12% reply rate",
              },
              {
                quote: "We replaced a $60K/year SDR with LeadForge and got better results. The AI writes emails that reference real details about each prospect.",
                name: "Alex Rivera",
                title: "Founder, DataSync Analytics",
                metric: "5 demos/month",
              },
            ].map((t) => (
              <div key={t.name} className="rounded-2xl border border-gray-200 bg-white p-6 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map((s) => (
                    <svg key={s} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[14px] text-gray-600 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-semibold text-gray-900">{t.name}</p>
                    <p className="text-[12px] text-gray-400">{t.title}</p>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-full px-2.5 py-1">
                    {t.metric}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Badges ───────────────────────────────────────── */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Shield, label: "CAN-SPAM Compliant", sub: "Every campaign" },
                { icon: Shield, label: "GDPR Ready", sub: "Data protection" },
                { icon: Shield, label: "Stripe Secured", sub: "256-bit encryption" },
                { icon: Headphones, label: "Dedicated Support", sub: "4-hour response" },
              ].map((badge) => (
                <div key={badge.label} className="flex flex-col items-center text-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-gray-200 shadow-sm">
                    <badge.icon className="h-5 w-5 text-emerald-600" />
                  </div>
                  <p className="text-[12px] font-semibold text-gray-900">{badge.label}</p>
                  <p className="text-[11px] text-gray-400">{badge.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Before / After ───────────────────────────────────── */}
      <section className="px-6 pb-28 bg-gray-50/50">
        <div className="mx-auto max-w-5xl pt-24">
          <div className="text-center mb-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
              The difference
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              What changes when you outsource your outbound.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Before */}
            <div className="rounded-2xl border border-gray-200 bg-white p-8 sm:p-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-red-600">
                  Without LeadForge
                </span>
              </div>
              <div className="space-y-5">
                {[
                  "Hours spent searching for the right contacts",
                  "Writing generic outreach that gets ignored",
                  "Low engagement rates on prospecting efforts",
                  "Pipeline depends entirely on referrals and networking",
                  "Inconsistent — busy months mean no prospecting",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                    <span className="text-[14px] text-gray-500 leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* After */}
            <div className="rounded-2xl border border-emerald-200 bg-gradient-to-b from-emerald-50/50 to-white p-8 sm:p-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-emerald-700">
                  With LeadForge
                </span>
              </div>
              <div className="space-y-5">
                {[
                  "Targeted campaigns running consistently every day",
                  "Each outreach message references real company details",
                  "Higher engagement from qualified decision-makers",
                  "Steady pipeline of interested prospects every month",
                  "Runs on autopilot while you focus on closing deals",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span className="text-[14px] text-gray-700 leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ROI Callout ──────────────────────────────────────── */}
      <section className="px-6 pb-28">
        <div className="mx-auto max-w-3xl">
          <div className="relative rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 p-10 sm:p-14 text-center overflow-hidden">
            {/* Pattern overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200 mb-6">
                The opportunity
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-snug">
                One new client can cover
                <br />
                <span className="text-emerald-200">months of investment.</span>
              </h2>
              <p className="mt-4 text-emerald-100/80 text-[15px]">
                Our clients typically see positive ROI within the first 60 days
                of their campaign. Start small, scale as you grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────── */}
      <section id="pricing" className="px-6 pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
              Pricing
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Simple, transparent pricing.
            </h2>
            <p className="mt-4 text-gray-500">
              Monthly retainer. No hidden fees. No long-term contracts.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border bg-white overflow-hidden transition-all duration-200 ${
                  tier.popular
                    ? "border-emerald-300 shadow-xl shadow-emerald-100/50 ring-1 ring-emerald-200"
                    : "border-gray-200 shadow-lg shadow-gray-100/50"
                }`}
              >
                {tier.popular && (
                  <div className="bg-emerald-600 py-2 text-center">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                      Most popular
                    </span>
                  </div>
                )}
                <div className="p-8 sm:p-10">
                  <h3 className="text-lg font-semibold text-gray-900">{tier.name}</h3>
                  <div className="mt-4 flex items-end gap-1">
                    <span className="text-4xl font-extrabold text-gray-900 tracking-tight">
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="mb-1 text-gray-400 text-lg">{tier.period}</span>
                    )}
                  </div>
                  {"introPrice" in tier && tier.introPrice && (
                    <p className="mt-2 text-[13px] font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3 py-1 inline-block">
                      {tier.introPrice}
                    </p>
                  )}
                  <p className="mt-3 text-[14px] text-gray-500">{tier.desc}</p>

                  <a
                    href={tier.name === "Enterprise" ? "mailto:hello@leadforge.ai" : "/api/stripe/checkout"}
                    className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[14px] font-semibold transition-all duration-200 ${
                      tier.popular
                        ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                  >
                    {tier.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <div className="mt-8 space-y-3">
                    {tier.features.map((f) => (
                      <div key={f} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span className="text-[13px] text-gray-600">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-[13px] text-gray-400 mb-3">
              All plans include a service agreement. Cancel anytime with written notice.
            </p>
            {/* Payment methods */}
            <div className="flex items-center justify-center gap-3">
              <span className="text-[11px] text-gray-300 uppercase tracking-wider">Secured by</span>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-md bg-gray-50 border border-gray-200 px-2 py-1 text-[11px] font-bold text-[#635BFF]">stripe</span>
                <span className="inline-flex items-center rounded-md bg-gray-50 border border-gray-200 px-2 py-1 text-[11px] font-bold text-[#1A1F71]">VISA</span>
                <span className="inline-flex items-center rounded-md bg-gray-50 border border-gray-200 px-2 py-1 text-[11px] font-bold text-[#EB001B]">MC</span>
                <span className="inline-flex items-center rounded-md bg-gray-50 border border-gray-200 px-2 py-1 text-[11px] font-bold text-[#006FCF]">AMEX</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section id="faq" className="px-6 pb-28 bg-gray-50/50">
        <div className="mx-auto max-w-2xl pt-24">
          <div className="text-center mb-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Common questions.
            </h2>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl border border-gray-200 bg-white overflow-hidden transition-all duration-200 hover:border-gray-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-[14px] font-medium text-gray-800 pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gray-400 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                <div className={`grid transition-all duration-300 ease-in-out ${openFaq === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-[14px] text-gray-500 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────── */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="relative rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 px-8 py-20 sm:px-16 sm:py-24 text-center overflow-hidden">
            {/* Pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-white leading-snug tracking-tight">
                Ready to build a
                <br className="hidden sm:block" /> predictable pipeline?
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-gray-400 text-[15px] leading-relaxed">
                Join B2B companies that trust LeadForge to manage their outbound
                marketing campaigns and generate new business opportunities.
              </p>
              <a
                href="/api/stripe/checkout"
                className="group mt-10 inline-flex items-center gap-2.5 rounded-xl bg-emerald-500 px-10 py-4 text-[15px] font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:bg-emerald-400 hover:shadow-xl"
              >
                Start Your Campaign
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <p className="mt-5 text-[12px] text-gray-600">
                Monthly retainer. No long-term contract. Cancel anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-gray-100 px-6 pt-16 pb-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-5">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50">
                  <Zap className="h-3.5 w-3.5 text-emerald-600" />
                </div>
                <span className="text-[14px] font-semibold text-gray-900">LeadForge</span>
              </div>
              <p className="text-[13px] text-gray-400 leading-relaxed max-w-[220px]">
                B2B lead generation and outbound campaign management for companies
                looking to grow their pipeline.
              </p>
            </div>

            {/* Services */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400 mb-4">Services</p>
              <div className="space-y-3">
                <a href="#services" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">Lead Generation</a>
                <a href="#services" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">Campaign Management</a>
                <a href="#how-it-works" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">How it works</a>
                <a href="#pricing" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">Pricing</a>
              </div>
            </div>

            {/* Company */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400 mb-4">Company</p>
              <div className="space-y-3">
                <a href="/about" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">About</a>
                <a href="/contact" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">Contact</a>
                <a href="/blog" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">Blog</a>
                <a href="#faq" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">FAQ</a>
              </div>
            </div>

            {/* Legal */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400 mb-4">Legal</p>
              <div className="space-y-3">
                <a href="/terms" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">Terms of Service</a>
                <a href="/privacy" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">Privacy Policy</a>
                <a href="/refund-policy" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">Refund Policy</a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400 mb-4">Contact</p>
              <div className="space-y-3">
                <a href="mailto:hello@leadforge.ai" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">hello@leadforge.ai</a>
                <a href="tel:+17865050907" className="block text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">(786) 505-0907</a>
                <p className="text-[13px] text-gray-400 leading-relaxed">
                  LeadForge LLC<br />
                  1111 Brickell Ave, Suite 1700<br />
                  Miami, FL 33131
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 border-t border-gray-100 pt-8 sm:flex-row sm:justify-between">
            <p className="text-[12px] text-gray-400">&copy; {new Date().getFullYear()} LeadForge LLC. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="/terms" className="text-[12px] text-gray-400 hover:text-gray-600">Terms</a>
              <a href="/privacy" className="text-[12px] text-gray-400 hover:text-gray-600">Privacy</a>
              <a href="/refund-policy" className="text-[12px] text-gray-400 hover:text-gray-600">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
