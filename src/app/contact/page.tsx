import { ArrowRight, Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#fafaf9]">
      <Navbar />

      <div className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">
          Contact
        </p>
        <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-4">
          Get in touch
        </h1>
        <p className="text-[15px] text-gray-500 leading-relaxed max-w-xl mb-12">
          Have questions about our services? Want to discuss how LeadForge can help grow your
          business? We&apos;d love to hear from you.
        </p>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {/* Email */}
          <div className="rounded-[16px] bg-[#0c0a14] p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 mb-4">
              <Mail className="h-5 w-5 text-indigo-400" />
            </div>
            <h3 className="text-[14px] font-bold text-white mb-1">Email</h3>
            <p className="text-[13px] text-gray-500 mb-3">Best for general inquiries and support.</p>
            <a
              href="mailto:hello@leadforge.ai"
              className="text-[14px] font-medium text-indigo-400 hover:text-indigo-300 underline"
            >
              hello@leadforge.ai
            </a>
          </div>

          {/* Phone */}
          <div className="rounded-[16px] bg-indigo-50 border border-indigo-100 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-indigo-200 mb-4">
              <Phone className="h-5 w-5 text-indigo-600" />
            </div>
            <h3 className="text-[14px] font-bold text-gray-900 mb-1">Phone</h3>
            <p className="text-[13px] text-gray-500 mb-3">Talk to us directly during business hours.</p>
            <a
              href="tel:+17865050907"
              className="text-[14px] font-medium text-indigo-600 hover:text-indigo-700 underline"
            >
              (786) 505-0907
            </a>
          </div>

          {/* Office */}
          <div className="rounded-[16px] bg-white border border-gray-200 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 border border-gray-200 mb-4">
              <MapPin className="h-5 w-5 text-gray-700" />
            </div>
            <h3 className="text-[14px] font-bold text-gray-900 mb-1">Office</h3>
            <p className="text-[13px] text-gray-500 mb-3">Our headquarters in Miami, Florida.</p>
            <p className="text-[14px] text-gray-700 leading-relaxed">
              1111 Brickell Ave, Suite 1700<br />
              Miami, FL 33131<br />
              United States
            </p>
          </div>
        </div>

        {/* Business hours & response times */}
        <div className="grid gap-5 md:grid-cols-2 mb-16">
          <div className="rounded-[16px] border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-4 w-4 text-indigo-600" />
              <h3 className="text-[14px] font-bold text-gray-900">Business Hours</h3>
            </div>
            <div className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-gray-500">Monday – Friday</span>
                <span className="text-gray-900 font-medium">9:00 AM – 6:00 PM EST</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Saturday</span>
                <span className="text-gray-900 font-medium">10:00 AM – 2:00 PM EST</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Sunday</span>
                <span className="text-gray-400">Closed</span>
              </div>
            </div>
          </div>

          <div className="rounded-[16px] border border-gray-200 bg-white p-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="h-4 w-4 text-indigo-600" />
              <h3 className="text-[14px] font-bold text-gray-900">Response Times</h3>
            </div>
            <div className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-gray-500">General inquiries</span>
                <span className="text-gray-900 font-medium">Within 24 hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Support requests</span>
                <span className="text-gray-900 font-medium">Within 4 hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Billing issues</span>
                <span className="text-gray-900 font-medium">Within 1 business day</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-[20px] bg-[#0c0a14] p-10 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 left-[30%] h-[200px] w-[200px] rounded-full bg-indigo-600/15 blur-[80px]" />
          </div>
          <div className="relative">
            <h3 className="text-lg font-bold text-white mb-2">Ready to fill your pipeline?</h3>
            <p className="text-[14px] text-gray-400 mb-6 max-w-md mx-auto">
              Start your first campaign today. $99 for your first month, then $499/mo. Cancel anytime.
            </p>
            <a
              href="/api/stripe/checkout"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-3.5 text-[14px] font-semibold text-white hover:shadow-xl hover:shadow-indigo-500/25 transition-all duration-300"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
