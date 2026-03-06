"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Activity,
  UserPlus,
  Pause,
  Play,
  XCircle,
  Mail,
  Check,
  Ban,
  Send,
  Target,
  Rocket,
  Settings,
  Monitor,
  AlertTriangle,
  ChevronDown,
} from "lucide-react";
import type { ActivityLogEntry, Client } from "./AdminShell";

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
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

const typeConfig: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  client_joined: { icon: <UserPlus className="w-3.5 h-3.5" />, color: "text-emerald-600", bg: "bg-emerald-50" },
  client_paused: { icon: <Pause className="w-3.5 h-3.5" />, color: "text-amber-600", bg: "bg-amber-50" },
  client_resumed: { icon: <Play className="w-3.5 h-3.5" />, color: "text-emerald-600", bg: "bg-emerald-50" },
  client_cancelled: { icon: <XCircle className="w-3.5 h-3.5" />, color: "text-red-600", bg: "bg-red-50" },
  client_waitlisted: { icon: <AlertTriangle className="w-3.5 h-3.5" />, color: "text-orange-600", bg: "bg-orange-50" },
  email_generated: { icon: <Mail className="w-3.5 h-3.5" />, color: "text-blue-600", bg: "bg-blue-50" },
  email_approved: { icon: <Check className="w-3.5 h-3.5" />, color: "text-emerald-600", bg: "bg-emerald-50" },
  email_rejected: { icon: <Ban className="w-3.5 h-3.5" />, color: "text-red-600", bg: "bg-red-50" },
  email_sent: { icon: <Send className="w-3.5 h-3.5" />, color: "text-blue-600", bg: "bg-blue-50" },
  lead_found: { icon: <Target className="w-3.5 h-3.5" />, color: "text-violet-600", bg: "bg-violet-50" },
  campaign_started: { icon: <Rocket className="w-3.5 h-3.5" />, color: "text-indigo-600", bg: "bg-indigo-50" },
  settings_changed: { icon: <Settings className="w-3.5 h-3.5" />, color: "text-gray-600", bg: "bg-gray-100" },
  system: { icon: <Monitor className="w-3.5 h-3.5" />, color: "text-gray-500", bg: "bg-gray-100" },
};

const TYPE_OPTIONS = [
  { key: "all", label: "All types" },
  { key: "client_joined", label: "Client joined" },
  { key: "client_paused", label: "Client paused" },
  { key: "client_resumed", label: "Client resumed" },
  { key: "client_cancelled", label: "Client cancelled" },
  { key: "email_generated", label: "Email generated" },
  { key: "email_approved", label: "Email approved" },
  { key: "email_rejected", label: "Email rejected" },
  { key: "email_sent", label: "Email sent" },
  { key: "lead_found", label: "Lead found" },
  { key: "campaign_started", label: "Campaign started" },
  { key: "settings_changed", label: "Settings changed" },
  { key: "system", label: "System" },
];

interface Props {
  activityLog: ActivityLogEntry[];
  clients: Client[];
  password: string;
}

export function ActivityTab({ activityLog: initialLog, clients, password }: Props) {
  const [entries, setEntries] = useState<ActivityLogEntry[]>(initialLog);
  const [typeFilter, setTypeFilter] = useState("all");
  const [clientFilter, setClientFilter] = useState("all");
  const [total, setTotal] = useState(initialLog.length);
  const [loading, setLoading] = useState(false);

  const fetchActivity = useCallback(async (type?: string, clientId?: string) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ password, limit: "100" });
      if (type && type !== "all") params.set("type", type);
      if (clientId && clientId !== "all") params.set("clientId", clientId);
      const res = await fetch(`/api/admin/activity?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setEntries(data.entries || []);
        setTotal(data.total || 0);
      }
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, [password]);

  useEffect(() => {
    fetchActivity(typeFilter, clientFilter);
  }, [typeFilter, clientFilter, fetchActivity]);

  const loadMore = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ password, limit: "100", offset: entries.length.toString() });
      if (typeFilter !== "all") params.set("type", typeFilter);
      if (clientFilter !== "all") params.set("clientId", clientFilter);
      const res = await fetch(`/api/admin/activity?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setEntries((prev) => [...prev, ...(data.entries || [])]);
      }
    } catch {
      /* ignore */
    }
    setLoading(false);
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-4">Activity Log</h1>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 text-[13px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
          >
            {TYPE_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.key}>{opt.label}</option>
            ))}
          </select>

          <select
            value={clientFilter}
            onChange={(e) => setClientFilter(e.target.value)}
            className="px-3 py-2 text-[13px] bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
          >
            <option value="all">All clients</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.businessName}</option>
            ))}
          </select>

          <span className="text-[12px] text-gray-400 ml-auto">
            Showing {entries.length} of {total}
          </span>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
        {entries.length === 0 ? (
          <div className="px-6 py-20 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 mx-auto mb-5">
              <Activity className="h-6 w-6 text-gray-300" />
            </div>
            <p className="text-[14px] text-gray-500">No activity found</p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-gray-50">
              {entries.map((entry) => {
                const config = typeConfig[entry.type] || typeConfig.system;
                const client = entry.clientId ? clients.find((c) => c.id === entry.clientId) : null;
                return (
                  <div key={entry.id} className="px-5 py-3.5 flex gap-3 items-start hover:bg-gray-50/50 transition-colors duration-150">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full ${config.bg} flex-shrink-0 mt-0.5`}>
                      <span className={config.color}>{config.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] text-gray-700">{entry.message}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] text-gray-400">{timeAgo(entry.timestamp)}</span>
                        {client && (
                          <span className="text-[11px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{client.businessName}</span>
                        )}
                        <span className="text-[10px] text-gray-300 uppercase tracking-wider">{entry.type.replace(/_/g, " ")}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {entries.length < total && (
              <div className="px-5 py-4 border-t border-gray-100 text-center">
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="flex items-center gap-2 mx-auto text-[13px] text-gray-500 hover:text-gray-700 font-medium transition-colors"
                >
                  <ChevronDown className="w-4 h-4" />
                  {loading ? "Loading..." : "Load more"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
