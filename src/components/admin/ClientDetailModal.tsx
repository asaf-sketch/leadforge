"use client";

import { useState, useEffect } from "react";
import {
  X,
  Mail,
  TrendingUp,
  Send,
  Globe,
  MapPin,
  Building2,
  Target,
  Briefcase,
  CreditCard,
  Receipt,
  DollarSign,
  ExternalLink,
  Loader2,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Percent,
  CalendarDays,
  Zap,
  MessageSquare,
  UserCheck,
  ChevronDown,
} from "lucide-react";
import type { Client, Lead, Campaign, EmailQueueItem, ActivityLogEntry } from "./AdminShell";

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface BillingData {
  subscription: {
    status: string;
    plan: string;
    currentPeriodStart: string;
    currentPeriodEnd: string | null;
    cancelAtPeriodEnd: boolean;
  };
  invoices: {
    id: string;
    number: string | null;
    date: string;
    amount: number;
    status: string;
    pdfUrl: string | null;
    hostedUrl: string | null;
  }[];
  totalPaid: number;
}

interface Props {
  client: Client;
  leads: Lead[];
  campaigns: Campaign[];
  emails: EmailQueueItem[];
  activity: ActivityLogEntry[];
  password: string;
  onClose: () => void;
}

export function ClientDetailModal({ client, leads, campaigns, emails, activity, password, onClose }: Props) {
  const [billing, setBilling] = useState<BillingData | null>(null);
  const [billingLoading, setBillingLoading] = useState(true);

  // ESC to close + lock body scroll
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    async function fetchBilling() {
      setBillingLoading(true);
      try {
        const res = await fetch(
          `/api/admin/clients/${client.id}/billing?password=${encodeURIComponent(password)}`
        );
        if (res.ok) {
          setBilling(await res.json());
        }
      } catch {
        /* ignore */
      }
      setBillingLoading(false);
    }
    fetchBilling();
  }, [client.id, password]);

  const leadStatusColor: Record<string, string> = {
    found: "bg-gray-100 text-gray-600",
    emailed: "bg-blue-50 text-blue-600",
    replied: "bg-amber-50 text-amber-600",
    converted: "bg-emerald-50 text-emerald-600",
  };

  const subStatusConfig: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
    active: { icon: <CheckCircle2 className="w-3.5 h-3.5" />, color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200" },
    past_due: { icon: <AlertTriangle className="w-3.5 h-3.5" />, color: "text-red-700", bg: "bg-red-50 border-red-200" },
    canceled: { icon: <XCircle className="w-3.5 h-3.5" />, color: "text-gray-600", bg: "bg-gray-100 border-gray-200" },
    cancelled: { icon: <XCircle className="w-3.5 h-3.5" />, color: "text-gray-600", bg: "bg-gray-100 border-gray-200" },
    trialing: { icon: <Clock className="w-3.5 h-3.5" />, color: "text-blue-700", bg: "bg-blue-50 border-blue-200" },
    onboarding: { icon: <Clock className="w-3.5 h-3.5" />, color: "text-amber-700", bg: "bg-amber-50 border-amber-200" },
    paused: { icon: <Clock className="w-3.5 h-3.5" />, color: "text-gray-600", bg: "bg-gray-100 border-gray-200" },
    waitlisted: { icon: <AlertTriangle className="w-3.5 h-3.5" />, color: "text-orange-700", bg: "bg-orange-50 border-orange-200" },
  };

  const invoiceStatusIcon: Record<string, React.ReactNode> = {
    paid: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />,
    open: <Clock className="w-3.5 h-3.5 text-amber-500" />,
    void: <XCircle className="w-3.5 h-3.5 text-gray-400" />,
    uncollectible: <AlertTriangle className="w-3.5 h-3.5 text-red-500" />,
    draft: <Clock className="w-3.5 h-3.5 text-gray-400" />,
  };

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

      {/* Slide-over panel */}
      <div className="relative w-full max-w-2xl bg-white shadow-2xl overflow-y-auto animate-in slide-in-from-right">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">{client.businessName}</h2>
            <p className="text-[13px] text-gray-400">{client.email}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-8">
          {/* Performance Metrics */}
          {(() => {
            const totalReplies = campaigns.reduce((sum, c) => sum + c.replies, 0);
            const convertedLeads = leads.filter((l) => l.status === "converted").length;
            const repliedLeads = leads.filter((l) => l.status === "replied").length;
            const emailedLeads = leads.filter((l) => l.status === "emailed").length;

            const emailToLeadRate = client.emailsSent > 0 ? ((client.leadsGenerated / client.emailsSent) * 100) : 0;
            const replyRate = client.emailsSent > 0 ? ((totalReplies / client.emailsSent) * 100) : 0;
            const leadToReplyRate = client.leadsGenerated > 0 ? (((repliedLeads + convertedLeads) / client.leadsGenerated) * 100) : 0;
            const conversionRate = client.leadsGenerated > 0 ? ((convertedLeads / client.leadsGenerated) * 100) : 0;

            const daysActive = Math.max(1, Math.floor((Date.now() - new Date(client.createdAt).getTime()) / (1000 * 60 * 60 * 24)));
            const emailsPerDay = (client.emailsSent / daysActive).toFixed(1);
            const costPerLead = client.leadsGenerated > 0 && billing ? (billing.totalPaid / client.leadsGenerated).toFixed(0) : null;

            return (
              <>
                {/* Top row: Volume stats */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-center">
                    <Mail className="w-4 h-4 text-blue-500 mx-auto mb-2" />
                    <div className="text-xl font-bold text-gray-900">{client.emailsSent.toLocaleString()}</div>
                    <div className="text-[11px] text-gray-400 uppercase tracking-wider">Emails Sent</div>
                  </div>
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-center">
                    <TrendingUp className="w-4 h-4 text-emerald-500 mx-auto mb-2" />
                    <div className="text-xl font-bold text-gray-900">{client.leadsGenerated}</div>
                    <div className="text-[11px] text-gray-400 uppercase tracking-wider">Leads</div>
                  </div>
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 text-center">
                    <Send className="w-4 h-4 text-violet-500 mx-auto mb-2" />
                    <div className="text-xl font-bold text-gray-900">{campaigns.length}</div>
                    <div className="text-[11px] text-gray-400 uppercase tracking-wider">Campaigns</div>
                  </div>
                </div>

                {/* Conversion Funnel */}
                <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
                    <Percent className="w-4 h-4 text-emerald-600" />
                    <span className="text-[13px] font-semibold text-gray-700">Conversion Funnel</span>
                  </div>
                  <div className="p-4 space-y-3">
                    {/* Funnel visualization */}
                    <div className="space-y-2">
                      {[
                        { label: "Emails Sent", value: client.emailsSent, color: "bg-blue-500", width: 100 },
                        { label: "Leads Found", value: client.leadsGenerated, color: "bg-violet-500", width: client.emailsSent > 0 ? Math.max(5, (client.leadsGenerated / client.emailsSent) * 100) : 0 },
                        { label: "Replied", value: repliedLeads + convertedLeads, color: "bg-amber-500", width: client.emailsSent > 0 ? Math.max(5, ((repliedLeads + convertedLeads) / client.emailsSent) * 100) : 0 },
                        { label: "Converted", value: convertedLeads, color: "bg-emerald-500", width: client.emailsSent > 0 ? Math.max(3, (convertedLeads / client.emailsSent) * 100) : 0 },
                      ].map((step) => (
                        <div key={step.label} className="flex items-center gap-3">
                          <span className="text-[12px] text-gray-500 w-24 text-right flex-shrink-0">{step.label}</span>
                          <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full ${step.color} rounded-full transition-all duration-700 flex items-center justify-end pr-2`} style={{ width: `${step.width}%` }}>
                              {step.value > 0 && <span className="text-[10px] font-bold text-white">{step.value.toLocaleString()}</span>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Rate metrics */}
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-100">
                      <div className="rounded-lg bg-blue-50 px-3 py-2">
                        <div className="text-[18px] font-bold text-blue-700">{emailToLeadRate.toFixed(1)}%</div>
                        <div className="text-[10px] text-blue-500 uppercase tracking-wider font-semibold">Email → Lead</div>
                      </div>
                      <div className="rounded-lg bg-amber-50 px-3 py-2">
                        <div className="text-[18px] font-bold text-amber-700">{replyRate.toFixed(1)}%</div>
                        <div className="text-[10px] text-amber-500 uppercase tracking-wider font-semibold">Reply Rate</div>
                      </div>
                      <div className="rounded-lg bg-violet-50 px-3 py-2">
                        <div className="text-[18px] font-bold text-violet-700">{leadToReplyRate.toFixed(1)}%</div>
                        <div className="text-[10px] text-violet-500 uppercase tracking-wider font-semibold">Lead → Reply</div>
                      </div>
                      <div className="rounded-lg bg-emerald-50 px-3 py-2">
                        <div className="text-[18px] font-bold text-emerald-700">{conversionRate.toFixed(1)}%</div>
                        <div className="text-[10px] text-emerald-500 uppercase tracking-wider font-semibold">Conversion Rate</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Extra insights row */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-gray-100 px-3 py-2.5 text-center">
                    <CalendarDays className="w-3.5 h-3.5 text-gray-400 mx-auto mb-1" />
                    <div className="text-[15px] font-bold text-gray-900">{daysActive}d</div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">Active</div>
                  </div>
                  <div className="rounded-lg border border-gray-100 px-3 py-2.5 text-center">
                    <Zap className="w-3.5 h-3.5 text-gray-400 mx-auto mb-1" />
                    <div className="text-[15px] font-bold text-gray-900">{emailsPerDay}</div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">Emails/Day</div>
                  </div>
                  <div className="rounded-lg border border-gray-100 px-3 py-2.5 text-center">
                    <DollarSign className="w-3.5 h-3.5 text-gray-400 mx-auto mb-1" />
                    <div className="text-[15px] font-bold text-gray-900">{costPerLead ? `$${costPerLead}` : "—"}</div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">Cost/Lead</div>
                  </div>
                </div>
              </>
            );
          })()}

          {/* Billing & Invoices */}
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-gray-400" />
              Billing & Invoices
            </h3>

            {billingLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
              </div>
            ) : billing ? (
              <div className="space-y-4">
                {/* Subscription Status Card */}
                <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Receipt className="w-4 h-4 text-gray-500" />
                      <span className="text-[13px] font-semibold text-gray-700">Subscription</span>
                    </div>
                    {(() => {
                      const sc = subStatusConfig[billing.subscription.status] || subStatusConfig.active;
                      return (
                        <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${sc.color} ${sc.bg}`}>
                          {sc.icon} {billing.subscription.status}
                        </span>
                      );
                    })()}
                  </div>
                  <div className="px-4 py-3 space-y-2">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-gray-500">Plan</span>
                      <span className="font-semibold text-gray-900">{billing.subscription.plan}</span>
                    </div>
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-gray-500">Started</span>
                      <span className="text-gray-700">{formatDate(billing.subscription.currentPeriodStart)}</span>
                    </div>
                    {billing.subscription.currentPeriodEnd && (
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-gray-500">Next billing</span>
                        <span className="text-gray-700">{formatDate(billing.subscription.currentPeriodEnd)}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="text-gray-500">Total paid</span>
                      <span className="font-bold text-emerald-600">${billing.totalPaid.toLocaleString()}</span>
                    </div>
                    {billing.subscription.cancelAtPeriodEnd && (
                      <div className="mt-2 px-3 py-2 rounded-lg bg-red-50 border border-red-200 text-[12px] text-red-600 font-medium">
                        Cancels at end of current period
                      </div>
                    )}
                  </div>
                </div>

                {/* Invoices List */}
                {billing.invoices.length > 0 ? (
                  <div className="rounded-xl border border-gray-200 overflow-hidden">
                    <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-gray-500" />
                      <span className="text-[13px] font-semibold text-gray-700">Invoices ({billing.invoices.length})</span>
                    </div>
                    <div className="divide-y divide-gray-100 max-h-64 overflow-y-auto">
                      {billing.invoices.map((inv) => (
                        <div key={inv.id} className="px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors">
                          <div className="flex items-center gap-3">
                            {invoiceStatusIcon[inv.status] || invoiceStatusIcon.draft}
                            <div>
                              <div className="text-[13px] font-medium text-gray-900">
                                {inv.number || inv.id.slice(0, 16)}
                              </div>
                              <div className="text-[11px] text-gray-400">
                                {formatDate(inv.date)}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`text-[14px] font-semibold tabular-nums ${
                              inv.status === "paid" ? "text-gray-900" : "text-gray-500"
                            }`}>
                              ${inv.amount.toLocaleString()}
                            </span>
                            {(inv.pdfUrl || inv.hostedUrl) && (
                              <a
                                href={inv.pdfUrl || inv.hostedUrl || "#"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 hover:bg-gray-100 rounded-md transition-colors"
                                title="View invoice"
                              >
                                <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-center">
                    <Receipt className="w-5 h-5 text-gray-300 mx-auto mb-2" />
                    <p className="text-[13px] text-gray-400">No invoices yet</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">Invoices will appear here after the first billing cycle</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 px-4 py-6 text-center">
                <CreditCard className="w-5 h-5 text-gray-300 mx-auto mb-2" />
                <p className="text-[13px] text-gray-400">Billing data unavailable</p>
              </div>
            )}
          </div>

          {/* Targeting Info */}
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900 mb-3">Targeting</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[13px]">
                <Building2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span className="text-gray-500">Industry:</span>
                <span className="text-gray-900">{client.targetIndustry || "\u2014"}</span>
              </div>
              <div className="flex items-center gap-2 text-[13px]">
                <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span className="text-gray-500">Location:</span>
                <span className="text-gray-900">{client.targetLocation || "\u2014"}</span>
              </div>
              <div className="flex items-center gap-2 text-[13px]">
                <Target className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span className="text-gray-500">Company Size:</span>
                <span className="text-gray-900">{client.targetCompanySize || "\u2014"}</span>
              </div>
              <div className="flex items-center gap-2 text-[13px]">
                <Briefcase className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span className="text-gray-500">Job Titles:</span>
                <span className="text-gray-900">{(client.targetJobTitles || []).join(", ") || "\u2014"}</span>
              </div>
              <div className="flex items-center gap-2 text-[13px]">
                <Globe className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span className="text-gray-500">Website:</span>
                <span className="text-gray-900">{client.website || "\u2014"}</span>
              </div>
            </div>
            {client.offer && (
              <div className="mt-3 p-3 rounded-lg bg-gray-50 border border-gray-100 text-[13px] text-gray-600">
                <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1">Offer</span>
                {client.offer}
              </div>
            )}
          </div>

          {/* Email Communications — Full Thread View */}
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-gray-400" />
              Communications ({emails.length} emails across {leads.length} prospects)
            </h3>
            {leads.length === 0 ? (
              <p className="text-[13px] text-gray-400">No communications yet</p>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {leads
                  .filter((lead) => emails.some((e) => e.leadEmail === lead.email))
                  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                  .slice(0, 30)
                  .map((lead) => {
                    const leadEmails = emails
                      .filter((e) => e.leadEmail === lead.email)
                      .sort((a, b) => (a.sequenceStep || 1) - (b.sequenceStep || 1));

                    return (
                      <details key={lead.id} className="group rounded-xl border border-gray-200 overflow-hidden">
                        <summary className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors select-none">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                              lead.status === "converted" ? "bg-emerald-500" :
                              lead.status === "replied" ? "bg-amber-500" :
                              lead.status === "emailed" ? "bg-blue-500" :
                              "bg-gray-300"
                            }`} />
                            <div className="min-w-0">
                              <div className="text-[13px] font-medium text-gray-900 truncate">{lead.name}</div>
                              <div className="text-[11px] text-gray-400 truncate">{lead.company} &middot; {lead.jobTitle}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${leadStatusColor[lead.status] || "bg-gray-100 text-gray-600"}`}>
                              {lead.status}
                            </span>
                            <span className="text-[10px] text-gray-400">{leadEmails.length} emails</span>
                            <ChevronDown className="w-3.5 h-3.5 text-gray-400 transition-transform group-open:rotate-180" />
                          </div>
                        </summary>
                        <div className="border-t border-gray-100 bg-gray-50/50">
                          {leadEmails.map((email, idx) => (
                            <div key={email.id} className={`px-4 py-3 ${idx > 0 ? "border-t border-gray-100" : ""}`}>
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  {email.sequenceStep && email.sequenceStep > 1 ? (
                                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-violet-50 text-violet-600">
                                      Follow-up #{email.sequenceStep - 1}
                                    </span>
                                  ) : (
                                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-blue-50 text-blue-600">
                                      Initial
                                    </span>
                                  )}
                                  <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                                    email.status === "sent" ? "bg-emerald-50 text-emerald-600" :
                                    email.status === "approved" ? "bg-blue-50 text-blue-600" :
                                    email.status === "pending" ? "bg-amber-50 text-amber-600" :
                                    "bg-red-50 text-red-600"
                                  }`}>
                                    {email.status}
                                  </span>
                                </div>
                                <span className="text-[11px] text-gray-400">
                                  {email.sentAt ? formatDate(email.sentAt) : email.createdAt ? formatDate(email.createdAt) : "—"}
                                </span>
                              </div>
                              <div className="text-[12px] font-medium text-gray-800 mb-1">
                                {email.subject}
                              </div>
                              <div className="text-[12px] text-gray-500 leading-relaxed whitespace-pre-line">
                                {email.body.length > 300 ? email.body.slice(0, 300) + "..." : email.body}
                              </div>
                            </div>
                          ))}
                          {lead.status === "replied" && (
                            <div className="px-4 py-3 border-t border-emerald-200 bg-emerald-50/50">
                              <div className="flex items-center gap-2 mb-1">
                                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-[11px] font-semibold text-emerald-700">Prospect Replied</span>
                              </div>
                              <p className="text-[12px] text-emerald-600">
                                {lead.name} responded to the outreach. Conversation moved to client&apos;s inbox.
                              </p>
                            </div>
                          )}
                          {lead.status === "converted" && (
                            <div className="px-4 py-3 border-t border-emerald-300 bg-emerald-50">
                              <div className="flex items-center gap-2 mb-1">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-[11px] font-semibold text-emerald-700">Converted to Client</span>
                              </div>
                              <p className="text-[12px] text-emerald-600">
                                {lead.name} from {lead.company} converted into a paying client.
                              </p>
                            </div>
                          )}
                        </div>
                      </details>
                    );
                  })}
                {leads.filter((lead) => !emails.some((e) => e.leadEmail === lead.email)).length > 0 && (
                  <div className="text-[12px] text-gray-400 text-center py-2">
                    + {leads.filter((lead) => !emails.some((e) => e.leadEmail === lead.email)).length} leads with no emails yet
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Campaigns */}
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900 mb-3">Campaigns ({campaigns.length})</h3>
            {campaigns.length === 0 ? (
              <p className="text-[13px] text-gray-400">No campaigns yet</p>
            ) : (
              <div className="space-y-2">
                {campaigns.map((c) => (
                  <div key={c.id} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                      <div className="text-[13px] font-medium text-gray-900">{c.name}</div>
                      <div className="text-[11px] text-gray-400">{c.emailsSent} emails &middot; {c.replies} replies</div>
                    </div>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                      c.status === "active" ? "bg-emerald-50 text-emerald-600" : "bg-gray-100 text-gray-600"
                    }`}>
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pending Emails */}
          {emails.length > 0 && (
            <div>
              <h3 className="text-[13px] font-semibold text-gray-900 mb-3">Email Queue ({emails.length})</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {emails.slice(0, 10).map((e) => (
                  <div key={e.id} className="py-2 px-3 rounded-lg bg-gray-50 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="text-[13px] font-medium text-gray-900">{e.leadName}</div>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                        e.status === "pending" ? "bg-amber-50 text-amber-600" :
                        e.status === "approved" ? "bg-emerald-50 text-emerald-600" :
                        e.status === "rejected" ? "bg-red-50 text-red-600" :
                        "bg-blue-50 text-blue-600"
                      }`}>
                        {e.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-400 mt-0.5">Subject: {e.subject}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Activity */}
          {activity.length > 0 && (
            <div>
              <h3 className="text-[13px] font-semibold text-gray-900 mb-3">Activity ({activity.length})</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {activity.slice(0, 15).map((a) => (
                  <div key={a.id} className="flex items-start gap-2 py-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 flex-shrink-0" />
                    <div>
                      <div className="text-[13px] text-gray-700">{a.message}</div>
                      <div className="text-[11px] text-gray-400">{timeAgo(a.timestamp)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
