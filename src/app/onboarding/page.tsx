"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Building2,
  Target,
  MapPin,
  Users,
  Briefcase,
  Globe,
  Loader2,
  Zap,
  Search,
  PenTool,
  Inbox,
} from "lucide-react";

function OnboardingForm() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id") || "";
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [form, setForm] = useState({
    businessName: "",
    industry: "",
    website: "",
    offer: "",
    targetIndustry: "",
    targetLocation: "",
    targetCompanySize: "",
    targetJobTitles: "",
  });

  const update = (key: string, val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  const submit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          ...form,
          targetJobTitles: form.targetJobTitles
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        alert(data?.error || "Something went wrong. Please try again.");
      } else {
        setDone(true);
      }
    } catch {
      alert("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  /* ── Success State ──────────────────────────────────────────── */
  if (done) {
    return (
      <div className="min-h-screen bg-[#0c0a14] flex items-center justify-center p-6">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-[20%] h-[400px] w-[400px] rounded-full bg-indigo-600/15 blur-[120px]" />
          <div className="absolute bottom-20 right-[20%] h-[300px] w-[300px] rounded-full bg-violet-600/10 blur-[100px]" />
        </div>
        <div className="relative max-w-lg w-full text-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-500/20">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-3xl font-black text-white tracking-tight mb-3">
            You&apos;re all set.
          </h1>
          <p className="text-[15px] text-gray-400 leading-relaxed max-w-sm mx-auto mb-10">
            Our AI is building your prospect list and writing personalized
            emails right now. Expect your first warm leads within{" "}
            <span className="text-indigo-400 font-semibold">48 hours</span>.
          </p>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-400 mb-6">
              What happens next
            </p>

            <div className="relative">
              <div className="absolute left-[15px] top-4 bottom-4 w-px bg-gradient-to-b from-indigo-500 via-violet-500 to-transparent" />

              <div className="space-y-6">
                {[
                  { icon: Search, text: "AI scans Apollo for your ideal prospects" },
                  { icon: PenTool, text: "Claude writes personalized emails for each one" },
                  { icon: Inbox, text: "Emails are sent daily via Instantly.ai" },
                  { icon: Target, text: "Replies forwarded to you = warm leads" },
                ].map((item) => (
                  <div key={item.text} className="relative flex items-center gap-4">
                    <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-indigo-500/30 bg-[#0c0a14]">
                      <item.icon className="h-3.5 w-3.5 text-indigo-400" />
                    </div>
                    <span className="text-[14px] text-gray-400">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Form ────────────────────────────────────────────────────── */
  const step1Valid = form.businessName && form.industry && form.offer;
  const step2Valid = form.targetIndustry && form.targetLocation && form.targetJobTitles;

  return (
    <div className="min-h-screen bg-[#fafaf9] flex items-center justify-center p-6">
      <div className="relative w-full max-w-xl">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-8">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 blur-sm opacity-40" />
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
              <Zap className="h-4 w-4 text-white" />
            </div>
          </div>
          <span className="text-[16px] font-bold text-gray-900 tracking-tight">
            LeadForge
          </span>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex items-center gap-2.5">
            <div className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold transition-all duration-300 ${
              step >= 1 ? "bg-gradient-to-br from-indigo-600 to-violet-600 text-white" : "bg-gray-100 border border-gray-200 text-gray-400"
            }`}>
              {step > 1 ? <CheckCircle2 className="h-3.5 w-3.5" /> : "1"}
            </div>
            <span className={`text-[12px] font-medium transition-colors duration-200 ${step >= 1 ? "text-gray-900" : "text-gray-400"}`}>
              Your Business
            </span>
          </div>

          <div className={`flex-1 h-px transition-colors duration-300 ${step > 1 ? "bg-indigo-400" : "bg-gray-200"}`} />

          <div className="flex items-center gap-2.5">
            <div className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold transition-all duration-300 ${
              step >= 2 ? "bg-gradient-to-br from-indigo-600 to-violet-600 text-white" : "bg-gray-100 border border-gray-200 text-gray-400"
            }`}>
              2
            </div>
            <span className={`text-[12px] font-medium transition-colors duration-200 ${step >= 2 ? "text-gray-900" : "text-gray-400"}`}>
              Ideal Customer
            </span>
          </div>
        </div>

        {/* Form card */}
        <div className="rounded-[20px] border border-gray-200 bg-white p-8 sm:p-10 shadow-xl shadow-gray-200/40">
          {step === 1 && (
            <>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">
                Step 1 of 2
              </p>
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-1">
                Tell us about your business
              </h2>
              <p className="text-[13px] text-gray-400 mb-8">
                So our AI can represent you authentically in every email.
              </p>

              <div className="space-y-5">
                <Field icon={<Building2 className="w-4 h-4" />} label="Business Name" placeholder="e.g. CleanPro Dallas" value={form.businessName} onChange={(v) => update("businessName", v)} />
                <Field icon={<Briefcase className="w-4 h-4" />} label="Industry" placeholder="e.g. Commercial Cleaning" value={form.industry} onChange={(v) => update("industry", v)} />
                <Field icon={<Globe className="w-4 h-4" />} label="Website" placeholder="e.g. cleanprodallas.com" value={form.website} onChange={(v) => update("website", v)} optional />
                <div>
                  <label className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-2">
                    <PenTool className="w-3.5 h-3.5" />
                    Your Offer
                  </label>
                  <textarea
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-[14px] text-gray-900 placeholder:text-gray-300 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all duration-200 resize-none h-28"
                    placeholder="e.g. Daily office cleaning for businesses in the Dallas-Fort Worth area. Starting at $2,000/month."
                    value={form.offer}
                    onChange={(e) => update("offer", e.target.value)}
                  />
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!step1Valid}
                className="group mt-8 w-full flex items-center justify-center gap-2.5 rounded-xl py-3.5 text-[14px] font-semibold transition-all duration-300 disabled:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20 hover:shadow-xl hover:shadow-indigo-500/25"
              >
                Continue
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-3">
                Step 2 of 2
              </p>
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-1">
                Who is your ideal customer?
              </h2>
              <p className="text-[13px] text-gray-400 mb-8">
                Our AI will find exactly these people and reach out to them.
              </p>

              <div className="space-y-5">
                <Field icon={<Briefcase className="w-4 h-4" />} label="Target Industry" placeholder="e.g. Real Estate, Tech, Law Firms" value={form.targetIndustry} onChange={(v) => update("targetIndustry", v)} />
                <Field icon={<MapPin className="w-4 h-4" />} label="Target Location" placeholder="e.g. Dallas, TX or United States" value={form.targetLocation} onChange={(v) => update("targetLocation", v)} />
                <Field icon={<Users className="w-4 h-4" />} label="Company Size" placeholder="e.g. 20-200 employees" value={form.targetCompanySize} onChange={(v) => update("targetCompanySize", v)} optional />
                <Field icon={<Target className="w-4 h-4" />} label="Job Titles to Target" placeholder="e.g. Office Manager, Operations Director, CEO" value={form.targetJobTitles} onChange={(v) => update("targetJobTitles", v)} />
              </div>

              {/* Terms agreement */}
              <label className="flex items-start gap-3 mt-6 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <span className="text-[12px] text-gray-500 leading-relaxed">
                  I agree to the{" "}
                  <a href="/terms" target="_blank" className="text-indigo-600 underline hover:text-indigo-700">Terms of Service</a>,{" "}
                  <a href="/privacy" target="_blank" className="text-indigo-600 underline hover:text-indigo-700">Privacy Policy</a>, and{" "}
                  <a href="/refund-policy" target="_blank" className="text-indigo-600 underline hover:text-indigo-700">Refund Policy</a>.
                  I understand this is a monthly subscription that automatically renews until cancelled.
                </span>
              </label>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center gap-2 px-5 py-3.5 rounded-xl border border-gray-200 text-[13px] text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-all duration-200"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
                <button
                  onClick={submit}
                  disabled={loading || !step2Valid || !agreedToTerms}
                  className="group flex-1 flex items-center justify-center gap-2.5 rounded-xl py-3.5 text-[14px] font-semibold transition-all duration-300 disabled:bg-gray-100 disabled:text-gray-300 disabled:cursor-not-allowed bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20 hover:shadow-xl hover:shadow-indigo-500/25"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Setting up...
                    </>
                  ) : (
                    <>
                      Launch My Campaign
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>

        <p className="mt-6 text-center text-[12px] text-gray-400">
          Your data is used solely to personalize outreach. We never share it.
        </p>
      </div>
    </div>
  );
}

/* ── Field Component ──────────────────────────────────────────── */
function Field({
  icon,
  label,
  placeholder,
  value,
  onChange,
  optional,
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  optional?: boolean;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-2">
        {icon}
        {label}
        {optional && (
          <span className="text-gray-300 normal-case tracking-normal ml-1">(optional)</span>
        )}
      </label>
      <input
        type="text"
        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-[14px] text-gray-900 placeholder:text-gray-300 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all duration-200"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

/* ── Page Wrapper ─────────────────────────────────────────────── */
export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#fafaf9] flex items-center justify-center">
          <Loader2 className="w-6 h-6 text-indigo-600 animate-spin" />
        </div>
      }
    >
      <OnboardingForm />
    </Suspense>
  );
}
