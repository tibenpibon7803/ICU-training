/*
 * Life-threatening maternal/fetal complications — QUICK-format lesson (Multisystem, test plan I.E.11). Page data for ShockUI (exam, quiz) + IcpUI icpick
 * (assets/skills/icp.js) + HaiUI hatabs (assets/multi/hai.js) + HostsUI homap, hotilt, hopair, hostep, hofhr (assets/multi/hosts.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 * One paper was opened in full text and read in part (abruption). All else: extracts.
 *  BODY       [S] plasma up 40-50%, red cells about 20% (anesthesia review PMC6144551); output up about 30-45% (2025 critical care review); PaCO2 28-32, pH 7.40-7.47, 36-40 or more = tiring; airway swelling, smaller tube; left tilt relieves supine hypotension (NYSORA). [T] HR up 10-20, BP dips mid-pregnancy, Hb about 11, BP holds until 1-1.5 L lost, slow stomach.
 *  PREECLAMPSIA [L][S] SBP 160 or more OR DBP 110 or more (one is enough) for 15 min, treat within 30-60 min (AAFP summary of ACOG, ABEM alert); labetalol or hydralazine IV or oral nifedipine; no ACE inhibitor or ARB; from 20 weeks to 6 weeks after birth: hypertensive-crisis-data.js.
 *  MAGNESIUM  [S][L] 4-6 g IV over about 20 min, then 1-2 g/h (ACOG District II checklist; seizure-data.js). New seizure: 2 g more over 5 min (review). Calcium gluconate 1 g = 10 mL of 10% IV; checklist says 1-2 min, another protocol 3 min. Not in myasthenia gravis (label). Usually 24 h after birth.
 *             [S] levels, mEq/L: goal about 4-7, knee jerk lost 8-10, breathing slows 10-15, heart stops 25 and up (StatPearls); others say 20 or lower: sources differ. [T] reflex at the elbow with an epidural (searched, no source found); urine under 30 mL/h, breaths under 12 as call limits.
 *  HELLP      [S] LDH over 600, AST 70 or more, platelets under 100,000 (Tennessee); mostly within 48 h if after birth. [T] BP can be near normal. DIC: [L] coag-data.js.
 *  FETOMATERNAL [S] Kleihauer-Betke counts baby cells; Rh immune globulin 300 mcg covers about 30 mL of baby's whole blood; within 72 h (StatPearls, Merck/MSD). [T] fewer movements, sine-wave strip.
 *  EMBOLISM   [S] amniotic fluid: sudden low BP or arrest with low oxygen, in labor or within 30 min after, then DIC; pressor over fluid if the right heart fails; massive transfusion (2026 guideline, reviews). PE: [L] pulmonary-embolus-data.js.
 *  HEART      [S] peripartum cardiomyopathy: last month to 5 months after, EF under 45%. [L] no ACE inhibitor in pregnancy: cardiomyopathy-data.js.   SEPSIS [S] first-hour antibiotics, 30 mL/kg suggested (SMFM 67 summary). [T] group A strep.
 *  BLEEDING   [S] ACOG: 1,000 mL total or signs of low volume within 24 h; WHO 2025: 300 mL with an abnormal vital sign; 4 Ts; TXA 1 g over 10 min within 3 h, again after 30 min; methylergonovine 0.2 mg IM not with high BP; carboprost 0.25 mg IM not with asthma; misoprostol: fever; oxytocin fast IV push drops BP (AAFP, Perinatology.com, CMQCC, WHO).
 *             [T] 1 g on the scale = 1 mL.
 *  ABRUPTION  [F, in part] Brandt and Ananth 2023: a clinical diagnosis, blood may stay hidden, amount outside does not match how sick she is; hidden kind can kill the baby and cause DIC. [S] normal ultrasound does not rule it out (Merck/MSD).
 *  PREVIA     [S] painless; ultrasound before any finger exam; an exam can start massive bleeding (StatPearls, MSD). [T] bright red.
 *  ARREST     [S] AHA 2025 algorithm: push the uterus left if at or above the navel, IV above the diaphragm, stop magnesium and give calcium, fetal monitor off, early airway, delivery by 5 min. [L] code-data.js.
 *  FETAL STRIP [S] normal 110-160, variability 6-25; worst group: no variability with late or variable dips or slow rate, or sine wave (NICHD tables). Strips are drawn by formula.
 *  WARNING    [S] Maternal early warning: SBP under 90 or over 160, HR under 50 or over 120, SpO2 under 95%, urine under 35 mL/h for 2 h; versions differ.
 * PATIENTS (fictional), quiz only: Ms. A, Mrs. J, Ms. T, Mrs. O, Ms. K.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', HTN = '../cardiovascular/hypertensive-crisis.html#exceptions', DIC = '../hematology/coagulopathies.html#dic', SZ = '../neurological/seizure-disorders.html', PE = '../pulmonary/pulmonary-embolus.html', CM = '../cardiovascular/cardiomyopathy.html', CODE = '../skills/code-blue.html', SEP = 'sepsis.html', HYP = '../shock/hypovolemic.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '11. Maternal/fetal complications' }],
    end: 'Done with mother and baby?',
    next: { pre: 'Next', label: 'Obesity', href: 'obesity-complications.html' },
    endLinks: [{ label: 'Hypertensive crisis', href: '../cardiovascular/hypertensive-crisis.html', icon: 'heart' }]
  };
  D.page = {
    title: 'Life-threatening maternal/fetal complications (e.g., eclampsia, HELLP syndrome, maternal/fetal transfusion, placental abruption, placenta previa)',
    lead: 'Two patients in one bed. Save the mother first: that saves the baby.',
    eyebrow: 'CCRN test plan · Multisystem 11',
    format: { type: 'quick', min: 11 },
    hero: ['#4a1033', '#a8325e', '#f7a6b8'],
    chips: ['Belly off the big vein', 'Magnesium for seizures', 'Call OB early'],
    sections: [
      { id: 'body', nav: 'Her body', title: 'Key picture: what is normal in pregnancy?', components: ['hatabs@bTabs', 'homap', 'hotilt'] },
      { id: 'board', nav: 'Emergencies', title: 'Emergency board', components: ['hatabs@eTabs', 'icpick@em', 'icpick@mag'] },
      { id: 'bleed', nav: 'Bleeding', title: 'She is bleeding', components: ['hatabs@pTabs', 'hopair', 'icpick@pph'] },
      { id: 'arrest', nav: 'Arrest, baby', title: 'Arrest, and the baby’s monitor', components: ['hatabs@aTabs', 'hostep', 'hofhr', 'icpick@care'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.bTabs = { tabs: [{ label: 'Tap her body', icon: 'user', show: ['homap'] }, { label: 'Tilt her', icon: 'bed', show: ['hotilt'] }] };
  D.homap = { art: 'mom', alt: 'Pregnant woman from the side, baby in the uterus', cols: 3, items: [
    { label: 'Heart', x: 184, y: 96, sev: 'moderate', head: 'Heart: works harder', rows: [['pulse', 'Normal', 'HR up about 10–20. Output up by a third or more.'], ['warn', 'Not normal', '<b>HR over 120, chest pain, can’t lie flat.</b>', 'nv']] },
    { label: 'BP', x: 148, y: 136, sev: 'severe', head: 'BP: a bit lower', rows: [['gauge', 'Normal', 'dips in the middle months, back to her usual near the end.'], ['warn', 'Not normal', '<b>160 on top OR 110 below, for 15 minutes, is an emergency. One is enough.</b> SBP under 90 is too.', 'nv']] },
    { label: 'Blood', x: 158, y: 200, sev: 'critical', head: 'Blood: more, but thinner', rows: [['blood', 'Normal', 'plasma up 40–50%, red cells less: Hb near 11.'], ['warn', 'Trap', '<b>she can lose over a liter before BP falls.</b> Fast HR, pale, restless: act.', 'nv']] },
    { label: 'Lungs', x: 152, y: 100, sev: 'severe', head: 'Lungs: breathes for two', rows: [['lungs', 'Normal', '<b>PaCO₂ about 28–32.</b> Less air in store: SpO₂ drops fast.'], ['warn', 'Trap', '<b>PaCO₂ 40 is not normal here.</b> She is getting tired. Keep SpO₂ 95% or more.', 'nv']] },
    { label: 'Airway', x: 196, y: 68, sev: 'severe', head: 'Airway: swollen, bleeds easily', rows: [['hotube', 'So', 'smaller tube, best person first. No tube through the nose if you can avoid it.'], ['gi', 'Stomach', 'empties slowly: <b>suction ready, head up.</b>', 'do']] },
    { label: 'Uterus', x: 214, y: 172, sev: 'critical', head: 'Uterus: presses on the big vein', rows: [['hopush', 'From 20 weeks', 'flat on her back cuts the blood coming back to the heart.'], ['hand', 'Do', '<b>never flat: tilt her left.</b> See the next tab.', 'do']] }
  ] };
  D.hotilt = { modes: [
    { id: 'flat', label: 'Flat', sev: 'critical', flow: .45, flowText: 'low', text: '<b>The vein is squeezed shut.</b> BP falls, she feels faint, the baby gets less.' },
    { id: 'tilt', label: 'Tilted left', sev: 'normal', flow: 1, flowText: 'good', text: '<b>Wedge under her right hip.</b> This is how she lies in your ICU, from about 20 weeks.' },
    { id: 'push', label: 'Hands push', sev: 'normal', flow: .95, flowText: 'good', text: '<b>For CPR: she stays flat,</b> one person pushes the uterus to her left the whole time.' }
  ], note: 'A slice through the belly, seen from her feet. Bar is a sketch.' };

  D.eTabs = { tabs: [{ label: '9 emergencies', icon: 'warn', show: ['icpick@em'] }, { label: 'Magnesium', icon: 'flask', show: ['icpick@mag'] }] };
  D.em = { cols: 3, items: [
    { label: 'Preeclampsia', sev: 'critical', rows: [['eye', 'Clue', '<b>top number 160 or more, OR bottom number 110 or more,</b> headache, spots in her eyes, pain under the right ribs.'], ['syringe', 'Do', '<b>treat within 30–60 minutes:</b> labetalol or hydralazine IV, or oral nifedipine, per order. Plus magnesium. No ACE inhibitor. <a href="' + HTN + '">BP goals</a>', 'do']] },
    { label: 'Eclampsia', sev: 'critical', rows: [['bolt', 'Clue', '<b>a seizure,</b> pregnant or up to 6 weeks after.'], ['syringe', 'Do', 'left side, airway, oxygen. <b>Magnesium 4–6 g IV over about 20 minutes, then 1–2 g/h,</b> per protocol. Again a seizure? Often 2 g more. <a href="' + SZ + '">Seizures</a>', 'do'], ['hoban', 'Not', 'with myasthenia gravis. Weak kidneys: less.', 'nv']] },
    { label: 'HELLP', sev: 'critical', rows: [['flask', 'Name', '<b>H</b>emolysis (LDH over 600), <b>E</b>levated <b>L</b>iver enzymes, <b>L</b>ow <b>P</b>latelets (under 100,000).'], ['warn', 'Trap', '<b>looks like heartburn or flu.</b> BP can be near normal.', 'nv'], ['hobaby', 'Do', 'magnesium, blood ready, few needle sticks, <b>delivery.</b> Can start after birth. <a href="' + DIC + '">DIC lesson</a>', 'do']] },
    { label: 'Baby bleeds into mom', sev: 'severe', rows: [['info', 'What', 'maternal/fetal transfusion: baby’s blood leaks into her. After a crash, fall, abruption, or for no clear reason.'], ['eye', 'Clue', '<b>the baby moves less,</b> wavy heart strip.'], ['flask', 'Do', '<b>Kleihauer-Betke test</b> counts baby cells in her blood. Mother Rh-negative? <b>Rh immune globulin within 72 hours.</b> Big leak = more doses.', 'do']] },
    { label: 'Amniotic fluid embolism', sev: 'critical', rows: [['clock', 'Clue', '<b>sudden:</b> can’t breathe, BP gone, blue, in labor or within 30 minutes after. Then she bleeds from everywhere.'], ['hand', 'Do', 'CPR, airway, pressor, massive transfusion. Careful with fluid if the right heart fails.', 'do']] },
    { label: 'Weak heart', sev: 'severe', rows: [['heart', 'What', 'peripartum cardiomyopathy: last month to 5 months after birth.'], ['warn', 'Trap', '“just tired and swollen”. <b>Can’t lie flat, night cough: get an echo.</b>', 'nv'], ['drop', 'Do', 'diuretic, oxygen; no ACE inhibitor while pregnant. <a href="' + CM + '">More</a>', 'do']] },
    { label: 'Lung clot (PE)', sev: 'severe', rows: [['lungs', 'Clue', 'sudden short breath, fast HR, one swollen leg (often the left).'], ['syringe', 'Do', '<b>heparin or LMWH.</b> No warfarin, no DOAC in pregnancy. She may have the scan she needs. <a href="' + PE + '">PE lesson</a>', 'do']] },
    { label: 'Sepsis', sev: 'severe', rows: [['virus', 'Where', 'uterus, urine, breast, lungs, wound. Group A strep moves in hours.'], ['warn', 'Trap', 'her fast HR gets blamed on pregnancy.', 'nv'], ['bolt', 'Do', 'cultures, lactate, <b>antibiotics in the first hour,</b> find the source. <a href="' + SEP + '">Sepsis</a>', 'do']] },
    { label: 'Bleeding', sev: 'critical', rows: [['blood', 'Before birth', 'abruption or previa.'], ['blood', 'After birth', '1,000 mL in total, or any sign of low volume.'], ['flip', 'Next', 'both are right below: “She is bleeding”.']] }
  ] };
  var bar = function (x, c) { return '<svg viewBox="0 0 120 78" style="width:130px;margin:0 auto" role="img" aria-label="Magnesium level gauge"><path d="M12 66a48 48 0 0 1 96 0" fill="none" stroke="#e3eaf2" stroke-width="14"/><path d="M12 66a48 48 0 0 1 96 0" fill="none" stroke="' + c + '" stroke-width="14" pathLength="100" stroke-dasharray="' + x + ' 100"/><text x="60" y="66" text-anchor="middle">Mg²⁺</text></svg>'; };
  D.mag = { cols: 2, items: [
    { label: '1 Goal', icon: 'check', sev: 'normal', art: bar(22, '#2b8a3e'), rows: [['check', 'You see', 'warm, flushed, sleepy. <b>Knee jerk is there.</b>'], ['list', 'Every hour', 'knee jerk, breaths, SpO₂, urine. Calcium at the bedside.', 'do']] },
    { label: '2 Knee jerk gone', icon: 'legs', sev: 'moderate', art: bar(42, '#e8a500'), rows: [['warn', 'First alarm', '<b>stop the drip, call, send a level.</b>', 'do'], ['drop', 'Why', 'kidneys clear it. Urine under 30 mL/h: the level climbs.']] },
    { label: '3 Slow breaths', icon: 'lungs', sev: 'severe', art: bar(64, '#e8590c'), rows: [['lungs', 'Danger', 'under 12 a minute, weak, slurred.'], ['syringe', 'Do', 'drip off, bag-mask, <b>calcium gluconate 1 g IV</b> (10 mL of 10%) over about 3 minutes, per order.', 'do']] },
    { label: '4 Heart stops', icon: 'heart', sev: 'critical', art: bar(100, '#c92a2a'), rows: [['heart', 'Do', '<b>CPR, magnesium off, calcium IV.</b> Bigger calcium doses are used in arrest: the leader decides.', 'do']] }
  ], note: 'Levels differ by source: goal about 4–7 mEq/L, knee jerk lost near 8–10. Watch the patient, not only the number. With an epidural the knee jerk can be gone anyway: <b>check the reflex at the elbow</b> and follow your protocol.' };

  D.pTabs = { tabs: [{ label: 'Before birth', icon: 'hobaby', show: ['hopair'] }, { label: 'After birth', icon: 'blood', show: ['icpick@pph'] }] };
  D.hopair = { heads: ['Abruption', 'Previa'], art: ['abrupt', 'previa'], rows: [
    { icon: 'info', label: 'What', c: ['placenta <b>tears off</b> the wall', 'placenta <b>covers the way out</b>'] },
    { icon: 'warn', label: 'Pain', c: ['<b>bad pain, belly hard as a board</b>', '<b>no pain,</b> belly soft'] },
    { icon: 'blood', label: 'Blood', c: ['dark, little, or <b>hidden inside</b>', '<b>bright red,</b> all outside'] },
    { icon: 'search', label: 'Think of', c: ['crash, high BP, cocaine; <b>DIC</b>', 'past C-section, earlier spotting'] }
  ], more: [['hoban', 'Never', '<b>a finger exam of the vagina before ultrasound rules out previa.</b> It can start massive bleeding.', 'nv'], ['hand', 'Both', 'tilt left, 2 big IVs, type and cross, fibrinogen, Rh type, OB now. <b>A normal ultrasound does not rule out abruption.</b>', 'do']] };
  D.pph = { cols: 3, items: [
    { label: 'How much?', icon: 'gauge', sev: 'critical', rows: [['gauge', 'Alarm', '<b>1,000 mL in total, or any sign of low volume,</b> in 24 hours. WHO 2025: act at 300 mL if vitals are off.'], ['list', 'Do', '<b>weigh the pads:</b> 1 g = 1 mL. Add up out loud. <a href="' + HYP + '">Bleeding shock</a>', 'do']] },
    { label: 'Tone', icon: 'hand', sev: 'critical', rows: [['info', 'Most common', 'uterus soft, like dough.'], ['hand', 'Do', '<b>rub the top of the uterus until it is firm,</b> empty the bladder, oxytocin.', 'do']] },
    { label: 'Trauma', icon: 'hocut', sev: 'severe', rows: [['eye', 'Clue', '<b>firm uterus, still bleeding.</b> Tear, or a hidden pocket of blood: bad pain, pressure.'], ['phone', 'Do', 'OB looks and repairs.', 'do']] },
    { label: 'Tissue', icon: 'search', sev: 'severe', rows: [['eye', 'Clue', 'a piece of placenta left behind. The uterus can’t close.'], ['phone', 'Do', 'OB removes it. Ask: “Was the placenta complete?”', 'do']] },
    { label: 'Thrombin', icon: 'flask', sev: 'severe', rows: [['eye', 'Clue', 'oozing from IV sites: DIC. <b>Low fibrinogen comes early.</b>'], ['blood', 'Do', 'massive transfusion, fibrinogen, calcium, keep her warm. <a href="' + DIC + '">DIC lesson</a>', 'do']] },
    { label: 'Drugs', icon: 'syringe', sev: 'critical', rows: [['check', 'First', '<b>oxytocin drip,</b> never a fast push (BP drops). <b>TXA 1 g IV over 10 minutes, within 3 hours of birth.</b>', 'do'], ['hoban', 'High BP', 'no <b>methylergonovine.</b>', 'nv'], ['hoban', 'Asthma', 'no <b>carboprost.</b>', 'nv'], ['info', 'Misoprostol', 'fits both. Shivering and fever are common.']] }
  ] };

  D.aTabs = { tabs: [{ label: 'Arrest', icon: 'heart', show: ['hostep'] }, { label: 'Baby’s strip', icon: 'pulse', show: ['hofhr'] }, { label: 'Both', icon: 'hobaby', show: ['icpick@care'] }] };
  D.hostep = { items: [
    { icon: 'phone', t: 'Call three teams', s: 'code, <b>OB,</b> newborn team. Start a timer.' },
    { icon: 'heart', t: 'Normal CPR', s: 'flat, same place, same depth. <b>Shocks and drugs as usual.</b>' },
    { icon: 'hand', t: 'Push left', s: 'belly at the navel or higher: <b>two hands, no break.</b>' },
    { icon: 'syringe', t: 'IV above', s: '<b>arm or neck,</b> not the leg.' },
    { icon: 'flask', t: 'Magnesium on?', s: '<b>stop it, give calcium.</b> Take the baby’s monitor off.' },
    { icon: 'clock', t: 'Baby out by 5 min', s: 'no pulse yet? Delivery <b>right here,</b> for her too.' }
  ], note: 'Airway early, by the best person: she loses oxygen fast. Roles: <a href="' + CODE + '">Code blue</a>.' };
  D.hofhr = { items: [
    { label: 'Good', kind: 'ok', sev: 'normal', rows: [['check', 'Normal', '<b>110–160,</b> small shaky line, bumps up. The baby has oxygen.']] },
    { label: 'Late dips', kind: 'late', sev: 'severe', rows: [['warn', 'Meaning', 'dips start <b>after</b> each squeeze: too little oxygen.'], ['hand', 'Do', '<b>tilt left, fix her BP and SpO₂, call OB.</b>', 'do']] },
    { label: 'Flat, slow', kind: 'flat', sev: 'critical', rows: [['warn', 'Meaning', 'smooth line, under 110: <b>the baby is in deep trouble.</b>'], ['phone', 'Do', 'OB to the bedside now. Check <b>her</b> pulse: is it her heart you hear?', 'do']] },
    { label: 'Waves', kind: 'sine', sev: 'critical', rows: [['blood', 'Meaning', 'smooth, even waves: <b>the baby may be bleeding.</b>'], ['phone', 'Do', 'OB now, Kleihauer-Betke.', 'do']] }
  ], note: 'You don’t read the strip alone: <b>an OB nurse does.</b> Your job is to notice and call. Drawn examples.' };
  D.care = { cols: 3, items: [
    { label: 'Ask', icon: 'hotalk', sev: 'critical', rows: [['hotalk', 'Every woman', '<b>“Were you pregnant in the last 6 weeks?”</b> Eclampsia, clots, bleeding, sepsis come after birth too. A weak heart: up to months.', 'do']] },
    { label: 'Call OB if', icon: 'phone', sev: 'severe', rows: [['phone', 'Any of these', '<b>BP 160 or more on top or 110 or more below, headache, bleeding, fluid leak, pain or tight belly, baby moves less.</b>'], ['list', 'On day one', 'plan: who delivers, where, which number to call.', 'do']] },
    { label: 'Together', icon: 'hobaby', sev: 'normal', rows: [['heart', 'Do', '<b>baby at the bedside if safe,</b> or photos and video.', 'do'], ['drop', 'Milk', 'help her pump. Check drugs with pharmacy.'], ['face', 'Ask', 'about fear, sadness, bad memories.']] }
  ] };

  var TP = { m: 'Life-threatening maternal/fetal complications (e.g., eclampsia, HELLP syndrome, maternal/fetal transfusion, placental abruption, placenta previa)', em: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', fam: 'Provide patient and family-centered care' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['11. ' + TP.m] }, { label: 'Nursing actions', icon: 'check', items: [TP.em, TP.fam] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Magnesium', plan: [TP.em], q: 'Ms. A has eclampsia and gets magnesium 2 g/h. Now she is hard to wake, breathes 9 times a minute, and has no knee jerk. Urine was 15 mL in the last hour. What comes first?',
      options: ['Give 2 g more magnesium for a silent seizure', 'Slow the drip to 1 g/h and check her knee jerk again in one hour', 'Give labetalol IV', 'Stop the drip, support her breathing, get calcium gluconate'], answer: 3, why: 'No knee jerk and slow breaths mean too much magnesium. Little urine explains why. Slowing is not enough: stop it, and calcium gluconate 1 g IV per order turns the effect around.' },
    { tag: 'Which bleed?', plan: [TP.em], q: 'Mrs. J, 33 weeks pregnant, has sudden bright red bleeding. She has no pain and her belly is soft. BP 104/62, HR 112. Which order should the nurse question?',
      options: ['A vaginal exam by hand, now', 'Two large IV lines', 'Type and crossmatch', 'An ultrasound at the bedside'], answer: 0, why: 'Painless bright red bleeding fits placenta previa. A finger exam can tear it and start massive bleeding. Ultrasound comes first.' },
    { tag: 'Heartburn?', plan: [TP.em], q: 'Ms. T, one day after giving birth, has pain under her right ribs and feels sick. BP 148/94, platelets 68,000, AST 310, LDH 890. What is most likely?',
      options: ['Heartburn after a long labor', 'Normal blood changes after birth', 'HELLP syndrome', 'Placenta previa'], answer: 2, why: 'Red cells break (LDH), the liver hurts (AST), platelets fall: HELLP. It can start after birth, and the BP need not be extreme. Call OB now.' },
    { tag: 'Pick the drug', plan: [TP.em], q: 'Mrs. O bleeds after birth: 1,200 mL so far, uterus soft. Oxytocin and tranexamic acid are running. She has severe preeclampsia and asthma. Which next drug suits her best?',
      options: ['Methylergonovine IM', 'Misoprostol', 'Carboprost IM', 'A second magnesium load'], answer: 1, why: 'Methylergonovine can push her BP very high. Carboprost can close her airways. Magnesium relaxes the uterus. Keep rubbing the uterus and prepare blood.' },
    { tag: 'Code', plan: [TP.em], q: 'Ms. K, 31 weeks pregnant, has no pulse. CPR is running, her IV is in the right arm. Minute 2. What should a free helper do?',
      options: ['Roll her onto her left side for the compressions', 'Look for the baby’s heartbeat', 'Push the uterus to her left with both hands', 'Move the IV to the leg'], answer: 2, why: 'Pushing the uterus left opens the big vein while she stays flat, so CPR works. Searching for the baby’s heartbeat wastes time. Plan for delivery by 5 minutes.' }
  ];
  D.refs = {
    list: [
      'Gestational hypertension and preeclampsia: ACOG Practice Bulletin, Number 222. Obstet Gynecol. 2020;135(6):e237-e260.',
      'Gestational hypertension and preeclampsia: a practice bulletin from ACOG. Am Fam Physician. 2019 Nov 15, page 649. aafp.org.',
      'ACOG District II. Eclampsia checklist. scdhhs.gov.',
      'StatPearls. Magnesium sulfate; Placenta previa; HELLP syndrome. ncbi.nlm.nih.gov/books.',
      'Brandt JS, Ananth CV. Placental abruption at near-term and term gestations: pathophysiology, epidemiology, diagnosis, and management. Am J Obstet Gynecol. 2023. doi:10.1016/j.ajog.2022.06.059. PMC10176440.',
      'Merck Manual Professional Version. Placental abruption; Placenta previa; Hemolytic disease of the fetus and neonate. merckmanuals.com.',
      'Management of postpartum hemorrhage: recommendations from FIGO. Am Fam Physician. 2023 Apr. aafp.org.',
      'California Maternal Quality Care Collaborative. Medications for postpartum hemorrhage (appendix R). cmqcc.org.',
      'World Health Organization. Guidelines on postpartum haemorrhage. 2025. NBK619233.',
      'American Heart Association. Adult cardiac arrest in pregnancy algorithm. 2025. cpr.heart.org.',
      'Amniotic fluid embolism: principles of early clinical management. PMID 31376394.',
      'Amniotic fluid embolism, number 11, 2026. Rev Bras Ginecol Obstet. scielo.br.',
      'Society for Maternal-Fetal Medicine. Consult series #67: maternal sepsis.',
      'Peripartum cardiomyopathy: risks, diagnosis and management. PMID 37163197.',
      'Physiological and anatomical changes of pregnancy: implications for anaesthesia. Indian J Anaesth. 2018. PMC6144551.',
      'Arnold JJ, Gawrys BL. Intrapartum fetal monitoring. Am Fam Physician. 2020;102(3):158-167.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the abruption review was opened in full text and read in part. All others: search extracts only. The ACOG bulletin was not opened; its numbers match our Hypertensive crisis page. Sources differ on magnesium levels, calcium speed (1–3 minutes) and when to act on bleeding (300, 500 or 1,000 mL). Common teaching without a source opened: HR and Hb changes, BP holding until late, urine 30 mL/h and 12 breaths as limits, the elbow reflex with an epidural, fetal wave pattern, 1 g = 1 mL. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders and your hospital’s obstetric emergency protocols.'
  };
  window.SHOCK_DATA = D;
})();
