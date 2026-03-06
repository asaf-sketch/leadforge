import { Target, Shield, Users, BarChart3 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#fafaf9]">
      <Navbar />

      <div className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">About</p>
        <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-6">
          B2B lead generation, fully managed.
        </h1>

        <div className="prose prose-gray max-w-none text-[15px] leading-relaxed text-gray-600 space-y-6">
          <p>
            LeadForge is a B2B marketing agency that specializes in helping companies generate new
            business opportunities through targeted outbound marketing strategies and data-driven
            campaign management.
          </p>
          <p>
            We handle everything — from identifying the right prospects to crafting personalized
            outreach campaigns, managing delivery infrastructure, and tracking results. Our clients
            focus on closing deals while we fill their pipeline with qualified opportunities.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 my-12 not-prose">
            {[
              { icon: Target, title: "Precision targeting", desc: "We identify decision-makers who match your ideal customer profile using AI-powered research and verified data.", color: "indigo" },
              { icon: Shield, title: "Compliance first", desc: "Every campaign complies with CAN-SPAM, GDPR, and industry best practices. No shortcuts, no exceptions.", color: "violet" },
              { icon: BarChart3, title: "Full transparency", desc: "Complete visibility into campaign performance with detailed reporting and analytics dashboards.", color: "amber" },
              { icon: Users, title: "Done for you", desc: "From prospect research to campaign delivery to performance tracking — we manage the entire process.", color: "gray" },
            ].map((item) => (
              <div key={item.title} className={`rounded-[16px] p-6 ${
                item.color === "indigo" ? "bg-[#0c0a14] text-white" :
                item.color === "violet" ? "bg-indigo-50 border border-indigo-100" :
                item.color === "amber" ? "bg-amber-50 border border-amber-100" :
                "bg-gray-100 border border-gray-200"
              }`}>
                <item.icon className={`w-5 h-5 mb-3 ${
                  item.color === "indigo" ? "text-indigo-400" :
                  item.color === "violet" ? "text-indigo-600" :
                  item.color === "amber" ? "text-amber-600" :
                  "text-gray-700"
                }`} />
                <h3 className={`text-[14px] font-bold mb-1 ${item.color === "indigo" ? "text-white" : "text-gray-900"}`}>{item.title}</h3>
                <p className={`text-[13px] leading-relaxed ${item.color === "indigo" ? "text-gray-400" : "text-gray-500"}`}>{item.desc}</p>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-black text-gray-900 mt-10">Who we work with</h2>
          <p>
            We work exclusively with B2B companies — from startups building their first sales
            pipeline to established businesses expanding into new markets. Our clients span
            industries including professional services, SaaS, consulting, commercial services,
            and more.
          </p>

          <h2 className="text-xl font-black text-gray-900 mt-10">Our approach</h2>
          <p>
            We combine AI-powered research with personalized campaign creation to deliver outreach
            that starts real business conversations. Every message is individually crafted based on
            the prospect&apos;s company, role, and market — not mass-produced from templates.
          </p>
          <p>
            We cap the number of clients we take on so we can deliver focused, high-quality campaigns
            for every single one. No scaling at the expense of quality.
          </p>

          <h2 className="text-xl font-black text-gray-900 mt-10">Contact us</h2>
          <p>
            Ready to grow your pipeline? We&apos;d love to hear about your business and discuss how
            our campaigns can help you connect with new clients.
          </p>
          <div className="mt-4 space-y-2 text-[14px] not-prose">
            <p className="text-gray-600">
              <span className="text-gray-900 font-medium">Email:</span>{" "}
              <a href="mailto:hello@leadforge.ai" className="text-indigo-600 hover:underline">hello@leadforge.ai</a>
            </p>
            <p className="text-gray-600">
              <span className="text-gray-900 font-medium">Location:</span>{" "}
              Miami, FL &middot; United States
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
