"use client";

import { useState, useEffect, useCallback } from "react";
import {
  RefreshCw,
  ArrowRight,
  Zap,
  LogOut,
  LayoutDashboard,
  Users,
  Mail,
  Activity,
  Settings,
  TrendingUp,
  Bot,
} from "lucide-react";
import { OverviewTab } from "./OverviewTab";
import { ClientsTab } from "./ClientsTab";
import { EmailQueueTab } from "./EmailQueueTab";
import { ActivityTab } from "./ActivityTab";
import { SettingsTab } from "./SettingsTab";
import { GrowthTab } from "./GrowthTab";
import FrogTab from "./FrogTab";

/* ── Types ────────────────────────────────────────────────────────── */

export interface Client {
  id: string;
  email: string;
  businessName: string;
  industry: string;
  targetIndustry: string;
  targetLocation: string;
  targetCompanySize: string;
  targetJobTitles: string[];
  offer: string;
  website: string;
  status: string;
  createdAt: string;
  leadsGenerated: number;
  emailsSent: number;
}

export interface Lead {
  id: string;
  clientId: string;
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  status: "found" | "emailed" | "replied" | "converted";
  createdAt: string;
}

export interface Campaign {
  id: string;
  clientId: string;
  name: string;
  status: "draft" | "active" | "paused" | "completed";
  emailsSent: number;
  replies: number;
  leadsGenerated: number;
  createdAt: string;
}

export interface Stats {
  totalClients: number;
  activeClients: number;
  mrr: number;
  totalLeads: number;
  totalEmails: number;
  totalCampaigns: number;
  pendingEmails: number;
}

export interface AdminSettings {
  maxClients: number;
  autoApproveEmails: boolean;
  dailyEmailLimitPerClient: number;
  globalPaused: boolean;
  followUpEnabled: boolean;
  followUpDelays: [number, number, number];
}

export interface EmailQueueItem {
  id: string;
  clientId: string;
  leadEmail: string;
  leadName: string;
  leadCompany: string;
  leadJobTitle: string;
  subject: string;
  body: string;
  status: "pending" | "approved" | "rejected" | "sent";
  createdAt: string;
  reviewedAt: string | null;
  sentAt: string | null;
  sequenceStep?: number;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  type: string;
  clientId: string | null;
  message: string;
  metadata?: Record<string, unknown>;
}

export interface MetaOutreach {
  id: string;
  prospectName: string;
  prospectEmail: string;
  prospectCompany: string;
  prospectIndustry: string;
  prospectJobTitle: string;
  status: "contacted" | "replied" | "demo_scheduled" | "converted" | "lost";
  sequenceStep: number;
  emails: { subject: string; body: string; sentAt: string; step: number }[];
  createdAt: string;
  lastContactAt: string | null;
  notes: string;
}

export interface CompanyGoals {
  clientTarget: number;
  mrrTarget: number;
  monthlyNewClientGoal: number;
}

type Tab = "overview" | "clients" | "emails" | "activity" | "settings" | "growth" | "frog";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: "clients", label: "Clients", icon: <Users className="w-4 h-4" /> },
  { id: "emails", label: "Email Queue", icon: <Mail className="w-4 h-4" /> },
  { id: "activity", label: "Activity", icon: <Activity className="w-4 h-4" /> },
  { id: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
  { id: "growth", label: "Growth", icon: <TrendingUp className="w-4 h-4" /> },
  { id: "frog", label: "Frog", icon: <Bot className="w-4 h-4" /> },
];

/* ── Component ────────────────────────────────────────────────────── */

export default function AdminShell() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [loading, setLoading] = useState(false);

  // Data state
  const [clients, setClients] = useState<Client[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [emailQueue, setEmailQueue] = useState<EmailQueueItem[]>([]);
  const [activityLog, setActivityLog] = useState<ActivityLogEntry[]>([]);
  const [settings, setSettings] = useState<AdminSettings>({
    maxClients: 20,
    autoApproveEmails: false,
    dailyEmailLimitPerClient: 30,
    globalPaused: false,
    followUpEnabled: true,
    followUpDelays: [3, 7, 14],
  });
  const [metaOutreach, setMetaOutreach] = useState<MetaOutreach[]>([]);
  const [companyGoals, setCompanyGoals] = useState<CompanyGoals>({
    clientTarget: 20,
    mrrTarget: 10000,
    monthlyNewClientGoal: 3,
  });
  const [stats, setStats] = useState<Stats>({
    totalClients: 0,
    activeClients: 0,
    mrr: 0,
    totalLeads: 0,
    totalEmails: 0,
    totalCampaigns: 0,
    pendingEmails: 0,
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin?password=${encodeURIComponent(password)}`);
      if (!res.ok) {
        setError(true);
        setAuthed(false);
        setLoading(false);
        return;
      }
      const data = await res.json();
      setClients(data.clients || []);
      setLeads(data.leads || []);
      setCampaigns(data.campaigns || []);
      setEmailQueue(data.emailQueue || []);
      setActivityLog(data.activityLog || []);
      setSettings(data.settings || settings);
      setStats(data.stats || stats);
      setMetaOutreach(data.metaOutreach || []);
      setCompanyGoals(data.companyGoals || companyGoals);
      setError(false);
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, [password]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (authed) loadData();
  }, [authed, loadData]);

  // API helper for child components
  const apiCall = useCallback(
    async (url: string, options?: RequestInit) => {
      const separator = url.includes("?") ? "&" : "?";
      const res = await fetch(`${url}${separator}password=${encodeURIComponent(password)}`, options);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      return res.json();
    },
    [password]
  );

  /* ── Login Screen ───────────────────────────────────────────── */
  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="relative w-full max-w-sm">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 sm:p-10 shadow-xl shadow-gray-200/50">
            <div className="flex items-center gap-2.5 mb-8">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
                <Zap className="h-4 w-4 text-emerald-600" />
              </div>
              <span className="text-[15px] font-semibold text-gray-900 tracking-tight">
                LeadForge
              </span>
              <span className="ml-auto rounded-full bg-gray-100 border border-gray-200 px-2.5 py-0.5 text-[10px] font-medium text-gray-500 uppercase tracking-[0.1em]">
                Admin
              </span>
            </div>

            <h1 className="text-xl font-bold text-gray-900 tracking-tight mb-1">
              Welcome back
            </h1>
            <p className="text-[13px] text-gray-400 mb-8">
              Enter your admin password to access the dashboard.
            </p>

            {error && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-600">
                Invalid password. Please try again.
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-[14px] text-gray-900 placeholder:text-gray-300 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all duration-200"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && setAuthed(true)}
                />
              </div>

              <button
                onClick={() => setAuthed(true)}
                className="group w-full flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 shadow-lg shadow-emerald-600/20"
              >
                Access Dashboard
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── Dashboard Shell ─────────────────────────────────────────── */
  const pendingCount = emailQueue.filter((e) => e.status === "pending").length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ── Top bar ────────────────────────────────────────────── */}
      <div className="border-b border-gray-100 bg-white/80 backdrop-blur-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
              <Zap className="h-4 w-4 text-emerald-600" />
            </div>
            <span className="text-[15px] font-semibold text-gray-900 tracking-tight">
              LeadForge
            </span>
            <span className="rounded-full bg-gray-100 border border-gray-200 px-2.5 py-0.5 text-[10px] font-medium text-gray-500 uppercase tracking-[0.1em]">
              Admin
            </span>
            {settings.globalPaused && (
              <span className="rounded-full bg-red-50 border border-red-200 px-2.5 py-0.5 text-[10px] font-semibold text-red-600 uppercase tracking-[0.1em] animate-pulse">
                Paused
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={loadData}
              disabled={loading}
              className="flex items-center gap-2 text-[13px] text-gray-500 hover:text-gray-900 bg-white border border-gray-200 rounded-lg px-3.5 py-2 transition-all duration-200 hover:border-gray-300 shadow-sm"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={() => {
                setAuthed(false);
                setPassword("");
              }}
              className="flex items-center gap-2 text-[13px] text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ── Tab Navigation ──────────────────────────────────── */}
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex gap-1 -mb-px">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-all duration-200 ${
                  activeTab === tab.id
                    ? "border-emerald-500 text-emerald-700"
                    : "border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-200"
                }`}
              >
                {tab.icon}
                {tab.label}
                {tab.id === "emails" && pendingCount > 0 && (
                  <span className="ml-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {pendingCount}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* ── Tab Content ────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === "overview" && (
          <OverviewTab
            stats={stats}
            clients={clients}
            leads={leads}
            campaigns={campaigns}
            emailQueue={emailQueue}
            settings={settings}
          />
        )}
        {activeTab === "clients" && (
          <ClientsTab
            clients={clients}
            leads={leads}
            campaigns={campaigns}
            emailQueue={emailQueue}
            activityLog={activityLog}
            password={password}
            apiCall={apiCall}
            onRefresh={loadData}
          />
        )}
        {activeTab === "emails" && (
          <EmailQueueTab
            emailQueue={emailQueue}
            clients={clients}
            apiCall={apiCall}
            onRefresh={loadData}
          />
        )}
        {activeTab === "activity" && (
          <ActivityTab
            activityLog={activityLog}
            clients={clients}
            password={password}
          />
        )}
        {activeTab === "settings" && (
          <SettingsTab
            settings={settings}
            stats={stats}
            apiCall={apiCall}
            onRefresh={loadData}
          />
        )}
        {activeTab === "growth" && (
          <GrowthTab
            metaOutreach={metaOutreach}
            companyGoals={companyGoals}
            clients={clients}
          />
        )}
        {activeTab === "frog" && (
          <FrogTab apiCall={apiCall} />
        )}
      </div>
    </div>
  );
}
