"use client";

import {
  Users,
  DollarSign,
  Mail,
  TrendingUp,
  UserCheck,
  ArrowUpRight,
  Activity,
  BarChart3,
  Target,
  Send,
  MessageSquare,
  Sparkles,
  Clock,
  AlertCircle,
  Percent,
} from "lucide-react";
import type { Stats, Client, Lead, Campaign, EmailQueueItem, AdminSettings } from "./AdminShell";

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
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `${weeks}w ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const leadActivityConfig: Record<string, { verb: string; color: string; bg: string; icon: React.ReactNode }> = {
  found: { verb: "was discovered", color: "text-gray-500", bg: "bg-gray-100", icon: <Target className="w-3.5 h-3.5 text-gray-400" /> },
  emailed: { verb: "was emailed", color: "text-blue-600", bg: "bg-blue-50", icon: <Send className="w-3.5 h-3.5 text-blue-500" /> },
  replied: { verb: "replied", color: "text-amber-600", bg: "bg-amber-50", icon: <MessageSquare className="w-3.5 h-3.5 text-amber-500" /> },
  converted: { verb: "converted", color: "text-emerald-600", bg: "bg-emerald-50", icon: <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> },
};

interface Props {
  stats: Stats;
  clients: Client[];
  leads: Lead[];
  campaigns: Campaign[];
  emailQueue: EmailQueueItem[];
  settings: AdminSettings;
}

export function OverviewTab({ stats, clients, leads, campaigns, emailQueue, settings }: Props) {
  const pendingEmails = emailQueue.filter((e) => e.status === "pending").length;
  const globalConversionRate = stats.totalEmails > 0 ? ((stats.totalLeads / stats.totalEmails) * 100).toFixed(1) : "0.0";

  const kpis = [
    {
      icon: <Users className="w-[18px] h-[18px]" />,
      label: "Total Clients",
      value: stats.totalClients.toString(),
      sub: `${settings.maxClients - stats.totalClients} slots left`,
      accentBorder: "border-l-gray-900",
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      valueColor: "text-gray-900",
    },
    {
      icon: <UserCheck className="w-[18px] h-[18px]" />,
      label: "Active",
      value: stats.activeClients.toString(),
      sub: null,
      accentBorder: "border-l-emerald-500",
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      valueColor: "text-emerald-600",
    },
    {
      icon: <DollarSign className="w-[18px] h-[18px]" />,
      label: "MRR",
      value: `$${stats.mrr.toLocaleString()}`,
      sub: null,
      accentBorder: "border-l-emerald-500",
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      valueColor: "text-emerald-600",
    },
    {
      icon: <Mail className="w-[18px] h-[18px]" />,
      label: "Emails Sent",
      value: stats.totalEmails.toLocaleString(),
      sub: null,
      accentBorder: "border-l-blue-500",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      valueColor: "text-gray-900",
    },
    {
      icon: <TrendingUp className="w-[18px] h-[18px]" />,
      label: "Leads Generated",
      value: stats.totalLeads.toLocaleString(),
      sub: null,
      accentBorder: "border-l-violet-500",
      iconBg: "bg-violet-50",
      iconColor: "text-violet-600",
      valueColor: "text-gray-900",
    },
    {
      icon: <Percent className="w-[18px] h-[18px]" />,
      label: "Conv. Rate",
      value: `${globalConversionRate}%`,
      sub: "emails → leads",
      accentBorder: parseFloat(globalConversionRate) >= 3 ? "border-l-emerald-500" : "border-l-amber-500",
      iconBg: parseFloat(globalConversionRate) >= 3 ? "bg-emerald-50" : "bg-amber-50",
      iconColor: parseFloat(globalConversionRate) >= 3 ? "text-emerald-600" : "text-amber-600",
      valueColor: parseFloat(globalConversionRate) >= 3 ? "text-emerald-600" : "text-amber-600",
    },
    {
      icon: pendingEmails > 0 ? <AlertCircle className="w-[18px] h-[18px]" /> : <Clock className="w-[18px] h-[18px]" />,
      label: "Pending Emails",
      value: pendingEmails.toString(),
      sub: null,
      accentBorder: pendingEmails > 0 ? "border-l-red-500" : "border-l-gray-300",
      iconBg: pendingEmails > 0 ? "bg-red-50" : "bg-gray-50",
      iconColor: pendingEmails > 0 ? "text-red-600" : "text-gray-400",
      valueColor: pendingEmails > 0 ? "text-red-600" : "text-gray-500",
    },
  ];

  const recentLeads = [...leads]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);

  const campaignStatusConfig: Record<string, { color: string; bg: string; dot: string }> = {
    active: { color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200", dot: "bg-emerald-500" },
    draft: { color: "text-gray-500", bg: "bg-gray-50 border-gray-200", dot: "bg-gray-400" },
    paused: { color: "text-amber-700", bg: "bg-amber-50 border-amber-200", dot: "bg-amber-500" },
    completed: { color: "text-blue-700", bg: "bg-blue-50 border-blue-200", dot: "bg-blue-500" },
  };

  return (
    <>
      <div className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-600 mb-2">Overview</p>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-2xl border border-gray-100 border-l-[3px] ${kpi.accentBorder} bg-white p-5 transition-all duration-200 hover:shadow-md hover:shadow-gray-100/80 group`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${kpi.iconBg}`}>
                <span className={kpi.iconColor}>{kpi.icon}</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </div>
            <div className={`text-[26px] font-bold tracking-tight ${kpi.valueColor} leading-none`}>
              {kpi.value}
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400 mt-2">
              {kpi.label}
            </div>
            {kpi.sub && (
              <div className="text-[11px] text-gray-400 mt-1">{kpi.sub}</div>
            )}
          </div>
        ))}
      </div>

      {/* Middle section: Activity Feed + Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-4">
        {/* Recent Activity Feed */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm h-full">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2.5">
              <Activity className="w-4 h-4 text-emerald-600" />
              <span className="text-[14px] font-semibold text-gray-900">Recent Activity</span>
            </div>
            {recentLeads.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 mx-auto mb-4">
                  <Activity className="h-5 w-5 text-gray-300" />
                </div>
                <p className="text-[13px] text-gray-400">No activity yet</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {recentLeads.map((lead, i) => {
                  const config = leadActivityConfig[lead.status] || leadActivityConfig.found;
                  return (
                    <div key={lead.id} className="px-5 py-3.5 flex gap-3 items-start hover:bg-gray-50/50 transition-colors duration-150">
                      <div className="flex flex-col items-center pt-1 flex-shrink-0">
                        <div className={`flex h-7 w-7 items-center justify-center rounded-full ${config.bg}`}>
                          {config.icon}
                        </div>
                        {i < recentLeads.length - 1 && <div className="w-px h-full bg-gray-100 mt-1.5 min-h-[12px]" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] text-gray-700 leading-snug">
                          <span className="font-semibold text-gray-900">{lead.name}</span>{" "}
                          from <span className="font-medium text-gray-700">{lead.company}</span>{" "}
                          <span className={config.color}>{config.verb}</span>
                        </p>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {lead.jobTitle} &middot; {timeAgo(lead.createdAt)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Campaign Performance */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden h-full">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2.5">
              <BarChart3 className="w-4 h-4 text-emerald-600" />
              <span className="text-[14px] font-semibold text-gray-900">Campaign Performance</span>
              <span className="text-[12px] text-gray-400 ml-auto tabular-nums">{campaigns.length} campaigns</span>
            </div>
            {campaigns.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 mx-auto mb-4">
                  <BarChart3 className="h-5 w-5 text-gray-300" />
                </div>
                <p className="text-[13px] text-gray-400">No campaigns yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/50">
                      <th className="text-left px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Campaign</th>
                      <th className="text-center px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Status</th>
                      <th className="text-right px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Emails</th>
                      <th className="text-right px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Replies</th>
                      <th className="text-right px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Reply Rate</th>
                      <th className="text-right px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Leads</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map((c) => {
                      const cs = campaignStatusConfig[c.status] || campaignStatusConfig.draft;
                      const replyRate = c.emailsSent > 0 ? ((c.replies / c.emailsSent) * 100).toFixed(1) : "0.0";
                      const replyRateNum = parseFloat(replyRate);
                      const rateColor = replyRateNum >= 3 ? "text-emerald-600" : replyRateNum >= 1.5 ? "text-amber-600" : "text-gray-500";
                      const client = clients.find((cl) => cl.id === c.clientId);
                      return (
                        <tr key={c.id} className="border-b border-gray-50 transition-colors duration-150 hover:bg-gray-50/50">
                          <td className="px-6 py-3.5">
                            <div className="text-[13px] font-medium text-gray-900 leading-snug">{c.name}</div>
                            <div className="text-[11px] text-gray-400 mt-0.5">{client?.businessName || "Unknown"} &middot; {timeAgo(c.createdAt)}</div>
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${cs.color} ${cs.bg}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${cs.dot}`} />
                              {c.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-right text-[13px] text-gray-600 font-medium tabular-nums">{c.emailsSent.toLocaleString()}</td>
                          <td className="px-4 py-3.5 text-right text-[13px] text-gray-600 font-medium tabular-nums">{c.replies.toLocaleString()}</td>
                          <td className={`px-4 py-3.5 text-right text-[13px] font-semibold tabular-nums ${rateColor}`}>{replyRate}%</td>
                          <td className="px-6 py-3.5 text-right text-[13px] text-emerald-600 font-semibold tabular-nums">{c.leadsGenerated}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
