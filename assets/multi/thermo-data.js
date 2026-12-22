/*
 * Thermoregulation — QUICK-format lesson (Multisystem, test plan I.E.21). Page data for ShockUI (exam, quiz) + IcpUI icpick (assets/skills/icp.js)
 * + HaiUI hatabs (assets/multi/hai.js) + ToxicUI txthermo, txtrio, txshiv (assets/multi/toxic.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 * No source was read in full for this page.
 *  STAGES     [S] mild 32-35, moderate 28-32, severe under 28 C (Wilderness Medical Society limits quoted in the Merck Manual). [S] Revised Swiss system 2021: goes by alert / voice / pain / no response and the risk of arrest, not by shivering (Musi 2021).
 *             [S] shivering stops at about 30-32 C; atrial fibrillation most common; VF risk rises near 28 C; J (Osborn) wave in most patients, not only from cold; afterdrop. Heart rates on the slider are examples [T].
 *  HANDLING   [S] gentle, flat, do not move the limbs (Wilderness Medical Society). [T] feel for a pulse up to 60 seconds, trunk before arms and legs, insulin weak when cold.
 *  COLD ARREST [S] AHA 2025 Part 10, extract of the AHA page: defibrillate once, if it fails defer more shocks until 30 C or more; defer epinephrine until 30 C or more; both class 2b, "may be reasonable".
 *             [S] ERC 2025 and Resuscitation Council UK 2025 extracts: up to 3 shocks, then wait until over 30 C; epinephrine from 30 C, every 6-10 min at 30-35 C. Sources differ, so the page says: follow the leader. [S] AHA 2025: good recovery possible after long arrest, ECMO rewarming where available. [L] cold arrest card: code-data.js, dysrhythmias-data.js.
 *  STOP LIMIT [S] potassium over 12 mmol/L was the usual limit in guidelines 2001-2021; a 2021 review: do not decide on one potassium value; HOPE score uses age, sex, cause, temperature, potassium, CPR time. [S] exceptions: deadly injury, chest frozen solid.
 *  HEAT       [S] SCCM 2025: active cooling, ice or cold water bath first, at least 0.155 C/min, to target within 30 minutes; no antipyretics, no dantrolene. [S] stop at about 39 C (Merck), 38.6 C in a lab study; sources differ. [S] over 40 C plus brain signs = heat stroke, brain signs matter more.
 *  MALIGNANT HYPERTHERMIA [S] succinylcholine or anesthetic gas; dantrolene 2.5 mg/kg, repeat; 100% oxygen at 10 L/min or more; stop cooling under 38 C; no calcium channel blocker; can come back, dantrolene for at least 24 h (MHAUS, MD Anderson, AAGBI, AORN extracts). [S] 20 mg vial = 60 mL sterile water; newer 250 mg vial = 5 mL.
 *             Arithmetic: 80 kg x 2.5 = 200 mg = 10 old vials (600 mL water), or 200 / 50 = 4 mL from one new vial (250 mg + 5 mL = 50 mg/mL, Ryanodex label extracts; the whole vial would be 250 mg). [S] first step: stop the trigger drugs, oxygen (label and MHAUS extracts). [S] MHAUS hotline 1-800-644-9737.
 *  NMS, SEROTONIN [L] mood-data.js, storm-data.js. [S] cyproheptadine, bromocriptine (reviews).
 *  AFTER ARREST [L] 32-37.5 C for at least 36 h if not following commands: code-data.js, enceph-data.js.
 *  BRAIN INJURY [S] 36.0-37.5 C, treat above 37.5 C (ESICM/NACCS 2024 for TBI; stroke consensus).  FEVER [T] set point, acetaminophen works in fever only.
 *  SHIVERING  [S] BSAS 0-3, goal 0 or 1; acetaminophen, buspirone, magnesium, warm skin first; sedation later; paralysis last (Columbia protocol summaries). Drug of each step [T]. Scale described in our own words.
 *  F = C x 9/5 + 32.
 * PATIENTS (fictional), quiz only: Mr. A, Ms. B, Mr. C, Mrs. D, Mr. E.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', CODE = '../skills/code-blue.html#rosc', ENC = '../neurological/encephalopathy.html', TBI = '../neurological/tbi.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '21. Thermoregulation' }],
    end: 'Done with temperature?',
    next: { pre: 'Next', label: 'Submersion injuries', href: 'submersion-injuries.html' },
    endLinks: [{ label: 'Skill: Code blue', href: '../skills/code-blue.html', icon: 'heart' }]
  };
  D.page = {
    title: 'Thermoregulation',
    lead: 'Too cold: gently warm. Too hot: cool now, ask why later.',
    eyebrow: 'CCRN test plan · Multisystem 21',
    format: { type: 'quick', min: 10 },
    hero: ['#10244f', '#8a2f4b', '#ffa94d'],
    chips: ['Core temp, not skin', 'Handle gently', 'Cool first'],
    sections: [
      { id: 'slide', nav: 'Thermometer', title: 'Key picture: slide the temperature', components: ['txthermo'] },
      { id: 'cold', nav: 'Too cold', title: 'Too cold: warm gently', components: ['icpick@cold'] },
      { id: 'look', nav: 'Too hot', title: 'Too hot: which kind?', components: ['hatabs@hTabs', 'icpick@hot', 'txtrio'] },
      { id: 'control', nav: 'Control it', title: 'Temperature control and shivering', components: ['txshiv', 'icpick@ttm'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.txthermo = { start: 31, zones: [
    { to: 28, sev: 'critical', name: 'Severe cold', hr: '28/min', ekg: 'very slow, big Osborn hump after the QRS', risk: .95, riskText: 'very high: VF, then asystole', wave: { rate: 28, qrs: .11, osb: 1, p: 0, qt: .66, t: .16 }, rows: [['brain', 'Body', 'no response, no shivering, stiff. Breaths and pulse are easy to miss.'], ['hand', 'Do', '<b>feel for a pulse up to 60 seconds.</b> Move him like glass. Think ECMO early.', 'do']] },
    { to: 32, sev: 'severe', name: 'Moderate cold', hr: '46/min', ekg: 'slow atrial fibrillation, Osborn hump', risk: .6, riskText: 'high: rough moves can start VF', wave: { rate: 46, qrs: .1, osb: .7, p: 0, irr: 1, qt: .56, t: .18 }, rows: [['brain', 'Body', 'sleepy, slurred. <b>Shivering fades: that is worse, not better.</b> Pees a lot, clots badly.'], ['hand', 'Do', 'flat and gentle, warm the trunk. The slow AF often goes away with warmth.', 'do']] },
    { to: 35, sev: 'moderate', name: 'Mild cold', shake: 1, hr: '104/min', ekg: 'fast, blurred by shivering', risk: .2, riskText: 'low', wave: { rate: 104, osb: .12, shiver: 1, qt: .36 }, rows: [['brain', 'Body', 'shivers hard, fumbles, mumbles, poor choices.'], ['txblanket', 'Do', 'dry, cover, warm air blanket. Warm sweet drink only if wide awake.', 'do']] },
    { to: 36, sev: 'mild', name: 'Cool', hr: '84/min', ekg: 'normal', risk: .08, riskText: 'very low', wave: { rate: 84 }, rows: [['eye', 'Think', 'after surgery, big transfusion, CRRT, or <b>sepsis</b> in an older patient.'], ['drop', 'Matters', 'cold blood clots badly, and wounds heal badly.']] },
    { to: 38, sev: 'normal', name: 'Normal', hr: '76/min', ekg: 'normal', risk: .03, riskText: 'none from temperature', wave: { rate: 76 }, rows: [['check', 'Goal', 'for most patients. Brain injury: keep it at or under 37.5 °C.'], ['thermo', 'Measure', '<b>core:</b> bladder, esophagus, or blood. Forehead and armpit can be far off.']] },
    { to: 40, sev: 'moderate', name: 'Too warm', hr: '108/min', ekg: 'sinus tachycardia', risk: .15, riskText: 'low', wave: { rate: 108, qt: .32 }, rows: [['brain', 'Fever', 'the brain <b>turned the thermostat up.</b> Acetaminophen can work. Find the infection.'], ['flame', 'Hyperthermia', 'the thermostat is fine, <b>heat can’t get out.</b> Acetaminophen does nothing.']] },
    { to: 41.5, sev: 'severe', name: 'Dangerous heat', hr: '136/min', ekg: 'very fast, check QRS and T waves', risk: .45, riskText: 'moderate: watch K⁺', wave: { rate: 136, qt: .27, t: .4 }, rows: [['brain', 'Body', 'confused, seizure, coma. Skin wet or dry.'], ['txfan', 'Do', '<b>cool now,</b> before the CT and before the labs.', 'do']] },
    { to: 99, sev: 'critical', name: 'Cells cook', hr: '152/min', ekg: 'very fast, tall T waves if K⁺ climbs', risk: .75, riskText: 'high', wave: { rate: 152, qt: .25, t: .6 }, rows: [['warn', 'Body', 'muscle breaks down, liver and kidneys fail, DIC, brain swells.'], ['txfan', 'Do', '<b>ice-water bath or the fastest way you have.</b> Every minute counts.', 'do']] }
  ], note: 'Sketch: rates and strips are examples, people differ. The hump (Osborn or J wave) is not only from cold. Staging in the field now goes by how awake he is, not by shivering.' };

  D.cold = { cols: 3, items: [
    { label: 'Gently', icon: 'hand', sev: 'severe', rows: [['hand', 'Do', '<b>flat, slow, together.</b> Cut wet clothes off. No rubbing.', 'do'], ['pulse', 'Watch', 'monitor on before you move him.'], ['syringe', 'Tubes', 'airway if he needs it. Keep a central line wire out of the heart.']] },
    { label: 'Warm him', icon: 'txblanket', sev: 'info', rows: [['txblanket', 'Mild', '<b>passive:</b> dry, blankets, warm room. He makes the heat.'], ['txfan', 'Moderate', '<b>active:</b> warm air blanket on the trunk, warm IV fluid, warm wet oxygen.'], ['heart', 'Severe', '<b>from inside:</b> warm lavage, best is ECMO if unstable or in arrest.']] },
    { label: 'Trouble', icon: 'warn', sev: 'severe', rows: [['thermo', 'Afterdrop', 'cold blood from the arms and legs comes back: <b>core falls more.</b> Trunk first.'], ['drop', 'Low BP', 'warm vessels open. Give warm fluid.'], ['flask', 'Labs', '<b>K⁺ and glucose swing.</b> Check often. Insulin works poorly when cold.']] },
    { label: 'Arrest', icon: 'bolt', sev: 'critical', rows: [['heart', 'Do', '<b>CPR and rewarming together,</b> call the ECMO center early.', 'do'], ['bolt', 'Under 30 °C', 'shocks and drugs work poorly. US 2025: one shock. If it fails, <b>more shocks and epinephrine can wait until 30 °C.</b> Europe: up to 3 shocks, then wait; epinephrine from 30 °C, every 6–10 minutes until 35 °C.'], ['info', 'So', 'sources differ. <b>Call out the core temperature,</b> the leader decides.']] },
    { label: 'Not dead yet', icon: 'clock', sev: 'info', rows: [['heart', 'Rule', '<b>not dead until warm and dead.</b> People woke up well after hours of CPR.'], ['txban', 'Except', 'deadly injury, or a chest frozen too hard to press.'], ['flask', 'K⁺', 'over 12 was the old limit for ECMO. Now: never one number alone, repeat it, use the HOPE score.']] },
    { label: 'Why cold?', icon: 'search', sev: 'moderate', rows: [['search', 'Look for', '<b>alcohol, drugs, sepsis, stroke, low glucose, slow thyroid,</b> a fall, no heat at home.'], ['check', 'Do', 'glucose, tox levels, TSH and cortisol per order. Social work before home.', 'do']] }
  ] };

  D.hTabs = { tabs: [{ label: 'Heat stroke', icon: 'flame', show: ['icpick@hot'] }, { label: 'Drug heat: 3 kinds', icon: 'txpill', show: ['txtrio'] }] };
  D.hot = { cols: 3, start: 1, items: [
    { label: 'Exhaustion', icon: 'drop', sev: 'moderate', rows: [['brain', 'Key', '<b>brain is fine.</b> Weak, headache, sweaty, usually under 40 °C (104 °F).'], ['check', 'Do', 'shade, fluids, cool cloths. Recheck: it can become heat stroke.', 'do']] },
    { label: 'Heat stroke', icon: 'flame', sev: 'critical', rows: [['brain', 'Key', '<b>hot plus confused,</b> seizing or out. Often over 40 °C (104 °F). Wet or dry skin.'], ['txfan', 'Cool first', '<b>cold-water or ice bath</b> is fastest. Not possible? Mist + fan, ice packs, cooling blanket. Aim for 30 minutes.', 'do'], ['thermo', 'Stop', 'near <b>39 °C (102.2 °F).</b> He keeps falling after you stop. Sources say 38.6 to 39.']] },
    { label: 'Don’t', icon: 'txban', sev: 'severe', rows: [['txban', 'No', '<b>acetaminophen, NSAID, aspirin:</b> they don’t help here and hurt liver, kidneys, clotting.', 'nv'], ['txban', 'No', 'dantrolene for heat stroke.', 'nv'], ['flask', 'Then', 'CK, K⁺, liver, INR, urine color. Seizure or shivering: benzodiazepine per order.', 'do']] }
  ] };
  D.txtrio = {
    heads: ['Malignant hyper­thermia', 'NMS', 'Serotonin'],
    rows: [
      { icon: 'syringe', label: 'Trigger', c: ['<b>succinyl­choline,</b> anesthesia gas', '<b>haloperidol,</b> metoclo­pramide, or Parkinson drug stopped', '<b>SSRI +</b> linezolid, tramadol, fentanyl'] },
      { icon: 'clock', label: 'Speed', c: ['<b>minutes,</b> rarely hours', '<b>days</b>', '<b>within a day</b>'] },
      { icon: 'legs', label: 'Muscles', c: ['hard jaw, then all over', 'stiff like a pipe, slow reflexes', '<b>foot beats,</b> jumpy'] },
      { icon: 'eye', label: 'Best clue', c: ['<b>ETCO₂ shoots up first,</b> heat comes late', 'very high CK', 'wide pupils, diarrhea'] },
      { icon: 'check', label: 'Do', c: ['stop the gas; <b>dantrolene 2.5 mg/kg IV,</b> repeat', 'stop drug, cool; bromocriptine or dantrolene only per order', 'stop drug, <b>benzo,</b> cool; maybe cypro­heptadine'] }
    ],
    more: [
      ['bolt', 'MH now', '<b>stop the gas, no more succinylcholine, call for the MH cart.</b> 100% oxygen, treat K⁺, cool, stop cooling under 38 °C. Hotline 1‑800‑644‑9737.', 'do'],
      ['syringe', 'Mixing', '80 kg × 2.5 = 200 mg: <b>ten old 20 mg vials</b> (60 mL sterile water each), or <b>4 mL from one 250 mg vial</b> (mixed with 5 mL sterile water = 50 mg/mL). Many hands.'],
      ['txban', 'Never', 'diltiazem or verapamil together with dantrolene.', 'nv'],
      ['clock', 'After', 'it can come back: watch 24 hours or more. Ask patients: “Trouble with anesthesia in your family?”']
    ]
  };

  D.txshiv = {
    title: 'Shivering: score it, climb one step', start: 2,
    items: [
      { label: '0 none', sev: 'normal', zone: 0, text: '<b>Goal.</b> Feel the neck and chest: nothing.' },
      { label: '1 mild', sev: 'mild', zone: 1, text: '<b>Neck and chest only.</b> Often felt or seen on the EKG first. Acceptable.' },
      { label: '2 mod', sev: 'severe', zone: 2, text: '<b>Arms too.</b> It burns oxygen and makes heat. Go up a step.' },
      { label: '3 severe', sev: 'critical', zone: 3, text: '<b>Whole body.</b> ICP and oxygen need climb. Go up fast.' }
    ],
    rungs: [{ t: 'Warm the skin', s: 'warm air on hands, feet, face + acetaminophen, buspirone, magnesium' }, { t: 'Light sedation', s: 'dexmedetomidine or an opioid' }, { t: 'Deeper sedation', s: 'propofol, airway secured' }, { t: 'Paralysis', s: 'last. Sedate first, EEG if you can' }],
    up: [1, 1, 2, 3], note: 'Bedside Shivering Assessment Scale (BSAS), in our words. Steps differ by hospital: follow your protocol.'
  };
  D.ttm = { cols: 3, items: [
    { label: 'After arrest', icon: 'heart', sev: 'info', rows: [['thermo', 'Goal', '<b>32–37.5 °C (89.6–99.5 °F) for at least 36 hours</b> if he does not follow commands. The team picks one number.'], ['txban', 'Above all', 'no fever. <a href="' + CODE + '">Pulse is back</a>, <a href="' + ENC + '">waking up</a>.', 'do']] },
    { label: 'Brain injury', icon: 'brain', sev: 'severe', rows: [['thermo', 'Goal', '<b>36–37.5 °C.</b> Treat above 37.5: heat feeds swelling. <a href="' + TBI + '">TBI</a>'], ['search', 'And', 'look for infection first. Brain-made fever is what is left.', 'do']] },
    { label: 'The device', icon: 'gauge', sev: 'info', rows: [['thermo', 'Two probes', 'one for the machine, one to check. Bladder probe lies when there is no urine.'], ['hand', 'Skin', 'look under the pads every shift or per policy.', 'do'], ['flask', 'Labs', 'cooling: K⁺ falls. <b>Rewarming: K⁺ rises, BP falls.</b> Slow, about 0.25 °C an hour per protocol.']] }
  ] };

  var TP = { th: 'Thermoregulation', mh: 'Risk factor recognition and management of malignant hyperthermia', ttm: 'targeted temperature management', dev: 'temperature monitoring and regulation devices', ec: 'extracorporeal membrane oxygenation (ECMO)' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['21. ' + TP.th] }, { label: 'Nursing actions', icon: 'check', items: [TP.mh] }, { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.ttm, TP.dev, TP.ec] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Cold and slow', plan: [TP.th], q: 'Mr. A was found in the snow. Core temperature 29 °C (84.2 °F), slow atrial fibrillation at 44, BP 92/56, he moans. Which action could harm him most?',
      options: ['A warm air blanket on his trunk', 'Warm IV fluid through a warmer', 'A quick, rough slide to the CT table', 'Leaving the slow AF untreated for now'], answer: 2, why: 'Under about 30 °C the heart is jumpy: a jolt can start VF. Move him flat and slowly. Slow AF from cold usually leaves with warming.' },
    { tag: 'After intubation', plan: [TP.mh], q: 'Ms. B, 70 kg, got succinylcholine for intubation. Ten minutes later her jaw is hard, ETCO₂ rose from 38 to 74 and HR is 146. Temperature 37.6 °C. What should the nurse prepare?',
      options: ['Dantrolene 175 mg IV', 'Acetaminophen 650 mg by tube', 'Diltiazem 20 mg IV', 'Cyproheptadine by tube'], answer: 0, why: '70 × 2.5 = 175 mg. A fast ETCO₂ rise with stiff muscles is malignant hyperthermia, and heat comes late. Diltiazem with dantrolene can cause a dangerous K⁺ rise.' },
    { tag: 'The hot roofer', plan: [TP.th, TP.dev], q: 'Mr. C, a roofer, is confused. Core temperature 41.2 °C (106.2 °F), HR 142, BP 98/50. What comes first?',
      options: ['Acetaminophen, then recheck in an hour', 'A head CT to look for a stroke', 'Dantrolene 2.5 mg/kg IV', 'Rapid cooling with cold water or ice'], answer: 3, why: 'Hot and confused is heat stroke. Minutes count: cool first, then scan. Acetaminophen and dantrolene do not help here.' },
    { tag: 'Shivering', plan: [TP.ttm, TP.dev], q: 'Mrs. D is on temperature control after cardiac arrest, sedated and ventilated. Her neck, chest and arms shake. Acetaminophen, buspirone, magnesium and warm air on her skin are already on. What is the best next step?',
      options: ['Stop temperature control for today', 'Ask for dexmedetomidine or an opioid', 'Give a paralytic without more sedation', 'Wait, since shaking keeps her warm'], answer: 1, why: 'Arms shaking is a 2. The base steps are on, so go up one step: light sedation. Paralysis is last and never without deep sedation.' },
    { tag: 'Which one?', plan: [TP.th], q: 'Mr. E takes sertraline and got linezolid this morning. Tonight he is sweaty and restless, 38.9 °C (102.0 °F), wide pupils, diarrhea. His foot beats when you push it up. What is most likely?',
      options: ['Serotonin syndrome', 'Neuroleptic malignant syndrome', 'Malignant hyperthermia', 'Heat exhaustion'], answer: 0, why: 'Two serotonin drugs, start within a day, clonus and diarrhea. NMS takes days and makes a stiff body with slow reflexes. Malignant hyperthermia follows anesthesia drugs.' }
  ];
  D.refs = {
    list: [
      'Paal P, et al. Accidental hypothermia: 2021 update. Int J Environ Res Public Health. 2022;19(1):501. PMC8744717.',
      'Musi ME, Sheets A, Zafren K, et al. Clinical staging of accidental hypothermia: the revised Swiss system. Resuscitation. 2021;162:182-187. doi:10.1016/j.resuscitation.2021.02.038.',
      'Merck Manual Professional Version. Hypothermia; Heatstroke. merckmanuals.com.',
      'European Resuscitation Council guidelines 2025: special circumstances in resuscitation. Resuscitation. 2025;215(suppl).',
      'Defibrillation in patients with accidental hypothermia and core temperatures ≤30 °C. Resuscitation. 2026. S0300-9572(26)00016-X.',
      'Part 10: adult and pediatric special circumstances of resuscitation: 2025 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2025;152(suppl 2). PMID 41122893.',
      'Barletta JF, et al. Society of Critical Care Medicine guidelines for the treatment of heat stroke. Crit Care Med. 2025;53(2):e490-e500. PMID 39982186.',
      'Malignant Hyperthermia Association of the United States. Managing a crisis; Dantrolene administration after an MH event. mhaus.org.',
      'Ryanodex (dantrolene sodium) for injectable suspension, 250 mg vial. US prescribing information (extracts on drugs.com and pdr.net).',
      'MD Anderson Cancer Center. Malignant hyperthermia clinical management algorithm. 2024.',
      'Perry PJ, Wilborn CA. Serotonin syndrome vs neuroleptic malignant syndrome: a contrast of causes, diagnoses, and management. Ann Clin Psychiatry. 2012;24(2):155-162. PMID 22563571.',
      'Lavinio A, et al. Targeted temperature control following traumatic brain injury: ESICM/NACCS best practice consensus recommendations. Crit Care. 2024. doi:10.1186/s13054-024-04951-x.',
      'Choi HA, et al. Prevention of shivering during therapeutic temperature modulation: the Columbia anti-shivering protocol. Neurocrit Care. 2011;14(3):389-394.',
      'Shivering: scores and protocols. Crit Care. 2012. PMC3389469.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and summaries only, no source in full. The 2025 US rule on cold arrest was read as a search extract of the AHA page, which says “may be reasonable”. Sources differ on shocks and drugs under 30 °C and on when to stop cooling. The goal after arrest matches our Code blue and Encephalopathy pages. Common teaching without a source opened: pulse check up to 60 seconds, the drug of each shivering step, rewarming speed after temperature control, K⁺ shifts. Rates, strips and risk bars are sketches. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders and your hospital’s temperature, malignant hyperthermia and code protocols.'
  };
  window.SHOCK_DATA = D;
})();
