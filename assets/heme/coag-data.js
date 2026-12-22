/*
 * Coagulopathies (e.g., ITP, DIC, HIT) — FULL-format lesson (Hematology and Immunology 2c). Page data for ShockUI + CardioUI + LessonUI + CoagUI
 * (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js (spot, meds), assets/lesson/lesson.js (points, redflags)
 * and assets/heme/coag.js (clotbal, labpat, score, hunt, reverse, pair)).
 *
 * SOURCES. [F] = full text read, [S] = abstract, search summary or label summary only. Only the Cuker 2018 drug table and recommendations are [F] (PMC6258919); every other value is [S].
 *   ISTH overt DIC score [S]: platelets ≥ 100 = 0, 50 to < 100 = 1, < 50 = 2; PT longer by < 3 s = 0, 3 to < 6 s = 1, ≥ 6 s = 2; fibrinogen ≥ 100 mg/dL = 0,
 *     < 100 = 1; D-dimer (Iba 2025) up to 3 × upper limit = 0, > 3 × = 2, > 7 × = 3 (before 2025 each lab set its own cut-offs). ≥ 5 = overt DIC.
 *     Only with a condition known to cause DIC. Unreliable in advanced liver disease.
 *   DIC treatment [S] (Wada 2013 harmonized guidance; Levi 2009 BCSH; Metcalf 2025 AABB/ICTMG): treat the cause. Platelets if bleeding or high bleeding
 *     risk / procedure and < 50; not bleeding: 20–30 in older guidance, < 10 in 2025. Plasma if bleeding with PT / aPTT > 1.5 × normal. Fibrinogen
 *     (cryoprecipitate) if bleeding and < 150 mg/dL (2009 text: < 100). Full-dose heparin only when clotting dominates; antifibrinolytics not routine.
 *     Low-dose clot prevention when not bleeding. Cryo 10 units raises fibrinogen by about 50 mg/dL (AHA/ASA acute stroke 2026 table).
 *   4Ts [S] (Lo 2006 as used in ASH 2018): fall > 50% and lowest ≥ 20 = 2, 30–50% or lowest 10–19 = 1, < 30% or lowest < 10 = 0; day 5–10, or ≤ 1 day with
 *     heparin in the past 30 days = 2; unclear, after day 10, or ≤ 1 day with heparin 30–100 days ago = 1; too early without recent heparin = 0; new clot, skin
 *     necrosis or reaction to an IV bolus = 2; clot progressing or suspected, red skin lesions = 1; other cause none 2, possible 1, definite 0. 0–3 / 4–5 / 6–8.
 *   HIT care [F] (Cuker 2018): intermediate or high score: stop all heparin, start a non-heparin anticoagulant, send the immunoassay. No warfarin until
 *     platelets ≥ 150. No routine platelets. Argatroban label [S]: 2 mcg/kg/min, aPTT 1.5–3 × baseline (max 100 s), max 10; less in liver disease; raises the INR.
 *     Adding warfarin, label [S]: overlap at least 5 days; at up to 2 mcg/kg/min stop argatroban when the combined INR is over 4, repeat the INR in 4–6 h.
 *     ASH 2018 table [F]: argatroban 0.5–1.2 mcg/kg/min in liver dysfunction, heart failure, anasarca, after cardiac surgery; bivalirudin 0.15 mg/kg/h,
 *     aPTT 1.5–2.5 ×, dose reduction may be appropriate in renal or liver dysfunction. Kcentra / Balfaxar labels [S]: contain heparin.
 *   ITP [S] (ASH 2019; ASH 2026 update; McMaster 2026 critical bleeding): < 30 new diagnosis: steroids; ≥ 30 and no bleeding: watch; < 20 new: admit. Critical
 *     bleed: steroids + IVIG + platelets together, plus tranexamic acid and a TPO drug per plan. IVIG 1 g/kg/day × 2 days (Privigen label).
 *   TTP [S] (ISTH 2020 + 2025 focused update; Cablivi label): ADAMTS13 before the first exchange; plasma exchange + steroids at once; plasma infusion as a bridge;
 *     platelets only for life-threatening bleeding; caplacizumab 11 mg IV ≥ 15 min before the first exchange, then 11 mg SC daily. ADAMTS13 < 10% supports TTP.
 *   Reversal [S] (2020 ACC pathway; labels; AHA/ASA 2026): warfarin: vitamin K 5–10 mg IV (10 mg in a brain bleed: AHA/ASA ICH 2026, news summary only) + 4F-PCC by INR and weight (25 / 35 / 50 units/kg). Protamine about 1 mg per
 *     100 units of recent heparin, max 50 mg, slow. Enoxaparin: protamine, partial. Dabigatran: idarucizumab 5 g. Apixaban / rivaroxaban: 4F-PCC per protocol
 *     (off label). Andexanet alfa withdrawn from the US market, December 2025 (FDA). Alteplase: stop, cryoprecipitate 10 units, or tranexamic acid 1 g.
 *   Massive transfusion [S]: 1:1:1 (Holcomb 2015), ionized Ca low when < 1.12 (same range as the hypovolemic page), keep warm, tranexamic acid within 3 h of trauma.
 *   Platelet thresholds [S] (Metcalf 2025): central line at a compressible site < 10, lumbar puncture < 20, major surgery < 50; not bleeding, consumptive: < 10.
 *   Standard teaching, not confirmed in a source this time: normal PT / aPTT / fibrinogen in ITP and TTP; bleeding precautions; argatroban has no antidote.
 *
 * PATIENTS (fictional; SAME NUMBERS in modules/hematology/journey-coag.html)
 *   Ms. C, 47, she / her, 70 kg. Blocked, infected left kidney, septic shock, then DIC. Lab upper limits: PT 13.5 s, D-dimer 0.5 mcg/mL FEU.
 *     time  plt  PT    INR aPTT fib  D-dimer  HR  BP      SpO2 RR lactate  ISTH
 *     0 h   142  15.0  1.3  38  310  2.4      126 84/46   94   28  4.6     0+2+0+0 = 2
 *     6 h    41  21.0  1.9  62   88  9.6      118 92/50   94   26  3.8     2+3+2+1 = 8
 *     14 h   62  17.8  1.6  44  162  6.8      102 104/58  96   22  2.2     1+3+1+0 = 5
 *     48 h   84  15.5  1.3  36  240  3.1       88 116/64  97   18  1.2     1+2+0+0 = 3
 *   Mr. H, 63, he / him, 80 kg. Hip repair, heparin 5,000 units SC every 8 h + heparin in the pressure bag.
 *     platelets day 1 236, day 5 228, day 7 98 (fall 58%), day 10 112, day 12 164. HR 104 BP 128/74 SpO2 95 RR 20 on day 7. 4Ts 7 (8 after the ultrasound).
 *     argatroban 2 × 80 × 60 / 1000 = 9.6 mg/h = 9.6 mL/h at 1 mg/mL. aPTT baseline 32, goal 48–96, 58 at 2 h.
 */
(function () {
  'use strict';
  var D = {};
  function kit() { return window.ShockUI.simKit; }
  var HEME = '../../index.html#endo-heme-gi-renal-integ';

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Hematology', href: HEME },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Hematology', href: HEME }, { label: '2c. Coagulopathies' }],
    end: 'Done with coagulopathies?',
    next: { pre: 'Next', label: 'Myelosuppression', href: 'myelosuppression.html' },
    endLinks: [{ label: 'Watch: Clotting and bleeding at once (3D)', href: 'journey-coag.html', icon: 'play' },
      { label: 'Related: Hypovolemic shock (massive transfusion)', href: '../shock/hypovolemic.html', icon: 'blood' },
      { label: 'Related: Distributive shock (sepsis, the usual DIC trigger)', href: '../shock/distributive.html#septic', icon: 'virus' },
      { label: 'Related: Anemia', href: 'anemia.html', icon: 'drop' }]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Coagulopathies: ITP, DIC, HIT',
    lead: 'Low platelets do not always mean "will bleed". Some of these patients clot, some bleed, some do both. Read the pattern, then make the safe first move.',
    eyebrow: 'CCRN test plan · Hematology 2c',
    format: { type: 'full', min: 55 },
    hero: ['#2b0a14', '#7d1420', '#d9820b'],
    chips: ['DIC: treat the cause', 'HIT: stop ALL heparin', 'HIT clots', 'No warfarin until platelets ≥ 150', 'TTP: plasma exchange now', 'ITP: steroids, IVIG'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: clotting and bleeding at once', sub: 'A short narrated 3D journey with the same two patients.', components: ['journey'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside: Ms. C', sub: 'Septic shock, then DIC. Pick a moment and tap the numbers.', components: ['bedside'] },
      { id: 'balance', nav: 'Key picture', title: 'The clot balance', sub: 'Four parts make and clear a clot. Tap a condition: what is missing?', components: ['clotbal'] },
      { id: 'labs', nav: 'Lab patterns', title: 'Read the lab pattern', sub: 'One result means little. The pattern names the disorder.', components: ['labpat', 'spot'] },
      { id: 'dic', nav: 'DIC', title: 'DIC: clots everywhere, then bleeding', sub: 'It is never alone: something else started it.', components: ['score@isth', 'steps@dicfix'] },
      { id: 'hit', nav: 'HIT', title: 'HIT: low platelets that clot', sub: 'Score it, sweep the room, switch the drug.', components: ['score@fourt', 'hunt', 'points@hitfix'] },
      { id: 'ittp', nav: 'ITP vs TTP', title: 'ITP or TTP? One letter, opposite care', sub: 'Tap a row to see why.', components: ['pair'] },
      { id: 'reverse', nav: 'Reversal', title: 'Bleeding on a blood thinner', sub: 'Tap the drug. Then the massive transfusion short list.', components: ['reverse', 'points@mtp'] },
      { id: 'meds', nav: 'Drug cards', title: 'Drug and product cards', sub: 'Tap a card to flip it.', components: ['meds'] },
      { id: 'care', nav: 'Nursing care', title: 'Protect the patient', sub: 'Bleeding precautions, then the red flags.', components: ['points@care', 'redflags'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Two patients', sub: 'Ms. C bleeds and clots. Mr. H\'s platelets fell on heparin.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  D.journey = {
    src: 'journey-coag.html?embed=1', href: 'journey-coag.html', title: '3D animation: clotting and bleeding at once',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.',
    aspect: { narrow: '9:16', wide: '16:9' }, maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    coag: 'Coagulopathies (e.g., ITP, DIC, HIT)', myelo: 'Myelosuppression (e.g., thrombocytopenia, neutropenia)', sepsis: 'Sepsis',
    bleed: 'bleeding and clotting disorders', blood: 'transfusion of blood products, exchange transfusions, massive transfusions',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', family: 'Provide patient and family-centered care'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Hematology and Immunology', icon: 'blood', items: ['c. ' + TP.coag, 'd. ' + TP.myelo] },
      { label: 'Multisystem', icon: 'grid', items: ['16. ' + TP.sepsis] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.bleed, TP.blood, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.resp, TP.emerg, TP.family] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Hematology/Immunology sits in the area with Endocrine, GI, Renal/GU and Integumentary: together 21% of the exam.'
  };

  /* ---------- bedside ---------- */
  var X_PLT = { key: 'plt', label: 'Platelets', unit: '×10³/µL' }, X_FIB = { key: 'fib', label: 'Fibrinogen', unit: 'mg/dL' }, X_INR = { key: 'inr', label: 'INR', unit: '', dec: 1 };
  var RANGES = {
    hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 70, hi: 105, critLo: 65 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critLo: 8, critHi: 30 },
    plt: { lo: 150, critLo: 50 }, fib: { lo: 200, critLo: 150 }, inr: { hi: 1.2, critHi: 1.8 }
  };
  D.bedside = {
    stageTitle: 'Moment', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU · Bed 7', bagLabel: 'LR', mapTarget: 65,
    teaching: 'In DIC look for <b>both</b>: blood where it should not be, and skin or organs where blood is not getting in.',
    pearls: [
      { icon: 'drop', text: '<b>Oozing from two or more places</b> is not a "bad stick". Send clotting labs.' },
      { icon: 'pulse', text: '<b>A fall matters</b> even when the number is still normal. Fibrinogen often starts high in sepsis.' }
    ],
    extras: [X_PLT, X_FIB, X_INR], ranges: RANGES,
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patient. <b>Ms. C:</b> 47, 70 kg, septic shock from an infected left kidney.',
    stages: [
      { id: 'arr', label: 'Arrival', short: 'Arrival', sub: '0 h', sev: 'severe', tag: 'Septic shock',
        vitals: { hr: 126, sbp: 84, dbp: 46, spo2: 94, rr: 28, temp: 39.4, pleth: 0.4, rhythm: 'stach', plt: 142, fib: 310, inr: 1.3 },
        patient: { pallor: 0.1, sweat: 0.6, mental: 1, rr: 28, neck: -0.6, urine: 0.4, conc: 0.6, mottle: 0.2, crackles: 0 },
        info: { story: 'Fever, flank pain, low pressure. No bleeding.', labs: 'PT 15.0 s · aPTT 38 · D-dimer 2.4 · lactate 4.6', plan: 'Cultures, antibiotics, fluids. Baseline clotting labs' } },
      { id: 'h6', label: '6 hours in', short: '6 h', sub: 'oozing', sev: 'critical', tag: 'DIC',
        vitals: { hr: 118, sbp: 92, dbp: 50, spo2: 94, rr: 26, temp: 38.6, pleth: 0.4, rhythm: 'stach', plt: 41, fib: 88, inr: 1.9 },
        patient: { pallor: 0.5, sweat: 0.3, mental: 2, rr: 26, neck: -0.3, urine: 0.15, conc: 0.9, mottle: 1, crackles: 0 },
        info: { story: 'On norepinephrine. Blood at both IV sites and the gums, dusky toes.', labs: 'PT 21.0 s · aPTT 62 · D-dimer 9.6 · lactate 3.8', plan: 'Find and fix the source. Products: she is bleeding' } },
      { id: 'h48', label: '48 hours in', short: '48 h', sub: 'turning', sev: 'moderate', tag: 'Recovering',
        vitals: { hr: 88, sbp: 116, dbp: 64, spo2: 97, rr: 18, temp: 37.4, pleth: 0.9, rhythm: 'sinus', plt: 84, fib: 240, inr: 1.3 },
        patient: { pallor: 0.2, sweat: 0, mental: 0, rr: 18, neck: 0, urine: 0.6, conc: 0.3, mottle: 0.2, crackles: 0 },
        info: { story: 'Kidney drained on day 1. No new bleeding.', labs: 'PT 15.5 s · aPTT 36 · D-dimer 3.1 · lactate 1.2', plan: 'Watch the trend. Ask about clot prevention' } }
    ],
    zoom: [{ label: 'Face', icon: 'face', viewBox: '148 94 124 93' }],
    hotspots: [
      { id: 'gums', x: 270, y: 70, ax: 204, ay: 156, icon: 'face', title: 'Gums, nose, eyes', short: 'Gums',
        look: ['Blood on the toothette, nosebleed, red eye', 'New headache or one big pupil: think brain bleed'], now: ['Clean', 'Gums ooze after mouth care', 'Dry, old crusts only'] },
      { id: 'iv', x: 470, y: 130, ax: 308, ay: 213, icon: 'syringe', title: 'Every line and stick site', short: 'Lines',
        look: ['Look under dressings, count the saturated ones', 'Hold pressure longer; group blood draws'], now: ['All sites dry', 'Both IVs and the arterial line ooze', 'Dry, bruises fading'] },
      { id: 'toes', x: 600, y: 160, ax: 592, ay: 206, icon: 'hand', title: 'Fingers and toes', short: 'Toes',
        look: ['Dusky, cold, or purple patches: small clots, made worse by pressors', 'Mark the edge, recheck every hour'], now: ['Cool, capillary refill 4 s', 'Toes dusky on both feet, pulses present', 'Two toes still dusky, warmer'] },
      { id: 'urine', x: 540, y: 330, icon: 'kidney', title: 'Urine', short: 'Urine',
        look: ['Pink or red: bleeding. Very little: clots or low flow to the kidney'], now: ['25 mL/h, dark', '15 mL/h, pink. Creatinine 2.4', '50 mL/h, clear. Creatinine 1.7'] },
      { id: 'mind', x: 130, y: 70, ax: 186, ay: 128, icon: 'brain', title: 'Mental status', short: 'Mind',
        look: ['Small clots, a bleed, or sepsis: all look like confusion', 'Sudden change = call now'], now: ['Anxious, oriented', 'Drowsy, slow answers', 'Awake, asks for her glasses'] },
      { id: 'lungs', x: 380, y: 90, ax: 262, ay: 188, icon: 'lungs', title: 'Breathing', short: 'Lungs',
        look: ['New O₂ need: clot, blood in the airway, or too much product', 'Suction gently, only when needed'], now: ['RR 28, clear', 'RR 26, clear, no blood in sputum', 'RR 18, clear'] }
    ]
  };

  /* ---------- the clot balance ---------- */
  D.clotbal = {
    intro: '<b>Platelets</b> plug the hole. <b>Factors</b> build the <b>fibrin</b> net. <b>Plasmin</b> cuts it down again.', start: 'norm',
    items: [
      { id: 'norm', label: 'Normal', sev: 'normal', title: 'One small clot, right place', text: 'The plug forms on the tear, holds, then dissolves.', bleed: 0, clot: 0, g: { plt: ['nl', 'normal'], fac: ['nl', 'normal'], fib: ['nl', 'normal'], cut: ['nl', 'normal'] }, pic: { plt: 0.9, fac: 0.7, mesh: 1, cut: 0.2, leak: 0 } },
      { id: 'itp', label: 'ITP', sev: 'moderate', title: 'Antibodies remove the platelets', text: 'Only the plug is missing. The net still works, so many patients bleed less than you expect.', bleed: 2, clot: 0, g: { plt: ['low', 'very low'], fac: ['nl', 'normal'], fib: ['nl', 'normal'], cut: ['nl', 'normal'] }, pic: { plt: 0.12, plug: 0.2, fac: 0.7, mesh: 0.5, cut: 0.2, leak: 0.6 } },
      { id: 'dic', label: 'DIC', sev: 'critical', title: 'Clots everywhere use it all up', text: 'Small clots block organs. Nothing is left for the real holes. <b>She clots and bleeds.</b>', bleed: 3, clot: 3, g: { plt: ['low', 'falling'], fac: ['low', 'used up'], fib: ['low', 'falling'], cut: ['high', 'very high'] }, pic: { plt: 0.15, plug: 0.1, fac: 0.12, mesh: 0.1, cut: 1, micro: 1, leak: 1 } },
      { id: 'hit', label: 'HIT', sev: 'critical', title: 'Heparin antibodies switch platelets on', text: 'Platelets fall because they are <b>being used in clots</b>. Big clots, legs and lungs. Bleeding is uncommon.', bleed: 1, clot: 3, g: { plt: ['low', 'fell by half'], fac: ['nl', 'normal'], fib: ['nl', 'usually normal'], cut: ['var', 'up with clots'] }, pic: { plt: 0.35, plug: 1, fac: 0.6, mesh: 1, cut: 0.3, big: 1, ab: 1, leak: 0 } },
      { id: 'ttp', label: 'TTP', sev: 'critical', title: 'Platelet clots shred red cells', text: 'A missing enzyme (ADAMTS13) lets platelets stick in tiny vessels. Red cells tear as they squeeze by. Brain and heart suffer.', bleed: 1, clot: 3, g: { plt: ['low', 'very low'], fac: ['nl', 'normal'], fib: ['nl', 'normal'], cut: ['var', 'normal or up'] }, pic: { plt: 0.12, plug: 0.4, fac: 0.7, mesh: 0.6, cut: 0.2, micro: 1, frag: 1, leak: 0.2 } },
      { id: 'liver', label: 'Liver failure', sev: 'severe', title: 'The factory is closed', text: 'The liver makes factors <b>and</b> natural clot blockers. Both drop. A high INR does <b>not</b> protect from clots.', bleed: 2, clot: 2, g: { plt: ['low', 'spleen holds them'], fac: ['low', 'not made'], fib: ['var', 'low late'], cut: ['high', 'often up'] }, pic: { plt: 0.35, plug: 0.5, fac: 0.2, mesh: 0.4, cut: 0.6, micro: 0.4, leak: 0.6 } },
      { id: 'warf', label: 'Warfarin', sev: 'moderate', title: 'Four factors are switched off', text: 'Factors II, VII, IX and X need vitamin K. Platelets are fine, the net is weak.', bleed: 2, clot: 0, g: { plt: ['nl', 'normal'], fac: ['low', 'II, VII, IX, X'], fib: ['nl', 'normal'], cut: ['nl', 'normal'] }, pic: { plt: 0.9, plug: 1, fac: 0.25, mesh: 0.25, cut: 0.2, leak: 0.6 } },
      { id: 'dil', label: 'Dilution', sev: 'severe', title: 'Red cells and fluid, nothing else', text: 'Liters of fluid and red cells wash out everything that clots. Cold and low calcium make it worse.', bleed: 3, clot: 0, g: { plt: ['low', 'diluted'], fac: ['low', 'diluted'], fib: ['low', 'drops early'], cut: ['var', 'varies'] }, pic: { plt: 0.2, plug: 0.2, fac: 0.2, mesh: 0.15, cut: 0.2, leak: 1 } }
    ],
    note: 'Teaching picture, not to scale. The dots are a simple guide to the usual pattern, not a risk score.'
  };

  /* ---------- lab pattern reader ---------- */
  var nl = ['nl', 'normal'];
  D.labpat = {
    items: [
      { id: 'dic', label: 'DIC', sev: 'critical', v: { plt: ['dn', 'falling'], pt: ['up', 'long'], ptt: ['up', 'long'], fib: ['dn', 'falling'], dd: ['up', 'very high'] }, smear: { plt: 2, frag: 1 }, st: 'some torn', sm: 'Few platelets, some torn red cells', line: '<b>Everything is off, and getting worse.</b> Early on, PT, aPTT or fibrinogen can still be normal: repeat them.' },
      { id: 'hit', label: 'HIT', sev: 'critical', v: { plt: ['dn', 'fell > 50%'], pt: nl, ptt: ['nl', 'normal*'], fib: nl, dd: ['up', 'with clots'] }, smear: { plt: 3 }, st: 'normal', sm: 'Fewer platelets, normal red cells', line: '<b>Compare with the count before heparin.</b> 110 can be HIT if it was 260 last week. *aPTT is long if heparin is still running.' },
      { id: 'itp', label: 'ITP', sev: 'moderate', v: { plt: ['dn', 'often < 30'], pt: nl, ptt: nl, fib: nl, dd: nl }, smear: { plt: 2, big: 1 }, st: 'big platelets', sm: 'Few, large platelets. Red cells normal', line: '<b>Only the platelets are low.</b> Well-looking patient, no fever, no torn cells.' },
      { id: 'ttp', label: 'TTP', sev: 'critical', v: { plt: ['dn', 'often < 30'], pt: nl, ptt: nl, fib: nl, dd: ['var', 'normal or up'] }, smear: { plt: 1, frag: 1 }, st: 'torn cells', sm: 'Schistocytes: torn red cells', line: '<b>Low platelets + torn red cells + normal clotting times.</b> LDH and bilirubin high, hemoglobin falling. Emergency.' },
      { id: 'liver', label: 'Liver failure', sev: 'severe', v: { plt: ['dn', 'low'], pt: ['up', 'long'], ptt: ['up', 'often long'], fib: ['var', 'low late'], dd: ['up', 'often up'] }, smear: { plt: 4, target: 1 }, st: 'target cells', sm: 'Target cells, fewer platelets', line: '<b>Looks like DIC, but stays the same day after day.</b> DIC moves.' },
      { id: 'warf', label: 'Warfarin', sev: 'moderate', v: { plt: nl, pt: ['up', 'long first'], ptt: ['var', 'long if INR high'], fib: nl, dd: ['nl', 'normal or low'] }, smear: { plt: 8 }, st: 'normal', sm: 'Normal', line: '<b>INR up, platelets fine.</b> Low vitamin K from poor intake and antibiotics looks the same.' },
      { id: 'dil', label: 'Dilution', sev: 'severe', v: { plt: ['dn', 'low'], pt: ['up', 'long'], ptt: ['up', 'long'], fib: ['dn', 'low early'], dd: ['var', 'varies'] }, smear: { plt: 3 }, st: 'normal', sm: 'Fewer platelets, normal red cells', line: '<b>Follows liters of fluid or red cells alone.</b> The story gives it away.' }
    ],
    note: 'Usual patterns; real patients mix them. D-dimer also rises with surgery, infection, pregnancy and age.'
  };
  D.spot = {
    title: 'Name the disorder', prompt: 'Six patients. Which one is it?', cols: 2,
    options: [{ id: 'dic', label: 'DIC' }, { id: 'hit', label: 'HIT' }, { id: 'itp', label: 'ITP' }, { id: 'ttp', label: 'TTP' }, { id: 'liver', label: 'Liver failure' }, { id: 'warf', label: 'Warfarin' }],
    labels: { perfect: 'perfect: you read the pattern every time.' },
    cases: [
      { clues: ['28, well, small red dots on her shins since Monday', 'Platelets <b>12</b>, INR 1.0, fibrinogen 290', 'Smear: large platelets, normal red cells'], answer: 'itp', why: 'Platelets alone are low and she looks well.' },
      { clues: ['41, new confusion, temperature 38.1 °C', 'Platelets <b>14</b>, INR 1.1, hemoglobin 7.8, LDH very high', 'Smear: many <b>schistocytes</b>'], answer: 'ttp', why: 'Torn red cells with normal clotting times. Call now: plasma exchange cannot wait.' },
      { clues: ['58, severe pancreatitis, oozing from three sites', 'Platelets 160 → <b>62</b>, INR 2.0', 'Fibrinogen 410 → <b>120</b>, D-dimer very high'], answer: 'dic', why: 'A trigger, plus everything moving the wrong way at once.' },
      { clues: ['70, day 8 after heart surgery, new cold foot', 'Platelets 210 → <b>84</b>', 'INR 1.1, fibrinogen 380. Heparin flushes daily'], answer: 'hit', why: 'Platelets fell by more than half in the day 5–10 window, with a new clot.' },
      { clues: ['55, jaundice, large belly, alcohol use', 'Platelets 71, INR 2.1, fibrinogen 165', 'The <b>same numbers</b> as last week'], answer: 'liver', why: 'Abnormal but steady, with signs of liver disease. DIC would be changing.' },
      { clues: ['81, atrial fibrillation, started an antibiotic last week', 'INR <b>7.4</b>, platelets 230', 'Fibrinogen 340'], answer: 'warf', why: 'Only the PT/INR system is affected. The antibiotic raised the warfarin effect.' }
    ]
  };

  /* ---------- DIC ---------- */
  D.isth = {
    title: 'DIC score (ISTH)', icon: 'gauge', intro: 'Only for a patient <b>with a trigger</b>, such as sepsis or trauma.',
    items: [
      { id: 'plt', label: 'Platelets (×10³/µL)', icon: 'blood', opts: [{ v: 0, t: '100 or more' }, { v: 1, t: '50 to 99' }, { v: 2, t: 'under 50' }] },
      { id: 'dd', label: 'D-dimer vs your lab\'s upper limit', icon: 'flask', opts: [{ v: 0, t: 'up to 3 ×' }, { v: 2, t: 'over 3 ×' }, { v: 3, t: 'over 7 ×' }] },
      { id: 'pt', label: 'PT longer than the upper limit by', icon: 'clock', opts: [{ v: 0, t: 'under 3 s' }, { v: 1, t: '3 to under 6 s' }, { v: 2, t: '6 s or more' }] },
      { id: 'fib', label: 'Fibrinogen (mg/dL)', icon: 'target', opts: [{ v: 0, t: '100 or more' }, { v: 1, t: 'under 100' }] }
    ],
    bands: [{ min: 0, label: 'Not overt DIC today', sev: 'moderate', text: 'It can still be coming. Repeat in 1–2 days, sooner if the patient changes.' }, { min: 5, label: 'Fits overt DIC', sev: 'critical', text: 'Treat the cause now. Repeat the score daily.' }],
    presets: [
      { label: 'Ms. C, arrival', vals: { plt: 0, dd: 1, pt: 0, fib: 0 }, say: 'Platelets 142, D-dimer 2.4 (limit 0.5), PT 15.0 s (limit 13.5), fibrinogen 310.' },
      { label: '6 h', vals: { plt: 2, dd: 2, pt: 2, fib: 1 }, say: 'Platelets 41, D-dimer 9.6, PT 21.0 s, fibrinogen 88. <b>From 2 to 8 in six hours.</b>' },
      { label: '48 h', vals: { plt: 1, dd: 1, pt: 0, fib: 0 }, say: 'Platelets 84, D-dimer 3.1, PT 15.5 s, fibrinogen 240. The cause is fixed: 3.' }
    ],
    note: 'D-dimer cut-offs: 2025 ISTH update. Older versions let each lab decide. Not reliable in advanced liver disease.'
  };
  D.dicfix = { steps: [
    { icon: 'search', title: 'Fix the trigger', bullets: ['Antibiotics and <b>drain the source</b>', 'Stop the hemorrhage, deliver the baby, treat the leukemia', 'Nothing else works for long without this'], more: 'Common triggers: sepsis, major trauma or burns, cancer (above all acute promyelocytic leukemia), abruption, amniotic fluid embolism, severe pancreatitis, heat stroke, snake bite, ABO-mismatched blood.' },
    { icon: 'eye', title: 'Look for both', bullets: ['<b>Bleeding:</b> lines, gums, urine, stool, sputum, brain', '<b>Clotting:</b> dusky toes, low urine, confusion, new O₂ need'] },
    { icon: 'blood', title: 'Products: for bleeding or a procedure', bullets: ['<b>Platelets</b> if under 50 with bleeding or major surgery', '<b>Plasma</b> if PT or aPTT is over 1.5 × normal', '<b>Cryoprecipitate</b> if fibrinogen is under 150'], warn: 'Not bleeding, no procedure? Low numbers alone usually are not treated. <b>Exception: very low platelets</b> (under 10; some units use 20–30). Call.', more: 'Sources differ. Platelets when not bleeding: under 20–30 in older guidance, under 10 in the 2025 AABB guideline. Small procedures use lower limits in the 2025 guideline: central line at a compressible site under 10, lumbar puncture under 20. Fibrinogen: older British guidance used 100. Follow the order.' },
    { icon: 'block', title: 'Not routine', bullets: ['<b>Full-dose heparin:</b> only when clotting is the main problem', '<b>Tranexamic acid:</b> can lock clots in place'], more: 'Specialists make exceptions, for example trauma or heavy bleeding with too much clot breakdown.' },
    { icon: 'refresh', title: 'Trend, then prevent clots', bullets: ['Platelets, PT, aPTT, fibrinogen as ordered, often every 6–8 h', 'Bleeding stopped? Ask about <b>low-dose clot prevention</b>'] }
  ] };

  /* ---------- HIT ---------- */
  D.fourt = {
    title: '4Ts: could it be HIT?', icon: 'gauge', tall: true, intro: 'Platelets falling on heparin? Tap one box per row.',
    items: [
      { id: 't1', label: 'Thrombocytopenia: how far?', icon: 'blood', opts: [{ v: 2, t: 'Fell > 50%, lowest ≥ 20' }, { v: 1, t: 'Fell 30–50%, or lowest 10–19' }, { v: 0, t: 'Fell < 30%, or lowest < 10' }] },
      { id: 't2', label: 'Timing: which heparin day?', icon: 'clock', opts: [{ v: 2, t: 'Day 5–10, or day 1 if heparin in last 30 days' }, { v: 1, t: 'Unclear, after day 10, or day 1 if 30–100 days ago' }, { v: 0, t: 'Before day 5, no recent heparin' }] },
      { id: 't3', label: 'Thrombosis: a new clot?', icon: 'clot', opts: [{ v: 2, t: 'New clot, dead skin, or IV bolus reaction' }, { v: 1, t: 'Suspected or growing clot, red skin spots' }, { v: 0, t: 'None' }] },
      { id: 't4', label: 'Other cause for the fall?', icon: 'search', opts: [{ v: 2, t: 'None seen' }, { v: 1, t: 'Possible' }, { v: 0, t: 'Definite' }] }
    ],
    bands: [
      { min: 0, label: 'Low: HIT unlikely', sev: 'normal', text: 'Usually no HIT test. Look for another cause. Missing facts? Rescore.' },
      { min: 4, label: 'Intermediate', sev: 'severe', text: 'Call. Stop heparin, send the PF4 antibody test, switch the blood thinner per order.' },
      { min: 6, label: 'High', sev: 'critical', text: '<b>Act before the test is back:</b> stop all heparin, start a non-heparin drug per order.' }],
    presets: [
      { label: 'Mr. H, day 7', vals: { t1: 0, t2: 0, t3: 1, t4: 0 }, say: '236 → 98 is a 58% fall, on day 7, swollen leg, no other cause. After the ultrasound shows a clot: 8.' },
      { label: 'Septic, day 2', vals: { t1: 1, t2: 2, t3: 2, t4: 2 }, say: '180 → 110 on heparin day 2, never had it before, septic shock. Sepsis explains it better.' }
    ]
  };
  D.hunt = {
    intro: 'New HIT in this room. <b>Seven items carry heparin.</b> Find them all.',
    items: [
      { id: 'ns', x: 54, y: 48, art: 'bag', tag: 'Bag', name: 'Plain 0.9% saline', hit: false, why: 'No heparin. It can also replace the heparin in flushes and pressure bags.' },
      { id: 'pb', x: 124, y: 48, art: 'pbag', tag: 'Pressure bag', name: 'Arterial line pressure bag', hit: true, why: 'Some units still add heparin. Swap for plain saline and change the tubing.' },
      { id: 'mar', x: 308, y: 42, art: 'mar', tag: 'Orders', name: 'Heparin SC every 8 h, still active', hit: true, why: 'Get it stopped, or the next shift will give it.' },
      { id: 'cvc', x: 136, y: 138, art: 'cvc', tag: 'Central line', name: 'Heparin-coated catheter', hit: true, why: 'Check the package or the chart. Ask for a line without coating.' },
      { id: 'hd', x: 214, y: 158, art: 'hd', tag: 'Dialysis line', ty: 32, name: 'Heparin-locked dialysis catheter', hit: true, why: 'Tell dialysis: heparin-free circuit and a different lock.' },
      { id: 'scd', x: 296, y: 164, art: 'scd', tag: 'Sleeves', name: 'Compression sleeves', hit: false, why: 'No drug in them. If a leg clot is suspected or found, ask before using them.' },
      { id: 'fa', x: 42, y: 274, art: 'fluA', tag: 'Flush 1', name: 'Heparin lock flush', hit: true, why: 'The classic miss. Even a flush keeps HIT going.' },
      { id: 'fb', x: 110, y: 274, art: 'fluB', tag: 'Flush 2', name: 'Saline flush', hit: false, why: 'This is the one to use now.' },
      { id: 'pcc', x: 180, y: 274, art: 'vial', tag: 'Vial', name: '4-factor PCC', hit: true, why: 'The US brands Kcentra and Balfaxar contain a little heparin. The labels say do not use in HIT.' },
      { id: 'lm', x: 250, y: 274, art: 'pen', tag: 'Shot', name: 'Enoxaparin', hit: true, why: 'Low-molecular-weight heparin is still heparin.' },
      { id: 'arg', x: 316, y: 272, art: 'bag', tag: 'Drip', name: 'Argatroban', hit: false, why: 'This is the treatment: a non-heparin blood thinner.' }
    ],
    done: 'All 7 found. Now the <b>heparin allergy</b> goes on the chart and the wristband, and pharmacy, dialysis and the procedure areas are told.',
    note: 'Practice room: your unit\'s supplies differ. Read every label.'
  };
  D.hitfix = { items: [
    { icon: 'block', label: 'Stop ALL heparin', sev: 'critical', text: 'Drip, SC doses, flushes, pressure bags, coated lines, enoxaparin. <b>Allergy on the chart and wristband.</b>' },
    { icon: 'syringe', label: 'Start another drug', sev: 'severe', text: '<b>Argatroban</b> or <b>bivalirudin</b> per order; fondaparinux or a DOAC in selected stable patients. Stopping heparin is not enough: the clot risk stays high for weeks.' },
    { icon: 'search', label: 'Test, look for clots', sev: 'info', text: 'PF4 antibody test, then a confirming test. Leg ultrasound. Check each limb, the chest and the mind.' },
    { icon: 'x', label: 'Not yet: warfarin', sev: 'critical', text: '<b>Only after platelets are ≥ 150</b> and stable: early warfarin can cost skin or a limb. Already started? Expect vitamin K. Later it overlaps with the drip for at least 5 days, and argatroban makes the INR read high: follow the protocol before stopping the drip. <b>No routine platelets:</b> only serious bleeding or a high-risk procedure.' }
  ] };

  /* ---------- ITP vs TTP ---------- */
  D.pair = {
    cols: [{ label: 'ITP', sub: 'platelets removed', color: '#b35c00' }, { label: 'TTP', sub: 'platelets clotting', color: '#a61e2a' }],
    rows: [
      { label: 'Looks', icon: 'user', cells: ['Well, with red dots and bruises', '<b>Sick:</b> confused, feverish, chest pain'], why: 'TTP clots block vessels in the brain, heart and gut. All five "classic" signs together are uncommon: do not wait for them.' },
      { label: 'Smear', icon: 'drop', cells: ['Big platelets', '<b>Torn red cells</b> (schistocytes)'], why: 'In TTP red cells tear on platelet clots. Hemoglobin falls, LDH and bilirubin rise.' },
      { label: 'Clotting times', icon: 'clock', cells: ['Normal', 'Normal'], why: 'That separates both from DIC.' },
      { label: 'First move', icon: 'bolt', cells: ['<b>Steroids</b> if under 30. Under 20 and new: admit', '<b>Plasma exchange now</b> + steroids'], why: 'ITP with 30 or more and no bleeding is often just watched. Untreated TTP kills most patients. If exchange is delayed, plasma infusion can be a bridge, per order.' },
      { label: 'Blood to draw first', icon: 'flask', cells: ['CBC, smear, HIV and hepatitis C tests', '<b>ADAMTS13</b>, before any plasma'], why: 'Donor plasma contains ADAMTS13 and hides the answer. Draw, then start: do not wait for the result.' },
      { label: 'Platelets?', icon: 'blood', cells: ['Only for <b>serious bleeding</b>, with steroids + IVIG', '<b>Avoid</b>, unless bleeding is life-threatening'], why: 'In ITP new platelets are destroyed quickly, so they are given together with IVIG and high-dose steroids. In TTP they may feed the clots.' },
      { label: 'Next drugs', icon: 'syringe', cells: ['IVIG for speed; TPO drugs, rituximab', '<b>Caplacizumab</b>, rituximab'], why: 'Caplacizumab stops platelets sticking. It also raises bleeding risk: watch gums, nose and lines.' }
    ],
    note: 'ITP cut-offs: ASH 2019. A 2026 ASH update suggests adding a second drug to steroids early.'
  };

  /* ---------- reversal ---------- */
  D.reverse = {
    intro: 'First for all: <b>stop the drug</b>, press on the bleed, call, note the <b>time of the last dose</b>.',
    items: [
      { id: 'warf', label: 'Warfarin', icon: 'block', anti: 'Vitamin K + 4-factor PCC', how: 'Vitamin K 5–10 mg IV, slowly (brain bleed: 10 mg). PCC dose by INR and weight. No PCC? Plasma.', watch: 'PCC works in minutes, vitamin K in hours: give both. Watch for clots. No PCC in HIT.' },
      { id: 'ufh', label: 'Heparin drip', icon: 'drop', anti: 'Protamine', how: 'About 1 mg per 100 units given in the last hours. Slow IV, 5 mg/min or less, max 50 mg.', watch: 'Low BP and allergy. More risk: fish allergy, NPH insulin, past protamine, vasectomy.' },
      { id: 'lmwh', label: 'Enoxaparin', icon: 'syringe', anti: 'Protamine, partial', how: 'Dose depends on the hours since the shot.', watch: 'Reverses only about 60%. Keep watching the bleed.' },
      { id: 'dabi', label: 'Dabigatran', icon: 'cell', anti: 'Idarucizumab 5 g IV', how: 'Two 2.5 g vials, one after the other.', watch: 'The drug can return within 24 h: recheck. It builds up in kidney failure.' },
      { id: 'xa', label: 'Apixaban', sub: 'rivaroxaban', icon: 'target', anti: '4-factor PCC, per protocol', how: 'Off-label but usual care.', watch: 'Andexanet alfa is <b>not an option</b>: withdrawn from the US market in December 2025.' },
      { id: 'dti', label: 'Argatroban', sub: 'bivalirudin', icon: 'clock', anti: 'No antidote: stop the drip', how: 'Both wear off in hours or less.', watch: 'Longer with liver disease (argatroban) or kidney disease (bivalirudin). Protamine does nothing.' },
      { id: 'tpa', label: 'Alteplase', sub: 'tenecteplase', icon: 'brain', anti: 'Cryoprecipitate or tranexamic acid', how: 'Stop the infusion. Cryo 10 units, goal fibrinogen 150 or more; or tranexamic acid 1 g over 10 min, per protocol.', watch: 'New headache, vomiting, BP jump: stop first, then CT.' }
    ],
    note: 'Typical adult teaching values. Choice and dose: per order and your reversal protocol.',
    then: 'Massive transfusion: four things to add'
  };
  D.mtp = { items: [
    { icon: 'blood', label: 'Balance', text: 'Red cells, plasma and platelets close to <b>1:1:1</b>. Less clear fluid. <a href="../shock/hypovolemic.html">Full steps: Hypovolemic shock</a>.', sev: 'critical' },
    { icon: 'bolt', label: 'Calcium', text: 'Citrate in blood binds it. Check ionized Ca²⁺ often; replace per protocol when <b>under 1.12 mmol/L</b>.', sev: 'severe' },
    { icon: 'thermo', label: 'Warm', text: 'Blood warmer, warm room, blankets. Cold blood does not clot.', sev: 'moderate' },
    { icon: 'clock', label: 'Early', text: 'Trauma: tranexamic acid <b>within 3 hours</b> of injury, per protocol. Watch fibrinogen and K⁺.', sev: 'info' }
  ] };

  /* ---------- cards ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'hit',
    groups: [{ id: 'hit', label: 'HIT' }, { id: 'imm', label: 'ITP + TTP' }, { id: 'prod', label: 'Products' }],
    items: [
      { id: 'arg', group: 'hit', name: 'Argatroban', icon: 'syringe', tag: 'high alert', dose: 'Label start 2 mcg/kg/min; aPTT 1.5–3 × baseline (max 100 s)', give: ['Kidney failure: usually no change', 'aPTT about 2 h after start and each change'], hold: ['<b>Liver disease, heart failure, severe edema or after heart surgery: much lower start</b> (0.5–1.2 mcg/kg/min), per protocol', '<b>Raises the INR by itself.</b> With warfarin, INR 2–3 is not enough to stop the drip: at up to 2 mcg/kg/min the label waits for <b>over 4</b>, then rechecks 4–6 h after stopping', 'No antidote'] },
      { id: 'biv', group: 'hit', name: 'Bivalirudin', icon: 'syringe', tag: 'high alert', dose: 'Often 0.15 mg/kg/h; aPTT 1.5–2.5 × baseline, per protocol', give: ['Often chosen in liver disease and for PCI', 'Very short acting'], hold: ['<b>Kidney or liver disease: may need a lower dose</b>', 'Off-label for HIT outside PCI', 'No antidote'] },
      { id: 'fon', group: 'hit', name: 'Fondaparinux / DOAC', icon: 'cell', tag: 'selected patients', dose: 'Per order, for stable patients', give: ['No drip, no aPTT', 'Bridge to going home'], hold: ['<b>Fondaparinux: not in kidney failure</b>', 'Procedure soon? Too long acting'] },
      { id: 'ster', group: 'imm', name: 'Steroids', icon: 'flask', tag: 'ITP + TTP', dose: 'Prednisone or dexamethasone, per order', give: ['ITP: first drug, works in days', 'TTP: with plasma exchange'], hold: ['High glucose, infection, poor sleep, mood', 'Short course, taper as ordered'] },
      { id: 'ivig', group: 'imm', name: 'IVIG', icon: 'drop', tag: 'fast rise', dose: 'Often 1 g/kg/day for 1–2 days', give: ['ITP with bleeding or before surgery', 'Start slow; vitals with each rate change'], hold: ['<b>Boxed warning: clots, kidney failure</b>', 'Headache, chills: slow down, call', 'Keep hydrated'] },
      { id: 'cap', group: 'imm', name: 'Caplacizumab', icon: 'target', tag: 'TTP', dose: '11 mg IV at least 15 min before the first exchange, then 11 mg SC daily', give: ['Daily dose goes in <b>after</b> each exchange', 'With exchange and steroids'], hold: ['Nose and gum bleeding is common', 'Serious bleed: hold and call', 'Avoid with other blood thinners'] },
      { id: 'plt', group: 'prod', name: 'Platelets', icon: 'blood', tag: 'room temp', dose: 'One adult dose, usually over 30–60 min', give: ['Bleeding or major surgery: under 50', 'Central line (compressible site): under 10. Lumbar puncture: under 20', 'Recheck count 10–60 min after'], hold: ['<b>HIT and TTP: avoid</b> unless serious bleeding', 'Never in the refrigerator', 'Fever, wheeze, hives: stop, call'] },
      { id: 'ffp', group: 'prod', name: 'Plasma', icon: 'drop', tag: 'all factors', dose: 'About 10–15 mL/kg', give: ['Bleeding with long PT and aPTT', 'Warfarin bleed if no PCC'], hold: ['That is 700–1,050 mL for 70 kg: <b>watch for TACO</b>', 'New hypoxia within 6 h: think TRALI'] },
      { id: 'cryo', group: 'prod', name: 'Cryoprecipitate', icon: 'cube', tag: 'fibrinogen', dose: '10 units raises fibrinogen by about 50 mg/dL', give: ['Bleeding with fibrinogen under 150', 'Small volume'], hold: ['Use soon after thawing', 'Recheck fibrinogen after'] }
    ]
  };

  /* ---------- nursing care + red flags ---------- */
  D.care = { items: [
    { icon: 'syringe', label: 'Fewer holes', text: 'Group blood draws, use the lines you have. No IM shots, no rectal temps or suppositories.' },
    { icon: 'hand', label: 'Longer pressure', text: 'Hold every site at least 5–10 min, longer for arteries. Look again in 15 min.' },
    { icon: 'needle', label: 'Lines', text: 'Compressible site, ultrasound, best operator. <b>Do not pull a line</b> before asking about the count.' },
    { icon: 'face', label: 'Gentle care', text: 'Soft swab, electric razor, low suction, no hard nose blowing. Stool softener: no straining.' },
    { icon: 'block', label: 'Drug check', text: 'Ask about aspirin, NSAIDs and all blood thinners. BP cuff: not too tight, move it.' },
    { icon: 'bed', label: 'No falls', text: 'Bed low, call light, non-slip socks. Head hit with low platelets = call at once.' }
  ] };
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now', all: 'All' },
    items: [
      { icon: 'brain', label: 'Brain bleed', when: 'any low platelets or blood thinner', sev: 'critical', signs: ['New headache, vomiting, drowsy, one big pupil'], do: ['<b>Stop the blood thinner</b>, call the emergency team', 'Airway, BP goal, CT, reversal per protocol'] },
      { icon: 'clot', label: 'New clot on heparin', when: 'day 5–10, or day 1 if recent heparin', sev: 'critical', signs: ['Platelets down by half', 'Swollen leg, cold limb, sudden low SpO₂'], do: ['<b>Hold all heparin and call</b>: 4Ts, PF4 test', 'No platelets, no warfarin'] },
      { icon: 'drop', label: 'Oozing from many sites', when: 'sepsis, trauma, birth, cancer', sev: 'critical', signs: ['Two or more sites, dusky toes, low urine'], do: ['Platelets, PT, aPTT, <b>fibrinogen</b>, D-dimer, smear', 'Hunt the trigger, type and screen'] },
      { icon: 'cell', label: 'Torn red cells', when: 'TTP', sev: 'critical', signs: ['Low platelets, anemia, confusion or chest pain', 'Clotting times normal'], do: ['<b>ADAMTS13 first, then plasma exchange</b>', 'Question any platelet order'] },
      { icon: 'lungs', label: 'Breathless after blood', when: 'within hours of products', sev: 'severe', signs: ['High BP, crackles, full neck veins: TACO', 'Low BP, fever, frothy sputum: TRALI'], do: ['<b>Stop the transfusion</b>, keep the line open with saline and new tubing', 'Oxygen, call, tell the blood bank. <b>High BP:</b> sit up. <b>Low BP:</b> support the pressure per order, no diuretic'] },
      { icon: 'hand', label: 'Black or purple skin', when: 'DIC, HIT, early warfarin', sev: 'severe', signs: ['Painful purple patches, black shot sites'], do: ['Mark the edges, check pulses, call', 'Heparin or warfarin running? Say so'] }
    ]
  };

  /* ---------- guided simulator: every lab set is from the tables in the header ---------- */
  function n(x) { return Math.round(x); }
  function set(s, o) { for (var k in o) s[k] = o[k]; }
  function now(s) { return 'HR ' + n(s.hr) + ', BP ' + n(s.sbp) + '/' + n(s.dbp); }
  function labs(s) { return 'platelets ' + s.plt + ', INR ' + s.inr.toFixed(1) + ', fibrinogen ' + s.fib; }
  var STEPS_A = [
    { id: 'labs', label: 'Labs', accept: ['labs'], ok: ['assess'], cue: function (s) { return 'Ms. C, 47, septic shock, 6 h in. ' + now(s) + ' on norepinephrine. New: both IV sites and the gums ooze, toes look dusky.'; }, ask: 'What do you ask for?',
      why: '<b>Platelets 41, INR 1.9, fibrinogen 88, D-dimer 9.6.</b> DIC score 8. This is DIC, from sepsis.',
      wrong: { plt: 'Maybe soon. First you need the numbers, and fibrinogen above all.', cryo: 'You do not know her fibrinogen yet.', ffp: 'You do not know her PT yet.', cause: 'You will. First prove why she oozes: one set of tubes.', care: 'Good habits, but they don\'t explain the oozing. What tells you why?', vte: 'She is bleeding right now.' } },
    { id: 'cause', label: 'The cause', accept: ['cause'], ok: ['assess'], cue: function () { return 'Antibiotics went in at hour 1. CT: a stone blocks the left kidney, pus behind it.'; }, ask: 'What will actually stop the DIC?',
      why: '<b>Urgent drainage of the kidney.</b> The team is called and the procedure is set for 45 minutes from now.',
      wrong: { plt: 'They help the bleeding for hours. What feeds the DIC?', cryo: 'It helps the bleeding for hours. What feeds the DIC?', ffp: 'It helps the bleeding for hours. What feeds the DIC?', vte: 'Not while she bleeds.', care: 'It protects her. What feeds the DIC?', labs: 'You have them. Now the source.' } },
    { id: 'prod', label: 'Products', all: ['plt', 'cryo', 'ffp'], ok: ['assess', 'care'], okWhy: { care: 'Yes, all shift long. And the products?' }, cue: function (s) { return 'Bleeding, and a procedure in 45 min: ' + labs(s) + ', PT 21.0 s, aPTT 62.'; }, ask: 'Which three products do you expect?',
      why: { plt: '<b>Platelets:</b> 41 is under 50, and she bleeds.', cryo: '<b>Cryoprecipitate:</b> fibrinogen 88 is under 150.', ffp: '<b>Plasma:</b> PT and aPTT are over 1.5 × normal. Watch her lungs.' },
      wrong: { cause: 'Already on the way. Make it safe for her.', vte: 'Not while she bleeds.', labs: 'You have fresh results.' } },
    { id: 'care', label: 'Protect', accept: ['care'], ok: ['assess'], cue: function () { return 'Kidney drained: pus out. Sites ooze less. The intern wants a new arterial stick and an IM vaccine.'; }, ask: 'What do you do?',
      why: '<b>Use the lines you have, hold pressure, no IM.</b> The vaccine can wait.',
      wrong: { labs: 'Soon. First stop the new holes.', plt: 'Just given. Recheck first.', cryo: 'Just given. Recheck first.', ffp: 'Just given. Recheck first.', cause: 'Done.', vte: 'Too soon: she still oozes.' } },
    { id: 'trend', label: 'Recheck', accept: ['labs'], ok: ['assess', 'care'], cue: function (s) { return '14 h: ' + now(s) + ', pressor coming down. Sites almost dry.'; }, ask: 'How do you know it is working?',
      why: '<b>Platelets 62, INR 1.6, fibrinogen 162.</b> Moving the right way: from 8 to 5 on the DIC score.',
      wrong: { plt: 'She has nearly stopped bleeding. Numbers first.', cryo: 'Numbers first.', ffp: 'Numbers first. More volume could flood her lungs.', cause: 'Done.', vte: 'Almost. See the trend first.' } },
    { id: 'vte', label: 'Clot risk', accept: ['vte'], ok: ['assess', 'care'], cue: function (s) { return '48 h: ' + labs(s) + '. No bleeding for a day. Two toes still dusky, in bed all day.'; }, ask: 'What do you raise on rounds?',
      why: '<b>Low-dose clot prevention, if the team agrees.</b> DIC clots too, and the bleeding has stopped.',
      wrong: { plt: '84, not bleeding, no procedure: no platelets for the number.', cryo: 'Fibrinogen is 240.', ffp: 'INR 1.3, no bleeding: volume without benefit.', labs: 'Just done.', cause: 'Done.' } }
  ];
  var WRONG_A = { hep: 'Full-dose heparin in a bleeding patient: only for selected cases when clotting is the main problem.', txa: 'It can lock small clots in her organs. Not routine in septic DIC.' };
  var STEPS_B = [
    { id: 'hold', label: 'Hold + call', accept: ['hold'], ok: ['assess'], cue: function (s) { return 'Mr. H, 63, day 7 after hip repair. Heparin SC is due now. Platelets 98 (228 two days ago). Left calf swollen. ' + now(s) + '.'; }, ask: 'What do you do first?',
      why: '<b>Dose held, provider called with a 4Ts score of 7.</b> Platelets fell 58% from 236, on day 7.',
      wrong: { sweep: 'Yes, but the dose in your hand comes first, with a call.', test: 'Next. What must not go in right now?', arga: 'Coming. First stop the heparin and call.', aptt: 'Nothing to measure yet.', oral: 'Not in new HIT.', wait: 'What must not go in right now?' } },
    { id: 'sweep', label: 'Sweep', accept: ['sweep'], ok: ['assess', 'test'], okWhy: { test: 'Sent. But heparin is still in the room.' }, cue: function () { return 'The order is stopped. His arterial line still runs on a pressure bag, and flushes sit on the table.'; }, ask: 'What else?',
      why: '<b>Pressure bag and flushes changed to plain saline.</b> Allergy band on, pharmacy told.',
      wrong: { arga: 'Right after this. Heparin is still dripping in.', hold: 'Done for the shots. What about the rest?', aptt: 'Not yet.', oral: 'Not in new HIT.', wait: 'Waiting while heparin drips in?' } },
    { id: 'treat', label: 'Treat', accept: ['arga'], ok: ['assess', 'test', 'sweep'], okWhy: { test: 'PF4 sent. Ultrasound: a clot in the left femoral vein. Results in a day. Wait for them?', sweep: 'Room is clean.' }, cue: function () { return 'Baseline aPTT 32, liver tests normal. The PF4 result will take a day. Ultrasound shows a leg vein clot.'; }, ask: 'Next?',
      why: '<b>Argatroban 2 mcg/kg/min × 80 kg = 9.6 mg/h</b>, two-nurse check. You do not wait for the PF4 result.',
      wrong: { wait: 'The score is high and he has a clot. Every hour counts.', oral: 'Warfarin first can kill skin and limbs in HIT.', aptt: 'Baseline is 32. Start the drug first.', hold: 'Done. He still has no protection from clots.' } },
    { id: 'aptt', label: 'aPTT', accept: ['aptt'], ok: ['assess'], cue: function () { return 'The drip has run for 2 h.'; }, ask: 'How do you know the rate is right?',
      why: '<b>aPTT 58: 1.8 × his baseline.</b> The goal is 48–96 s. No change.',
      wrong: { arga: 'Raise it without a number?', wait: 'Protocol asks for a lab at this point.', oral: 'Far too early.', test: 'Done. What shows the drip works?', hold: 'Done.', sweep: 'Done.' } },
    { id: 'wait', label: 'Too early', accept: ['wait'], ok: ['assess', 'aptt'], cue: function (s) { return 'Day 10: platelets ' + s.plt + ', INR 2.2 on argatroban. PF4 test positive. A new order: warfarin tonight.'; }, ask: 'What do you do?',
      why: '<b>Question the order.</b> Platelets are 112, not yet 150. The INR is high from argatroban, not from warfarin.',
      wrong: { oral: 'Too soon. What must recover first?', arga: 'Already running.', test: 'Already positive.', hold: 'Heparin is long gone. Look at the new order.', sweep: 'Room is clean.' } },
    { id: 'oral', label: 'Oral plan', accept: ['oral'], ok: ['assess', 'aptt'], cue: function (s) { return 'Day 12: platelets ' + s.plt + ', stable. Calf less swollen. He wants to go home.'; }, ask: 'Now what?',
      why: '<b>The oral plan can start per order:</b> a DOAC, or warfarin overlapped for at least 5 days, with the drip stopped only by protocol (the INR reads high on argatroban). He learns: "I must never get heparin unless a specialist says so."',
      wrong: { wait: '164 and stable: the wait is over.', arga: 'He can\'t go home on a drip.', test: 'Done.', hold: 'Done.', sweep: 'Done.' } }
  ];
  var WRONG_B = { give: 'Heparin is the cause. One more dose feeds the clots.', platb: 'He is clotting, not bleeding. Platelets are more fuel.', enox: 'Enoxaparin is still heparin: the antibody can react to it.' };
  D.sim = {
    ranges: RANGES, monitor: { extras: [X_PLT, X_INR, X_FIB], title: 'Coagulation simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Coagulation simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Ms. C', sub: 'oozing', bag: 'LR', start: 'Ms. C, 47, 70 kg, septic shock. Now she oozes.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (s) { return '<b>' + now(s) + ', ' + labs(s) + '.</b> <b>Take-home:</b> oozing from many sites = labs with fibrinogen. Fix the cause. Products for bleeding or a procedure, not for a number, unless platelets are very low. When bleeding stops, think clots.'; } },
      { id: 'b', label: 'Mr. H', sub: 'day 7 on heparin', bag: 'NS', start: 'Mr. H, 63, 80 kg, day 7 after hip repair, on heparin shots.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (s) { return '<b>Day 12: platelets ' + s.plt + '.</b> <b>Take-home:</b> platelets down by half on heparin = hold, call, sweep the room. Start a non-heparin drip before the test is back. No warfarin until 150.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Reassess patient + monitor', short: 'reassess', icon: 'steth', kind: 'test' },
      { id: 'plt', label: 'Platelets, 1 dose', short: 'platelets', icon: 'blood', kind: 'blood', only: ['a'] },
      { id: 'hep', label: 'Full-dose heparin drip', short: 'heparin', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'labs', label: 'Clotting labs + type and screen', short: 'labs', icon: 'flask', kind: 'test', only: ['a'] },
      { id: 'cryo', label: 'Cryo (fibrinogen), 10 units', short: 'cryo', icon: 'cube', kind: 'blood', only: ['a'] },
      { id: 'care', label: 'Pressure, no new sticks, no IM', short: 'precautions', icon: 'hand', kind: 'test', only: ['a'] },
      { id: 'cause', label: 'Push for source control', short: 'drain the source', icon: 'search', kind: 'test', only: ['a'] },
      { id: 'txa', label: 'Tranexamic acid', short: 'TXA', icon: 'block', kind: 'blood', only: ['a'] },
      { id: 'ffp', label: 'Plasma, 10–15 mL/kg', short: 'plasma', icon: 'drop', kind: 'blood', only: ['a'] },
      { id: 'vte', label: 'Ask about clot prevention', short: 'clot prevention', icon: 'legs', kind: 'test', only: ['a'] },
      { id: 'give', label: 'Give the heparin dose', short: 'heparin', icon: 'syringe', kind: 'blood', only: ['b'] },
      { id: 'sweep', label: 'Clear heparin from the room', short: 'sweep', icon: 'search', kind: 'test', only: ['b'] },
      { id: 'platb', label: 'Transfuse platelets', short: 'platelets', icon: 'blood', kind: 'blood', only: ['b'] },
      { id: 'hold', label: 'Hold the dose + call', short: 'hold + call', icon: 'phone', kind: 'test', only: ['b'] },
      { id: 'test', label: 'PF4 test + leg ultrasound', short: 'tests', icon: 'flask', kind: 'test', only: ['b'] },
      { id: 'enox', label: 'Switch to enoxaparin', short: 'enoxaparin', icon: 'syringe', kind: 'blood', only: ['b'] },
      { id: 'arga', label: 'Argatroban drip, per order', short: 'argatroban', icon: 'drop', kind: 'blood', only: ['b'] },
      { id: 'aptt', label: 'Send an aPTT', short: 'aPTT', icon: 'clock', kind: 'test', only: ['b'] },
      { id: 'oral', label: 'Start the oral blood thinner', short: 'oral plan', icon: 'cell', kind: 'blood', only: ['b'] },
      { id: 'wait', label: 'Wait, and clarify the plan', short: 'wait', icon: 'book', kind: 'test', only: ['b'] }
    ],
    init: function (sc) {
      var s = sc.id === 'a' ? { scn: 'a', hr: 118, sbp: 92, dbp: 50, spo2: 94, rr: 26, plt: 41, inr: 1.9, fib: 88 } : { scn: 'b', hr: 104, sbp: 128, dbp: 74, spo2: 95, rr: 20, plt: 98, inr: 1.1, fib: 390 };
      set(s, { t: 0, harm: false, ooze: sc.id === 'a' ? 2 : 0, known: sc.id === 'b', src: false, gp: 0, gc: 0, gf: 0, stage: 0, held: false, swept: false, arg: false, clot: sc.id === 'b' ? 1 : 1 });
      return s;
    },
    act: function (s, id) {
      var m = '', v = 'info';
      if (id === 'assess') { s.t += 2; m = 'Reassessed: ' + now(s) + (s.known ? '; platelets ' + s.plt : '') + '. ' + (s.scn === 'a' ? (s.ooze ? 'Sites ooze.' : 'Sites dry.') : (s.arg ? 'Calf softer.' : 'Calf swollen, foot warm.')); }
      else if (id === 'labs') { s.t += 20; s.known = true; if (s.stage === 1) { set(s, { plt: 62, inr: 1.6, fib: 162 }); m = 'Recheck: ' + labs(s) + '.'; s.stage = 2; day2(s); } else m = labs(s).replace('p', 'P') + '.'; v = s.fib < 150 ? 'critical' : 'normal'; }
      else if (id === 'cause') { s.t += 10; s.src = true; m = 'Source control on the way: drain the kidney.'; v = 'normal'; if (s.gp && s.gc && s.gf && !s.stage) { s.stage = 1; s.t += 390; s.ooze = 1; set(s, { hr: 102, sbp: 104, dbp: 58, spo2: 96, rr: 22 }); m += ' <b>Kidney drained.</b> ' + now(s) + '.'; } }
      else if (id === 'plt' || id === 'cryo' || id === 'ffp') {
        s.t += 30; s[id === 'plt' ? 'gp' : id === 'cryo' ? 'gc' : 'gf']++; m = { plt: 'Platelets in.', cryo: 'Cryoprecipitate in.', ffp: 'Plasma in, about 700 mL.' }[id]; v = 'normal';
        if (id === 'ffp' && s.gf > 1) { s.harm = true; s.spo2 = 88; m = 'More plasma: SpO₂ 88, crackles. <b>Too much volume.</b>'; v = 'critical'; }
        else if (s.gp && s.gc && s.gf && s.src && !s.stage) { s.stage = 1; s.t += 390; s.ooze = 1; set(s, { hr: 102, sbp: 104, dbp: 58, spo2: 96, rr: 22 }); m += ' <b>All three given, kidney drained.</b> ' + now(s) + '.'; }
        else if (!s.src) m += ' She still oozes: the infection keeps using them up.';
      } else if (id === 'care') { s.t += 5; m = 'Pressure held, dressings marked, draws grouped.'; v = 'normal'; }
      else if (id === 'vte') { s.t += 5; if (s.ooze) { m = 'The team says no: she still oozes.'; v = 'moderate'; } else { m = 'Low-dose clot prevention ordered, with daily platelets.'; v = 'normal'; } }
      else if (id === 'hep') { s.t += 60; s.harm = true; s.ooze = 3; set(s, { hr: 134, sbp: 78, dbp: 42 }); m = 'Bleeding from every site. ' + now(s) + '.'; v = 'critical'; }
      else if (id === 'txa') { s.t += 60; s.harm = true; m = 'Oozing slows a little, but the toes turn darker and urine stops.'; v = 'critical'; }
      else if (id === 'hold') { s.t += 5; s.held = true; m = 'Dose held. Heparin order stopped by the provider.'; v = 'normal'; }
      else if (id === 'sweep') { s.t += 15; s.swept = true; m = 'Plain saline in the pressure bag and flushes. Allergy band on.'; v = 'normal'; }
      else if (id === 'test') { s.t += 30; m = 'PF4 test sent. Ultrasound: <b>clot in the left femoral vein</b>.'; v = 'severe'; }
      else if (id === 'arga') { if (s.arg) { s.t += 5; m = 'Already running at 9.6 mL/h.'; } else if (!s.held || !s.swept) { s.t += 10; s.arg = true; s.harm = true; m = 'Argatroban runs while heparin is still in the room: <b>two blood thinners, and the cause goes on.</b>'; v = 'critical'; } else { s.t += 120; s.arg = true; m = 'Argatroban 9.6 mL/h (1 mg/mL). 2 h pass.'; v = 'normal'; } }
      else if (id === 'aptt') { s.t += 10; if (!s.arg) m = 'aPTT 32: his baseline.'; else if (s.stage) m = 'aPTT 60: in range.'; else { m = 'aPTT <b>58</b>, goal 48–96.'; v = 'normal'; if (s.held && s.swept) { s.t += 4320; s.stage = 1; set(s, { plt: 112, inr: 2.2, hr: 90, sbp: 126, dbp: 72, spo2: 96, rr: 18 }); m += ' <b>3 days later:</b> platelets 112.'; } } }
      else if (id === 'wait') { if (s.stage === 1) { s.t += 2880; s.stage = 2; set(s, { plt: 164, hr: 82, sbp: 124, dbp: 70, spo2: 97, rr: 16 }); m = 'Warfarin held until platelets recover. <b>2 days later:</b> platelets 164.'; v = 'normal'; } else if (s.stage === 2) { m = 'Nothing left to wait for.'; } else if (s.arg && s.held && s.swept) { s.t += 10; m = 'The drip is running. Protocol asks for an aPTT now: send it.'; } else { s.t += 1440; s.harm = true; s.spo2 = 86; s.hr = 128; s.plt = 61; m = 'A day later: sudden chest pain, SpO₂ 86, platelets 61. <b>The clot moved to his lungs.</b>'; v = 'critical'; } }
      else if (id === 'oral') { s.t += 60; if (s.plt >= 150) { m = 'Oral plan started, overlap per protocol. Heparin allergy taught back.'; v = 'normal'; } else { s.harm = true; m = 'Too early: purple, painful skin on the left foot two days later.'; v = 'critical'; } }
      else if (id === 'give' || id === 'enox') { s.t += 720; s.harm = true; s.plt = Math.max(28, s.plt - 40); s.hr = 118; m = 'Platelets ' + s.plt + ', the calf is tighter. <b>More heparin, more clot.</b>'; v = 'critical'; }
      else if (id === 'platb') { s.t += 60; s.harm = true; s.hr = 116; s.spo2 = Math.max(88, s.spo2 - 4); m = 'Platelets are up for an hour. The leg is worse, SpO₂ ' + s.spo2 + '.'; v = 'critical'; }
      return { text: m, sev: v };
      function day2(q) { q.t += 2040; q.ooze = 0; set(q, { hr: 88, sbp: 116, dbp: 64, spo2: 97, rr: 18, plt: 84, inr: 1.3, fib: 240 }); m += ' <b>By 48 h:</b> ' + labs(q) + '.'; }
    },
    derive: function (s) {
      var mp = kit().map(s), al = [], a = s.scn === 'a';
      if (mp < 65) al.push({ sev: 'critical', text: 'MAP ' + mp + ' &lt; 65.' });
      if (a && s.ooze > 1) al.push({ sev: 'critical', text: 'Bleeding from several sites.' });
      if (!a && !(s.held && s.swept)) al.push({ sev: 'critical', text: 'Heparin still reaches him.' });
      if (!a && s.held && s.swept && !s.arg) al.push({ sev: 'severe', text: 'No protection from clots.' });
      return {
        vitals: { hr: s.hr, sbp: s.sbp, dbp: s.dbp, spo2: s.spo2, rr: s.rr, pleth: mp < 70 ? 0.5 : 0.9, rhythm: s.hr > 100 ? 'stach' : 'sinus', plt: s.known ? s.plt : null, inr: s.known ? s.inr : null, fib: s.known ? s.fib : null },
        patient: { pallor: a && s.ooze > 1 ? 0.5 : 0.1, sweat: mp < 60 ? 0.6 : 0, mental: mp < 70 ? 2 : 0, rr: s.rr, neck: 0, urine: mp < 70 ? 0.2 : 0.6, conc: 0.4, mottle: a ? (s.ooze > 1 ? 1 : 0.3) : 0, crackles: s.spo2 < 90 ? 1 : 0 },
        alerts: al,
        labs: a ? [{ label: 'Bleeding', value: ['none', 'less', 'several sites', 'heavy'][s.ooze], sev: ['normal', 'moderate', 'severe', 'critical'][s.ooze] }, { label: 'Source', value: s.src ? 'being fixed' : 'open', sev: s.src ? 'normal' : 'critical' }] :
          [{ label: 'Heparin', value: s.held && s.swept ? 'gone' : 'present', sev: s.held && s.swept ? 'normal' : 'critical' }, { label: 'Argatroban', value: s.arg ? '9.6 mL/h' : 'off', sev: s.arg ? 'normal' : 'info' }],
        totals: [{ label: 'elapsed', value: s.t < 90 ? s.t + ' min' : s.t < 2880 ? (s.t / 60).toFixed(1) + ' h' : (s.t / 1440).toFixed(1) + ' days' }]
      };
    },
    checks: [
      { label: 'MAP ≥ 65', hint: 'Sepsis or bleeding', test: function (v) { return kit().map(v) >= 65; } },
      { label: 'Cause handled', hint: 'Source, or all heparin', test: function (v, s) { return s.scn === 'a' ? s.src : s.held && s.swept; } },
      { label: 'Platelets recovering', hint: 'Watch the trend', test: function (v, s) { return s.scn === 'a' ? (s.known ? s.plt > 60 : null) : s.plt >= 150; } },
      { label: 'Safe choices', hint: 'Bleeding, clotting, or both?', test: function (v, s) { return s.harm ? false : null; } }
    ]
  };

  /* ---------- quiz (15) ---------- */
  D.quiz = [
    { tag: 'First move', plan: [TP.coag, TP.meds],
      q: 'On day 6 of a heparin infusion, a patient\'s platelets have fallen from 240 to 105 (×10³/µL) and the right calf is newly swollen. What should the nurse do FIRST?',
      options: ['Ask for one dose of platelets before the ultrasound', 'Lower the heparin rate and repeat the count tonight', 'Stop the heparin and notify the provider', 'Request a change from heparin to enoxaparin'], answer: 2,
      why: 'A fall of more than 50% on day 6 with a possible new clot is HIT until proven otherwise. A lower rate or enoxaparin still feeds it, and platelets add fuel.' },
    { tag: 'Pattern', plan: [TP.coag],
      q: 'A patient with septic shock has platelets 48, PT 22 s, fibrinogen 90 mg/dL, a very high D-dimer and oozing IV sites. Which problem fits best?',
      options: ['Disseminated intravascular coagulation', 'Immune thrombocytopenia', 'Vitamin K deficiency', 'Heparin-induced thrombocytopenia'], answer: 0,
      why: 'Low platelets, long PT, low fibrinogen and high D-dimer with a trigger = DIC. ITP and HIT leave the PT and fibrinogen normal; vitamin K deficiency leaves the platelets normal.' },
    { tag: 'Priority', plan: [TP.coag, TP.sepsis],
      q: 'A patient has DIC from an infected, blocked bile duct. Which intervention is most likely to stop the DIC?',
      options: ['Scheduled plasma every 6 hours', 'Urgent drainage of the bile duct', 'A continuous infusion of tranexamic acid', 'A daily platelet transfusion'], answer: 1,
      why: 'DIC keeps going until its cause is treated. Products buy time for a bleeding patient; tranexamic acid is not routine and can worsen organ clots.' },
    { tag: 'Products', plan: [TP.blood, TP.coag],
      q: 'A patient with resolving DIC has platelets 38, INR 1.5 and fibrinogen 180. There is no bleeding and no procedure is planned. What should the nurse anticipate?',
      options: ['Transfusing platelets to reach 50', 'Giving plasma to correct the INR', 'Giving cryoprecipitate to reach 200', 'Close monitoring without transfusion'], answer: 3,
      why: 'Without bleeding or a procedure, products are not given just to fix these numbers. The under-50 threshold is for bleeding or high bleeding risk.' },
    { tag: 'Hidden source', plan: [TP.meds, TP.coag],
      q: 'HIT is confirmed and the heparin infusion is off. Which finding needs action right away?',
      options: ['Heparin 2 units/mL in the pressure bag', 'Saline flush syringes at the bedside', 'An argatroban infusion on its own pump', 'A wristband that lists a heparin allergy'], answer: 0,
      why: 'Every heparin source must go, even tiny amounts in flushes and pressure bags. The other three are correct HIT care.' },
    { tag: 'Warfarin', plan: [TP.meds],
      q: 'A patient with HIT is on argatroban. Platelets are 96 and the INR is 2.4. An order appears for warfarin 5 mg tonight. What is the best response?',
      options: ['Give it, because the INR is already in range', 'Give it and stop the argatroban at midnight', 'Clarify the order, because platelets have not recovered', 'Clarify the order, because warfarin needs a loading dose'], answer: 2,
      why: 'Warfarin waits until platelets recover (at least 150). Early use can cause skin death and limb loss. The INR of 2.4 comes from argatroban.' },
    { tag: 'Calculate', plan: [TP.meds],
      q: 'Argatroban is ordered at 2 mcg/kg/min for a 75 kg patient. The bag holds 1 mg/mL. What is the pump rate?',
      options: ['2.5 mL/h', '9 mL/h', '15 mL/h', '90 mL/h'], answer: 1,
      why: '2 × 75 = 150 mcg/min; × 60 = 9,000 mcg/h = 9 mg/h = 9 mL/h.' },
    { tag: 'TTP', plan: [TP.coag, TP.emerg],
      q: 'A confused patient has platelets 11, hemoglobin 7.4, normal PT and aPTT, and schistocytes on the smear. Which order should the nurse question?',
      options: ['ADAMTS13 level before treatment', 'Dialysis catheter for plasma exchange', 'High-dose methylprednisolone', 'Two doses of platelets now'], answer: 3,
      why: 'This is TTP. Platelets can feed the clots and are kept for life-threatening bleeding. The ADAMTS13 sample, plasma exchange and steroids are all correct.' },
    { tag: 'Sequence', plan: [TP.blood, TP.coag],
      q: 'Plasma exchange is about to start for suspected TTP. What must happen before the first plasma goes in?',
      options: ['The ADAMTS13 blood sample is drawn', 'The ADAMTS13 result is back', 'Platelets are raised above 50', 'The INR is corrected with vitamin K'], answer: 0,
      why: 'Donor plasma contains ADAMTS13 and would hide a low level. Draw it, then start: waiting for the result costs lives.' },
    { tag: 'ITP', plan: [TP.coag, TP.blood],
      q: 'A patient with known ITP and platelets of 6 has a new intracranial hemorrhage. Which plan should the nurse expect?',
      options: ['Oral prednisone alone with a recheck in 3 days', 'Emergency plasma exchange every day', 'High-dose steroids, IVIG and platelets together', 'No platelets, because they are never given in ITP'], answer: 2,
      why: 'In a life-threatening ITP bleed, treatments are given together: steroids and IVIG slow the destruction, platelets help right now. Plasma exchange is for TTP.' },
    { tag: 'Reversal', plan: [TP.meds, TP.emerg],
      q: 'A patient taking warfarin has an intracranial hemorrhage and an INR of 3.6. Which treatment should the nurse prepare?',
      options: ['Protamine sulfate and plasma', 'IV vitamin K and 4-factor PCC', 'Idarucizumab and IV vitamin K', 'Oral vitamin K and a repeat INR in 6 hours'], answer: 1,
      why: 'PCC replaces the missing factors within minutes, and vitamin K keeps the INR down. Protamine is for heparin, idarucizumab for dabigatran, and oral vitamin K is too slow.' },
    { tag: 'Reversal', plan: [TP.meds],
      q: 'Five minutes into a protamine infusion for heparin reversal, BP drops from 124/70 to 78/40 and the patient is flushed. What should the nurse do FIRST?',
      options: ['Stop the protamine and call for help', 'Slow the infusion to half the rate', 'Send an aPTT and an ACT', 'Give a second dose of heparin'], answer: 0,
      why: 'Protamine can cause severe low BP and anaphylaxis. Stop it first, then treat BP and airway. A lower rate still delivers the trigger.' },
    { tag: 'Massive transfusion', plan: [TP.blood, TP.resp],
      q: 'After 8 units of red cells and plasma, a trauma patient has a long QT, a falling BP and still oozes. Temperature is 36.4 °C. Which value should be checked and treated next?',
      options: ['Serum phosphate', 'Blood glucose', 'Serum magnesium', 'Ionized calcium'], answer: 3,
      why: 'Citrate in stored blood binds calcium. Low ionized calcium lengthens the QT, weakens the heart and slows clotting.' },
    { type: 'sata', tag: 'Precautions', plan: [TP.bleed, TP.family],
      q: 'A patient has platelets of 9. Which actions belong in the plan of care? Select all that apply.',
      options: ['Take a rectal temperature every 4 hours', 'Group blood draws and use existing lines', 'Give a stool softener as ordered', 'Give the flu vaccine into the deltoid muscle now', 'Report a new headache at once'], answer: [1, 2, 4],
      why: 'Fewer sticks, no straining, and fast reporting of a possible brain bleed. Rectal temperatures and IM injections can cause bleeding.' },
    { tag: 'Timing', plan: [TP.coag],
      q: 'A patient restarts heparin today. She last had it 3 weeks ago. By the next morning, platelets have dropped from 260 to 110. How should the nurse interpret the timing?',
      options: ['Too early for HIT, so continue the heparin', 'It fits HIT, because she had heparin recently', 'It fits ITP, because the fall was so fast', 'A laboratory error, because the fall is over 50%'], answer: 1,
      why: 'Antibodies from the last 30 days can still be there, so platelets can fall within a day. Without recent heparin, HIT usually needs 5–10 days.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Iba T, Levy JH, Maier CL, et al. Updated definition and scoring of disseminated intravascular coagulation in 2025: communication from the ISTH SSC Subcommittee on Disseminated Intravascular Coagulation. J Thromb Haemost. 2025;23(7):2356-2362. doi:10.1016/j.jtha.2025.03.038',
      'Wada H, Thachil J, Di Nisio M, et al. Guidance for diagnosis and treatment of disseminated intravascular coagulation from harmonization of the recommendations from three guidelines. J Thromb Haemost. 2013;11(4):761-767. PMID 23379279',
      'Levi M, Toh CH, Thachil J, Watson HG. Guidelines for the diagnosis and management of disseminated intravascular coagulation. Br J Haematol. 2009;145(1):24-33. PMID 19222477',
      'Cuker A, Arepally GM, Chong BH, et al. American Society of Hematology 2018 guidelines for management of venous thromboembolism: heparin-induced thrombocytopenia. Blood Adv. 2018;2(22):3360-3392. doi:10.1182/bloodadvances.2018024489',
      'Neunert C, Terrell DR, Arnold DM, et al. American Society of Hematology 2019 guidelines for immune thrombocytopenia. Blood Adv. 2019;3(23):3829-3866. PMID 31794604. Updated in Blood Adv. 2026. doi:10.1182/bloodadvances.2026021269',
      'Chowdhury SR, Sirotich E, Guyatt GH, et al. Guideline on the emergency management of critical bleeding in patients with immune thrombocytopenia. Blood Adv. 2026. doi:10.1182/bloodadvances.2025018818',
      'Zheng XL, Vesely SK, Cataland SR, et al. ISTH guidelines for treatment of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2020;18(10):2496-2502. doi:10.1111/jth.15010. Focused update: 2025;23(11):3711-3732. doi:10.1016/j.jtha.2025.06.002',
      'Metcalf RA, Nahirniak S, Guyatt G, et al. Platelet transfusion: 2025 AABB and ICTMG international clinical practice guidelines. JAMA. 2025;334(7):606-617. doi:10.1001/jama.2025.7529',
      '2020 ACC expert consensus decision pathway on management of bleeding in patients on oral anticoagulants. J Am Coll Cardiol. 2020;76(5):594-622. doi:10.1016/j.jacc.2020.04.053',
      'American Heart Association/American Stroke Association. 2026 guideline for the early management of patients with acute ischemic stroke. Stroke. 2026. doi:10.1161/STR.0000000000000513',
      'Ziai WC, Sheth KN, Mack WJ, et al. 2026 guideline for the management of spontaneous intracerebral hemorrhage. Stroke. 2026. doi:10.1161/STR.0000000000000541',
      'Holcomb JB, Tilley BC, Baraniuk S, et al. Transfusion of plasma, platelets, and red blood cells in a 1:1:1 vs a 1:1:2 ratio and mortality in patients with severe trauma: the PROPPR randomized clinical trial. JAMA. 2015;313(5):471-482. PMID 25647203',
      'US Food and Drug Administration. Communication on andexanet alfa (Andexxa), December 2025. US prescribing information: argatroban, Kcentra, Balfaxar, Praxbind, Cablivi, Privigen.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: scores, thresholds and doses were compared with abstracts and summaries of these guidelines and drug labels, not with their full text. The exception is the ASH 2018 HIT guideline: its drug table and recommendations were read. Where sources differ, the lesson says so. The lower argatroban start (0.5–1.2 mcg/kg/min) and the bivalirudin dose are in that table. The 10 mg vitamin K dose for a brain bleed comes from a news summary of the December 2026 guideline. Bleeding precautions and usual lab patterns are standard teaching.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
