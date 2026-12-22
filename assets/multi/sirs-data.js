/*
 * SIRS — STANDARD-format lesson, short version (Multisystem 20, test plan I.E.20). Page data for ShockUI + CardioUI spot + LessonUI (redflags, case)
 * + IcpUI icpick (assets/skills/icp.js) + MultiUI mualarm, mucheck, muscores, mubed (assets/multi/mods.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract, summary or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  No full text could be opened: PMC asked for a CAPTCHA (stopped there). So nothing below is [F].
 *  CRITERIA  [S] Two or more of: temp over 38 or under 36 C, HR over 90, RR over 20 or PaCO2 under 32, WBC over 12,000 or under 4,000 or over 10% bands (ACCP/SCCM consensus 1992, as listed in later tables). [L] same limits on the pancreatitis and rapid response pages.
 *  TOO LOUD  [S] 47% of 269,951 ward patients met 2 or more at least once during the stay; 14.5% on arrival (Churpek 2015). [S] About 90% of ICU patients at some point (quoted in a later paper by the same group).
 *  TOO QUIET [S] 12.1% (1 in 8) of ICU patients with infection and organ failure had fewer than 2 (Kaukonen 2015).
 *  SEPSIS-3  [S] Infection plus SOFA up by 2 or more (Singer 2016). [L] distributive shock page.
 *  qSOFA     [L] RR 22 or more, systolic 100 or less, altered mind; 2 of 3. NEWS2 bands and cut-offs (5, 7): [L] rapid response page, which marks them [S/T].
 *  SSC 2026  [S] Use NEWS, NEWS2, MEWS or SIRS rather than qSOFA as the single screening tool in hospital.
 *  CMS SEP-1 [S] Infection, 2 or more SIRS signs and organ dysfunction; still a reported hospital measure in 2026 (manual v5.18a). Temperature limit over 38.3 C: secondary sources, the CMS manual itself was not opened.
 *  MEDIATORS [T] wide vessels, leak, small clots, high metabolism. CARS / immune-tired phase [S] (reviews on persistent inflammation and immunosuppression).
 *  PCT       [S] Procalcitonin also rises after major surgery, trauma, burns, pancreatitis, and with kidney failure.
 *  CRS       [S] After CAR-T: fever first, usually day 2 to 3, seen up to weeks later; low BP or low oxygen = worse grade; tocilizumab and steroids are the usual drugs.
 *  HLH       [S] Fever, falling counts, big spleen, very high ferritin; ICU study: 3,000 mcg/L worked better than 500 as a cut-off (Lachmann 2020). Not proof on its own.
 *  SEPSIS CARE [L] distributive and rapid response pages: cultures before antibiotics if no real delay; antibiotics within 1 h for shock or likely sepsis.
 *  TRANSFUSION, PE, PANCREATITIS, SURGERY signs [L/T] live pages and common teaching.
 * PATIENTS (fictional), each used once. SIRS, qSOFA and NEWS2 counts are computed by assets/multi/mods.js and checked by script.
 *   Tools: Mrs. A 78 (1, 3, 8), Mr. B 34 (2, 1, 5), Ms. C 59 (4, 1, 11; PaO2 64 on about 36% = P/F 178). Bedside: Mr. J 48, he. Case: Ms. R 36, she. Quiz: Mr. T, Mrs. K, Mr. L, Ms. N, Mr. G, Mrs. V, Mr. D, Ms. H.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', SHK = '../shock/distributive.html#septic', RRT = '../skills/rapid-response-sepsis.html', PAN = '../gastrointestinal/pancreatitis.html', TXR = '../hematology/transfusion-reactions.html', PE = '../pulmonary/pulmonary-embolus.html', X = window.MultiUI;
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '20. SIRS' }],
    end: 'Done with SIRS?',
    next: { pre: 'Next', label: 'MODS', href: 'mods.html' },
    endLinks: [{ label: 'Related: rapid response and sepsis screening', href: RRT, icon: 'phone' }, { label: 'Related: septic shock', href: SHK, icon: 'pipes' }]
  };
  D.page = {
    title: 'Systemic inflammatory response syndrome (SIRS)',
    lead: 'The body’s fire alarm. It says there is a fire, not where.',
    eyebrow: 'CCRN test plan · Multisystem 20',
    format: { type: 'standard', min: 15 },
    hero: ['#3b0f14', '#a32a2a', '#ffc078'],
    chips: ['2 of 4 = alarm', 'Infection is only one cause'],
    sections: [
      { id: 'key', nav: 'The alarm', title: 'One alarm, many fires', components: ['mualarm'] },
      { id: 'check', nav: 'Criteria', title: 'Does the alarm ring?', components: ['mucheck'] },
      { id: 'tools', nav: 'Which tool', title: 'Four tools, one patient', components: ['muscores'] },
      { id: 'inside', nav: 'Inside', title: 'What the alarm signals do', components: ['icpick@inside'] },
      { id: 'nurse', nav: 'Your job', title: 'Your job: find the fire', components: ['icpick@nurse'] },
      { id: 'game', nav: 'Infected?', title: 'Game: infected or not?', components: ['spot@inf'] },
      { id: 'bed', nav: 'Bedside', title: 'Bedside: the alarm rings twice', components: ['mubed'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: after the crash', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.mualarm = { items: [
    { icon: 'virus', label: 'Infection', at: [84, 116], clue: 'thick sputum, cloudy urine, red line site, wound.', fix: 'cultures, antibiotics, remove the source. <a href="' + SHK + '">Septic shock</a>' },
    { icon: 'gi', label: 'Pancreas', at: [100, 172], clue: 'deep upper belly pain, high lipase.', fix: 'fluids, pain control, early food. <a href="' + PAN + '">Pancreatitis</a>' },
    { icon: 'flame', label: 'Burn', at: [38, 152], clue: 'burned skin. Big burns ring the alarm for weeks.', fix: 'fluids, cover the wound, keep warm.' },
    { icon: 'car', label: 'Trauma', at: [79, 256], clue: 'broken bones, crushed muscle, hidden blood.', fix: 'stop bleeding, fix bones, treat pain.' },
    { icon: 'scalpel', label: 'Surgery', at: [100, 126], clue: 'first day or two after a big operation or bypass.', fix: 'support and trend. It should <b>fade each day.</b>' },
    { icon: 'blood', label: 'Transfusion', at: [161, 150], clue: 'fever, chills or short of breath with blood running.', fix: '<b>stop the blood,</b> new line, call. <a href="' + TXR + '">Reactions</a>' },
    { icon: 'clot', label: 'Clot', at: [121, 258], clue: 'one swollen leg, sudden low SpO₂.', fix: 'call, scan, anticoagulant per order. <a href="' + PE + '">PE</a>' }
  ], end: '<b>Seven fires, the same four signs.</b> The alarm is where you start looking.' };

  D.mucheck = { start: 0, presets: [
    { label: 'Pneumonia', v: { t: 39, hr: 112, rr: 26, co2: 31, wbc: 18, bands: 14 }, why: 'Real infection. Antibiotics can’t wait.' },
    { label: 'Pancreatitis', v: { t: 38.4, hr: 120, rr: 24, co2: 31, wbc: 16, bands: 6 }, why: 'The same picture, <b>no infection.</b>' },
    { label: 'Ran up the stairs', v: { t: 37, hr: 138, rr: 30, co2: 31, wbc: 8, bands: 2 }, why: 'A healthy runner. <b>Pain and fear do this too.</b>' },
    { label: '82, on metoprolol', v: { t: 36.6, hr: 74, rr: 22, co2: 34, wbc: 10.5, bands: 6 }, why: '<b>But she has sepsis.</b> Age and a beta-blocker keep the alarm quiet.' }
  ], note: '<b>Too loud:</b> almost half of ward patients meet 2 at some point. <b>Too quiet:</b> it missed 1 in 8 ICU patients with severe sepsis.' };

  D.muscores = { pts: [
    { label: 'Mrs. A', who: '<b>78, on a beta-blocker.</b> New confusion, cloudy urine. Creatinine 0.9 → 2.1.', v: { t: 36.4, hr: 84, rr: 22, sbp: 98, dbp: 58, spo2: 94, o2: false, conf: true, wbc: 11.2, sofa: 4, inf: true }, truth: 'sepsis from the urine. <b>SIRS missed her.</b>' },
    { label: 'Mr. B', who: '<b>34, kidney stone.</b> 10 of 10 pain, pacing.', v: { t: 37.2, hr: 112, rr: 26, sbp: 138, dbp: 84, spo2: 99, o2: false, conf: false, wbc: 8, sofa: 0, inf: false }, truth: 'pain. Treat it and check again: the numbers settle.' },
    { label: 'Ms. C', who: '<b>59, cough for 4 days.</b> On 4 L of oxygen, P/F about 178.', v: { t: 38.9, hr: 118, rr: 28, sbp: 104, dbp: 60, spo2: 92, o2: true, conf: false, wbc: 19, sofa: 2, inf: true }, truth: 'sepsis from pneumonia. <b>qSOFA stayed quiet.</b>' }
  ], tools: {
    sirs: { name: 'SIRS', ask: 'is the body inflamed?', rows: [['warn', 'Good and bad', 'fast and simple, but rings for almost anything.'], ['list', 'Why your chart still asks', 'the US hospital measure <b>SEP-1</b> counts SIRS + infection + organ trouble. It sets fever at over 38.3 °C.']] },
    qsofa: { name: 'qSOFA', ask: 'could this infection turn deadly?', rows: [['list', 'Counts', 'RR 22 or more, systolic 100 or less, new confusion. 2 of 3 = high risk.'], ['warn', 'Trap', 'often late. <b>Don’t use it alone to screen.</b>']] },
    news: { name: 'NEWS2', ask: 'is this patient getting sicker?', rows: [['check', 'Good', 'six vital signs plus oxygen. Catches any decline, not only sepsis.'], ['phone', 'Act', '5 or more: urgent review. 7 or more: emergency. <a href="' + RRT + '">Rapid response</a>', 'do']] },
    s3: { name: 'Sepsis-3', ask: 'is it sepsis?', rows: [['list', 'Means', 'infection <b>and</b> organs failing: SOFA up by 2 or more.'], ['clock', 'Trap', 'needs labs. Don’t wait for a score to call.', 'do']] }
  }, note: 'Your hospital picks the tool. Follow its policy.' };

  function A(k) { return X ? X.vessel(k) : ''; }
  D.inside = { cols: 5, start: 0, items: [
    { label: 'Wide', sev: 'severe', art: A('dilate'), rows: [['eye', 'See', 'warm, flushed skin, fast heart, BP falls.']] },
    { label: 'Leak', sev: 'info', art: A('leak'), rows: [['eye', 'See', 'swollen hands, wet lungs, dry veins. Weight up, urine down.']] },
    { label: 'Clot', sev: 'critical', art: A('clot'), rows: [['eye', 'See', 'platelets fall, oozing sites, cold or spotty skin.']] },
    { label: 'Burn', sev: 'moderate', art: A('burn'), rows: [['eye', 'See', 'fever, high glucose, muscle melts away. Feed early.']] },
    { label: 'Tired', sev: 'info', art: A('tired'), rows: [['info', 'CARS', 'the body turns the alarm down, sometimes too far. <b>New infections get in easily,</b> even with no fever.'], ['hand', 'So', 'clean hands, clean lines, tubes out early.', 'do']] }
  ] };

  D.nurse = { cols: 4, start: 0, items: [
    { label: 'Find it', sev: 'critical', rows: [['search', 'Head to toe', 'lungs, belly, urine, skin, <b>every line and wound,</b> legs, what is running.', 'do'], ['list', 'Ask', '“What changed in the last few hours?”']] },
    { label: 'Trend', sev: 'info', rows: [['clock', 'Look back', 'after surgery or trauma the signs should <b>fade day by day.</b>'], ['muup', 'Rising again', 'after day 2 or 3: think new infection. Call.', 'do'], ['flask', 'Lab trap', 'procalcitonin also rises after surgery, burns and pancreatitis.']] },
    { label: 'Fever', sev: 'severe', rows: [['muban', 'Don’t', 'give acetaminophen and walk away.', 'nv'], ['thermo', 'Do', 'look for the cause first, culture per order, <b>then</b> comfort. Liver OK?', 'do']] },
    { label: 'Rare', sev: 'moderate', rows: [['warn', 'Cytokine release', 'days after CAR-T cells: fever, then low BP or low SpO₂. Call: tocilizumab, steroids per protocol.'], ['warn', 'HLH', '“sepsis” that won’t get better, counts fall, ferritin in the thousands. Ask the team.']] }
  ] };

  D.inf = {
    title: 'The alarm rings', cols: 2,
    labels: { it: 'Answer: ', right: 'Right: ', next: 'Next patient', perfect: 'perfect. You looked past the alarm.', retry: 'right. Play again to lock it in.', done: 'See my score' },
    options: [{ id: 'y', label: 'Infection likely', icon: 'virus', sev: 'severe' }, { id: 'n', label: 'Other cause likely', icon: 'search', sev: 'info' }],
    cases: [
      { clues: ['Ventilator day 6, 38.7 °C', 'Sputum now thick and green', 'New white patch on the X-ray'], answer: 'y', why: 'New sputum, new patch, new fever. Think ventilator pneumonia.' },
      { clues: ['6 hours of deep belly pain', '38.1 °C, HR 118', 'Lipase 1,900, gallstones'], answer: 'n', why: 'Early pancreatitis. No antibiotics just for the fever. New fever in week 2 is different.' },
      { clues: ['4 hours after bypass surgery', '38.2 °C, HR 104, WBC 14', 'Clean wounds, lactate falling'], answer: 'n', why: 'The operation set it off. Trend it: it should fade.' },
      { clues: ['Neck line, day 9', '39.2 °C and shaking right after a flush', 'Pus at the site'], answer: 'y', why: 'The line is the source. Call: cultures, antibiotics, line out.' },
      { clues: ['Sudden short of breath, 38.1 °C', 'HR 122, SpO₂ 87%, clear lungs', 'One calf is swollen'], answer: 'n', why: 'Think clot in the lung. Oxygen, call now.' },
      { clues: ['81 years, on a beta-blocker', '36.3 °C, HR 78, newly confused', 'Smelly, cloudy urine, lactate 3.4'], answer: 'y', why: 'SIRS is silent, she is not. Confusion + urine + lactate = act.' }
    ]
  };

  D.mubed = { stages: [
    { label: 'Hour 6', sev: 'severe', title: 'Alarm 1: pancreas on fire', v: { hr: 116, sbp: 108, dbp: 66, rr: 24, spo2: 95, t: 38.2 }, more: ['WBC', '15', 1], pt: { sweat: .4, mental: 1, flush: .4 }, rows: [['eye', 'See', '<b>Mr. J, 48.</b> Belly pain, lipase 2,400. SIRS 4 of 4. No sign of infection.'], ['drop', 'Do', 'fluids per order, treat pain, urine every hour.', 'do']] },
    { label: 'Day 2', sev: 'normal', title: 'The alarm fades', v: { hr: 88, sbp: 122, dbp: 70, rr: 18, spo2: 97, t: 37.6 }, more: ['WBC', '11', 0], pt: { mental: 0 }, rows: [['check', 'Good', 'SIRS 0 of 4. He eats a little.'], ['clock', 'Do', 'keep trending. IV line still needed?', 'do']] },
    { label: 'Day 10', sev: 'critical', title: 'Alarm 2: this one is different', v: { hr: 124, sbp: 92, dbp: 50, rr: 28, spo2: 92, t: 39.1 }, more: ['WBC', '22', 1], pt: { sweat: .8, mental: 2, flush: .7, mottle: .3 }, rows: [['warn', 'Think', 'it rang, stopped, and rings again: <b>infected dead tissue, line or lungs.</b>'], ['phone', 'Say', '“MAP 64, 39.1, confused. He was fine yesterday. I think sepsis. Please come now.”', 'do']] }
  ] };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'brain', label: 'SIRS + a new organ problem', when: 'any time', sev: 'critical', signs: ['Confused, urine under 0.5 mL/kg/h, lactate up, BP falls'], do: ['Call now. Think <b>sepsis or bleeding</b>'] },
    { icon: 'blood', label: 'Fever while blood is running', when: 'often early', sev: 'critical', signs: ['Chills, back pain, short of breath'], do: ['<b>Stop the blood.</b> Keep the vein open with new tubing. Call'] },
    { icon: 'muup', label: 'Alarm returns after fading', when: 'day 3 or later', sev: 'severe', signs: ['Fever, HR and WBC climb again'], do: ['Check lines, lungs, urine, wounds. Ask for cultures'] },
    { icon: 'snow', label: 'Cold, low WBC, sleepy', when: 'old, weak immune system', sev: 'critical', signs: ['Under 36 °C, WBC under 4'], do: ['<b>Low counts too.</b> A cold septic patient is very sick. Call'] }
  ] };

  D.case = {
    title: 'Ms. R, 36, motorcycle crash',
    intro: 'Thigh bone fixed 20 hours ago. 38.1 °C, WBC 13.5. Alert: “SIRS 4 of 4.”',
    tiles: [{ key: 'hr', label: 'HR' }, { key: 'bp', label: 'BP' }, { key: 'spo2', label: 'SpO₂' }, { key: 'rr', label: 'RR' }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 130 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 130 }, spo2: { lo: 94, critLo: 89 }, rr: { lo: 12, hi: 22, critLo: 8, critHi: 32 } },
    start: { hr: 112, sbp: 114, dbp: 68, spo2: 97, rr: 24 },
    steps: [
      { label: 'Alert', cue: 'She is awake, pain 7 of 10. What do you do with the alert?', options: [
        { text: 'Close it: they all have SIRS after a crash', why: 'Often true, but you have not looked yet.' },
        { text: 'Check head to toe, call with what you find', ok: true, why: 'Lungs clear, wound clean. The thigh is firm and sore. You mark its size.' },
        { text: 'Start antibiotics from the last patient’s order', why: 'Never without an order, and nothing points to infection.' },
        { text: 'Give acetaminophen and recheck the alert at noon', why: 'It hides the fever and skips the search.' }] },
      { label: '2 h later', cue: 'She is pale. The thigh is 4 cm bigger. Hgb 9.8 → 7.6. What is the fire?', vitals: { hr: 132, sbp: 92, dbp: 54, spo2: 96, rr: 28 }, options: [
        { text: 'Sepsis from the wound', why: 'Too early, and the wound is clean. Hgb would not drop like this.' },
        { text: 'Pain that needs a bigger dose of opioid medicine', why: 'Pain does not lower Hgb. More opioid could drop her BP.' },
        { text: 'Bleeding into the thigh', ok: true, why: 'You call. Blood, imaging, back to surgery. Pulses and feeling in the foot every hour.' },
        { text: 'Normal swelling', why: 'Not with this BP and Hgb.' }], after: { hr: 98, sbp: 116, dbp: 70, spo2: 98, rr: 18 } },
      { label: 'Day 6', cue: 'She had faded to SIRS 0. Now 39.3 °C and shaking. Her neck line is red. What first?', vitals: { hr: 126, sbp: 98, dbp: 56, spo2: 95, rr: 26 }, options: [
        { text: 'Call now: likely line infection', ok: true, why: 'Cultures from the line and a vein, antibiotics within the hour, line out per order.' },
        { text: 'Clean the site, new dressing, watch overnight', why: 'She is shaking and her BP is falling. Nights are too long.' },
        { text: 'Cool her with fans', why: 'That fights the alarm, not the fire.' },
        { text: 'Wait for the wound culture before you tell anyone', why: 'Cultures take days. Sepsis takes hours.' }], after: { hr: 104, sbp: 112, dbp: 66, spo2: 97, rr: 20 } },
      { label: 'Family', cue: 'Her mother: “They said SIRS last week. Is this the same thing?” You say…', options: [
        { text: '“Yes, it is the same. It comes and goes.”', why: 'This time the cause is an infection.' },
        { text: '“You would have to ask the doctor about that.”', why: 'You can explain this in one sentence.' },
        { text: '“Don’t worry, the antibiotics always work.”', why: 'Don’t promise. Explain.' },
        { text: '“Same alarm, new cause: a germ in her line.”', ok: true, why: 'Short and true. Then: what we are doing, and what we watch.' }] }
    ],
    summary: '<b>Take-home:</b> the alarm rang twice. First bleeding, then infection. Look for the fire every time.'
  };

  var TP = { s: 'Systemic inflammatory response syndrome (SIRS)', e: 'Early sepsis identification', d: 'Assess, evaluate & prioritize data collections based on patient characteristics related to the immediate condition and anticipated needs' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: [TP.s] }, { label: 'Nursing actions', icon: 'check', items: [TP.e] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Criteria', plan: [TP.s], q: 'Mr. T: temp 37.4 °C, HR 96, RR 18, PaCO₂ 30, WBC 9,000. How many SIRS criteria does he meet?',
      options: ['One', 'Two', 'Three', 'Four'], answer: 1, why: 'HR over 90 is one. PaCO₂ under 32 counts for breathing, even with a rate of 18. That makes two.' },
    { tag: 'Not specific', plan: [TP.s], q: 'Mrs. K has acute pancreatitis since this morning: 38.3 °C, HR 118, RR 24, WBC 15,000. What does this tell the nurse?',
      options: ['Her body is inflamed, cause to be found', 'She has sepsis from a dead part of the pancreas', 'She needs two antibiotics', 'Her criteria are false because her pancreas is sick'], answer: 0, why: 'SIRS is the alarm. Early pancreatitis can explain all of it without infection. Keep looking.' },
    { tag: 'Hidden sepsis', plan: [TP.s, TP.e], q: 'Mr. L, 84, takes metoprolol. He is newly confused with cloudy urine. 36.4 °C, HR 80, RR 22, BP 94/50 and WBC 10,000. What is the best action?',
      options: ['Recheck in 4 hours because SIRS is negative', 'Hold metoprolol and wait for a fast heart rate', 'Give a sleeping pill for the confusion', 'Call now for possible sepsis'], answer: 3, why: 'Age and beta-blockers hide the signs. New confusion, low BP and a likely source are enough to call.' },
    { tag: 'Tools', plan: [TP.s, TP.e], q: 'Which statement about screening for sepsis fits current guidance?',
      options: ['A qSOFA of 0 rules out sepsis', 'SIRS of 2 or more proves infection', 'qSOFA should not be the only screening tool', 'NEWS2 works only when infection is proven'], answer: 2, why: 'qSOFA often turns positive late. Guidelines prefer NEWS, NEWS2, MEWS or SIRS for screening, plus your judgment.' },
    { tag: 'After surgery', plan: [TP.s], q: 'Ms. N had bypass surgery 5 hours ago: 38.2 °C, HR 102, WBC 14,000. Lactate is falling, urine is good, wounds are clean. What fits best?',
      options: ['Septic shock that needs a fluid bolus', 'Expected inflammation: trend it', 'A line infection that needs line removal now', 'A reason to skip the next set of vital signs'], answer: 1, why: 'A big operation rings the alarm. It should fade day by day. If it climbs again, think new infection.' },
    { tag: 'Mediators', plan: [TP.s], q: 'Mr. G has severe SIRS. His hands and lungs are swelling, his weight is up 6 kg, yet his BP is low. Which change explains this best?',
      options: ['Kidneys making too much urine', 'Vessels squeezing shut', 'Vessels leaking fluid into tissue', 'Bone marrow making more platelets'], answer: 2, why: 'Leaky vessels move water out of the blood. The body looks full while the veins are empty.' },
    { tag: 'Fever', plan: [TP.s, TP.e], q: 'Mrs. V, day 8 with a central line, spikes to 39.4 °C and shakes. Acetaminophen is ordered “as needed for fever”. What comes first?',
      options: ['Call and look for the source', 'Acetaminophen, then recheck in 2 hours', 'Ice packs until she is under 38 °C', 'A warm blanket and quiet'], answer: 0, why: 'Shaking plus a day 8 line: think bloodstream infection. Cultures and antibiotics matter more than the number.' },
    { type: 'sata', tag: 'Causes', plan: [TP.s], q: 'Which of these can cause SIRS without any infection?',
      options: ['A large burn', 'Major trauma', 'A stable old scar', 'Pulmonary embolism', 'Acute pancreatitis'], answer: [0, 1, 3, 4], why: 'Any big tissue injury can ring the alarm. That is why SIRS alone never proves infection.' }
  ];
  D.refs = {
    list: [
      'Bone RC, et al. Definitions for sepsis and organ failure and guidelines for the use of innovative therapies in sepsis. Chest. 1992;101(6):1644-1655. PMID 1597042.',
      'Kaukonen KM, et al. Systemic inflammatory response syndrome criteria in defining severe sepsis. N Engl J Med. 2015;372(17):1629-1638. PMID 25776936.',
      'Churpek MM, et al. Incidence and prognostic value of the systemic inflammatory response syndrome and organ dysfunctions in ward patients. Am J Respir Crit Care Med. 2015;192(8):958-964. PMC4642209.',
      'Singer M, et al. The third international consensus definitions for sepsis and septic shock (Sepsis-3). JAMA. 2016;315(8):801-810.',
      'Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Crit Care Med. 2026. doi:10.1097/CCM.0000000000007075.',
      'Centers for Medicare & Medicaid Services. Hospital inpatient specifications manual, version 5.18a (SEP-1). Discharges January 1 to December 31, 2026. qualitynet.cms.gov',
      'Lachmann G, et al. Hemophagocytic lymphohistiocytosis in critically ill patients: diagnostic reliability of HLH-2004 criteria and HScore. Crit Care. 2020;24. doi:10.1186/s13054-020-02941-3. PMC7245825.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): all numbers come from abstracts, summaries and search extracts. No full text could be opened, and the CMS manual itself was not read. Sources differ on the fever limit: 38 °C in the original SIRS list, over 38.3 °C in SEP-1. The mediator pictures and patient numbers are teaching models. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s protocol.'
  };
  window.SHOCK_DATA = D;
})();
