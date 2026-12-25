/*
 * EKG for nurses — a supporting SKILL page in Cardiovascular (not a numbered test-plan item: curriculum.js `skill: true`).
 * Page data for ShockUI (assets/shock/shock.js: page shell, tiles, quiz, exam, refs) + CardioUI (assets/cardio/cardio.js:
 * part 5 rhythm library + strips explorer / "Name that rhythm"; part 3 spot; part 12 ekgpaper, ekgread, ekgleads, danger,
 * lytes, rhythm 'artif' and rhythm.morph / morphAt) + LessonUI redflags (assets/lesson/lesson.js).
 * Audience: bedside nurses on telemetry / ICU — plain language, "what do I see → is the patient OK → what do I do now".
 * Depth lives in the Dysrhythmias and Conduction defects lessons (linked, not copied).
 * Clinical source of truth: 2025 AHA Guidelines for CPR and ECC, Part 9 adult ALS (Circulation 2025: defibrillation,
 * epinephrine, amiodarone / lidocaine, IV before IO); 2025 AHA adult ALS bradycardia algorithm + 2018 ACC/AHA/HRS
 * bradycardia guideline (Kusumoto 2019: atropine, pacing); AHA practice standards for ECG monitoring (Sandau 2017: lead placement, V1 / lead II, QTc monitoring, alarms);
 * AHA/ACCF torsades prevention statement (Drew 2010: QTc > 500 ms or rise > 60 ms, magnesium); AACN Practice Alerts
 * (alarms 2018; dysrhythmia monitoring 2016; ST-segment monitoring 2016); UK Kidney Association hyperkalaemia guideline
 * (2023, updated 2026: calcium, insulin–glucose with glucose checks, salbutamol, binders, dialysis); AACN Core Curriculum
 * (Hartjes 2023: electrolytes and their ECG signs). Lab levels where ECG changes appear are approximate teaching values.
 * Test-plan wording in D.exam is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026.
 * Teaching values only; doses and energies are typical adult values (device / protocol specific). Fictional patients.
 */
(function () {
  'use strict';
  var D = {};
  var RH = window.CardioUI && window.CardioUI.rhythm;
  function fig(id, o) { return RH ? RH.strip(id, Object.assign({ sec: 6 }, o || {})) : ''; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: 'Skill: EKG for nurses' }],
    end: 'Done with the EKG?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: '../skills/index.html', icon: 'list' },
      { label: 'Go deeper: Dysrhythmias (ACLS, shocks, pacing)', href: 'dysrhythmias.html', icon: 'ecg' },
      { label: 'Go deeper: Conduction defects (long QT, WPW, BBB)', href: 'conduction-defects.html', icon: 'ecg' },
      { label: 'Related: Acute coronary syndrome (STEMI, 12-lead)', href: 'acs.html#ecg', icon: 'heart' },
      { label: 'Related: Heart assessment (heart sounds)', href: 'heart-assessment.html', icon: 'steth' },
      { label: 'Related: DKA (the potassium trap: high in the blood, low in the body)', href: '../endocrine/dka.html#potassium', icon: 'bolt' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'EKG for Nurses: Read the Strip, Act Fast',
    lead: 'What do I see, is my patient OK, what do I do now? Read any strip in 5 steps, spot the killers, see what K⁺, Ca²⁺ and Mg²⁺ do to the EKG.',
    eyebrow: 'Cardiovascular · Skill',
    format: { type: 'skill', label: 'Skill', min: 30 },
    hero: ['#0b2545', '#173f73', '#d32f2f'],
    chips: [{ label: 'PR', nl: '0.12–0.20 s' }, { label: 'QRS', nl: '< 0.12 s' }, { label: 'QTc', nl: '< 0.46 s' }, 'Patient first, monitor second'],
    sections: [
      { id: 'read', nav: '5 steps', title: 'Read any strip in 5 steps', sub: 'Rate, regular, P waves, PR, QRS. The strip runs live: tap a step to freeze it and see that step marked. Turn on calipers and tap two points to measure.', components: ['ekgread', 'ekgpaper'] },
      { id: 'tips', nav: 'Tips', title: 'Tips and tricks', sub: 'Habits that keep you fast and safe at the monitor.', components: ['tiles', 'ekgleads', 'spot@artifact'] },
      { id: 'gallery', nav: 'Rhythms', title: 'Rhythm gallery', sub: 'Pick a family, then a rhythm. Each has what you see, how dangerous it is, and what the nurse does now.', components: ['strips'],
        links: [{ label: 'More depth: Dysrhythmias strip explorer', href: 'dysrhythmias.html#explorer', ghost: true }] },
      { id: 'danger', nav: 'Never miss', title: 'Danger first: the 8 you must never miss', sub: 'Tap a strip: your actions, in priority order.', components: ['danger'],
        links: [{ label: 'Full ACLS flowcharts: Dysrhythmias', href: 'dysrhythmias.html#acls', ghost: true }] },
      { id: 'lytes', nav: 'Electrolytes', title: 'Electrolytes on the EKG', sub: 'Pick K⁺, Ca²⁺ or Mg²⁺ and slide the level: the strip changes live. Then play "Which electrolyte?".', components: ['lytes', 'spot@whichLyte'] },
      { id: 'flags', nav: 'Red flags', title: 'Other EKG red flags', sub: 'Not arrhythmias, but they still need a call now. Tap to open.', components: ['redflags'] },
      { id: 'game', nav: 'Quiz: name it', title: 'Quiz 1: Name that rhythm', sub: 'Random strips, the dangerous ones come up most. After each answer: what the nurse does first.', components: ['strips@nameGame'] },
      { id: 'first', nav: 'Quiz: act', title: 'Quiz 2: What do you do FIRST?', sub: 'Eleven bedside scenarios: a strip plus the patient in front of you. Pick your first action.', components: ['quiz@firstQuiz'] },
      { id: 'quiz', nav: 'Test', title: 'Quiz 3: Test yourself', sub: '{quizCount} exam-style questions: recognition, electrolytes and priority actions.', components: ['quiz', 'exam'] }
    ]
  };

  /* ---------- 1) read any strip: 5 steps + the paper ---------- */
  D.ekgread = {
    intro: 'Same 5 questions for every strip, every time. Look at the <b>patient</b> first, then the strip.',
    steps: ['Rate', 'Regular?', 'P waves', 'PR', 'QRS', 'Name it'],
    examples: [
      { rhythm: 'nsr', rate: 80, label: 'Strip A', sev: 'normal', name: 'Normal sinus rhythm',
        notes: { rate: '8 QRS in 6 seconds × 10 = <b>80/min</b> (normal 60–100).', reg: 'R-to-R spaces are equal: <b>regular</b>.', p: 'One upright P before <b>every</b> QRS.', pr: 'About <b>0.16 s</b> (normal 0.12–0.20) and the same every beat.', qrs: 'Narrow, under 0.12 s (3 small boxes): the impulse used the normal pathway.', name: 'Patient OK? Nothing to do but document.' } },
      { rhythm: 'afib', rate: 110, label: 'Strip B', sev: 'moderate', name: 'Atrial fibrillation with rapid ventricular response',
        notes: { rate: '11 QRS × 10 = <b>110/min</b>. Irregular rhythm: always use the 6-second method.', reg: 'R-to-R spaces all different: <b>irregularly irregular</b>.', p: '<b>No P waves</b>: a wavy, quivering baseline instead.', pr: 'No P waves, so <b>no PR</b> to measure.', qrs: 'Narrow.', name: 'Check BP and symptoms, call the provider for new AF or a fast rate.' } },
      { rhythm: 'sbrady', rate: 50, label: 'Strip C', sev: 'mild', name: 'Sinus bradycardia',
        notes: { rate: '5 QRS × 10 = <b>50/min</b>: under 60 = slow.', reg: 'Regular.', p: 'One upright P before every QRS.', pr: 'About 0.17 s, constant.', qrs: 'Narrow.', name: 'Asleep, fit, on a beta-blocker? Often fine. Dizzy or hypotensive? Act.' } },
      { rhythm: 'avb1', rate: 70, label: 'Strip D', sev: 'mild', name: 'Sinus rhythm with first-degree AV block',
        notes: { rate: '7 QRS × 10 = <b>70/min</b>.', reg: 'Regular.', p: 'One P before every QRS.', pr: '<b>0.30 s</b>: longer than 0.20 (one big box), but the same every beat.', qrs: 'Narrow.', name: 'Usually harmless: document the PR, review AV-node drugs (beta-blocker, diltiazem, digoxin) with the provider.' } },
      { rhythm: 'chb3', rate: 40, label: 'Strip E', sev: 'critical', name: 'Third-degree (complete) heart block',
        notes: { rate: '4 QRS × 10 = <b>40/min</b>. The P waves run faster (about 90).', reg: 'QRS regular, P waves regular, but on their own schedule.', p: 'More P waves than QRS. <b>March them out</b>: some hide in QRS or T waves.', pr: 'PR <b>changes every beat</b>: no P is linked to a QRS.', qrs: 'Wide: a slow ventricular escape.', name: 'Pads on, pacing ready, call the provider now.' } },
      { rhythm: 'vtm', rate: 170, label: 'Strip F', sev: 'critical', name: 'Monomorphic ventricular tachycardia',
        notes: { rate: '17 QRS × 10 = <b>170/min</b>.', reg: 'Regular.', p: 'No P waves you can see.', pr: 'None.', qrs: '<b>Wide</b> (over 0.12 s) and all the same shape.', name: 'Pulse? No pulse = code + defibrillate. Pulse = stay, pads on, call.' } }
    ]
  };
  D.ekgpaper = {
    facts: [
      { k: 'Paper speed', v: '25 mm/s', sub: '5 big boxes = 1 s; 30 big boxes = 6 s.' },
      { k: '6-second rule', v: 'QRS × 10', sub: 'Best for <b>irregular</b> rhythms (AF).' },
      { k: 'Big-box rule', v: '300 ÷ boxes', sub: '300 · 150 · 100 · 75 · 60 · 50. Regular rhythms only.' },
      { k: 'Small-box rule', v: '1500 ÷ boxes', sub: 'Most exact, regular rhythms.' },
      { k: 'PR', v: '0.12–0.20 s', sub: '3–5 small boxes. Longer = AV block.' },
      { k: 'QRS', v: '< 0.12 s', sub: 'Under 3 small boxes. Wide = think ventricle or block.' },
      { k: 'QTc', v: '< 0.46 s ♀ · < 0.45 s ♂', sub: 'Roughly. <b>> 0.50 s = danger</b> (torsades risk).' },
      { k: 'Height', v: '1 small box = 1 mm', sub: 'ST changes are counted in mm (ST alarms often at 1–2 mm).' }
    ],
    note: 'QTc cut-offs vary slightly by source and device; use your unit\'s policy. Rate rules assume standard 25 mm/s paper.'
  };

  /* ---------- 2) tips and tricks ---------- */
  D.tiles = [
    { icon: 'user', sev: 'critical', title: 'Patient first, monitor second', big: 'Talking = has a pulse', text: 'A talking patient is <b>not in VF</b>. Look, touch, feel a pulse, check the pulse-ox waveform.' },
    { icon: 'pulse', sev: 'severe', title: 'Fast, slow, or no pulse?', big: 'Then: stable?', text: 'Unstable fast → <b>synchronized cardioversion</b>. Unstable slow → atropine, then pacing (pads on right away for wide QRS or high-grade block). No pulse → code.' },
    { icon: 'ecg', sev: 'severe', title: 'Narrow or wide?', big: 'Wide = treat as VT', text: 'Narrow + regular = SVT family. Never give a calcium-channel blocker for a wide tachycardia.' },
    { icon: 'eye', sev: 'info', title: 'P for every QRS?', big: 'March out the Ps', text: 'Mark two P waves on a paper edge and walk them across. Ps hiding in T waves = block.' },
    { icon: 'warn', sev: 'moderate', title: 'Beat alarm fatigue', big: 'Fix the cause', text: 'Limits set for <b>this</b> patient, fresh electrodes daily, skin prep. Never silence an alarm without looking at the patient.' },
    { icon: 'list', sev: 'info', title: '12-lead and documenting', big: 'New change = 12-lead', text: 'New rhythm, chest pain, ST alarm, wide tachycardia, new QT drug. Print a strip each shift and with every change: rhythm, rate, PR, QRS, QTc, same lead, who you told.' }
  ];
  D.ekgleads = {
    intro: 'Five-lead monitoring (US / AHA colors). Tap an electrode. Wrong placement = wrong rhythm, false alarms, missed ST changes.',
    figLabel: 'Chest with 5 monitoring electrodes: white right upper, black left upper, green right lower, red left lower, brown at the 4th intercostal space right of the sternum. The patient’s right is on your left.',
    spots: [
      { id: 'ra', label: 'RA', color: '#ffffff', ink: '#12202f', x: 50, y: 52, title: 'RA (white): right arm', text: 'Just under the <b>right</b> clavicle, near the shoulder. <b>White on right.</b> <b>Clouds over grass</b>: white above green.' },
      { id: 'la', label: 'LA', color: '#212529', x: 150, y: 52, title: 'LA (black): left arm', text: 'Just under the <b>left</b> clavicle, near the shoulder. <b>Smoke over fire</b>: black above red.' },
      { id: 'rl', label: 'RL', color: '#2f9e44', x: 58, y: 176, title: 'RL (green): right leg (ground)', text: 'Right lower abdomen / lower rib edge. It is the ground: green on the right side, below white.' },
      { id: 'll', label: 'LL', color: '#e03131', x: 142, y: 176, title: 'LL (red): left leg', text: 'Left lower abdomen / lower rib edge. Red below black. Lead II runs from white (RA) to red (LL): the best lead for <b>P waves</b>.' },
      { id: 'v1', label: 'V1', color: '#8d5524', x: 90, y: 96, title: 'V1 (brown): chest lead', text: '<b>4th intercostal space, right sternal border.</b> Count the ribs: find the angle of Louis (2nd rib), slide down to the 4th space. V1 is the best lead for <b>wide-complex</b> rhythms and bundle branch blocks.' }
    ],
    tips: [
      '<b>Display lead II and V1</b> when you can: II for P waves and rate; V1 to see wide-QRS rhythms best.',
      'Place limb electrodes on the torso, <b>not over bone or big muscle</b>; skin prep (dry, clip hair) cuts artifact.',
      'Outside the US (IEC colors) the electrodes are red, yellow, green, black: follow your monitor\'s legend.'
    ]
  };
  D.artifact = {
    title: 'Patient first: artifact or arrest?',
    prompt: 'The monitor alarms. Read the strip AND the patient. What do you do first?',
    options: [
      { id: 'code', label: 'Call a code, start CPR, defibrillate', icon: 'zap', sev: 'critical' },
      { id: 'check', label: 'Check the patient and the electrodes', icon: 'user', sev: 'info' },
      { id: 'drug', label: 'Give amiodarone 150 mg IV', icon: 'syringe', sev: 'moderate' },
      { id: 'mute', label: 'Silence the alarm and keep watching', icon: 'x', sev: 'moderate' }
    ],
    cases: [
      { fig: fig('artif', { rate: 80 }), clues: ['Alarm: “VF”', 'Brushing their teeth, chatting', 'Pulse-ox waveform steady, 97%'], answer: 'check',
        why: 'Talking + steady pulse-ox waveform = a perfusing rhythm. Look closely: the QRS complexes keep marching through the “VF” at a steady rate. It is motion artifact. Check the patient, then the electrodes; switch to another lead.' },
      { fig: fig('vfib'), clues: ['Alarm: “VF”', 'Unresponsive, not breathing normally', 'No carotid pulse'], answer: 'code',
        why: 'Unresponsive, no pulse + chaotic waves = VF. Call the code, start CPR, attach pads and shock as soon as the defibrillator is ready.' },
      { fig: fig('asystole'), clues: ['Alarm: “Asystole”', 'Sitting up eating lunch', 'BP 128/76, SpO₂ 96%'], answer: 'check',
        why: 'A flat line on a patient who is eating is a lead off or a loose electrode, not asystole. Check the electrodes and the lead. Real asystole is confirmed in a second lead with the gain turned up, on an unresponsive, pulseless patient.' },
      { fig: fig('vtm', { rate: 180 }), clues: ['Alarm: “V-tach”', 'Unresponsive', 'No pulse'], answer: 'code',
        why: 'Wide, fast, regular + no pulse = pulseless VT. Treat it like VF: CPR and defibrillate (unsynchronized). Amiodarone comes later, after shocks, not first.' }
    ],
    labels: { it: 'Best first move: ', next: 'Next alarm', done: 'Done', perfect: 'perfect: patient first, every time.', retry: 'right. Replay it: patient first, then the strip.' }
  };

  /* ---------- 3) rhythm gallery (CardioUI strips) ---------- */
  var OK = { label: 'Usually OK', sev: 'normal' }, WATCH = { label: 'Watch closely', sev: 'moderate' }, BAD = { label: 'Dangerous', sev: 'critical' };
  var NOW = 'Patient OK', NOTOK = 'Patient not OK';
  D.strips = {
    intro: 'Badge color: <b style="color:#2b8a3e">green</b> usually OK, <b style="color:#b35c00">orange</b> watch closely, <b style="color:#c92a2a">red</b> dangerous. Then tap <b>Patient OK</b> or <b>Patient not OK</b> for what you do.',
    groups: [
      { id: 'sinus', label: 'Sinus', sev: 'normal' }, { id: 'atrial', label: 'Atrial', sev: 'moderate' }, { id: 'junc', label: 'Junctional', sev: 'mild' },
      { id: 'vent', label: 'Ventricular', sev: 'critical' }, { id: 'block', label: 'Blocks', sev: 'severe' }, { id: 'arrest', label: 'Arrest', sev: 'critical' }, { id: 'paced', label: 'Paced', sev: 'info' }
    ],
    labels: { stable: NOW, unstable: NOTOK, meds: 'Drugs you may give (per order)', see: 'What you see' },
    game: false,
    items: [
      { id: 'nsr', rhythm: 'nsr', rate: 80, name: 'Normal sinus rhythm', short: 'NSR', group: 'sinus', sev: 'normal', danger: OK,
        crit: { rate: '60–100', reg: 'Regular', p: '1 before each QRS', pr: '0.12–0.20', qrs: '< 0.12' },
        see: ['Upright P before every QRS, QRS after every P', 'Rate 60–100, regular'],
        stable: ['Document the rhythm, rate, PR, QRS, QT each shift'], unstable: ['A normal strip on a sick patient: the problem is elsewhere (BP, SpO₂, bleeding, sepsis). Assess and call.'] },
      { id: 'sbrady', rhythm: 'sbrady', rate: 48, name: 'Sinus bradycardia', short: 'Sinus brady', group: 'sinus', sev: 'mild', danger: OK,
        crit: { rate: '< 60', reg: 'Regular', p: 'Normal', pr: 'Normal', qrs: 'Narrow' },
        see: ['Looks like normal sinus, just slow (under 60)'],
        stable: ['Asleep, athlete, on a beta-blocker? Often normal: document', 'Check meds (beta-blocker, diltiazem, digoxin, dexmedetomidine)'],
        unstable: ['Dizzy, low BP, confused, chest pain: call for help', 'Pads on; atropine 1 mg IV per order', 'If atropine fails: pacing or a dopamine / epinephrine drip'],
        meds: ['Atropine 1 mg IV (repeat q3–5 min, max 3 mg)'] },
      { id: 'stach', rhythm: 'stach', rate: 125, name: 'Sinus tachycardia', short: 'Sinus tach', group: 'sinus', sev: 'mild', danger: WATCH,
        crit: { rate: '100–150 (usually)', reg: 'Regular', p: 'Normal (may sit on the T)', pr: 'Normal', qrs: 'Narrow' },
        see: ['Normal P-QRS-T, just fast', 'Speeds up and slows down gradually'],
        stable: ['It is a symptom: find the cause (pain, fever, bleeding, low volume, hypoxia, anxiety, sepsis, PE)', 'Treat the cause, not the rate'],
        unstable: ['Hypotension + tachycardia = look for shock (bleeding, sepsis); call the provider / rapid response'] },
      { id: 'afib', rhythm: 'afib', rate: 120, name: 'Atrial fibrillation', short: 'AFib', group: 'atrial', sev: 'moderate', danger: WATCH, weight: 2,
        first: 'Check BP and symptoms. Stable: call the provider for rate control. Unstable: synchronized cardioversion.',
        crit: { rate: 'Varies (RVR > 100)', reg: 'Irregularly irregular', p: 'None: wavy baseline', pr: 'None', qrs: 'Narrow' },
        see: ['No P waves, wavy baseline', 'R-to-R all different: irregularly irregular'],
        stable: ['12-lead, notify the provider (new AF or rate > 110)', 'Rate control per order (diltiazem, beta-blocker); check BP first', 'Ask about anticoagulation (stroke risk)'],
        unstable: ['Call rapid response / provider', 'Pads on, sedate if possible, <b>synchronized</b> cardioversion'],
        meds: ['Diltiazem', 'Metoprolol', 'Amiodarone', 'Anticoagulant'] },
      { id: 'flutter', rhythm: 'flutter', rate: 150, name: 'Atrial flutter', short: 'Flutter', group: 'atrial', sev: 'moderate', danger: WATCH, weight: 2,
        first: 'Check BP and symptoms; a regular rate of exactly 150 = think flutter 2:1. Call the provider.',
        crit: { rate: 'Atria ~300; QRS often 150 or 75', reg: 'Usually regular', p: 'Sawtooth F waves', pr: 'None', qrs: 'Narrow' },
        see: ['Sawtooth “F waves”, best in II, III, aVF', 'Regular rate of 150 = hidden 2:1 flutter until proven otherwise'],
        stable: ['12-lead, notify the provider', 'Rate control per order; same stroke risk as AF'], unstable: ['Pads on, <b>synchronized</b> cardioversion'],
        meds: ['Diltiazem', 'Beta-blocker'] },
      { id: 'svt', rhythm: 'svt', rate: 180, name: 'SVT (supraventricular tachycardia)', short: 'SVT', group: 'atrial', sev: 'moderate', danger: WATCH, weight: 2,
        first: 'Stable: coach a vagal maneuver, then adenosine 6 mg rapid IV push per order. Unstable: synchronized cardioversion.',
        crit: { rate: '150–250', reg: 'Very regular', p: 'Hidden', pr: 'None seen', qrs: 'Narrow' },
        see: ['Narrow, very regular, very fast', 'Starts and stops suddenly'],
        stable: ['12-lead, IV access, notify', 'Coach a <b>vagal maneuver</b> (modified Valsalva)', 'Adenosine 6 mg <b>rapid</b> IV push + flush, near the heart; warn the patient (brief chest pressure, pause)'],
        unstable: ['Pads on, <b>synchronized</b> cardioversion'],
        meds: ['Adenosine 6 mg, then 12 mg'] },
      { id: 'pac', rhythm: 'pac', name: 'Sinus rhythm with PACs', short: 'PACs', group: 'atrial', sev: 'normal', danger: OK, weight: 0.5,
        crit: { rate: 'Underlying', reg: 'Irregular at the PAC', p: 'Early, different P', pr: 'May differ', qrs: 'Narrow' },
        see: ['An early beat with a different-looking P wave and a narrow QRS'],
        stable: ['Usually harmless: document', 'Many PACs can precede AF: think caffeine, stress, low K / Mg, stretched atria'], unstable: ['Rarely the problem: assess the whole patient'] },
      { id: 'junc', rhythm: 'junc', rate: 50, name: 'Junctional rhythm', short: 'Junctional', group: 'junc', sev: 'mild', danger: WATCH,
        crit: { rate: '40–60', reg: 'Regular', p: 'Inverted, hidden or after QRS', pr: '< 0.12 if seen', qrs: 'Narrow' },
        see: ['Narrow QRS, rate 40–60', 'P wave upside down, missing, or after the QRS'],
        stable: ['Check for digoxin toxicity, AV-node drugs, ischemia, after cardiac surgery', 'Notify the provider'],
        unstable: ['Treat like symptomatic bradycardia: atropine per order, pads, pacing ready'] },
      { id: 'pvc', rhythm: 'pvc', name: 'Sinus rhythm with a PVC', short: 'PVCs', group: 'vent', sev: 'mild', danger: WATCH,
        first: 'Assess the patient; check K⁺ and Mg²⁺. New, frequent or runs of PVCs: notify the provider.',
        crit: { rate: 'Underlying', reg: 'Irregular at the PVC', p: 'None before the PVC', pr: 'None', qrs: 'Wide, bizarre' },
        see: ['Early, wide, bizarre beat with no P wave', 'T wave points the opposite way; pause after'],
        stable: ['Check <b>K⁺ and Mg²⁺</b>, ischemia, hypoxia, caffeine, line tip in the ventricle', 'Notify if new, frequent, in pairs or runs, or R-on-T'],
        unstable: ['Chest pain or runs of VT: 12-lead, call, pads on'] },
      { id: 'vtm', rhythm: 'vtm', rate: 170, name: 'Ventricular tachycardia (monomorphic)', short: 'VT', group: 'vent', sev: 'critical', danger: BAD, weight: 4,
        first: 'Check for a pulse. No pulse: code, CPR, defibrillate. Pulse: stay, pads on, call; unstable = synchronized cardioversion.',
        stableLabel: 'Pulse, stable', unstableLabel: 'Pulse, unstable',
        crit: { rate: '> 100 (often 150–250)', reg: 'Regular', p: 'Not seen', pr: 'None', qrs: 'Wide, same shape' },
        see: ['Wide, fast, regular, every beat looks the same', 'Check a pulse: VT can have one or not'],
        stable: ['Stay with the patient, call the provider / rapid response', 'Pads on, 12-lead, IV access, check K⁺ / Mg²⁺', 'Amiodarone 150 mg IV over 10 min per order'],
        unstable: ['<b>Synchronized</b> cardioversion (sedate if possible)', 'Pulse lost: start CPR and defibrillate (unsynchronized)'],
        meds: ['Amiodarone 150 mg over 10 min'] },
      { id: 'tdp', rhythm: 'tdp', name: 'Torsades de pointes (polymorphic VT)', short: 'Torsades', group: 'vent', sev: 'critical', danger: BAD, weight: 4,
        first: 'Pulseless or unstable: defibrillate (unsynchronized). Pulse: magnesium 2 g IV, stop QT-prolonging drugs.',
        stableLabel: 'Pulse', unstableLabel: 'No pulse',
        crit: { rate: '200–250', reg: 'Irregular', p: 'None', pr: 'None', qrs: 'Wide, twisting' },
        see: ['Wide QRS that grows and shrinks, twisting around the baseline', 'Often starts after a long QT + a PVC on the T wave'],
        stable: ['Magnesium sulfate 2 g IV per order', 'Stop QT-prolonging drugs; check and fix K⁺ and Mg²⁺', 'Pads on: it can turn into VF any second'],
        unstable: ['Code: CPR + <b>defibrillate</b> (unsynchronized: the monitor cannot sync to it)'],
        meds: ['Magnesium sulfate 2 g IV'] },
      { id: 'idio', rhythm: 'idio', rate: 35, name: 'Idioventricular rhythm', short: 'Idioventricular', group: 'vent', sev: 'severe', danger: BAD,
        crit: { rate: '20–40', reg: 'Regular', p: 'None', pr: 'None', qrs: 'Wide' },
        see: ['Slow, wide, regular, no P waves', 'The ventricle is the last backup pacemaker'],
        stable: ['Check a pulse and BP; call the provider', 'Do <b>not</b> suppress it with antiarrhythmics: it may be the only rhythm'],
        unstable: ['No pulse = PEA: CPR + epinephrine', 'Pulse but hypotensive: pads on, pacing'] },
      { id: 'avb1', rhythm: 'avb1', rate: 70, name: 'First-degree AV block', short: '1st degree', group: 'block', sev: 'normal', danger: OK,
        crit: { rate: 'Underlying', reg: 'Regular', p: '1 before each QRS', pr: '> 0.20, constant', qrs: 'Narrow' },
        see: ['Every P conducts, but the PR is long (> 0.20 s) and the same every beat'],
        stable: ['Document the PR; watch for it getting longer', 'Review AV-node drugs with the provider'], unstable: ['Rarely the cause: look for another problem'] },
      { id: 'wenck', rhythm: 'wenck', name: 'Second-degree type I (Wenckebach)', short: '2nd type I', group: 'block', sev: 'mild', danger: WATCH, weight: 2,
        first: 'Assess the patient; usually stable. Notify the provider, review AV-node drugs.',
        crit: { rate: 'Slightly slow', reg: 'Grouped beats', p: 'More P than QRS', pr: 'Longer, longer, drop', qrs: 'Narrow' },
        see: ['PR gets <b>longer, longer, longer</b>, then a P with no QRS', 'Beats come in groups'],
        stable: ['Usually benign (AV node); notify, review drugs (beta-blocker, digoxin)'], unstable: ['Symptomatic: atropine per order, pads on'] },
      { id: 'mobitz2', rhythm: 'mobitz2', name: 'Second-degree type II (Mobitz II)', short: '2nd type II', group: 'block', sev: 'critical', danger: BAD, weight: 4,
        first: 'Pads on, transcutaneous pacing ready, call the provider now: it can suddenly become complete heart block.',
        crit: { rate: 'Slow', reg: 'Irregular at drops', p: 'More P than QRS', pr: 'Constant, then a drop', qrs: 'Often wide' },
        see: ['PR stays the <b>same</b>, then a P suddenly has no QRS', 'QRS often wide (block below the AV node)'],
        stable: ['Pads on, pacing ready, notify the provider now', 'Expect a transvenous pacemaker'],
        unstable: ['Transcutaneous pacing', 'Atropine may not work (block is below the AV node); dopamine or epinephrine drip per order'] },
      { id: 'chb3', rhythm: 'chb3', rate: 38, name: 'Third-degree (complete) heart block', short: '3rd degree', group: 'block', sev: 'critical', danger: BAD, weight: 4,
        first: 'Pads on and pace if unstable; call the provider now. Atropine may not work.',
        crit: { rate: '20–60', reg: 'Regular QRS, regular P', p: 'March through', pr: 'Varies: no link', qrs: 'Often wide' },
        see: ['P waves and QRS each regular, but <b>not linked</b>', 'P waves march through, hiding in QRS and T'],
        stable: ['Pads on, pacing ready, call the provider', 'Hold AV-node drugs; prepare for a pacemaker'],
        unstable: ['Transcutaneous pacing now (sedate / analgesia if possible)', 'Atropine 1 mg may be tried, often fails; dopamine or epinephrine drip'],
        meds: ['Atropine 1 mg', 'Dopamine 5–20 mcg/kg/min', 'Epinephrine 2–10 mcg/min'] },
      { id: 'vfib', rhythm: 'vfib', name: 'Ventricular fibrillation', short: 'VF', group: 'arrest', sev: 'critical', danger: BAD, weight: 5,
        first: 'Call a code, start CPR, defibrillate as soon as the pads are on.',
        stableLabel: 'Patient talking?', unstableLabel: 'No pulse',
        crit: { rate: 'None', reg: 'Chaotic', p: 'None', pr: 'None', qrs: 'None: wavy chaos' },
        see: ['Chaotic waves, no QRS', 'The patient is unresponsive and pulseless'],
        stable: ['Talking = <b>artifact</b>: check the patient, electrodes, another lead'],
        unstable: ['Call the code, start CPR', 'Pads on, <b>defibrillate ASAP</b> (biphasic 120–200 J per device)', 'CPR 2 min between shocks; epinephrine after the 2nd shock, amiodarone after the 3rd'],
        meds: ['Epinephrine 1 mg q3–5 min', 'Amiodarone 300 mg, then 150 mg'] },
      { id: 'pvt', rhythm: 'vtm', rate: 190, name: 'Pulseless VT', short: 'Pulseless VT', group: 'arrest', sev: 'critical', danger: BAD, game: false,
        stableLabel: 'Pulse present', unstableLabel: 'No pulse',
        crit: { rate: 'Fast', reg: 'Regular', p: 'None', pr: 'None', qrs: 'Wide' },
        see: ['Looks like VT, but there is <b>no pulse</b>'],
        stable: ['Then it is VT with a pulse: see Ventricular → VT'],
        unstable: ['Treat exactly like VF: CPR + defibrillate (unsynchronized)'] },
      { id: 'asys', rhythm: 'asystole', name: 'Asystole', short: 'Asystole', group: 'arrest', sev: 'critical', danger: BAD, weight: 4,
        first: 'Unresponsive and pulseless? Call the code, start CPR, epinephrine ASAP; confirm in 2 leads with the gain up at the rhythm check. Do not shock.',
        stableLabel: 'Patient talking?', unstableLabel: 'No pulse',
        crit: { rate: 'None', reg: 'None', p: 'None (or a few)', pr: 'None', qrs: 'None' },
        see: ['Flat (or nearly flat) line', 'Confirm in a <b>second lead</b> with the gain up: fine VF can look flat'],
        stable: ['Talking = lead off: fix the electrode'],
        unstable: ['Call the code, <b>start CPR now</b>', 'Epinephrine 1 mg IV <b>as soon as possible</b>, then q3–5 min', 'Confirm the flat line at the rhythm check (leads on, gain up, 2nd lead) without stopping compressions', '<b>Do not shock</b>; look for causes (H’s and T’s)'],
        meds: ['Epinephrine 1 mg q3–5 min'] },
      { id: 'pea', rhythm: 'pea', rate: 60, name: 'PEA (pulseless electrical activity)', short: 'PEA', group: 'arrest', sev: 'critical', danger: BAD, game: false,
        first: 'No pulse with an organized rhythm: call the code, CPR, epinephrine ASAP, look for the cause. Do not shock.',
        stableLabel: 'Pulse present', unstableLabel: 'No pulse',
        crit: { rate: 'Any', reg: 'Organized', p: 'May be present', pr: 'Any', qrs: 'Any' },
        see: ['A rhythm that <b>should</b> make a pulse, but there is none', 'You cannot tell PEA from the strip: <b>feel for a pulse</b>'],
        stable: ['If there is a pulse, it is not PEA: treat the rhythm and the BP'],
        unstable: ['CPR, epinephrine 1 mg ASAP, then q3–5 min', 'Find the cause: <b>H’s and T’s</b> (hypovolemia, hypoxia, acidosis, K⁺, hypothermia, tension pneumothorax, tamponade, toxins, clot)'] },
      { id: 'vpace', rhythm: 'vpace', rate: 70, name: 'Ventricular paced rhythm', short: 'Paced', group: 'paced', sev: 'normal', danger: OK,
        crit: { rate: 'Set rate', reg: 'Regular', p: 'May be absent', pr: '—', qrs: 'Spike + wide QRS' },
        see: ['A pacer <b>spike</b> followed right away by a wide QRS: capture'],
        stable: ['Know the mode and set rate; document capture', 'Check the pulse matches the paced rate'], unstable: ['Look for failure to capture or sense (next two strips)'] },
      { id: 'ftc', rhythm: 'ftc', name: 'Pacemaker failure to capture', short: 'Failure to capture', group: 'paced', sev: 'critical', danger: BAD, weight: 2,
        first: 'Assess the patient; check connections; with a temporary pacer, raise the output (mA) per order. Call the provider.',
        crit: { rate: 'Slow', reg: 'Irregular', p: 'Underlying', pr: '—', qrs: 'Missing after spikes' },
        see: ['Pacer spike with <b>no QRS</b> after it'],
        stable: ['Check connections and battery; notify the provider', 'Temporary pacer: raise the mA per order; position the patient (lead may have moved)'],
        unstable: ['Transcutaneous pacing as backup; call for help'] },
      { id: 'fts', rhythm: 'fts', name: 'Pacemaker failure to sense', short: 'Failure to sense', group: 'paced', sev: 'moderate', danger: WATCH,
        crit: { rate: 'Varies', reg: 'Irregular', p: 'Underlying', pr: '—', qrs: 'Spikes fire anyway' },
        see: ['Spikes fire <b>on top of</b> the patient’s own beats (they were not “seen”)', 'Risk: a spike on a T wave → VT / VF'],
        stable: ['Notify the provider; temporary pacer: make it more sensitive (lower mV number) per order'], unstable: ['Pads on; treat VT / VF if it happens'] }
    ]
  };

  /* ---------- 4) danger first: the 8 you must never miss ---------- */
  D.danger = {
    intro: 'These kill in minutes. Recognize them, then act in this order. Doses are typical adult ACLS values (2025 AHA); give drugs per order / code team.',
    items: [
      { id: 'vf', label: 'Ventricular fibrillation', sub: 'No pulse', rhythm: 'vfib', sev: 'critical',
        see: 'Chaotic wavy line, no QRS, patient unresponsive and pulseless.',
        do: ['<b>Call the code</b> and get the defibrillator', '<b>Start CPR</b>: hard and fast, 100–120/min, minimal pauses', '<b>Defibrillate ASAP</b>: biphasic 120–200 J (device-specific; if unknown, use the maximum)', 'Resume CPR right after the shock for 2 min, then rhythm check', '<b>Epinephrine</b> 1 mg IV/IO after the 2nd shock, then every 3–5 min', '<b>Amiodarone</b> 300 mg after the 3rd shock (then 150 mg), or lidocaine 1–1.5 mg/kg'],
        dont: 'Do not delay the shock for an airway, IV or drugs. Use IV first; IO if IV is not quick.' },
      { id: 'pvt', label: 'Pulseless VT', sub: 'No pulse', rhythm: 'vtm', rate: 190, sev: 'critical',
        see: 'Wide, fast, regular, and no pulse.',
        do: ['Call the code, start CPR', '<b>Defibrillate</b> (unsynchronized), same as VF', 'Then the VF pathway: CPR 2 min, epinephrine after the 2nd shock, amiodarone after the 3rd'],
        dont: 'Do not try to synchronize: with no pulse, sync only delays the shock.' },
      { id: 'vt', label: 'VT with a pulse', sub: 'Pulse present', rhythm: 'vtm', rate: 160, sev: 'severe',
        see: 'Wide, fast, regular, and the patient has a pulse.',
        do: ['Stay with the patient, <b>call</b> rapid response / the provider', '<b>Pads on</b>, oxygen if SpO₂ low, IV access, 12-lead', 'Is it unstable (low BP, confused, chest pain, shock)? → <b>synchronized cardioversion</b>', 'Stable → amiodarone 150 mg IV over 10 min per order; check K⁺ / Mg²⁺'],
        dont: 'Pulse lost? Switch to the VF pathway: CPR + unsynchronized shock.' },
      { id: 'tdp', label: 'Torsades de pointes', sub: 'Long QT', rhythm: 'tdp', sev: 'critical',
        see: 'Wide QRS twisting up and down around the baseline; often after a long QT.',
        do: ['Pulseless or unstable → <b>defibrillate</b> (unsynchronized) + CPR', 'With a pulse → <b>magnesium sulfate 2 g IV</b> per order', '<b>Stop QT-prolonging drugs</b> (e.g. haloperidol, ondansetron, some antibiotics, methadone)', 'Check and replace <b>K⁺ and Mg²⁺</b>; pads stay on'],
        dont: 'Amiodarone prolongs the QT: not the drug for torsades.', link: { label: 'Long QT and torsades: Conduction defects', href: 'conduction-defects.html#qt' } },
      { id: 'asys', label: 'Asystole', sub: 'No pulse', rhythm: 'asystole', sev: 'critical',
        see: 'Flat line; patient unresponsive and pulseless.',
        do: ['Unresponsive, no pulse → <b>call the code, start CPR now</b>', 'Confirm the flat line at the rhythm check (<b>leads on, gain up, a 2nd lead</b>) without stopping compressions', '<b>Epinephrine 1 mg IV/IO as soon as possible</b>, then every 3–5 min', 'Look for reversible causes (H’s and T’s)'],
        dont: '<b>Do not shock</b> asystole. Do not delay CPR to check leads. Atropine is no longer used in arrest.' },
      { id: 'pea', label: 'PEA', sub: 'No pulse', rhythm: 'pea', rate: 60, sev: 'critical',
        see: 'Organized rhythm on the monitor, but <b>no pulse</b>. Only your hands can tell.',
        do: ['Call the code, <b>start CPR</b>', '<b>Epinephrine 1 mg ASAP</b>, then every 3–5 min', 'Hunt the cause: <b>H’s and T’s</b> (bleeding, hypoxia, acidosis, high / low K⁺, cold, tension pneumothorax, tamponade, toxins, PE / MI)'],
        dont: 'Do not shock. Do not trust the monitor: feel for the pulse.' },
      { id: 'chb', label: 'Third-degree heart block', sub: 'Slow, wide', rhythm: 'chb3', rate: 36, sev: 'severe',
        see: 'P waves and QRS each regular but not linked; slow, often wide QRS.',
        do: ['Assess: BP, mental status, chest pain; <b>call</b> the provider now', '<b>Pads on</b>; transcutaneous pacing ready (start it if unstable)', 'Atropine 1 mg IV may be tried, but often fails here', 'Dopamine or epinephrine infusion per order; prepare for transvenous pacing'],
        drugs: [{ name: 'Atropine', dose: '1 mg IV q3–5 min, max 3 mg' }, { name: 'Dopamine', dose: '5–20 mcg/kg/min' }, { name: 'Epinephrine', dose: '2–10 mcg/min' }],
        dont: 'Do not wait for atropine to fail before setting up the pacer.', link: { label: 'Pacing lab: Dysrhythmias', href: 'dysrhythmias.html#pacing' } },
      { id: 'mob2', label: 'Mobitz II (2nd degree type II)', sub: 'Dropped beats', rhythm: 'mobitz2', sev: 'severe',
        see: 'PR the same every beat, then a P with no QRS. Can turn into complete block without warning.',
        do: ['Assess and <b>call</b> the provider', '<b>Pads on</b>, transcutaneous pacing ready', 'Atropine may not work (block below the AV node)', 'Hold AV-node blockers per order; expect a pacemaker'],
        dont: 'Do not call it “just a dropped beat”: Mobitz II is unstable even when the patient looks fine.' }
    ],
    links: [
      { label: 'HyperK⁺ sine wave', sub: 'Pre-arrest: calcium now. See Electrolytes below.', href: '#lytes', lyte: 'k:9', icon: 'flask' },
      { label: 'STEMI changes', sub: 'ST elevation: 12-lead in 10 min, call. See ACS.', href: 'acs.html#ecg', icon: 'heart' }
    ]
  };

  /* ---------- 5) electrolytes ---------- */
  // Shape anchors (CardioUI.rhythm.morph params); levels where changes show are approximate and vary person to person.
  var KA = [
    { v: 1.8, m: { rate: 88, ta: -0.05, ua: 0.2, st: -0.1, pvc: 1 } },
    { v: 2.4, m: { rate: 84, ta: 0.02, ua: 0.17, st: -0.08, pvc: 1 } },
    { v: 3.0, m: { rate: 80, ta: 0.14, ua: 0.1, st: -0.04 } },
    { v: 3.5, m: { ua: 0.03 } }, { v: 5.0, m: {} },
    { v: 5.5, m: { ta: 0.52, tl: 0.036, tr: 0.028 } },
    { v: 6.3, m: { ta: 0.62, tl: 0.028, tr: 0.024, tpk: 0.25 } },
    { v: 7.0, m: { rate: 68, ta: 0.72, tl: 0.026, tr: 0.024, tpk: 0.26, pa: 0.08, pw: 1.3, pr: 0.21, qw: 1.25 } },
    { v: 7.8, m: { rate: 58, ta: 0.68, tl: 0.035, tr: 0.03, tpk: 0.32, pa: 0.02, pw: 1.6, pr: 0.24, qw: 1.9 } },
    { v: 8.4, m: { rate: 52, ta: 0.6, tl: 0.05, tr: 0.04, tpk: 0.36, pa: 0, qw: 2.5, sine: 0.3 } },
    { v: 9.0, m: { rate: 48, pa: 0, qw: 2.5, sine: 1 } }
  ];
  var CA = [
    { v: 5.0, m: { tpk: 0.46, tl: 0.045 } }, { v: 7.0, m: { tpk: 0.37 } }, { v: 8.5, m: {} }, { v: 10.5, m: {} },
    { v: 12.5, m: { tpk: 0.21, tl: 0.04 } }, { v: 15.0, m: { rate: 62, tpk: 0.18, tl: 0.035, tr: 0.033, ta: 0.3, pr: 0.19 } }
  ];
  var MA = [
    { v: 0.6, m: { tdp: 1, ta: 0.1, tpk: 0.38, ua: 0.1 } }, { v: 0.9, m: { pvc: 1, ta: 0.14, tpk: 0.36, ua: 0.1 } },
    { v: 1.3, m: { ta: 0.2, tpk: 0.31, ua: 0.05 } }, { v: 1.7, m: {} }, { v: 2.2, m: {} }, { v: 4.5, m: { pr: 0.17 } },
    { v: 7.0, m: { rate: 62, pr: 0.24, qw: 1.2 } }, { v: 10.0, m: { rate: 46, pr: 0.3, qw: 1.45, ta: 0.22, tpk: 0.3 } }
  ];
  D.lytes = {
    intro: 'Slide to the extremes. The EKG can be normal even when a level is dangerous, so always treat the <b>lab value and the patient</b>, not the strip alone.',
    ions: [
      { id: 'k', short: 'K⁺', label: 'Potassium', unit: 'mEq/L', min: 1.8, max: 9.0, step: 0.1, value: 4.2, normal: [3.5, 5.0], anchors: KA,
        presets: [{ v: 2.2, label: '2.2' }, { v: 3.0, label: '3.0' }, { v: 4.2, label: 'Normal' }, { v: 6.4, label: '6.4' }, { v: 7.4, label: '7.4' }, { v: 9.0, label: '9.0' }],
        bands: [
          { max: 2.5, sev: 'critical', label: 'Severe hypokalemia',
            see: ['Flat or inverted T, big <b>U wave</b>, ST depression', 'PVCs → risk of VT, VF and torsades (worse with digoxin)'],
            when: 'Usually below about 2.5 mEq/L (varies).', causes: ['Loop / thiazide diuretics', 'Vomiting, NG suction, diarrhea', 'Insulin (DKA treatment), albuterol', 'Low Mg²⁺'],
            do: ['Notify the provider now; continuous monitoring, pads nearby if ectopy', 'Replace K⁺ per protocol: oral if possible, IV <b>on a pump</b>, never IV push', 'IV rate per policy (faster rates usually need a central line and monitoring)', '<b>Check Mg²⁺</b> and replace it too', 'Recheck K⁺ after replacement; hold digoxin per order'] },
          { max: 3.5, sev: 'moderate', label: 'Low K⁺ (hypokalemia)',
            see: ['T wave flattens, <b>U wave</b> appears after the T', 'Mild ST depression; T and U can fuse (looks like a long QT)'],
            when: 'Changes often start below about 3.0 mEq/L.', causes: ['Diuretics', 'GI losses', 'Insulin, beta-agonists, alkalosis (K⁺ shifts into cells)'],
            do: ['Replace per protocol (oral preferred if the gut works)', 'Never IV push; dilute and run on a pump', 'Check and replace Mg²⁺ (K⁺ will not stay up without it)', 'Recheck the level; watch for PVCs'] },
          { max: 5.05, sev: 'normal', label: 'Normal',
            see: ['Normal P, PR, QRS and T'], when: 'Normal about 3.5–5.0 mEq/L (lab ranges vary).', causes: [],
            do: ['Cardiac patients: many units aim for K⁺ ≥ 4.0 and Mg²⁺ ≥ 2.0 to lower arrhythmia risk (per protocol)'] },
          { max: 5.5, sev: 'mild', label: 'High K⁺ (often no EKG change yet)',
            see: ['Usually a normal-looking strip', 'A normal EKG does <b>not</b> mean the K⁺ is safe'],
            when: 'About 5.1–5.5 mEq/L (lab ranges vary).', causes: ['Kidney injury, ACE inhibitor / ARB, spironolactone, K⁺ supplements', 'Hemolyzed sample (false high: recheck)'],
            do: ['Notify the provider; recheck if the sample may be hemolyzed', 'Stop K⁺ sources per order', 'Watch the trend and the monitor'] },
          { max: 7.0, sev: 'severe', label: 'Hyperkalemia: peaked T',
            see: ['Tall, narrow, <b>peaked (tented) T</b> waves', 'QT may look short'],
            when: 'Often above about 5.5–6.5 mEq/L (varies; can be absent).', causes: ['Kidney failure, missed dialysis', 'ACE inhibitor / ARB, spironolactone, K⁺ supplements', 'Acidosis, crush injury, rhabdo, burns, tumor lysis', 'Hemolyzed sample (false high: recheck)'],
            do: ['Notify the provider now; <b>continuous monitoring</b>, 12-lead', '<b>Stop K⁺ sources</b> (IV fluids with K⁺, supplements, K⁺-sparing drugs) per order', 'If EKG changes: <b>IV calcium</b> (gluconate or chloride) to protect the heart', '<b>Shift</b>: typical adult regular insulin 10 units IV + 25 g dextrose (e.g. D50 50 mL) per order; albuterol nebulizer', '<b>Glucose</b>: check before, then often for at least 6 h (low glucose is most likely 1–3 h after; follow your protocol)', '<b>Remove</b>: binder (e.g. sodium zirconium cyclosilicate), loop diuretic if they make urine, dialysis'] },
          { max: 8.6, sev: 'critical', label: 'Severe hyperkalemia: P flattens, QRS widens',
            see: ['P wave flattens and disappears, <b>PR lengthens</b>', '<b>QRS widens</b>; slow rate, blocks'],
            when: 'Often above about 7 mEq/L (varies).', causes: ['Kidney failure + a K⁺-raising drug (ACE inhibitor / ARB, spironolactone)', 'Rhabdomyolysis, crush injury, tumor lysis', 'Severe acidosis (e.g. DKA)'],
            do: ['Call for help now (rapid response); pads on', '<b>Calcium IV now</b>: calcium gluconate 10%, 10–30 mL (1–3 g) IV per your protocol; give 3 g over at least 10 min (or calcium chloride via a central line). Repeat if the EKG does not improve', 'Insulin + dextrose, albuterol, then removal (dialysis)', 'Glucose checks for at least 6 h and repeat K⁺ per protocol'] },
          { sev: 'critical', label: 'Sine wave: pre-arrest',
            see: ['QRS and T merge into a smooth <b>sine wave</b>', 'Next: VF, asystole or PEA'],
            when: 'Usually very high K⁺ (often above about 8–9 mEq/L).', causes: ['Untreated kidney failure, crush injury, massive cell breakdown'],
            do: ['Call the code / rapid response; pads on, be ready for CPR', '<b>IV calcium immediately</b>, then insulin + dextrose, sodium bicarbonate if acidotic (per order)', 'Emergency dialysis', 'In arrest: CPR + epinephrine, give calcium; hyperK⁺ is a reversible “H”'] }
        ] },
      { id: 'ca', short: 'Ca²⁺', label: 'Calcium (total)', unit: 'mg/dL', min: 5.0, max: 15.0, step: 0.1, value: 9.4, normal: [8.5, 10.5], anchors: CA,
        presets: [{ v: 5.5, label: '5.5' }, { v: 7.8, label: '7.8' }, { v: 9.4, label: 'Normal' }, { v: 12.5, label: '12.5' }, { v: 15.0, label: '15.0' }],
        bands: [
          { max: 7.5, sev: 'critical', label: 'Severe hypocalcemia',
            see: ['<b>Long QT</b> from a long, flat ST segment (the T itself looks normal)', 'Risk: torsades, heart failure, low BP'],
            when: 'Check the <b>ionized</b> Ca²⁺: total Ca²⁺ reads low when albumin is low.', causes: ['<b>Massive transfusion</b> (citrate binds calcium)', 'After thyroid / parathyroid surgery', 'Pancreatitis, sepsis, kidney failure, low Mg²⁺'],
            do: ['Notify; seizure and airway precautions (laryngospasm risk)', '<b>Calcium gluconate IV</b> per order (calcium chloride via a central line)', 'Check Mg²⁺ (low Mg²⁺ keeps Ca²⁺ low)', 'Look for tetany: Chvostek, Trousseau, tingling around the mouth'] },
          { max: 8.5, sev: 'moderate', label: 'Low Ca²⁺ (hypocalcemia)',
            see: ['QT a little long (long ST segment)'], when: 'ECG change usually only when ionized Ca²⁺ is clearly low.', causes: ['Transfusion, low albumin (check ionized), low Mg²⁺'],
            do: ['Check an ionized Ca²⁺', 'Replace per order; check ionized Ca²⁺ during and after massive transfusion', 'Review QT-prolonging drugs'] },
          { max: 10.6, sev: 'normal', label: 'Normal', see: ['Normal QT'], when: 'Total Ca²⁺ about 8.5–10.5 mg/dL; ionized about 1.1–1.3 mmol/L (lab ranges vary).', causes: [], do: ['Nothing to fix'] },
          { max: 13.0, sev: 'moderate', label: 'High Ca²⁺ (hypercalcemia)',
            see: ['<b>Short QT</b>: the T wave starts right after the QRS'], when: 'More obvious above about 12 mg/dL (varies).', causes: ['Cancer (bone mets, PTH-like protein)', 'Hyperparathyroidism', 'Immobility, thiazides, too much calcium / vitamin D'],
            do: ['Notify; <b>IV normal saline</b> per order, strict I&O', 'Watch for confusion, weakness, constipation, kidney stones', 'Mobilize if possible; review thiazides and calcium supplements'] },
          { sev: 'critical', label: 'Severe hypercalcemia',
            see: ['Very short QT', 'Can cause bradycardia and AV block'], when: 'Often above about 14 mg/dL: an emergency.', causes: ['Usually cancer-related'],
            do: ['Call the provider; continuous monitoring', 'Aggressive IV fluids, then loop diuretic once volume is replaced (per order)', 'Calcitonin, bisphosphonate per order; dialysis if severe', 'On digoxin? Watch for toxicity (high Ca²⁺ raises the risk) and tell the provider'] }
        ] },
      { id: 'mg', short: 'Mg²⁺', label: 'Magnesium', unit: 'mg/dL', min: 0.6, max: 10.0, step: 0.1, value: 2.0, normal: [1.7, 2.2], anchors: MA,
        presets: [{ v: 0.7, label: '0.7' }, { v: 1.0, label: '1.0' }, { v: 2.0, label: 'Normal' }, { v: 7.0, label: '7.0' }, { v: 10.0, label: '10.0' }],
        bands: [
          { max: 1.0, sev: 'critical', label: 'Severe hypomagnesemia: torsades',
            see: ['Long QT, flat T, U wave', '<b>Torsades de pointes</b>, PVCs, VT'], when: 'Often below about 1.0 mg/dL (varies).', causes: ['Alcohol use disorder, malnutrition, refeeding', 'Diuretics, PPIs, diarrhea', 'DKA treatment'],
            do: ['Torsades with a pulse: <b>magnesium sulfate 2 g IV</b> per order; pulseless: defibrillate', 'Replace Mg²⁺ per order; watch BP (flushing, hypotension if given fast)', 'Replace K⁺ too: <b>fix Mg²⁺ so K⁺ can correct</b>', 'Stop QT-prolonging drugs'] },
          { max: 1.7, sev: 'moderate', label: 'Low Mg²⁺ (hypomagnesemia)',
            see: ['QT a little long, flat T, small U', 'PVCs; often with low K⁺ and low Ca²⁺'], when: 'Changes vary; often below about 1.2–1.5 mg/dL.', causes: ['Alcohol, diuretics, PPIs, GI losses'],
            do: ['Magnesium sulfate IV or oral per protocol', 'Check K⁺ and Ca²⁺ at the same time', 'Seizure precautions if very low; check deep tendon reflexes'] },
          { max: 2.3, sev: 'normal', label: 'Normal', see: ['Normal intervals'], when: 'About 1.7–2.2 mg/dL (lab ranges vary).', causes: [], do: ['Cardiac patients: many units keep Mg²⁺ ≥ 2.0 (per protocol)'] },
          { max: 5.0, sev: 'mild', label: 'Mildly high Mg²⁺', see: ['Usually no EKG change'], when: 'Common during IV magnesium infusions (e.g. preeclampsia).', causes: ['Kidney failure + Mg²⁺ antacids or laxatives', 'IV magnesium therapy'],
            do: ['Check reflexes, RR, BP, urine output during infusions', 'Stop Mg²⁺ sources'] },
          { max: 7.5, sev: 'moderate', label: 'High Mg²⁺ (hypermagnesemia)', see: ['<b>PR lengthens</b>, QRS widens a little', 'Slow heart rate'], when: 'Often above about 5–7 mg/dL (varies).', causes: ['Kidney failure + Mg²⁺ intake'],
            do: ['Stop all Mg²⁺; notify', 'Deep tendon reflexes lost → respiratory depression next', 'IV calcium gluconate per order to reverse effects'] },
          { sev: 'critical', label: 'Severe hypermagnesemia', see: ['Bradycardia, <b>heart block</b>, wide QRS', 'Risk of respiratory arrest and cardiac arrest at very high levels'], when: 'Very high levels (roughly above 7–12 mg/dL; varies).', causes: ['Kidney failure, IV overdose'],
            do: ['Call for help; airway and ventilation support', '<b>IV calcium gluconate</b> per order (antagonizes Mg²⁺)', 'Fluids + diuretic; dialysis', 'Pads on if bradycardic; pacing ready'] }
        ] }
    ],
    note: 'Strips are teaching drawings, not exact to the lab value. Levels where changes appear are approximate: they vary with how fast the level changed, other electrolytes, acidosis and heart disease. Units: K⁺ mEq/L (= mmol/L); Ca²⁺ and Mg²⁺ mg/dL (US labs).'
  };
  function lyteFig(anchors, v) { return RH ? RH.strip(RH.morph(RH.morphAt(anchors, v)), { sec: 4, h: 30, base: 18, cls: 'rs-lyte', label: 'Mystery strip, 4 seconds' }) : ''; }
  D.whichLyte = {
    title: 'Which electrolyte?',
    prompt: 'A strip plus one clue. Which imbalance fits best?',
    options: [
      { id: 'hik', label: 'High K⁺', icon: 'flask', sev: 'critical' }, { id: 'lok', label: 'Low K⁺', icon: 'flask', sev: 'moderate' },
      { id: 'loca', label: 'Low Ca²⁺', icon: 'flask', sev: 'moderate' }, { id: 'hica', label: 'High Ca²⁺', icon: 'flask', sev: 'moderate' },
      { id: 'lomg', label: 'Low Mg²⁺', icon: 'flask', sev: 'severe' }
    ],
    cases: [
      { fig: lyteFig(KA, 6.4), clues: ['Missed 2 dialysis sessions', 'Weak, nauseated'], answer: 'hik', why: 'Tall, narrow, peaked T waves = high K⁺. Next: calcium IV if EKG changes, insulin + dextrose, albuterol, dialysis.' },
      { fig: lyteFig(KA, 9.0), clues: ['Crush injury, freed after 6 hours', 'BP falling'], answer: 'hik', why: 'A sine wave is the last stop of hyperkalemia before VF or asystole: IV calcium immediately and call for help.' },
      { fig: lyteFig(KA, 7.6), clues: ['AKI on lisinopril + spironolactone', 'HR 58'], answer: 'hik', why: 'P waves flattening, long PR, wide QRS, peaked T: severe hyperkalemia. ACE inhibitor + spironolactone + AKI is a classic set-up.' },
      { fig: lyteFig(KA, 2.2), clues: ['Furosemide drip, vomiting', 'Frequent PVCs'], answer: 'lok', why: 'Flat T, big U wave, ST depression and PVCs = low K⁺. Replace per protocol (never IV push) and check Mg²⁺.' },
      { fig: lyteFig(CA, 5.6), clues: ['After 12 units of blood', 'Tingling around the mouth'], answer: 'loca', why: 'Long ST segment → long QT, normal-looking T, after massive transfusion (citrate binds Ca²⁺) = low Ca²⁺. Check ionized Ca²⁺, give calcium per order.' },
      { fig: lyteFig(CA, 14.6), clues: ['Lung cancer with bone metastases', 'Confused, very thirsty'], answer: 'hica', why: 'T wave starting right after the QRS = short QT = high Ca²⁺. IV fluids first, per order.' },
      { fig: lyteFig(MA, 0.7), clues: ['Alcohol use disorder, on a PPI', 'Diarrhea for a week'], answer: 'lomg', why: 'A run of torsades in a malnourished patient on a PPI = low Mg²⁺. Magnesium sulfate 2 g IV per order; replace K⁺ too.' },
      { fig: lyteFig(MA, 1.0), clues: ['K⁺ will not rise despite replacement', 'Chronic diuretics'], answer: 'lomg', why: 'Long QT with PVCs, and K⁺ that will not correct: think low Mg²⁺. Replace Mg²⁺ so the K⁺ can come up.' }
    ],
    labels: { next: 'Next strip', done: 'Done', perfect: 'perfect: you can read the electrolytes.', retry: 'right. Slide the levels above, then replay.' }
  };

  /* ---------- 6) other red flags ---------- */
  D.redflags = {
    labels: { signs: 'What you see', do: 'Nurse does now' },
    items: [
      { icon: 'heart', label: 'ST elevation (possible STEMI)', when: 'New ST elevation, chest pain', sev: 'critical',
        signs: ['ST elevation in 2 or more leads next to each other (e.g. II, III, aVF)', 'Often with ST depression in the opposite leads', 'Chest pain, sweating, nausea, dyspnea (women, older adults and people with diabetes may have vague symptoms)'],
        do: ['<b>12-lead ECG within 10 minutes</b> and show it to the provider; activate the STEMI / cath team per protocol', 'Stay with the patient; IV access, troponin, pads nearby', 'Aspirin per order (if no allergy or bleeding)', 'O₂ only if SpO₂ < 90%; hold nitroglycerin if SBP < 90, right-ventricular MI or recent PDE-5 inhibitor', 'More: <a href="acs.html#ecg">ACS 12-lead</a>'] },
      { icon: 'ecg', label: 'New left bundle branch block + chest pain', when: 'Wide QRS that was not there before', sev: 'severe',
        signs: ['Wide QRS (≥ 0.12 s, 3 small boxes) that was not on the last ECG', '<b>New</b> compared with the last ECG, with chest pain or instability'],
        do: ['Get a 12-lead and compare with the old one', 'Notify the provider now: may be treated as a possible MI', 'Monitor for blocks and VT'] },
      { icon: 'clock', label: 'Long QT on a QT-prolonging drug', when: 'QTc > 0.50 s or up > 0.06 s', sev: 'severe',
        signs: ['QTc above 0.50 s, or up more than 0.06 s from baseline', 'Drugs: haloperidol, ondansetron, methadone, amiodarone, sotalol, some antibiotics (e.g. fluoroquinolones, macrolides)', 'Extra risk: low K⁺ / Mg²⁺, slow heart rate, female sex, heart failure'],
        do: ['<b>Hold the next dose and call the provider</b>', 'Check and replace K⁺ and Mg²⁺', 'Pads nearby; watch for PVCs on the T wave and torsades', 'Measure QTc in the same lead each time; more: <a href="conduction-defects.html#qt">QT lab</a>'] },
      { icon: 'pill', label: 'Digoxin toxicity clues', when: 'On digoxin + new rhythm or nausea', sev: 'severe',
        signs: ['Scooped ST depression (“hockey stick”) is a <b>digoxin effect</b>, not toxicity by itself', 'Toxic clues: new PVCs or bigeminy, slow AF, junctional rhythm, AV block, atrial tach with block, bidirectional VT', 'Nausea, vomiting, confusion, blurred or yellow-green vision', 'Risk up with low K⁺, low Mg²⁺, high Ca²⁺, kidney injury, amiodarone'],
        do: ['Hold digoxin, notify the provider', 'Digoxin level, K⁺, Mg²⁺, creatinine', 'Severe toxicity: digoxin immune Fab per order', 'Check K⁺: acute toxicity can cause <b>high</b> K⁺ (tell the provider; digoxin immune Fab treats it); low K⁺ / Mg²⁺ makes toxicity worse: replace per order', 'Pads nearby if new blocks or ventricular ectopy'] },
      { icon: 'search', label: 'Pericarditis or STEMI?', when: 'ST elevation everywhere', sev: 'moderate',
        signs: ['Pericarditis: ST elevation in <b>most</b> leads, concave, PR depression; sharp pain, worse lying flat, better leaning forward; friction rub', 'STEMI: ST elevation in one territory, reciprocal depression'],
        do: ['Never assume: get the 12-lead read now', 'More: <a href="cardiac-infection-inflammation.html#ecg">Pericarditis vs STEMI</a>'] }
    ]
  };

  /* ---------- 7) quiz 1: name that rhythm (game-only strips instance, dangerous rhythms weighted) ---------- */
  D.nameGame = Object.assign({}, D.strips, {
    only: 'game', intro: null,
    game: { title: 'Name that rhythm', prompt: 'A random strip. Name it, then read what the nurse does first. 10 strips a round.', rounds: 10 },
    labels: { first: 'Nurse does first' }
  });

  /* ---------- 8) quiz 2: what do you do first? ---------- */
  // Status chips are one neutral color on purpose: the learner must read the patient, not a color cue.
  function scen(rh, rate, chips) {
    return fig(rh, { rate: rate, label: 'Rhythm strip, 6 seconds' }) + '<div class="ekq-st">' +
      chips.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>';
  }
  D.firstQuiz = [
    { tag: 'First action', fig: scen('vfib', 0, ['Unresponsive', 'Not breathing normally', 'No pulse'], 'critical'),
      q: 'Your patient collapses and the monitor shows this. What do you do first?',
      options: ['Call a code, start CPR, shock when pads are on', 'Give amiodarone 300 mg IV push and then recheck the rhythm', 'Get a 12-lead ECG to confirm', 'Give atropine 1 mg IV'], answer: 0,
      why: 'Unresponsive + pulseless + VF: CPR and early defibrillation save lives. Drugs come after shocks; a 12-lead wastes time; atropine is not for arrest.' },
    { tag: 'First action', fig: scen('artif', 80, ['Sitting up, talking', 'BP 132/80', 'SpO₂ 97%, steady waveform'], 'normal'),
      q: 'The monitor alarms “VF”. What do you do first?',
      options: ['Defibrillate at 200 J biphasic right away', 'Look at the patient, then the electrodes', 'Start chest compressions and call for help', 'Call a code'], answer: 1,
      why: 'A talking patient with a BP is perfusing: this is artifact. Look at the patient, then the electrodes and another lead. Never shock a patient with a pulse in an unsynchronized mode.' },
    { tag: 'First action', fig: scen('vtm', 160, ['Awake, anxious', 'BP 112/70', 'Palpitations only'], 'moderate'),
      q: 'What is your first priority?',
      options: ['Defibrillate right away at 200 J biphasic', 'Stay, call for help, put the pads on', 'Give adenosine 6 mg rapid IV push', 'Start CPR'], answer: 1,
      why: 'VT with a pulse and stable signs: stay with the patient, call the provider / rapid response, pads on, 12-lead, IV access. Expect amiodarone per order. Unstable → synchronized cardioversion; pulseless → defibrillate.' },
    { tag: 'First action', fig: scen('chb3', 36, ['Dizzy, pale', 'BP 74/40', 'New confusion'], 'critical'),
      q: 'Which action comes first?',
      options: ['Give metoprolol 5 mg IV to slow the atria', 'Pads on and start transcutaneous pacing', 'Perform a vagal maneuver', 'Wait and recheck the BP in 15 minutes'], answer: 1,
      why: 'Complete heart block with hypotension and confusion = unstable bradycardia. Pads on and pace (atropine may be tried, but often fails in a wide-complex block). Never give an AV-node blocker.' },
    { tag: 'First action', fig: scen('sbrady', 48, ['Asleep, easy to wake', 'BP 118/70', 'On metoprolol'], 'normal'),
      q: 'At 03:00 the HR is 48. What do you do?',
      options: ['Give atropine 1 mg IV and recheck the rate', 'Apply pads and start pacing at 70/min', 'Assess for symptoms and document', 'Call a rapid response'], answer: 2,
      why: 'Sinus bradycardia in a sleeping patient on a beta-blocker, with a normal BP and no symptoms, needs assessment and documentation, not treatment. Treat the patient, not the number.' },
    { tag: 'First action', fig: scen('asystole', 0, ['Watching TV', 'Answers questions', 'Radial pulse strong'], 'normal'),
      q: 'The monitor shows a flat line. What do you do first?',
      options: ['Start CPR and call for help', 'Check the leads and electrodes', 'Give epinephrine 1 mg IV push now', 'Call a code'], answer: 1,
      why: 'A patient who is talking with a strong pulse is not in asystole: a lead is off. Fix the electrode. Real asystole: unresponsive, pulseless, confirmed in 2 leads with the gain up.' },
    { tag: 'First action', fig: scen('pea', 70, ['Unresponsive', 'No carotid pulse', 'Monitor: organized rhythm']),
      q: 'The monitor looks almost normal. What do you do first?',
      options: ['Defibrillate at 200 J biphasic right away', 'Start CPR, call the code; epinephrine as soon as possible', 'Get a 12-lead ECG and recheck the BP', 'Give atropine 1 mg IV for a slow rate'], answer: 1,
      why: 'An organized rhythm with no pulse is PEA. Start CPR and call the code; give epinephrine 1 mg as soon as possible, then hunt the cause (H’s and T’s). PEA is not shockable, and atropine is no longer used in arrest.' },
    { tag: 'First action', fig: scen('afib', 150, ['Chest pain', 'BP 78/48', 'Cool, clammy'], 'critical'),
      q: 'New AF at 150 with these signs. What should the nurse prepare for first?',
      options: ['Synchronized cardioversion', 'Oral metoprolol', 'An anticoagulation teaching session', 'Adenosine 6 mg IV push'], answer: 0,
      why: 'Fast AF causing hypotension and chest pain is unstable: call for help and prepare for synchronized cardioversion (pads on, sedation if possible). Adenosine does not convert AF.' },
    { tag: 'First action', fig: scen('tdp', 0, ['Unresponsive', 'No pulse', 'QTc 0.58 s this morning'], 'critical'),
      q: 'What do you do first?',
      options: ['Magnesium sulfate 2 g IV', 'Synchronized cardioversion', 'CPR and defibrillation (unsynchronized)', 'Amiodarone 150 mg IV'], answer: 2,
      why: 'Pulseless torsades is a cardiac arrest: CPR and an unsynchronized shock. Magnesium is given too, but not before the shock. The monitor cannot sync to torsades; amiodarone lengthens the QT.' },
    { tag: 'First action', fig: lyteFig(KA, 7.4) + '<div class="ekq-st"><span>K⁺ 7.4 mEq/L</span><span>Missed dialysis</span><span>BP 104/60, weak</span></div>',
      q: 'The provider is on the way. Which order do you expect to give first?',
      options: ['Calcium gluconate IV', 'Potassium-binding powder by mouth', 'Furosemide IV', 'Normal saline bolus'], answer: 0,
      why: 'Hyperkalemia with EKG changes (flattening P, wide QRS, peaked T): IV calcium protects the heart within minutes. Then shift (insulin + dextrose, albuterol) and remove (binder, dialysis); a binder works too slowly to be first.' },
    { tag: 'First action', fig: scen('mobitz2', 0, ['Awake, a bit tired', 'BP 108/66', 'Day 2 after an anterior MI'], 'moderate'),
      q: 'This rhythm is new. What should the nurse do first?',
      options: ['Document it and recheck the strip in an hour', 'Give atropine and then return to charting', 'Pads on, pacing ready, call the provider', 'Give the scheduled metoprolol'], answer: 2,
      why: 'Mobitz II (constant PR, sudden dropped QRS) can progress to complete heart block without warning, especially after an anterior MI. Pads on, pacing ready, notify now; hold AV-node blockers per order.' }
  ];

  /* ---------- 9) quiz 3: exam-style ---------- */
  var TP = {
    dys: 'Dysrhythmias',
    cond: 'Myocardial conduction system defects (e.g., prolonged QT interval, Wolff-Parkinson-White)',
    lytes: 'Fluid and electrolyte imbalances',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    alarm: 'Manage device alarms based on change in patient condition',
    fe: 'Manage patient fluid and electrolyte balance'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these topics', icon: 'heart', items: [{ text: '10. ' + TP.dys, href: 'dysrhythmias.html' }, { text: '13. ' + TP.cond, href: 'conduction-defects.html' }, '8. ' + TP.lytes + ' (Multisystem)'] },
      { label: 'Nursing actions', icon: 'check', items: [TP.rhythm, TP.emerg, TP.alarm, TP.fe] }
    ],
    source: 'Reading the EKG is a supporting skill, not a numbered test-plan item: strips show up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Recognize', plan: [TP.cond, TP.rhythm], fig: fig('tdp'), figCap: 'Patient awake, pulse present, on IV haloperidol; QTc 0.54 s this morning.',
      q: 'Which medication should the nurse anticipate first?',
      options: ['Magnesium sulfate 2 g IV', 'Adenosine 6 mg rapid IV push', 'Amiodarone 300 mg IV push', 'Atropine 1 mg IV'], answer: 0,
      why: 'Torsades with a pulse: magnesium sulfate 2 g IV, stop the QT-prolonging drug, fix K⁺ and Mg²⁺. Amiodarone prolongs the QT; adenosine and atropine have no role. Pulseless torsades = defibrillate.' },
    { tag: 'Electrolytes', plan: [TP.lytes, TP.fe], fig: lyteFig(KA, 6.6), figCap: 'Serum K⁺ 6.9 mEq/L.',
      q: 'Which prescribed treatment should the nurse give first?',
      options: ['Regular insulin 10 units IV with dextrose', 'Calcium gluconate 10% IV', 'Furosemide 40 mg IV', 'A potassium binder by mouth'], answer: 1,
      why: 'With EKG changes, IV calcium comes first: it stabilizes the heart muscle in minutes (it does not lower K⁺). Insulin + dextrose and albuterol shift K⁺ into cells; diuretics, binders and dialysis remove it.' },
    { tag: 'Electrolytes', plan: [TP.lytes], fig: lyteFig(KA, 2.3),
      q: 'The strip shows flat T waves with prominent U waves. Which lab value best explains it?',
      options: ['Potassium 2.4 mEq/L', 'Calcium 11.2 mg/dL', 'Magnesium 2.1 mg/dL', 'Sodium 133 mEq/L'], answer: 0,
      why: 'Low K⁺: T flattens, U wave grows, ST sags; PVCs follow. High calcium shortens the QT; this Mg²⁺ is normal; mild low sodium does not change the strip.' },
    { tag: 'Priority', plan: [TP.dys, TP.emerg], fig: fig('chb3', { rate: 36 }), figCap: 'HR 36, BP 76/40, dizzy and confused.',
      q: 'What is the priority nursing action?',
      options: ['Start transcutaneous pacing via pads', 'Give adenosine 6 mg rapid IV push', 'Prepare for synchronized cardioversion at 100 J', 'Perform carotid sinus massage'], answer: 0,
      why: 'Complete heart block with hypotension and confusion is unstable bradycardia: pace (atropine may be tried but often fails). Adenosine, cardioversion and vagal maneuvers are for fast rhythms.' },
    { tag: 'Recognize', plan: [TP.dys, TP.rhythm], fig: fig('mobitz2'),
      q: 'Which feature identifies this rhythm as Mobitz II rather than Wenckebach?',
      options: ['The PR is constant before a QRS drops', 'The PR grows longer before each dropped QRS', 'The P waves and QRS are not related', 'No P waves, irregular baseline'], answer: 0,
      why: 'Mobitz II: same PR every conducted beat, then a sudden drop (block below the AV node; dangerous). Wenckebach: PR longer, longer, drop (usually AV node; benign). No relationship = third degree; no P waves = AF.' },
    { tag: 'Priority', plan: [TP.dys, TP.emerg], fig: fig('asystole'), figCap: 'Unresponsive, pulseless; CPR has started; leads checked in 2 leads.',
      q: 'Which action is correct next?',
      options: ['Defibrillate at 200 J biphasic', 'Give epinephrine 1 mg IV as soon as possible', 'Give atropine 1 mg IV, repeat every 3 to 5 minutes', 'Prepare for synchronized cardioversion'], answer: 1,
      why: 'Asystole is non-shockable: CPR plus epinephrine as soon as possible, then every 3–5 minutes, and look for reversible causes. Atropine is no longer part of arrest care.' },
    { tag: 'Alarms', plan: [TP.alarm], fig: fig('artif', { rate: 80 }), figCap: 'Alarm: “VF”. The patient is sitting up, combing their hair; SpO₂ 98% with a steady waveform.',
      q: 'What should the nurse do first?',
      options: ['Call a code', 'Assess the patient and the electrodes', 'Defibrillate at 200 J', 'Give amiodarone 150 mg IV over 10 minutes'], answer: 1,
      why: 'Patient first: talking and a steady pulse-ox waveform mean a perfusing rhythm. The QRS complexes march through the noise: motion artifact. Check the electrodes, skin prep and lead choice.' },
    { tag: 'Priority', plan: [TP.dys], fig: fig('svt', { rate: 180 }), figCap: 'HR 180, BP 118/76, palpitations, alert.',
      q: 'Which intervention should the nurse anticipate first?',
      options: ['A vagal maneuver such as modified Valsalva', 'Adenosine 12 mg IV push', 'Synchronized cardioversion', 'Amiodarone 150 mg IV'], answer: 0,
      why: 'Stable narrow, regular tachycardia: vagal maneuver first (modified Valsalva), then adenosine 6 mg rapid push, then 12 mg. Cardioversion is for unstable patients.' },
    { tag: 'Long QT', plan: [TP.cond, TP.emerg],
      q: 'A patient on IV ondansetron and levofloxacin has a QTc that rose from 0.44 s to 0.53 s. What should the nurse do?',
      options: ['Give the next doses on time and recheck tomorrow', 'Hold the next dose and notify the provider', 'Give the next ondansetron dose more slowly', 'Document it as an expected finding'], answer: 1,
      why: 'QTc > 0.50 s or a rise > 0.06 s raises the risk of torsades: hold the next dose of the QT-prolonging drug and call, check K⁺ and Mg²⁺, and watch the monitor.' },
    { tag: 'Electrolytes', plan: [TP.lytes, TP.fe],
      q: 'A patient’s K⁺ stays at 3.1 mEq/L despite 80 mEq of replacement. Which lab should the nurse check?',
      options: ['Magnesium', 'Sodium', 'Phosphate', 'Chloride'], answer: 0,
      why: 'Low Mg²⁺ makes the kidneys waste K⁺, so K⁺ will not stay up until Mg²⁺ is replaced. Both also raise the risk of torsades.' },
    { tag: 'Electrolytes', plan: [TP.lytes], fig: lyteFig(CA, 5.8), figCap: 'Trauma patient after 12 units of blood; tingling around the mouth.',
      q: 'Which treatment should the nurse anticipate?',
      options: ['IV calcium per order', 'IV potassium chloride', 'Sodium bicarbonate', 'Normal saline bolus'], answer: 0,
      why: 'Citrate in stored blood binds calcium: long QT (long ST segment), tingling and tetany = low Ca²⁺. Check ionized Ca²⁺ and give calcium per order.' },
    { tag: 'Priority', plan: [TP.dys, TP.emerg],
      q: 'A telemetry patient reports crushing chest pain, and the monitor shows new ST elevation in lead II. What should the nurse do first?',
      options: ['Recheck a troponin in 6 hours before calling the provider', 'Give an antacid and reassess the pain', 'Obtain a 12-lead ECG and notify the provider', 'Lower the ST alarm limits'], answer: 2,
      why: 'New ST elevation with chest pain is a possible STEMI: a 12-lead within 10 minutes and an immediate call (STEMI activation per protocol). Waiting for labs delays reperfusion.' },
    { tag: 'Recognize', plan: [TP.dys, TP.emerg], fig: fig('pea', { rate: 70 }), figCap: 'Unresponsive; no carotid pulse; the monitor shows this rhythm.',
      q: 'Which rhythm is this, and what comes first?',
      options: ['PEA: start CPR and give epinephrine ASAP', 'Sinus rhythm: the pulse oximeter is probably off', 'Sinus bradycardia: give atropine 1 mg IV', 'Asystole: defibrillate at 200 J'], answer: 0,
      why: 'An organized rhythm with no pulse is PEA: you can only tell by feeling for a pulse. CPR, call the code, epinephrine 1 mg as soon as possible, then look for H’s and T’s. Never trust the monitor over your hands; PEA and asystole are not shockable.' },
    { tag: 'Priority', plan: [TP.dys, TP.emerg], fig: fig('vtm', { rate: 170 }), figCap: 'Pulse present; BP 70/40; confused.',
      q: 'Which intervention should the nurse prepare for?',
      options: ['Unsynchronized defibrillation', 'Synchronized cardioversion', 'Adenosine 6 mg IV push', 'Atropine 1 mg IV'], answer: 1,
      why: 'VT with a pulse and signs of instability: synchronized cardioversion (sedate if possible). Unsynchronized defibrillation is for pulseless VT, VF, or unstable polymorphic VT (the monitor cannot sync to it).' },
    { tag: 'Priority', plan: [TP.dys, TP.emerg], fig: fig('vfib'), figCap: 'Unresponsive, pulseless. The first shock was just delivered.',
      q: 'What should the nurse do next?',
      options: ['Resume CPR right away for 2 minutes', 'Check the carotid pulse for 10 seconds', 'Give amiodarone 300 mg IV push', 'Deliver a second shock immediately'], answer: 0,
      why: 'After a shock, go straight back to compressions for 2 minutes, then check the rhythm. A pulse check right after the shock only adds a pause. Epinephrine comes after the 2nd shock and amiodarone after the 3rd; shocks are 2 minutes of CPR apart.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'American Heart Association. Part 9: adult advanced life support: 2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(suppl 2):S538-S577. doi:10.1161/CIR.0000000000001376. (Cited by group: the author list could not be checked.)',
      'Kusumoto FM, Schoenfeld MH, Barrett C, et al. 2018 ACC/AHA/HRS guideline on the evaluation and management of patients with bradycardia and cardiac conduction delay: a report of the American College of Cardiology/American Heart Association Task Force on Clinical Practice Guidelines and the Heart Rhythm Society. Circulation. 2019;140(8):e382-e482.',
      'Sandau KE, Funk M, Auerbach A, et al. Update to practice standards for electrocardiographic monitoring in hospital settings: a scientific statement from the American Heart Association. Circulation. 2017;136(19):e273-e344.',
      'Drew BJ, Ackerman MJ, Funk M, et al. Prevention of torsade de pointes in hospital settings: a scientific statement from the American Heart Association and the American College of Cardiology Foundation. Circulation. 2010;121(8):1047-1060.',
      'American Association of Critical-Care Nurses. AACN Practice Alert: managing alarms in acute care across the life span: electrocardiography and pulse oximetry. Crit Care Nurse. 2018;38(2):e16-e20.',
      'American Association of Critical-Care Nurses. AACN Practice Alert: accurate dysrhythmia monitoring in adults. Crit Care Nurse. 2016;36(6):e26-e34.',
      'American Association of Critical-Care Nurses. AACN Practice Alert: ensuring accurate ST-segment monitoring. Aliso Viejo, CA: AACN; December 2016 (evidence update May 2018).',
      'UK Kidney Association. Clinical practice guideline: management of hyperkalaemia in adults. Final version October 2023; updated July 2026.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.'
    ],
    note: 'Arrest care follows the 2025 AHA adult ALS guidelines (early defibrillation; epinephrine as soon as possible for non-shockable rhythms and after initial shocks fail for VF / pVT; amiodarone or lidocaine for shock-refractory VF / pVT; IV before IO); bradycardia care follows the 2025 AHA adult ALS guideline and the 2018 ACC/AHA/HRS guideline (atropine 1 mg every 3–5 min, max 3 mg; pacing or a dopamine / epinephrine infusion if it fails). Defibrillation energies are device-specific. Hyperkalemia steps follow the UK Kidney Association guideline (its 2026 update notes weaker evidence for IV calcium after the 2025 ILCOR review; calcium is still advised when the ECG shows changes): use your hospital protocol and units. Calcium gluconate doses differ: the UK gives 3 g over 10 min, US sources often 1 g and repeat, and the US label (written for low calcium) allows no more than 200 mg a minute. Lead placement, QT and alarm practice follow the AHA practice standards and AACN Practice Alerts. Strips are original teaching drawings; the summaries are not reproductions of AHA algorithm graphics and are not reviewed or endorsed by the American Heart Association.',
    disclaimer: 'For education only. Patients are fictional; doses, energies and lab thresholds are typical adult teaching values and vary. Always follow provider orders, your institution\'s protocols, device instructions and product labels.'
  };

  window.SHOCK_DATA = D;
})();
