"use client";

import { useState } from "react";
import {
  TrendingUp,
  Users,
  DollarSign,
  Target,
  ChevronDown,
  ChevronRight,
  Mail,
  CheckCircle2,
  XCircle,
  Clock,
  MessageSquare,
  Calendar,
} from "lucide-react";
import type { MetaOutreach, CompanyGoals, Client } from "./AdminShell";

/* ── Props ─────────────────────────────────────────────────────────── */

interface GrowthTabProps {
  metaOutreach: MetaOutreach[];
  companyGoals: CompanyGoals;
  clients: Client[];
}

/* ── Status helpers ────────────────────────────────────────────────── */

const STATUS_CONFIG: Record<
  MetaOutreach["status"],
  { label: string; color: string; bg: string; icon: React.ReactNode }
> = {
  contacted: {
    label: "Contacted",
    color: "text-blue-700",
    bg: "bg-blue-50 border-blue-200",
    icon: <Mail className="w-3 h-3" />,
  },
  replied: {
    label: "Replied",
    color: "text-amber-700",
    bg: "bg-amber-50 border-amber-200",
    icon: <MessageSquare className="w-3 h-3" />,
  },
  demo_scheduled: {
    label: "Demo Scheduled",
    color: "text-purple-700",
    bg: "bg-purple-50 border-purple-200",
    icon: <Calendar className="w-3 h-3" />,
  },
  converted: {
    label: "Converted",
    color: "text-emerald-700",
    bg: "bg-emerald-50 border-emerald-200",
    icon: <CheckCircle2 className="w-3 h-3" />,
  },
  lost: {
    label: "Lost",
    color: "text-red-700",
    bg: "bg-red-50 border-red-200",
    icon: <XCircle className="w-3 h-3" />,
  },
};

/* ── Financial constants ───────────────────────────────────────────── */

const MONTHLY_PRICE = 499;
const FIRST_MONTH_PRICE = 99;
const FIXED_COSTS = { instantly: 78, railway: 20, misc: 22 };
const FIXED_TOTAL = FIXED_COSTS.instantly + FIXED_COSTS.railway + FIXED_COSTS.misc; // $120
const VARIABLE_PER_CLIENT = 23.5; // $5 prospect + $8 Claude + $4 Instantly + $6 mailbox + $0.50 domain

/* ── 6-month history data (Oct 2025 – Mar 2026) ───────────────────── */

const MONTHLY_HISTORY = [
  { month: "Oct 2025", clients: 1, newClients: 1 },
  { month: "Nov 2025", clients: 3, newClients: 2 },
  { month: "Dec 2025", clients: 4, newClients: 1 },
  { month: "Jan 2026", clients: 5, newClients: 1 },
  { month: "Feb 2026", clients: 6, newClients: 1 },
  { month: "Mar 2026", clients: 6, newClients: 0 },
];

function computeMonthlyPL(clientCount: number, newClients: number) {
  const returningClients = clientCount - newClients;
  const revenue = returningClients * MONTHLY_PRICE + newClients * FIRST_MONTH_PRICE;
  const variableCosts = clientCount * VARIABLE_PER_CLIENT;
  const totalExpenses = FIXED_TOTAL + variableCosts;
  const profit = revenue - totalExpenses;
  return { revenue, totalExpenses, profit, margin: revenue > 0 ? (profit / revenue) * 100 : 0 };
}

/* ── Component ─────────────────────────────────────────────────────── */

export function GrowthTab({ metaOutreach, companyGoals, clients }: GrowthTabProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<MetaOutreach["status"] | "all">("all");

  const activeClients = clients.filter((c) => c.status === "active");
  const activeCount = activeClients.length;

  // Count by status
  const counts = {
    contacted: metaOutreach.filter((p) => p.status === "contacted").length,
    replied: metaOutreach.filter((p) => p.status === "replied").length,
    demo_scheduled: metaOutreach.filter((p) => p.status === "demo_scheduled").length,
    converted: metaOutreach.filter((p) => p.status === "converted").length,
    lost: metaOutreach.filter((p) => p.status === "lost").length,
    total: metaOutreach.length,
  };

  // Current MRR — all active clients at $499 (simplified)
  const currentMRR = activeCount * MONTHLY_PRICE;

  // Current month P&L
  const currentPL = computeMonthlyPL(activeCount, 0);

  // Filter prospects
  const filtered =
    statusFilter === "all"
      ? metaOutreach
      : metaOutreach.filter((p) => p.status === statusFilter);

  // Sort: most recent first
  const sorted = [...filtered].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="space-y-8">
      {/* ── Header ──────────────────────────────────────────────── */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-600" />
          Growth
        </h2>
        <p className="text-[13px] text-gray-400 mt-1">
          LeadForge&apos;s own outreach, financials, and targets.
        </p>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 1: Our Outreach (Meta Campaigns)
         ═══════════════════════════════════════════════════════════ */}
      <section>
        <h3 className="text-[15px] font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Mail className="w-4 h-4 text-blue-600" />
          Our Outreach
        </h3>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          <StatCard label="Total Prospects" value={counts.total} color="text-gray-900" />
          <StatCard label="Replied" value={counts.replied} color="text-amber-600" />
          <StatCard label="Demo Scheduled" value={counts.demo_scheduled} color="text-purple-600" />
          <StatCard label="Converted" value={counts.converted} color="text-emerald-600" />
        </div>

        {/* Funnel */}
        <div className="rounded-xl border border-gray-200 bg-white p-4 mb-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-3">
            Conversion Funnel
          </p>
          <FunnelBar
            stages={[
              { label: "Contacted", count: counts.contacted + counts.replied + counts.demo_scheduled + counts.converted + counts.lost, color: "bg-blue-500" },
              { label: "Replied", count: counts.replied + counts.demo_scheduled + counts.converted, color: "bg-amber-500" },
              { label: "Demo", count: counts.demo_scheduled + counts.converted, color: "bg-purple-500" },
              { label: "Converted", count: counts.converted, color: "bg-emerald-500" },
            ]}
            total={counts.total}
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1 mb-3 flex-wrap">
          {(["all", "contacted", "replied", "demo_scheduled", "converted", "lost"] as const).map(
            (s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 text-[12px] font-medium rounded-lg border transition-all duration-200 ${
                  statusFilter === s
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"
                }`}
              >
                {s === "all" ? "All" : STATUS_CONFIG[s].label}
                <span className="ml-1 opacity-60">
                  {s === "all" ? counts.total : counts[s]}
                </span>
              </button>
            )
          )}
        </div>

        {/* Prospect table */}
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="text-left px-4 py-3 font-medium text-gray-500 w-8"></th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Prospect</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500 hidden md:table-cell">
                  Industry
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-500 hidden lg:table-cell">
                  Title
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Status</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500 hidden sm:table-cell">
                  Step
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-500 hidden lg:table-cell">
                  Last Contact
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((p) => {
                const cfg = STATUS_CONFIG[p.status];
                const isExpanded = expandedId === p.id;
                return (
                  <ProspectRow
                    key={p.id}
                    prospect={p}
                    cfg={cfg}
                    isExpanded={isExpanded}
                    onToggle={() => setExpandedId(isExpanded ? null : p.id)}
                  />
                );
              })}
              {sorted.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-400">
                    No prospects match this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 2: Company Financials
         ═══════════════════════════════════════════════════════════ */}
      <section>
        <h3 className="text-[15px] font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-emerald-600" />
          Company Financials
        </h3>

        {/* Top cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-1">
              MRR
            </p>
            <p className="text-2xl font-bold text-emerald-600">
              ${currentMRR.toLocaleString()}
            </p>
            <p className="text-[11px] text-gray-400 mt-1">
              {activeCount} active x ${MONTHLY_PRICE}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-1">
              Net Profit
            </p>
            <p className={`text-2xl font-bold ${currentPL.profit >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              ${currentPL.profit.toLocaleString()}
            </p>
            <p className="text-[11px] text-gray-400 mt-1">
              {currentPL.margin.toFixed(1)}% margin
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-1">
              Fixed Costs
            </p>
            <p className="text-2xl font-bold text-gray-900">${FIXED_TOTAL}</p>
            <p className="text-[11px] text-gray-400 mt-1">
              Instantly ${FIXED_COSTS.instantly} + Railway ${FIXED_COSTS.railway} + Misc ${FIXED_COSTS.misc}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-1">
              Variable / Client
            </p>
            <p className="text-2xl font-bold text-gray-900">${VARIABLE_PER_CLIENT}</p>
            <p className="text-[11px] text-gray-400 mt-1">
              x {activeCount} clients = ${(VARIABLE_PER_CLIENT * activeCount).toFixed(0)}
            </p>
          </div>
        </div>

        {/* 6-month history table */}
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="text-left px-4 py-3 font-medium text-gray-500">Month</th>
                <th className="text-right px-4 py-3 font-medium text-gray-500">Clients</th>
                <th className="text-right px-4 py-3 font-medium text-gray-500">Revenue</th>
                <th className="text-right px-4 py-3 font-medium text-gray-500">Expenses</th>
                <th className="text-right px-4 py-3 font-medium text-gray-500">Profit</th>
                <th className="text-right px-4 py-3 font-medium text-gray-500 hidden sm:table-cell">
                  Margin
                </th>
              </tr>
            </thead>
            <tbody>
              {MONTHLY_HISTORY.map((m) => {
                const pl = computeMonthlyPL(m.clients, m.newClients);
                return (
                  <tr key={m.month} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-gray-900">{m.month}</td>
                    <td className="px-4 py-3 text-right text-gray-600">{m.clients}</td>
                    <td className="px-4 py-3 text-right text-emerald-600 font-medium">
                      ${pl.revenue.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right text-red-500">
                      ${pl.totalExpenses.toFixed(0)}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-semibold ${
                        pl.profit >= 0 ? "text-emerald-600" : "text-red-600"
                      }`}
                    >
                      ${pl.profit.toFixed(0)}
                    </td>
                    <td
                      className={`px-4 py-3 text-right hidden sm:table-cell ${
                        pl.margin >= 0 ? "text-gray-600" : "text-red-500"
                      }`}
                    >
                      {pl.margin.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SECTION 3: Goals & Targets
         ═══════════════════════════════════════════════════════════ */}
      <section>
        <h3 className="text-[15px] font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Target className="w-4 h-4 text-purple-600" />
          Goals &amp; Targets
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Client target */}
          <GoalCard
            label="Client Target"
            current={activeCount}
            goal={companyGoals.clientTarget}
            unit="clients"
            color="emerald"
          />

          {/* MRR target */}
          <GoalCard
            label="MRR Target"
            current={currentMRR}
            goal={companyGoals.mrrTarget}
            unit="$"
            prefix="$"
            color="blue"
          />

          {/* Monthly new client goal */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-3">
              Monthly New Client Goal
            </p>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-2xl font-bold text-gray-900">
                {MONTHLY_HISTORY[MONTHLY_HISTORY.length - 1].newClients}
              </span>
              <span className="text-[13px] text-gray-400 pb-0.5">
                / {companyGoals.monthlyNewClientGoal} this month
              </span>
            </div>
            <ProgressBar
              current={MONTHLY_HISTORY[MONTHLY_HISTORY.length - 1].newClients}
              goal={companyGoals.monthlyNewClientGoal}
              color="purple"
            />
          </div>

          {/* Break-even + next milestone */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-2">
                Break-Even Status
              </p>
              {currentPL.profit >= 0 ? (
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  </span>
                  <span className="text-[13px] font-medium text-emerald-700">
                    Profitable
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100">
                    <Clock className="w-3.5 h-3.5 text-red-600" />
                  </span>
                  <span className="text-[13px] font-medium text-red-700">
                    Below break-even
                  </span>
                </div>
              )}
            </div>

            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-2">
                Next Milestone
              </p>
              {activeCount < 10 ? (
                <p className="text-[13px] text-gray-700">
                  <span className="font-semibold">10 clients</span>
                  <span className="text-gray-400"> — {10 - activeCount} more to go</span>
                </p>
              ) : activeCount < 20 ? (
                <p className="text-[13px] text-gray-700">
                  <span className="font-semibold">20 clients</span>
                  <span className="text-gray-400"> — {20 - activeCount} more to go</span>
                </p>
              ) : (
                <p className="text-[13px] text-emerald-700 font-semibold">
                  Target reached!
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ── Sub-components ────────────────────────────────────────────────── */

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-1">
        {label}
      </p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}

function FunnelBar({
  stages,
  total,
}: {
  stages: { label: string; count: number; color: string }[];
  total: number;
}) {
  return (
    <div className="space-y-2">
      {stages.map((s) => {
        const pct = total > 0 ? (s.count / total) * 100 : 0;
        return (
          <div key={s.label} className="flex items-center gap-3">
            <span className="text-[12px] text-gray-500 w-20 shrink-0">{s.label}</span>
            <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
              <div
                className={`${s.color} h-5 rounded-full transition-all duration-500`}
                style={{ width: `${Math.max(pct, 2)}%` }}
              />
            </div>
            <span className="text-[12px] font-medium text-gray-700 w-12 text-right">
              {s.count} ({pct.toFixed(0)}%)
            </span>
          </div>
        );
      })}
    </div>
  );
}

function ProspectRow({
  prospect: p,
  cfg,
  isExpanded,
  onToggle,
}: {
  prospect: MetaOutreach;
  cfg: { label: string; color: string; bg: string; icon: React.ReactNode };
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <tr
        className="border-b border-gray-50 hover:bg-gray-50/50 cursor-pointer"
        onClick={onToggle}
      >
        <td className="px-4 py-3 text-gray-400">
          {isExpanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </td>
        <td className="px-4 py-3">
          <p className="font-medium text-gray-900">{p.prospectName}</p>
          <p className="text-[12px] text-gray-400">{p.prospectCompany}</p>
        </td>
        <td className="px-4 py-3 text-gray-600 hidden md:table-cell">
          {p.prospectIndustry}
        </td>
        <td className="px-4 py-3 text-gray-600 hidden lg:table-cell">
          {p.prospectJobTitle}
        </td>
        <td className="px-4 py-3">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium rounded-full border ${cfg.bg} ${cfg.color}`}
          >
            {cfg.icon}
            {cfg.label}
          </span>
        </td>
        <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">{p.sequenceStep}</td>
        <td className="px-4 py-3 text-gray-500 text-[12px] hidden lg:table-cell">
          {p.lastContactAt
            ? new Date(p.lastContactAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })
            : "—"}
        </td>
      </tr>
      {isExpanded && (
        <tr>
          <td colSpan={7} className="bg-gray-50/80 px-4 py-4">
            <div className="space-y-3 max-w-3xl">
              {p.notes && (
                <p className="text-[12px] text-gray-500 italic mb-2">{p.notes}</p>
              )}
              {p.emails.map((email, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-gray-200 bg-white p-3"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-[12px] font-semibold text-gray-900">
                      Step {email.step}: {email.subject}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      {new Date(email.sentAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <p className="text-[12px] text-gray-600 whitespace-pre-line leading-relaxed">
                    {email.body}
                  </p>
                </div>
              ))}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

function GoalCard({
  label,
  current,
  goal,
  unit,
  prefix,
  color,
}: {
  label: string;
  current: number;
  goal: number;
  unit: string;
  prefix?: string;
  color: "emerald" | "blue" | "purple";
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 mb-3">
        {label}
      </p>
      <div className="flex items-end gap-2 mb-2">
        <span className="text-2xl font-bold text-gray-900">
          {prefix}
          {current.toLocaleString()}
        </span>
        <span className="text-[13px] text-gray-400 pb-0.5">
          / {prefix}
          {goal.toLocaleString()} {unit === "$" ? "" : unit}
        </span>
      </div>
      <ProgressBar current={current} goal={goal} color={color} />
    </div>
  );
}

function ProgressBar({
  current,
  goal,
  color,
}: {
  current: number;
  goal: number;
  color: "emerald" | "blue" | "purple";
}) {
  const pct = Math.min((current / goal) * 100, 100);
  const colorMap = {
    emerald: "bg-emerald-500",
    blue: "bg-blue-500",
    purple: "bg-purple-500",
  };
  const trackMap = {
    emerald: "bg-emerald-100",
    blue: "bg-blue-100",
    purple: "bg-purple-100",
  };

  return (
    <div className="relative">
      <div className={`w-full ${trackMap[color]} rounded-full h-2.5`}>
        <div
          className={`${colorMap[color]} h-2.5 rounded-full transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-[11px] text-gray-400 mt-1.5 text-right">{pct.toFixed(0)}%</p>
    </div>
  );
}
