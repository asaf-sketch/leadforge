import { Zap, ArrowUpRight } from "lucide-react";

export function Navbar() {
  return (
    <nav className="border-b border-gray-100 bg-white/90 backdrop-blur-xl sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="flex items-center gap-2.5">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 blur-sm opacity-40" />
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
              <Zap className="h-4 w-4 text-white" />
            </div>
          </div>
          <span className="text-[16px] font-bold text-gray-900 tracking-tight">
            LeadForge
          </span>
        </a>

        <div className="hidden sm:flex items-center gap-8">
          <a href="/#services" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
            Services
          </a>
          <a href="/#process" className="text-[13px] text-gray-500 transition-colors duration-200 hover:text-gray-900">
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
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-gray-800"
          >
            Get Started
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile CTA */}
        <a
          href="/api/stripe/checkout"
          className="sm:hidden inline-flex items-center gap-1.5 rounded-full bg-gray-900 px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-gray-800"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}
