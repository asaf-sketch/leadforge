"use client";

import { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Target,
  Calendar,
  BarChart3,
  PieChart,
  Zap,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// ─── Financial Model Constants ───────────────────────────────────────────────

const PRICE_MONTH1 = 99;
const PRICE_MONTH2_PLUS = 499;
const STRIPE_PERCENT = 0.029;
const STRIPE_FIXED = 0.30;

function netAfterStripe(price: number) {
  return price - (price * STRIPE_PERCENT + STRIPE_FIXED);
}

const NET_M1 = netAfterStripe(PRICE_MONTH1);       // ~$95.83
const NET_M2 = netAfterStripe(PRICE_MONTH2_PLUS);   // ~$484.23

// Per-client variable costs
const COST_PROSPECT_PROVIDER = 5;
const COST_CLAUDE_API = 8;      // with follow-ups (4 emails × 900 prospects)
const COST_INSTANTLY_SHARE = 4;
const COST_MAILBOX = 6;         // Google Workspace
const COST_DOMAIN_SHARE = 0.50; // $10/year ÷ 12 ÷ 2 clients
const VARIABLE_PER_CLIENT = COST_PROSPECT_PROVIDER + COST_CLAUDE_API + COST_INSTANTLY_SHARE + COST_MAILBOX + COST_DOMAIN_SHARE; // $23.50

// Fixed monthly costs
const FIXED_HOSTING = 20;
const FIXED_INSTANTLY_BASE = 78;
const FIXED_MISC = 22; // DNS tools, monitoring, etc.
const FIXED_BASE = FIXED_HOSTING + FIXED_INSTANTLY_BASE + FIXED_MISC; // $120

// Initial one-time setup costs
const SETUP_DOMAINS_3 = 30;     // 3 domains × $10
const SETUP_INSTANTLY = 78;     // first month
const SETUP_MISC = 20;          // misc setup
const TOTAL_INITIAL_INVESTMENT = SETUP_DOMAINS_3 + SETUP_INSTANTLY + SETUP_MISC; // ~$128

// ─── Growth scenarios ────────────────────────────────────────────────────────

interface MonthData {
  month: number;
  newClients: number;
  totalClients: number;
  churnedClients: number;
  revenue: number;
  variableCosts: number;
  fixedCosts: number;
  supportCost: number;
  totalCosts: number;
  profit: number;
  cumulativeProfit: number;
  margin: number;
}

type Scenario = "conservative" | "moderate" | "optimistic";

const GROWTH_RATES: Record<Scenario, number[]> = {
  // New clients per month for months 1-12
  conservative: [1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5],
  moderate:     [2, 3, 4, 5, 5, 6, 7, 8, 8, 10, 10, 12],
  optimistic:   [3, 5, 7, 8, 10, 12, 14, 16, 18, 20, 22, 25],
};

const CHURN_RATE = 0.05; // 5% monthly churn

function buildProjection(scenario: Scenario): MonthData[] {
  const months: MonthData[] = [];
  let totalClients = 0;
  let cumulativeProfit = -TOTAL_INITIAL_INVESTMENT;
  const growth = GROWTH_RATES[scenario];

  for (let m = 1; m <= 12; m++) {
    const newClients = growth[m - 1];
    const churnedClients = Math.floor(totalClients * CHURN_RATE);
    totalClients = totalClients + newClients - churnedClients;

    // Revenue: new clients pay $99 first month, rest pay $499
    const firstMonthClients = newClients;
    const recurringClients = totalClients - newClients;
    const revenue = (firstMonthClients * NET_M1) + (recurringClients * NET_M2);

    // Costs
    const variableCosts = totalClients * VARIABLE_PER_CLIENT;
    const extraMailboxes = Math.max(0, totalClients - 6) * 2; // extra domain/mailbox cost above base 6
    const fixedCosts = FIXED_BASE + extraMailboxes;
    const supportCost = totalClients > 30 ? 500 : totalClients > 50 ? 800 : 0;
    const totalCosts = variableCosts + fixedCosts + supportCost;

    const profit = revenue - totalCosts;
    cumulativeProfit += profit;

    months.push({
      month: m,
      newClients,
      totalClients,
      churnedClients,
      revenue: Math.round(revenue),
      variableCosts: Math.round(variableCosts),
      fixedCosts: Math.round(fixedCosts),
      supportCost,
      totalCosts: Math.round(totalCosts),
      profit: Math.round(profit),
      cumulativeProfit: Math.round(cumulativeProfit),
      margin: revenue > 0 ? Math.round((profit / revenue) * 100) : 0,
    });
  }
  return months;
}

// ─── Risk items ──────────────────────────────────────────────────────────────

const RISKS = [
  {
    name: "מיילים נכנסים לספאם",
    severity: "high" as const,
    probability: "בינוני",
    financialImpact: "אובדן לקוחות → הכנסה 0",
    mitigation: "Warm-up 14-21 יום, 30 מיילים ליום מקס, 4-email sequence עם AI content ייחודי, multiple domains, SPF/DKIM/DMARC",
    status: "מנוהל",
  },
  {
    name: "Apollo חוסם את ה-API",
    severity: "medium" as const,
    probability: "נמוך",
    financialImpact: "עצירת prospecting → 0 leads חדשים",
    mitigation: "שכבת הפשטה בנויה — החלפה ל-Prospeo/Hunter בשורת קוד אחת. אפס downtime.",
    status: "מנוהל",
  },
  {
    name: "Churn גבוה (לקוחות עוזבים)",
    severity: "high" as const,
    probability: "בינוני",
    financialImpact: "5% churn = עוזב 1 מכל 20 כל חודש",
    mitigation: "Follow-up sequence מגדיל reply rates פי 2-3. Case studies + ROI reports ללקוחות. Money-back guarantee חודש ראשון.",
    status: "מנוהל",
  },
  {
    name: "אין לקוחות (marketing לא עובד)",
    severity: "high" as const,
    probability: "בינוני",
    financialImpact: "הוצאה קבועה ~$120 ללא הכנסה",
    mitigation: "Dogfooding — שולחים cold emails לעצמנו להשגת לקוחות. $0 עלות שיווק. LinkedIn + Reddit חינם.",
    status: "מנוהל",
  },
  {
    name: "תחרות (שירותים דומים)",
    severity: "medium" as const,
    probability: "גבוה",
    financialImpact: "לחץ על מחירים, קושי בהבדלה",
    mitigation: "מחיר תחרותי ($499 vs $2K-5K של agencies). AI personalization = יתרון טכנולוגי. Full automation = margin גבוה.",
    status: "יתרון",
  },
  {
    name: "דומיינים נחסמים",
    severity: "medium" as const,
    probability: "נמוך",
    financialImpact: "עצירת שליחה מדומיין ספציפי",
    mitigation: "מערך domains — אם אחד נחסם, האחרים ממשיכים. הוספת domain חדש: 20 דקות.",
    status: "מנוהל",
  },
  {
    name: "בעיות משפטיות (CAN-SPAM / GDPR)",
    severity: "low" as const,
    probability: "נמוך",
    financialImpact: "קנס פוטנציאלי",
    mitigation: "CAN-SPAM compliance מובנה (physical address + unsubscribe). B2B cold email מותר בחוק. Terms of Service ברורים.",
    status: "מנוהל",
  },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function FinancialsPage() {
  const [scenario, setScenario] = useState<Scenario>("moderate");
  const [expandedRisk, setExpandedRisk] = useState<number | null>(null);
  const projection = buildProjection(scenario);

  const month12 = projection[11];
  const breakEvenMonth = projection.findIndex((m) => m.cumulativeProfit > 0) + 1;
  const totalRevenue12 = projection.reduce((s, m) => s + m.revenue, 0);
  const totalCosts12 = projection.reduce((s, m) => s + m.totalCosts, 0);
  const totalProfit12 = projection.reduce((s, m) => s + m.profit, 0);
  const peakLoss = Math.min(...projection.map((m) => m.cumulativeProfit));

  const severityColor = {
    high: "text-red-600 bg-red-50 border-red-200",
    medium: "text-amber-600 bg-amber-50 border-amber-200",
    low: "text-emerald-600 bg-emerald-50 border-emerald-200",
  };

  const severityLabel = {
    high: "גבוה",
    medium: "בינוני",
    low: "נמוך",
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
            <Zap className="h-4 w-4 text-emerald-600" />
          </div>
          <span className="text-[15px] font-semibold text-gray-900">LeadForge — ניתוח פיננסי</span>
          <span className="mr-auto text-[12px] text-gray-400">מעודכן: מרץ 2026</span>
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-6 py-10 space-y-10">

        {/* ── Section 1: Executive Summary ──────────────────────────── */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">תקציב ותזרים מזומנים</h1>
          <p className="text-gray-500 text-[15px]">כל המספרים. כל הסיכונים. כל מה שצריך לקבל החלטה.</p>
        </div>

        {/* ── Key Numbers ──────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "השקעה ראשונית", value: `$${TOTAL_INITIAL_INVESTMENT}`, sub: "חד-פעמי", icon: <DollarSign className="w-5 h-5" />, color: "text-red-600 bg-red-50" },
            { label: "הוצאה קבועה חודשית", value: `$${FIXED_BASE}`, sub: "/חודש (ללא לקוחות)", icon: <TrendingDown className="w-5 h-5" />, color: "text-amber-600 bg-amber-50" },
            { label: "Break-Even", value: breakEvenMonth > 0 ? `חודש ${breakEvenMonth}` : "12+", sub: `בתרחיש ${scenario === "conservative" ? "שמרני" : scenario === "moderate" ? "מתון" : "אופטימי"}`, icon: <Target className="w-5 h-5" />, color: "text-blue-600 bg-blue-50" },
            { label: "רווח שנה 1", value: `$${totalProfit12.toLocaleString()}`, sub: `${month12.totalClients} לקוחות`, icon: <TrendingUp className="w-5 h-5" />, color: "text-emerald-600 bg-emerald-50" },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color} mb-3`}>
                {item.icon}
              </div>
              <div className="text-[12px] text-gray-400 font-medium">{item.label}</div>
              <div className="text-2xl font-bold text-gray-900 mt-1">{item.value}</div>
              <div className="text-[12px] text-gray-400 mt-0.5">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* ── Section 2: What I'm risking ──────────────────────────── */}
        <div className="rounded-2xl border border-red-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            כמה כסף אני מסכן?
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-[14px] font-semibold text-gray-900 mb-3">הוצאות הפעלה — לפני הלקוח הראשון</h3>
              <div className="space-y-2">
                {[
                  { item: "3 דומיינים (שנתי)", cost: "$30" },
                  { item: "Instantly — חודש ראשון", cost: "$78" },
                  { item: "Railway hosting — חודש ראשון", cost: "$20" },
                  { item: "כלים נוספים", cost: "$22" },
                ].map((row) => (
                  <div key={row.item} className="flex justify-between text-[14px] py-1.5 border-b border-gray-50">
                    <span className="text-gray-600">{row.item}</span>
                    <span className="font-medium text-gray-900">{row.cost}</span>
                  </div>
                ))}
                <div className="flex justify-between text-[14px] py-2 border-t-2 border-gray-200">
                  <span className="font-bold text-gray-900">סה&quot;כ השקעה ראשונית</span>
                  <span className="font-bold text-red-600">${TOTAL_INITIAL_INVESTMENT}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-gray-900 mb-3">תרחיש Worst Case — 3 חודשים ללא לקוחות</h3>
              <div className="space-y-2">
                {[
                  { item: "השקעה ראשונית", cost: `$${TOTAL_INITIAL_INVESTMENT}` },
                  { item: "3 חודשי הוצאה קבועה", cost: `$${FIXED_BASE * 3}` },
                ].map((row) => (
                  <div key={row.item} className="flex justify-between text-[14px] py-1.5 border-b border-gray-50">
                    <span className="text-gray-600">{row.item}</span>
                    <span className="font-medium text-gray-900">{row.cost}</span>
                  </div>
                ))}
                <div className="flex justify-between text-[14px] py-2 border-t-2 border-gray-200">
                  <span className="font-bold text-gray-900">מקסימום הפסד</span>
                  <span className="font-bold text-red-600">${TOTAL_INITIAL_INVESTMENT + FIXED_BASE * 3}</span>
                </div>
              </div>
              <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 p-3">
                <p className="text-[13px] text-amber-800">
                  💡 אם אחרי 3 חודשים אין אף לקוח — סוגרים. הפסד מקסימלי: <strong>${TOTAL_INITIAL_INVESTMENT + FIXED_BASE * 3}</strong>.
                  זה הסיכון המקסימלי שלך.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Section 3: Cost Breakdown ──────────────────────────────── */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-violet-500" />
            פירוט עלויות לכל לקוח
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {/* Variable costs */}
            <div>
              <h3 className="text-[13px] font-semibold text-gray-500 uppercase tracking-wider mb-3">עלות משתנה (לכל לקוח / חודש)</h3>
              <div className="space-y-2">
                {[
                  { item: "Prospect Provider (Apollo/Prospeo)", cost: COST_PROSPECT_PROVIDER, detail: "~900 lookups × $0.005" },
                  { item: "Claude API (מיילים + follow-ups)", cost: COST_CLAUDE_API, detail: "~2,700 emails × $0.003" },
                  { item: "Instantly (חלק יחסי)", cost: COST_INSTANTLY_SHARE, detail: "Hypergrowth ÷ clients" },
                  { item: "Mailbox (Google Workspace)", cost: COST_MAILBOX, detail: "1 mailbox per client" },
                  { item: "Domain (חלק יחסי)", cost: COST_DOMAIN_SHARE, detail: "$10/yr ÷ 12 ÷ 2" },
                ].map((row) => (
                  <div key={row.item} className="flex items-center justify-between text-[14px] py-2 border-b border-gray-50">
                    <div>
                      <div className="text-gray-700">{row.item}</div>
                      <div className="text-[11px] text-gray-400">{row.detail}</div>
                    </div>
                    <span className="font-medium text-gray-900 font-mono">${row.cost.toFixed(2)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-[14px] py-2 border-t-2 border-gray-200">
                  <span className="font-bold text-gray-900">סה&quot;כ לכל לקוח</span>
                  <span className="font-bold text-gray-900 font-mono">${VARIABLE_PER_CLIENT.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Revenue vs Cost */}
            <div>
              <h3 className="text-[13px] font-semibold text-gray-500 uppercase tracking-wider mb-3">רווחיות לכל לקוח</h3>
              <div className="space-y-4">
                {/* Month 1 */}
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="text-[13px] font-semibold text-gray-700 mb-2">חודש ראשון ($99)</div>
                  <div className="space-y-1 text-[13px]">
                    <div className="flex justify-between"><span className="text-gray-500">הכנסה נטו (אחרי Stripe)</span> <span className="text-gray-900 font-mono">${NET_M1.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">עלות משתנה</span> <span className="text-red-600 font-mono">-${VARIABLE_PER_CLIENT.toFixed(2)}</span></div>
                    <div className="flex justify-between border-t border-gray-200 pt-1 mt-1">
                      <span className="font-bold text-gray-900">רווח גולמי</span>
                      <span className={`font-bold font-mono ${NET_M1 - VARIABLE_PER_CLIENT > 0 ? "text-emerald-600" : "text-red-600"}`}>
                        ${(NET_M1 - VARIABLE_PER_CLIENT).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${((NET_M1 - VARIABLE_PER_CLIENT) / NET_M1) * 100}%` }} />
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1 text-left" dir="ltr">Margin: {Math.round(((NET_M1 - VARIABLE_PER_CLIENT) / NET_M1) * 100)}%</div>
                </div>

                {/* Month 2+ */}
                <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-4">
                  <div className="text-[13px] font-semibold text-gray-700 mb-2">חודש 2+ ($499)</div>
                  <div className="space-y-1 text-[13px]">
                    <div className="flex justify-between"><span className="text-gray-500">הכנסה נטו (אחרי Stripe)</span> <span className="text-gray-900 font-mono">${NET_M2.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span className="text-gray-500">עלות משתנה</span> <span className="text-red-600 font-mono">-${VARIABLE_PER_CLIENT.toFixed(2)}</span></div>
                    <div className="flex justify-between border-t border-emerald-200 pt-1 mt-1">
                      <span className="font-bold text-gray-900">רווח גולמי</span>
                      <span className="font-bold text-emerald-600 font-mono">${(NET_M2 - VARIABLE_PER_CLIENT).toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="mt-2 h-2 bg-emerald-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${((NET_M2 - VARIABLE_PER_CLIENT) / NET_M2) * 100}%` }} />
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1 text-left" dir="ltr">Margin: {Math.round(((NET_M2 - VARIABLE_PER_CLIENT) / NET_M2) * 100)}%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Section 4: Scenario Selector + Projections ─────────────── */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-500" />
            תזרים מזומנים — 12 חודשים
          </h2>
          <p className="text-[13px] text-gray-400 mb-5">בחר תרחיש צמיחה לראות את הפרויקציה</p>

          {/* Scenario tabs */}
          <div className="flex gap-2 mb-6">
            {([
              { key: "conservative" as Scenario, label: "שמרני", desc: "1-5 לקוחות חדשים/חודש" },
              { key: "moderate" as Scenario, label: "מתון", desc: "2-12 לקוחות חדשים/חודש" },
              { key: "optimistic" as Scenario, label: "אופטימי", desc: "3-25 לקוחות חדשים/חודש" },
            ]).map((s) => (
              <button
                key={s.key}
                onClick={() => setScenario(s.key)}
                className={`flex-1 px-4 py-3 rounded-xl border text-right transition-all duration-200 ${
                  scenario === s.key
                    ? "bg-emerald-50 border-emerald-200 shadow-sm"
                    : "bg-white border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className={`text-[14px] font-semibold ${scenario === s.key ? "text-emerald-700" : "text-gray-700"}`}>{s.label}</div>
                <div className="text-[11px] text-gray-400">{s.desc}</div>
              </button>
            ))}
          </div>

          {/* Summary for selected scenario */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
            {[
              { label: "לקוחות סוף שנה", value: month12.totalClients },
              { label: "הכנסות שנה 1", value: `$${totalRevenue12.toLocaleString()}` },
              { label: "הוצאות שנה 1", value: `$${totalCosts12.toLocaleString()}` },
              { label: "רווח נקי שנה 1", value: `$${totalProfit12.toLocaleString()}`, highlight: true },
              { label: "Break-Even", value: breakEvenMonth > 0 ? `חודש ${breakEvenMonth}` : "12+" },
            ].map((item) => (
              <div key={item.label} className={`rounded-xl p-3 text-center ${
                "highlight" in item && item.highlight ? "bg-emerald-50 border border-emerald-200" : "bg-gray-50"
              }`}>
                <div className="text-[11px] text-gray-400 font-medium">{item.label}</div>
                <div className={`text-[18px] font-bold mt-1 ${
                  "highlight" in item && item.highlight ? "text-emerald-700" : "text-gray-900"
                }`}>{item.value}</div>
              </div>
            ))}
          </div>

          {/* Month-by-month table */}
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-[13px]" dir="ltr">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 px-2 text-right text-gray-400 font-medium">Month</th>
                  <th className="py-3 px-2 text-right text-gray-400 font-medium">New</th>
                  <th className="py-3 px-2 text-right text-gray-400 font-medium">Total</th>
                  <th className="py-3 px-2 text-right text-gray-400 font-medium">Revenue</th>
                  <th className="py-3 px-2 text-right text-gray-400 font-medium">Costs</th>
                  <th className="py-3 px-2 text-right text-gray-400 font-medium">Profit</th>
                  <th className="py-3 px-2 text-right text-gray-400 font-medium">Margin</th>
                  <th className="py-3 px-2 text-right text-gray-400 font-medium">Cumulative</th>
                </tr>
              </thead>
              <tbody>
                {projection.map((m) => (
                  <tr key={m.month} className={`border-b border-gray-50 ${m.cumulativeProfit > 0 && projection[m.month - 2]?.cumulativeProfit <= 0 ? "bg-emerald-50/50" : ""}`}>
                    <td className="py-2.5 px-2 font-medium text-gray-700">{m.month}</td>
                    <td className="py-2.5 px-2 text-gray-600">+{m.newClients}</td>
                    <td className="py-2.5 px-2 font-medium text-gray-900">{m.totalClients}</td>
                    <td className="py-2.5 px-2 text-emerald-600 font-mono">${m.revenue.toLocaleString()}</td>
                    <td className="py-2.5 px-2 text-red-500 font-mono">${m.totalCosts.toLocaleString()}</td>
                    <td className={`py-2.5 px-2 font-medium font-mono ${m.profit >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                      {m.profit >= 0 ? "+" : ""}${m.profit.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-2 text-gray-500">{m.margin}%</td>
                    <td className={`py-2.5 px-2 font-bold font-mono ${m.cumulativeProfit >= 0 ? "text-emerald-700" : "text-red-600"}`}>
                      {m.cumulativeProfit >= 0 ? "+" : ""}${m.cumulativeProfit.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Visual bar chart */}
          <div className="mt-6">
            <h3 className="text-[13px] font-semibold text-gray-500 mb-3">רווח חודשי — ויזואלי</h3>
            <div className="flex items-end gap-1.5 h-40">
              {projection.map((m) => {
                const maxProfit = Math.max(...projection.map((p) => Math.abs(p.profit)));
                const height = maxProfit > 0 ? (Math.abs(m.profit) / maxProfit) * 100 : 0;
                return (
                  <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                    <div className="text-[10px] text-gray-400 font-mono">
                      ${m.profit >= 1000 ? `${(m.profit / 1000).toFixed(1)}K` : m.profit}
                    </div>
                    <div
                      className={`w-full rounded-t-md transition-all duration-500 ${
                        m.profit >= 0 ? "bg-emerald-400" : "bg-red-400"
                      }`}
                      style={{ height: `${height}%`, minHeight: "4px" }}
                    />
                    <div className="text-[10px] text-gray-400">{m.month}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Section 5: When am I balanced? ─────────────────────────── */}
        <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            מתי אני מאוזן?
          </h2>

          <div className="grid sm:grid-cols-3 gap-4">
            {(["conservative", "moderate", "optimistic"] as Scenario[]).map((s) => {
              const proj = buildProjection(s);
              const beMonth = proj.findIndex((m) => m.cumulativeProfit > 0) + 1;
              const labels = { conservative: "שמרני", moderate: "מתון", optimistic: "אופטימי" };
              const peakLossScenario = Math.min(...proj.map((m) => m.cumulativeProfit));

              return (
                <div key={s} className={`rounded-xl p-4 ${s === scenario ? "bg-blue-50 border border-blue-200" : "bg-gray-50"}`}>
                  <div className="text-[14px] font-semibold text-gray-900 mb-2">{labels[s]}</div>
                  <div className="space-y-1.5 text-[13px]">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Break-Even</span>
                      <span className="font-bold text-gray-900">{beMonth > 0 ? `חודש ${beMonth}` : "12+"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Peak Loss</span>
                      <span className="font-medium text-red-600 font-mono">${Math.abs(peakLossScenario)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">לקוחות סוף שנה</span>
                      <span className="font-medium text-gray-900">{proj[11].totalClients}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">רווח שנתי</span>
                      <span className="font-bold text-emerald-600 font-mono">
                        ${proj.reduce((s, m) => s + m.profit, 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-lg bg-blue-50 border border-blue-200 p-4">
            <p className="text-[14px] text-blue-800">
              <strong>שורה תחתונה:</strong> גם בתרחיש השמרני ביותר (1-5 לקוחות חדשים לחודש),
              העסק מגיע לאיזון תוך {buildProjection("conservative").findIndex((m) => m.cumulativeProfit > 0) + 1 || "מספר"} חודשים
              עם הפסד מקסימלי של ${Math.abs(Math.min(...buildProjection("conservative").map((m) => m.cumulativeProfit)))} בלבד.
            </p>
          </div>
        </div>

        {/* ── Section 6: Risks ───────────────────────────────────────── */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-gray-500" />
            סיכונים ואיך אנחנו מתמודדים
          </h2>

          <div className="space-y-3">
            {RISKS.map((risk, i) => (
              <div key={i} className="rounded-xl border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setExpandedRisk(expandedRisk === i ? null : i)}
                  className="w-full px-4 py-3.5 flex items-center gap-3 hover:bg-gray-50/50 transition-colors text-right"
                >
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${severityColor[risk.severity]}`}>
                    {severityLabel[risk.severity]}
                  </span>
                  <span className="text-[14px] font-medium text-gray-900 flex-1">{risk.name}</span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${
                    risk.status === "מנוהל" ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
                  }`}>
                    {risk.status}
                  </span>
                  {expandedRisk === i ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                </button>

                {expandedRisk === i && (
                  <div className="px-4 pb-4 border-t border-gray-100 pt-3 space-y-2">
                    <div className="grid sm:grid-cols-2 gap-4 text-[13px]">
                      <div>
                        <div className="text-gray-400 text-[11px] font-medium uppercase tracking-wider mb-1">סבירות</div>
                        <div className="text-gray-700">{risk.probability}</div>
                      </div>
                      <div>
                        <div className="text-gray-400 text-[11px] font-medium uppercase tracking-wider mb-1">השפעה כלכלית</div>
                        <div className="text-gray-700">{risk.financialImpact}</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-400 text-[11px] font-medium uppercase tracking-wider mb-1">איך מתמודדים</div>
                      <div className="text-[13px] text-gray-700 bg-gray-50 rounded-lg p-3">{risk.mitigation}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Section 7: Go / No-Go Decision ─────────────────────────── */}
        <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/30 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            סיכום — Go / No-Go
          </h2>

          <div className="space-y-3 mb-6">
            {[
              { q: "כמה כסף אני מסכן?", a: `$${TOTAL_INITIAL_INVESTMENT} חד-פעמי + $${FIXED_BASE}/חודש. Worst case (3 חודשים בלי לקוחות): $${TOTAL_INITIAL_INVESTMENT + FIXED_BASE * 3}.` },
              { q: "מתי אני מאוזן?", a: `בתרחיש מתון: חודש ${buildProjection("moderate").findIndex((m) => m.cumulativeProfit > 0) + 1 || "?"}. גם בתרחיש שמרני: תוך חודשים ספורים.` },
              { q: "מה הרווח הצפוי?", a: `בתרחיש מתון: $${buildProjection("moderate").reduce((s, m) => s + m.profit, 0).toLocaleString()} בשנה הראשונה עם ${buildProjection("moderate")[11].totalClients} לקוחות.` },
              { q: "כמה זמן ביום?", a: "10-15 דקות עד 20 לקוחות. 30-45 דקות עד 100. שעה מקסימום ב-100+." },
              { q: "מה הסיכונים?", a: "7 סיכונים מזוהים — כולם מנוהלים עם פתרונות מוכנים. הגדול ביותר: אין לקוחות (פתרון: dogfooding + organic marketing)." },
              { q: "מה ייחודי?", a: "AI personalization + 4-email sequence + full automation. מרווח 91-95% שלא תמצא ב-agency רגילה." },
            ].map((item) => (
              <div key={item.q} className="flex gap-3 text-[14px]">
                <ArrowRight className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-bold text-gray-900">{item.q} </span>
                  <span className="text-gray-600">{item.a}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-emerald-100 border border-emerald-200 p-4">
            <p className="text-[14px] text-emerald-900 font-medium">
              המסקנה: זה עסק עם סיכון נמוך מאוד (${TOTAL_INITIAL_INVESTMENT + FIXED_BASE * 3} worst case),
              break-even מהיר, ומרווחים מצוינים (91%+).
              בעסק שעובד על autopilot ולוקח פחות משעה ביום — זה deal טוב.
            </p>
          </div>
        </div>

        <div className="text-center text-[12px] text-gray-400 pb-10">
          דף זה גלוי רק לך. הוא לא יפורסם באתר.
        </div>
      </div>
    </div>
  );
}
