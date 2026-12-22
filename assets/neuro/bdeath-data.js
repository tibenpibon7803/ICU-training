/*
 * Brain death — QUICK-format lesson (Neurological 2b, test plan I.D.2b). Page data for ShockUI + CardioUI spot + IcpUI icpick
 * (assets/skills/icp.js) + ComaUI (assets/neuro/coma.js: cmstate, cmgate, cmhead, cmapnea).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search summary only, [T] = common teaching, no source opened.
 *  2023 AAN/AAP/CNS/SCCM guideline (Greer 2023, PMC10791061) [F: recommendations and rationales used here read in the full text; eTables not opened], adults:
 *  - Known cause that can lead to brain death, imaging that fits (Rec 7a, 7c). Core temp 36 C or more (10a); if it was 35.5 C or less, wait 24 h after rewarming (10b).
 *  - SBP 100 or more AND MAP 75 or more (11b); chronic baseline if very different (11d). At least 24 h after hypoxic-ischemic injury (9b). Other injuries: no fixed number.
 *  - At least 5 half-lives, longer with kidney/liver trouble, obesity, hypothermia; alcohol 80 mg/dL or less; train-of-four or tendon reflexes after a paralytic; severe metabolic, acid-base, endocrine problems excluded (12a).
 *  - Exam: no response, no brain-driven movement to pain, pupils, OCR (not with neck or skull base concern: then cold water must be done on both sides), corneal, gag AND cough (15-20). Spinal reflexes do not rule it out; unclear = ancillary test (16).
 *  - One exam minimum in adults (13b), one apnea test after it. Children: two exams, two apnea tests, 12 h apart (13d, 22b).
 *  - Apnea: PaCO2 35-45 and pH 7.35-7.45 first (24a); 100% O2 at least 10 min, PaO2 goal over 200 (25a); arterial line if possible; gas after 8-10 min (25e).
 *    Fits when no breath, pH under 7.30, PaCO2 60 or more AND 20 or more above the start (25f). Known chronic CO2 retainer: 20 above the known baseline; unknown baseline: ancillary test too.
 *    Stop: 1 or more breaths; SBP under 100 or MAP under 75 despite treatment; SpO2 falling below 85%; arrhythmia with instability (25g, 25h). Gas before reconnecting if possible (25i).
 *    Numbers not reached but stable: go on, gases at least every 2 min, or repeat (25j).
 *  - Ancillary: 4-vessel angiography, radionuclide perfusion, transcranial Doppler (adults). NOT EEG, evoked potentials, CT angiography, MRI (28-33). Never to get around cold or sedation (27c).
 *  - Consent not needed unless policy or state law says so (34). Tell the family, offer to let them watch, warn about reflexes (35). Support may continue for a limited time for the family (37).
 *  - Time of death = when the blood gas result is reported and meets the numbers, or when the ancillary result is documented (36).
 *  - DI in 9-90% of adults (cited in Greer) and does not rule out brain death (39).
 *  Teaching model of the slider: CO2 +3 mmHg a minute in a straight line, pH -0.008 per mmHg [T].
 *  - Spinal movements in about 13-50% depending on the series: abstracts [S].
 *  - 42 CFR 482.45: hospital must notify the OPO in a timely way of patients whose death is imminent OR who have died, (a)(1); the person who starts the request must be an OPO representative or a trained designated requestor [S]. The rule itself gives no GCS number;
 *    GCS 5 or less, loss of 2 brainstem reflexes, planned brain death testing, within 1 h = common OPO triggers (Donor Alliance) [S]; a 2026 review of 55 OPOs found wide differences [S].
 *  - Rule of 100s (SBP over 100, urine over 100 mL/h, PaO2 over 100, Hb over 100 g/L = 10 g/dL): Gelb and Robertson 1990 [S].
 *  - Lungs: tidal volume 6-8 mL/kg ideal weight, PEEP 8-10: Kotloff 2015 table quoted in reviews [S].
 *  - DI in donors: urine over 4 mL/kg/h, vasopressin 0.5-2.4 units/h (0.01-0.04 units/min), desmopressin if stable, Na 135-155: same as assets/endo/di-data.js [S there].
 *  - T4: 838 donors, hearts used 54.9% vs 53.2%, more severe hypertension and tachycardia: Dhar 2023, abstract and part of PMC10752368 [S].
 *  - State law: New Jersey religious exemption; New York, California, Illinois require accommodation: law reviews [S].
 *  - Family words: "life support", "coma" confuse; say "died"; give the time; keep donation separate: JPM 2024, OPO leaflets [S].
 *  - Vegetative state: eyes open, no awareness; locked-in: aware, blinks, looks up and down (StatPearls NBK559026) [S].
 * PATIENTS (fictional), each used once: Ms. D, Mr. B, Ms. H, Mr. F, Mr. S.   Checked: 112/70 = MAP 84; 84/50 = MAP 61; Ms. H 44 -> 62 = +18.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', DI = '../endocrine/diabetes-insipidus.html', NC = '../skills/neuro-check.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2b. Brain death' }],
    end: 'Done with brain death?',
    next: { pre: 'Next', label: 'Encephalopathy', href: 'encephalopathy.html' },
    endLinks: [{ label: 'Diabetes insipidus', href: DI, icon: 'drop' }]
  };
  D.page = {
    title: 'Brain death',
    lead: 'The whole brain has stopped for good. This is death, even with a beating heart.',
    eyebrow: 'CCRN test plan · Neurological 2b',
    format: { type: 'quick', min: 9 },
    hero: ['#14213d', '#3a4a7a', '#8fa3d9'],
    chips: ['Rule out look-alikes first', 'CO₂ ≥ 60 and + 20', 'Call the OPO early'],
    sections: [
      { id: 'states', nav: 'Look-alikes', title: 'Key picture: four different states', components: ['cmstate'] },
      { id: 'gate', nav: 'Before', title: 'Before testing: open the gate', components: ['cmgate'] },
      { id: 'exam', nav: 'The exam', title: 'The exam: tap the head', components: ['cmhead'] },
      { id: 'apnea', nav: 'Apnea test', title: 'The apnea test', components: ['cmapnea'] },
      { id: 'after', nav: 'Donation', title: 'Death, law, donation', components: ['icpick@after'] },
      { id: 'words', nav: 'Words', title: 'Words that help, words that hurt', components: ['spot'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.cmstate = { items: [
    { id: 'coma', label: 'Coma', sev: 'severe', think: .25, stem: .7, eyes: 0, facts: [['Aware?', 'No', 'n'], ['Eyes open?', 'No', 'n'], ['Brainstem reflexes?', 'Some or all', 'm'], ['Breathes alone?', 'Maybe', 'm']], text: '<b>Alive.</b> May wake up, may not.' },
    { id: 'veg', label: 'Vegetative', sev: 'moderate', think: .12, stem: 1, eyes: 1, facts: [['Aware?', 'No sign of it', 'n'], ['Eyes open?', 'Yes, sleeps and wakes', 'y'], ['Brainstem reflexes?', 'Yes', 'y'], ['Breathes alone?', 'Usually', 'y']], text: '<b>Alive.</b> Eyes open, but no sign of awareness.' },
    { id: 'lock', label: 'Locked-in', sev: 'info', think: 1, stem: .45, eyes: 1, facts: [['Aware?', 'YES: hears you', 'y'], ['Eyes open?', 'Yes', 'y'], ['Can move?', 'Blinks, looks up and down', 'm'], ['Breathes alone?', 'Varies', 'm']], text: '<b>Awake and trapped.</b> Ask: “Look up for yes.” Talk to the patient. Treat pain.' },
    { id: 'bd', label: 'Brain death', sev: 'critical', think: 0, stem: 0, eyes: 0, facts: [['Aware?', 'No', 'n'], ['Eyes open?', 'No', 'n'], ['Brainstem reflexes?', 'None', 'n'], ['Breathes alone?', 'Never', 'n']], text: '<b>The person has died.</b> The heart beats only because the ventilator brings oxygen.' }
  ] };

  D.cmgate = { wait: 'Tap all seven. One missing = no testing yet.', ready: '<b>Testing can start.</b> A trained clinician does it, by your hospital’s policy.', items: [
    { icon: 'cmscan', big: 'Known cause', label: 'and the scan fits', text: '<b>No clear cause = keep looking.</b> The injury must be severe, permanent, and seen on imaging.' },
    { icon: 'thermo', big: '36 °C or more', label: 'core temp (96.8 °F)', text: 'Warm first. <b>Was it 35.5 °C or lower? Wait 24 hours</b> after rewarming.' },
    { icon: 'gauge', big: 'SBP ≥ 100', label: 'and MAP ≥ 75', text: 'Fluids and pressors are allowed, per order. Usual BP very different? The team aims for that.' },
    { icon: 'cmpill', big: 'Drugs gone', label: '5 half-lives', text: '<b>Look back in the MAR</b> for sedation and opioids. Longer with bad kidneys or liver, obesity, or cooling. Alcohol 80 mg/dL or less.' },
    { icon: 'bolt', big: 'No paralytic', label: 'train-of-four', text: 'A paralyzed patient can’t move but may be wide awake. <b>Twitches must be back.</b>' },
    { icon: 'flask', big: 'Labs fixed', label: 'glucose, Na⁺, acid', text: 'Severe sugar, sodium, acid or hormone problems can copy brain death.' },
    { icon: 'clock', big: '24 hours', label: 'after cardiac arrest', text: 'At least 24 hours after the brain went without oxygen. Other injuries: long enough to be sure.' }
  ] };

  D.cmhead = { items: [
    { id: 'pupil', label: 'Light', rows: [['eye', 'Test', 'bright light, each eye.'], ['x', 'Brain death', '<b>no change</b> in either pupil.'], ['info', 'Know', 'eye drops, old surgery or injury can fool you.']] },
    { id: 'cornea', label: 'Cornea', rows: [['hand', 'Test', 'touch the edge of the clear eye.'], ['x', 'Brain death', '<b>no blink,</b> both sides.']] },
    { id: 'turn', label: 'Turn head', rows: [['refresh', 'Test', 'turn the head quickly. Normal in coma: the eyes roll the other way.'], ['x', 'Brain death', '<b>eyes do not roll.</b> They just go where the head goes.'], ['cmban', 'Never', 'with a possible <b>neck or skull base injury.</b> Use cold water.', 'nv']] },
    { id: 'cold', label: 'Cold ear', rows: [['drop', 'Test', 'ice water in one ear, then the other. The eardrum must be whole.'], ['x', 'Brain death', '<b>eyes do not move at all.</b>']] },
    { id: 'gag', label: 'Gag', rows: [['face', 'Test', 'touch the back of the throat, both sides.'], ['x', 'Brain death', '<b>nothing.</b>']] },
    { id: 'cough', label: 'Cough', rows: [['lungs', 'Test', 'suction deep, down the tube.'], ['x', 'Brain death', '<b>no cough.</b>'], ['phone', 'You', 'you suction most. <b>Any cough: tell the team.</b>', 'do']] },
    { id: 'pain', label: 'Pain', rows: [['hand', 'Test', 'firm pressure on the brow, the body, and all limbs.'], ['x', 'Brain death', '<b>no face move, no arm or leg move from the brain.</b>']] },
    { id: 'spine', label: 'Spine', sev: 'moderate', rows: [['warn', 'Can happen', 'toes curl, a leg bends, an arm lifts. It comes <b>from the spine</b> and does not rule out brain death.'], ['ictalk', 'Tell family', '<b>before</b> they see it. Not sure what it was? Tell the team: another test may be needed.', 'do']] }
  ] };

  D.cmapnea = { starts: [36, 40, 45], start: 1, rate: 3, max: 10, stops: [
    { label: 'A breath', sev: 'normal', text: '<b>Stop. Not brain dead.</b> Even one breath counts. Back on the ventilator.' },
    { label: 'BP drops', sev: 'critical', text: '<b>SBP under 100 or MAP under 75</b> and drugs don’t fix it: stop. Draw a gas first if there is time.' },
    { label: 'SpO₂ < 85%', sev: 'critical', text: '<b>Falling below 85%: stop.</b> Gas if there is time, then ventilator. Try later, or use another test.' },
    { label: 'Bad rhythm', sev: 'critical', text: '<b>Arrhythmia with unstable BP: stop.</b> Back on the ventilator, treat.' }
  ], note: 'Teaching model: CO₂ rises 3 a minute. Real patients differ. Known chronic high CO₂: count from their own usual level. <b>Can’t finish?</b> A blood-flow test: angiogram, nuclear scan or, in adults, Doppler. <b>Not</b> EEG or CT angiogram.' };

  var HUND = '<div class="cm-100"><div><b>&gt; 100</b><small>systolic BP</small></div><div><b>&gt; 100</b><small>mL/h urine</small></div><div><b>&gt; 100</b><small>PaO₂</small></div><div><b>&gt; 100</b><small>g/L Hgb = 10 g/dL</small></div></div>';
  D.after = { cols: 3, start: 0, items: [
    { label: 'Time of death', sev: 'info', rows: [['clock', 'Is', '<b>when the blood gas is reported</b> and meets the numbers, or when the backup test is documented as confirming it.'], ['cmban', 'Is not', 'when the ventilator stops.', 'nv']] },
    { label: 'Call OPO', sev: 'severe', rows: [['phone', 'When', '<b>early, before death is declared.</b> Common triggers: GCS 5 or less, two lost brainstem reflexes, or brain death testing planned. Often within 1 hour.'], ['book', 'Rule', 'Medicare: hospitals must call for <b>every death</b> and every imminent death. Your OPO sets the triggers. OPO = organ procurement organization.'], ['check', 'Who fits', 'the OPO decides. Don’t rule anyone out yourself.', 'do']] },
    { label: 'Who asks?', sev: 'moderate', rows: [['user', 'Asks', 'the <b>OPO or a trained requestor</b>, after a plan with the team.'], ['cmban', 'Don’t', 'bring it up on your own.', 'nv'], ['ictalk', 'If family asks first', '“I’ll bring the person who knows this best.” Then call.', 'do']] },
    { label: 'Donor care', sev: 'info', art: HUND, rows: [['info', '“Rule of 100s”', 'an old memory aid. <b>Your OPO’s goals win.</b> Family said yes: you now protect the organs.'], ['lungs', 'Lungs', 'small breaths: 6–8 mL/kg ideal weight, PEEP per order.'], ['flask', 'T4 drip', 'debated. A 2023 trial: no more hearts used, more high BP and fast heart rate.']] },
    { label: 'Urine flood', sev: 'severe', rows: [['drop', 'DI', 'pale urine pours out, Na⁺ climbs, BP falls. Common after brain death.'], ['phone', 'Do', 'call. <b>Low BP: vasopressin drip. Stable: desmopressin.</b> Per donor orders. Na⁺ goal 135–155.', 'do'], ['book', 'Learn', '<a href="' + DI + '">Diabetes insipidus</a>']] },
    { label: 'Law, faith', sev: 'moderate', rows: [['book', 'Law', 'differs by state. New Jersey allows a religious objection. New York, California and Illinois ask hospitals to make some room for beliefs.'], ['ictalk', 'Do', 'tell the family before testing and offer to let them be there. Objection? <b>Call the doctor, chaplain, ethics.</b> Know your policy.', 'do']] }
  ] };

  D.spot = {
    title: 'Said to the family', prompt: 'Does this help or hurt?', cols: 2,
    labels: { it: 'Answer: ', right: 'Right: ', next: 'Next phrase', perfect: 'perfect. Clear and kind.', retry: 'right. Play again to lock it in.', done: 'See my score' },
    options: [{ id: 'y', label: 'Helps', icon: 'check', sev: 'normal' }, { id: 'n', label: 'Hurts', icon: 'x', sev: 'critical' }],
    cases: [
      { clues: ['“He has died. I am so sorry.”'], answer: 'y', why: 'Plain words. Then be quiet and stay.' },
      { clues: ['“We are keeping him on life support.”'], answer: 'n', why: 'It sounds alive. Say “the ventilator” or “the machine”.' },
      { clues: ['“The machine moves his chest. He does not breathe on his own, because he has died.”'], answer: 'y', why: 'It explains what they see, and says plainly that he died.' },
      { clues: ['“He’s brain dead, but his body is still alive.”'], answer: 'n', why: 'It sounds like half dead. Say “he has died”.' },
      { clues: ['“That leg move came from his spine, not his brain.”'], answer: 'y', why: 'True and simple. Say it before they see it.' },
      { clues: ['“Have you thought about giving his organs?”'], answer: 'n', why: 'Too soon, and not your question. Death first; the OPO plans the rest.' }
    ]
  };

  var TP = { bd: 'Brain death', donor: 'organ donation', di: 'Diabetes insipidus (DI)' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['b. ' + TP.bd] }, { label: 'Nursing actions', icon: 'check', items: [TP.donor] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Before testing', plan: [TP.bd], q: 'Ms. D has no response 30 hours after a cardiac arrest. Her CT shows severe swelling. The team wants to start brain death testing. Which finding means it must wait?',
      options: ['BP 112/70, MAP 84', 'Core temperature 35.2 °C', 'Train-of-four 4 out of 4', 'Last sedation 5 half-lives ago'], answer: 1, why: 'She must be 36 °C or more. She was at or below 35.5 °C, so the guideline also asks for 24 hours after rewarming.' },
    { tag: 'Movement', plan: [TP.bd], q: 'Mr. B was declared brain dead an hour ago. When the nurse washes his foot, his knee bends. His daughter cries, “He’s alive!” Which reply is best?',
      options: ['“Please step out while I finish his care.”', '“That is a good sign. I will test him again.”', '“He may be in pain. I will ask for medicine.”', '“A spine reflex did that, not his brain.”'], answer: 3, why: 'Spinal reflexes can stay after brain death. Explain, stay with her, and tell the doctor.' },
    { tag: 'Apnea test', plan: [TP.bd], q: 'Ms. H starts her apnea test with a PaCO₂ of 44. At 8 minutes she has not taken a breath. PaCO₂ is 62, pH 7.26. BP and SpO₂ are steady. What should the nurse expect?',
      options: ['More time off the ventilator, new gas', 'The time of death recorded from this gas', 'The test stopped because she failed it', 'An EEG to confirm the blood gas result'], answer: 0, why: '62 passes the 60 line, but it is only 18 above her start. It must be 20 or more. She is stable, so the test can go on.' },
    { tag: 'Donation', plan: [TP.donor, TP.bd], q: 'Mr. F has a massive brain bleed. His GCS is now 3. He has lost his pupil and cough reflexes. Doctors are planning brain death testing. What should the nurse do?',
      options: ['Wait for the death to be declared, then call', 'Ask his wife if he wanted to be a donor', 'Call the OPO now, as the policy says', 'Skip the call because he is 74'], answer: 2, why: 'He meets common triggers. The call comes early. The OPO decides who can donate and plans who speaks with the family.' },
    { tag: 'Donor care', plan: [TP.donor, TP.di], q: 'Mr. S has been declared dead and his family agreed to donation. Urine is 450 mL/h and pale. Na⁺ 158, BP 84/50. Which order fits best?',
      options: ['Furosemide to clear the sodium', 'Vasopressin drip and IV fluid', 'Desmopressin and no more fluid', 'Free water by tube, recheck at 8 hours'], answer: 1, why: 'This is DI with low pressure. Vasopressin slows the urine and lifts the BP; fluid refills him. Desmopressin alone does little for pressure.' }
  ];
  D.refs = {
    list: [
      'Greer DM, Kirschen MP, Lewis A, et al. Pediatric and adult brain death/death by neurologic criteria consensus guideline. Neurology. 2023;101(24):1112-1132. doi:10.1212/WNL.0000000000207740. PMC10791061.',
      'Dhar R, et al. Intravenous levothyroxine for unstable brain-dead heart donors. N Engl J Med. 2023;389(22):2029-2038. doi:10.1056/NEJMoa2305969. PMC10752368.',
      'Kotloff RM, et al. Management of the potential organ donor in the ICU: SCCM/ACCP/AOPO consensus statement. Crit Care Med. 2015;43(6):1291-1325. doi:10.1097/CCM.0000000000000958.',
      'Gelb AW, Robertson KM. Anaesthetic management of the brain dead for organ donation. Can J Anaesth. 1990;37:806-812. doi:10.1007/BF03006543.',
      '42 CFR 482.45. Condition of participation: organ, tissue, and eye procurement.', 'Locked-in syndrome. StatPearls. NBK559026.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2023 guideline’s full text was opened, and every adult testing number was read there (children need two exams). Its online supplement was not opened. Donor goals, federal rule, state laws and family wording were read as abstracts or search extracts. OPO triggers differ by region. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders, your state’s law, your OPO and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
