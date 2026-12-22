/*
 * Submersion injuries (drowning) — QUICK-format lesson (Multisystem, test plan I.E.19). Page data for ShockUI (exam, quiz) + IcpUI icpick, icorder
 * (assets/skills/icp.js) + HaiUI hatabs (assets/multi/hai.js) + ToxicUI txlung (assets/multi/toxic.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 * No source was read in full for this page.
 *  WORD       [S] drowning = breathing trouble from being under or in liquid (WHO 2005 consensus); near, dry, wet, secondary drowning no longer used (WHO Bulletin, reviews). The test plan still prints "near-drowning".
 *  LUNG       [S] water damages and washes out surfactant, air sacs flood, ARDS-like picture (Szpilman 2012 text extract; Crit Care 2021 review). SpO2 numbers in the drawing are examples [T].
 *  WATER      [S] fresh or salt: no important difference in care or lung injury (EMS white paper, MSD Manual).
 *  RESCUE     [S] AHA/AAP 2024 update: CPR with breaths for all; trained rescuers start with breaths, then compressions; breaths before the AED; oxygen if available; everyone who needed any help goes to the hospital, even after breaths only. [T] two first breaths, 30:2, place the AED on a dried chest.
 *             [S] no abdominal thrusts or head-down position: delay breaths, more vomiting; 30-85% vomit. [S] neck injury very rare (0.009% in one source; others say more after dives): protect the neck only with a sign or a dive, fall, crash.
 *  ICU        [S] ventilation borrowed from ARDS guidance; no routine preventive antibiotics (military guideline 2025), unless very dirty water (another source); no routine steroids (Wilderness Medical Society 2016 report). [L] VT 6 mL/kg predicted, plateau 30 or less: ards lesson. [T] higher PEEP early, slow wean.
 *             [S] not enough evidence for or against planned cooling (Wilderness Medical Society 2024). [L] 32-37.5 C for at least 36 h after arrest: code-data.js. [L] outcome testing 72 h or more after normal temperature: enceph-data.js.
 *  WATCH      [S] 4-8 h observation; sources differ (6 h, 4-8 h, at least 8 h); most who worsen do so early.
 *  OUTCOME    [S] time under water is the strongest sign: under 5 min mostly good, over 25 min almost always fatal in that review (Quan 2016); ice-cold water is a possible exception, sources disagree.
 *  WHY        [T] seizure, long QT, alcohol, stroke, heart attack, low glucose, trauma, self-harm. [T] prevention line.
 * PATIENTS (fictional), quiz only: Mr. L, Ms. M, Mr. N, Mrs. O, Mr. P.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', ARDS = '../pulmonary/ards.html#vent', ENC = '../neurological/encephalopathy.html', SI = '../behavioral/suicidal-ideation.html', QT = '../cardiovascular/conduction-defects.html', SZ = '../neurological/seizure-disorders.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '19. Submersion injuries' }],
    end: 'Done with drowning?',
    next: { pre: 'Next', label: 'Multisystem list', href: LIST },
    endLinks: [{ label: 'Lesson: ARDS', href: '../pulmonary/ards.html', icon: 'lungs' }, { label: 'Lesson: Thermoregulation', href: 'thermoregulation.html', icon: 'thermo' }]
  };
  D.page = {
    title: 'Submersion injuries (near-drowning)',
    lead: 'The problem is oxygen. So is the answer.',
    eyebrow: 'CCRN test plan · Multisystem 19',
    format: { type: 'quick', min: 8 },
    hero: ['#0a2a43', '#0f6f8f', '#74c0fc'],
    chips: ['Breaths first', 'PEEP opens the lung', 'Say “drowning”'],
    sections: [
      { id: 'lung', nav: 'Key picture', title: 'Key picture: water in the lung', components: ['txlung'] },
      { id: 'rescue', nav: 'Rescue', title: 'Rescue: breaths first', components: ['icorder'] },
      { id: 'icu', nav: 'ICU care', title: 'In the ICU', components: ['hatabs@iTabs', 'icpick@icu', 'icpick@why'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.txlung = { cols: 5, items: [
    { label: 'Normal', sev: 'normal', spo2: 98, sacs: ['ok', 'ok', 'ok'], text: '<b>Yellow ring = surfactant,</b> the soap that keeps air sacs open. Blood picks up oxygen in all three.' },
    { label: 'Water in', sev: 'severe', spo2: 84, sacs: ['wet', 'wet', 'ok'], text: '<b>A little water is enough.</b> Fresh or salt hardly matters: same harm, same care. The soap washes off.' },
    { label: 'No soap', sev: 'severe', spo2: 80, sacs: ['bare', 'shut', 'wet'], text: '<b>Foam and collapse.</b> Air sacs snap shut. Foam at the mouth? Don’t chase it with suction: push oxygen in.' },
    { label: 'Shunt', sev: 'critical', spo2: 72, sacs: ['shut', 'shut', 'bare'], text: '<b>Blood passes and picks up nothing.</b> So more oxygen alone helps little. This is ARDS, sometimes hours later.' },
    { label: 'PEEP', sev: 'normal', spo2: 94, sacs: ['peep', 'peep', 'peep'], text: '<b>Pressure opens them again.</b> Awake: CPAP or BiPAP. Not awake or tiring: tube and PEEP. Soap needs days to come back, so <b>don’t drop PEEP fast.</b>' }
  ], note: '<b>Say “drowning”.</b> It is the word for those who live and those who die. “Near”, “dry” and “secondary” drowning are old words; the test plan still prints one. SpO₂ values are examples.' };

  D.icorder = {
    title: 'Pulled from the pool, not breathing', intro: 'You are the trained nurse on the deck. No pulse felt.',
    items: [
      { id: 'out', text: 'Out of the water, shout for 911 and AED', after: [], early: 'He is still in the water, and you are alone.', why: 'Reach or throw, don’t become the second victim.' },
      { id: 'br', text: 'Open the airway, give 2 breaths', after: ['out'], early: 'Get him out and get help on the way.', why: '<b>His heart stopped because of no oxygen.</b> So air comes first here. Foam? Breathe through it.' },
      { id: 'cpr', text: 'Compressions and breaths, 30 to 2', after: ['br'], early: 'Drowning is different: breaths come first.', why: 'Not hands-only, if you can give breaths. Add oxygen as soon as it is there.' },
      { id: 'aed', text: 'Dry the chest, AED on', after: ['cpr'], early: 'CPR with breaths must be running first. Most have no shockable rhythm.', why: 'Use it when it arrives, but never let it delay the breaths.' },
      { id: 'vom', text: 'He vomits: roll him, clear, go on', after: ['cpr'], early: 'That comes later.', why: 'Very common. Roll as one piece if the neck could be hurt.' },
      { id: 'hos', text: 'Hospital, even if he wakes up', after: ['aed', 'vom'], early: 'He needs you here first.', why: 'Everyone who needed help, even breaths only, gets checked.' }
    ],
    done: '<b>Never push on the belly to “get the water out”:</b> it delays air and brings vomit. Neck collar only after a dive, a fall, a crash, or with signs of injury.'
  };

  D.iTabs = { tabs: [{ label: 'Care', icon: 'bed', show: ['icpick@icu'] }, { label: 'Why did he go under?', icon: 'search', show: ['icpick@why'] }] };
  D.icu = { cols: 3, items: [
    { label: 'Lungs', icon: 'lungs', sev: 'severe', rows: [['lungs', 'Do', '<b>PEEP early, small breaths,</b> 6 mL/kg predicted weight, plateau 30 or less. <a href="' + ARDS + '">ARDS settings</a>', 'do'], ['warn', 'Watch', 'belly full of swallowed water: stomach tube. Sudden worse: pneumothorax?'], ['drop', 'Fluid', 'enough for BP, no more. Lungs are wet.']] },
    { label: 'Skip', icon: 'txban', sev: 'moderate', rows: [['txban', 'Not routine', '<b>preventive antibiotics, steroids.</b>', 'nv'], ['flask', 'Antibiotic if', 'fever, new sputum or patch after day 1–2, or the water was sewage. Culture first. Tell the lab which water.', 'do'], ['txban', 'No', 'diuretic just because the X-ray is white.', 'nv']] },
    { label: 'Brain', icon: 'brain', sev: 'critical', rows: [['brain', 'Matters most', '<b>no low oxygen, no low BP, no fever, no seizure, no high or low CO₂, glucose steady.</b>', 'do'], ['thermo', 'After arrest', '32–37.5 °C for at least 36 hours if not following commands.'], ['bed', 'Head', '30° up if BP allows. Pupils and movement each hour.']] },
    { label: 'Cold', icon: 'snow', sev: 'info', rows: [['thermo', 'Do', 'wet clothes off, core temperature, warm gently. <a href="thermoregulation.html#cold">How</a>', 'do'], ['clock', 'Remember', 'under 30 °C: don’t stop early.']] },
    { label: 'Looks fine', icon: 'clock', sev: 'moderate', rows: [['clock', 'Watch', '<b>4 to 8 hours,</b> per policy. Lungs can worsen late.'], ['eye', 'Call', '<b>new cough, faster breaths, SpO₂ under 95%, crackles, sleepy.</b>', 'do'], ['check', 'Home', 'only with normal lungs, SpO₂ and mind, and someone with him.']] },
    { label: 'Outlook', icon: 'user', sev: 'info', rows: [['clock', 'Best clue', '<b>time under water.</b> Under 5 minutes: mostly good. Over 25: survival is rare. Ice-cold water may be different.'], ['eye', 'Good sign', 'awake or moving with purpose on arrival.'], ['txtalk', 'Family', '“We don’t know yet. We will know more in days, not hours.” <a href="' + ENC + '">Why we wait</a>', 'do']] }
  ] };
  D.why = { cols: 3, items: [
    { label: 'Brain', icon: 'brain', sev: 'severe', rows: [['search', 'Think', '<b>seizure, stroke, low glucose,</b> head injury from a dive.'], ['check', 'Do', 'glucose now. Home seizure drugs? Level and restart. <a href="' + SZ + '">Seizures</a>', 'do']] },
    { label: 'Heart', icon: 'heart', sev: 'severe', rows: [['search', 'Think', 'heart attack, or <b>long QT: swimming can set it off.</b>'], ['pulse', 'Do', '12-lead, QTc, troponin. Good swimmer or fainting in the family? Say it. <a href="' + QT + '">Long QT</a>', 'do']] },
    { label: 'Alcohol, drugs', icon: 'glass', sev: 'moderate', rows: [['search', 'Think', 'common in adults. Also held breath too long.'], ['check', 'Do', 'levels per order, watch for withdrawal in the next days.', 'do']] },
    { label: 'On purpose?', icon: 'txtalk', sev: 'critical', rows: [['txtalk', 'Ask', 'alone and kindly: <b>“Were you trying to end your life?”</b> <a href="' + SI + '">How to ask</a>', 'do'], ['phone', 'Help', '988, call or text. Someone hurt him, or no one watched? Follow the abuse policy.']] },
    { label: 'Trauma', icon: 'spine', sev: 'moderate', rows: [['search', 'Think', 'dive, slide, boat, surf.'], ['spine', 'Do', 'collar and CT <b>only then,</b> or if he can’t move, has neck pain or face injury.', 'do']] },
    { label: 'Prevent', icon: 'check', sev: 'normal', rows: [['check', 'One line', '<b>life jacket, no alcohol, never alone,</b> a fence and an adult watching. Learn CPR with breaths.', 'do'], ['user', 'Seizures', 'showers, not baths.']] }
  ] };

  var TP = { sub: 'Submersion injuries (near-drowning)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', fam: 'Provide patient and family-centered care' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['19. ' + TP.sub] }, { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.fam] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First move', plan: [TP.sub, TP.emerg], q: 'Mr. L is pulled from a lake. He does not breathe and has no pulse. A trained nurse is there. What should come first?',
      options: ['Belly thrusts to push the water out', 'Rescue breaths, then compressions', 'AED pads before anything else', 'Compressions only until EMS arrives'], answer: 1, why: 'His heart stopped from lack of oxygen, so breaths come first. Belly thrusts delay air and cause vomiting. The AED is used when it arrives, without delaying breaths.' },
    { tag: 'Oxygen stays low', plan: [TP.sub], q: 'Ms. M is intubated after drowning. SpO₂ is 85% on FiO₂ 100% and PEEP 5. X-ray: white patches on both sides, no pneumothorax. BP 118/70. Which change fits best?',
      options: ['A larger tidal volume of 10 mL/kg', 'A diuretic to dry out the lungs', 'IV steroids and a wide antibiotic', 'A step up in PEEP per protocol'], answer: 3, why: 'The air sacs collapsed because the surfactant is gone. Oxygen cannot reach the blood until they open: PEEP. Big breaths injure the lung. Steroids and antibiotics are not routine.' },
    { tag: 'Looks fine', plan: [TP.sub], q: 'Mr. N, 24, got two rescue breaths at the beach. Now he is awake, SpO₂ 98%, lungs clear. “Can I go home?” It is 30 minutes later. What is the best answer?',
      options: ['“We should watch your lungs for some hours.”', '“Yes, your oxygen level is normal now.”', '“You need antibiotics for a week first.”', '“You must stay in the ICU for three days.”'], answer: 0, why: 'Lungs can get worse in the first hours. Many hospitals watch 4 to 8 hours. A normal first check is good news, not the end.' },
    { tag: 'Why?', plan: [TP.sub], q: 'Mrs. O, 33, a strong swimmer, went under in a quiet pool. No alcohol. Her sister faints during sport. Which test is most useful to find the cause?',
      options: ['A sputum culture', 'An X-ray of the neck', 'A 12-lead EKG with QTc', 'A serum sodium'], answer: 2, why: 'A good swimmer who suddenly goes under, plus fainting in the family: think long QT. Swimming can trigger it.' },
    { tag: 'Family', plan: [TP.sub, TP.fam], q: 'Mr. P was under water for about 10 minutes. It is hour 12, he is on temperature control and does not wake. His wife asks if he will be the same again. What is the best reply?',
      options: ['“No, ten minutes is too long for anyone.”', '“Yes, he is young, he will be fine.”', '“It is too early to know. Let’s ask the team.”', '“Please don’t think about that right now.”'], answer: 2, why: 'Be honest: sedation and cooling hide the brain, and testing comes days later. Both false hope and a verdict at hour 12 harm. Offer a talk with the team.' }
  ];
  D.refs = {
    list: [
      'Dezfulian C, et al. 2024 American Heart Association and American Academy of Pediatrics focused update on special circumstances: resuscitation following drowning. Circulation. 2024;150(23):e501-e516. doi:10.1161/CIR.0000000000001274. PMID 39530204.',
      'Davis CA, et al. Wilderness Medical Society clinical practice guidelines for the treatment and prevention of drowning: 2024 update. Wilderness Environ Med. 2024;35(1 suppl):94S-111S. PMID 38379489.',
      'Szpilman D, Bierens JJLM, Handley AJ, Orlowski JP. Drowning. N Engl J Med. 2012;366(22):2102-2110. doi:10.1056/NEJMra1013317.',
      'van Beeck EF, et al. A new definition of drowning: towards documentation and prevention of a global public health problem. Bull World Health Organ. 2005. PMID 16302042.',
      'Quan L, et al. Predicting outcome of drowning at the scene: a systematic review and meta-analyses. Resuscitation. 2016;104:63-75.',
      'Joint Trauma System. Drowning management. Clinical practice guideline ID 64. March 17, 2025.',
      'Mott TF, Latimer KM. Prevention and treatment of drowning. Am Fam Physician. 2016;93(7):576-582.',
      'Merck Manual Professional Version. Drowning. merckmanuals.com.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and summaries only, no source in full. Sources differ on watch time (6, 4–8 or at least 8 hours), on antibiotics after very dirty water, and on whether cold water improves the outlook. Ventilator goals match our ARDS page, temperature after arrest our Code blue page. Common teaching without a source opened: two first breaths, slow PEEP wean, the list of causes, prevention line. The air sacs are a sketch. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders and your hospital’s protocols. In danger now, in the US: call or text 988.'
  };
  window.SHOCK_DATA = D;
})();
