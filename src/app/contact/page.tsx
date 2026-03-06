import { ArrowRight, Mail, Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-4">
          Contact
        </p>
        <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-4">
          Get in touch
        </h1>
        <p className="text-[15px] text-gray-500 leading-relaxed max-w-xl mb-12">
          Have questions about our services? Want to discuss how LeadForge can help grow your
          business? We&apos;d love to hear from you.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {/* Email */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 hover:border-emerald-200 transition-colors duration-200">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 mb-4">
              <Mail className="h-5 w-5 text-emerald-600" />
            </div>
            <h3 className="text-[14px] font-semibold text-gray-900 mb-1">Email</h3>
            <p className="text-[13px] text-gray-500 mb-3">Best for general inquiries and support.</p>
            <a
              href="mailto:hello@leadforge.ai"
              className="text-[14px] font-medium text-emerald-600 hover:text-emerald-700 underline"
            >
              hello@leadforge.ai
            </a>
          </div>

          {/* Phone */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 hover:border-emerald-200 transition-colors duration-200">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 mb-4">
              <Phone className="h-5 w-5 text-emerald-600" />
            </div>
            <h3 className="text-[14px] font-semibold text-gray-900 mb-1">Phone</h3>
            <p className="text-[13px] text-gray-500 mb-3">Talk to us directly during business hours.</p>
            <a
              href="tel:+17865050907"
              className="text-[14px] font-medium text-emerald-600 hover:text-emerald-700 underline"
            >
              (786) 505-0907
            </a>
          </div>

          {/* Office */}
          <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 hover:border-emerald-200 transition-colors duration-200">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 mb-4">
              <MapPin className="h-5 w-5 text-emerald-600" />
            </div>
            <h3 className="text-[14px] font-semibold text-gray-900 mb-1">Office</h3>
            <p className="text-[13px] text-gray-500 mb-3">Our headquarters in Miami, Florida.</p>
            <p className="text-[14px] text-gray-700 leading-relaxed">
              1111 Brickell Ave, Suite 1700<br />
              Miami, FL 33131<br />
              United States
            </p>
          </div>
        </div>

        {/* Business hours & response times */}
        <div className="grid gap-6 md:grid-cols-2 mb-16">
          <div className="rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-4 w-4 text-emerald-600" />
              <h3 className="text-[14px] font-semibold text-gray-900">Business Hours</h3>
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

          <div className="rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="h-4 w-4 text-emerald-600" />
              <h3 className="text-[14px] font-semibold text-gray-900">Response Times</h3>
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
        <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-200/50 p-8 text-center">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Ready to fill your pipeline?</h3>
          <p className="text-[14px] text-gray-600 mb-5 max-w-md mx-auto">
            Start your first campaign today. $99 for your first month, then $499/mo. Cancel anytime.
          </p>
          <a
            href="/api/stripe/checkout"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-[14px] font-semibold text-white hover:bg-emerald-700 shadow-lg shadow-emerald-600/20 transition-all duration-300"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
