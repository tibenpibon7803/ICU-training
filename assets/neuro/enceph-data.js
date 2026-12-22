/*
 * Encephalopathy — QUICK-format lesson (Neurological 2c, test plan I.D.2c). Page data for ShockUI + CardioUI spot + LessonUI redflags +
 * IcpUI icpick, icorder (assets/skills/icp.js) + ComaUI cmbrain (assets/neuro/coma.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search summary only, [T] = common teaching, no source opened.
 *  - Acute encephalopathy = the sick brain process; delirium or coma = what you see: Slooter 2020 (ten societies) [S].
 *  - Wernicke: all three signs in about 10-16.5% (reviews) [S]; mental change most common (StatPearls NBK470344) [S]. Thiamine 500 mg IV over 30 min, three times a day for 2 days, then 250 mg a day for 5 days: Merck Manual [S].
 *    No agreed best dose (CCJM review; a 2022 review found weak evidence) [S]. Magnesium replaced too [S].
 *  - Do not delay glucose in low blood sugar; thiamine with it or soon after: Schabelman and Kuo 2012, abstract [S]. Sugar normal and feeding about to start: thiamine first, as on assets/skills/ngt-data.js; Merck Manual [S].
 *  - Cefepime: 135 cases, 80% with kidney trouble, start at a median of 4 days, better a median of 2 days after action; 26% on a correct dose: Payne 2017 [S].
 *  - Sepsis: 8-70% have it, by definition used; after other causes are ruled out (Chaudhry 2014, Sonneville 2023) [S].
 *  - PRES: headache, vision, seizure, confusion; about 30% normal or only slightly high BP; treat BP, seizures, remove the drug (e.g., tacrolimus): reviews [S]. BP down no more than 25% in the first hour:
 *    2017 ACC/AHA emergency rule, as on assets/cardio/hypertensive-crisis-data.js.
 *  - After arrest: 32-37.5 C for at least 36 h if not following commands; outcome testing 72 h or more after normal temperature, several tests: AHA 2025 Part 11 and summary [S]. Same as assets/skills/code-data.js.
 *  - Sodium limits 8 in 24 h high risk, 10-12 otherwise; low sodium with seizure, coma or vomiting = 3% saline bolus now: assets/endo/siadh-data.js [F there]. Page gives no volume. Ammonia guides poorly, lactulose: assets/gi/hepatic-data.js [S there]. Steroid before thyroid hormone: assets/endo/thyroid-data.js.
 *  - Silent seizures: 8% of 236 comatose adults with no visible seizure had nonconvulsive status (abstract) [S].
 *  - Meningitis: cultures, then antibiotics; do not wait for CT or LP: IDSA summary, UCSF handbook [S].
 *    Dexamethasone 10-20 min before or with the first antibiotic dose, adults with suspected or proven pneumococcal meningitis: IDSA 2004 as summarized in Am Fam Physician 2005 [S];
 *    up to 4 h after is accepted by ESCMID, cited in BMJ Best Practice [S]. Page gives no dose.
 *  - Naloxone: 0.04-0.4 mg IV, small steps to breathing, for a patient in hospital not about to stop breathing (Utah Poison Control) [S]. Page gives no dose.
 *  - Clues on the switches, order of the first 10 minutes, safety tips: [T].
 * PATIENTS (fictional), each used once: game Mr. K, Mrs. V, Ms. O, Mr. J, Ms. T; quiz Mr. A, Ms. N, Mr. P, Mr. E, Ms. G.   Checked: 212/118 = MAP 149.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', HEP = '../gastrointestinal/hepatic-failure.html#brain', CKD = '../renal/ckd.html', SI = '../endocrine/siadh.html#speed', CODE = '../skills/code-blue.html#rosc', PAD = '../skills/sedation-pain-delirium.html#cam', NC = '../skills/neuro-check.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2c. Encephalopathy' }],
    end: 'Done with encephalopathy?',
    next: { pre: 'Next', label: 'Neurological list', href: LIST },
    endLinks: [{ label: 'Hepatic failure', href: '../gastrointestinal/hepatic-failure.html', icon: 'gi' }]
  };
  D.page = {
    title: 'Encephalopathy',
    lead: 'The brain is sick because the body is sick. Find the switch and turn it back on.',
    eyebrow: 'CCRN test plan · Neurological 2c',
    format: { type: 'quick', min: 9 },
    hero: ['#2b1a4a', '#5b3a9a', '#a78be8'],
    chips: ['Glucose first', 'Confused is a sign, not a diagnosis', 'Not waking = EEG'],
    sections: [
      { id: 'switches', nav: 'Switches', title: 'Key picture: 11 switches', components: ['cmbrain'] },
      { id: 'first', nav: 'First 10 min', title: 'The first 10 minutes', components: ['icorder'] },
      { id: 'game', nav: 'Game', title: 'Encephalopathy, or something else?', components: ['spot'] },
      { id: 'types', nav: 'Six types', title: 'Six you will meet', components: ['icpick@types'] },
      { id: 'safe', nav: 'Keep safe', title: 'Keep them safe', components: ['icpick@safe', 'redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.cmbrain = { start: 1, items: [
    { id: 'o2', icon: 'lungs', label: 'Oxygen', off: 'LOW', sev: 'critical', rows: [['eye', 'Clue', 'restless first, sleepy later.'], ['flask', 'Check', 'SpO₂, blood gas.'], ['check', 'Fix', 'open the airway, sit up, oxygen.', 'do']] },
    { id: 'glu', icon: 'cmcube', label: 'Sugar', off: 'LOW or HIGH', sev: 'critical', rows: [['eye', 'Clue', 'sweaty, shaky, odd. Can even look like a stroke.'], ['flask', 'Check', '<b>fingerstick now,</b> on everyone.'], ['check', 'Fix', 'low: dextrose per protocol, recheck in 15 minutes.', 'do']] },
    { id: 'na', icon: 'flask', label: 'Sodium', off: 'LOW or HIGH', rows: [['eye', 'Clue', 'headache, vomiting, seizure.'], ['flask', 'Check', 'Na⁺, serum osmolality.'], ['warn', 'Low + seizure, vomiting or coma', '<b>call now.</b> 3% saline bolus per order.', 'do'], ['check', 'After that, and all others', '<b>slowly</b>, per order. <a href="' + SI + '">How fast?</a>', 'do']] },
    { id: 'co2', icon: 'cmcloud', label: 'CO₂', off: 'HIGH', sev: 'critical', rows: [['eye', 'Clue', 'sleepy, flushed, hands flap. COPD, opioids, tired muscles.'], ['flask', 'Check', 'blood gas. <b>SpO₂ can look fine.</b>'], ['check', 'Fix', 'help the breathing: BiPAP if awake enough, or a tube.', 'do']] },
    { id: 'nh3', icon: 'gi', label: 'Ammonia', off: 'HIGH', rows: [['eye', 'Clue', 'liver disease, day and night swapped, hands flap.'], ['flask', 'Check', 'treat the patient, not the number.'], ['check', 'Fix', 'lactulose, find the trigger. <a href="' + HEP + '">Hepatic failure</a>', 'do']] },
    { id: 'bun', icon: 'kidney', label: 'Urea', off: 'HIGH', rows: [['eye', 'Clue', 'missed dialysis, twitches, itching, nausea.'], ['flask', 'Check', 'BUN, creatinine, K⁺.'], ['check', 'Fix', 'dialysis. Ask pharmacy about every drug dose. <a href="' + CKD + '">CKD</a>', 'do']] },
    { id: 'inf', icon: 'virus', label: 'Infection', off: 'SEPSIS', sev: 'critical', rows: [['eye', 'Clue', 'new confusion can come <b>before the fever.</b>'], ['flask', 'Check', 'temp, lactate, cultures.'], ['check', 'Fix', 'antibiotics and fluids per protocol. <a href="../skills/rapid-response-sepsis.html#sepsis">Sepsis</a>', 'do']] },
    { id: 'rx', icon: 'cmpill', label: 'Drugs', off: 'TOO MUCH', rows: [['eye', 'Clue', 'started after a new drug or dose. Small pupils and slow breaths = opioid.'], ['flask', 'Check', 'the MAR, kidney function, drug levels.'], ['check', 'Fix', 'call before the next dose: hold, lower or change it? <b>Don’t just skip</b> antibiotics or seizure drugs. Think of <b>withdrawal</b> too.', 'do']] },
    { id: 'b1', icon: 'star', label: 'Thiamine', off: 'LOW', sev: 'critical', rows: [['eye', 'Clue', 'alcohol, poor eating, vomiting, weight-loss surgery.'], ['flask', 'Check', 'no fast lab. <b>Suspect it = treat it.</b>'], ['check', 'Fix', 'IV thiamine per order.', 'do']] },
    { id: 'tsh', icon: 'gland', label: 'Thyroid, cortisol', word: 'Hormones', off: 'OFF', rows: [['eye', 'Clue', 'cold, slow, puffy (thyroid). Low BP and low sugar (cortisol).'], ['flask', 'Check', 'TSH, free T4, cortisol.'], ['check', 'Fix', '<b>steroid before thyroid hormone,</b> per order.', 'do']] },
    { id: 'bp', icon: 'gauge', label: 'Blood pressure', word: 'BP', off: 'LOW or HIGH', sev: 'critical', rows: [['eye', 'Clue', 'low: cold and pale. Very high: headache, blurry vision, seizure.'], ['flask', 'Check', 'BP, MAP, urine, skin.'], ['check', 'Fix', 'low: raise it now. Very high: lower it <b>slowly</b>, per order.', 'do']] }
  ] };

  D.icorder = {
    title: 'New confusion. What do you do?', intro: 'Some steps can swap. Unsafe order gets a warning.',
    done: 'In real life many hands do this together. <b>Sudden weak side or lost speech? Call a stroke alert at once.</b>',
    items: [
      { id: 'air', text: 'Airway, breathing, oxygen. Call for help', after: [], early: '', why: 'A brain without oxygen dies in minutes.' },
      { id: 'sugar', text: 'Fingerstick glucose', after: ['air'], early: 'Is the patient breathing well? Look first.', why: 'Ten seconds, and fixable.' },
      { id: 'dex', text: 'Sugar low: dextrose now, thiamine with it', after: ['sugar'], early: 'You don’t know the sugar yet.', why: 'At risk (alcohol, poor eating): give both. <b>Low sugar: never wait for thiamine.</b> Sugar normal, feeding about to start: thiamine first.' },
      { id: 'neuro', text: 'Full vitals, pupils, neuro check, last normal time', after: ['air', 'sugar'], early: 'Airway and sugar are faster killers.', why: 'One weak side changes the plan.' },
      { id: 'mar', text: 'Read the MAR. Opioid signs? Naloxone per order', after: ['air', 'sugar'], early: 'Airway and sugar first. Slow breaths? Bag them, then naloxone.', why: 'Small doses, until breathing is good. Not until fully awake.' },
      { id: 'labs', text: 'Labs: blood gas, Na⁺, kidney, liver, cultures', after: ['sugar', 'neuro'], early: 'Bedside checks first. They tell you which labs.', why: 'This finds most switches.' },
      { id: 'ct', text: 'Head CT, with you and a monitor', after: ['sugar', 'neuro'], early: 'Airway, sugar and a neuro check before the trip.', why: 'Looks for blood, swelling, a big stroke.' },
      { id: 'eeg', text: 'Still not awake and no answer: ask for an EEG', after: ['labs', 'ct', 'mar'], early: 'Useful, but look for the faster causes first.', why: 'Silent seizures hide. Only an EEG shows them.' }
    ]
  };

  D.spot = {
    title: 'What is going on?', cols: 1,
    labels: { next: 'Next patient', perfect: 'perfect. You read all five.', retry: 'right. Play again to lock it in.', done: 'See my score' },
    options: [{ id: 'met', label: 'A body problem: encephalopathy' }, { id: 'del', label: 'Delirium, no new cause found' }, { id: 'str', label: 'Stroke' }, { id: 'sei', label: 'Silent seizure' }, { id: 'men', label: 'Meningitis' }],
    cases: [
      { clues: ['Mr. K, 66, COPD, sleepier since midnight', 'Hands flap. Both sides equally strong', 'CO₂ 78, pH 7.24, SpO₂ 95%'], answer: 'met', why: 'The switch is CO₂. A good SpO₂ did not save him.' },
      { clues: ['Mrs. V, 71, ICU day 4. Clear at noon, lost at night', 'Can’t squeeze on the right letter', 'Gas, labs, drugs and CT checked: nothing new'], answer: 'del', why: 'Comes and goes, can’t pay attention. <a href="' + PAD + '">Delirium care</a>: sleep, light, glasses, moving.' },
      { clues: ['Ms. O, 58, fine at 14:00', 'At 14:10 her right arm drops, words are gone', 'Glucose 104'], answer: 'str', why: 'Sudden and one-sided. Stroke alert now.' },
      { clues: ['Mr. J, 45, shaking stopped 40 minutes ago', 'Still won’t wake. Eyelids flicker, eyes pull left', 'Glucose 96, CT clean, no sedation given'], answer: 'sei', why: 'He should be waking by now. Call for an EEG.' },
      { clues: ['Ms. T, 20, headache since morning', 'Temp 39.4 °C, stiff neck, light hurts', 'Now confused'], answer: 'men', why: 'Droplet mask. Cultures, then dexamethasone per order with the first antibiotic. <b>Don’t wait for CT or LP.</b>' }
    ]
  };

  D.types = { cols: 3, start: 0, items: [
    { label: 'Wernicke', sev: 'critical', rows: [['eye', 'See', 'confused, eyes jump, walks wide. <b>At most about 1 in 6 show all three.</b>'], ['syringe', 'Give', 'thiamine IV, high dose. A common order: <b>500 mg three times a day</b>, each over 30 minutes. Experts still debate the dose. Magnesium too.', 'do'], ['cmban', 'Don’t', 'wait for a lab, or trust pills alone.', 'nv']] },
    { label: 'Septic', sev: 'severe', rows: [['eye', 'See', 'slow, sleepy or agitated. Often the first sign of sepsis.'], ['check', 'Do', 'treat the infection. Keep BP, oxygen and sugar steady. Go light on sedation.', 'do'], ['warn', 'Remember', 'it is what is left after you rule out the rest.']] },
    { label: 'Kidney + cefepime', sev: 'severe', rows: [['eye', 'See', 'new confusion and <b>jerks</b>, around day 4 of cefepime.'], ['phone', 'Do', 'call the team and pharmacy: change it? EEG? <b>Don’t just skip an antibiotic.</b>', 'do'], ['info', 'Good news', 'often better about 2 days after it is dealt with.']] },
    { label: 'PRES', sev: 'critical', rows: [['eye', 'See', 'headache, blurry vision, seizure. BP often very high, <b>but not always.</b>'], ['list', 'Who', 'very high BP, tacrolimus, pregnancy, kidney disease.'], ['check', 'Do', 'lower BP slowly per order (no more than 25% in the first hour), stop seizures, ask about the drug. MRI.', 'do']] },
    { label: 'After cardiac arrest', sev: 'critical', rows: [['thermo', 'Temp', 'not following commands: 32–37.5 °C for at least 36 hours. <b>No fever.</b> <a href="' + CODE + '">Pulse is back</a>'], ['eye', 'Watch', 'jerks may be seizures: EEG.'], ['clock', 'Outcome', '<b>not before 72 hours</b> at normal temp, sedation gone, and more than one test.', 'do']] },
    { label: 'Sodium too fast', sev: 'severe', rows: [['eye', 'See', 'better, then <b>worse days later</b>: slurred speech, can’t swallow, weak limbs, even locked-in.'], ['check', 'Do', 'prevent it: Na⁺ often, call before the limit. <a href="' + SI + '">Speed limits</a>', 'do']] }
  ] };

  D.safe = { cols: 4, start: 0, items: [
    { label: 'Airway', sev: 'critical', rows: [['lungs', 'Do', 'head up 30° or more, suction ready. Can’t handle spit or keep awake: call.', 'do']] },
    { label: 'Eating', sev: 'severe', rows: [['cmban', 'Hold', 'food and pills by mouth until awake and a swallow check is passed.', 'nv']] },
    { label: 'Falls', sev: 'moderate', rows: [['bed', 'Do', 'bed low, alarm on, toilet by the clock, lines hidden. Someone stays.', 'do']] },
    { label: 'Sleep', sev: 'info', rows: [['cmzz', 'Do', 'dark and quiet at night, light by day. <b>Hard to wake is not sleep:</b> check.', 'do']] }
  ] };
  D.redflags = { labels: { do: 'Do' }, items: [
    { icon: 'brain', label: 'GCS falls by 2 or more', when: 'or can’t protect the airway', sev: 'critical', signs: ['Snoring, gurgling, no cough', 'Was talking, now only groans'], do: ['Rapid response', 'Open the airway, bag-mask ready, glucose again'] },
    { icon: 'eye', label: 'One big pupil or one weak side', when: 'not a “body problem” until proven', sev: 'critical', signs: ['New and one-sided'], do: ['Stroke alert or rapid response', 'CT now. Note the last normal time'] },
    { icon: 'bolt', label: 'Jerks, flicker, eyes pulled aside', when: 'or not waking after a seizure', sev: 'severe', signs: ['Small, repeated, same place'], do: ['Side-lying, oxygen, glucose', 'Call: seizure drug per order, EEG'] }
  ] };

  var TP = { en: 'Encephalopathy', anox: 'Anoxic injury', ttm: 'targeted temperature management', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['c. ' + TP.en] }, { label: 'Nursing actions', icon: 'check', items: [TP.ttm] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First step', plan: [TP.en, TP.emerg], q: 'Mr. A drinks heavily and has not eaten for days. He is hard to wake but breathing well. Glucose is 34. The thiamine is not here yet. What should the nurse do?',
      options: ['Wait for thiamine, then give dextrose', 'Send a thiamine level, then treat', 'Give dextrose now, thiamine on arrival', 'Give orange juice while you wait'], answer: 2, why: 'A sugar of 34 hurts the brain now. Thiamine goes in with it or right after. He can’t drink safely.' },
    { tag: 'Wernicke', plan: [TP.en], q: 'Ms. N had weight-loss surgery and has vomited for three weeks. She is confused and her eyes jump. She walks normally. Which thought is correct?',
      options: ['It can still be Wernicke: ask for IV thiamine', 'It can’t be Wernicke if her walk is normal', 'Thiamine should wait for the lab result', 'Thiamine tablets will work just as well'], answer: 0, why: 'Few patients show all three signs, and it is not only from alcohol. Vomiting means tablets may not be absorbed. Late treatment can leave lasting memory loss.' },
    { tag: 'Drugs', plan: [TP.en], q: 'Mr. P has kidney disease and is on day 4 of cefepime. Today he is confused and his arms jerk. Glucose 110, no fever, CT unchanged. What is the best next step?',
      options: ['Give lorazepam and recheck in the morning', 'Call about cefepime and ask for an EEG', 'Chart delirium and turn off the lights', 'Skip tonight’s dose and tell day shift'], answer: 1, why: 'Cefepime builds up when kidneys fail and can cause silent seizures. The team changes the drug or dose. The infection still needs treatment.' },
    { tag: 'After arrest', plan: [TP.anox, TP.ttm], q: 'Mr. E is 30 hours past a cardiac arrest, on temperature control and sedation. He does not respond. His son asks, “Will he wake up?” Which answer is best?',
      options: ['“No. He would have moved by now.”', '“Yes. The cooling protects his brain.”', '“Ask the doctor. I can’t talk about it.”', '“It is too early. Tests come later.”'], answer: 3, why: 'Sedation and cooling hide the brain. Outcome testing waits at least 72 hours at normal temperature and uses several tests. Offer a talk with the doctor, too.' },
    { tag: 'PRES', plan: [TP.en, TP.emerg], q: 'Ms. G takes tacrolimus after a kidney transplant. She has a headache and blurry vision, then a seizure. The seizure has stopped. BP is 212/118 (MAP 149). Which plan fits best?',
      options: ['Bring the BP to 120/80 within minutes', 'Leave the BP: the brain needs it high', 'Lower BP in steps, review tacrolimus', 'Give a double tacrolimus dose tonight'], answer: 2, why: 'This looks like PRES. Lower the BP, but not too fast: about 25% at most in the first hour. The team decides about tacrolimus. MRI to confirm.' }
  ];
  D.refs = {
    list: [
      'Slooter AJC, Otte WM, Devlin JW, et al. Updated nomenclature of delirium and acute encephalopathy: statement of ten Societies. Intensive Care Med. 2020;46:1020-1022. doi:10.1007/s00134-019-05907-4.',
      'Schabelman E, Kuo D. Glucose before thiamine for Wernicke encephalopathy: a literature review. J Emerg Med. 2012;42(4):488-494. doi:10.1016/j.jemermed.2011.05.076.', 'Management of bacterial meningitis: new guidelines from the IDSA. Am Fam Physician. 2005;71(10):2003-2008.', 'Wernicke encephalopathy. StatPearls. NBK470344.', 'Wernicke encephalopathy. Merck Manual Professional Version.',
      'Payne LE, et al. Cefepime-induced neurotoxicity: a systematic review. Crit Care. 2017;21:276. doi:10.1186/s13054-017-1856-1.',
      'The spectrum of sepsis-associated encephalopathy: a clinical perspective. Crit Care. 2023. doi:10.1186/s13054-023-04655-8.',
      'Posterior reversible encephalopathy syndrome. StatPearls. NBK554499.',
      'American Heart Association. 2025 Guidelines for CPR and ECC. Part 11: post-cardiac arrest care.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: these sources were read as abstracts or search extracts, not in full. Thiamine doses differ between guides, and the best dose is not proven. Bedside clues and the order of the first 10 minutes are common teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
