import { Zap, ArrowRight } from "lucide-react";

export function Navbar() {
  return (
    <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-2xl sticky top-0 z-50">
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
          <a href="/#services" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
            Services
          </a>
          <a href="/#how-it-works" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
            How it works
          </a>
          <a href="/#pricing" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
            Pricing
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
  );
}
