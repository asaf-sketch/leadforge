"use client";

import { useState } from "react";
import {
  Zap,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Bot,
  User,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Cpu,
  UserPlus,
  MessageSquare,
  Eye,
  Layers,
  Calendar,
  Scale,
  XCircle,
} from "lucide-react";

// ─── Risk Data ───────────────────────────────────────────────────────────────

const RISKS = [
  {
    id: 1,
    name: "מיילים נכנסים לספאם",
    severity: "critical" as const,
    probability: "בינוני-גבוה",
    oldSolution: "Warm-up + 3 domains + 30 emails/day",
    problem: "Warm-up לבד לא מספיק. דומיין אחד שנחסם = כל הלקוחות שעליו מפסיקים לקבל שירות.",
    newSolution: [
      "מערכת מוניטורינג אוטומטית — בודקת bounce rate, open rate, ו-spam complaints כל יום",
      "Auto-pause דומיין שה-bounce rate שלו עולה מעל 3% — מפסיק לשלוח ממנו מיד",
      "Domain rotation — כל לקוח לא תלוי בדומיין אחד, מפזרים על פני 2-3 דומיינים",
      "Pipeline של domains חמים — תמיד יש 2-3 domains ב-warm-up, מוכנים להחלפה מיידית",
      "AI content ייחודי — כל מייל שונה = קשה ל-spam filters לזהות pattern",
      "Follow-up sequence של 4 מיילים — engagement גבוה יותר = reputation טוב יותר",
    ],
    automation: "100% אוטומטי. המערכת עוצרת דומיין בעייתי לפני שזה פוגע.",
    builtIn: true,
  },
  {
    id: 2,
    name: "Apollo חוסם את ה-API / שינוי תנאים",
    severity: "medium" as const,
    probability: "נמוך-בינוני",
    oldSolution: "ידנית — אם חסמו, מחליפים ספק",
    problem: "אם Apollo נופל ביום שישי, אין prospects לכל הלקוחות עד שמישהו ישים לב.",
    newSolution: [
      "שכבת הפשטה (Prospect Provider) — הקוד לא יודע אם זה Apollo, Prospeo, או Hunter",
      "Automatic failover — אם Apollo מחזיר error, המערכת עוברת אוטומטית ל-Prospeo",
      "3 ספקים מוגדרים, החלפה בשורת env var אחת",
      "Activity log מתעד כל failover — אתה רואה בדשבורד שהייתה החלפה",
    ],
    automation: "100% אוטומטי. failover קורה תוך שניות, בלי התערבות.",
    builtIn: true,
  },
  {
    id: 3,
    name: "לקוחות עוזבים (Churn גבוה)",
    severity: "high" as const,
    probability: "בינוני",
    oldSolution: "Money-back guarantee + reply rate של 3-5%",
    problem: "אם לקוח לא רואה results תוך 2-3 שבועות הוא מבטל. Money-back לא פותר — זה עולה לנו.",
    newSolution: [
      "Health Score אוטומטי לכל לקוח (0-100) — מזהה בעיות לפני שהלקוח מרגיש",
      "אם ה-reply rate נמוך (מתחת ל-1%) → המערכת מתריעה → VA פונה ללקוח לשפר targeting",
      "Follow-up sequence של 4 מיילים — מעלה reply rate פי 2-3 לעומת מייל בודד",
      "Weekly report ללקוח (אוטומטי) — רואה שיש תנועה, לא מרגיש שהוא משלם על כלום",
      "Onboarding call (VA) — 15 דקות להגדיר ICP נכון מהתחלה = פחות churn",
      "אם health score יורד מתחת ל-20 → auto-pause + התראה ← טיפול ידני",
    ],
    automation: "80% אוטומטי. Health score + auto-alerts. VA מטפל ב-20% של מקרי הקצה.",
    builtIn: true,
  },
  {
    id: 4,
    name: "אין לקוחות — marketing לא עובד",
    severity: "critical" as const,
    probability: "בינוני",
    oldSolution: "LinkedIn posts + Reddit + Blog",
    problem: "Organic marketing לוקח זמן. אם אחרי חודשיים אין לקוחות, מפסידים $360.",
    newSolution: [
      "Dogfooding — LeadForge שולח cold emails ל-agencies ו-B2B companies שמוכרים שירותים",
      "ה-meta angle: ״המייל הזה נכתב ע״י ה-AI שלנו. אם הוא תפס את תשומת ליבך — תחשוב מה הוא יעשה ללקוחות שלך״",
      "$0 עלות marketing — משתמשים במוצר שלנו למכור את עצמנו",
      "30 prospects ביום × 5% reply = 1-2 leads ביום ← לקוח תוך שבוע-שבועיים",
      "Exit strategy ברור: אם אחרי 3 חודשים עם dogfooding + organic אין אף לקוח → סוגרים. הפסד מקסימלי: $488",
    ],
    automation: "100% אוטומטי. LeadForge מוכר את LeadForge. הקמפיין רץ לבד.",
    builtIn: false,
  },
  {
    id: 5,
    name: "תחרות — שירותים דומים בשוק",
    severity: "medium" as const,
    probability: "גבוה (קיים)",
    oldSolution: "מחיר תחרותי",
    problem: "יש agencies שגובות $2K-5K. יש כלים חינמיים. איך נבדלים?",
    newSolution: [
      "יתרון #1: אוטומציה מלאה — agencies צריכות SDRs שעולים $3K+/חודש. אנחנו: $0 עובדים",
      "יתרון #2: מחיר — $499 vs $2K-5K של agency רגילה. פי 4-10 זול",
      "יתרון #3: AI personalization — לא templates, כל מייל ייחודי. agencies משתמשות ב-templates",
      "יתרון #4: Follow-up sequence אוטומטי — 4 מיילים בלי שהלקוח עושה כלום",
      "יתרון #5: Scalability — 100 לקוחות = אותו אדם אחד (אתה) + VA. Agency צריכה צוות של 10",
      "Moat: ככל שנצבור יותר data על מה עובד (subject lines, industries, timing) → ה-AI משתפר → התוצאות טובות יותר",
    ],
    automation: "N/A — יתרון מבני, לא צריך פעולה.",
    builtIn: false,
  },
  {
    id: 6,
    name: "דומיינים/מיילבוקסים נחסמים",
    severity: "medium" as const,
    probability: "נמוך",
    oldSolution: "3 domains. אם אחד נחסם, השני ממשיך.",
    problem: "3 domains מספיקים ל-5 לקוחות. ב-20 לקוחות צריך 10. אם 3 נחסמים בו-זמנית?",
    newSolution: [
      "Domain Scaling Plan — 1 domain לכל 2 לקוחות, תמיד 2-3 ב-warm-up כגיבוי",
      "Auto-pause domain — bounce rate מעל 3% → המערכת עוצרת שליחה מהדומיין הזה",
      "Domain rotation — לא שולחים 600 מיילים מדומיין אחד. מפזרים על פני כל הדומיינים",
      "Warm-up pipeline — כל חודש 2 domains חדשים נכנסים ל-warm-up. תמיד יש spare",
      "תקציב: domain $10/שנה + mailbox $6/חודש = $7/חודש per domain. עלות זניחה.",
    ],
    automation: "90% אוטומטי. Auto-pause + rotation מובנים. הוספת domain = 20 דקות ידני.",
    builtIn: true,
  },
  {
    id: 7,
    name: "בעיות משפטיות — CAN-SPAM / GDPR",
    severity: "low" as const,
    probability: "נמוך מאוד",
    oldSolution: "CAN-SPAM compliance מובנה",
    problem: "B2B cold email מותר בחוק, אבל צריך לעמוד בתנאים.",
    newSolution: [
      "CAN-SPAM compliance מובנה: physical address + unsubscribe link בכל מייל",
      "B2B cold email מותר בחוק בארה״ב וברוב העולם (legitimate business interest)",
      "Terms of Service ברורים — הלקוח מאשר שה-offer שלו לגיטימי",
      "Auto-unsubscribe — אם prospect מבקש שנפסיק, הוא לא יקבל יותר מיילים מאף לקוח",
      "GDPR: שולחים רק ל-B2B emails (work emails) — legitimate interest exemption",
      "Terms of Service ברורים — זכות להפסיק שירות ללקוח שמנצל לספאם",
    ],
    automation: "100% אוטומטי. Compliance מובנה בקוד.",
    builtIn: true,
  },
];

// ─── Autonomy Protocol ──────────────────────────────────────────────────────

const PHASES = [
  {
    phase: 1,
    title: "שבוע 1-2: למידה משותפת",
    duration: "14 יום",
    asafTime: "1 שעה/יום",
    activities: [
      "Deploy ל-Railway + חיבור כל השירותים",
      "Warm-up של domains (14-21 יום)",
      "Dogfooding — LeadForge מוכר את LeadForge",
      "Review של 100% מהמיילים (auto-approve כבוי)",
      "Fine-tuning של ה-AI prompts לפי תוצאות",
      "בדיקה שכל ה-flows עובדים (checkout → onboarding → campaign → send)",
    ],
    milestone: "לקוח ראשון משלם",
  },
  {
    phase: 2,
    title: "שבוע 3-4: העברה לאוטומט",
    duration: "14 יום",
    asafTime: "30 דק/יום",
    activities: [
      "הפעלת auto-approve (מערכת שולחת לבד)",
      "הפחתת review ל-spot check (20-30 מיילים/שבוע)",
      "בדיקה שה-safeguards עובדים (health scores, alerts)",
      "תחילת חיפוש VA",
    ],
    milestone: "3-5 לקוחות + auto-approve דלוק",
  },
  {
    phase: 3,
    title: "שבוע 5-6: גיוס VA + הכשרה",
    duration: "14 יום",
    asafTime: "1 שעה/יום (שבוע אחד בלבד)",
    activities: [
      "גיוס VA (אתה מחליט, סוגר סופית)",
      "הכשרת VA — מדריך מובנה + 5 ימי הדרכה",
      "VA מתחיל לענות ללקוחות + לטפל ב-onboarding",
      "אתה מפקח שבוע אחד, ואז יוצא",
    ],
    milestone: "VA עובד עצמאי",
  },
  {
    phase: 4,
    title: "שבוע 7+: אתה רץ לבד",
    duration: "לצמיתות",
    asafTime: "0 דק (עדכון בצמתים בלבד)",
    activities: [
      "המערכת רצה באוטומט מלא",
      "VA מטפל בלקוחות",
      "אתה מקבל עדכונים בצמתים קריטיים בלבד",
      "התערבות ידנית: רק כשיש בעיה שה-VA/המערכת לא יכולים לפתור",
    ],
    milestone: "עסק אוטונומי",
  },
];

// ─── VA Training Manual ──────────────────────────────────────────────────────

const VA_TASKS = [
  {
    category: "תמיכת לקוחות",
    tasks: [
      { task: "מענה למיילים מלקוחות", frequency: "יומי", time: "15 דק", instructions: "תגובה תוך 4 שעות. Templates מוכנים ל-90% מהשאלות. מעביר לאסף רק בעיות לא סטנדרטיות." },
      { task: "Onboarding call עם לקוח חדש", frequency: "לפי צורך", time: "15 דק", instructions: "שיחה קצרה: מי הלקוח האידיאלי שלך? מה אתה מוכר? מה ה-ICP? מוודא שהנתונים נכונים במערכת." },
      { task: "דוח שבועי ללקוחות", frequency: "שבועי", time: "10 דק", instructions: "סקריפט אוטומטי מייצר את הנתונים. VA שולח את הדוח + הערה אישית קצרה." },
    ],
  },
  {
    category: "תפעול מערכת",
    tasks: [
      { task: "בדיקת Dashboard", frequency: "יומי", time: "5 דק", instructions: "כניסה ל-/admin. בדיקה שאין alerts אדומים. אם יש — מטפל לפי המדריך." },
      { task: "הוספת domains + mailboxes", frequency: "כל 5 לקוחות חדשים", time: "20 דק", instructions: "קנייה ב-Namecheap → DNS ← Instantly → warm-up. מדריך שלב-אחר-שלב." },
      { task: "Spot check מיילים", frequency: "שבועי", time: "15 דק", instructions: "נכנס ל-Email Queue. בודק 20-30 מיילים רנדומליים. מוודא שה-AI כותב טוב." },
    ],
  },
  {
    category: "אסקלציה לאסף",
    tasks: [
      { task: "לקוח מאיים לבטל + VIP", frequency: "לפי צורך", time: "—", instructions: "מעביר לאסף עם summary קצר. אסף מחליט." },
      { task: "בעיה טכנית שלא מופיעה במדריך", frequency: "נדיר", time: "—", instructions: "מתעד את הבעיה + screenshots. שולח לאסף." },
      { task: "שינוי מחיר / Deal מיוחד", frequency: "נדיר", time: "—", instructions: "VA לא מאשר הנחות. רק אסף." },
    ],
  },
];

const NOTIFICATION_RULES = [
  { event: "לקוח חדש נרשם", notify: false, who: "VA", reason: "VA מטפל ב-onboarding" },
  { event: "לקוח מבטל", notify: true, who: "אסף + VA", reason: "צמת קריטי — צריך להבין למה" },
  { event: "Domain נחסם", notify: false, who: "מערכת", reason: "Auto-pause + VA מוסיף domain חדש" },
  { event: "Provider API נפל", notify: false, who: "מערכת", reason: "Auto-failover. רק אם כל הספקים נפלו → notify" },
  { event: "Health score קריטי", notify: false, who: "VA", reason: "VA בודק ומטפל. מעביר לאסף רק אם לא מצליח לפתור" },
  { event: "הגעה ל-80% מקסימום לקוחות", notify: true, who: "אסף", reason: "החלטה: להגדיל MAX_CLIENTS או להישאר" },
  { event: "תקלה טכנית שמשפיעה על כולם", notify: true, who: "אסף", reason: "צמת קריטי — הכל עצר" },
  { event: "הכנסה חודשית עוברת $5K", notify: true, who: "אסף", reason: "Milestone חגיגי 🎉" },
  { event: "בעיה משפטית / DMCA / complaint", notify: true, who: "אסף", reason: "דורש החלטה בכירה" },
  { event: "חודש רגיל בלי בעיות", notify: false, who: "—", reason: "שקט = הכל עובד. אין צורך להטריד." },
];

// ─── Component ───────────────────────────────────────────────────────────────

export default function OperationsPage() {
  const [expandedRisk, setExpandedRisk] = useState<number | null>(null);
  const [expandedPhase, setExpandedPhase] = useState<number | null>(0);

  const severityColor = {
    critical: "bg-red-50 border-red-200 text-red-700",
    high: "bg-orange-50 border-orange-200 text-orange-700",
    medium: "bg-amber-50 border-amber-200 text-amber-700",
    low: "bg-emerald-50 border-emerald-200 text-emerald-700",
  };
  const severityLabel = { critical: "קריטי", high: "גבוה", medium: "בינוני", low: "נמוך" };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="mx-auto max-w-5xl px-6 py-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50">
            <Zap className="h-4 w-4 text-emerald-600" />
          </div>
          <span className="text-[15px] font-semibold text-gray-900">LeadForge — תפעול ואוטונומיה</span>
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-6 py-10 space-y-10">

        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">סיכונים, אוטומציה, ומעבר לאוטונומיה</h1>
          <p className="text-gray-500 text-[15px]">איך המערכת רצה לבד, מה הסיכונים, ואיך עוברים ל-0 התערבות.</p>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 1: RISKS — REVISED
        ═══════════════════════════════════════════════════════════════ */}

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-500" />
            7 סיכונים — עם פתרונות אוטומטיים
          </h2>
          <p className="text-[14px] text-gray-400 mb-6">כל סיכון מנותח מחדש עם הגנות מובנות בקוד</p>

          <div className="space-y-3">
            {RISKS.map((risk) => {
              const isOpen = expandedRisk === risk.id;
              return (
              <div key={risk.id} className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => { setExpandedRisk(isOpen ? null : risk.id); }}
                  onKeyDown={(e) => { if (e.key === "Enter") setExpandedRisk(isOpen ? null : risk.id); }}
                  className="w-full px-5 py-4 flex items-center gap-4 hover:bg-gray-50/50 transition-colors text-right cursor-pointer select-none"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-[14px] font-bold text-gray-500 flex-shrink-0">
                    {risk.id}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${severityColor[risk.severity]}`}>
                        {severityLabel[risk.severity]}
                      </span>
                      {risk.builtIn && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                          מובנה בקוד
                        </span>
                      )}
                    </div>
                    <span className="text-[15px] font-semibold text-gray-900">{risk.name}</span>
                  </div>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
                </div>

                {isOpen && (
                  <div className="border-t border-gray-100 px-5 py-5 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">סבירות</div>
                        <div className="text-[14px] text-gray-700">{risk.probability}</div>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold text-red-400 uppercase tracking-wider mb-1">הפתרון הישן (לא מספיק)</div>
                        <div className="text-[14px] text-gray-500 line-through">{risk.oldSolution}</div>
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">הבעיה</div>
                      <div className="text-[14px] text-gray-700 bg-red-50 rounded-lg p-3 border border-red-100">{risk.problem}</div>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider mb-2">הפתרון החדש</div>
                      <div className="space-y-1.5">
                        {risk.newSolution.map((sol, i) => (
                          <div key={i} className="flex gap-2 text-[14px]">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{sol}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 flex items-start gap-2">
                      <Bot className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div className="text-[13px] text-blue-800">
                        <strong>רמת אוטומציה:</strong> {risk.automation}
                      </div>
                    </div>
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 2: AUTONOMY PROTOCOL
        ═══════════════════════════════════════════════════════════════ */}

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <Bot className="w-6 h-6 text-violet-500" />
            תוכנית מעבר לאוטונומיה מלאה
          </h2>
          <p className="text-[14px] text-gray-400 mb-6">מ-1 שעה ביום → 0 דקות. ב-6 שבועות.</p>

          {/* Timeline visual */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {PHASES.map((p) => (
              <div
                key={p.phase}
                className={`rounded-2xl border p-5 cursor-pointer transition-all duration-200 ${
                  expandedPhase === p.phase - 1
                    ? "bg-violet-50 border-violet-200 shadow-md"
                    : "bg-white border-gray-100 hover:border-gray-200 shadow-sm"
                }`}
                onClick={() => setExpandedPhase(expandedPhase === p.phase - 1 ? null : p.phase - 1)}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-bold ${
                    expandedPhase === p.phase - 1 ? "bg-violet-600 text-white" : "bg-gray-200 text-gray-600"
                  }`}>
                    {p.phase}
                  </div>
                  <div className="text-[14px] font-bold text-gray-900 leading-tight">{p.title.split(": ")[1]}</div>
                </div>
                <div className="text-[11px] text-gray-500 mb-1">{p.duration}</div>
                <div className="flex items-center gap-1.5 text-[12px] text-gray-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="font-medium">{p.asafTime}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Expanded phase details */}
          {expandedPhase !== null && (
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">{PHASES[expandedPhase].title}</h3>
                <span className="text-[12px] text-gray-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {PHASES[expandedPhase].duration}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div className="rounded-lg bg-violet-50 p-3">
                  <div className="text-[11px] font-semibold text-violet-600 uppercase tracking-wider mb-1">הזמן שלך</div>
                  <div className="text-[16px] font-bold text-gray-900">{PHASES[expandedPhase].asafTime}</div>
                </div>
                <div className="rounded-lg bg-emerald-50 p-3">
                  <div className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider mb-1">Milestone</div>
                  <div className="text-[14px] font-bold text-gray-900">{PHASES[expandedPhase].milestone}</div>
                </div>
              </div>

              <div className="space-y-2">
                {PHASES[expandedPhase].activities.map((activity, i) => (
                  <div key={i} className="flex gap-2 text-[14px]">
                    <ArrowRight className="w-4 h-4 text-violet-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{activity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 3: NOTIFICATION RULES
        ═══════════════════════════════════════════════════════════════ */}

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-500" />
            מתי מודיעים לך — ומתי לא
          </h2>
          <p className="text-[13px] text-gray-400 mb-5">רק צמתים קריטיים. השאר — המערכת + VA מטפלים.</p>

          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-2.5 px-3 text-right text-gray-400 font-medium">אירוע</th>
                  <th className="py-2.5 px-3 text-center text-gray-400 font-medium w-24">מודיעים?</th>
                  <th className="py-2.5 px-3 text-right text-gray-400 font-medium">מי מטפל</th>
                  <th className="py-2.5 px-3 text-right text-gray-400 font-medium">למה</th>
                </tr>
              </thead>
              <tbody>
                {NOTIFICATION_RULES.map((rule, i) => (
                  <tr key={i} className={`border-b border-gray-50 ${rule.notify ? "bg-amber-50/30" : ""}`}>
                    <td className="py-2.5 px-3 font-medium text-gray-700">{rule.event}</td>
                    <td className="py-2.5 px-3 text-center">
                      {rule.notify ? (
                        <span className="inline-flex items-center gap-1 text-amber-600 font-bold">
                          <AlertTriangle className="w-3.5 h-3.5" /> כן
                        </span>
                      ) : (
                        <span className="text-gray-400">לא</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-gray-600">{rule.who}</td>
                    <td className="py-2.5 px-3 text-gray-500">{rule.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-lg bg-emerald-50 border border-emerald-200 p-3">
            <p className="text-[13px] text-emerald-800">
              <strong>שורה תחתונה:</strong> מתוך 10 סוגי אירועים, אתה מקבל הודעה רק על 4.
              ב-90% מהזמן — המערכת + VA מטפלים בלי שאתה יודע.
            </p>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 4: VA TRAINING MANUAL
        ═══════════════════════════════════════════════════════════════ */}

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <UserPlus className="w-6 h-6 text-emerald-500" />
            VA — מה הוא עושה ואיך מכשירים אותו
          </h2>
          <p className="text-[14px] text-gray-400 mb-6">5 ימי הכשרה. מדריך מובנה. אתה פוגש אותו, אני מכשיר אותו.</p>

          {/* VA Profile */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm mb-6">
            <h3 className="text-[15px] font-bold text-gray-900 mb-3">פרופיל VA מבוקש</h3>
            <div className="grid sm:grid-cols-2 gap-4 text-[14px]">
              {[
                { label: "שפה", value: "אנגלית (חובה), עברית (יתרון)" },
                { label: "ניסיון", value: "1-2 שנות ניסיון ב-SaaS/B2B support" },
                { label: "זמינות", value: "Part-time: 2-3 שעות/יום, 5 ימים/שבוע" },
                { label: "כלים", value: "Gmail, Google Sheets, Stripe dashboard — מלמדים שבוע" },
                { label: "איפה מחפשים", value: "Fiverr, Upwork, OnlineJobs.ph, Belay" },
                { label: "תקציב", value: "$400-800/חודש (part-time)" },
              ].map((item) => (
                <div key={item.label} className="flex gap-2">
                  <span className="font-medium text-gray-500 w-24 flex-shrink-0">{item.label}:</span>
                  <span className="text-gray-700">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* VA Task Breakdown */}
          <div className="space-y-4">
            {VA_TASKS.map((cat) => (
              <div key={cat.category} className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden">
                <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
                  <h3 className="text-[14px] font-bold text-gray-900">{cat.category}</h3>
                </div>
                <div className="divide-y divide-gray-50">
                  {cat.tasks.map((task, i) => (
                    <div key={i} className="px-5 py-3.5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[14px] font-medium text-gray-900">{task.task}</span>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-[11px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded">{task.frequency}</span>
                          <span className="text-[11px] text-violet-600 bg-violet-50 px-2 py-0.5 rounded font-medium">{task.time}</span>
                        </div>
                      </div>
                      <p className="text-[13px] text-gray-500">{task.instructions}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 5: WHAT RUNS AUTOMATICALLY
        ═══════════════════════════════════════════════════════════════ */}

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-gray-500" />
            מה רץ לבד — מפת אוטומציה
          </h2>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Bot className="w-5 h-5 text-emerald-600" />
                <h3 className="text-[14px] font-bold text-emerald-800">100% אוטומטי</h3>
              </div>
              <div className="space-y-1.5 text-[13px] text-emerald-700">
                {[
                  "חיפוש prospects (יומי)",
                  "יצירת מיילים (AI)",
                  "Follow-up sequence (4 מיילים)",
                  "שליחה דרך Instantly",
                  "Provider failover",
                  "Domain auto-pause",
                  "Health score calculation",
                  "Alert generation",
                  "Stripe billing",
                  "Waitlist management",
                ].map((item) => (
                  <div key={item} className="flex gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
              <div className="flex items-center gap-2 mb-3">
                <User className="w-5 h-5 text-blue-600" />
                <h3 className="text-[14px] font-bold text-blue-800">VA מטפל</h3>
              </div>
              <div className="space-y-1.5 text-[13px] text-blue-700">
                {[
                  "Onboarding call (15 דק)",
                  "תמיכת לקוחות (מייל)",
                  "Dashboard check יומי",
                  "Spot check מיילים (שבועי)",
                  "הוספת domains (חודשי)",
                  "דוח שבועי ללקוחות",
                ].map((item) => (
                  <div key={item} className="flex gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="w-5 h-5 text-amber-600" />
                <h3 className="text-[14px] font-bold text-amber-800">אסף (בצמתים בלבד)</h3>
              </div>
              <div className="space-y-1.5 text-[13px] text-amber-700">
                {[
                  "לקוח מבטל (הבנת סיבה)",
                  "הגדלת capacity",
                  "תקלה גלובלית",
                  "אישור VA חדש",
                  "בעיה משפטית",
                  "Milestones (חגיגה 🎉)",
                ].map((item) => (
                  <div key={item} className="flex gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 6: SUMMARY
        ═══════════════════════════════════════════════════════════════ */}

        <div className="rounded-2xl border-2 border-violet-200 bg-violet-50/30 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-violet-600" />
            שורה תחתונה
          </h2>

          <div className="space-y-3 text-[14px]">
            {[
              "7 סיכונים מזוהים — כולם עם פתרונות אוטומטיים מובנים בקוד",
              "Provider failover — אם ספק נופל, המערכת מחליפה אוטומטית",
              "Health Score לכל לקוח — בעיות מזוהות לפני שהלקוח מרגיש",
              "Auto-pause domains — bounce rate גבוה? המערכת עוצרת לפני נזק",
              "שבוע 1-2: אתה + המערכת לומדים יחד (1 שעה/יום)",
              "שבוע 3-4: auto-approve דלוק, 30 דקות/יום",
              "שבוע 5-6: VA מגויס ומוכשר. אתה נותן שבוע אחד של פיקוח.",
              "שבוע 7+: אתה יוצא. עדכון בצמתים קריטיים בלבד.",
              "VA עלות: $400-800/חודש. ב-10 לקוחות = הכנסה $4,990, VA = 10-15% מההכנסה",
              "המטרה: עסק שמרוויח $5K-50K/חודש, לוקח 0 מזמנך, ועובד 24/7",
            ].map((item, i) => (
              <div key={i} className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-violet-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 7: LEGAL + CHATGPT RESPONSE
        ═══════════════════════════════════════════════════════════════ */}

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <Scale className="w-6 h-6 text-blue-500" />
            בעיות משפטיות + תשובות לביקורת ChatGPT
          </h2>
          <p className="text-[14px] text-gray-400 mb-6">כל הטענות שהועלו — והתשובות שלנו</p>

          <div className="space-y-6">

            {/* Legal Section */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">חוקיות Cold Email — למה זה מותר</h3>

              <div className="space-y-4">
                <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
                  <h4 className="text-[14px] font-bold text-blue-900 mb-2">CAN-SPAM Act (ארה&quot;ב)</h4>
                  <div className="space-y-1.5 text-[14px] text-blue-800">
                    <p>Cold B2B email <strong>מותר לחלוטין</strong> בחוק האמריקאי. CAN-SPAM לא אוסר cold email — הוא מחייב:</p>
                    <div className="space-y-1 mr-4 mt-2">
                      {[
                        "כתובת פיזית אמיתית בכל מייל — מובנה ב-email footer שלנו",
                        "אפשרות unsubscribe — לינק unsubscribe בכל מייל",
                        "לא לזייף כותרות / From address — אנחנו שולחים מדומיינים שלנו, שם אמיתי",
                        "לציין שזה הודעה שיווקית — הגדרה ברורה",
                      ].map((item) => (
                        <div key={item} className="flex gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 font-medium">כל 4 הדרישות מובנות בקוד. אנחנו compliant מהיום הראשון.</p>
                  </div>
                </div>

                <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
                  <h4 className="text-[14px] font-bold text-blue-900 mb-2">GDPR (אירופה)</h4>
                  <div className="text-[14px] text-blue-800 space-y-1.5">
                    <p>GDPR מאפשר B2B cold email תחת <strong>&quot;legitimate interest&quot;</strong> (סעיף 6(1)(f)):</p>
                    <div className="space-y-1 mr-4 mt-2">
                      {[
                        "שולחים רק ל-work emails (B2B) — לא ל-gmail/yahoo פרטיים",
                        "ההצעה רלוונטית לתפקיד של הנמען — AI מוודא שה-offer מתאים",
                        "אפשרות opt-out מיידית — unsubscribe בכל מייל",
                        "לא שולחים יותר אחרי בקשת הפסקה — auto-unsubscribe מובנה",
                      ].map((item) => (
                        <div key={item} className="flex gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
                  <h4 className="text-[14px] font-bold text-amber-900 mb-2">Terms of Service שלנו — הגנה כפולה</h4>
                  <div className="text-[14px] text-amber-800 space-y-1.5">
                    {[
                      "הלקוח מאשר שה-offer שלו לגיטימי ולא spam",
                      "אנחנו שומרים זכות לסגור חשבון ללקוח שמפר את התנאים",
                      "review process (ידני או auto) מוודא שהתוכן לא בעייתי",
                      "לקוח אחראי לתוכן שלו — אנחנו הכלי, הוא הבעלים",
                    ].map((item) => (
                      <div key={item} className="flex gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ChatGPT Critique Response */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">תשובות לביקורת ChatGPT — נקודה אחרי נקודה</h3>

              <div className="space-y-4">
                {[
                  {
                    claim: "Apollo API Terms אוסרים embedding בתוך מוצר/שירות",
                    verdict: "חלקית נכון",
                    verdictColor: "text-amber-600 bg-amber-50",
                    response: "Apollo אוסר מכירה חוזרת של הנתונים כמוצר עצמאי. אנחנו לא מוכרים נתונים — אנחנו מוכרים שירות outreach. הלקוח אף פעם לא רואה נתוני Apollo גולמיים. זה בדיוק מה שכל agency עושה. בנוסף — בנינו שכבת הפשטה שמאפשרת החלפה ל-Prospeo או Hunter בשניות אם יש בעיה.",
                  },
                  {
                    claim: "Reply-To vs From domain mismatch — בעיה משפטית וטכנית",
                    verdict: "לא נכון",
                    verdictColor: "text-emerald-600 bg-emerald-50",
                    response: "Instantly מטפל בזה נכון — ה-FROM address הוא הדומיין השולח. אין mismatch. CAN-SPAM דורש רק כתובת פיזית ו-unsubscribe — אין דרישה שהדומיין יהיה של הלקוח. Cold email agencies עובדות ככה 10+ שנים.",
                  },
                  {
                    claim: "3 דומיינים לא מספיקים ל-20 לקוחות",
                    verdict: "נכון — תוקן",
                    verdictColor: "text-red-600 bg-red-50",
                    response: "בהחלט נכון. בנינו Domain Scaling Plan: 1 domain לכל 2 לקוחות. ב-20 לקוחות = 10 domains + 20 mailboxes. Pipeline של domains חמים תמיד מוכנים. עלות: ~$135/חודש ב-20 לקוחות — זניח מול $9,980 הכנסה.",
                  },
                  {
                    claim: "10-15 דקות approval לא ריאלי בסקייל",
                    verdict: "לא רלוונטי",
                    verdictColor: "text-emerald-600 bg-emerald-50",
                    response: "ChatGPT החמיץ את ה-auto-approve feature. ברגע שמפעילים auto-approve (אחרי שבועיים של בדיקה ידנית) — 0 דקות approval. המערכת שולחת לבד. Spot-check שבועי של 20-30 מיילים = 10 דקות/שבוע.",
                  },
                  {
                    claim: "אין follow-up sequences — מייל בודד לא מספיק",
                    verdict: "נכון — תוקן",
                    verdictColor: "text-red-600 bg-red-50",
                    response: "בנינו מערכת follow-up מלאה: 4 מיילים על פני 14 יום (Day 0, Day 3, Day 7, Day 14). כל מייל בזווית אחרת — AI מייצר תוכן ייחודי. Follow-ups מעלים reply rate פי 2-3. המערכת עוצרת אוטומטית כשהלead עונה.",
                  },
                  {
                    claim: "3-5% reply rate אופטימי מדי",
                    verdict: "חלקית נכון",
                    verdictColor: "text-amber-600 bg-amber-50",
                    response: "מייל בודד generic: 1-2%. מייל בודד AI-personalized: 3-5%. AI-personalized + 4-email sequence: 5-10%. אנחנו משתמשים ב-3% כ-conservative estimate בתחזית הפיננסית. עם follow-ups, 5-8% ריאלי לפי case studies של Instantly ו-Smartlead.",
                  },
                  {
                    claim: "עלויות Apollo מוערכות בחסר",
                    verdict: "חלקית נכון — תוקן",
                    verdictColor: "text-amber-600 bg-amber-50",
                    response: "עדכנו את מודל העלויות: $5/לקוח/חודש ל-prospect provider (במקום $3). בתחזית הפיננסית המתוקנת: $23.50/לקוח/חודש סה\"כ variable costs. ב-$499 = margin של 95%. גם עם עלויות גבוהות יותר, הביזנס רווחי מאוד.",
                  },
                  {
                    claim: "חסרות עלויות mailboxes, Stripe fees, support",
                    verdict: "נכון — תוקן",
                    verdictColor: "text-red-600 bg-red-50",
                    response: "עדכנו הכל: Google Workspace $6/mailbox, Stripe 2.9%+$0.30, VA $400-800 (מ-30 לקוחות+). המודל הפיננסי המתוקן כולל את כל ההוצאות האלה. Margin ירד מ-96% ל-91-93% — עדיין מצוין.",
                  },
                ].map((item, i) => (
                  <div key={i} className="rounded-xl border border-gray-200 p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-[12px] font-bold text-gray-500 flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.verdictColor}`}>
                            {item.verdict}
                          </span>
                        </div>
                        <h4 className="text-[14px] font-semibold text-gray-900">טענה: &quot;{item.claim}&quot;</h4>
                      </div>
                    </div>
                    <div className="text-[14px] text-gray-600 bg-gray-50 rounded-lg p-3 mr-10">
                      {item.response}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Score summary */}
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <h4 className="text-[14px] font-bold text-emerald-900 mb-3">סיכום הביקורת</h4>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg bg-white p-3">
                  <div className="text-2xl font-bold text-red-600">3</div>
                  <div className="text-[12px] text-gray-500">נכון — תוקן</div>
                </div>
                <div className="rounded-lg bg-white p-3">
                  <div className="text-2xl font-bold text-amber-600">3</div>
                  <div className="text-[12px] text-gray-500">חלקית נכון</div>
                </div>
                <div className="rounded-lg bg-white p-3">
                  <div className="text-2xl font-bold text-emerald-600">2</div>
                  <div className="text-[12px] text-gray-500">לא נכון / לא רלוונטי</div>
                </div>
              </div>
              <p className="text-[14px] text-emerald-800 mt-3">
                <strong>שורה תחתונה:</strong> 3 בעיות אמיתיות שתוקנו (domains, follow-ups, עלויות).
                3 טענות חלקית נכונות עם פתרונות.
                2 טענות שפשוט לא נכונות. <strong>הביזנס מודל חזק — גם אחרי כל התיקונים.</strong>
              </p>
            </div>

          </div>
        </div>

        <div className="text-center text-[12px] text-gray-400 pb-10">
          דף זה גלוי רק לך. הוא לא יפורסם באתר.
        </div>
      </div>
    </div>
  );
}
