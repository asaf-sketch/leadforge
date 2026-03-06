"use client";

import { useState } from "react";
import {
  Users,
  CheckCircle2,
  Clock,
  Eye,
  XCircle,
  Pause,
  Play,
  AlertTriangle,
  Search,
} from "lucide-react";
import { ClientDetailModal } from "./ClientDetailModal";
import type { Client, Lead, Campaign, EmailQueueItem, ActivityLogEntry } from "./AdminShell";

function getInitials(name: string): string {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

const statusConfig: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
  active: { color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200", icon: <CheckCircle2 className="w-3 h-3" /> },
  onboarding: { color: "text-amber-700", bg: "bg-amber-50 border-amber-200", icon: <Clock className="w-3 h-3" /> },
  paused: { color: "text-gray-600", bg: "bg-gray-100 border-gray-200", icon: <Eye className="w-3 h-3" /> },
  cancelled: { color: "text-red-700", bg: "bg-red-50 border-red-200", icon: <XCircle className="w-3 h-3" /> },
  waitlisted: { color: "text-orange-700", bg: "bg-orange-50 border-orange-200", icon: <AlertTriangle className="w-3 h-3" /> },
};

interface Props {
  clients: Client[];
  leads: Lead[];
  campaigns: Campaign[];
  emailQueue: EmailQueueItem[];
  activityLog: ActivityLogEntry[];
  password: string;
  apiCall: (url: string, options?: RequestInit) => Promise<unknown>;
  onRefresh: () => Promise<void>;
}

export function ClientsTab({ clients, leads, campaigns, emailQueue, activityLog, password, apiCall, onRefresh }: Props) {
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  const filtered = clients.filter((c) => {
    if (filter !== "all" && c.status !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        c.businessName.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const maxEmails = Math.max(...clients.map((c) => c.emailsSent), 1);
  const statusCounts = clients.reduce<Record<string, number>>((acc, c) => {
    acc[c.status] = (acc[c.status] || 0) + 1;
    return acc;
  }, {});

  async function togglePause(clientId: string) {
    setTogglingId(clientId);
    try {
      await apiCall(`/api/admin/clients/${clientId}/pause`, { method: "POST" });
      await onRefresh();
    } catch (err) {
      console.error("Toggle pause error:", err);
    }
    setTogglingId(null);
  }

  const selectedClient = selectedClientId ? clients.find((c) => c.id === selectedClientId) : null;

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-4">Clients</h1>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search clients..."
              className="pl-10 pr-4 py-2 text-[13px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex gap-1.5">
            {[
              { key: "all", label: `All (${clients.length})` },
              { key: "active", label: `Active (${statusCounts["active"] || 0})` },
              { key: "paused", label: `Paused (${statusCounts["paused"] || 0})` },
              { key: "onboarding", label: `Onboarding (${statusCounts["onboarding"] || 0})` },
              { key: "waitlisted", label: `Waitlisted (${statusCounts["waitlisted"] || 0})` },
              { key: "cancelled", label: `Cancelled (${statusCounts["cancelled"] || 0})` },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-1.5 text-[12px] font-medium rounded-lg border transition-all duration-200 ${
                  filter === f.key
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clients Table */}
      <div className="rounded-2xl border border-gray-100 bg-white overflow-hidden shadow-sm">
        {filtered.length === 0 ? (
          <div className="px-6 py-20 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 mx-auto mb-5">
              <Users className="h-6 w-6 text-gray-300" />
            </div>
            <p className="text-[14px] text-gray-500 mb-1">No clients found</p>
            <p className="text-[13px] text-gray-400">Try a different filter or search term.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-50 bg-gray-50/50">
                  <th className="text-left px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Business</th>
                  <th className="text-left px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Industry</th>
                  <th className="text-center px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Status</th>
                  <th className="text-left px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400 min-w-[180px]">Emails Sent</th>
                  <th className="text-center px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Leads</th>
                  <th className="text-center px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Conv. Rate</th>
                  <th className="text-right px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Joined</th>
                  <th className="text-center px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const s = statusConfig[c.status] || { color: "text-gray-500", bg: "bg-gray-50 border-gray-200", icon: null };
                  const emailPct = maxEmails > 0 ? Math.round((c.emailsSent / maxEmails) * 100) : 0;
                  const canToggle = c.status === "active" || c.status === "paused" || c.status === "waitlisted";
                  return (
                    <tr
                      key={c.id}
                      className="border-b border-gray-50 transition-colors duration-150 hover:bg-gray-50/50 cursor-pointer"
                      onClick={() => setSelectedClientId(c.id)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-emerald-50 border border-emerald-200/50">
                            <span className="text-[11px] font-bold text-emerald-700 leading-none">{getInitials(c.businessName || "?")}</span>
                          </div>
                          <div className="min-w-0">
                            <div className="text-[14px] font-medium text-gray-900 truncate">{c.businessName || "\u2014"}</div>
                            <div className="text-[12px] text-gray-400 mt-0.5 truncate">{c.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-[13px] text-gray-500">{c.industry || "\u2014"}</td>
                      <td className="px-4 py-4 text-center">
                        <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border ${s.color} ${s.bg}`}>
                          {s.icon} {c.status}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-[13px] text-gray-600 font-medium tabular-nums w-[52px] flex-shrink-0">{c.emailsSent.toLocaleString()}</span>
                          <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-500" style={{ width: `${emailPct}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center text-[13px] text-emerald-600 font-semibold tabular-nums">{c.leadsGenerated.toLocaleString()}</td>
                      <td className="px-4 py-4 text-center">
                        {c.emailsSent > 0 ? (
                          <span className={`text-[13px] font-semibold tabular-nums ${
                            (c.leadsGenerated / c.emailsSent) * 100 >= 3 ? "text-emerald-600" :
                            (c.leadsGenerated / c.emailsSent) * 100 >= 1.5 ? "text-amber-600" : "text-gray-500"
                          }`}>
                            {((c.leadsGenerated / c.emailsSent) * 100).toFixed(1)}%
                          </span>
                        ) : (
                          <span className="text-[13px] text-gray-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right text-[12px] text-gray-400 tabular-nums">
                        {new Date(c.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </td>
                      <td className="px-4 py-4 text-center" onClick={(e) => e.stopPropagation()}>
                        {canToggle && (
                          <button
                            onClick={() => togglePause(c.id)}
                            disabled={togglingId === c.id}
                            className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-lg border transition-all duration-200 ${
                              c.status === "active"
                                ? "bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100"
                                : "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                            } ${togglingId === c.id ? "opacity-50" : ""}`}
                          >
                            {c.status === "active" ? (
                              <><Pause className="w-3 h-3" /> Pause</>
                            ) : (
                              <><Play className="w-3 h-3" /> Activate</>
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Client Detail Modal */}
      {selectedClient && (
        <ClientDetailModal
          client={selectedClient}
          leads={leads.filter((l) => l.clientId === selectedClient.id)}
          campaigns={campaigns.filter((c) => c.clientId === selectedClient.id)}
          emails={emailQueue.filter((e) => e.clientId === selectedClient.id)}
          activity={activityLog.filter((a) => a.clientId === selectedClient.id)}
          password={password}
          onClose={() => setSelectedClientId(null)}
        />
      )}
    </>
  );
}
