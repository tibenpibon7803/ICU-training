/*
 * Hyperglycemia in critical illness — QUICK-format lesson (Endocrine 1e). Page data for ShockUI + LessonUI + GlucoseUI
 * (ggauge, drip, overlap; formats: top of assets/endo/glucose.js). DKA and HHS have their own pages: linked, not repeated.
 *
 * SOURCES. [F] = full text read. [S] = abstract, label excerpt or search summary ONLY.
 *  [F] ADA Standards of Care 2025, section 16 (PMC11635037), relevant parts: start at >= 180 (persistent), goal 140-180, tighter only for
 *      selected patients; basal 2 h before a drip stops, 2-4 h before in DKA / HHS; meters misread with poor perfusion, edema, anemia.
 *  [S] ADA Standards of Care 2027 (section 16; same goals in 2026): ICU: start or step up insulin for persistent glucose >= 180 (16.4a), goal
 *      140-180 for most (16.5a); tighter only for selected patients if no significant lows (2025 text: 110-140, e.g. cardiac surgery).
 *  [S] SCCM 2024 (Honarmand): adults: start for persistent >= 180; suggests against 80-139 vs 140-200 (conditional, moderate certainty);
 *      checks every hour or more often on a drip; explicit decision-support tools.
 *  [S] NICE-SUGAR 2009: goal 81-108 vs <= 180; 90-day deaths 27.5% vs 24.9%; severe lows 6.8% vs 0.5%. Per 1,000: 275 vs 249, 68 vs 5.
 *  [S] TGC-Fast 2023: 9,230 patients, computer-guided 80-110 vs start above 215, no early PN: no shorter stay, 90-day deaths 10.5% vs 10.1%;
 *      less severe kidney injury and cholestasis with tight control (secondary outcomes, not on the page).
 *  [S] IV to SC: basal 1-2 h before (2024 crisis consensus, as on the site DKA page). [F] ADA 2025: 2 h in general, 2-4 h after DKA or HHS.
 *  [S] Feeds interrupted: ADA: 10% dextrose at once. Rates differ by hospital (30 and 50 mL/h seen): none taught here.
 *  [S] Drip card: published ICU protocols lower the rate when glucose falls fast (Iowa: > 100 in 1 h) and stop under 70 with 15 min rechecks.
 *      The card on this page is INVENTED for practice (60 mg/dL/h trigger, 1 unit/h steps) and says so.
 *  [F] Vitamin C case (PMC8282517), relevant parts read: false high meter, treated as DKA, severe low, death.
 *  [S] Meters: low hematocrit reads falsely high, high hematocrit falsely low (StatPearls); shock, pressors: capillary readings unreliable;
 *      vitamin C: falsely high on some meters, at high dose or with kidney failure.
 *  [S] Potassium: insulin moves K+ into cells (Humulin R label). K+ < 3.5 gate = 2024 consensus, for hyperglycemic crises.
 *  [S] Steroids: NPH timed with the steroid (ADA); adjust when the steroid is tapered (Endocrine Society 2022).
 *  Teaching assumptions (no source opened): gauge scale, overlap curves, harm chips (infection, wounds, water loss), edema and
 *      line-contamination advice for samples, the patient's course.
 *
 * PATIENT (fictional; drip simulator): Ms. K, 66, she / her, sepsis, tube-fed, no DKA.
 *   07:00 236 | 08:00 240 (+4) 2 -> 3 | 09:00 214 (-26) 3 | 10:00 146 (-68) 3 -> 1.5 | 11:00 158 (+12) 1.5, K 3.6 | 12:00 151 (-7) feeds off, D10 |
 *   12:30 144 (told in text) | 14:00 62 (-82 in 90 min) drip off, dextrose 25 g | 14:15 122 (+60 in 15 min)
 */
(function () {
  'use strict';
  var D = {};
  D.backnav = {
    back: { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '1e. Hyperglycemia' }],
    end: 'Done with hyperglycemia?',
    next: { pre: 'Next', label: 'Endocrine list', href: '../../index.html#endo-heme-gi-renal-integ' },
    endLinks: [
      { label: 'Related: Diabetes mellitus (insulin timing, treating a low)', href: 'diabetes-mellitus.html', icon: 'syringe' },
      { label: 'Related: DKA', href: 'dka.html', icon: 'flask' },
      { label: 'Related: HHS', href: 'hhs.html', icon: 'drop' }
    ]
  };
  D.page = {
    title: 'Hyperglycemia in Critical Illness',
    lead: 'Stress, steroids and feeds push glucose up. The goal is the middle, not “as low as possible.”',
    eyebrow: 'CCRN test plan · Endocrine 1e',
    format: { type: 'quick', min: 7 },
    hero: ['#4a2c05', '#a65300', '#d32f2f'],
    chips: ['Start insulin at ≥ 180', 'Target 140–180', 'Watch the trend, not just the number', 'Feeds stop? Insulin is still running'],
    sections: [
      { id: 'gauge', nav: 'The gauge', title: 'The key picture: not too low, not too high', sub: 'Move the glucose. See who gets hurt.', components: ['ggauge'] },
      { id: 'drip', nav: 'The drip', title: 'Run the insulin drip', sub: 'Read the card, then follow it hour by hour.', components: ['drip'] },
      { id: 'traps', nav: 'Traps', title: 'Where it goes wrong', sub: 'Coming off the drip, and numbers that lie.', components: ['overlap', 'points', 'points@meter'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  var TP = {
    hg: 'Hyperglycemia', dm: 'Diabetes mellitus, types 1 and 2', dka: 'Diabetic ketoacidosis (DKA)', hhs: 'Hyperosmolar hyperglycemic state (HHS)',
    lytes: 'Manage patient fluid and electrolyte balance', meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', trans: 'intrahospital transport',
    resp: 'Evaluate patient’s response to interventions'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Endocrine', icon: 'gland', items: ['e. ' + TP.hg, { text: 'c. ' + TP.dm, href: 'diabetes-mellitus.html' }, { text: 'd. ' + TP.dka, href: 'dka.html' }, { text: 'f. ' + TP.hhs, href: 'hhs.html' }] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.resp, TP.meds, TP.trans] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) gauge ---------- */
  D.ggauge = {
    start: 160,
    jumps: [{ label: 'Low', v: 52, sev: 'critical' }, { label: 'Tight', v: 100, sev: 'moderate' }, { label: 'Target', v: 160, sev: 'normal' }, { label: 'High', v: 290, sev: 'critical' }],
    zones: [
      { max: 70, label: 'Too low: act now', sev: 'critical', chips: [['brain', 'Brain starves'], ['bolt', 'Seizure'], ['pulse', 'Arrhythmia']], text: 'Harm comes in <b>minutes</b>. A sedated patient can’t tell you. Stop the drip and give dextrose per protocol.' },
      { max: 140, label: 'Too tight for an insulin drip', sev: 'moderate', chips: [['warn', 'Close to a low'], ['clock', 'One missed check']], text: 'A fine glucose without insulin. <b>On a drip, there is no safety margin.</b> The team may choose lower for some patients, such as after heart surgery, if there are no lows.' },
      { max: 180.5, label: 'Target: 140–180', sev: 'normal', chips: [['check', 'Fewer lows'], ['target', 'Room for error']], text: 'The goal for <b>most ICU patients</b> on insulin.' },
      { max: 250, label: 'High: time to treat', sev: 'moderate', chips: [['virus', 'Infection'], ['bandage', 'Slow wounds']], text: '<b>180 or more, and staying there?</b> Start insulin per protocol. In the ICU that is usually an IV drip. Look for the cause: steroids, feeds, D5, new infection.' },
      { label: 'Very high', sev: 'critical', chips: [['droplets', 'Urine pours out'], ['virus', 'Infection'], ['bolt', 'K⁺ shifts']], text: 'Sugar drags water into the urine: watch volume and Na⁺. Rule out <a href="dka.html">DKA</a> and <a href="hhs.html">HHS</a>: gas, ketones, osmolality.' }
    ],
    trial: { title: 'Why did we stop tight control?', aLabel: 'Tight goal, 81–108', bLabel: 'Goal 180 or less', rows: [{ label: 'Severe lows, per 1,000 patients', a: 68, b: 5 }, { label: 'Deaths by day 90, per 1,000 patients', a: 275, b: 249 }],
      text: '<b>NICE-SUGAR trial:</b> “normal” glucose meant more severe lows and 26 more deaths per 1,000. A 2023 trial of 9,230 patients with a computer-guided drip had no extra deaths, but no shorter ICU stay and no fewer deaths.' },
    note: 'Start and target: ADA 2027. Adult SCCM guideline (2024): start at 180 or more, and don’t aim for 80–139; its usual range is 140–200.'
  };

  /* ---------- 2) drip ---------- */
  D.drip = {
    patient: '<b>Ms. K, 66.</b> Sepsis, ventilated, tube feeds running. No DKA. Drip started at 07:00 at 2&nbsp;units/h.',
    card: { title: 'Practice card (made up)', rows: [
      { id: 'fast', 'if': 'Fell over 60 in 1\u00a0h, still 100 or more', then: 'Halve the rate (even if in target)' },
      { id: 'up', 'if': 'Over 180, not falling', then: 'Raise by 1 unit/h' },
      { id: 'slow', 'if': 'Over 180, falling 60 or less', then: 'No change' },
      { id: 'ok', 'if': '140–180', then: 'No change' },
      { id: 'near', 'if': '100–139', then: 'Halve the rate' },
      { id: 'low', 'if': 'Under 100', then: 'Stop: this rule always wins. Under 70: dextrose too. Recheck in 15 min' },
      { id: 'feed', 'if': 'Feeds or TPN stop', then: 'Call. Dextrose per order. Recheck in 30 min' }
    ] },
    k0: 4.1, start: { rate: 2, prev: 236, prevAt: '07:00' },
    acts: [
      { id: 'up', icon: 'syringe', label: 'Raise by 1 unit/h' }, { id: 'keep', icon: 'check', label: 'No change, recheck in 1 h' }, { id: 'half', icon: 'gauge', label: 'Halve the rate' },
      { id: 'stop', icon: 'x', label: 'Stop, dextrose IV, recheck in 15 min' }, { id: 'call', icon: 'phone', label: 'Call: dextrose per order, recheck in 30 min' }
    ],
    steps: [
      { at: '08:00', glu: 240, d: 4, ok: 'up', row: 'up', rate: 3, cue: 'One hour on the drip.', why: '<b>Over 180 and not falling: up to 3 units/h.</b> Line and pump checked first: a kinked line looks the same.',
        no: { keep: 'It is not coming down. What does the card say for “not falling”?', half: 'Glucose is high and flat. Less insulin won’t help.', stop: 'She is at 240. That is for a low.', call: 'Feeds are running. The card covers this one.' } },
      { at: '09:00', glu: 214, d: -26, ok: 'keep', row: 'slow', rate: 3, cue: 'Still above target.', why: '<b>High, but falling nicely.</b> Raise it now and you overshoot. Let it work.',
        no: { up: 'The common mistake. It is already falling: more insulin now means a low later.', half: 'The fall is gentle: 26 in an hour.', stop: 'She is at 214 and falling gently.', call: 'Feeds are running, and the card covers this.' } },
      { at: '10:00', glu: 146, d: -68, ok: 'half', row: 'fast', rate: 1.5, cue: 'In target at last. Look at the change too.', why: '<b>You caught the trend.</b> 68 down in one hour: at this speed she is under 80 by 11:00. Rate to 1.5.',
        no: { up: 'She is dropping fast.', keep: '<b>146 looks perfect, but look at the change:</b> down 68 in one hour. Which row covers a fast fall?', stop: 'She is not low. Slow down, don’t stop.', call: 'Feeds are running. Which card rule fits the change?' } },
      { at: '11:00', glu: 158, d: 12, k: 3.6, ok: 'keep', row: 'ok', rate: 1.5, cue: 'Steady. The lab calls: K⁺ was 4.1, now 3.6.', why: '<b>In target, no change.</b> The insulin is moving K⁺ into cells: report 3.6 and ask about replacement.',
        no: { up: 'She is in target. A rise of 12 is noise.', half: 'In target and not falling.', stop: 'No low here.', call: 'Glucose is fine and feeds are running. (Do report the K⁺.)' } },
      { at: '12:00', glu: 151, d: -7, ok: 'call', row: 'feed', rate: 1.5, cue: 'Transport is here for CT. The feeding pump was just turned off. The insulin is still running.', why: '<b>The sugar stopped, the insulin didn’t.</b> D10 is started per order and she is checked at 12:30: 144.',
        no: { up: 'In target, and her sugar supply just stopped.', keep: '<b>151 is fine now, but nothing is feeding her.</b> Find the card row for this.', half: 'She still has no sugar coming in, and nobody knows. Look at the last row.', stop: 'She is not low yet. Prevent it: look at the last row.' } },
      { at: '14:00', glu: 62, d: -82, dt: 'in 90 min', ok: 'stop', row: 'low', rate: 0, cue: 'Back from CT, delayed. The D10 was unplugged for the trip and no one checked for 90 minutes. Pale and sweaty.', why: '<b>Drip off, dextrose 25 g IV, recheck in 15 min.</b> Then restart the D10 and call.',
        no: { up: 'She is at 62.', keep: 'An hour is far too long at 62.', half: 'Less insulin is still insulin. She is under 70.', call: 'Right idea, but 62 needs treatment first. Thirty minutes is too long.' } }
    ],
    end: { at: '14:15', glu: 122, dt: 'in 15 min', text: '122 and rising. The drip stays off until the protocol says restart. <b>Take-home:</b> number, trend, food. And on the road, the dextrose and the meter travel with the insulin.' },
    note: 'This card is <b>not a real protocol</b>. Every unit has its own limits and steps: use yours. On a drip, check glucose at least every hour.'
  };

  /* ---------- 3) overlap, points, meter ---------- */
  D.overlap = {
    title: 'Coming off the drip', start: 1,
    opts: [
      { label: '1–2 h before', lead: 2, sev: 'normal', text: '<b>Covered.</b> Basal has time to start before the IV insulin is gone. Get the drip stop time <b>in the order</b>.' },
      { label: 'Same time', lead: 0, sev: 'severe', text: '<b>A gap of hours.</b> IV insulin is gone in minutes, basal needs hours. Glucose rebounds. In type 1, ketones start.' },
      { label: 'No basal', lead: null, sev: 'critical', text: '<b>Sliding scale alone is chasing.</b> If the patient has diabetes or still needs a steady dose, ask for basal before you stop.' }
    ],
    note: 'Curves for teaching. The 2024 consensus says 1–2 h. ADA (2025) says 2 h, and 2–4 h after DKA or HHS. Follow your order. Best time to switch: stable glucose, steady rate, pressors off or low, feeding plan clear.'
  };
  D.points = { items: [
    { icon: 'gi', label: 'Feeds or TPN stop', sev: 'critical', text: 'Clogged tube, CT, a bath: food stops, <b>insulin keeps working for hours</b> if it was SC. Call, start <b>D10 per order right away</b>, check glucose more often. TPN bag with insulin in it: hang D10 while you wait for the new bag.' },
    { icon: 'bolt', label: 'Potassium', sev: 'severe', text: 'Insulin pushes K⁺ <b>into cells</b>. Know the K⁺ before you start, then recheck per protocol. Low K⁺: call and replace before more insulin. <a href="dka.html">See the K⁺ gate in DKA</a>.' },
    { icon: 'pill', label: 'Steroids', sev: 'moderate', text: 'Hydrocortisone boluses give spikes; a morning steroid peaks glucose in the <b>afternoon and evening</b>. When the steroid is cut, <b>cut the insulin too</b>: ask the same day.' }
  ] };
  D.meter = { items: [
    { icon: 'blood', label: 'Hematocrit', sev: 'critical', text: '<b>Low hematocrit: reads too HIGH</b>, so it can hide a low. High hematocrit: reads too low. Some hospital meters correct for this: know yours.' },
    { icon: 'hand', label: 'Shock, pressors, edema', sev: 'critical', text: 'Little blood reaches the finger, so a <b>fingerstick can be far off</b>. Use arterial or venous blood, on a meter approved for it or in the lab.' },
    { icon: 'flask', label: 'High-dose vitamin C', sev: 'severe', text: 'Some meters read it as sugar: <b>falsely HIGH</b>. Worse with kidney failure. Treating that number can kill: use the <b>lab glucose</b>.' },
    { icon: 'drop', label: 'Dextrose in the line', sev: 'moderate', text: 'Sudden 400 in a stable patient? Sample drawn near D5 or TPN, or sugar on the finger. <b>Stop, waste, clean, repeat</b> before you treat.' }
  ] };

  /* ---------- 4) quiz ---------- */
  D.quiz = [
    { tag: 'The target', plan: [TP.hg],
      q: 'A ventilated patient with sepsis has glucose readings of 212 and 224 mg/dL. An insulin infusion is started. Which glucose range should the nurse expect as the goal for MOST patients like this?',
      options: ['80–110 mg/dL', '110–130 mg/dL', '140–180 mg/dL', '200–250 mg/dL'], answer: 2,
      why: 'Tighter goals bring more severe lows without fewer deaths. At 180 or more, and staying there, treat.' },
    { tag: 'Falling fast', plan: [TP.hg, TP.resp],
      q: 'An insulin infusion has not been changed for 2 hours. Glucose was 262 mg/dL an hour ago and is 158 now. What is the BEST action?',
      options: ['Follow the protocol’s step for a rapid fall', 'Leave the rate alone, as 158 is in target', 'Raise the rate to stay ahead of the feeds', 'Recheck the glucose at the end of the shift'], answer: 0,
      why: 'Down 104 in one hour. The number is good; the speed is not. Most protocols lower the rate and recheck soon.' },
    { tag: 'Food stops', plan: [TP.hg, TP.trans],
      q: 'A tube-fed patient received NPH insulin 3 hours ago. The feeding tube comes out and can’t be replaced until tonight. Glucose is 142 mg/dL. What should the nurse anticipate?',
      options: ['Rechecking glucose when the tube is back', 'Giving extra NPH to cover the missed feeds', 'Giving glucagon now to prevent a low', 'Starting a 10% dextrose infusion right away'], answer: 3,
      why: 'The NPH is about to peak with no food behind it. D10 replaces the lost sugar; glucose is checked often.' },
    { tag: 'Off the drip', plan: [TP.hg, TP.meds],
      q: 'Glargine has just been given to a patient with type 1 diabetes who is on an insulin infusion. A colleague reaches over to stop the drip. What is the main risk?',
      options: ['The two insulins together will cause a low within minutes', 'Hours with almost no insulin working, and ketones may form', 'Potassium will fall quickly once the infusion has stopped', 'The glargine will be inactivated in the subcutaneous tissue'], answer: 1,
      why: 'IV insulin fades in minutes; glargine needs hours. Keep the drip running 1–2 hours, per order.' },
    { tag: 'Trust the number?', plan: [TP.hg, TP.meds],
      q: 'A burn patient with AKI is receiving high-dose IV vitamin C. The bedside meter reads 318 mg/dL; it was 150 before the infusion. What should the nurse do BEFORE treating with insulin?',
      options: ['Repeat it on the same meter with another finger', 'Give half of the ordered correction dose first', 'Send a blood sample for a laboratory glucose', 'Wait two hours and use the next meter reading'], answer: 2,
      why: 'Vitamin C can fool some meters into a falsely high reading, more so in kidney failure. The same meter makes the same mistake. Insulin for a false high can cause a deadly low.' }
  ];

  D.refs = {
    list: [
      'American Diabetes Association Professional Practice Committee. 16. Diabetes care in the hospital: Standards of Care in Diabetes—2027. Diabetes Care. 2027;50(suppl 1):S383.',
      'American Diabetes Association Professional Practice Committee. 16. Diabetes care in the hospital: Standards of Care in Diabetes—2026. Diabetes Care. 2026;49(suppl 1):S339-S355. doi:10.2337/dc26-S016',
      'American Diabetes Association Professional Practice Committee. 16. Diabetes care in the hospital: Standards of Care in Diabetes—2025. Diabetes Care. 2025;48(suppl 1):S321-S334. PMC11635037.',
      'Honarmand K, Sirimaturos M, Hirshberg EL, et al. Society of Critical Care Medicine guidelines on glycemic control for critically ill children and adults 2024. Crit Care Med. 2024;52(4):e161-e181. doi:10.1097/CCM.0000000000006174',
      'NICE-SUGAR Study Investigators; Finfer S, Chittock DR, Su SY, et al. Intensive versus conventional glucose control in critically ill patients. N Engl J Med. 2009;360(13):1283-1297. doi:10.1056/NEJMoa0810625',
      'Gunst J, Debaveye Y, Güiza F, et al. Tight blood-glucose control without early parenteral nutrition in the ICU. N Engl J Med. 2023;389:1180-1190. doi:10.1056/NEJMoa2304855',
      'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257-1275.',
      'Blood glucose monitoring. In: StatPearls. Treasure Island, FL: StatPearls Publishing. NCBI Bookshelf NBK555976.',
      'Orija IB, Zahid SH. Pseudohyperglycemia secondary to high-dose intravenous vitamin C managed as diabetic ketoacidosis: an endocrinological catastrophe. AACE Clin Case Rep. 2021;7(4):239-242. doi:10.1016/j.aace.2020.11.030',
      'Humulin R (insulin human) prescribing information. DailyMed, National Library of Medicine.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the ADA 2025 hospital section and the vitamin C case were read in their text. The newer ADA editions, the SCCM guideline, trials and meter facts were checked in summaries and excerpts only. The drip card was made up for practice. The 2023 book was used as the topic outline, not for doses.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };
  window.SHOCK_DATA = D;
})();
