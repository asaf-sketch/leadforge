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
          <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Strategy</span>
          <span className="flex items-center gap-1 text-[12px] text-gray-400"><Clock className="w-3 h-3" /> 5 min read</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-3">
          Why Personalized Outreach Outperforms Templates Every Time
        </h1>
        <p className="text-[13px] text-gray-400 mb-10">March 3, 2026</p>

        <div className="prose prose-gray max-w-none text-[15px] leading-relaxed text-gray-600 space-y-5">
          <p>
            Every B2B sales team eventually faces the same tension: scale or quality. You can send 500 template
            emails a day with mail merge, or you can spend 20 minutes per prospect writing something genuinely
            relevant. The math never works out for either extreme.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">The template problem</h2>
          <p>
            Template-based outreach had its golden era around 2018-2020. A good subject line, a short pitch,
            and a clear CTA could reliably generate replies. But inboxes have gotten noisier, spam filters
            smarter, and prospects more skeptical.
          </p>
          <p>
            The average B2B professional receives over 120 emails per day. Most template-based campaigns are
            identifiable within seconds: the generic opener (&quot;I noticed your company is growing...&quot;),
            the forced personalization (first name merge tag), and the predictable pitch. Reply rates on
            templated sequences have dropped to 1-3% across most industries.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">What personalization actually means</h2>
          <p>
            Real personalization isn&apos;t adding someone&apos;s first name or company to a template. It means
            referencing something specific: a recent product launch, an open job posting that signals a problem
            you solve, a LinkedIn post they wrote, or a market shift affecting their industry.
          </p>
          <p>
            This kind of outreach takes research. You need to understand who the person is, what their company does,
            and what challenges they likely face. Then you need to connect that to your offer in a way that
            feels natural, not forced.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">The AI inflection point</h2>
          <p>
            AI has changed this equation. Modern language models can research a prospect, understand their
            business context, and generate a message that reads like it was written by a human who spent 15
            minutes learning about them. This happens in seconds, not minutes.
          </p>
          <p>
            The result is the best of both worlds: the relevance of a hand-crafted message at the speed of
            automation. Campaigns using AI-personalized outreach consistently see 5-10x higher reply rates than
            template-based approaches.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">What this means for your campaigns</h2>
          <p>
            If you&apos;re still running template-based sequences, you&apos;re competing with every other company
            using the same playbook. Prospects can tell. The shift to AI-personalized campaigns isn&apos;t just
            about higher reply rates — it&apos;s about respecting your prospect&apos;s time by sending them
            something worth reading.
          </p>
          <p>
            The companies that figure this out first will have a significant advantage, especially in crowded
            markets where differentiation starts with the first touchpoint.
          </p>

          <div className="mt-12 rounded-xl border border-emerald-100 bg-emerald-50/50 p-6">
            <p className="text-[14px] text-gray-700 font-medium mb-2">
              LeadForge handles this for you.
            </p>
            <p className="text-[14px] text-gray-600 mb-4">
              We research your prospects individually and craft personalized campaigns using AI — no templates,
              no merge tags. Targeted outreach, fully managed.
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
