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
          <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Deliverability</span>
          <span className="flex items-center gap-1 text-[12px] text-gray-400"><Clock className="w-3 h-3" /> 7 min read</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-3">
          B2B Email Deliverability: What Actually Matters in 2026
        </h1>
        <p className="text-[13px] text-gray-400 mb-10">February 28, 2026</p>

        <div className="prose prose-gray max-w-none text-[15px] leading-relaxed text-gray-600 space-y-5">
          <p>
            You can craft the perfect outreach message, but if it lands in spam, it doesn&apos;t exist. Deliverability
            is the foundation of any outbound marketing program, and in 2026, the rules are stricter than ever.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">The basics: SPF, DKIM, and DMARC</h2>
          <p>
            These three authentication protocols tell receiving mail servers that your emails are legitimate.
            Without them, your emails are almost guaranteed to hit spam.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>SPF (Sender Policy Framework)</strong> — Specifies which mail servers are authorized to send email from your domain. It&apos;s a DNS TXT record.</li>
            <li><strong>DKIM (DomainKeys Identified Mail)</strong> — Adds a cryptographic signature to your emails proving they weren&apos;t altered in transit.</li>
            <li><strong>DMARC (Domain-based Message Authentication)</strong> — Tells receiving servers what to do if SPF or DKIM checks fail. Start with a &quot;none&quot; policy, then move to &quot;quarantine&quot; or &quot;reject&quot; once you&apos;re confident.</li>
          </ul>
          <p>
            All three are non-negotiable. If you&apos;re sending outbound campaigns without these configured, stop and fix them first.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Domain warm-up</h2>
          <p>
            New domains have no sender reputation. If you start sending 50 emails per day from a fresh domain,
            email providers will flag you immediately. Warm-up means gradually increasing your sending volume
            over 2-4 weeks.
          </p>
          <p>
            A typical warm-up schedule starts at 5-10 emails per day in week one, increasing to 15-20 in week two,
            and reaching your target volume (usually 25-30 per day per mailbox) by week three or four. During this
            period, you want high engagement — opens and replies signal to providers that your emails are wanted.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Why multiple domains matter</h2>
          <p>
            Most professional outbound operations use separate domains from their main business domain. If your
            company is acme.com, you might send campaigns from acme-mail.com or getacme.com. This protects your
            primary domain&apos;s reputation.
          </p>
          <p>
            Using 2-3 sending domains also gives you redundancy. If one domain gets temporarily flagged, your
            campaigns continue through the others. Each domain should have its own warm-up period and dedicated
            mailboxes.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Sending volume and patterns</h2>
          <p>
            In 2026, conservative sending volume is the norm. Google and Microsoft have both tightened their
            inbound filtering. The safe zone for B2B outreach is 25-30 emails per day per mailbox. Going above
            this consistently will trigger spam filters.
          </p>
          <p>
            Equally important is sending patterns. Emails should go out during business hours, with natural
            spacing between them (not 30 emails in 60 seconds). Randomizing send times by a few minutes between
            emails mimics human behavior.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Content and spam triggers</h2>
          <p>
            Spam filters analyze email content. Common triggers include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Too many links (stick to 1-2 max)</li>
            <li>Image-heavy emails (plain text performs better for outbound campaigns)</li>
            <li>Spammy phrases (&quot;act now&quot;, &quot;limited time&quot;, &quot;guaranteed results&quot;)</li>
            <li>Large tracking pixels or excessive HTML</li>
            <li>Sending identical content to hundreds of people (even with merge tags)</li>
          </ul>
          <p>
            This is another reason personalized campaigns win on deliverability — each message has unique content,
            which makes it harder for spam filters to pattern-match and block.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8">Monitoring and maintenance</h2>
          <p>
            Deliverability isn&apos;t set-and-forget. Monitor your bounce rates (keep under 3%), spam complaint
            rates (under 0.1%), and open rates as a proxy for inbox placement. If open rates suddenly drop, your
            emails may be hitting spam.
          </p>
          <p>
            Tools like Google Postmaster Tools give you visibility into your domain&apos;s reputation with Gmail.
            Check weekly and adjust your sending patterns if you see reputation declining.
          </p>

          <div className="mt-12 rounded-xl border border-emerald-100 bg-emerald-50/50 p-6">
            <p className="text-[14px] text-gray-700 font-medium mb-2">
              LeadForge handles deliverability for you.
            </p>
            <p className="text-[14px] text-gray-600 mb-4">
              We manage domain setup, warm-up, authentication, and sending infrastructure. Your campaigns
              reach inboxes — we take care of the technical side.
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
