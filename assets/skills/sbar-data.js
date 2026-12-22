/*
 * SBAR, handoff and speaking up — a supporting nursing SKILL page (not a numbered test-plan item itself). Page data for ShockUI
 * (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: case) +
 * SbarUI (assets/skills/sbar.js: sbready, sbbuild, sbgame, sbsort, sbroom, sbladder, sbcards).
 * Audience: bedside ICU nurses. Goal: a short clear call, a safe phone order, a handoff that finds mistakes, and the words to speak up.
 *
 * FACTS, NUMBERS AND THEIR SOURCE   [F] = full text read   [S] = search summary / abstract only   [T] = common teaching, no source opened
 * No full text could be opened: PMC showed a CAPTCHA on the first try (stopped there), and ahrq.gov, ihi.org, patientsafety.pa.gov were not
 * reachable. So nothing below is [F].
 *   SBAR = Situation, Background, Assessment, Recommendation / Request: AHRQ TeamSTEPPS 3.0, IHI SBAR tool ............................ [S]
 *     Assessment = "what you found / think" (IHI), so vital signs live in A here; many worksheets put them in S: the game accepts both .. [S]/[T]
 *     Background lists medicines, allergies, fluids, labs, code status (SBAR worksheet) ............................................. [S]
 *   Before-you-call list = common teaching; not found as one list in the IHI pages .................................................... [T]
 *   CUS = Concerned, Uncomfortable, Safety issue; two-challenge rule = say it at least twice, first may be a question, then supervisor /
 *     chain of command; anyone may stop for a safety breach: AHRQ TeamSTEPPS and CUSP pages ........................................... [S]
 *   Chain of command: charge nurse, manager / supervisor, attending; steps may be skipped in an emergency; rapid response any time; chart
 *     facts, names, times, no opinions; event report is separate: several hospital policies (Banner, Dignity, Hawaii Pacific, Southeast) . [S]
 *   I-PASS = Illness severity, Patient summary, Action list, Situation awareness + contingency plans, Synthesis by receiver. Nine pediatric
 *     residency programs, 10,740 admissions: medical errors 24.5 to 18.8 per 100 admissions (-23%), preventable adverse events 4.7 to 3.3
 *     per 100 (-30%): Starmer, NEJM 2014 abstract. TeamSTEPPS 3.0 lists I-PASS as a handoff tool ...................................... [S]
 *   Bedside report: both nurses check IV sites, tubing, drips, wounds, allergy band, alarms, rails, bed low, call light: VUMC (adapted from
 *     AHRQ) and University of Alberta checklists ..................................................................................... [S]
 *   Read-back: write, read back, confirm; spell the drug; dose in single digits ("one-five"); phonetic alphabet; repeat-back instead of
 *     read-back in a sterile procedure: Pennsylvania Patient Safety Advisory 2006, ISMP summaries ..................................... [S]
 *     Say "one five" or "five zero" so 15 is not heard as 50; an unclear part is asked, never guessed: NCC MERP, ISMP Canada 2006 ....... [S]
 *   Verbal orders "used infrequently", only by people allowed by policy: 42 CFR 482.24. Emergency or sterile procedure: hospital policies  [S]
 *   Chemotherapy by voice only to hold or stop: one hospital policy citing 2016 ASCO/ONS standards; page says "many policies" ......... [S]
 *   Hydralazine / hydroxyzine: on the ISMP confused-names list and the FDA tall-man list .............................................. [S]
 *     Hydroxyzine injection is IM only, never IV, subcutaneous or intra-arterial: US label ............................................ [S]
 *     Hydralazine 5-10 mg IV for severe BP (160 / 110 or higher) in pregnancy or postpartum: ACOG Committee Opinion 767 summaries. The
 *       10 mg here is a fictional order. Postpartum was chosen because IV drugs are not a routine fix for high BP without symptoms or
 *       organ damage in other inpatients: AHA statement 2024 ........................................................................... [S]
 *   Hydromorphone IV start 0.2-1 mg every 2-3 h (US label, so "one or less") and 0.2-0.5 mg (hospital protocols, see pad-data.js): 5 mg = tenfold trap ....... [S]
 *   Ketorolac IV: lower dose at 65 or older, under 50 kg, raised creatinine; label warns about kidneys ................................ [S]
 *     15 mg every 6 h in those groups ............................................................................................... [T]
 *   Critical results: 822 lab calls, 29 errors (3.5%): Barenfanger 2004 abstract ....................................................... [S]
 *   Joint Commission 2026: National Performance Goals replaced the NPSG chapter; critical results and handoff stay in. No numbers on page  [S]
 *   Sepsis: MAP goal 65 (60-65 is suggested at 65 or older), at least 30 mL/kg crystalloid in 3 h, antibiotics within 1 h, cultures, lactate:
 *     Surviving Sepsis Campaign 2026 .................................................................................................. [S]
 *   Low urine: under 0.5 mL/kg/h for 6 h = AKI stage 1 (KDIGO). Ms. B has 3 h, so the page calls it "low", not AKI by urine; her creatinine
 *     0.9 to 1.7 = 1.9 times baseline, which does meet the 1.5 times rule ............................................................ [S]/[T]
 *   In-hospital stroke: staff start the stroke alert, rapid response with stroke training: AHA statement 2022 .......................... [S]
 *   Clear central line dressing changed at least every 7 days: SHEA/IDSA/APIC 2022 (read for cvc-data.js, not reopened here) ........... [S]
 *   Rapid response: any staff member may call; typical criteria include RR over 28 or under 8 and staff worry; some use over 30: AHRQ PSNet [S]
 *   All four rails up to keep a patient in bed = restraint; fewer than four usually is not: Joint Commission standards FAQ ............. [S]
 *   Transport: communication, at least 2 people, BP, SpO2 and ECG on every trip, no less monitoring than in the unit: SCCM 2004 (via APSF)  [S]
 *   OR to ICU and family update lists ................................................................................................. [T]
 *
 * PATIENTS (all fictional). MAP = (SBP + 2 x DBP) / 3, checked by script.
 *   Ms. R, 58, she, 70 kg: 84/46 = 59 (was 112/64 = 80); 30 mL/kg = 2,100 mL, 500 given.  102.9 F = 39.4 C.
 *   Mr. T, 66, he, 80 kg: 92/58 = 69 (was 128/74 = 92). Drain 30 then 250 mL/h. Hgb 11.2 to 8.1.
 *   Mr. K, 72, he: 178/96 = 123. Last well 13:10, now 13:35 = 25 minutes. Glucose 118.
 *   Ms. B, 49, she, 80 kg: urine 25 + 20 + 15 = 60 mL in 3 h = 0.25 mL/kg/h (0.5 mL/kg/h would be 40 mL/h). 98/54 = 69.
 *   Mr. J, 61, he (room): monitor 128/74 = 92; ordered norepinephrine 5 mcg/min for MAP 65-75, pump 15. Today 3/11, line dressing 3/2 = 9 days.
 *   Postpartum patient, she (read-back): 172/114, severe range.
 *   Mr. W, 64, he (case): 118/66 = 83, 104/58 = 73, 92/50 = 64, after 108/60 = 76.
 * Test-plan wording in D.exam is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026, as in assets/site/curriculum.js.
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: SBAR, handoff and speaking up' }],
    end: 'Done with SBAR and handoff?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'More questions: Professional Caring test bank', href: '../../testbank/professional-caring-ethics.html', icon: 'check' },
      { label: 'Related: Neuro check', href: 'neuro-check.html', icon: 'brain' },
      { label: 'Related: Drip calculations', href: 'drip-calculations.html', icon: 'pump' }
    ]
  };

  D.page = {
    title: 'SBAR, Handoff and Speaking Up',
    lead: 'Say it short. Read it back. Check it together. Speak up until it is safe.',
    eyebrow: 'Professional caring · Skill',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#123f5c', '#1f8a8a'],
    chips: ['A 30-second call', 'One-five, not “fifteen”', 'Say it twice, then climb'],
    sections: [
      { id: 'ready', nav: 'Before you call', title: 'Before you call', sub: 'One minute now saves a second call.', components: ['sbready'] },
      { id: 'sbar', nav: 'Build the call', title: 'Build a 30-second call', sub: 'Four patients. Sort the facts, leave out the noise.', components: ['sbbuild'] },
      { id: 'readback', nav: 'Read it back', title: 'Read it back', sub: 'The line is bad. The dose matters.', components: ['sbgame@readback', 'sbsort@verbal'] },
      { id: 'handoff', nav: 'Handoff', title: 'Handoff at the bedside', sub: 'Ten spots. Six do not match the report. Find them.', components: ['sbroom', 'sbcards@ipass', 'sbcards@other'] },
      { id: 'speak', nav: 'Speak up', title: 'Speak up: climb the ladder', sub: 'Start calm. Go up one rung each time you are brushed off.', components: ['sbladder', 'sbgame@speak', 'sbsort@chart'] },
      { id: 'case', nav: 'Case', title: 'Mini case: “Just watch him”', sub: 'Five decisions.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions.', components: ['quiz', 'exam'] }
    ]
  };

  /* ---------- 1) before you call ---------- */
  D.sbready = {
    items: [
      { icon: 'eye', label: 'See the patient', text: '<b>Look yourself, now.</b> Awake? Breathing hard? Skin cool? Bleeding?' },
      { icon: 'pulse', label: 'Fresh vitals', text: '<b>A full new set.</b> Know the last set too. The change is the story.' },
      { icon: 'sbchart', label: 'Open the chart', text: '<b>Labs, drips, last doses, today’s plan.</b> Keep it open while you talk.' },
      { icon: 'sbband', label: 'Allergies, weight', text: '<b>You may get a drug order.</b> Have both ready.' },
      { icon: 'sbcode', label: 'Code status', text: '<b>Know the goals of care.</b> Full code? DNR? Any limits?' },
      { icon: 'target', label: 'What I want', text: '<b>Finish this line:</b> “I need you to…” Come? Order? Change a goal?' }
    ],
    ready: '<b>Ready.</b> Pen in hand. Call the right person.',
    crash: '<b>Crashing? Skip the list.</b> Call rapid response or a code first. Gather facts while they come.'
  };

  /* ---------- 2) SBAR builder ---------- */
  D.sbbuild = {
    patients: [
      { id: 'sep', icon: 'virus', label: 'Septic', who: 'Ms. R, 58. Medical ICU, bed 12.',
        vit: [['BP', '84/46', 1], ['MAP', '59', 1], ['HR', '124', 1], ['RR', '28', 1], ['SpO₂', '93% on 2 L'], ['Temp', '102.9 °F', 1]],
        facts: [
          { t: 'BP fell to 84/46, MAP 59', b: 'S', also: ['A'], w: 'This is why you call right now.' },
          { t: 'Newly drowsy for 30 minutes', b: 'S', also: ['A'], w: 'It is happening now. It opens the call.' },
          { t: 'Hospital day 2, kidney infection', b: 'B', w: 'It is the story behind today.' },
          { t: 'On ceftriaxone since yesterday', b: 'B', w: 'It is treatment she already has.' },
          { t: 'Penicillin allergy: hives', b: 'B', w: 'They may change the antibiotic. It is needed history.' },
          { t: '70 kg, 500 mL of fluid so far', b: 'B', w: 'It is what was done before. They need it to order fluid.' },
          { t: 'Full code', b: 'B', w: 'Goals of care are needed background.' },
          { t: 'HR 124, RR 28, temp 102.9 °F', b: 'A', also: ['S'], w: 'This is what you found.' },
          { t: 'Lactate 1.8, now 4.1', b: 'A', also: ['B'], w: 'A finding that backs up what you think.' },
          { t: '“I think this is septic shock”', b: 'A', w: 'It is your reading of the picture.' },
          { t: '“Please come see her now”', b: 'R', w: 'You are asking for something.' },
          { t: '“Fluid, cultures, a pressor?”', b: 'R', w: 'You are asking for orders.' },
          { t: 'Knee surgery in 2009', b: 'X', w: 'It does not change tonight’s plan.' },
          { t: 'Her daughter comes at 6 PM', b: 'X', w: 'Good for the family plan. Not for this call.' }
        ],
        good: {
          S: 'This is Ana, RN, bed 12. Ms. R’s BP <b>fell to 84/46, MAP 59</b>. She is newly drowsy.',
          B: 'Day 2, kidney infection, on ceftriaxone. Hives with penicillin. 70 kilos, 500 mL given. Full code.',
          A: 'HR 124, RR 28, 102.9 °F. <b>Lactate went from 1.8 to 4.1.</b> I think this is septic shock.',
          R: '<b>Please come now.</b> Can I start more fluid and draw cultures? Is a pressor next if MAP stays under 65?'
        },
        bad: { text: 'Hi, it’s bed 12. She doesn’t look great. Her pressure is kind of low. Her daughter is coming at 6. I just wanted to let you know.', flaws: ['No numbers', 'No “I think”', 'Asks for nothing'] },
        back: 'Then: read back each order. Call again if MAP is not better in the time you agreed.' },

      { id: 'bld', icon: 'blood', label: 'Bleeding', who: 'Mr. T, 66. Surgical ICU, bed 4.',
        vit: [['BP', '92/58', 1], ['MAP', '69'], ['HR', '126', 1], ['RR', '24', 1], ['SpO₂', '96% on 2 L'], ['Temp', '97.2 °F']],
        facts: [
          { t: '250 mL bright red from the drain this hour', b: 'S', also: ['A'], w: 'This is why you call right now.' },
          { t: 'BP dropped to 92/58', b: 'S', also: ['A'], w: 'It just changed. It opens the call.' },
          { t: '4 hours after open colon surgery', b: 'B', w: 'It is how he got here.' },
          { t: 'Drain was 30 mL an hour before', b: 'B', also: ['A'], w: 'It is the earlier trend to compare with.' },
          { t: 'Heparin 5,000 units under the skin at 10:00', b: 'B', w: 'A drug already given. It is history.' },
          { t: 'No allergies, full code', b: 'B', w: 'Needed background before blood or the OR.' },
          { t: 'HR went from 88 to 126', b: 'A', also: ['S'], w: 'This is what you found.' },
          { t: 'Belly firm and bigger, skin cool', b: 'A', w: 'This is your exam.' },
          { t: 'Hemoglobin 11.2, now 8.1', b: 'A', also: ['B'], w: 'A finding that backs up what you think.' },
          { t: '“I think he is bleeding inside”', b: 'A', w: 'It is your reading of the picture.' },
          { t: '“I need you at the bedside now”', b: 'R', w: 'You are asking for something.' },
          { t: '“Crossmatch, blood, hold heparin?”', b: 'R', w: 'You are asking for orders.' },
          { t: 'He snores at night', b: 'X', w: 'Not part of this problem.' },
          { t: 'He asked for the WiFi password', b: 'X', w: 'This is noise.' }
        ],
        good: {
          S: 'This is Ben, RN, bed 4. Mr. T put out <b>250 mL of bright red blood</b> this hour. BP is down to 92/58.',
          B: 'Four hours after open colon surgery. Drain was 30 an hour. Heparin 5,000 units at 10:00. No allergies, full code.',
          A: 'HR went from 88 to 126. Belly firm and bigger, skin cool. Hemoglobin 11.2, now 8.1. <b>I think he is bleeding inside.</b>',
          R: '<b>I need you here now.</b> Can I send a crossmatch, get blood ready and hold heparin?'
        },
        bad: { text: 'Sorry to bother you. The drain in bed 4 is a bit full. I emptied it. He’s a little fast, maybe pain? Should I give him something for that?', flaws: ['“A bit full”: how much?', 'Hides the falling BP', 'Points to the wrong problem'] },
        back: 'Then: rapid response if the surgeon cannot come at once. Do not wait alone.' },

      { id: 'neu', icon: 'brain', label: 'Confused', who: 'Mr. K, 72. Step-down, bed 7. It is 13:35.',
        vit: [['BP', '178/96', 1], ['MAP', '123', 1], ['HR', '92'], ['RR', '18'], ['SpO₂', '96% on air'], ['Glucose', '118']],
        facts: [
          { t: 'Suddenly confused, words are slurred', b: 'S', also: ['A'], w: 'This is why you call right now.' },
          { t: 'Last seen normal at 13:10', b: 'S', also: ['B', 'A'], w: 'The clock is the first thing they ask.' },
          { t: 'Here for new atrial fibrillation', b: 'B', w: 'It is why he is in the hospital.' },
          { t: 'Apixaban 5 mg given at 08:00', b: 'B', w: 'A drug already given. It can change stroke treatment.' },
          { t: 'No allergies, full code', b: 'B', w: 'Needed background before a scan or treatment.' },
          { t: 'Walked and talked fine this morning', b: 'B', w: 'It is his baseline.' },
          { t: 'Right arm drifts down, face droops', b: 'A', also: ['S'], w: 'This is your exam.' },
          { t: 'Glucose 118', b: 'A', w: 'A finding. It rules out low sugar.' },
          { t: 'BP 178/96, SpO₂ 96% on air', b: 'A', also: ['S'], w: 'This is what you found.' },
          { t: '“I think this is a stroke”', b: 'A', w: 'It is your reading of the picture.' },
          { t: '“Stroke alert is on. Please come now”', b: 'R', w: 'You are saying what must happen.' },
          { t: '“Can he go to CT right away?”', b: 'R', w: 'You are asking for something.' },
          { t: 'His TV remote is broken', b: 'X', w: 'This is noise.' },
          { t: 'He drove a bus for 30 years', b: 'X', w: 'Nice to know. Not for this call.' }
        ],
        good: {
          S: 'This is Mia, RN, bed 7. Mr. K is <b>suddenly confused with slurred words. Last normal at 13:10.</b>',
          B: 'Here for new atrial fibrillation. Fine this morning. <b>Apixaban 5 mg at 08:00.</b> No allergies, full code.',
          A: 'Right arm drifts, face droops. Glucose 118. BP 178/96, 96% on air. <b>I think this is a stroke.</b>',
          R: '<b>The stroke alert is on.</b> Please come now. Can he go to CT right away?'
        },
        bad: { text: 'Mr. K is confused. He’s 72, so maybe it’s the new room. Could I get something to calm him down?', flaws: ['No time last normal', 'No neuro check, no glucose', 'A sedative would hide it'] },
        back: 'Then: nothing by mouth. Stay with him. BP goal comes from the stroke team.' },

      { id: 'uop', icon: 'drop', label: 'Low urine', who: 'Ms. B, 49. Medical ICU, bed 9. 80 kg.',
        vit: [['BP', '98/54', 1], ['MAP', '69'], ['HR', '108', 1], ['RR', '20'], ['SpO₂', '97% on air'], ['Urine', '15 mL/h', 1]],
        facts: [
          { t: 'Only 60 mL of urine in 3 hours', b: 'S', also: ['A'], w: 'This is why you call right now.' },
          { t: 'Day 2, pancreatitis with vomiting', b: 'B', w: 'It is the story behind today.' },
          { t: 'Weight 80 kg', b: 'B', also: ['A'], w: 'They need it to judge the urine.' },
          { t: 'Ketorolac 15 mg IV every 6 hours', b: 'B', w: 'A drug she already gets. It can hurt kidneys.' },
          { t: 'CT with contrast yesterday', b: 'B', w: 'It happened before today.' },
          { t: 'No allergies, full code', b: 'B', w: 'Needed background.' },
          { t: 'Catheter flushes, bladder scan 40 mL', b: 'A', w: 'You checked for a block. It is a finding.' },
          { t: 'Creatinine 0.9, now 1.7', b: 'A', also: ['B'], w: 'A finding that backs up what you think.' },
          { t: 'Dry mouth, HR 108, BP 98/54', b: 'A', also: ['S'], w: 'This is what you found.' },
          { t: '“I think she is dry and her kidneys are hurt”', b: 'A', w: 'It is your reading of the picture.' },
          { t: '“Can we stop ketorolac?”', b: 'R', w: 'You are asking for a change.' },
          { t: '“Please see her this hour. Fluid?”', b: 'R', w: 'You are asking for something.' },
          { t: 'She likes extra blankets', b: 'X', w: 'Kind to know. Not for this call.' },
          { t: 'Tonsils out as a child', b: 'X', w: 'It does not change today’s plan.' }
        ],
        good: {
          S: 'This is Leo, RN, bed 9. Ms. B made <b>only 60 mL of urine in 3 hours</b>.',
          B: 'Day 2, pancreatitis with vomiting. 80 kilos. On <b>ketorolac 15 mg every 6 hours</b>. CT contrast yesterday. No allergies, full code.',
          A: 'Catheter flushes, scan shows 40 mL. <b>Creatinine 0.9, now 1.7.</b> Dry mouth, HR 108, BP 98/54. I think she is dry and her kidneys are hurt.',
          R: '<b>Can we stop ketorolac?</b> Please see her this hour. Do you want fluid and new labs?'
        },
        bad: { text: 'Bed 9 isn’t peeing much. Can I get some Lasix?', flaws: ['No amount, no hours, no weight', 'Block not checked', 'A diuretic can make a dry patient worse'] },
        back: 'Then: 60 mL ÷ 3 h ÷ 80 kg = <b>0.25 mL/kg/h</b>. Low is under 0.5. Agree when to call again.' }
    ]
  };

  /* ---------- 3) read-back ---------- */
  D.readback = {
    rounds: [
      { tag: 'Teen or ty?', who: 'Provider, bad line', said: '“Ketorolac, fif… milligrams IV, one dose.”', ask: 'What do you say?',
        opts: [
          { t: '“Ketorolac, fifteen milligrams, IV, one dose for his pain. Got it, thank you. Bye.”', why: '“Fifteen” and “fifty” sound the same on a bad line. Also, you hung up without a yes.' },
          { t: '“Ketorolac, K-E-T-O-R-O-L-A-C, IV, once. I missed the dose: <b>one-five</b> or <b>five-zero</b>?”', ok: true, why: 'You did not guess. When you hear the number, read the whole order back and wait for “yes.”' },
          { t: '“I missed the number, so I will look up the usual ketorolac dose and give that.”', why: 'Do not guess an order. Ask, and read it back.' }
        ], tip: '<b>13 to 19 and 30 to 90 are traps.</b> Say “one-five” or “five-zero.”' },
      { tag: 'Sound-alike', who: 'Provider, for a postpartum patient, BP 172/114', said: '“Give hydra…zine, ten milligrams IV.”', ask: 'Which read-back is safest?',
        opts: [
          { t: '“Hydroxyzine, one-zero milligrams, IV push, one dose now. Is that right?”', why: 'That one is for itching and anxiety. It does not lower BP. And the injection is IM only: <b>never give hydroxyzine IV</b>.' },
          { t: '“Hydra-something, one-zero milligrams, IV, one dose now. Is that right?”', why: 'If you are not sure of the name, you do not have an order yet.' },
          { t: '“Hydralazine, H-Y-D-R-<b>A-L-A</b>, one-zero milligrams, IV, for her BP. Is that right?”', ok: true, why: 'Spelling plus the reason catches the mix-up.' }
        ], tip: '<b>Drug and reason must fit.</b> hydr<b>ALA</b>zine = blood pressure. hydr<b>OXY</b>zine = itching, anxiety.' },
      { tag: 'Ten times too much?', who: 'Provider, for a patient new to opioids', said: '“Hydromorphone, five milligrams IV now.”', ask: 'What do you do?',
        opts: [
          { t: 'Say: “I heard <b>five</b>. A usual first dose is one or less. Did you mean <b>zero point five</b>?”', ok: true, why: 'The answer was 0.5 mg. A lost “point” makes the dose ten times bigger.' },
          { t: 'Read back “five milligrams,” get a “yes,” and give it as ordered', why: 'A clean read-back of an unsafe dose is still unsafe.' },
          { t: 'Give 0.5 mg, since that is surely what the provider meant', why: 'You may be right. But you cannot change a dose without an order.' }
        ], tip: 'Say and write <b>0.5</b>, never .5. Write <b>5</b>, never 5.0.' },
      { tag: 'Critical lab', icon: 'flask', who: 'Lab, about your patient', said: '“Critical potassium, six point seven, drawn at 05:10.”', ask: 'What comes first?',
        opts: [
          { t: 'Thank the lab, hang up, and call the provider right away', why: 'Right speed, but wrong number or wrong patient is still possible. Read back first.' },
          { t: 'Write it, then read back name, birth date, test, <b>six point seven</b> and time', ok: true, why: 'Now it is verified. Look at the patient and the monitor. Call the provider now.' },
          { t: 'Wait for the result to show in the chart, then decide', why: 'Critical means now. Do not wait for the screen.' }
        ], tip: 'In one study of 822 lab calls, <b>29 had an error</b> caught by read-back. Chart who, what, when.' }
    ],
    end: '<b>Write it. Read it back. Spell the drug. Say digits one by one. Wait for “yes.”</b>'
  };
  D.verbal = {
    title: 'Is a spoken order okay here?', yes: 'Okay', no: 'Ask to enter it',
    items: [
      { t: 'Code blue: “Epi, one milligram, now.”', y: true, why: 'Emergency. Repeat it out loud, give it, call out “given.”' },
      { t: 'Provider is gowned, placing a line', y: true, why: 'Hands are sterile. Repeat it back. It is entered after.' },
      { t: 'Provider sits next to you, no rush', y: false, why: 'A computer is right there. Typing is safer.' },
      { t: 'New chemotherapy dose by phone', y: false, why: 'Many policies allow only “hold” or “stop” by voice.' }
    ],
    foot: 'Policy and state rules say who may take a spoken order and how fast it must be signed.'
  };

  /* ---------- 4) handoff ---------- */
  D.sbroom = {
    spots: [
      { id: 'band', label: 'Name and allergy band', said: 'Mr. J, 61. Penicillin allergy, throat swelling.', see: 'wristband reads allergy none', bad: true, fix: '<b>Mismatch.</b> Ask him and check the chart. Correct the band now, before the next dose.' },
      { id: 'o2', label: 'Oxygen', said: 'Four liters by nasal cannula, SpO₂ 95.', see: 'flowmeter ball at 1 liter per minute', bad: true, fix: '<b>Mismatch: 1 L.</b> His SpO₂ is 90 now. Look at him, set the ordered flow, recheck. Tell the provider if he does not come up.' },
      { id: 'belly', label: 'Belly dressing', said: 'Small old stain, outlined at 16:00.', see: 'small stain inside the outline marked at 16:00', fix: '<b>Match.</b> The stain is still inside the line.' },
      { id: 'urine', label: 'Urine', said: 'Catheter draining, clear yellow.', see: 'urine bag filling with yellow urine, tubing open', fix: '<b>Match.</b> No loops, bag below the bladder.' },
      { id: 'heels', label: 'Heels and skin', said: 'Heels are floating. Skin is intact.', see: 'pillow under the calf, heel hangs free', fix: '<b>Match.</b> Look under devices too, together.' },
      { id: 'neck', label: 'Neck line dressing', said: 'Central line dressing changed yesterday.', see: 'dressing label reads changed 3/2', bad: true, fix: '<b>Mismatch.</b> Today is 3/11. The label says 3/2: 9 days. Clear dressings are due by day 7, or sooner per policy. Change it.' },
      { id: 'pump', label: 'Pump', said: 'Norepinephrine at 5. MAP goal 65 to 75.', see: 'pump reads norepinephrine 15 micrograms per minute, running', bad: true, fix: '<b>Mismatch: 15.</b> His MAP is 92. Do not just spin it down. Check order, bag and line together. Ask who raised it, when and why. Then titrate per order and recheck BP. If he really needed 15, call surgery.' },
      { id: 'pig', label: 'Antibiotic line', said: 'Antibiotic has been running since 18:00.', see: 'antibiotic bag full, roller clamp shut', bad: true, fix: '<b>Mismatch.</b> The clamp is shut and the bag is full. The dose is late. And hold on: is it safe with his penicillin allergy? Check first.' },
      { id: 'alarm', label: 'Monitor alarms', said: 'Alarms are on, limits are set.', see: 'monitor shows alarms off, SpO2 90', bad: true, fix: '<b>Mismatch.</b> Nobody would hear him drop. Turn alarms on. Set limits for <i>him</i>, per policy.' },
      { id: 'rails', label: 'Safety and restraints', said: 'No restraints. Top two rails up, bed low.', see: 'top rail up, lower rail down, call light at hand, bed low', fix: '<b>Match.</b> All four rails up to keep him in bed is a restraint. If he had restraints: check the order, skin, pulses and need.' }
    ],
    end: '<b>All ten checked.</b> Report from the hallway would have missed six. Fix them before the first nurse leaves.'
  };
  D.ipass = {
    title: 'Give the report in order: I-PASS', letters: true,
    tabs: [
      { k: 'I', label: 'Illness', head: 'Illness severity', say: 'He is a watcher.', rows: [['gauge', 'Stable, <b>watcher</b> or unstable. Say it first.']] },
      { k: 'P', label: 'Patient', head: 'Patient summary', say: 'Mr. J, 61. Day 1 after bowel surgery. On norepinephrine for low BP.', rows: [['user', 'Why he is here, what happened, the plan.']] },
      { k: 'A', label: 'Actions', head: 'Action list', say: 'Lactate at 20:00. Wean norepinephrine for MAP 65 to 75.', rows: [['list', 'What to do, when, and who owns it.']] },
      { k: 'S', label: 'What if', head: 'Situation awareness and plan B', say: 'If norepinephrine goes over 10, call surgery. He may be leaking.', rows: [['warn', 'What could go wrong. What to do then.']] },
      { k: 'S', label: 'Say back', head: 'Synthesis by receiver', say: 'So: a watcher, lactate at 20:00, over 10 I call surgery. Which drain is newest?', rows: [['sbtalk', 'The <b>new</b> nurse sums up and asks.']] }
    ],
    foot: 'In 9 pediatric residency programs, medical errors fell 23% with I-PASS (NEJM 2014, resident handoffs). Use the tool your unit uses.'
  };
  D.other = {
    title: 'Other handoffs, in brief',
    tabs: [
      { icon: 'sbmove', label: 'Transport', head: 'Leaving the unit', rows: [['check', '<b>Call ahead.</b> Are they ready? Is the trip still worth it?'], ['sbteam', '<b>Two people at least.</b> Same monitoring as in the ICU.'], ['tank', '<b>Oxygen, battery, drugs, airway bag:</b> enough for the trip and a delay.']] },
      { icon: 'scalpel', label: 'From OR', head: 'OR to ICU', rows: [['pump', '<b>Connect first, then talk.</b> Monitor, vent, drips on.'], ['sbteam', '<b>One voice at a time.</b> Surgeon, anesthesia, then you ask.'], ['blood', '<b>Get:</b> procedure, blood loss, fluids, airway, last drugs, worries.']] },
      { icon: 'bolt', label: 'Rapid resp.', head: 'When the team walks in', rows: [['clock', '<b>10 seconds first:</b> who, what changed, when.'], ['user', '<b>Stay.</b> You know this patient best.'], ['sbpen', '<b>Someone writes</b> times and doses.']], say: 'Mr. J, day 1 after surgery. SpO₂ fell to 82 five minutes ago. He was 95.' },
      { icon: 'sbteam', label: 'Family', head: 'Family update', rows: [['check', '<b>Check who may get news.</b> Use the privacy code or contact list.'], ['sbtalk', '<b>Plain words:</b> what changed, what we do, when you hear more.'], ['hand', '<b>No guessing.</b> New diagnosis or odds: the provider tells them.']], say: 'His oxygen dropped. The team is with him now. I will call you by 9.' }
    ]
  };

  /* ---------- 5) speaking up ---------- */
  D.sbladder = {
    scene: '<b>Dr. Lane is about to place a central line.</b> You saw the glove touch the bed rail.',
    rungs: [
      { k: '1', label: 'Ask. First try', say: 'Dr. Lane, did your glove touch the rail?', note: 'A question lets people fix it with no shame.' },
      { k: 'C', label: 'Concerned. Second try', say: 'I am concerned. Your glove touched the rail.', note: '<b>Two-challenge rule:</b> ignored once? Say it again, with the fact.' },
      { k: 'U', label: 'Uncomfortable', say: 'I am uncomfortable going on. Here are new gloves.', note: 'Offer the fix. Make “yes” easy.' },
      { k: 'S', label: 'Safety issue', say: 'This is a safety issue. Please stop.', note: 'A trained team stops at these words.' },
      { k: 'STOP', label: 'Get help', say: 'We are stopping. I am calling the charge nurse now.', note: 'Tell the whole team that you are asking for help. That is the chain of command.' }
    ],
    now: '<b>Harm about to happen?</b> Skip the rungs. Say “STOP” first.',
    chain: [{ icon: 'user', label: 'You' }, { icon: 'sbteam', label: 'Charge nurse' }, { icon: 'phone', label: 'Supervisor, attending' }, { icon: 'home', label: 'Chief, on-call leader' }],
    chainNote: 'Your policy sets the order. <b>Patient getting worse? Rapid response at any step.</b>'
  };
  D.speak = {
    rounds: [
      { tag: 'Risky order', icon: 'user', who: 'Resident, in a hurry', said: '“Potassium is 2.9. Just push 20 of KCl IV.”', ask: 'Your words?',
        opts: [
          { t: '“I will push it slowly over 5 minutes and watch the monitor.”', why: 'IV potassium is never pushed. It can stop the heart.' },
          { t: '“I can’t push potassium. It can stop the heart. Please order an infusion.”', ok: true, why: 'Clear no, clear reason, clear fix.' },
          { t: '“Could you ask another nurse? I would rather not do that one.”', why: 'You are safe, the patient is not.' }
        ] },
      { tag: 'Skipped step', icon: 'user', who: 'Surgeon, bedside procedure', said: '“We all know him. Skip the time-out.”', ask: 'Your words?',
        opts: [
          { t: '“I’m concerned. We need the time-out. It takes 30 seconds. His name is…”', ok: true, why: 'You name the worry and start the fix yourself.' },
          { t: '“Okay. I will chart that the time-out was not done.”', why: 'Charting does not protect him now.' },
          { t: '“You never follow the rules, and everybody here knows it.”', why: 'Talk about the patient, not the person.' }
        ] },
      { tag: 'You are told', icon: 'user', who: 'Nursing assistant, to you', said: '“I’m uncomfortable. He was talking an hour ago.”', ask: 'What do you do?',
        opts: [
          { t: 'Thank her, and plan to see him right after your charting', why: '“Uncomfortable” is a signal word. It means now.' },
          { t: 'Tell her that the nurse decides what counts as a change', why: 'She will not speak up next time.' },
          { t: 'Stop, go with her now, and thank her for speaking up', ok: true, why: 'He needs a check now. And you just made the next warning easier.' }
        ] }
    ],
    end: '<b>Fact. Worry. Fix.</b> Keep it about the patient. Keep your voice low.'
  };
  D.chart = {
    title: 'What goes in the chart?', yes: 'Chart it', no: 'Leave out',
    items: [
      { t: '“22:05 Dr. Hall called. Told: RR 32, SpO₂ 90% on 6 L.”', y: true, why: 'Time, name, numbers.' },
      { t: '“Dr. Hall was lazy and rude.”', y: false, why: 'Opinion. Report behavior through your leader.' },
      { t: '“22:10 No new orders. Charge nurse told.”', y: true, why: 'The answer you got, and your next step.' },
      { t: '“Incident report filed.”', y: false, why: 'File it. Do not mention it in the chart. Check your policy.' }
    ],
    foot: '“Provider aware” alone is weak. Write what you said, what they said, what you did next.'
  };

  /* ---------- 6) case ---------- */
  D.case = {
    title: 'Mr. W, 64: pneumonia, first night',
    intro: 'Full code. No allergies. At 20:00: RR 22, SpO₂ 94% on 2 L.',
    start: { hr: 98, sbp: 118, dbp: 66, spo2: 94, rr: 22 },
    steps: [
      { label: 'Look first', vitals: { hr: 118, sbp: 104, dbp: 58, spo2: 90, rr: 32 }, ask: 'What do you do first?',
        cue: '<b>22:00.</b> He now needs 6 L. The assistant says: “He looks different.”',
        options: [
          { text: 'Call the provider from the desk with these numbers', why: 'You have not seen him. The first question will be “How does he look?”' },
          { text: 'Go to him: sit him up, listen, full vitals, open the chart', ok: true, why: 'He speaks in 3-word sentences and uses his neck muscles. Now you can call. <b>In many hospitals, RR over 28 or your own worry is already enough for rapid response.</b> You do not have to wait for drowsy.' },
          { text: 'Turn the oxygen up more and look again at midnight', why: 'More oxygen hides the trend. He is working harder.' }
        ] },
      { label: 'First line', vitals: { hr: 118, sbp: 104, dbp: 58, spo2: 90, rr: 32 }, ask: 'How do you open the call?',
        cue: '<b>22:05.</b> Dr. Hall picks up.',
        options: [
          { text: '“Mr. W, bed 3: oxygen went from 2 to 6 liters in 2 hours. RR is 32.”', ok: true, why: 'The change, the time, the number. Then B, A and R.' },
          { text: '“Mr. W, bed 3: he is 64 and came in tonight from the ED with a cough.”', why: 'That is background. Start with what is wrong now.' },
          { text: '“Mr. W, bed 3: I am sorry to call so late, but he looks a bit off.”', why: 'No numbers. No urgency.' }
        ] },
      { label: 'Brushed off', vitals: { hr: 120, sbp: 104, dbp: 58, spo2: 90, rr: 32 }, ask: 'What do you say?',
        cue: '<b>Dr. Hall:</b> “He’s just anxious. <b>Just watch him.</b>”',
        options: [
          { text: '“Okay, I will watch him.” Then chart “provider aware.”', why: 'Nothing changed for Mr. W. That note does not help him.' },
          { text: '“Could he have a little lorazepam, then, for the anxiety?”', why: 'Fast breathing with low oxygen is not anxiety until proven. A sedative can stop his drive to breathe.' },
          { text: '“I’m concerned. He tripled his oxygen in 2 hours. Please see him now.”', ok: true, why: 'Second try, with a fact and a clear ask. Still worried? You may call rapid response now, per your policy.' }
        ] },
      { label: 'Climb', vitals: { hr: 130, sbp: 92, dbp: 50, spo2: 86, rr: 38 }, ask: 'What now?',
        cue: '<b>22:12.</b> “I’ll come in an hour.” Mr. W is now <b>drowsy</b>.',
        options: [
          { text: 'Call rapid response, tell the charge nurse, stay with him', ok: true, why: 'Drowsy with RR 38 means he is tiring. You need no one’s permission.' },
          { text: 'Page Dr. Hall again and wait for the call back', why: 'You tried twice. He has no time for a third.' },
          { text: 'Call the nursing supervisor first, to follow the chain', why: 'The chain is for disagreement. A crashing patient gets rapid response.' }
        ], after: { hr: 112, sbp: 108, dbp: 60, spo2: 95, rr: 26 } },
      { label: 'Chart it', vitals: { hr: 112, sbp: 108, dbp: 60, spo2: 95, rr: 26 }, ask: 'Which note do you write?',
        cue: '<b>22:40.</b> The team put him on high-flow oxygen. He is awake and moving to a higher level of care.',
        options: [
          { text: '“Dr. Hall refused to come and put the patient at risk. RRT saved him.”', why: 'Blame and opinion. Send that worry through the event report.' },
          { text: '“22:05 told Dr. Hall RR 32, 6 L. 22:12 drowsy, SpO₂ 86%, RRT called.”', ok: true, why: 'Times, names, numbers, actions. Then call his family with a plain update.' },
          { text: '“Patient had a change in condition. Provider aware. RRT at bedside.”', why: 'Aware of what, and when? Too thin.' }
        ] }
    ],
    summary: '<b>See him. Lead with the change. Say it twice. Then go around.</b> “Just watch him” is an answer to your call, not the end of your job.'
  };

  /* ---------- 7) exam + quiz ---------- */
  var TP = {
    col: 'Collaboration', adv: 'Advocacy/Moral Agency', car: 'Caring Practices', sys: 'Systems Thinking',
    em: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    med: 'medications (e.g., safe administration, monitoring, polypharmacy)', tr: 'intrahospital transport', fam: 'Provide patient and family-centered care', al: 'Manage device alarms based on change in patient condition'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Professional Caring & Ethical Practice', icon: 'hand', items: [TP.adv, TP.car, TP.col, TP.sys] },
      { label: 'Nursing actions', icon: 'check', items: [TP.em, TP.al, TP.fam, TP.tr, TP.med] }
    ],
    source: 'This is a supporting skill, not a numbered test-plan item: it shows up inside questions on the topics above. Professional Caring & Ethical Practice is 20% of the exam and follows the AACN Synergy Model. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'SBAR', plan: [TP.col],
      q: 'A nurse calls about a patient with chest tube output that rose from 40 to 220 mL in the last hour. Which statement is the “R” of SBAR?',
      options: ['“He had heart surgery 6 hours ago.”', '“His chest tube put out 220 mL this hour.”', '“I think he is bleeding.”', '“Please come now. May I send a CBC?”'], answer: 3,
      why: 'R is what you want done. Surgery is background, the output is the situation, and “I think he is bleeding” is the assessment.' },
    { tag: 'Before the call', plan: [TP.col, TP.em],
      q: 'A stable patient’s monitor shows a new HR of 128. The nurse is at the desk. What should the nurse do before calling the provider?',
      options: ['Assess the patient and get a full set of vital signs', 'Ask the charge nurse to make the call', 'Print the last 24 hours of notes', 'Wait 30 minutes to see if the rate settles on its own'], answer: 0,
      why: 'A quick look at the patient tells you if it is real, how urgent it is and what to ask for. If the patient is crashing, call for help first.' },
    { tag: 'Read-back', plan: [TP.med, TP.col],
      q: 'By phone, a provider orders a dose that sounds like “fifteen” or “fifty” milligrams. Which response is safest?',
      options: ['Choose the dose that fits the usual range', 'Ask a second nurse what the dose should be', 'Ask “one-five or five-zero?” and read the order back', 'Repeat “fifteen” clearly, end the call and chart it'], answer: 2,
      why: 'Single digits remove the sound-alike problem, and only the prescriber can say which dose is right. Offering both numbers avoids a quick “yes” to the wrong one.' },
    { tag: 'Handoff', plan: [TP.sys, TP.med],
      q: 'At bedside report, the off-going nurse says heparin runs at 12 mL/h. The pump shows 18 mL/h. What should the two nurses do first?',
      options: ['Set the pump to 12 mL/h, as reported', 'Check the pump against the current order together', 'Chart 18 mL/h and tell the provider at rounds', 'Stop report, call the supervisor and file an event report'], answer: 1,
      why: 'Either the report or the pump may be wrong. The order decides. Then fix the rate, assess for bleeding, tell the provider as needed and report the event.' },
    { tag: 'Speaking up', plan: [TP.adv, TP.col],
      q: 'A nurse asks a physician about a missed allergy. The physician says, “It’s fine,” and reaches for the drug. The patient had anaphylaxis to it. What should the nurse do next?',
      options: ['Say “This is a safety issue. Please stop.”', 'Let the physician give it, since it is the physician’s choice', 'Get the manager from the office', 'Prepare epinephrine and watch closely'], answer: 0,
      why: 'Say it a second time, clearly, before harm occurs. If it is still ignored, stop the process and get help. Leaving the room or preparing for the reaction does not prevent it.' },
    { tag: 'Chain of command', plan: [TP.adv, TP.sys],
      q: 'A provider twice declines to see a patient with slowly falling urine output. The patient is stable, but the nurse is still worried. What is the best next step?',
      options: ['Call the family and ask them to demand a visit', 'Chart “provider aware” and check again next shift', 'Give a fluid bolus and report it afterward', 'Go to the charge nurse, then up the chain'], answer: 3,
      why: 'Two tries without a safe answer means the chain of command. The bolus needs an order or protocol. “Provider aware” leaves the problem unsolved.' },
    { tag: 'Rapid response', plan: [TP.em, TP.adv],
      q: 'The provider says, “Just watch her.” Ten minutes later she is hard to wake, RR 8, SpO₂ 84%. What is the priority?',
      options: ['Call the same provider a third time', 'Support her breathing and call rapid response', 'Ask the supervisor for permission to escalate', 'Finish charting the first call'], answer: 1,
      why: 'She is failing now. Open the airway, support breathing and activate rapid response. No permission is needed, and the chain of command can wait.' },
    { tag: 'Family', plan: [TP.car, TP.fam],
      q: 'A listed family contact calls right after the patient was moved to a ventilator. The nurse has 1 minute. Which update is best?',
      options: ['“I can’t say anything. Please call the doctor tomorrow.”', '“He is on assist-control with a PEEP of 10 and an FiO₂ of 60%, and his gas is pending.”', '“He needs a breathing machine now. The team is with him. We will call within the hour.”', '“Don’t worry. He is going to be just fine.”'], answer: 2,
      why: 'Plain words, what happened, and when they will hear more. Avoid jargon, silence and promises you cannot keep.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Agency for Healthcare Research and Quality. TeamSTEPPS 3.0 curriculum: SBAR, I-PASS and Handoff tools (Communication); Two-Challenge Rule and CUS (Mutual Support). https://www.ahrq.gov/teamstepps-program/index.html',
      'Agency for Healthcare Research and Quality. Strategy 3: Nurse Bedside Shift Report. Guide to Patient and Family Engagement in Hospital Quality and Safety. https://www.ahrq.gov/patient-safety/patients-families/engagingfamilies/strategy3/index.html',
      'Institute for Healthcare Improvement. SBAR Tool: Situation-Background-Assessment-Recommendation. https://www.ihi.org',
      'Starmer AJ, Spector ND, Srivastava R, et al. Changes in medical errors after implementation of a handoff program. N Engl J Med. 2014;371(19):1803-1812. PMID 25372088.',
      'Joint Commission. National Performance Goals for hospitals, effective January 1, 2026 (replaced the National Patient Safety Goals chapter; includes critical results and handoff communication).',
      'Pennsylvania Patient Safety Authority. Improving the safety of telephone or verbal orders. PA PSRS Patient Saf Advis. 2006;3(2). https://patientsafety.pa.gov/ADVISORIES/Pages/200606_01b.aspx',
      'National Coordinating Council for Medication Error Reporting and Prevention. Recommendations to reduce medication errors associated with verbal medication orders and prescriptions. https://www.nccmerp.org/recommendations-reduce-medication-errors-associated-verbal-medication-orders-and-prescriptions',
      'Centers for Medicare & Medicaid Services. Condition of participation: medical record services. 42 CFR 482.24.',
      'Institute for Safe Medication Practices. Look-alike drug names with recommended tall man (mixed case) letters.',
      'Hydroxyzine hydrochloride injection, prescribing information (intramuscular use only). American Regent.',
      'Hydromorphone hydrochloride injection (Dilaudid), prescribing information. Fresenius Kabi. DailyMed.',
      'ACOG Committee Opinion No. 767: emergent therapy for acute-onset, severe hypertension during pregnancy and the postpartum period. Obstet Gynecol. 2019;133(2):e174-e180. PMID 30575639.',
      'Bress AP, Anderson TS, Flack JM, et al. The management of elevated blood pressure in the acute care setting: a scientific statement from the American Heart Association. Hypertension. 2024;81:e94-e106. doi:10.1161/HYP.0000000000000238',
      'Agency for Healthcare Research and Quality, PSNet. Rapid Response Systems (primer). https://psnet.ahrq.gov/primer/rapid-response-systems',
      'Joint Commission. Standards FAQ on side rails and restraint (Provision of Care). https://www.jointcommission.org/standards/standard-faqs/nursing-care-center/provision-of-care-treatment-and-services-pc/000001668',
      'Barenfanger J, Sautter RL, Lang DL, et al. Improving patient safety by repeating (read-back) telephone reports of critical information. Am J Clin Pathol. 2004;121(6):801-803.',
      'Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Crit Care Med. 2026. doi:10.1097/CCM.0000000000007075',
      'Nouh A, Amin-Hanjani S, Furie KL, et al. Identifying best practices to improve evaluation and management of in-hospital stroke: a scientific statement from the American Heart Association. Stroke. 2022;53(4):e165-e175. doi:10.1161/STR.0000000000000402',
      'Warren J, Fromm RE Jr, Orr RA, Rotello LC, Horst HM. Guidelines for the inter- and intrahospital transport of critically ill patients. Crit Care Med. 2004;32(1):256-262.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'Checked for this page: all sources only through abstracts and search extracts. No full text could be opened, and the Core Curriculum was not reopened. The “before you call” list, the OR handoff and the family update are common teaching. Sources differ: some put vital signs under Situation, some under Assessment, so the game takes both. Rapid response numbers differ too: some hospitals use RR over 28, some over 30. Rules on spoken orders, chain of command and event reports come from sample hospital policies: yours may differ. Drug doses belong to fictional orders and are not dosing advice.',
    disclaimer: 'For education only. Patients, staff and orders are fictional. Always follow provider orders, your hospital’s policies on verbal orders, handoff and chain of command, your state’s rules and your scope of practice.'
  };

  window.SHOCK_DATA = D;
})();
