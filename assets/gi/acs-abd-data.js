/*
 * Abdominal compartment syndrome — STANDARD-format lesson (Gastrointestinal 3a). Page data for ShockUI + CardioUI (meds) + LessonUI (points, redflags, case)
 * + GiUI (belly, iapcheck, bladlab; formats at the top of assets/gi/gi.js).
 *
 * SOURCES. [F] = full text opened, relevant sections read (figures not viewed). [S] = abstract, guideline page or search summary ONLY.
 *  [F] Kirkpatrick 2013 (PMC3680657), WSACS consensus: normal IAP in critically ill adults 5-7 mmHg; IAH = 12 or more, sustained or repeated; grade I 12-15, II 16-20, III 21-25, IV above 25; ACS = sustained above 20
 *      (with or without APP under 60) + new organ dysfunction; bladder, at most 25 mL sterile saline, mmHg, end-expiration, supine, no abdominal muscle contraction, zero at the midaxillary line; the hands cannot
 *      judge IAP; APP = MAP - IAP and NO recommendation on using APP, diuretics, dialysis or albumin to treat. Recommended: measure when a risk factor is present, protocolized monitoring, decompressive laparotomy for overt ACS,
 *      negative-pressure dressing, early closure. Suggested: treat pain and anxiety, brief paralysis, body position, NG / rectal tube, neostigmine for colonic ileus not helped by simple steps, no positive balance after
 *      resuscitation, drain fluid by catheter if possible. Risk groups: tight wall (surgery, trauma, burns, prone), full gut, full abdomen (pancreatitis, blood, ascites), leak and fluids (acidosis, cold, polytransfusion).
 *      Open abdomen risks: fistula, fixation, recurrent ACS. Mortality after decompression up to 50%.
 *  [F] AACN blog, Fitzpatrick 2024: level at the iliac crest, midaxillary line; keep the position consistent; not with bladder injury or surgery; open abdomen: watch bleeding (suction), keep measuring IAP (the dressing itself can become too
 *      tight), amount and look of drainage, protect skin, early nutrition, fluid / electrolyte / protein loss with fistula; closure best within the first week.
 *  [S] Is 2013 still current? A 2024 survey (Nasa, World J Emerg Surg) and a consensus process on new definitions are under way; no replacement found by December 2026.
 *  [S] Wait 30-60 s after instilling; larger volumes read falsely high; head up 30 degrees adds about 4 mmHg (Cheatham 2009: +3.7; 45 degrees not tested there); 30 and 45 degrees add about 4 and 9
 *      (De Keulenaer 2009 review); repeat every 4-6 h (WSACS-linked protocol).
 *  [S] Urine falls from about 15 mmHg, may stop near 30; CVP and PAWP read falsely high; decompression can cause low BP or cardiac arrest (washout, sudden vessel relaxation); IAH can raise ICP (blocked venous return from the head).
 *  [S] Open abdomen, sudden or increased bleeding in dressing, tubing or canister: turn suction off at once, act to stop the bleeding, call the physician (KCI ABThera instructions, 2011). "Leave dressing in place": from the V.A.C. GranuFoam
 *      instructions, same maker, not the ABThera sheet. Suction off for more than 2 hours: the dressing has to be changed (ABThera).
 *  [S] Neostigmine 2 mg IV over 3-5 min (AHRQ PSNet case review); some experts start with 1 mg to lower the risk of a slow heart (Medscape); monitor on, atropine at the bedside; not with obstruction, perforation, bradycardia, low BP, active asthma. Glycopyrrolate or atropine for slow heart: practice reviews, no formal guideline read.
 *  From live pages, same numbers: cisatracurium 0.15-0.2 mg/kg, then 1-3 mcg/kg/min (ards-data.js).
 *  Arithmetic: 10 cm of water / 1.36 = 7.4 mmHg (transducer 10 cm too low reads about +7).
 *  Teaching examples (no source): +5 for too much saline, +5 for reading at inspiration, the true 14 in the lab, the drawing itself.
 * PATIENTS (fictional). MAP = (SBP + 2 x DBP) / 3. APP = MAP - IAP.
 *   Bedside: Mr. K, 46, he, 92/56 (MAP 68), IAP 24, APP 44. Ms. V, 34, she, burn, 112/64 (MAP 80), IAP 17, APP 63. Mr. L, 61, he, open abdomen, 106/61 (MAP 76), IAP 10, APP 66.
 *   Mini case: Mrs. O, 52, she: 96/54 (MAP 68), 23 at 30 degrees -> 19 flat, APP 49; later 88/52 (MAP 64), IAP 26, APP 38; after surgery 108/63 (MAP 78), IAP 11, APP 67.
 */
(function () {
  'use strict';
  var D = {}, VENT = '../pulmonary/mechanical-ventilation-complications.html';

  D.backnav = {
    back: { label: 'Gastrointestinal', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '3a. Abdominal compartment syndrome' }],
    end: 'Done with abdominal compartment syndrome?',
    next: { pre: 'Next', label: 'Acute abdominal trauma', href: 'acute-abdominal-trauma.html' },
    endLinks: [
      { label: 'Related: Ventilator problems', href: VENT, icon: 'lungs' },
      { label: 'Related: Hypovolemic shock', href: '../shock/hypovolemic.html', icon: 'drop' },
      { label: 'Skill: Arterial line and CVP', href: '../skills/arterial-line-cvp.html', icon: 'gauge' }
    ]
  };

  D.page = {
    title: 'Abdominal Compartment Syndrome',
    lead: 'A tight belly squeezes lungs, heart and kidneys. You find it with a number.',
    eyebrow: 'CCRN test plan · Gastrointestinal 3a',
    format: { type: 'standard', min: 20 },
    hero: ['#3a1d0b', '#8a4312', '#e8772e'],
    chips: ['Tense belly', 'Urine ▼', 'Peak pressure ▲', 'Above 20 + new organ trouble'],
    sections: [
      { id: 'belly', nav: 'The squeeze', title: 'The key picture: pressure in the belly', sub: 'Slide it. Then tap an organ.', components: ['belly'] },
      { id: 'check', nav: 'The number', title: 'High pressure, or the syndrome?', components: ['iapcheck'] },
      { id: 'lab', nav: 'Bladder lab', title: 'Bladder pressure lab', sub: 'Tap the steps in order. Then spoil it.', components: ['bladlab'] },
      { id: 'risk', nav: 'Who?', title: 'Who gets it?', sub: 'One of these in your patient? Ask to measure.', components: ['points'] },
      { id: 'ladder', nav: 'Treat', title: 'The treatment ladder', sub: 'Surgery does not wait for step 1 to 4 if organs are failing.', components: ['steps'] },
      { id: 'meds', nav: 'Meds', title: 'Medication and action cards', sub: 'Typical adult doses. Always per order and protocol.', components: ['meds'] },
      { id: 'open', nav: 'Open belly', title: 'The open abdomen: your job', components: ['points@open'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Switch patients, then tap the numbered chips.', components: ['bedside'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: 8 liters later', sub: 'Five decisions. A wrong choice is not applied.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    acs: 'Abdominal compartment syndrome', iap: 'intra-abdominal pressure monitoring', drains: 'gastrointestinal drains',
    lytes: 'Manage patient fluid and electrolyte balance', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Gastrointestinal', icon: 'belly', items: ['a. ' + TP.acs] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.iap, TP.drains] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.belly = {
    start: 22,
    levels: [
      { min: 5, tag: 'Under 12', sev: 'normal', text: '5 to 7 is usual in ICU patients. Room for everyone.' },
      { min: 12, tag: 'Grade I: 12–15', sev: 'mild', text: 'Hypertension of the belly has started. Tell the team, start the easy steps, repeat it every 4 to 6 hours.' },
      { min: 16, tag: 'Grade II: 16–20', sev: 'moderate', text: 'Organs begin to feel it. Step up the ladder.' },
      { min: 21, tag: 'Grade III: 21–25', sev: 'severe', text: '<b>Stays above 20 + a new failing organ = compartment syndrome.</b>' },
      { min: 26, tag: 'Grade IV: above 25', sev: 'critical', text: '<b>Any new organ trouble: surgeon at the bedside now.</b>' }
    ],
    organs: [
      { id: 'lungs', label: 'Lungs', icon: 'lungs', say: ['Full breaths', 'A bit stiff', 'Peak, plateau ▲', 'Hard to fill', 'Crushed'], why: 'The diaphragm is pushed up. On the ventilator: <b>peak and plateau pressure rise</b>, or breaths get smaller, SpO₂ falls. More in <a href="' + VENT + '">Ventilator problems</a>.' },
      { id: 'heart', label: 'Heart', icon: 'heart', say: ['Fills well', 'Fills well', 'Output ▼', 'BP ▼', 'Shock'], why: 'Less blood comes back to it, and it pushes against squeezed vessels. Output falls.' },
      { id: 'vein', label: 'Big vein', icon: 'vessel', say: ['Open', 'Narrow', 'CVP lies ▲', 'CVP lies ▲', 'Flat'], why: '<b>CVP and wedge look high, but the heart is empty.</b> The belly pushes on the chest, and the sensor feels that push. Don’t treat the CVP number alone.' },
      { id: 'kidney', label: 'Kidneys', icon: 'kidney', say: ['Urine OK', 'Watch urine', 'Urine ▼', 'Few drops', 'May stop'], why: 'Squeezed veins and less blood flow. <b>Falling urine is often the first sign</b> you see. More fluid alone may not fix it.' },
      { id: 'gut', label: 'Gut', icon: 'gi', say: ['Pink', 'Swelling', 'Less flow', 'Starved', 'May die'], why: 'Less blood reaches the bowel. It swells, and that raises the pressure again: a circle.' },
      { id: 'brain', label: 'Brain', icon: 'brain', say: ['Drains well', 'Drains well', 'ICP may ▲', 'ICP may ▲', 'ICP may ▲'], why: 'High chest pressure slows the blood leaving the head. In a head injury: <b>ICP up for no clear reason? Think belly.</b>' }
    ],
    note: 'A sketch, not a scale: each patient reacts at a different pressure.'
  };

  /* ---------- 2) the number ---------- */
  D.iapcheck = {
    presets: [
      { label: 'Ms. V', v: { map: 80, iap: 17, stay: true, organ: false } },
      { label: 'Mr. K', v: { map: 68, iap: 24, stay: true, organ: true } },
      { label: 'One high number', v: { map: 76, iap: 22, stay: false, organ: false } }
    ],
    text: {
      ok: '<b>Not high.</b> Risk still there? Measure again, often every 4 to 6 hours, per protocol.',
      once: '<b>One number is not a diagnosis.</b> Check flat, quiet, end-expiration, and repeat. Organs failing? Call now, don’t wait.',
      iah: '<b>Intra-abdominal hypertension.</b> Not the syndrome. Start the ladder, keep measuring, watch urine and ventilator.',
      high: '<b>Very high, organs still coping.</b> Tell the team and surgery now. Check urine, lactate, ventilator every hour.',
      acs: '<b>Abdominal compartment syndrome.</b> Above 20, it stays, and an organ is newly failing. Emergency: call the surgeon.'
    },
    app: { lo: 60, low: 'Under 60: low flow to the belly organs is likely.', fine: '60 or more: flow is more likely enough.' },
    note: 'APP = abdominal perfusion pressure. It helps you explain the problem. The 2013 guideline does <b>not</b> recommend it as a treatment target.'
  };

  /* ---------- 3) bladder pressure lab ---------- */
  D.bladlab = {
    base: 14,
    show: ['fill', 'read', 'flat', 'open', 'zero', 'wait', 'clamp'],
    steps: [
      { id: 'flat', label: 'Lay flat', icon: 'bed', do: 'Head down to 0 degrees, if safe. Can’t go flat? Same angle every time, and write it down.', early: 'The position changes the number. Fix it first.' },
      { id: 'zero', label: 'Level and zero', icon: 'level', do: 'At the <b>top of the hip bone, middle of the side</b>. Not at the heart.', early: 'Level only counts once the patient is in the final position.' },
      { id: 'clamp', label: 'Clamp the catheter', icon: 'clamp', do: 'Below the port, so the saline stays in the bladder.', early: 'Get the patient flat and the transducer level first.' },
      { id: 'fill', label: 'Saline, 25 mL or less', icon: 'syringe', do: 'Sterile, clean port, slowly. Not cold: that can make the bladder cramp.', early: 'Flat, level, and a closed clamp first. Or it runs into the bag.' },
      { id: 'wait', label: 'Wait 30–60 s', icon: 'clock', do: 'The bladder muscle relaxes. No talking, coughing or straining.', early: 'There is nothing to settle yet.' },
      { id: 'read', label: 'Read: end of breath out', icon: 'gauge', do: 'The low, flat part between breaths: <b>14 mmHg</b>.', early: 'The line has to be ready and quiet first.' },
      { id: 'open', label: 'Open the clamp', icon: 'droplets', do: '<b>Subtract the saline</b> from the urine count. Head of bed back up.', early: 'Read the number before you open it.' }
    ],
    done: '<b>Done.</b> Chart: 14 mmHg, flat, 25 mL. Tell the team: “Grade I, repeat in 4 hours.”',
    errs: [
      { id: 'hob', label: 'Head at 30°', add: 4, why: 'The chest leans on the belly: about 4 too high, about 9 at 45°.' },
      { id: 'full', label: 'Too much saline', add: 5, why: 'A stretched bladder pushes back by itself.' },
      { id: 'zero', label: 'Transducer 10 cm low', add: 7, why: '10 cm of water is about 7 mmHg.' },
      { id: 'insp', label: 'Read at breath in', add: 5, why: 'The ventilator breath pushes the diaphragm down.' },
      { id: 'cough', label: 'Coughs, strains', add: null, why: 'Tight belly muscles. Treat pain, wait for quiet, try again.' }
    ],
    clean: '<b>True: 14 mmHg.</b> Tap a mistake and watch the number climb.',
    note: 'Saline and breath sizes are examples; the head-up numbers are study averages. No bladder pressure after bladder injury or surgery. Follow your kit and policy.'
  };

  /* ---------- 4) who ---------- */
  D.points = { items: [
    { icon: 'bandage', label: 'Tight wall', sev: 'severe', text: 'Belly surgery closed under tension, big burns, trauma, prone position.' },
    { icon: 'gi', label: 'Full gut', sev: 'moderate', text: 'Ileus, stomach that won’t empty, swollen colon.' },
    { icon: 'belly', label: 'Full belly', sev: 'critical', text: '<b>Severe pancreatitis</b>, bleeding, ascites, abscess.' },
    { icon: 'droplets', label: 'Flooded', sev: 'critical', text: 'Liters of fluid or many units of blood, sepsis, shock. The gut swells, even with <b>no belly injury</b>.' }
  ] };

  /* ---------- 5) ladder ---------- */
  D.fix = { steps: [
    { icon: 'tube', title: '1. Empty the gut', bullets: ['NG and rectal tube to drain gas and fluid, as ordered', 'Ask: slow or stop feeds for now?'] },
    { icon: 'drop', title: '2. Drain the fluid', bullets: ['Ascites, blood, collections: ultrasound, then a needle or drain by the provider', 'Watch BP while it runs'] },
    { icon: 'belly', title: '3. Relax the wall', bullets: ['Pain and anxiety first, then sedation', 'Less bend at the hips, loosen tight dressings', 'A <b>short</b> paralysis trial, only when deeply sedated and ventilated'] },
    { icon: 'droplets', title: '4. Fluids with care', bullets: ['Small boluses that answer a question', 'After resuscitation: aim for no more positive balance', 'Diuretic or dialysis: a team decision'] },
    { icon: 'scalpel', title: '5. Open the belly', bullets: ['Decompressive laparotomy when the syndrome is there', '<b>BP can crash when the pressure lets go:</b> fluid, blood and pressor ready'], warn: true }
  ] };

  /* ---------- 6) meds and actions ---------- */
  D.meds = {
    labels: { give: 'Do', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'm',
    groups: [{ id: 'm', label: 'Meds' }, { id: 'a', label: 'Tubes and drains' }],
    items: [
      { id: 'sed', group: 'm', name: 'Pain relief, sedation', icon: 'syringe', tag: 'first', dose: 'Fentanyl, propofol or other, per order and to your score goal',
        give: ['A tense, straining patient raises the pressure', 'Pain first, then sedation'], hold: ['BP falls easily here: small steps', 'Opioids slow the gut'] },
      { id: 'cis', group: 'm', name: 'Cisatracurium', icon: 'clamp', tag: 'short trial', dose: '0.15–0.2 mg/kg IV, then 1–3 mcg/kg/min, per protocol',
        give: ['Only ventilated and <b>deeply sedated first</b>', 'Measure bladder pressure before and after'], hold: ['No better? It should stop', 'Train-of-four, eye care, turning'] },
      { id: 'neo', group: 'm', name: 'Neostigmine', icon: 'gi', tag: 'swollen colon', dose: 'Often 2 mg IV over 3–5 minutes (some start with 1 mg), per order, on a monitor',
        give: ['Colon full of gas, tubes didn’t help', 'Bedpan and atropine ready'], hold: ['<b>Slow heart or low BP.</b> Stay in the room', 'Not with a blocked or torn bowel, bradycardia, low BP, active asthma'] },
      { id: 'ngt', group: 'a', name: 'NG and rectal tube', icon: 'tube', tag: 'quick win', dose: 'Suction setting per order',
        give: ['Check that it really drains', 'Record what comes out'], hold: ['Big losses: K⁺ and fluid', 'Rectal tube: not with low platelets or fresh bowel surgery unless ordered'] },
      { id: 'pcd', group: 'a', name: 'Drain through the skin', icon: 'drop', tag: 'fluid', dose: 'Placed by the provider with ultrasound or CT',
        give: ['BP every few minutes at first', 'Color and amount, label the drain'], hold: ['<b>Fresh blood or a falling BP: call</b>'] }
    ]
  };

  /* ---------- 7) open abdomen ---------- */
  D.open = { items: [
    { icon: 'droplets', label: 'Count the loss', sev: 'moderate', text: 'Canister amount and color <b>every hour</b>. Clear or pink fluid carries protein away: count it as output, ask for nutrition early.' },
    { icon: 'warn', label: 'Bright red or green?', sev: 'critical', text: '<b>Sudden or bright red blood: suction off, leave the dressing on, call the surgeon now.</b> Follow your device policy. Green or brown: possible bowel leak, call.' },
    { icon: 'thermo', label: 'Keep warm', sev: 'severe', text: 'A big wet wound loses heat. Warm air, warm fluids. Cold blood does not clot.' },
    { icon: 'bandage', label: 'No blood? Keep the seal', sev: 'moderate', text: '<b>Don’t</b> open, cut or push the dressing down. Leak or alarm: seal it, call surgery. Bowel visible: sterile, saline-moist cover, call.' },
    { icon: 'gauge', label: 'Still measure', sev: 'severe', text: '<b>It can come back</b>, even with an open belly, if the dressing is tight or the gut swells more.' },
    { icon: 'clock', label: 'The goal: close it', sev: 'normal', text: 'Best within the first week. Less swelling helps: watch the balance. Tell the family what they will see.' }
  ] };

  /* ---------- 8) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'LR', mapTarget: 65,
    teaching: 'Hands can’t measure this. A belly may feel soft with a high pressure. <b>Think: tense + less urine + ventilator alarms = measure.</b>',
    extras: [{ key: 'iap', label: 'Bladder', unit: 'mmHg', dec: 0 }, { key: 'uo', label: 'Urine', unit: 'mL/h', dec: 0 }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 125 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 120 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 24, critHi: 32 }, iap: { lo: 0, hi: 11, critHi: 20 }, uo: { lo: 30, hi: 300, critLo: 15 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients.',
    stages: [
      { id: 'k', label: 'Mr. K: tight as a drum', short: 'Mr. K', sub: 'Pancreatitis', sev: 'critical', tag: 'Syndrome',
        vitals: { hr: 126, sbp: 92, dbp: 56, spo2: 89, rr: 26, pleth: 0.45, rhythm: 'sinus', iap: 24, uo: 10 },
        patient: { pallor: 0.5, mental: 4, rr: 26, neck: 0.7, urine: 0.1, conc: 0.8, cyan: 0.25, edema: 0.6, airway: 'ett' },
        info: { story: '46, severe pancreatitis, 9 liters in. Bladder pressure 24, repeated 24. He can’t speak, he only frowns.', plan: 'Surgeon now. NG suction, sedation, no bolus just for the CVP' } },
      { id: 'v', label: 'Ms. V: burn, 14 h in', short: 'Ms. V', sub: 'Early', sev: 'moderate', tag: 'Grade II',
        vitals: { hr: 112, sbp: 112, dbp: 64, spo2: 95, rr: 22, pleth: 0.75, rhythm: 'sinus', iap: 17, uo: 34 },
        patient: { pallor: 0.2, mental: 1, rr: 22, neck: 0, urine: 0.45, edema: 0.7, airway: 'nc' },
        info: { story: '34, burns of 45% of the body. Large fluid needs. No belly injury at all.', plan: 'Repeat every 4 h, per protocol. Review the fluid rate with the team' } },
      { id: 'l', label: 'Mr. L: open abdomen', short: 'Mr. L', sub: 'Day 2', sev: 'mild', tag: 'After surgery',
        vitals: { hr: 96, sbp: 106, dbp: 61, spo2: 96, rr: 18, pleth: 0.8, rhythm: 'sinus', iap: 10, uo: 55 },
        patient: { pallor: 0.3, mental: 4, rr: 18, neck: 0, urine: 0.8, edema: 0.4, airway: 'ett' },
        info: { story: '61, belly opened after a ruptured aorta repair. Suction dressing, 120 mL pink fluid per hour.', plan: 'Keep him warm, count losses, keep measuring, plan closure' } }
    ],
    hotspots: [
      { id: 'face', x: 150, y: 60, ax: 196, ay: 122, icon: 'face', title: 'Face and comfort', short: 'Face', look: ['Pain or fighting the tube tightens the belly'], now: ['Frowns, bites the tube: treat pain', 'Swollen face, thirsty, restless', 'Calm. Ears and hands are cold'] },
      { id: 'air', x: 330, y: 60, ax: 226, ay: 140, icon: 'lungs', title: 'Breathing', short: 'Lungs', look: ['Trend peak and plateau, not one number'], now: ['Peak pressure 28 → 42 in 6 hours. Tube is open', 'Short breaths, can’t lie flat for long', 'Peak pressure 24, steady'] },
      { id: 'neck', x: 470, y: 110, ax: 232, ay: 158, icon: 'neck', title: 'Neck veins', short: 'Neck', look: ['Full veins or high CVP can be a false alarm'], now: ['Full, CVP 18, but the heart is empty on echo', 'Normal', 'Normal'] },
      { id: 'belly', x: 500, y: 200, ax: 310, ay: 206, icon: 'belly', title: 'Belly', short: 'Belly', look: ['Look, touch, then measure'], now: ['Shiny, hard, bigger every hour', 'Only a little full. The number is 17', 'Dressing sealed and soft. No fresh blood'] },
      { id: 'urine', x: 470, y: 300, ax: 380, ay: 262, icon: 'droplets', title: 'Urine', short: 'Urine', look: ['Less than 0.5 mL/kg/h? Flush, then think belly'], now: ['10 mL last hour, dark', '34 mL: just enough, trend it', '55 mL, minus any saline you put in'] }
    ]
  };

  /* ---------- 9) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'lungs', label: 'High-pressure alarm + tense belly', when: 'on a ventilator', sev: 'critical', signs: ['Tube open, no bite, no wheeze, chest not to blame'], do: ['Bladder pressure now', 'Tell respiratory therapy and the team together'] },
      { icon: 'droplets', label: 'Third bolus, still no urine', when: 'big resuscitation', sev: 'severe', signs: ['CVP climbs, BP does not'], do: ['Say: “Can we measure the belly first?”'] },
      { icon: 'scalpel', label: 'BP falls as the belly opens', when: 'at decompression', sev: 'critical', signs: ['MAP drops, EKG changes: acid and K⁺ wash out'], do: ['Fluid, blood, pressor ready before the cut', 'Watch the monitor, not only the wound'] },
      { icon: 'refresh', label: 'Open belly, pressure back up', when: 'any day', sev: 'severe', signs: ['Urine falls again, dressing tight'], do: ['Measure, call surgery', 'The dressing may need to come off: their job'] }
    ]
  };

  /* ---------- 10) mini case ---------- */
  D.case = {
    title: 'Mrs. O, 52',
    intro: 'Severe pancreatitis. On a ventilator, 8 liters of fluid in 24 hours. Bladder pressure this morning: 14.',
    tiles: [{ key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'iap', label: 'Bladder', unit: 'mmHg' }, { key: 'uo', label: 'Urine', unit: 'mL/h' }, { key: 'pk', label: 'Peak', unit: 'cmH₂O' }],
    ranges: { iap: { lo: 0, hi: 11, critHi: 20 }, uo: { lo: 30, hi: 300, critLo: 15 }, pk: { lo: 10, hi: 34, critHi: 40 } },
    start: { hr: 104, sbp: 104, dbp: 62, iap: 14, uo: 40, pk: 26 },
    steps: [
      { label: 'Alarm', cue: 'High-pressure alarm. The tube is open, breath sounds are equal. Her belly looks bigger. What next?', vitals: { hr: 114, sbp: 96, dbp: 54, iap: '?', uo: 18, pk: 35 }, options: [
        { text: 'Raise the alarm limit and check her again soon', why: 'The alarm is telling you something.' },
        { text: 'Press on the belly: if it is soft, all is well', why: 'Hands miss many high pressures.' },
        { text: 'Measure the bladder pressure again right now', ok: true, why: 'Tense belly, less urine, higher peak pressure: get the number.' },
        { text: 'Ask for a bolus, as the urine is so low', why: 'She has had 8 liters. More fluid may swell the gut further.' }] },
      { label: '23?', cue: 'You read 23. Then you see it: the head of the bed is at 30 degrees. What do you do?', vitals: { iap: '23?' }, options: [
        { text: 'Lay her flat, level again, repeat it', ok: true, why: 'Flat and at end-expiration: <b>19</b>. The head-up position had added about 4.' },
        { text: 'Chart 23 and call the surgeon for ACS', why: 'Check the number first. It takes two minutes.' },
        { text: 'Take 10 off for the angle and chart 13', why: 'Never correct in your head. Measure again.' },
        { text: 'Skip it: it can’t be measured in her', why: 'It can. Only the position was wrong.' }] },
      { label: 'CVP 16', cue: 'Bladder 19, MAP 68. CVP is 16, up from 9. Someone says: “She is full, give furosemide.” Your answer?', vitals: { iap: 19 }, options: [
        { text: '“Yes: a CVP of 16 always means too much fluid”', why: 'Not when the belly pushes on the chest.' },
        { text: '“No, she needs 2 liters, because her BP is low”', why: 'That is guessing in the other direction.' },
        { text: '“Let us aim for a CVP of 20 to beat the belly”', why: 'No CVP target fixes this.' },
        { text: '“The belly may push it up. Can we get an echo?”', ok: true, why: 'Right. The echo shows a small, empty heart. The diuretic is not given.' }] },
      { label: 'Ladder', cue: 'Grade II. X-ray: stomach full of air. She grimaces and pushes against the ventilator. Best first steps?', options: [
        { text: 'Start full feeds, to keep her gut working', why: 'Not into a stomach already full of air.' },
        { text: 'NG to suction, and treat pain and sedation', ok: true, why: 'Empty the gut, relax the wall. 600 mL and a lot of air come out: bladder pressure 16.' },
        { text: 'Paralyze her now, and sort out sedation later', why: 'Never paralyze someone who may be awake.' },
        { text: 'Turn her prone, so that the lungs can open', why: 'Lying on a tight belly can raise the pressure.' }], after: { hr: 106, sbp: 102, dbp: 60, iap: 16, uo: 28, pk: 30 } },
      { label: '6 h later', cue: 'Flat, quiet, end-expiration: 26. Repeated: 26. Urine 5 mL/h. What now?', vitals: { hr: 132, sbp: 88, dbp: 52, iap: 26, uo: 5, pk: 44 }, options: [
        { text: 'Repeat it every 4 hours and watch the trend', why: 'The trend is clear. Kidney, lungs and BP are failing.' },
        { text: 'Ask for dialysis first, as the urine has stopped', why: 'It doesn’t release the pressure.' },
        { text: 'Surgeon now. Get blood, fluid and pressor ready', ok: true, why: 'Above 20, it stays, new organ failure: <b>the syndrome</b>. BP can crash when the belly opens.' },
        { text: 'Sit her up at 45 degrees to help the breathing', why: 'That can push the belly pressure even higher.' }], after: { hr: 102, sbp: 108, dbp: 63, iap: 11, uo: 60, pk: 27 } }
    ],
    summary: '<b>Take-home:</b> tense belly + less urine + higher peak pressure = <b>measure, flat and quiet</b>. Above 20 that stays, with a new failing organ, needs a surgeon. Afterwards, keep measuring: it can come back.'
  };

  /* ---------- 11) quiz ---------- */
  D.quiz = [
    { tag: 'Technique', plan: [TP.iap],
      q: 'Which bladder pressure reading can be trusted MOST?',
      options: ['Head up 30°, 25 mL, end of a breath in', 'Flat, 100 mL, end of a breath out', 'Flat, 25 mL, during a cough', 'Flat, 25 mL, end of a breath out'], answer: 3,
      why: 'Flat, no more than 25 mL, quiet belly, end-expiration. Head-up position, extra saline, a ventilator breath and coughing all push the number up.' },
    { tag: 'Name it', plan: [TP.acs],
      q: 'Bladder pressure is 18 mmHg on two correct readings. Urine 60 mL/h, normal lactate, ventilator pressures unchanged. What is this?',
      options: ['A normal pressure for an ICU patient', 'Intra-abdominal hypertension, grade II', 'Abdominal compartment syndrome', 'A reading error, because urine is normal'], answer: 1,
      why: '12 or more that stays is hypertension; 16 to 20 is grade II. The syndrome needs above 20 plus new organ dysfunction.' },
    { tag: 'High CVP', plan: [TP.acs, TP.lytes],
      q: 'After a large resuscitation: tense belly, bladder pressure 23 mmHg, BP 88/50, CVP 17 mmHg. What explains the high CVP BEST?',
      options: ['The belly pressure is passed on to the chest', 'The patient has received too much fluid', 'The right side of the heart has failed', 'The transducer has moved above the heart'], answer: 0,
      why: 'The number is pushed up from outside while less blood returns to the heart. Echo or a dynamic test answers the fluid question better. A transducer that is too high would read low.' },
    { tag: 'Count it', plan: [TP.iap, TP.lytes],
      q: 'At 14:00 the urine bag is emptied. Then 25 mL of saline is instilled for a bladder pressure. At 15:00 the bag holds 45 mL. What is the urine output for this hour?',
      options: ['70 mL', '45 mL', '20 mL', '25 mL'], answer: 2,
      why: '45 − 25 = 20 mL. Without the subtraction you would miss a falling urine output.' },
    { tag: 'First step', plan: [TP.drains, TP.acs],
      q: 'Bladder pressure is 17 mmHg, organs are stable. The X-ray shows a stomach and small bowel full of air. Which order should the nurse expect FIRST?',
      options: ['Nasogastric tube to suction', 'Decompressive laparotomy', 'A 2-liter crystalloid bolus', 'Emergency dialysis'], answer: 0,
      why: 'Begin with the simple cause you can see: empty the gut. Surgery is for the syndrome or when lower steps fail. A large bolus can make swelling worse.' },
    { tag: 'The belly opens', plan: [TP.emerg],
      q: 'A patient with abdominal compartment syndrome has a decompressive laparotomy at the bedside. What should the nurse prepare for in the first minutes?',
      options: ['A sudden rise in peak pressure', 'A sudden fall in blood pressure', 'A sudden rise in bladder pressure', 'A sudden fall in body weight'], answer: 1,
      why: 'Vessels relax, blood pools, and acid and potassium wash out of the gut and legs. BP can crash. Peak and bladder pressure should fall.' },
    { tag: 'Open abdomen', plan: [TP.acs, TP.iap],
      q: 'Day 1 with an open abdomen and a suction dressing. Urine falls from 50 to 12 mL/h, peak pressure rises, and the dressing feels tight. What is the BEST action?',
      options: ['Loosen one edge of the dressing to let pressure out', 'Give a bolus: the belly is open, so it can’t be pressure', 'Turn off the suction and reassess at the next shift', 'Measure the bladder pressure and call the surgeon'], answer: 3,
      why: 'The syndrome can return under a tight dressing. Get the number and the surgeon. Opening the dressing at the bedside is their decision.' },
    { tag: 'Who is next?', plan: [TP.acs],
      q: 'Which patient should have a baseline bladder pressure FIRST?',
      options: ['A 66-year-old, day 2 after a small stroke, on tube feeds', 'A 58-year-old with pneumonia on 4 L of oxygen', 'A 41-year-old with severe pancreatitis, 7 L positive', 'A 73-year-old with a new pacemaker, eating well'], answer: 2,
      why: 'Severe pancreatitis fills the belly, and liters of fluid swell the gut. Two strong risk factors together: ask for a baseline now.' }
  ];

  D.refs = {
    list: [
      'Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the World Society of the Abdominal Compartment Syndrome. Intensive Care Med. 2013;39(7):1190-1206. doi:10.1007/s00134-013-2906-z',
      'Fitzpatrick E. Beneath the surface: navigating abdominal compartment syndrome and the open belly dilemma. American Association of Critical-Care Nurses blog. February 1, 2024.',
      'Nasa P, et al. International cross-sectional survey on current and updated definitions of intra-abdominal hypertension and abdominal compartment syndrome. World J Emerg Surg. 2024;19. doi:10.1186/s13017-024-00564-5',
      'Cheatham ML, et al. The impact of body position on intra-abdominal pressure measurement: a multicenter analysis. Crit Care Med. 2009;37(7):2187-2190.',
      'De Keulenaer BL, De Waele JJ, Powell B, Malbrain MLNG. What is normal intra-abdominal pressure and how is it affected by positioning, body mass and positive end-expiratory pressure? Intensive Care Med. 2009;35(6):969-976. doi:10.1007/s00134-009-1445-0',
      'KCI (now 3M). ABThera open abdomen negative pressure therapy: instructions for use, Rev B, February 2011; and V.A.C. GranuFoam dressing: application instructions.',
      'Agency for Healthcare Research and Quality, PSNet. Pseudo-obstruction but a real perforation (case review; neostigmine dose).',
      'Fitzpatrick ER. Open abdomen in trauma and critical care. Crit Care Nurse. 2017;37(5):22-45. doi:10.4037/ccn2017294',
      'Coccolini F, et al. The open abdomen in trauma and non-trauma patients: WSES guidelines. World J Emerg Surg. 2018;13:7. doi:10.1186/s13017-018-0167-4',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2013 consensus and the 2024 AACN nursing blog were read in full text. The other sources were checked in abstracts and summaries only. The 2013 definitions are still the ones in use; an update is being prepared. The consensus says “midaxillary line”, nursing sources add “at the top of the hip bone”. Bleeding under a suction dressing: “suction off” is in the maker’s instructions, “leave the dressing on” comes from its sister product. Neostigmine: sources differ (1 or 2 mg to start). The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, pharmacy and your institution\'s protocols.'
  };

  window.SHOCK_DATA = D;
})();
