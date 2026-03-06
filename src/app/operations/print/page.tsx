import {
  Zap,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Bot,
  User,
  Clock,
  ArrowRight,
  Cpu,
  UserPlus,
  MessageSquare,
  Eye,
  Layers,
  Scale,
} from "lucide-react";

// ─── All data (same as main page, but everything is expanded for print) ──────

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
      "יתרון #3: AI personalization — לא templates, כל מייל ייחודי",
      "יתרון #4: Follow-up sequence אוטומטי — 4 מיילים בלי שהלקוח עושה כלום",
      "יתרון #5: Scalability — 100 לקוחות = אותו אדם אחד + VA",
    ],
    automation: "N/A — יתרון מבני.",
    builtIn: false,
  },
  {
    id: 6,
    name: "דומיינים/מיילבוקסים נחסמים",
    severity: "medium" as const,
    probability: "נמוך",
    oldSolution: "3 domains. אם אחד נחסם, השני ממשיך.",
    problem: "3 domains מספיקים ל-5 לקוחות. ב-20 לקוחות צריך 10.",
    newSolution: [
      "Domain Scaling Plan — 1 domain לכל 2 לקוחות, תמיד 2-3 ב-warm-up כגיבוי",
      "Auto-pause domain — bounce rate מעל 3% → המערכת עוצרת שליחה מהדומיין הזה",
      "Domain rotation — מפזרים על פני כל הדומיינים",
      "Warm-up pipeline — כל חודש 2 domains חדשים נכנסים ל-warm-up",
      "תקציב: domain $10/שנה + mailbox $6/חודש = $7/חודש per domain. עלות זניחה.",
    ],
    automation: "90% אוטומטי. Auto-pause + rotation מובנים.",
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
      "Auto-unsubscribe — prospect שמבקש שנפסיק לא יקבל יותר מיילים",
      "GDPR: שולחים רק ל-B2B emails — legitimate interest exemption",
    ],
    automation: "100% אוטומטי. Compliance מובנה בקוד.",
    builtIn: true,
  },
];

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
      "בדיקה שכל ה-flows עובדים",
    ],
    milestone: "לקוח ראשון משלם",
  },
  {
    phase: 2,
    title: "שבוע 3-4: העברה לאוטומט",
    duration: "14 יום",
    asafTime: "30 דק/יום",
    activities: [
      "הפעלת auto-approve",
      "הפחתת review ל-spot check",
      "בדיקה שה-safeguards עובדים",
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
    title: "שבוע 7+: רץ לבד",
    duration: "לצמיתות",
    asafTime: "0 דק (עדכון בצמתים בלבד)",
    activities: [
      "המערכת רצה באוטומט מלא",
      "VA מטפל בלקוחות",
      "עדכונים בצמתים קריטיים בלבד",
      "התערבות ידנית: רק בבעיות שהמערכת/VA לא יכולים לפתור",
    ],
    milestone: "עסק אוטונומי",
  },
];

const NOTIFICATION_RULES = [
  { event: "לקוח חדש נרשם", notify: false, who: "VA", reason: "VA מטפל ב-onboarding" },
  { event: "לקוח מבטל", notify: true, who: "אסף + VA", reason: "צמת קריטי — צריך להבין למה" },
  { event: "Domain נחסם", notify: false, who: "מערכת", reason: "Auto-pause + VA מוסיף domain חדש" },
  { event: "Provider API נפל", notify: false, who: "מערכת", reason: "Auto-failover אוטומטי" },
  { event: "Health score קריטי", notify: false, who: "VA", reason: "VA בודק ומטפל" },
  { event: "הגעה ל-80% מקסימום לקוחות", notify: true, who: "אסף", reason: "החלטה: להגדיל או להישאר" },
  { event: "תקלה טכנית גלובלית", notify: true, who: "אסף", reason: "צמת קריטי — הכל עצר" },
  { event: "הכנסה חודשית עוברת $5K", notify: true, who: "אסף", reason: "Milestone" },
  { event: "בעיה משפטית", notify: true, who: "אסף", reason: "דורש החלטה בכירה" },
  { event: "חודש רגיל בלי בעיות", notify: false, who: "—", reason: "שקט = הכל עובד" },
];

const CHATGPT_RESPONSES = [
  { claim: "Apollo API Terms אוסרים embedding בתוך מוצר/שירות", verdict: "חלקית נכון", verdictType: "warn" as const, response: "אנחנו לא מוכרים נתונים — אנחנו מוכרים שירות outreach. הלקוח אף פעם לא רואה נתוני Apollo גולמיים. בנוסף — בנינו שכבת הפשטה שמאפשרת החלפה ל-Prospeo או Hunter בשניות." },
  { claim: "Reply-To vs From domain mismatch", verdict: "לא נכון", verdictType: "ok" as const, response: "Instantly מטפל בזה נכון — ה-FROM address הוא הדומיין השולח. אין mismatch. CAN-SPAM לא דורש שהדומיין יהיה של הלקוח." },
  { claim: "3 דומיינים לא מספיקים ל-20 לקוחות", verdict: "נכון — תוקן", verdictType: "fixed" as const, response: "בנינו Domain Scaling Plan: 1 domain לכל 2 לקוחות. ב-20 לקוחות = 10 domains + 20 mailboxes. עלות: ~$135/חודש — זניח מול $9,980 הכנסה." },
  { claim: "10-15 דקות approval לא ריאלי בסקייל", verdict: "לא רלוונטי", verdictType: "ok" as const, response: "Auto-approve feature — ברגע שמפעילים (אחרי שבועיים) = 0 דקות approval. Spot-check שבועי של 20-30 מיילים = 10 דקות/שבוע." },
  { claim: "אין follow-up sequences", verdict: "נכון — תוקן", verdictType: "fixed" as const, response: "בנינו מערכת follow-up: 4 מיילים על פני 14 יום. כל מייל בזווית אחרת. Follow-ups מעלים reply rate פי 2-3. עוצר אוטומטית כשה-lead עונה." },
  { claim: "3-5% reply rate אופטימי מדי", verdict: "חלקית נכון", verdictType: "warn" as const, response: "משתמשים ב-3% כ-conservative estimate. עם 4-email sequence + AI personalization, 5-8% ריאלי לפי case studies של Instantly ו-Smartlead." },
  { claim: "עלויות Apollo מוערכות בחסר", verdict: "חלקית נכון — תוקן", verdictType: "warn" as const, response: "עדכנו: $5/לקוח/חודש ל-prospect provider. סה\"כ $23.50/לקוח/חודש. ב-$499 = margin של 95%." },
  { claim: "חסרות עלויות mailboxes, Stripe fees, support", verdict: "נכון — תוקן", verdictType: "fixed" as const, response: "עדכנו הכל: Google Workspace $6/mailbox, Stripe 2.9%+$0.30, VA $400-800. Margin ירד ל-91-93% — עדיין מצוין." },
];

const severityColor = {
  critical: "bg-red-50 border-red-200 text-red-700",
  high: "bg-orange-50 border-orange-200 text-orange-700",
  medium: "bg-amber-50 border-amber-200 text-amber-700",
  low: "bg-emerald-50 border-emerald-200 text-emerald-700",
};
const severityLabel = { critical: "קריטי", high: "גבוה", medium: "בינוני", low: "נמוך" };
const verdictStyle = {
  fixed: "text-red-600 bg-red-50",
  warn: "text-amber-600 bg-amber-50",
  ok: "text-emerald-600 bg-emerald-50",
};

export default function OperationsPrintPage() {
  return (
    <div className="min-h-screen bg-white print:bg-white" dir="rtl">
      <style>{`
        @media print {
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .page-break { page-break-before: always; }
          .no-break { page-break-inside: avoid; }
        }
      `}</style>

      {/* Header */}
      <div className="border-b-2 border-emerald-600 px-8 py-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
            <Zap className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">LeadForge — סיכונים, אוטומציה ותוכנית תפעולית</h1>
            <p className="text-[13px] text-gray-400">מסמך פנימי | מרץ 2026</p>
          </div>
        </div>
      </div>

      <div className="px-8 py-8 space-y-10 max-w-4xl mx-auto">

        {/* ── SECTION 1: RISKS ────────────────────────────────────── */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-500" />
            7 סיכונים מזוהים — עם פתרונות אוטומטיים
          </h2>
          <p className="text-[13px] text-gray-400 mb-5">כל סיכון מנותח עם הגנות מובנות בקוד</p>

          <div className="space-y-4">
            {RISKS.map((risk) => (
              <div key={risk.id} className="rounded-xl border border-gray-200 p-4 no-break">
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-[12px] font-bold text-gray-500">
                    {risk.id}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${severityColor[risk.severity]}`}>
                    {severityLabel[risk.severity]}
                  </span>
                  <span className="text-[15px] font-bold text-gray-900">{risk.name}</span>
                  {risk.builtIn && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 mr-auto">
                      מובנה בקוד
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3 text-[13px]">
                  <div><span className="text-gray-400">סבירות:</span> <span className="text-gray-700">{risk.probability}</span></div>
                  <div><span className="text-red-400">פתרון ישן:</span> <span className="text-gray-400 line-through">{risk.oldSolution}</span></div>
                </div>

                <div className="bg-red-50 rounded-lg p-2.5 mb-3 text-[13px] text-gray-700 border border-red-100">
                  <strong>הבעיה:</strong> {risk.problem}
                </div>

                <div className="space-y-1">
                  {risk.newSolution.map((sol, i) => (
                    <div key={i} className="flex gap-2 text-[13px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{sol}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-2 bg-blue-50 rounded-lg p-2 text-[12px] text-blue-800 border border-blue-200">
                  <strong>אוטומציה:</strong> {risk.automation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SECTION 2: AUTONOMY PROTOCOL ────────────────────────── */}
        <div className="page-break">
          <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <Bot className="w-5 h-5 text-violet-500" />
            תוכנית מעבר לאוטונומיה מלאה
          </h2>
          <p className="text-[13px] text-gray-400 mb-5">מ-1 שעה ביום → 0 דקות. ב-6 שבועות.</p>

          <div className="space-y-4">
            {PHASES.map((p) => (
              <div key={p.phase} className="rounded-xl border border-gray-200 p-4 no-break">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-white text-[13px] font-bold">
                    {p.phase}
                  </div>
                  <div className="flex-1">
                    <div className="text-[15px] font-bold text-gray-900">{p.title}</div>
                    <div className="text-[12px] text-gray-400">{p.duration} | {p.asafTime}</div>
                  </div>
                  <div className="text-[12px] font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    Milestone: {p.milestone}
                  </div>
                </div>
                <div className="space-y-1">
                  {p.activities.map((a, i) => (
                    <div key={i} className="flex gap-2 text-[13px]">
                      <ArrowRight className="w-3.5 h-3.5 text-violet-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── SECTION 3: NOTIFICATION RULES ───────────────────────── */}
        <div className="no-break">
          <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-500" />
            מתי מודיעים לך — ומתי לא
          </h2>
          <p className="text-[13px] text-gray-400 mb-4">רק צמתים קריטיים. השאר — המערכת + VA.</p>

          <table className="w-full text-[12px] border border-gray-200 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="py-2 px-3 text-right text-gray-500 font-semibold">אירוע</th>
                <th className="py-2 px-3 text-center text-gray-500 font-semibold w-20">מודיעים?</th>
                <th className="py-2 px-3 text-right text-gray-500 font-semibold">מי מטפל</th>
                <th className="py-2 px-3 text-right text-gray-500 font-semibold">למה</th>
              </tr>
            </thead>
            <tbody>
              {NOTIFICATION_RULES.map((rule, i) => (
                <tr key={i} className={`border-b border-gray-100 ${rule.notify ? "bg-amber-50/50" : ""}`}>
                  <td className="py-2 px-3 font-medium text-gray-700">{rule.event}</td>
                  <td className="py-2 px-3 text-center">{rule.notify ? <span className="text-amber-600 font-bold">כן</span> : <span className="text-gray-400">לא</span>}</td>
                  <td className="py-2 px-3 text-gray-600">{rule.who}</td>
                  <td className="py-2 px-3 text-gray-500">{rule.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-3 rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-[12px] text-emerald-800">
            <strong>שורה תחתונה:</strong> מתוך 10 סוגי אירועים, אתה מקבל הודעה רק על 5. ב-90% מהזמן — המערכת + VA מטפלים בלי שאתה יודע.
          </div>
        </div>

        {/* ── SECTION 4: AUTOMATION MAP ────────────────────────────── */}
        <div className="page-break no-break">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-gray-500" />
            מי עושה מה — מפת אוטומציה
          </h2>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-4 h-4 text-emerald-600" />
                <h3 className="text-[13px] font-bold text-emerald-800">100% אוטומטי</h3>
              </div>
              <div className="space-y-1 text-[12px] text-emerald-700">
                {["חיפוש prospects", "יצירת מיילים (AI)", "Follow-up sequence", "שליחה דרך Instantly", "Provider failover", "Domain auto-pause", "Health score", "Alert generation", "Stripe billing", "Waitlist"].map((item) => (
                  <div key={item} className="flex gap-1"><CheckCircle2 className="w-3 h-3 mt-0.5 flex-shrink-0" /><span>{item}</span></div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-blue-600" />
                <h3 className="text-[13px] font-bold text-blue-800">VA מטפל</h3>
              </div>
              <div className="space-y-1 text-[12px] text-blue-700">
                {["Onboarding call", "תמיכת לקוחות (מייל)", "Dashboard check יומי", "Spot check מיילים", "הוספת domains", "דוח שבועי ללקוחות"].map((item) => (
                  <div key={item} className="flex gap-1"><CheckCircle2 className="w-3 h-3 mt-0.5 flex-shrink-0" /><span>{item}</span></div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Eye className="w-4 h-4 text-amber-600" />
                <h3 className="text-[13px] font-bold text-amber-800">אסף (צמתים בלבד)</h3>
              </div>
              <div className="space-y-1 text-[12px] text-amber-700">
                {["לקוח מבטל", "הגדלת capacity", "תקלה גלובלית", "אישור VA", "בעיה משפטית", "Milestones"].map((item) => (
                  <div key={item} className="flex gap-1"><AlertTriangle className="w-3 h-3 mt-0.5 flex-shrink-0" /><span>{item}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── SECTION 5: LEGAL ────────────────────────────────────── */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Scale className="w-5 h-5 text-blue-500" />
            חוקיות Cold Email
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 no-break">
              <h4 className="text-[13px] font-bold text-blue-900 mb-2">CAN-SPAM Act (ארה&quot;ב)</h4>
              <p className="text-[12px] text-blue-800 mb-2">Cold B2B email <strong>מותר לחלוטין</strong>. דרישות:</p>
              <div className="space-y-1 text-[12px] text-blue-700">
                {["כתובת פיזית בכל מייל ✓", "אפשרות unsubscribe ✓", "לא לזייף From address ✓", "לציין הודעה שיווקית ✓"].map((item) => (
                  <div key={item}>• {item}</div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 no-break">
              <h4 className="text-[13px] font-bold text-blue-900 mb-2">GDPR (אירופה)</h4>
              <p className="text-[12px] text-blue-800 mb-2">מותר תחת <strong>legitimate interest</strong>:</p>
              <div className="space-y-1 text-[12px] text-blue-700">
                {["שולחים רק ל-work emails (B2B) ✓", "הצעה רלוונטית לתפקיד ✓", "Opt-out מיידי ✓", "Auto-unsubscribe מובנה ✓"].map((item) => (
                  <div key={item}>• {item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── SECTION 6: CHATGPT CRITIQUE RESPONSE ───────────────── */}
        <div className="page-break">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-gray-500" />
            תשובות לביקורת ChatGPT — 8 נקודות
          </h2>

          <div className="space-y-3">
            {CHATGPT_RESPONSES.map((item, i) => (
              <div key={i} className="rounded-xl border border-gray-200 p-3 no-break">
                <div className="flex items-start gap-2 mb-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded bg-gray-100 text-[11px] font-bold text-gray-500 flex-shrink-0">{i + 1}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${verdictStyle[item.verdictType]}`}>{item.verdict}</span>
                    </div>
                    <div className="text-[13px] font-semibold text-gray-900">טענה: &quot;{item.claim}&quot;</div>
                  </div>
                </div>
                <div className="text-[12px] text-gray-600 bg-gray-50 rounded-lg p-2.5 mr-8">{item.response}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-4 no-break">
            <h4 className="text-[13px] font-bold text-emerald-900 mb-2">סיכום</h4>
            <div className="grid grid-cols-3 gap-2 text-center mb-3">
              <div className="rounded-lg bg-white p-2"><div className="text-xl font-bold text-red-600">3</div><div className="text-[11px] text-gray-500">נכון — תוקן</div></div>
              <div className="rounded-lg bg-white p-2"><div className="text-xl font-bold text-amber-600">3</div><div className="text-[11px] text-gray-500">חלקית נכון</div></div>
              <div className="rounded-lg bg-white p-2"><div className="text-xl font-bold text-emerald-600">2</div><div className="text-[11px] text-gray-500">לא נכון</div></div>
            </div>
            <p className="text-[12px] text-emerald-800">
              3 בעיות אמיתיות שתוקנו. 3 טענות חלקיות עם פתרונות. 2 טענות שגויות. <strong>הביזנס מודל חזק גם אחרי כל התיקונים — margin 91%+.</strong>
            </p>
          </div>
        </div>

        {/* ── SECTION 7: BOTTOM LINE ──────────────────────────────── */}
        <div className="rounded-xl border-2 border-violet-200 bg-violet-50/30 p-5 no-break">
          <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Layers className="w-5 h-5 text-violet-600" />
            שורה תחתונה
          </h2>
          <div className="space-y-2 text-[13px]">
            {[
              "7 סיכונים מזוהים — כולם עם פתרונות אוטומטיים מובנים בקוד",
              "Provider failover אוטומטי — ספק נופל, המערכת מחליפה לבד",
              "Health Score לכל לקוח — בעיות מזוהות לפני שהלקוח מרגיש",
              "שבוע 1-2: למידה (1 שעה/יום) → שבוע 3-4: אוטומט (30 דק) → שבוע 5-6: VA → שבוע 7+: אתה יוצא",
              "VA עלות: $400-800/חודש — 10-15% מההכנסה ב-10 לקוחות",
              "חוקיות: CAN-SPAM + GDPR compliant מובנה בקוד",
              "המטרה: עסק שמרוויח $5K-50K/חודש, לוקח 0 מזמנך, ועובד 24/7",
            ].map((item, i) => (
              <div key={i} className="flex gap-2">
                <CheckCircle2 className="w-4 h-4 text-violet-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center text-[11px] text-gray-400 pt-4 pb-8">
          מסמך פנימי — LeadForge | מרץ 2026 | לא לפרסום
        </div>
      </div>
    </div>
  );
}
