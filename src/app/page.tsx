"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CheckCircle2,
  Search,
  PenTool,
  Mail,
  BarChart3,
  Target,
  Inbox,
  Shield,
  Headphones,
  X,
  Sparkles,
  Zap,
  Clock,
  TrendingUp,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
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

const services = [
  {
    icon: Search,
    title: "Prospect Research",
    desc: "We identify and verify decision-makers who match your ideal customer profile. Real companies, real contacts, verified information.",
    tag: "Discovery",
  },
  {
    icon: PenTool,
    title: "Campaign Creation",
    desc: "AI-powered personalized messaging that references real details about each prospect. Not templates — individually crafted outreach.",
    tag: "Creation",
  },
  {
    icon: Mail,
    title: "Campaign Management",
    desc: "End-to-end campaign delivery with dedicated infrastructure, deliverability optimization, and multi-step follow-up sequences.",
    tag: "Delivery",
  },
  {
    icon: BarChart3,
    title: "Reporting & Analytics",
    desc: "Full visibility into campaign performance — engagement metrics, prospect responses, pipeline tracking, and monthly reports.",
    tag: "Insights",
  },
];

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
    <div className="min-h-screen bg-[#fafaf9] text-gray-900 overflow-x-hidden antialiased">

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  NAV                                                           */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0c0a14]/90 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-3">
            <div className="relative h-8 w-8">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 blur-sm opacity-60" />
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
                <Zap className="h-4 w-4 text-white" />
              </div>
            </div>
            <span className="text-[16px] font-bold text-white tracking-tight">
              LeadForge
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {[
              { href: "#services", label: "Services" },
              { href: "#process", label: "Process" },
              { href: "#pricing", label: "Pricing" },
              { href: "#faq", label: "FAQ" },
              { href: "/blog", label: "Blog" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] text-gray-400 transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="/api/stripe/checkout"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-gray-900 transition-all duration-300 hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98]"
          >
            Get Started
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  HERO — Dark, asymmetric                                       */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="relative bg-[#0c0a14] pt-28 pb-0 overflow-hidden">
        {/* Gradient orbs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-20 left-[10%] h-[600px] w-[600px] rounded-full bg-indigo-600/20 blur-[150px]" />
          <div className="absolute top-40 right-[5%] h-[400px] w-[400px] rounded-full bg-violet-600/15 blur-[120px]" />
          <div className="absolute bottom-0 left-[40%] h-[300px] w-[500px] rounded-full bg-fuchsia-500/10 blur-[100px]" />
        </div>
        {/* Grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[85vh] py-16">
            {/* Left — Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 mb-8">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                <span className="text-[12px] font-medium text-indigo-300 tracking-wide">
                  AI-Powered B2B Outreach
                </span>
              </div>

              <h1 className="text-[3.5rem] sm:text-[4.5rem] lg:text-[5.5rem] font-black leading-[0.9] tracking-[-0.04em]">
                <span className="text-white">Fill your</span>
                <br />
                <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  pipeline.
                </span>
              </h1>

              <p className="mt-8 max-w-md text-[17px] text-gray-400 leading-[1.7]">
                We find your ideal prospects, craft personalized outreach, and manage every campaign — so you focus on closing deals.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
                <a
                  href="/api/stripe/checkout"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/25"
                >
                  <span className="relative z-10">Start Your Campaign</span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </a>
                <div className="flex flex-col text-[13px] text-gray-500 sm:pt-3">
                  <span>No contracts &middot; Cancel anytime</span>
                  <span className="text-indigo-400/80 font-medium">First month $99</span>
                </div>
              </div>

              {/* Mini-stats */}
              <div className="mt-14 flex gap-10">
                {[
                  { num: "4-Step", label: "Follow-up sequences" },
                  { num: "1-2 Wk", label: "Time to first results" },
                  { num: "100%", label: "Personalized outreach" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[24px] font-bold text-white tracking-tight">{stat.num}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Floating email card */}
            <div className="relative lg:pl-8">
              <div className="relative">
                {/* Glow behind card */}
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-violet-500/10 blur-2xl" />

                {/* Email card */}
                <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-2xl overflow-hidden">
                  {/* Window chrome */}
                  <div className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                    <span className="ml-4 text-[11px] text-gray-500">Inbox</span>
                  </div>
                  {/* Email header */}
                  <div className="border-b border-white/[0.06] px-5 py-4">
                    <p className="text-[14px] font-semibold text-white">
                      Quick question about your expansion plans
                    </p>
                    <div className="flex gap-4 mt-1.5">
                      <p className="text-[11px] text-gray-500">
                        <span className="text-gray-400">From:</span> you@your-company.com
                      </p>
                      <p className="text-[11px] text-gray-500">
                        <span className="text-gray-400">To:</span> prospect@their-company.com
                      </p>
                    </div>
                  </div>
                  {/* Email body */}
                  <div className="px-5 py-5 text-[13px] leading-[1.8] text-gray-400">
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
                    <p>Worth a quick 10-minute call this week?</p>
                    <br />
                    <p className="text-gray-600">
                      Best,<br />[Your Name]<br />[Your Company]
                    </p>
                  </div>
                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 rounded-xl border border-white/10 bg-[#0c0a14]/90 backdrop-blur-xl px-4 py-3 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                      <Sparkles className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-white">AI-Personalized</p>
                      <p className="text-[10px] text-gray-500">Every email is unique</p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-8 text-center text-[11px] text-gray-600 flex items-center justify-center gap-1.5">
                <Shield className="h-3 w-3" />
                Example email. Every real message is individually researched.
              </p>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="relative h-24 -mb-1">
          <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 w-full h-24" preserveAspectRatio="none">
            <path d="M0 40C240 80 480 100 720 80C960 60 1200 20 1440 40V100H0V40Z" fill="#fafaf9"/>
          </svg>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  SERVICES — Bento grid                                         */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="services" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-xl mb-16">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">
              What we do
            </p>
            <h2 className="text-[2.5rem] sm:text-[3rem] font-black text-gray-900 tracking-tight leading-[1.05]">
              A complete outbound
              <br />engine for your business.
            </h2>
          </div>

          {/* Bento Grid — 2 large + 2 regular */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((svc, i) => (
              <div
                key={svc.title}
                className={`group relative rounded-[20px] p-8 sm:p-10 transition-all duration-500 overflow-hidden ${
                  i === 0
                    ? "bg-[#0c0a14] text-white md:row-span-2"
                    : i === 1
                    ? "bg-gradient-to-br from-indigo-50 to-violet-50 border border-indigo-100/50"
                    : i === 2
                    ? "bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100/50"
                    : "bg-gray-100 border border-gray-200/50"
                }`}
              >
                {/* Tag */}
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-[0.15em] rounded-full px-3 py-1 mb-6 ${
                    i === 0
                      ? "bg-white/10 text-indigo-300"
                      : i === 1
                      ? "bg-indigo-100 text-indigo-700"
                      : i === 2
                      ? "bg-amber-100 text-amber-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {svc.tag}
                </span>

                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl mb-6 ${
                  i === 0
                    ? "bg-gradient-to-br from-indigo-500 to-violet-500"
                    : i === 1
                    ? "bg-white border border-indigo-200 shadow-sm"
                    : i === 2
                    ? "bg-white border border-amber-200 shadow-sm"
                    : "bg-white border border-gray-200 shadow-sm"
                }`}>
                  <svc.icon className={`h-6 w-6 ${
                    i === 0 ? "text-white" : i === 1 ? "text-indigo-600" : i === 2 ? "text-amber-600" : "text-gray-700"
                  }`} />
                </div>

                <h3 className={`text-xl sm:text-2xl font-bold mb-3 ${i === 0 ? "text-white" : "text-gray-900"}`}>
                  {svc.title}
                </h3>
                <p className={`text-[15px] leading-relaxed max-w-sm ${
                  i === 0 ? "text-gray-400" : "text-gray-500"
                }`}>
                  {svc.desc}
                </p>

                {i === 0 && (
                  <div className="mt-10 flex gap-6">
                    {[
                      { n: "Verified", l: "contacts only" },
                      { n: "Multiple", l: "data sources" },
                    ].map((s) => (
                      <div key={s.l}>
                        <p className="text-[18px] font-bold text-indigo-400">{s.n}</p>
                        <p className="text-[11px] text-gray-500">{s.l}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  PROCESS — Horizontal numbered steps                           */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="process" className="px-6 py-24 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-20">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">
              How it works
            </p>
            <h2 className="text-[2.5rem] sm:text-[3rem] font-black text-gray-900 tracking-tight leading-[1.05]">
              Four steps to a full pipeline.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {[
              { icon: Target, step: "01", title: "Define your ICP", desc: "Share your target market — industry, company size, job titles, geography. Five-minute onboarding." },
              { icon: Search, step: "02", title: "We find prospects", desc: "Our system identifies and verifies decision-makers matching your ideal customer profile." },
              { icon: PenTool, step: "03", title: "Campaigns go out", desc: "Each message references real details about the prospect. Individually crafted, never templated." },
              { icon: Inbox, step: "04", title: "Prospects reach out", desc: "Engaged prospects respond directly to your inbox. You close the deal — we handle the rest." },
            ].map((item, i) => (
              <div key={item.step} className="relative px-6 py-8 group">
                {/* Connecting line */}
                {i < 3 && (
                  <div className="hidden lg:block absolute top-16 right-0 w-full h-px bg-gradient-to-r from-indigo-200 to-transparent translate-x-1/2 z-0" />
                )}

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-[48px] font-black text-gray-100 leading-none">{item.step}</span>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100 mb-4 group-hover:bg-indigo-100 transition-colors">
                    <item.icon className="h-5 w-5 text-indigo-600" />
                  </div>
                  <h3 className="text-[17px] font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-[14px] text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  TRUST STRIP                                                   */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="px-6 py-16 bg-[#fafaf9]">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {[
              { icon: Shield, label: "CAN-SPAM Compliant" },
              { icon: Shield, label: "GDPR Ready" },
              { icon: Shield, label: "Stripe Encrypted" },
              { icon: Headphones, label: "Dedicated Support" },
              { icon: Clock, label: "4-Hour Response" },
            ].map((badge) => (
              <div key={badge.label} className="flex items-center gap-2.5">
                <badge.icon className="h-4 w-4 text-indigo-500" />
                <span className="text-[13px] font-medium text-gray-600">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  BEFORE / AFTER — Offset cards                                 */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="px-6 py-24 bg-white">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">
              The shift
            </p>
            <h2 className="text-[2.5rem] sm:text-[3rem] font-black text-gray-900 tracking-tight leading-[1.05]">
              What changes when you<br />outsource your outbound.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Before */}
            <div className="rounded-[20px] bg-gray-50 border border-gray-100 p-8 sm:p-10 md:translate-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-100 px-3 py-1 mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-red-600">Before</span>
              </div>
              <div className="space-y-5">
                {[
                  "Hours spent searching for the right contacts",
                  "Writing generic outreach that gets ignored",
                  "Low engagement rates on prospecting efforts",
                  "Pipeline depends entirely on referrals",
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
            <div className="rounded-[20px] bg-[#0c0a14] p-8 sm:p-10 md:-translate-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-indigo-300">With LeadForge</span>
              </div>
              <div className="space-y-5">
                {[
                  "Targeted campaigns running consistently every day",
                  "Each message references real company details",
                  "Higher engagement from qualified decision-makers",
                  "Steady pipeline of interested prospects every month",
                  "Runs on autopilot while you focus on closing",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                    <span className="text-[14px] text-gray-300 leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  ROI CALLOUT — Full-width gradient strip                       */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="px-6 py-20 bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 relative overflow-hidden">
        {/* Grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 mb-6">
            <TrendingUp className="h-3.5 w-3.5 text-white" />
            <span className="text-[12px] font-medium text-white/80">ROI</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-snug tracking-tight">
            One new client covers
            <br />
            <span className="text-white/60">months of investment.</span>
          </h2>
          <p className="mt-5 text-white/60 text-[16px] max-w-md mx-auto">
            Our clients typically see positive ROI within 60 days. Start small, scale as you grow.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  PRICING — Clean, with highlight ring                          */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="pricing" className="px-6 py-24 bg-[#fafaf9]">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">
              Pricing
            </p>
            <h2 className="text-[2.5rem] sm:text-[3rem] font-black text-gray-900 tracking-tight leading-[1.05]">
              Simple, transparent pricing.
            </h2>
            <p className="mt-4 text-gray-500 text-[16px]">
              Monthly retainer. No hidden fees. No long-term contracts.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-[20px] bg-white overflow-hidden transition-all duration-300 ${
                  tier.popular
                    ? "ring-2 ring-indigo-600 shadow-xl shadow-indigo-100/50"
                    : "border border-gray-200 shadow-sm hover:shadow-md"
                }`}
              >
                {tier.popular && (
                  <div className="bg-gradient-to-r from-indigo-600 to-violet-600 py-2.5 text-center">
                    <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-white">
                      Most popular
                    </span>
                  </div>
                )}
                <div className="p-8 sm:p-10">
                  <h3 className="text-lg font-bold text-gray-900">{tier.name}</h3>
                  <div className="mt-5 flex items-end gap-1">
                    <span className="text-[3rem] font-black text-gray-900 tracking-tighter leading-none">
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="mb-2 text-gray-400 text-[16px]">{tier.period}</span>
                    )}
                  </div>
                  {"introPrice" in tier && tier.introPrice && (
                    <p className="mt-3 text-[13px] font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 inline-block">
                      {tier.introPrice}
                    </p>
                  )}
                  <p className="mt-3 text-[14px] text-gray-500">{tier.desc}</p>

                  <a
                    href={tier.name === "Enterprise" ? "mailto:hello@leadforge.ai" : "/api/stripe/checkout"}
                    className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[14px] font-bold transition-all duration-300 ${
                      tier.popular
                        ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20 hover:shadow-xl hover:shadow-indigo-500/30"
                        : "bg-gray-900 text-white hover:bg-gray-800"
                    }`}
                  >
                    {tier.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <div className="mt-8 space-y-3">
                    {tier.features.map((f) => (
                      <div key={f} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                        <span className="text-[13px] text-gray-600">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-[13px] text-gray-400 mb-3">
              All plans include a service agreement. Cancel anytime with written notice.
            </p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-[11px] text-gray-300 uppercase tracking-wider">Secured by</span>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center rounded-md bg-white border border-gray-200 px-2.5 py-1.5">
                  <svg width="40" height="16" viewBox="0 0 60 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M60 12.8C60 8.56 57.96 5.2 54.04 5.2C50.1 5.2 47.72 8.56 47.72 12.76C47.72 17.68 50.52 20.36 54.52 20.36C56.48 20.36 57.96 19.88 59.08 19.2V15.96C57.96 16.56 56.68 16.92 55.08 16.92C53.52 16.92 52.12 16.36 51.96 14.44H59.96C59.96 14.2 60 13.28 60 12.8ZM51.88 11.36C51.88 9.52 52.96 8.56 54.04 8.56C55.08 8.56 56.12 9.52 56.12 11.36H51.88ZM41.32 5.2C39.72 5.2 38.68 5.96 38.12 6.48L37.92 5.44H34.36V24.8L38.28 24L38.3 19.24C38.88 19.68 39.72 20.32 41.28 20.32C44.44 20.32 47.28 17.84 47.28 12.6C47.24 7.8 44.36 5.2 41.32 5.2ZM40.44 16.8C39.36 16.8 38.72 16.4 38.3 15.92L38.28 9.68C38.72 9.16 39.4 8.76 40.44 8.76C42.08 8.76 43.24 10.56 43.24 12.76C43.24 15.04 42.12 16.8 40.44 16.8ZM29.08 4.2L33.04 3.4V0L29.08 0.76V4.2ZM29.08 5.48H33.04V20.04H29.08V5.48ZM24.68 6.64L24.44 5.48H20.96V20.04H24.88V9.8C25.8 8.64 27.36 8.88 27.84 9.04V5.48C27.32 5.28 25.56 4.92 24.68 6.64ZM16.68 1.56L12.84 2.32L12.82 16.16C12.82 18.56 14.62 20.36 17.02 20.36C18.34 20.36 19.3 20.12 19.82 19.84V16.52C19.32 16.72 16.68 17.48 16.68 15.08V8.92H19.82V5.48H16.68V1.56ZM4.56 9.68C4.56 9 5.12 8.72 6.04 8.72C7.36 8.72 9.04 9.12 10.36 9.84V6.12C8.92 5.56 7.52 5.32 6.04 5.32C2.44 5.32 0 7.24 0 10.2C0 14.84 6.36 14.12 6.36 16.16C6.36 16.96 5.68 17.24 4.72 17.24C3.28 17.24 1.4 16.64 0 15.84V19.6C1.56 20.28 3.16 20.56 4.72 20.56C8.4 20.56 10.96 18.72 10.96 15.72C10.92 10.68 4.56 11.56 4.56 9.68Z" fill="#635BFF"/>
                  </svg>
                </span>
                <span className="inline-flex items-center rounded-md bg-white border border-gray-200 px-2.5 py-1.5">
                  <svg width="40" height="13" viewBox="0 0 780 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M293.2 348.73L331.54 152.47H390.13L351.78 348.73H293.2Z" fill="#1A1F71"/>
                    <path d="M560.58 158.93C548.5 154.23 529.59 149.13 506.42 149.13C448.54 149.13 407.58 179.63 407.28 223.13C406.68 255.73 437.18 273.83 460.08 284.73C483.58 295.93 491.68 303.13 491.58 313.23C491.38 328.83 472.68 335.83 455.28 335.83C431.28 335.83 418.58 332.53 399.08 324.03L391.68 320.53L383.68 367.53C397.68 373.83 423.28 379.33 449.88 379.63C511.48 379.63 551.58 349.43 552.08 303.43C552.28 277.43 535.88 257.53 500.48 241.13C479.48 230.63 466.68 223.63 466.68 212.73C466.88 202.83 477.88 192.73 501.98 192.73C521.78 192.43 536.38 196.93 547.78 201.63L553.28 204.23L561.48 158.93" fill="#1A1F71"/>
                    <path d="M648.88 152.47C635.38 152.47 625.38 153.17 619.18 166.67L533.38 348.73H594.88L607.08 314.13H681.68L688.88 348.73H743.18L695.28 152.47H648.88ZM623.28 272.73C627.68 261.33 645.98 213.43 645.98 213.43C645.68 213.93 650.38 201.83 653.08 194.33L656.88 211.53C656.88 211.53 667.88 262.33 670.28 272.73H623.28Z" fill="#1A1F71"/>
                    <path d="M247.58 152.47L190.08 284.43L183.98 253.73C173.68 220.93 143.08 185.43 109.18 167.73L161.88 348.53H223.88L309.68 152.47H247.58Z" fill="#1A1F71"/>
                    <path d="M146.92 152.47H52.92L52.12 156.93C125.72 174.93 174.32 218.13 191.52 270.03L173.92 167.03C170.82 153.53 160.52 152.87 146.92 152.47Z" fill="#F9A533"/>
                  </svg>
                </span>
                <span className="inline-flex items-center rounded-md bg-white border border-gray-200 px-2.5 py-1.5">
                  <svg width="36" height="22" viewBox="0 0 152 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="50" fill="#EB001B"/>
                    <circle cx="102" cy="50" r="50" fill="#F79E1B"/>
                    <path d="M76 14.9C85.4 22.5 91.2 34.3 91.2 47.5C91.2 60.7 85.4 72.5 76 80.1C66.6 72.5 60.8 60.7 60.8 47.5C60.8 34.3 66.6 22.5 76 14.9Z" fill="#FF5F00"/>
                  </svg>
                </span>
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

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  FAQ — Minimal, left-aligned                                   */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section id="faq" className="px-6 py-24 bg-white">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-14">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">
                FAQ
              </p>
              <h2 className="text-[2.5rem] font-black text-gray-900 tracking-tight leading-[1.05]">
                Questions?
              </h2>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-[13px] font-medium text-gray-700 hover:bg-gray-50 transition-colors self-start"
            >
              Contact us
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="space-y-0 divide-y divide-gray-100">
            {faqs.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between py-6 text-left group"
                >
                  <span className="text-[15px] font-semibold text-gray-800 pr-4 group-hover:text-indigo-600 transition-colors">
                    {faq.q}
                  </span>
                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    openFaq === i ? "border-indigo-200 bg-indigo-50 rotate-180" : "border-gray-200 bg-white"
                  }`}>
                    <ChevronDown className={`h-3.5 w-3.5 transition-colors ${openFaq === i ? "text-indigo-600" : "text-gray-400"}`} />
                  </div>
                </button>
                <div className={`grid transition-all duration-300 ease-in-out ${openFaq === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="pb-6 text-[14px] text-gray-500 leading-relaxed max-w-2xl">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  FINAL CTA — Full dark section                                 */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <section className="relative bg-[#0c0a14] overflow-hidden">
        {/* Gradient orbs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-10 left-[20%] h-[400px] w-[400px] rounded-full bg-indigo-600/15 blur-[120px]" />
          <div className="absolute bottom-10 right-[20%] h-[300px] w-[300px] rounded-full bg-violet-600/10 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 py-28 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-[1.05] tracking-tight">
            Ready to fill
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              your pipeline?
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-gray-400 text-[16px] leading-relaxed">
            Join B2B companies that trust LeadForge to manage their outbound marketing and generate real business opportunities.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/api/stripe/checkout"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-10 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/25"
            >
              <span className="relative z-10">Start Your Campaign</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>
          </div>
          <p className="mt-6 text-[12px] text-gray-600">
            Monthly retainer. No long-term contract. Cancel anytime.
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  FOOTER                                                        */}
      {/* ═══════════════════════════════════════════════════════════════ */}
      <footer className="bg-[#0c0a14] border-t border-white/[0.06] px-6 pt-16 pb-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:grid-cols-5">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="relative h-7 w-7">
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 blur-sm opacity-50" />
                  <div className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
                    <Zap className="h-3.5 w-3.5 text-white" />
                  </div>
                </div>
                <span className="text-[14px] font-bold text-white">LeadForge</span>
              </div>
              <p className="text-[13px] text-gray-500 leading-relaxed max-w-[220px]">
                B2B lead generation and outbound campaign management for companies looking to grow their pipeline.
              </p>
            </div>

            {/* Services */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-600 mb-4">Services</p>
              <div className="space-y-3">
                <a href="#services" className="block text-[13px] text-gray-500 hover:text-white transition-colors">Lead Generation</a>
                <a href="#services" className="block text-[13px] text-gray-500 hover:text-white transition-colors">Campaign Management</a>
                <a href="#process" className="block text-[13px] text-gray-500 hover:text-white transition-colors">How it works</a>
                <a href="#pricing" className="block text-[13px] text-gray-500 hover:text-white transition-colors">Pricing</a>
              </div>
            </div>

            {/* Company */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-600 mb-4">Company</p>
              <div className="space-y-3">
                <a href="/about" className="block text-[13px] text-gray-500 hover:text-white transition-colors">About</a>
                <a href="/contact" className="block text-[13px] text-gray-500 hover:text-white transition-colors">Contact</a>
                <a href="/blog" className="block text-[13px] text-gray-500 hover:text-white transition-colors">Blog</a>
                <a href="#faq" className="block text-[13px] text-gray-500 hover:text-white transition-colors">FAQ</a>
              </div>
            </div>

            {/* Legal */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-600 mb-4">Legal</p>
              <div className="space-y-3">
                <a href="/terms" className="block text-[13px] text-gray-500 hover:text-white transition-colors">Terms of Service</a>
                <a href="/privacy" className="block text-[13px] text-gray-500 hover:text-white transition-colors">Privacy Policy</a>
                <a href="/refund-policy" className="block text-[13px] text-gray-500 hover:text-white transition-colors">Refund Policy</a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-600 mb-4">Contact</p>
              <div className="space-y-3">
                <a href="mailto:hello@leadforge.ai" className="block text-[13px] text-gray-500 hover:text-white transition-colors">hello@leadforge.ai</a>
                <a href="tel:+17865050907" className="block text-[13px] text-gray-500 hover:text-white transition-colors">(786) 505-0907</a>
                <p className="text-[13px] text-gray-600 leading-relaxed">
                  1111 Brickell Ave, Suite 1700<br />
                  Miami, FL 33131
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 border-t border-white/[0.06] pt-8 sm:flex-row sm:justify-between">
            <p className="text-[12px] text-gray-600">&copy; {new Date().getFullYear()} LeadForge. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="/terms" className="text-[12px] text-gray-600 hover:text-gray-400 transition-colors">Terms</a>
              <a href="/privacy" className="text-[12px] text-gray-600 hover:text-gray-400 transition-colors">Privacy</a>
              <a href="/refund-policy" className="text-[12px] text-gray-600 hover:text-gray-400 transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
