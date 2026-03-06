import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <article className="mx-auto max-w-2xl px-6 py-20">
        <a href="/blog" className="inline-flex items-center gap-1.5 text-[13px] text-gray-400 hover:text-gray-600 mb-8">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to blog
        </a>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Targeting</span>
          <span className="flex items-center gap-1 text-[12px] text-gray-400"><Clock className="w-3 h-3" /> 6 min read</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-3">
          How to Define Your Ideal Customer Profile for B2B Outreach
        </h1>
        <p className="text-[13px] text-gray-400 mb-10">February 20, 2026</p>

        <div className="prose prose-gray max-w-none text-[15px] leading-relaxed text-gray-600 space-y-5">
          <p>
            Most outbound campaigns that fail don&apos;t fail because of bad copywriting. They fail because
            they&apos;re reaching the wrong people. Your Ideal Customer Profile (ICP) is the single most important
            input to any marketing campaign.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">What is an ICP?</h2>
          <p>
            An Ideal Customer Profile describes the type of company (and the specific people within that company)
            who are most likely to buy from you. It&apos;s not a persona — it&apos;s a set of concrete, filterable
            attributes that you can use to build a prospect list.
          </p>
          <p>
            A good ICP includes:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Industry</strong> — Which verticals does your product serve best?</li>
            <li><strong>Company size</strong> — Employee count or revenue range</li>
            <li><strong>Geography</strong> — Where are your best customers located?</li>
            <li><strong>Job titles</strong> — Who is the decision maker? Who influences the decision?</li>
            <li><strong>Signals</strong> — What triggers indicate they might need your solution right now?</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Start with your existing customers</h2>
          <p>
            If you have existing customers, your ICP should start with data, not guesses. Look at your best
            customers — the ones who converted fastest, churned least, and generated the most revenue — and
            find the patterns.
          </p>
          <p>
            Common patterns to look for:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>What industry are they in?</li>
            <li>How large is the company?</li>
            <li>Who was the first person you talked to?</li>
            <li>What problem were they trying to solve?</li>
            <li>How did they describe their pain before they found you?</li>
          </ul>
          <p>
            If you see 6 out of 10 best customers are SaaS companies with 50-200 employees where the VP of
            Sales was the buyer, that&apos;s your ICP — not a broad &quot;any B2B company.&quot;
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">The narrower, the better</h2>
          <p>
            Most companies make their ICP too broad because they&apos;re afraid of missing opportunities. But
            broad targeting is the enemy of effective outreach. When you message everyone, your campaign resonates
            with no one.
          </p>
          <p>
            A narrow ICP lets you:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Write more specific, relevant outreach</li>
            <li>Reference industry-specific pain points</li>
            <li>Use social proof from similar companies</li>
            <li>Build expertise and credibility in a segment</li>
          </ul>
          <p>
            You can always expand later. Start narrow, prove the approach works, then add adjacent segments.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Translating ICP into prospect lists</h2>
          <p>
            Once your ICP is defined, you need to turn it into a list of real people to contact. This is where
            data providers come in. B2B data platforms let you filter by
            the attributes in your ICP to find verified decision-makers.
          </p>
          <p>
            Key tips for building prospect lists:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Verify contact information before launching campaigns — bounced emails hurt deliverability</li>
            <li>Target 2-3 contacts per company (different roles) for higher coverage</li>
            <li>Refresh lists regularly — people change jobs, companies evolve</li>
            <li>Start with 100-200 prospects per campaign, not thousands</li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-8">ICP + personalization = results</h2>
          <p>
            The magic happens when a tight ICP meets personalized outreach. When you know exactly who your
            prospect is and why your solution matters to them specifically, every message becomes relevant.
            That&apos;s when you see engagement rates climb from 2% to 15% or higher.
          </p>
          <p>
            Don&apos;t skip the ICP work. It&apos;s the difference between running campaigns and generating real business opportunities.
          </p>

          <div className="mt-12 rounded-xl border border-emerald-100 bg-emerald-50/50 p-6">
            <p className="text-[14px] text-gray-700 font-medium mb-2">
              Tell us your ICP. We&apos;ll find the prospects.
            </p>
            <p className="text-[14px] text-gray-600 mb-4">
              LeadForge takes your ideal customer profile, researches matching prospects, and manages
              personalized outreach campaigns — all done for you.
            </p>
            <a href="/api/stripe/checkout" className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-[13px] font-medium text-white hover:bg-emerald-700">
              Start Your Campaign <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </article>
      <Footer />
    </div>
  );
}
