/*
 * Diabetes mellitus in the ICU — QUICK-format lesson (Endocrine 1c). Page data for ShockUI + LessonUI + EndoUI (tri) + GlucoseUI
 * (insulin, homemeds, lowsugar; formats: top of assets/endo/glucose.js). DKA and HHS have their own pages: linked, not repeated.
 *
 * SOURCES. [F] = full text read (relevant parts). [S] = abstract, label excerpt or search summary ONLY.
 *  [F] ADA Standards of Care 2025, section 16 (PMC11635037): low levels 54-69 / < 54 / level 3; A1C if none in 3 months; pump and CGM with
 *      meter checks; basal never held in type 1; NPO before surgery: NPH half, long-acting 75-80%; SGLT2 inhibitor off 3 days, ertugliflozin 4;
 *      basal 2 h before a drip stops; NPH with the steroid; visit in 1-2 weeks if drugs changed.
 *  [S] Merck Manual insulin table: rapid 5-15 min / 45-75 min / 3-5 h; regular SC 30-60 min / 2-4 h / 6-8 h; NPH about 2 h / 4-12 h /
 *      18-26 h (Cleveland Clinic: 1-2 h / 4-12 h / 14-24 h, so 14-26 h here; slider says "nearly gone" until the longest time); glargine 3-4 h (others 1-2 h) / none / 24 h; degludec > 40 h.
 *  [S] Humulin R label: IV effect begins at about 10-15 min; K+ shifts into cells. IV half-life: 3-15 min depending on source.
 *  [S] ADA Standards of Care, hospital section, 2025-2027: low < 70, level 2 < 54; A1C on admission if none in 3 months; keep pump / CGM
 *      when appropriate, confirm lows with a point-of-care meter; SGLT2 inhibitor off 3-4 days before surgery, restart after the acute illness.
 *  [S] Joslin / perioperative reviews: NPO: long-acting about 75-80% of the dose, NPH about half in the morning; never withhold basal in type 1.
 *  [S] FDA labels: SGLT2 inhibitors off at least 3 days before surgery, ertugliflozin 4; ketoacidosis reported > 6 days, up to 2 weeks after stopping.
 *  [S] Metformin label (via review tables): not under eGFR 30; contrast with eGFR 30-60: stop, restart at 48 h if kidneys are stable. ACR-style
 *      practice holds only for AKI or eGFR < 30: sources differ, said on the page.
 *  [S] Multisociety GLP-1 guidance 2024: most continue; liquid diet 24 h before; stomach ultrasound / rapid-sequence plan. FDA aspiration warning.
 *  [S] Sulfonylurea: longer, deeper lows in kidney injury; octreotide is a rescue (doses differ, none given here).
 *  [S] Low glucose: 15 g fast carbohydrate, recheck 15 min; dextrose 25 g IV; glucagon 1 mg IM. 25 g = 50 mL D50 or 250 mL D10 (checked).
 *      Same dose as assets/endo/adrenal-data.js and dka-data.js.
 *  [S] Beta-blockers: hide tremor and fast pulse, sweating stays (volunteer study: more sweating). Dungan 2019: more lows in inpatients not on basal.
 *  [S] Pump stopped: ketones in 2-4 h (Alberta / Calgary education sheets). Endocrine Society 2022: no pump in ICU illness, DKA, HHS or altered
 *      consciousness; basal 2 h before the pump stops.
 *  Teaching assumptions (no source opened): curve shapes and heights, the "drip off at 8 h" example, signs under sedation, NPO / drip step in the swallow path, removing pump / CGM for MRI (follow the
 *      maker), weekly GLP-1 drugs lasting for weeks, rapid insulin after a poor meal, A1C unreliable after transfusion, type 1 / type 2 basics.
 */
(function () {
  'use strict';
  var D = {};
  D.backnav = {
    back: { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Endocrine', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '1c. Diabetes mellitus' }],
    end: 'Done with diabetes mellitus?',
    next: { pre: 'Next', label: 'Hyperglycemia', href: 'hyperglycemia.html' },
    endLinks: [
      { label: 'Related: Diabetic ketoacidosis (DKA)', href: 'dka.html', icon: 'flask' },
      { label: 'Related: Hyperosmolar hyperglycemic state (HHS)', href: 'hhs.html', icon: 'drop' }
    ]
  };
  D.page = {
    title: 'Diabetes Mellitus in the ICU',
    lead: 'Know when each insulin hits, which home drugs to hold, and how to catch a low your patient can’t report.',
    eyebrow: 'CCRN test plan · Endocrine 1c',
    format: { type: 'quick', min: 6 },
    hero: ['#0b3d4f', '#0e7c86', '#d6336c'],
    chips: ['Type 1: never without basal', 'NPO: hold mealtime insulin', 'SGLT2: DKA with normal glucose', 'Sedated: only the meter knows'],
    sections: [
      { id: 'insulin', nav: 'Insulin', title: 'The key picture: when does it hit?', sub: 'Tap an insulin, move the hour, then change the tray.', components: ['insulin'] },
      { id: 'types', nav: 'Types + drugs', title: 'Which diabetes, which home drugs?', sub: 'Tap a row or a drug.', components: ['tri', 'homemeds'] },
      { id: 'low', nav: 'Low glucose', title: 'Low glucose: see it, treat it', sub: 'Change the patient and watch the signs change.', components: ['lowsugar', 'points'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  var TP = {
    dm: 'Diabetes mellitus, types 1 and 2', hg: 'Hyperglycemia', dka: 'Diabetic ketoacidosis (DKA)', hhs: 'Hyperosmolar hyperglycemic state (HHS)',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', prepost: 'pre- and post-operative care'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Endocrine', icon: 'gland', items: ['c. ' + TP.dm, { text: 'd. ' + TP.dka, href: 'dka.html' }, { text: 'e. ' + TP.hg, href: 'hyperglycemia.html' }, { text: 'f. ' + TP.hhs, href: 'hhs.html' }] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.meds, TP.prepost] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) insulin curves ---------- */
  D.insulin = {
    start: 'rapid',
    items: [
      { id: 'rapid', name: 'Rapid', ex: 'lispro, aspart', onset: '5–15 min', peak: '45–75 min', dur: '3–5 h', tip: 'Lispro, aspart, glulisine. <b>Tray in the room first</b>, then the dose. Two doses close together stack up.' },
      { id: 'reg', name: 'Regular SC', ex: 'regular', onset: '30–60 min', peak: '2–4 h', dur: '6–8 h', tip: 'Slower than people expect: it outlasts the meal.' },
      { id: 'iv', name: 'Regular IV drip', ex: 'regular', onset: '10–15 min', peak: 'while it runs', dur: 'fades in minutes', tip: 'Half-life is minutes. In this picture the drip stops at 8 h: <b>look how fast it is gone</b>.' },
      { id: 'nph', name: 'NPH', ex: 'NPH', onset: '1–2 h', peak: '4–12 h', dur: '14–26 h', tip: 'Cloudy: roll it. A morning dose can cause an <b>afternoon low</b>; an evening dose, a night low.' },
      { id: 'long', name: 'Long-acting', ex: 'glargine, degludec', onset: '1–4 h', peak: 'almost none', dur: '24 h or more', tip: 'Glargine about 24 h, degludec over 40 h. This is <b>basal</b>: the body’s background insulin, food or no food.' }
    ],
    sit: [
      { label: 'Eating', icon: 'check', line: '<b>Match the insulin to the tray,</b> not to the clock.', v: {
        rapid: ['GIVE', 'normal', 'Food in front of the patient'], reg: ['GIVE', 'normal', 'About 30 min before the meal'], iv: ['KEEP', 'normal', 'Hourly glucose, follow the protocol'], nph: ['GIVE', 'normal', 'Needs food at the peak'], long: ['GIVE', 'normal', 'Same time every day'] } },
      { label: 'Eats poorly', icon: 'warn', line: '<b>Half a tray, full dose = a low in 1–3 hours.</b> Look at the tray yourself.', v: {
        rapid: ['AFTER', 'moderate', 'Ask to dose after eating, for what was eaten'], reg: ['CALL', 'severe', 'Lasts longer than a small meal'], iv: ['KEEP', 'normal', 'Hourly glucose, follow the protocol'], nph: ['CALL', 'severe', 'Peak with no food: dose change?'], long: ['KEEP', 'normal', 'Type 1: never skip'] } },
      { label: 'NPO', icon: 'block', line: '<b>Type 1 has no insulin of its own.</b> No basal = <a href="dka.html">DKA</a>, even when NPO, even when glucose looks fine.', v: {
        rapid: ['HOLD', 'critical', 'Mealtime dose off. Correction only if ordered'], reg: ['HOLD', 'critical', 'Mealtime dose off'], iv: ['KEEP', 'normal', 'With a dextrose source per order'], nph: ['CALL', 'severe', 'Often half the morning dose'], long: ['KEEP', 'normal', 'Often 75–80% of the dose. Never zero in type 1'] } }
    ],
    note: 'Typical times; tables differ, and kidney failure makes every insulin last longer. Curve heights are for teaching. Dose changes need an order.'
  };

  /* ---------- 2) types + home drugs ---------- */
  D.tri = {
    cols: [{ label: 'Type 1', sub: 'no insulin', color: '#c2255c' }, { label: 'Type 2', sub: 'insulin resistant', color: '#1864ab' }, { label: 'Steroid', sub: 'drug-induced', color: '#6741d9' }],
    rows: [
      { label: 'The problem', icon: 'cell', cells: ['Body makes <b>none</b>', 'Body <b>resists</b> it', 'Steroid <b>blocks</b> it'], why: 'Type 1 is autoimmune and can start at any age. Type 2 also runs short of insulin over the years.' },
      { label: 'Crisis', icon: 'warn', cells: ['<b>DKA</b>', '<b>HHS</b>, also DKA', 'High <b>afternoon + evening</b>'], why: 'Type 2 can get DKA too, above all with an SGLT2 inhibitor. After a morning steroid the fasting glucose may look normal: check later in the day.' },
      { label: 'Basal insulin', icon: 'syringe', hot: true, cells: ['<b>Never skip</b>', 'Often needed', 'Often <b>NPH</b> with the steroid'], why: '<b>The key row.</b> NPH given with a morning steroid peaks when the steroid does. When the steroid dose drops, <b>insulin must drop too</b> or glucose crashes.' }
    ]
  };
  D.homemeds = {
    title: 'Home drugs in the ICU',
    items: [
      { id: 'sglt2', name: 'SGLT2 inhibitors', ex: 'empagliflozin, “‑gliflozin”', icon: 'kidney', sev: 'critical', tag: 'DKA with a near-normal glucose',
        hold: ['Acutely ill, NPO, vomiting', 'Surgery: off <b>3 days</b> before (ertugliflozin <b>4</b>)'], go: ['Acute illness over', 'Eating and drinking', 'Provider says yes (heart failure: ask before discharge)'],
        why: 'Nausea, fast breathing, glucose 160? <b>Send ketones and a gas.</b> The risk can last days, even up to 2 weeks after the last pill. <a href="dka.html">More in DKA</a>.' },
      { id: 'met', name: 'Metformin', ex: 'Glucophage', icon: 'flask', sev: 'severe', tag: 'Lactic acidosis if kidneys fail',
        hold: ['Shock, high lactate, low O₂', 'AKI or eGFR under 30', 'Contrast with weak kidneys'], go: ['Kidneys stable <b>48 h after contrast</b>', 'Lactate normal, eating'],
        why: 'Contrast cut-offs differ: the drug label stops it at eGFR 30–60; many radiology teams only for AKI or under 30. Follow your policy.' },
      { id: 'glp', name: 'GLP-1 drugs', ex: 'semaglutide, “‑glutide”', icon: 'gi', sev: 'severe', tag: 'Full stomach: aspiration risk',
        hold: ['Vomiting, ileus', 'Before anesthesia or intubation: tell the team'], go: ['Eating without nausea', 'Provider restarts it, sometimes at a low dose'],
        why: 'The stomach empties slowly, so <b>NPO may not mean empty</b>. Weekly shots keep working for weeks. Many patients now continue before planned surgery with 24 h of liquids only.' },
      { id: 'su', name: 'Sulfonylureas', ex: 'glyburide, glipizide', icon: 'pill', sev: 'critical', tag: 'Lows that come back',
        hold: ['NPO or eating poorly', 'AKI: the drug builds up'], go: ['Eating regular meals', 'Kidneys back to baseline'],
        why: 'It squeezes out insulin with or without food. <b>One dextrose push is not enough:</b> check hourly, expect another low. Ask about a dextrose drip and octreotide.' }
    ],
    note: 'In the ICU, insulin usually replaces home pills. Write the <b>last dose time</b> of each one on the chart.'
  };

  /* ---------- 3) low glucose ---------- */
  D.lowsugar = {
    levels: [['54–69', 'Level 1: treat', 'moderate'], ['Under 54', 'Level 2: act now', 'severe'], ['Needs help', 'Level 3: any number', 'critical']],
    signs: [
      { icon: 'pulse', label: 'Fast pulse', kind: 'beta' }, { icon: 'hand', label: 'Shaky', kind: 'beta' }, { icon: 'droplets', label: 'Sweating', kind: 'sweat' },
      { icon: 'gi', label: 'Hungry', kind: 'sweat2' }, { icon: 'brain', label: 'Confused, sleepy', kind: 'brain' }, { icon: 'bolt', label: 'Seizure', kind: 'fit' }
    ],
    modes: [
      { id: 'none', label: 'Awake', text: '<b>Early:</b> fast, shaky, sweaty. <b>Late:</b> confused, seizure. Any new confusion: check a glucose.' },
      { id: 'beta', label: 'On beta-blocker', text: '<b>Pulse and shaking are hidden. Sweat is your clue.</b> New sweating on metoprolol: check a glucose.' },
      { id: 'sed', label: 'Sedated', text: '<b>The patient can’t tell you, and there may be no sign at all.</b> New sweating, fast pulse or seizure: check a glucose now. Never skip an hourly glucose on a drip.' }
    ],
    paths: [
      { label: 'Can swallow', icon: 'glass', steps: ['<b>NPO?</b> Use the IV steps. <b>On an insulin drip?</b> Pause it', '<b>15 g fast sugar:</b> 4 oz (½ cup) juice or glucose gel', '<b>Recheck in 15 min.</b> Still under 70? Repeat', 'Then a snack or the meal, if allowed'] },
      { label: 'Can’t, has IV', icon: 'syringe', steps: ['Pause the insulin drip', '<b>Dextrose 25 g IV:</b> 50 mL of D50 or 250 mL of D10', '<b>Recheck in 15 min</b>, repeat if under 70'] },
      { label: 'Can’t, no IV', icon: 'block', steps: ['<b>Glucagon 1 mg IM</b>', 'Turn on the side: vomiting is common', 'Recheck in 15 min, get IV access'] }
    ],
    after: '<b>Then ask why:</b> feeds off? Tray missed? Kidneys worse? Steroid cut? Fix it, chart it, and call for new orders.',
    note: 'Per your hypoglycemia protocol. Type 1: don’t leave the insulin off. Restart per protocol once glucose is up. D50 needs a good vein. Glucagon works poorly when the liver has no sugar stores (starved, heavy alcohol use).'
  };
  D.points = { items: [
    { icon: 'pump', label: 'Pump or CGM', sev: 'severe', text: 'A pump holds <b>only rapid insulin</b>: unplugged, ketones can start in <b>2–4 hours</b>. Too sick, sedated or in DKA? The pump comes off, but <b>basal (about 2 h before) or a drip goes on</b>. CGM can mislead in shock, on pressors or with edema: confirm with a meter or lab. Both usually come off for MRI.' },
    { icon: 'flask', label: 'A1C on admission', sev: 'info', text: 'Send it if there is none in the last <b>3 months</b>: it tells new stress glucose from old diabetes. <b>Draw it before a transfusion</b>, which can skew it.' },
    { icon: 'home', label: 'Going home', sev: 'normal', text: 'Teach-back: <b>which insulin, when, and how to treat a low</b>. Sick day: never stop basal; check glucose and ketones. Send supplies, a clear list of <b>held pills and restart dates</b>, and a visit in 1–2 weeks if drugs changed.' }
  ] };

  /* ---------- 4) quiz ---------- */
  D.quiz = [
    { tag: 'NPO + type 1', plan: [TP.dm, TP.prepost],
      q: 'A patient with type 1 diabetes is NPO for a procedure at noon. Morning glucose is 148 mg/dL. Orders: glargine 80% of the usual dose, and lispro with meals. What should the nurse do?',
      options: ['Hold both until the patient is eating', 'Give glargine as ordered and hold lispro', 'Give lispro as ordered and hold glargine', 'Give both now, then check hourly'], answer: 1,
      why: 'Basal covers the body, not the tray. Without it, type 1 goes into DKA. No meal, no mealtime dose.' },
    { tag: 'Insulin timing', plan: [TP.dm, TP.meds],
      q: 'A patient received NPH insulin at 08:00. In which period is a low glucose MOST likely?',
      options: ['08:15 to 09:00', '09:00 to 10:00', '02:00 to 06:00 the next day', '12:00 to 20:00'], answer: 3,
      why: 'NPH peaks about 4–12 hours after the dose: noon to 8 p.m. Make sure lunch and dinner arrive.' },
    { tag: 'Normal glucose, sick patient', plan: [TP.dm, TP.dka],
      q: 'Day 2 after urgent surgery: nausea, RR 30, glucose 168 mg/dL, HCO₃⁻ 11. The patient took empagliflozin until the day of surgery. What should the nurse expect FIRST?',
      options: ['Blood ketones and a blood gas', 'Restarting empagliflozin by tube', 'No workup, as glucose is under 180', 'An antiemetic and a check in 4 hours'], answer: 0,
      why: 'SGLT2 inhibitors can cause DKA with a near-normal glucose. The ketones and the gas show it; the glucometer does not.' },
    { tag: 'Hidden signs', plan: [TP.dm, TP.emerg],
      q: 'A patient on metoprolol and NPH insulin becomes hypoglycemic. Which sign is LEAST likely to be hidden by the beta-blocker?',
      options: ['Shaking hands', 'Pounding heart', 'Damp, sweaty skin', 'Rise in pulse rate'], answer: 2,
      why: 'Beta-blockers quiet the pulse and the tremor. Sweating uses a different nerve signal, so it stays.' },
    { tag: 'The low that returns', plan: [TP.dm, TP.meds],
      q: 'A patient with new AKI took glyburide at home. Glucose was 44 mg/dL, dextrose 25 g IV was given, and it is now 136. What is the BEST next step?',
      options: ['Record it as solved and return to checks every 6 h', 'Give the evening glyburide, since glucose is over 100', 'Give correction insulin to bring it under 110', 'Keep checking often and ask about a dextrose infusion'], answer: 3,
      why: 'With AKI the drug stays and keeps releasing insulin. The push wears off and the low comes back. Octreotide may be added.' }
  ];

  D.refs = {
    list: [
      'American Diabetes Association Professional Practice Committee. 16. Diabetes care in the hospital: Standards of Care in Diabetes—2027. Diabetes Care. 2027;50(suppl 1):S383.',
      'American Diabetes Association Professional Practice Committee. 16. Diabetes care in the hospital: Standards of Care in Diabetes—2026. Diabetes Care. 2026;49(suppl 1):S339-S355. doi:10.2337/dc26-S016',
      'American Diabetes Association Professional Practice Committee. 16. Diabetes care in the hospital: Standards of Care in Diabetes—2025. Diabetes Care. 2025;48(suppl 1):S321-S334. PMC11635037.',
      'Korytkowski MT, Muniyappa R, Antinori-Lent K, et al. Management of hyperglycemia in hospitalized adult patients in non-critical care settings: an Endocrine Society clinical practice guideline. J Clin Endocrinol Metab. 2022;107(8):2101-2128.',
      'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report. Diabetes Care. 2024;47(8):1257-1275.',
      'Dungan K, Merrill J, Long C, Binkley P. Effect of beta blocker use and type on hypoglycemia risk among hospitalized insulin requiring patients. Cardiovasc Diabetol. 2019;18:163. doi:10.1186/s12933-019-0967-1',
      'Kindel TL, et al. Multisociety clinical practice guidance for the safe use of glucagon-like peptide-1 receptor agonists in the perioperative period. Clin Gastroenterol Hepatol. Published online October 29, 2024. doi:10.1016/j.cgh.2024.10.003',
      'Merck Manual Professional Version. Table: Onset, peak, and duration of action of human insulin preparations.',
      'Jardiance (empagliflozin) prescribing information; Humulin R (insulin human) prescribing information. US Food and Drug Administration / DailyMed.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the ADA 2025 hospital section was read in its text. The newer editions, labels, tables and studies were checked in summaries and excerpts only. Insulin times and metformin cut-offs differ between sources. The 2023 book was used as the topic outline, not for doses.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };
  window.SHOCK_DATA = D;
})();
