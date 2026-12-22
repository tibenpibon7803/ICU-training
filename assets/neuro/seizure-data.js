/*
 * Seizure disorders — STANDARD-format lesson (Neurological 2l, test plan I.D.2l). Page data for ShockUI + CardioUI (meds, spot) + LessonUI (redflags, case)
 * + IcpUI icpick (assets/skills/icp.js) + SeizureUI szbrain, szclock, szsort, szbody (assets/neuro/seizure.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  TYPES     [S] 2025 ILAE update: focal, generalized, unknown, unclassified; focal seizures split by consciousness preserved or impaired. Page keeps the familiar words "aware" and "impaired".  [T] how each type looks, how long it lasts.
 *  CLOCK     [F] AES guideline 2016 (PMC4749120): 0-5 min stabilize, 5 min benzodiazepine, 20 min second drug, 40 min third phase; ICU patients may go faster or skip the second phase; one full dose, not small ones;
 *            lorazepam or diazepam may be repeated once at full dose, midazolam IM is one time; anesthetic doses with continuous EEG.
 *            [F] Midazolam IM 10 mg over 40 kg (5 mg for 13-40 kg): RAMPART, described in the same guideline. Lorazepam 0.1 mg/kg [F there], max 4 mg [S: ESETT dosing analysis 2021, quoting the guideline].
 *            [T] when to give the second lorazepam dose (page: "at 10", per order).
 *  SECOND    [F] ESETT 2019 (PMC7098487), each over 10 min: levetiracetam 60 mg/kg max 4,500; fosphenytoin 20 mg PE/kg max 1,500; valproate 40 mg/kg max 3,000. Worked in 47%, 45%, 46%. 10% of enrolled patients had psychogenic seizures.
 *  UNDERDOSE [S] First lorazepam dose too low in 81%, midazolam in 76% (Sathe 2021, 460 patients). [S] Breathing or circulation trouble before the hospital: lorazepam 10.6%, placebo 22.5%, P = .08, not significant (Alldredge 2001).
 *  SILENT    [S] After shaking stopped, 48% still had seizures on EEG and 14% were in nonconvulsive status (DeLorenzo 1998, 164 adults).
 *  AFTER     [S] Todd weakness 30 min to 36 h, mean 15 h. [S] Lactate back to baseline within 2 h (2019 video-EEG study); median 163.5 min in an emergency cohort. Page: "about 2 to 3 hours".  [T] tongue, shoulder, back, muscle breakdown, aspiration.
 *  CAUSES    [S] Magnesium 4-6 g IV, then 1-2 g/h; better than phenytoin or diazepam in eclampsia (state algorithm, monograph, white paper quoting ACOG 222). [S] Isoniazid: pyridoxine gram for gram, 5 g IV if the amount is unknown (AAFP 1998).
 *            [L] low sodium with seizure: 3% saline (siadh-data.js). [L] glucose first (enceph-data.js).  [T] the other causes.
 *  DRUGS     [S] Phenytoin label: max 50 mg/min, saline, heart monitor, filter 0.22-0.55 micron (also live compat-data.js); slower in older or heart patients (25 mg/min, Canadian label). Fosphenytoin max 150 mg PE/min. [L] purple glove: 2-12 h (infil-data.js).
 *            [S] Phenytoin total 10-20 mcg/mL; formula errs in the critically ill, free level is better.  [S] Levetiracetam label: irritability, aggression, psychosis, suicidal thoughts; lower dose in kidney disease.
 *            [S] Valproate: liver injury, high ammonia with normal liver tests, harm to the fetus. [T] pancreatitis, platelets.  [L] Propofol PRIS signs, triglycerides (pad-data.js). [S] propofol and midazolam drips for refractory status.
 *  PNES      [S] Eyes closed, long, stop-and-go, side-to-side head: no single sign proves it; video-EEG does. [S] Epilepsy too in a mean of 22% of people with PNES (Kutlubaev 2018 meta-analysis, as quoted by Liampas 2021, which says this may be too high because some studies used broad definitions). Page: "about 1 in 5".
 *  HOME      [S] First aid: side, time it, nothing in the mouth, don't hold down, help at 5 min (CDC-based pages). [S] Driving: seizure-free time about 3 to 12 months, set by the state.
 * PATIENTS (fictional), each used once. MAP = (SBP + 2 x DBP) / 3.
 *   Game: Mr. J, Ms. W, Mr. B, Mrs. O.   Case: Mr. L, 58, he, 80 kg: 178/96 (123), 168/92 (117), 126/70 (89), 118/66 (83). 60 x 80 = 4,800, capped at 4,500.
 *   Quiz: Ms. P (90 kg: 0.1 x 90 = 9, capped at 4), Mr. S, Mrs. A, Ms. E, Mr. C, Ms. Y, Mr. H, Mr. V.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', SI = '../endocrine/siadh.html#speed', INF = 'neurologic-infectious-disease.html', STR = 'stroke.html', COMP = '../skills/iv-compatibility.html', AIR = '../skills/suctioning-trach-care.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2l. Seizure disorders' }],
    end: 'Done with seizures?',
    next: { pre: 'Next', label: 'Neurological storming', href: 'neurological-storming.html' },
    endLinks: [{ label: 'Related: encephalopathy', href: 'encephalopathy.html', icon: 'brain' }]
  };
  D.page = {
    title: 'Seizure disorders',
    lead: 'Keep them safe, look at the clock, and at 5 minutes give the full dose.',
    eyebrow: 'CCRN test plan · Neurological 2l',
    format: { type: 'standard', min: 22 },
    hero: ['#14233f', '#234b7a', '#ffa94d'],
    chips: ['5 minutes = status', 'Full dose, not small sips', 'Not waking = EEG'],
    sections: [
      { id: 'key', nav: 'Key picture', title: 'Key picture: how far does it spread?', components: ['szbrain'] },
      { id: 'clock', nav: 'The clock', title: 'The clock', sub: 'Move the minutes.', components: ['szclock'] },
      { id: 'during', nav: 'During', title: 'During the seizure: do or don’t?', components: ['szsort'] },
      { id: 'after', nav: 'After', title: 'It stopped. Now check', components: ['szbody'] },
      { id: 'silent', nav: 'Silent', title: 'No shaking. Still a seizure?', components: ['spot'] },
      { id: 'why', nav: 'Causes', title: 'Why did it happen?', components: ['icpick@causes'] },
      { id: 'meds', nav: 'Meds', title: 'Drug cards', sub: 'Adult doses, per order and protocol.', components: ['meds'] },
      { id: 'care', nav: 'Precautions', title: 'Precautions, going home, and PNES', components: ['icpick@care'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: 14:02', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.szbrain = { spread: 'What if it spreads?', items: [
    { id: 'aware', label: 'Focal, aware', sev: 'moderate', facts: [['Awake?', 'Yes', 'y'], ['Body', 'One part jerks, or odd feeling', 'm'], ['How long', 'Often under 2 min', 'y']], text: '<b>One small spot.</b> The patient can talk to you and remembers it.', spread: '<b>Now it is a big seizure</b> that began in one spot. Tell the team where it started: “right arm first.”' },
    { id: 'impaired', label: 'Focal, impaired', sev: 'severe', facts: [['Awake?', 'Eyes open, not there', 'm'], ['Body', 'Stares, smacks lips, picks', 'm'], ['How long', 'Often 1–2 min', 'y']], text: '<b>A bigger area.</b> Easy to mistake for confusion. Stay close and guide gently.', spread: '<b>Now it is a big seizure</b> that began on one side. Start the clock again? <b>No. Count from the first sign.</b>' },
    { id: 'gtc', label: 'Tonic-clonic', sev: 'critical', facts: [['Awake?', 'No', 'n'], ['Body', 'Stiff, then jerks. Blue lips, wet bed', 'n'], ['How long', 'Usually 1–3 min', 'm']], text: '<b>Both halves.</b> Side, oxygen, clock. <b>5 minutes = emergency.</b>' },
    { id: 'abs', label: 'Absence', sev: 'info', facts: [['Awake?', 'Switched off', 'm'], ['Body', 'Blank stare, no fall', 'y'], ['How long', 'Seconds', 'y']], text: '<b>Both halves pause.</b> Mostly children. New staring spells in an ICU adult? <b>Think silent seizure: EEG.</b>' }
  ] };

  D.szclock = {
    kgs: [50, 60, 80, 100], kg: 2, start: 2,
    phases: [
      { from: 0, tag: '0–5', title: 'Keep safe', sev: 'moderate', show: '', rows: [['clock', 'Clock', 'say the start time out loud. Call for help.'], ['lungs', 'Airway', 'on the side, oxygen, suction ready, monitor on.', 'do'], ['drop', 'Sugar', 'fingerstick now. Low: IV dextrose per protocol, thiamine if at risk.', 'do'], ['syringe', 'Get ready', 'IV access, labs, benzodiazepine <b>in your hand</b>.', 'do']] },
      { from: 5, tag: '5–10', title: 'Status. Benzo now, full dose', sev: 'critical', show: 'benzo', rows: [['syringe', 'Give', 'one <b>full</b> dose per order or protocol. No IV? <b>Muscle, don’t wait.</b>', 'do'], ['lungs', 'Watch', 'breathing and BP. Bag-mask at the head of the bed.']] },
      { from: 10, tag: '10–20', title: 'Still shaking: repeat once', sev: 'critical', show: 'benzo', rows: [['syringe', 'Lorazepam', 'may be repeated <b>once</b>, full dose, per order. Midazolam IM is a single dose.', 'do'], ['phone', 'Same time', 'call pharmacy for the second drug. In the ICU, don’t wait for minute 20.', 'do']] },
      { from: 20, tag: '20–40', title: 'Second drug, by weight', sev: 'severe', show: 'second', rows: [['info', 'Pick one', 'each stopped it in <b>about half</b>. The trial ran each over 10 minutes.'], ['warn', 'Even if it stopped', 'most patients still need a longer-acting drug: ask.', 'do']] },
      { from: 40, tag: '40–60', title: 'Drip, EEG, tube', sev: 'critical', show: '', rows: [['lungs', 'Expect', 'intubation, then a propofol or midazolam <b>drip</b>.', 'do'], ['szeeg', 'EEG', 'nonstop. Now the EEG, not the body, tells you if it stopped.', 'do'], ['gauge', 'BP falls', 'pressor ready, arterial line. <b>Paralyzed? The shaking is hidden, not gone.</b>']] }
    ],
    order: { ask: 'The order says lorazepam…', opts: [1, 2, 4], full: 4, texts: { low: '<b>Too little.</b> Read it back and ask: “This is under the full dose. Do you want the full dose?” In one large trial, about <b>8 in 10</b> first lorazepam doses were too low.', full: '<b>Full dose.</b> A long seizure stops breathing too. Bag-mask ready and give it.' } },
    note: 'Times from the 2016 US guideline, second-drug doses from the 2019 ESETT trial. The timing of the repeat dose varies: follow your protocol. Kidney, liver, heart disease or pregnancy change the choice.'
  };

  D.szsort = { yes: 'Do', no: 'Don’t', done: '<b>Safe, side, clock, watch.</b> Then write what you saw: where it began, eyes, both sides or one, how long.', items: [
    { icon: 'szside', text: 'Turn to the side', ok: 1, why: 'Spit and vomit run out, the tongue falls forward.' },
    { icon: 'clock', text: 'Look at the clock', ok: 1, why: 'Everyone guesses wrong. Five minutes changes the plan.' },
    { icon: 'szspoon', text: 'Put something between the teeth', ok: 0, why: 'Broken teeth and a blocked airway. Suction the cheek, not between the teeth.' },
    { icon: 'szhold', text: 'Hold the arms down', ok: 0, why: 'It can break bones and doesn’t stop it. Move hard things away.' },
    { icon: 'szpillow', text: 'Protect the head, pad the rails', ok: 1, why: 'Blanket or pillow. Loosen the collar and gown.' },
    { icon: 'glass', text: 'Give water or a pill right after', ok: 0, why: 'They will choke. Awake and swallow checked first.' },
    { icon: 'eye', text: 'Stay and watch how it starts', ok: 1, why: '“Right hand first, eyes to the right” tells the team where to look.' },
    { icon: 'lungs', text: 'Give oxygen, suction ready', ok: 1, why: 'Breathing is poor while the chest is stiff.' }
  ] };

  D.szbody = { items: [
    { id: 'brain', label: 'Brain', sev: 'critical', rows: [['clock', 'Expect', 'sleepy, confused, <b>a bit better every few minutes.</b>'], ['szeeg', 'Not better?', 'about 30 minutes and no change: ask for an EEG.', 'do']] },
    { id: 'mouth', label: 'Mouth', sev: 'moderate', rows: [['eye', 'Look', 'bitten tongue (often the side), loose teeth, blood. Suction gently.']] },
    { id: 'lungs', label: 'Lungs', sev: 'severe', rows: [['lungs', 'Risk', 'aspiration. SpO₂ low, new crackles, fever later.'], ['szban', 'Hold', 'food and pills until awake and swallow is safe.', 'nv']] },
    { id: 'back', label: 'Bones', sev: 'moderate', rows: [['hand', 'Check', 'head bump, <b>shoulder</b> (can pop out), back pain. Older adult, falls or blood thinner: ask about a CT.']] },
    { id: 'urine', label: 'Urine', sev: 'moderate', rows: [['droplets', 'Look', 'wet bed is common. <b>Cola color = muscle breakdown:</b> CK, K⁺, creatinine.']] },
    { id: 'arm', label: 'Weak arm', sev: 'severe', rows: [['info', 'Todd weakness', 'one side weak after a seizure. <b>Half an hour to 36 hours</b>, then gone.'], ['warn', 'But', '<b>it can be a stroke.</b> New weakness: call, last normal time. <a href="' + STR + '">Stroke</a>', 'do']] },
    { id: 'blood', label: 'Blood', sev: 'info', rows: [['flask', 'Lactate', 'often high from the muscles. Repeat: it should fall within <b>about 2 to 3 hours</b>. Not falling? Look for sepsis or a hidden seizure.'], ['flask', 'Send', 'glucose, Na⁺, Ca²⁺, Mg²⁺, drug level, pregnancy test.', 'do']] }
  ] };

  D.spot = {
    title: 'Sleepy, or still seizing?', cols: 1,
    labels: { next: 'Next patient', perfect: 'perfect. You would have called the right ones.', retry: 'right. Play again to lock it in.', done: 'See my score', it: 'Better answer: ', right: 'Right: ' },
    options: [{ id: 'eeg', label: 'Call for an EEG now' }, { id: 'wait', label: 'Normal so far: recheck soon' }],
    cases: [
      { clues: ['Mr. J, 61, big seizure stopped <b>45 minutes</b> ago', 'Eyelids <b>flutter</b>, eyes pull left', 'Does not wake to pain'], answer: 'eeg', why: 'The body is tired, the brain is not. After shaking stopped, about <b>half</b> of patients in one study still had seizures on EEG.' },
      { clues: ['Ms. W, 27, seizure ended <b>8 minutes</b> ago', 'Now opens her eyes to her name', 'Mumbles, moves both arms'], answer: 'wait', why: 'She is getting better step by step. Check again every few minutes.' },
      { clues: ['Mr. B, 70, septic, day 3', 'Awake yesterday, blank today', '<b>Corner of the mouth twitches</b>, glucose 118'], answer: 'eeg', why: 'A tiny, repeating twitch can be all you see.' },
      { clues: ['Mrs. O, 55, ventilated, on a <b>paralytic</b> for ARDS', 'HR 72 to 128, BP up, pupils wide, again and again', 'Pain drug and sedation already raised'], answer: 'eeg', why: 'Paralytics hide the shaking. Waves of fast heart and high BP may be the only sign.' }
    ]
  };

  D.causes = { cols: 3, start: 0, items: [
    { label: 'Glucose', sev: 'critical', rows: [['drop', 'Check', 'fingerstick in every seizure. <b>Low or very high.</b>'], ['check', 'Fix', 'low: dextrose now, recheck in 15 minutes.', 'do']] },
    { label: 'Sodium', sev: 'critical', rows: [['flask', 'Low Na⁺', 'after surgery, water pills, SIADH. Drugs work poorly until it is fixed.'], ['check', 'Fix', '<b>3% saline bolus</b> per order, then slowly. <a href="' + SI + '">How fast?</a>', 'do']] },
    { label: 'Withdrawal', sev: 'severe', rows: [['eye', 'Clue', 'alcohol stopped 6–48 hours ago, or home benzodiazepine not ordered. Shaky, sweaty.'], ['check', 'Fix', 'benzodiazepine per protocol, thiamine.', 'do']] },
    { label: 'Missed drug', sev: 'severe', rows: [['list', 'Clue', '<b>home seizure drug not ordered</b>, NPO, vomiting, new drug that lowers the level.'], ['check', 'Fix', 'compare the home list on day 1. NPO? <b>Ask for IV.</b>', 'do']] },
    { label: 'Infection', sev: 'critical', rows: [['thermo', 'Clue', 'fever + headache, stiff neck or odd behavior.'], ['check', 'Fix', 'antibiotics fast, acyclovir. <a href="' + INF + '">Brain infections</a>', 'do']] },
    { label: 'Stroke, bleed', sev: 'critical', rows: [['brain', 'Clue', 'one side weak, blood thinner, fall, brain tumor.'], ['check', 'Fix', 'CT. Call with the last normal time.', 'do']] },
    { label: 'Eclampsia', sev: 'critical', rows: [['preg', 'Clue', '<b>pregnant or up to 6 weeks after birth</b>, high BP, headache.'], ['syringe', 'Give', '<b>magnesium</b>: often 4–6 g IV, then 1–2 g/h, per protocol. Call OB.', 'do'], ['warn', 'Watch', 'no knee jerk or slow breaths: stop it, call, calcium gluconate.', 'nv']] },
    { label: 'Isoniazid', sev: 'severe', rows: [['szpill', 'Clue', 'TB pills. Seizures that <b>don’t stop</b> with the usual drugs.'], ['syringe', 'Give', '<b>vitamin B6</b> (pyridoxine): gram for gram, or 5 g IV if the amount is unknown. Call poison control.', 'do']] },
    { label: 'Other drugs', sev: 'moderate', rows: [['szpill', 'Think', 'cefepime, tramadol, bupropion, meperidine, cocaine.'], ['phone', 'Do', 'ask the pharmacist to read the MAR with you.', 'do']] }
  ], note: 'Times and drug lists here are common teaching.' };

  D.meds = {
    labels: { give: 'Do', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'a',
    groups: [{ id: 'a', label: 'Stop it' }, { id: 'b', label: 'Second drug' }, { id: 'c', label: 'Drip' }],
    items: [
      { id: 'lor', group: 'a', name: 'Lorazepam IV', icon: 'syringe', tag: 'first', dose: '0.1 mg/kg, max 4 mg, may repeat once', give: ['<b>Full dose at 5 minutes</b>', 'Dilute and push slowly, per protocol'], hold: ['Slow breathing: bag-mask, not “less drug”', 'Low BP'] },
      { id: 'mid', group: 'a', name: 'Midazolam IM', icon: 'syringe', tag: 'no IV', dose: '10 mg once, if over 40 kg', give: ['<b>Outer thigh</b>, deep in the muscle', 'Don’t lose minutes looking for a vein'], hold: ['Breathing, BP', 'One dose only'] },
      { id: 'lev', group: 'b', name: 'Levetiracetam', icon: 'szpill', tag: 'easy on BP', dose: '60 mg/kg, max 4,500 mg', give: ['Few interactions, no level needed in most', 'Same dose time every day afterward'], hold: ['<b>Mood:</b> angry, low, suicidal thoughts. Ask, and tell the family', 'Weak kidneys: lower daily dose'] },
      { id: 'phe', group: 'b', name: 'Phenytoin, fosphenytoin', icon: 'heart', tag: 'monitor', dose: '20 mg/kg (mg PE for fosphenytoin), max 1,500 PE', give: ['Phenytoin: <b>filter, saline only</b>, big vein, max 50 mg/min', 'Fosphenytoin: max 150 mg PE/min. <a href="' + COMP + '">Lines</a>'], hold: ['<b>BP or heart rate falls: slow or stop, call</b>', '<b>Purple, swollen hand:</b> stop, call', 'Goal 10–20 mcg/mL. <b>Low albumin makes it look low: ask for a free level</b>'] },
      { id: 'val', group: 'b', name: 'Valproate', icon: 'gi', tag: 'liver', dose: '40 mg/kg, max 3,000 mg', give: ['Gentle on BP and rhythm', 'Ask for a baseline ammonia and liver tests'], hold: ['<b>Sleepier? Check ammonia</b>, even with normal liver tests', 'Liver disease, pregnancy: ask first', 'Belly pain, low platelets'] },
      { id: 'pro', group: 'c', name: 'Propofol', icon: 'drop', tag: 'tube needed', dose: 'Per order, to the EEG goal', give: ['Ventilator, continuous EEG, pressor ready', 'Wean slowly, on order: seizures can return'], hold: ['<b>Low BP</b>', '<b>PRIS:</b> acid blood, high K⁺, dark urine, slow or odd rhythm. Call', 'Triglycerides'] }
    ]
  };

  D.care = { cols: 3, start: 0, items: [
    { label: 'Precautions', sev: 'info', rows: [['bed', 'Room', 'suction and oxygen <b>tested</b>, bag-mask, IV that works, bed low, rails per policy (padded), nothing hard near the head.', 'do'], ['list', 'Handoff', 'what it looks like, how long, which drug works, last dose.', 'do'], ['szmoon', 'Avoid', 'missed doses, no sleep, fever, low sugar.']] },
    { label: 'Going home', sev: 'info', rows: [['car', 'Driving', '<b>not until cleared.</b> Often 3 to 12 months without a seizure. <b>Your state decides.</b>', 'nv'], ['clock', 'Pills', 'same time, never stop suddenly. Missed one? Follow the label or call.', 'do'], ['drop', 'Water, heights', 'shower, not bath. No swimming alone, no ladders.'], ['user', 'Family', 'side, clock, nothing in the mouth. <b>5 minutes, or a second one: 911.</b>', 'do']] },
    { label: 'PNES', sev: 'moderate', rows: [['info', 'What it is', 'psychogenic nonepileptic seizures. Looks like a seizure, but the EEG shows no storm. <b>Real, and not faked.</b>'], ['eye', 'Hints', 'eyes shut tight, stop and go, head side to side, very long. <b>No single sign proves it.</b> Only video-EEG.'], ['warn', 'If unsure', '<b>Treat it as a seizure.</b> About 1 in 5 people with PNES also have epilepsy.', 'do'], ['sztalk', 'Say', '“This is real. You are safe. I will stay with you.” Never “you’re faking.”', 'do']] }
  ] };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'clock', label: '5 minutes, or two without waking', when: 'status', sev: 'critical', signs: ['Still jerking', 'A second one before the first one clears'], do: ['<b>Say:</b> “Status since 14:02, 5 minutes. I need the full lorazepam dose now.”'] },
    { icon: 'lungs', label: 'SpO₂ falls, gurgling', when: 'during or after the drug', sev: 'critical', signs: ['Blue, snoring, no chest rise'], do: ['Open the airway, suction, bag-mask. Airway team. <a href="' + AIR + '">Suction</a>'] },
    { icon: 'eye', label: 'Quiet, but not waking', when: '30 minutes or more', sev: 'severe', signs: ['Flutter, twitch, eyes to one side'], do: ['Glucose again. <b>Ask for an EEG</b>, not “let him sleep”'] },
    { icon: 'pulse', label: 'BP or rhythm changes', when: 'phenytoin running', sev: 'critical', signs: ['Slow heart, long pauses, low BP'], do: ['Slow or stop it, call. EKG'] }
  ] };

  D.case = {
    title: 'Mr. L, 58, 80 kg',
    intro: 'Pneumonia, ICU day 2, nothing by mouth. He has epilepsy. At 14:02 his right hand jerks. Ten seconds later his whole body shakes.',
    ranges: { hr: { lo: 60, hi: 100, critHi: 140 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 130 }, spo2: { lo: 94, critLo: 89 }, rr: { lo: 12, hi: 22, critLo: 8, critHi: 32 } },
    start: { hr: 128, sbp: 178, dbp: 96, spo2: 88, rr: 26 },
    steps: [
      { label: '14:02', cue: 'You are alone in the room. What first?', options: [
        { text: 'Turn him, oxygen on, call out the time', ok: true, why: 'Airway and clock. Help comes, a colleague checks glucose: 112.' },
        { text: 'Run to get lorazepam from the machine', why: 'Never leave him. Someone else brings the drug.' },
        { text: 'Open his jaw and place an oral airway', why: 'Not into clenched teeth. Turn him and suction the cheek.' },
        { text: 'Hold his arms so the IV stays in', why: 'Holding can injure him. Guide the arm, don’t pin it.' }], after: { spo2: 93 } },
      { label: '14:07', cue: 'Still shaking. The IV works. The order: “lorazepam 1 mg IV.” What do you do?', options: [
        { text: 'Give 1 mg, then 1 mg more in ten minutes', why: 'Small sips let the seizure win.' },
        { text: 'Ask to change it to 4 mg, then give it', ok: true, why: '0.1 × 80 = 8, so the 4 mg maximum. You read it back and give it.' },
        { text: 'Hold it, because his SpO₂ is only 93%', why: 'The seizure itself is hurting his breathing. Bag-mask ready and treat.' },
        { text: 'Wait for the EEG before you give a drug', why: 'He is shaking. You need no EEG for this.' }], after: { hr: 122, sbp: 168, dbp: 92 } },
      { label: '14:18', cue: 'Two full doses of lorazepam are in. He still jerks. The team picks levetiracetam. Which dose fits?', options: [
        { text: '1,000 mg', why: 'That is a daily dose size, not a loading dose for status.' },
        { text: '2,000 mg', why: 'Still less than half of what he needs.' },
        { text: '4,500 mg', ok: true, why: '60 × 80 = 4,800, so the maximum of 4,500 mg. The shaking stops at 14:30.' },
        { text: '6,000 mg', why: 'Over the maximum.' }], after: { hr: 96, sbp: 126, dbp: 70, spo2: 97, rr: 16 } },
      { label: '15:10', cue: 'Forty minutes later he does not wake. His eyelids flutter. Monitor is calm. What now?', options: [
        { text: 'Let him sleep, the drugs explain it', why: 'Maybe. But flutter and no progress may be a silent seizure.' },
        { text: 'Give flumazenil to wake him up', why: 'It can bring the seizures back.' },
        { text: 'Send him for an MRI without a nurse', why: 'He can’t protect his airway, and it won’t show a silent seizure.' },
        { text: 'Recheck glucose and ask for an EEG', ok: true, why: 'The EEG shows seizures. More drug is given, a tube is placed. By morning the EEG is quiet.' }], after: { hr: 84, sbp: 118, dbp: 66, spo2: 98, rr: 16 } },
      { label: 'Why?', cue: 'Next morning you look for the cause. Glucose, sodium and CT are fine. What do you check next?', options: [
        { text: 'Home pills against today’s orders', ok: true, why: 'His home levetiracetam was never ordered. He was NPO and missed two days. Now it runs IV.' },
        { text: 'His vitamin D level from last year', why: 'It would not explain this.' },
        { text: 'Whether he had bad dreams at night', why: 'Not a cause.' },
        { text: 'Nothing: epilepsy explains it all', why: 'Known epilepsy still needs a reason for today.' }] }
    ],
    summary: '<b>Take-home:</b> side and clock, full dose at 5 minutes, second drug by weight, EEG when he doesn’t wake, and check that the home drug was ordered.'
  };

  var TP = { sz: 'Seizure disorders', prec: 'seizure precautions', eeg: 'continuous EEG monitoring', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['l. ' + TP.sz] }, { label: 'Nursing actions', icon: 'check', items: [TP.prec, TP.eeg, TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Dose', plan: [TP.sz, TP.emerg], q: 'Ms. P weighs 90 kg. She has been in a tonic-clonic seizure for 6 minutes. She has a working IV. Which lorazepam order matches the guideline dose?',
      options: ['1 mg, repeat every 5 minutes', '2 mg, then watch for 15 minutes', '4 mg now, may repeat once', '9 mg as one single dose'], answer: 2, why: '0.1 mg/kg × 90 kg = 9 mg, but the maximum is 4 mg per dose. Small doses are the common mistake. Keep the bag-mask ready.' },
    { tag: 'No IV', plan: [TP.sz, TP.emerg], q: 'Mr. S, 75 kg, pulled out his only IV and is now seizing. It is minute 5. What is the best next step?',
      options: ['Try for an IV until one works', 'Give midazolam 10 mg IM per protocol', 'Give a crushed tablet under the tongue', 'Wait: most seizures stop on their own'], answer: 1, why: 'Over 40 kg, midazolam 10 mg into the muscle works without a vein. Minutes matter more than the route. Nothing goes in the mouth.' },
    { tag: 'Silent seizure', plan: [TP.eeg, TP.sz], q: 'Mrs. A stopped shaking 40 minutes ago. She still does not respond, and her eyes keep pulling to the right. Glucose is 126. What should the nurse ask for?',
      options: ['An urgent EEG', 'A sleep study', 'A higher oxygen flow', 'A repeat lactate only'], answer: 0, why: 'By now she should be improving. Eyes forced to one side suggest nonconvulsive status. Only an EEG shows it.' },
    { tag: 'Pregnancy', plan: [TP.sz, TP.emerg], q: 'Ms. E gave birth 4 days ago. She has a headache, BP 176/112, and then a seizure. Airway and oxygen are taken care of. Which drug should the nurse expect first?',
      options: ['Phenytoin IV', 'Pyridoxine IV', 'Valproate IV', 'Magnesium IV'], answer: 3, why: 'Eclampsia can come after birth. Magnesium is the first choice and works better than phenytoin here. Check knee jerks, breathing and urine output.' },
    { tag: 'Phenytoin', plan: [TP.sz], q: 'Mr. C, 78, is getting an IV phenytoin load. His BP falls from 134/70 to 82/44 and the heart rate from 80 to 46. What comes first?',
      options: ['Run it faster to finish sooner', 'Stop the infusion and call for help', 'Move it to a smaller vein', 'Switch the saline to dextrose'], answer: 1, why: 'Fast phenytoin can cause low BP and dangerous rhythms, more so in older hearts. Stop or slow it first. In dextrose it turns to crystals.' },
    { tag: 'Weak side', plan: [TP.sz, TP.emerg], q: 'Ms. Y, 66, had her first seizure ever. An hour later she is awake, but her left arm can’t lift. What is the safest thought?',
      options: ['Todd weakness: check again tomorrow', 'She is tired: let the arm rest', 'It may be a stroke: call now', 'The IV hurt a nerve: use a warm pack'], answer: 2, why: 'Todd weakness is likely only after stroke and bleeding are ruled out. A first seizure can be the first sign of a stroke. Report the last normal time.' },
    { tag: 'Level', plan: [TP.sz], q: 'Mr. H takes phenytoin. His total level is 7 mcg/mL (goal 10–20). His albumin is 1.8 g/dL. He has no seizures but is sleepy and his eyes jump. What should the nurse do?',
      options: ['Ask for a free level before any extra dose', 'Give the extra dose: the level is low', 'Give albumin to raise the level', 'Tell him the drug does not work'], answer: 0, why: 'With low albumin, more drug is free and active than the total level shows. Jumping eyes and sleepiness suggest too much, not too little.' },
    { type: 'sata', tag: 'Precautions', plan: [TP.prec], q: 'Mr. V is on seizure precautions. Which actions belong in his plan?',
      options: ['Suction and oxygen tested at the bedside', 'A padded tongue blade taped to the bed', 'Wrist restraints during the night', 'A working IV, checked every shift', 'Home seizure drugs compared with the orders'], answer: [0, 3, 4], why: 'Airway tools, an IV and no missed drugs. Nothing goes between the teeth, and restraints cause injury in a seizure.' }
  ];
  D.refs = {
    list: [
      'Glauser T, Shinnar S, Gloss D, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults. Epilepsy Curr. 2016;16(1):48-61. PMC4749120.',
      'Kapur J, Elm J, Chamberlain JM, et al. Randomized trial of three anticonvulsant medications for status epilepticus (ESETT). N Engl J Med. 2019;381(22):2103-2113. PMC7098487.',
      'Sathe AG, et al. Patterns of benzodiazepine underdosing in the Established Status Epilepticus Treatment Trial. Epilepsia. 2021;62:795-806. PMC8075113.',
      'Alldredge BK, et al. A comparison of lorazepam, diazepam, and placebo for the treatment of out-of-hospital status epilepticus. N Engl J Med. 2001;345:631-637.',
      'DeLorenzo RJ, et al. Persistent nonconvulsive status epilepticus after the control of convulsive status epilepticus. Epilepsia. 1998;39(8):833-840. PMID 9701373.',
      'Updated classification of epileptic seizures: position paper of the International League Against Epilepsy. Epilepsia. 2025;66(6):1804-1823. doi:10.1111/epi.18338.',
      'Nass RD, et al. Acute metabolic effects of tonic-clonic seizures. Epilepsia Open. 2019;4(4):599-608. PMC6885665.',
      'Isoniazid overdose: recognition and management. Am Fam Physician. February 15, 1998:749.',
      'Psychogenic nonepileptic seizures. Am Fam Physician. September 1, 2005:849.',
      'Kutlubaev MA, Xu Y, Hackett ML, Stone J. Dual diagnosis of epilepsy and psychogenic nonepileptic seizures: systematic review and meta-analysis of frequency, correlates, and outcomes. Epilepsy Behav. 2018;89:70-78. doi:10.1016/j.yebeh.2018.10.010.',
      'Liampas A, et al. Acta Epileptologica. 2021. doi:10.1186/s42494-021-00057-x (review; quotes the 22% figure).',
      'Prescribing information (US): phenytoin sodium injection, fosphenytoin (Cerebyx), levetiracetam injection. DailyMed and FDA.',
      'Centers for Disease Control and Prevention. First aid for seizures. cdc.gov',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): two papers were read in full, the 2016 US guideline (the clock, first drugs) and the 2019 ESETT trial (second-drug doses). Everything else comes from abstracts, labels or search extracts. Sources differ on when to repeat lorazepam and on magnesium infusion times. The “1 in 5” with both PNES and epilepsy is an average and may be a little high. How each seizure type looks, the injury list, withdrawal times and “30 minutes, then EEG” are common teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders, pharmacy and your unit’s protocol.'
  };
  window.SHOCK_DATA = D;
})();
