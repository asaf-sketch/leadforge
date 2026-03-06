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
                  Quick question about your expansion plans
                </p>
                <span className="text-[11px] text-gray-400">2:14 PM</span>
              </div>
              <div className="flex gap-6">
                <p className="text-[12px] text-gray-400">
                  <span className="text-gray-500">From:</span> you@your-company.com
                </p>
                <p className="text-[12px] text-gray-400">
                  <span className="text-gray-500">To:</span> prospect@their-company.com
                </p>
              </div>
            </div>
            {/* Email body */}
            <div className="px-6 py-6 text-[14px] leading-[1.75] text-gray-600">
              <p>Hi [First Name],</p>
              <br />
              <p>
                Saw that [Company] just expanded into the Dallas market
                &mdash; congrats on the growth. Scaling operations across
                multiple locations is exactly the kind of challenge
                we help companies solve.
              </p>
              <br />
              <p>
                We&apos;ve been working with companies in [Industry] and
                noticed you recently posted a role for [Relevant Position]
                &mdash; usually a sign that demand is outpacing capacity.
                I&apos;d love to see if there&apos;s a fit.
              </p>
              <br />
              <p>
                Worth a quick 10-minute call this week?
              </p>
              <br />
              <p className="text-gray-400">
                Best,
                <br />
                [Your Name]
                <br />
                [Your Company]
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-[12px] text-gray-400">
            <Shield className="h-3.5 w-3.5" />
            <span>Example email. Every real message is individually researched and personalized for each prospect.</span>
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
                {/* Stripe */}
                <span className="inline-flex items-center rounded-md bg-white border border-gray-200 px-2.5 py-1.5">
                  <svg width="40" height="16" viewBox="0 0 60 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M60 12.8C60 8.56 57.96 5.2 54.04 5.2C50.1 5.2 47.72 8.56 47.72 12.76C47.72 17.68 50.52 20.36 54.52 20.36C56.48 20.36 57.96 19.88 59.08 19.2V15.96C57.96 16.56 56.68 16.92 55.08 16.92C53.52 16.92 52.12 16.36 51.96 14.44H59.96C59.96 14.2 60 13.28 60 12.8ZM51.88 11.36C51.88 9.52 52.96 8.56 54.04 8.56C55.08 8.56 56.12 9.52 56.12 11.36H51.88ZM41.32 5.2C39.72 5.2 38.68 5.96 38.12 6.48L37.92 5.44H34.36V24.8L38.28 24L38.3 19.24C38.88 19.68 39.72 20.32 41.28 20.32C44.44 20.32 47.28 17.84 47.28 12.6C47.24 7.8 44.36 5.2 41.32 5.2ZM40.44 16.8C39.36 16.8 38.72 16.4 38.3 15.92L38.28 9.68C38.72 9.16 39.4 8.76 40.44 8.76C42.08 8.76 43.24 10.56 43.24 12.76C43.24 15.04 42.12 16.8 40.44 16.8ZM29.08 4.2L33.04 3.4V0L29.08 0.76V4.2ZM29.08 5.48H33.04V20.04H29.08V5.48ZM24.68 6.64L24.44 5.48H20.96V20.04H24.88V9.8C25.8 8.64 27.36 8.88 27.84 9.04V5.48C27.32 5.28 25.56 4.92 24.68 6.64ZM16.68 1.56L12.84 2.32L12.82 16.16C12.82 18.56 14.62 20.36 17.02 20.36C18.34 20.36 19.3 20.12 19.82 19.84V16.52C19.32 16.72 16.68 17.48 16.68 15.08V8.92H19.82V5.48H16.68V1.56ZM4.56 9.68C4.56 9 5.12 8.72 6.04 8.72C7.36 8.72 9.04 9.12 10.36 9.84V6.12C8.92 5.56 7.52 5.32 6.04 5.32C2.44 5.32 0 7.24 0 10.2C0 14.84 6.36 14.12 6.36 16.16C6.36 16.96 5.68 17.24 4.72 17.24C3.28 17.24 1.4 16.64 0 15.84V19.6C1.56 20.28 3.16 20.56 4.72 20.56C8.4 20.56 10.96 18.72 10.96 15.72C10.92 10.68 4.56 11.56 4.56 9.68Z" fill="#635BFF"/>
                  </svg>
                </span>
                {/* Visa */}
                <span className="inline-flex items-center rounded-md bg-white border border-gray-200 px-2.5 py-1.5">
                  <svg width="40" height="13" viewBox="0 0 780 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M293.2 348.73L331.54 152.47H390.13L351.78 348.73H293.2Z" fill="#1A1F71"/>
                    <path d="M560.58 158.93C548.5 154.23 529.59 149.13 506.42 149.13C448.54 149.13 407.58 179.63 407.28 223.13C406.68 255.73 437.18 273.83 460.08 284.73C483.58 295.93 491.68 303.13 491.58 313.23C491.38 328.83 472.68 335.83 455.28 335.83C431.28 335.83 418.58 332.53 399.08 324.03L391.68 320.53L383.68 367.53C397.68 373.83 423.28 379.33 449.88 379.63C511.48 379.63 551.58 349.43 552.08 303.43C552.28 277.43 535.88 257.53 500.48 241.13C479.48 230.63 466.68 223.63 466.68 212.73C466.88 202.83 477.88 192.73 501.98 192.73C521.78 192.43 536.38 196.93 547.78 201.63L553.28 204.23L561.48 158.93" fill="#1A1F71"/>
                    <path d="M648.88 152.47C635.38 152.47 625.38 153.17 619.18 166.67L533.38 348.73H594.88L607.08 314.13H681.68L688.88 348.73H743.18L695.28 152.47H648.88ZM623.28 272.73C627.68 261.33 645.98 213.43 645.98 213.43C645.68 213.93 650.38 201.83 653.08 194.33L656.88 211.53C656.88 211.53 667.88 262.33 670.28 272.73H623.28Z" fill="#1A1F71"/>
                    <path d="M247.58 152.47L190.08 284.43L183.98 253.73C173.68 220.93 143.08 185.43 109.18 167.73L161.88 348.53H223.88L309.68 152.47H247.58Z" fill="#1A1F71"/>
                    <path d="M146.92 152.47H52.92L52.12 156.93C125.72 174.93 174.32 218.13 191.52 270.03L173.92 167.03C170.82 153.53 160.52 152.87 146.92 152.47Z" fill="#F9A533"/>
                  </svg>
                </span>
                {/* Mastercard */}
                <span className="inline-flex items-center rounded-md bg-white border border-gray-200 px-2.5 py-1.5">
                  <svg width="36" height="22" viewBox="0 0 152 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="50" fill="#EB001B"/>
                    <circle cx="102" cy="50" r="50" fill="#F79E1B"/>
                    <path d="M76 14.9C85.4 22.5 91.2 34.3 91.2 47.5C91.2 60.7 85.4 72.5 76 80.1C66.6 72.5 60.8 60.7 60.8 47.5C60.8 34.3 66.6 22.5 76 14.9Z" fill="#FF5F00"/>
                  </svg>
                </span>
                {/* Amex */}
                <span className="inline-flex items-center rounded-md bg-white border border-gray-200 px-2.5 py-1.5">
                  <svg width="36" height="22" viewBox="0 0 152 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="152" height="100" rx="8" fill="#006FCF"/>
                    <path d="M29 70L42 30H56L69 70H55L52 61H38L35 70H29ZM41 52H50L45.5 38L41 52ZM72 70V30H93L100 55L107 30H128V70H117V40L108 70H92L83 40V70H72Z" fill="white"/>
                  </svg>
                </span>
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
