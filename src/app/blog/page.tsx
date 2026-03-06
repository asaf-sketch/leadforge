import { ArrowRight, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const posts = [
  {
    slug: "why-personalized-outreach-outperforms-templates",
    title: "Why Personalized Outreach Outperforms Templates Every Time",
    excerpt:
      "Generic templates get 2% reply rates. Personalized campaigns get 15-30%. Here's why the difference matters for B2B marketing — and how AI is changing the equation.",
    date: "March 3, 2026",
    readTime: "5 min read",
    category: "Strategy",
  },
  {
    slug: "b2b-email-deliverability-guide",
    title: "B2B Email Deliverability: What Actually Matters in 2026",
    excerpt:
      "Domain reputation, warm-up, SPF/DKIM/DMARC, sending volume — a practical guide to making sure your outbound campaigns reach the inbox.",
    date: "February 28, 2026",
    readTime: "7 min read",
    category: "Deliverability",
  },
  {
    slug: "ideal-customer-profile-for-b2b-outreach",
    title: "How to Define Your Ideal Customer Profile for B2B Outreach",
    excerpt:
      "The most common reason outbound campaigns fail isn't the copy — it's targeting the wrong people. Here's how to build an ICP that drives results.",
    date: "February 20, 2026",
    readTime: "6 min read",
    category: "Targeting",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">Blog</p>
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-3">
          B2B Outreach That Works
        </h1>
        <p className="text-[15px] text-gray-500 mb-12 max-w-lg">
          Practical guides on B2B lead generation, campaign deliverability, and AI-powered personalization.
        </p>

        <div className="space-y-0 divide-y divide-gray-100">
          {posts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block py-8 group first:pt-0"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-[12px] text-gray-400">
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </span>
              </div>
              <h2 className="text-lg font-semibold text-gray-900 tracking-tight group-hover:text-emerald-600 transition-colors mb-2">
                {post.title}
              </h2>
              <p className="text-[14px] text-gray-500 leading-relaxed mb-2">
                {post.excerpt}
              </p>
              <span className="text-[12px] text-gray-400">{post.date}</span>
            </a>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
