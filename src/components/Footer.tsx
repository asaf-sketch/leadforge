import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="relative h-7 w-7">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 blur-sm opacity-40" />
                <div className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
                  <Zap className="h-3.5 w-3.5 text-white" />
                </div>
              </div>
              <span className="text-[14px] font-bold text-gray-900 tracking-tight">LeadForge</span>
            </div>
            <p className="text-[12px] text-gray-400 max-w-xs">
              B2B lead generation and outbound campaign management for companies looking to grow their pipeline.
            </p>
            <p className="mt-3 text-[12px] text-gray-400">
              1111 Brickell Ave, Suite 1700<br />
              Miami, FL 33131 &middot; United States
            </p>
          </div>
          <div className="flex gap-12 text-[13px]">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Services</p>
              <a href="/#services" className="block text-gray-500 hover:text-gray-900 transition-colors">Lead Generation</a>
              <a href="/#process" className="block text-gray-500 hover:text-gray-900 transition-colors">How it works</a>
              <a href="/#pricing" className="block text-gray-500 hover:text-gray-900 transition-colors">Pricing</a>
              <a href="/blog" className="block text-gray-500 hover:text-gray-900 transition-colors">Blog</a>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Company</p>
              <a href="/about" className="block text-gray-500 hover:text-gray-900 transition-colors">About</a>
              <a href="/contact" className="block text-gray-500 hover:text-gray-900 transition-colors">Contact</a>
              <a href="/terms" className="block text-gray-500 hover:text-gray-900 transition-colors">Terms of Service</a>
              <a href="/privacy" className="block text-gray-500 hover:text-gray-900 transition-colors">Privacy Policy</a>
              <a href="/refund-policy" className="block text-gray-500 hover:text-gray-900 transition-colors">Refund Policy</a>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Contact</p>
              <a href="mailto:hello@leadforge.ai" className="block text-gray-500 hover:text-gray-900 transition-colors">hello@leadforge.ai</a>
              <a href="tel:+17865050907" className="block text-gray-500 hover:text-gray-900 transition-colors">(786) 505-0907</a>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-gray-400">
          <p>&copy; {new Date().getFullYear()} LeadForge. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/terms" className="hover:text-gray-600 transition-colors">Terms</a>
            <a href="/privacy" className="hover:text-gray-600 transition-colors">Privacy</a>
            <a href="/refund-policy" className="hover:text-gray-600 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
