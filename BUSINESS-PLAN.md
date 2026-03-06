# LeadForge — Business Plan A-Z (v2 — Corrected)

---

## מה זה LeadForge בשורה אחת

שירות שעושה cold email outreach בשביל עסקים B2B.
הלקוח משלם, אנחנו מוצאים לו prospects, כותבים מיילים מותאמים אישית עם AI, ושולחים.
הוא מקבל leads ישר למייל.

---

## איך לקוח מגיע אלינו

```
לקוח רואה מודעה / פוסט / האתר שלנו
               ↓
      נכנס ל-leadforge.ai
               ↓
     לוחץ "Get Started" → משלם $99
               ↓
      ממלא טופס onboarding:
      - שם העסק
      - תעשייה
      - מי הלקוח האידיאלי שלו (תעשייה, מיקום, גודל חברה, תפקידים)
      - מה ההצעה שלו (מה הוא מוכר)
      - אתר
               ↓
       מופיע בדשבורד שלנו כ"active"
```

---

## מה קורה אחרי שלקוח נרשם — יום אחרי יום

### יום 1-2: הכנה
- המערכת מקבלת את פרטי הלקוח
- אתה בודק בדשבורד שהנתונים הגיוניים
- הסקריפט רץ ומחפש prospects

### כל יום (אוטומטי):
```
09:00 — סקריפט רץ אוטומטית (cron job)
         ↓
   שלב 1: Prospect Provider (Apollo / Prospeo / Hunter)
   מחפש 30 אנשים שמתאימים לפרופיל הלקוח
   (שם, מייל, חברה, תפקיד)
         ↓
   שלב 2: Follow-Up Check
   בודק leads קיימים שלא ענו — שולח follow-ups אוטומטיים
   (סיקוונס של 4 מיילים על פני 14 יום)
         ↓
   שלב 3: Claude API
   כותב מייל אישי לכל prospect + follow-up מותאם
   (מתייחס לחברה שלו, לתפקיד, לתעשייה)
         ↓
   שלב 4: תור אישורים
   מיילים חדשים + follow-ups נכנסים לתור בדשבורד
         ↓
   שלב 5: אתה מאשר (או auto-approve)
   בודק שהמיילים תקינים → לוחץ "Approve All"
         ↓
   שלב 6: Instantly שולח
   המיילים יוצאים מדומייני השליחה שלנו
   מפוזרים על פני כל היום (לא בבת אחת)
         ↓
   שלב 7: תגובות
   prospect עונה → המייל מגיע ללקוח שלנו
   המערכת מסמנת את ה-lead כ"replied" ומפסיקה follow-ups
```

### סיקוונס Follow-Up (4 מיילים)
```
Day 0:  מייל ראשוני — outreach אישי ומותאם
Day 3:  Follow-up #1 — זווית אחרת, תובנה קצרה
Day 7:  Follow-up #2 — social proof, שאלה פשוטה
Day 14: Break-up email — "סוגר את הנושא", דלת פתוחה
```

> **למה 4 מיילים?** רוב התגובות מגיעות ממייל 2-3, לא מהראשון.
> סיקוונס של 4 מיילים מעלה reply rate פי 2-3 לעומת מייל בודד.

### מה הלקוח רואה
הלקוח לא רואה כלום מהתהליך. הוא פשוט מקבל מיילים מ-prospects שמעוניינים.
אנחנו שקופים לגמרי — הכל קורה ברקע.

---

## מה אתה עושה כל יום

### עם 1-20 לקוחות (10-15 דקות)
1. נכנס לדשבורד
2. בודק שאין pending emails (אם auto-approve כבוי)
3. מסתכל על סטטוס לקוחות
4. בודק אם יש leads חדשים
5. זהו

### עם 20-100 לקוחות (30-45 דקות)
1. Auto-approve דלוק — אפס זמן על מיילים
2. בדיקה יומית של ה-dashboard: 10 דקות
3. Spot-check של 20-30 מיילים רנדומליים: 10 דקות
4. טיפול בבעיות (אם יש): 15 דקות
5. הוספת domains/mailboxes כשנדרש: 20 דקות (פעם בשבוע-שבועיים)

### עם 100+ לקוחות (עד 60 דקות)
1. Auto-approve דלוק
2. Dashboard check: 10 דקות
3. Spot-check מיילים: 15 דקות
4. Support (עם VA): 0 דקות ישירות
5. Infrastructure scaling: 20 דקות/שבוע

---

## Prospect Provider — שכבת הפשטה

המערכת לא תלויה ב-Apollo בלבד. יש **שכבת הפשטה** שמאפשרת החלפה בין ספקים:

```
PROSPECT_PROVIDER=apollo   → Apollo.io (ברירת מחדל)
PROSPECT_PROVIDER=prospeo  → Prospeo.io
PROSPECT_PROVIDER=hunter   → Hunter.io
```

### למה זה חשוב?
- **Apollo API Terms**: Apollo אוסר embeddings בתוך מוצרים. אנחנו משתמשים ב-API בתור **agency** — לא מוכרים את הנתונים, אבל אם יש בעיה, מחליפים ספק תוך שניות
- **גמישות מחיר**: ספקים שונים = מחירים שונים. בסקייל גבוה, ניתן לשלב כמה ספקים
- **Redundancy**: אם ספק אחד נופל, מחליפים תוך משפט אחד ב-env vars

---

## תשתית דומיינים ומיילבוקסים — Domain Scaling Plan

### הכלל: 1 דומיין לכל 2 לקוחות, 30 מיילים ליום למיילבוקס

| Scale | דומיינים | מיילבוקסים | קיבולת יומית | עלות חודשית |
|-------|----------|------------|-------------|-------------|
| 5 לקוחות | 3 | 6 | 180/day | ~$51 |
| 10 לקוחות | 5 | 10 | 300/day | ~$75 |
| 20 לקוחות | 10 | 20 | 600/day | ~$135 |
| 50 לקוחות | 25 | 50 | 1,500/day | ~$315 |
| 100 לקוחות | 50 | 100 | 3,000/day | ~$615 |

### פירוט עלויות domains + mailboxes:
- **דומיין**: ~$10/שנה = ~$0.83/חודש
- **Google Workspace mailbox**: ~$6/חודש
- **כל מיילבוקס**: $6 + $0.42 (חצי דומיין) = ~$6.42/חודש
- **בסקייל 100 לקוחות**: 100 mailboxes × $6.15 = ~$615/חודש

### הוספת domains — תהליך
כל 5 לקוחות חדשים:
1. קנה 2-3 דומיינים (~$30 חד-פעמי)
2. הגדר DNS (SPF, DKIM, DMARC) — 10 דקות
3. צור mailboxes ב-Google Workspace — 5 דקות
4. הוסף ל-Instantly + התחל warm-up — 5 דקות
5. **סה"כ: 20 דקות פעם בשבוע-שבועיים**

---

## מודל הכסף (מתוקן)

### מה הלקוח משלם
- חודש ראשון: $99
- מחודש שני: $499/חודש
- ביטול בכל זמן

### מה זה עולה לנו לכל לקוח (REAL COSTS)

| הוצאה | לחודש | הערות |
|--------|--------|--------|
| Prospect Provider (Apollo/Prospeo) | $3-5 | ~900 lookups × $0.005 |
| Claude API — מיילים (כולל follow-ups) | $5-8 | ~2,700 emails × $0.003 (4 per lead) |
| Instantly (חלק יחסי) | $3-5 | Hypergrowth ÷ מספר לקוחות |
| Mailbox (Google Workspace) | $6 | 1 mailbox per client |
| Domain (חלק יחסי) | $0.50 | $10/year ÷ 12 ÷ 2 clients/domain |
| **סה"כ לכל לקוח** | **$18-25** | **Conservative: $22** |

### Stripe Fees
- 2.9% + $0.30 per transaction
- $99 → Stripe takes $3.17 → **net $95.83**
- $499 → Stripe takes $14.77 → **net $484.23**

### חשבון רווח (מתוקן)

**5 לקוחות (חודש ראשון @ $99):**
- הכנסה נטו: 5 × $95.83 = $479
- הוצאה משתנה: 5 × $22 = $110
- הוצאה קבועה: $120 (hosting $20 + Instantly base $78 + misc $22)
- **רווח: $249** (margin: 52%)

**10 לקוחות (חודש 3+ @ $499):**
- הכנסה נטו: 10 × $484 = $4,840
- הוצאה משתנה: 10 × $22 = $220
- הוצאה קבועה: $175
- **רווח: $4,445** (margin: 92%)

**20 לקוחות:**
- הכנסה נטו: 20 × $484 = $9,680
- הוצאה משתנה: 20 × $22 = $440
- הוצאה קבועה: $250 (hosting $20 + Instantly $78 + extra domains/mailboxes $152)
- **רווח: $8,990** (margin: 93%)

**50 לקוחות:**
- הכנסה נטו: 50 × $484 = $24,200
- הוצאה משתנה: 50 × $22 = $1,100
- הוצאה קבועה: $500 (hosting $50 + Instantly $200 + mailboxes/domains $250)
- Support VA: $500
- **רווח: $22,100** (margin: 91%)

**100 לקוחות:**
- הכנסה נטו: 100 × $484 = $48,400
- הוצאה משתנה: 100 × $22 = $2,200
- הוצאה קבועה: $1,000
- Support VA: $1,000
- **רווח: $44,200** (margin: 91%)

### Break-Even Point
- Fixed costs: ~$120/month
- Variable per client: ~$22
- At $99/month (month 1): break-even at **2 clients** ($192 revenue vs $164 cost)
- At $499/month (month 2+): **1 client covers all fixed costs**

---

## איך מביאים לקוחות

### שלב 1 — חינם (חודש 1-2)
- LinkedIn posts על cold email ו-AI outreach
- פרסום ב-Reddit (r/sales, r/coldoutreach, r/SaaS)
- הבלוג שכבר בנינו (SEO לטווח ארוך)
- Facebook groups של B2B ו-marketing
- שליחת cold email בעצמנו ל-agencies ו-B2B companies (dogfooding)

### שלב 2 — בתשלום (חודש 3+)
- Facebook/Instagram ads → landing page → $99 trial
- Google Ads על "cold email service", "B2B lead generation"
- ברגע שיש case studies מלקוחות אמיתיים — הכל קל יותר

### שלב 3 — צמיחה (חודש 6+)
- affiliate program — לקוח מביא לקוח ומקבל חודש חינם
- partnerships עם marketing agencies
- הגדלת MAX_CLIENTS (50, 100, ...)
- תוכניות פרימיום ($999 — 60 מיילים ליום, dedicated domains)

---

## מה הלקוח האידיאלי שלנו

- עסקי B2B קטנים-בינוניים (5-100 עובדים)
- מוכרים שירות (SaaS, consulting, agency, professional services)
- אין להם SDR / BDR (איש מכירות שעושה outreach)
- או שיש להם אחד אבל הוא לא מספיק
- מבינים את הערך של cold email אבל אין להם זמן/כלים לעשות לבד
- תקציב: $500/חודש על marketing זה סביר בשבילם

### דוגמאות:
- agency של web design שרוצה לקוחות חדשים
- חברת SaaS שמחפשת SMB leads
- יועץ עסקי שרוצה להגיע ל-CEOs
- חברת IT שרוצה leads של CTOs
- סטארטאפ שרוצה early adopters

---

## Reply Rates — מה באמת מציאותי

| סוג מייל | Reply Rate |
|----------|------------|
| Generic template (mail merge) | 1-2% |
| Template + personalization | 2-4% |
| AI-personalized (מייל בודד) | 3-5% |
| **AI-personalized + 4-email sequence** | **5-10%** |

### תרחיש ריאלי ללקוח:
- 30 prospects חדשים ביום × 30 יום = 900 prospects/חודש
- כל prospect מקבל 4 מיילים (כולל follow-ups)
- Reply rate: 5% conservative = **45 replies/חודש**
- Reply rate: 8% optimistic = **72 replies/חודש**
- Conversion (reply → meeting): ~30% = **14-22 meetings/חודש**

### ROI ללקוח:
- עלות: $499/חודש
- 15 meetings/חודש × 10% close rate = **1.5 deals/חודש**
- Average deal size (B2B service): $2,000-10,000
- **ROI: 6x-30x**

---

## Timeline ללונץ

| יום | מה עושים |
|-----|----------|
| 1 | קונים 3 דומיינים, פותחים Instantly, מתחילים warm-up |
| 1 | פותחים Railway, עושים deploy, מחברים דומיין ראשי |
| 1 | מגדירים Stripe — product + webhook |
| 1 | מגדירים Apollo + Claude API keys |
| 2 | מוודאים שהכל עובד — checkout, webhook, dashboard |
| 2 | שולחים לעצמנו test email דרך המערכת |
| 3-14 | warm-up רץ. בזמן הזה: כותבים posts, מתחילים שיווק |
| 14 | warm-up מספיק — מקבלים לקוח ראשון |
| 14-21 | לקוח ראשון רץ, מוודאים שהכל חלק |
| 30 | case study מלקוח ראשון → שיווק אגרסיבי |

---

## סיכונים ופתרונות

| סיכון | חומרה | פתרון |
|--------|--------|--------|
| מיילים נכנסים לספאם | גבוה | warm-up, 4-email sequence, 30 מיילים ליום מקס, AI content ייחודי, multiple domains |
| לקוח לא מקבל leads | בינוני | Follow-up sequence מעלה rates פי 2-3. 30 day money back. |
| Apollo אוסר embedding | בינוני | שכבת הפשטה — מחליפים ל-Prospeo/Hunter בשורה אחת |
| Prospect emails לא תקינים | נמוך | Apollo/Prospeo מאמתים. bounce rate מתחת ל-3% |
| Instantly נופל | נמוך | אלטרנטיבות: Smartlead, Woodpecker. מחליפים תוך שעה |
| לקוח משתמש לספאם | נמוך | Terms of Service + review process + זכות לסגור חשבון |
| יותר מדי לקוחות בבת אחת | בינוני | MAX_CLIENTS + waitlist אוטומטי. גדלים בקצב שלנו |
| דומיינים לא מספיקים | גבוה | Domain Scaling Plan — 1 domain/2 clients, warm-up pipeline |
| Support בסקייל | בינוני | VA ב-$500-1000/חודש. FAQ + knowledge base. |

---

## מה כבר בנוי ומוכן

- [x] Landing page עם $99 trial pricing
- [x] Stripe checkout integration
- [x] Onboarding form
- [x] Admin dashboard — 5 tabs (Overview, Clients, Email Queue, Activity, Settings)
- [x] Client management (pause/resume/activate/waitlist)
- [x] Email queue + approval flow
- [x] **Follow-up sequence system (4 emails × 14 days)**
- [x] **Prospect Provider abstraction (Apollo/Prospeo/Hunter)**
- [x] Campaign runner script (Prospect Provider + Claude + follow-ups)
- [x] Send approved script (Instantly)
- [x] Activity log
- [x] Settings (MAX_CLIENTS, auto-approve, daily limits, global pause, follow-up delays)
- [x] Conversion funnel per client
- [x] Billing + invoices per client (Stripe)
- [x] Blog (3 SEO articles)
- [x] About, Privacy, Terms pages
- [x] Webhook for subscription events (idempotent)
- [x] Shared Footer component
- [x] Mobile-responsive landing page

## מה נשאר לעשות

1. Deploy ל-Railway (15 דקות)
2. חיבור Stripe, Apollo/Prospeo, Claude, Instantly (30 דקות)
3. קניית דומיינים + DNS (30 דקות)
4. warm-up ב-Instantly (14-21 יום, אוטומטי)
5. לקוח ראשון
