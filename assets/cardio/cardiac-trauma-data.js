/*
 * Cardiac trauma (blunt cardiac injury, penetrating cardiac injury, commotio cordis, blunt traumatic aortic injury) —
 * QUICK-format lesson. Page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js,
 * assets/cardio/cardio.js (site: own picture via `fig`) and assets/lesson/lesson.js (flashcards, points, redflags)).
 * No new components: the key picture is a flip deck (one chest + cardiac box per mechanism); the "cardiac box" game is the
 * `site` tap-the-spot component with its own chest drawing.
 * Clinical source of truth: EAST blunt cardiac injury screening guideline (Clancy 2012: ECG for all; ECG + troponin I both
 * normal rules BCI out; abnormal ECG → continuous monitoring, typically 24–48 h (EAST 1998); echo if unstable; sternal fracture does not predict BCI),
 * EAST ED thoracotomy guideline (Seamon 2015), EAST blunt traumatic aortic injury guideline (Fox 2015), commotio cordis
 * (Maron & Estes 2010), ATLS 11th ed, 2022 ACC/AHA aortic disease guideline and the AACN Core Curriculum (Hartjes 2023).
 * Overlap is linked, not repeated: tamponade → cardiac-tamponade.html; anti-impulse therapy and TEVAR → aortic.html;
 * obstructive shock → ../shock/obstructive.html#tamponade; VF / ACLS → dysrhythmias.html. Test-plan wording in D.exam and
 * quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026. Teaching values only; fictional
 * patients.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '6. Cardiac trauma' }],
    end: 'Done with cardiac trauma?',
    endLinks: [
      { label: 'Related: Cardiac tamponade (Beck triad, pericardiocentesis)', href: 'cardiac-tamponade.html', icon: 'heart' },
      { label: 'Related: Aortic dissection and rupture (anti-impulse, TEVAR)', href: 'aortic.html', icon: 'vessel' },
      { label: 'Related: Obstructive shock (tamponade, tension pneumothorax)', href: '../shock/obstructive.html#tamponade', icon: 'block' },
      { label: 'Related: Dysrhythmias (VF, ACLS)', href: 'dysrhythmias.html', icon: 'ecg' },
      { label: 'Related: Thoracic and airway trauma (rib fractures, flail chest, lung contusion)', href: '../pulmonary/thoracic-airway-trauma.html', icon: 'lungs' }
    ]
  };

  /* ---------- page shell (QUICK format: key picture → cardiac box → nursing actions → red flags → test) ---------- */
  D.page = {
    title: 'Cardiac Trauma',
    lead: 'Steering wheel, knife, baseball or sudden stop: each hits the heart differently. Know what to watch for.',
    eyebrow: 'CCRN test plan · Cardiovascular 6',
    format: { type: 'quick', min: 5 },
    hero: ['#1b1020', '#5a1530', '#f03e3e'],
    chips: ['Blunt chest: ECG + troponin', 'Stab in the box + shock = OR', 'Leave the knife in', 'Collapse after a blow: AED now'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: how was the heart hit?', sub: 'Four mechanisms. Flip a card for what to check, do and call.', components: ['flashcards'] },
      { id: 'box', nav: 'Cardiac box', title: 'The cardiac box', sub: 'Stab wounds: which ones put the heart at risk?', components: ['site'] },
      { id: 'actions', nav: 'Nursing actions', title: '5 nursing actions', sub: 'Tap a chip.', components: ['points'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Call now. Tap for signs and the first action.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    ctrauma: 'Cardiac trauma',
    tamp: 'Cardiac tamponade',
    aortic: 'Aortic aneurysm, dissection, rupture (i.e. thoracic, abdominal)',
    dys: 'Dysrhythmias',
    ttrauma: 'Thoracic and airway trauma (e.g., fractured rib, lung contusion, tracheal perforation)',
    shock: 'Shock states (e.g., distributive, obstructive)',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    mPeri: 'pericardiocentesis',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    mCt: 'chest tubes',
    mtp: 'transfusion of blood products, exchange transfusions, massive transfusions'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['6. ' + TP.ctrauma, '5. ' + TP.tamp, '2. ' + TP.aortic, '10. ' + TP.dys] },
      { label: 'Respiratory', icon: 'lungs', items: ['12. ' + TP.ttrauma] },
      { label: 'Multisystem', icon: 'pump', items: ['17. ' + TP.shock] },
      { label: 'Nursing actions', icon: 'check', items: [TP.rhythm, TP.hemo, TP.emerg] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mPeri, TP.mHemo, TP.mCt, TP.mtp] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Last group: pericardiocentesis and hemodynamic monitoring are listed under Cardiovascular; chest tubes under Respiratory; massive transfusions under Hematology and Immunology. Cardiovascular is 13% of the exam.'
  };

  /* ---------- key-picture art: one chest with the cardiac box, one mechanism per card (viewBox 200x110) ---------- */
  var HI = '#e8590c';
  function txt(x, y, t, on) { return '<text x="' + x + '" y="' + y + '" font-size="10" font-weight="' + (on ? 800 : 650) + '" fill="' + (on ? HI : '#52637a') + '">' + t + '</text>'; }
  function chest(inner, side, label) {
    return '<svg viewBox="0 0 200 110" role="img" aria-label="' + label + '">' +
      '<path d="M12 110 C10 80 10 50 18 26 C26 14 42 9 60 8 C78 9 94 14 102 26 C110 50 110 80 108 110Z" fill="#f3d6c6" stroke="#c9a08a" stroke-width="1.5"/>' +
      '<path d="M40 19 H80 V81 L60 67 L40 81Z" fill="#fff3bf" fill-opacity=".75" stroke="' + HI + '" stroke-width="1.4" stroke-dasharray="4 3"/>' +
      '<path d="M56 19 C46 15 34 16 24 21 M64 19 C74 15 86 16 96 21" fill="none" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="56" y="20" width="8" height="44" rx="3" fill="#e9cbb7" stroke="#b08968"/>' +
      '<path d="M60 66 L32 87 M60 66 L88 87" fill="none" stroke="#b08968" stroke-width="2"/>' +
      '<path d="M52 42 C56 35 65 35 68 41 C76 42 80 51 75 59 L63 70 C55 65 48 57 50 49Z" fill="#ff8787" stroke="#c92a2a" stroke-width="1.2"/>' +
      inner + side + '</svg>';
  }
  var ART_BCI = chest('<ellipse cx="60" cy="50" rx="13" ry="9" fill="#9c36b5" opacity=".45"/>' +
    '<ellipse cx="60" cy="52" rx="44" ry="11" fill="none" stroke="#343a40" stroke-width="5"/><path d="M60 52 V63" stroke="#343a40" stroke-width="4"/>',
    txt(114, 24, 'Steering wheel', true) + txt(114, 38, 'hits the sternum') + txt(114, 56, 'RV is in front:') + txt(114, 70, 'bruised first') + txt(114, 90, 'PVCs · ↑ HR', true) + txt(114, 103, 'new RBBB', true),
    'Chest with the cardiac box; a steering wheel strikes the sternum and bruises the heart behind it');
  var ART_STAB = chest('<path d="M50 50 C46 38 58 30 64 37 C74 34 84 46 78 60 L63 75 C53 70 44 60 50 50Z" fill="none" stroke="#c92a2a" stroke-width="4" opacity=".85"/>' +
    '<path d="M70 44 L94 22 L97 25 L74 48Z" fill="#ced4da" stroke="#495057" stroke-width="1"/><path d="M94 22 L104 12" stroke="#5c3d2e" stroke-width="6" stroke-linecap="round"/>',
    txt(114, 24, 'Stab in the box', true) + txt(114, 38, 'blood fills') + txt(114, 51, 'the sac') + txt(114, 70, '→ tamponade', true) + txt(114, 90, 'leave the knife') + txt(114, 103, 'in place', true),
    'Chest with a knife in the cardiac box; blood collects in the pericardial sac around the heart');
  var ART_CC = chest('<circle cx="84" cy="46" r="8" fill="#fff" stroke="#868e96" stroke-width="1.2"/><path d="M79 41 C82 44 82 48 79 51 M89 41 C86 44 86 48 89 51" fill="none" stroke="#e03131" stroke-width="1"/>' +
    '<path d="M96 42 h8 M96 50 h8 M98 46 h8" stroke="#868e96" stroke-width="1.4" stroke-linecap="round"/>',
    txt(118, 22, 'Ball or fist', true) + txt(118, 35, 'over the heart') + txt(118, 52, 'at the T-wave') + txt(118, 65, 'upstroke') +
    '<path d="M118 84 l4 -8 l3 12 l4 -14 l3 10 l4 -6 l3 9 l4 -12 l3 13 l4 -9 l3 6 l4 -4 l3 5" fill="none" stroke="#c92a2a" stroke-width="1.6" stroke-linejoin="round"/>' + txt(118, 104, '→ VF: AED!', true),
    'Chest with a ball striking over the heart; the rhythm becomes ventricular fibrillation');
  var ART_AO = chest('<path d="M58 44 C54 24 84 20 84 36 L84 98" fill="none" stroke="#e03131" stroke-width="6" stroke-linecap="round"/><path d="M70 26 V14 M77 27 V16" stroke="#e03131" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M79 37 l4 3 l-3 3 l4 3 l-3 3" fill="none" stroke="#212529" stroke-width="1.8"/><circle cx="86" cy="42" r="6" fill="none" stroke="' + HI + '" stroke-width="1.8"/>' +
    '<path d="M2 96 h20 m-6 -5 l6 5 l-6 5" stroke="#495057" stroke-width="2" fill="none"/>',
    txt(114, 24, 'Sudden stop', true) + txt(114, 38, '(crash, fall)') + txt(114, 58, 'tear at the', true) + txt(114, 71, 'isthmus', true) + txt(114, 90, 'past the L') + txt(114, 103, 'subclavian'),
    'Chest with the aorta; a deceleration tear sits at the isthmus, just past the left subclavian artery');

  /* ---------- 1) key picture: one card per mechanism ---------- */
  D.flashcards = {
    labels: { tap: 'Tap a card to flip it', flipAll: 'Flip all', flipBack: 'Flip back' },
    items: [
      { id: 'bci', title: 'Blunt cardiac injury', sub: 'myocardial contusion', icon: 'car', tag: 'blunt', art: ART_BCI,
        front: 'Steering wheel, fall, crush. The <b>RV</b> sits right behind the sternum, so it takes the hit. Most common sign: <b>unexplained sinus tachycardia</b>.',
        back: { groups: [
          { label: 'Look', icon: 'ecg', sev: 'info', items: ['Sinus tach, <b>PVCs</b>, AF, <b>new RBBB</b>', 'Sternal fracture: <b>not</b> predictive'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['<b>12-lead ECG on arrival</b> + troponin I: both normal = ruled out', 'Abnormal ECG: <b>continuous ECG 24–48 h</b>; unstable: <b>echo</b>'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['New dysrhythmia, ↓ BP with ↑ CVP, new murmur'] }
        ] } },
      { id: 'pen', title: 'Penetrating injury', sub: 'stab or gunshot', icon: 'scalpel', tag: 'penetrating', art: ART_STAB,
        front: 'A wound in the <b>cardiac box</b> injures the heart until proven otherwise. The RV is hit most often. Blood in the sac → <b>tamponade</b>.',
        back: { groups: [
          { label: 'Look', icon: 'steth', sev: 'info', items: ['<b>Beck triad</b>: ↓ BP, JVD, muffled heart sounds (JVD flat if also bleeding)', '<b>FAST</b>: pericardial view'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['<b>Leave an impaled object in</b>; stabilize it', '<b>Blood</b> (massive transfusion), straight to the <b>OR</b>'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['Pulse lost: <b>resuscitative thoracotomy</b> may be done'] }
        ] } },
      { id: 'cc', title: 'Commotio cordis', sub: 'electrical, not structural', icon: 'zap', tag: 'blunt', art: ART_CC,
        front: 'A young athlete is hit over the heart (baseball, hockey puck, fist) and <b>collapses at once</b>. The blow lands on the T-wave upstroke → <b>VF</b>. The heart is not damaged.',
        back: { groups: [
          { label: 'Look', icon: 'pulse', sev: 'info', items: ['Pulseless, not breathing normally', 'Monitor: <b>VF</b>'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['<b>CPR + AED now</b>: survival depends on how fast the shock comes', 'After ROSC: post-arrest care; ECG + echo to look for another cause'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['Code team; every minute without a shock lowers survival'] }
        ] } },
      { id: 'ao', title: 'Traumatic aortic injury', sub: 'deceleration', icon: 'vessel', tag: 'blunt', art: ART_AO,
        front: 'High-speed crash or fall. The aorta tears at the <b>isthmus</b>, where the fixed arch meets the mobile descending aorta. Most die at the scene.',
        back: { groups: [
          { label: 'Look', icon: 'eye', sev: 'info', items: ['<b>Widened mediastinum</b>; arm BP &gt; leg BP (uncommon)', 'Confirm: <b>CT angiography</b>'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['<b>Anti-impulse</b> (β-blocker first) once other bleeding is controlled', '<b>TEVAR</b> is the usual repair'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['Sudden ↓ BP, worse pain: <b>rupture</b>'] }
        ] } }
    ]
  };

  /* ---------- 2) the cardiac box: tap the stab wounds (picture 360x300; spot x / y in %) ---------- */
  var ribs = '';
  [70, 98, 126, 154, 182].forEach(function (y) {
    ribs += '<path class="nds-rib" d="M176 ' + (y - 8) + ' C150 ' + (y - 4) + ' 104 ' + (y + 2) + ' 62 ' + (y + 20) + '"/><path class="nds-rib" d="M184 ' + (y - 8) + ' C210 ' + (y - 4) + ' 256 ' + (y + 2) + ' 298 ' + (y + 20) + '"/>';
  });
  var BOX_FIG = '<svg class="nds-svg" viewBox="0 0 360 300" role="img" aria-label="Front of the chest: clavicles, ribs, sternum, nipples, both midclavicular lines and the costal margins">' +
    '<path class="nds-body" d="M40 300 C34 220 30 140 44 70 C56 40 100 30 140 26 L220 26 C260 30 304 40 316 70 C330 140 326 220 320 300Z"/>' +
    '<path class="nds-arm" d="M44 70 C30 110 22 180 18 300M316 70 C330 110 338 180 342 300"/>' +
    '<path class="nds-clav" d="M172 46 C140 40 104 42 70 52M188 46 C220 40 256 42 290 52"/>' + ribs +
    '<rect class="nds-st" x="170" y="44" width="20" height="150" rx="8"/><path class="nds-st" d="M174 192 L180 206 L186 192Z"/>' +
    '<path d="M180 202 L96 256 M180 202 L264 256" fill="none" stroke="#8d6e63" stroke-width="3" stroke-linecap="round"/>' +
    '<circle class="nds-nip" cx="112" cy="168" r="5"/><circle class="nds-nip" cx="248" cy="168" r="5"/>' +
    '<path class="nds-line" d="M112 40V262"/><path class="nds-line" d="M248 40V262"/>' +
    '<text class="nds-ll" x="112" y="276" text-anchor="middle">MCL</text><text class="nds-ll" x="248" y="276" text-anchor="middle">MCL</text>' +
    '<text class="nds-rl" x="264" y="248">costal margin</text>' +
    '<style>.nds-box{fill:#fff3bf;fill-opacity:.55;stroke:#e8590c;stroke-width:2.5;stroke-dasharray:7 4;opacity:0;transition:opacity .4s}.nds-grid:has(.nds-done) .nds-box{opacity:1}.nds-ll,.nds-rl{font-size:12.5px}</style>' +
    '<path class="nds-box" d="M112 50 H248 V246 L180 202 L112 246 Z"/>' +
    '<text class="nds-side" x="80" y="20" text-anchor="middle">patient\'s RIGHT</text><text class="nds-side" x="280" y="20" text-anchor="middle">patient\'s LEFT</text></svg>';
  D.site = {
    title: 'Find the heart wounds',
    icon: 'scalpel',
    fig: BOX_FIG,
    prompt: 'Six stab wounds. The <b>cardiac box</b> runs from the clavicles to the costal margins, between the midclavicular lines. Find the <b>3 wounds inside it</b>.',
    need: 3,
    spots: [
      { id: 'a', x: 55.6, y: 36.7, label: 'Left of the sternum, 3rd ICS', ok: true, why: 'Inside the box, right over the <b>RV</b>: the chamber hit most often. Think tamponade: Beck triad, FAST.' },
      { id: 'b', x: 41.7, y: 47, label: 'Right of the sternum, 4th ICS', ok: true, why: 'Inside the box (medial to the right MCL): the right atrium and RV lie here.' },
      { id: 'c', x: 62.5, y: 21, label: 'Below the left clavicle, inside the MCL', ok: true, why: 'Inside the box: the great vessels and the top of the heart. Watch for tamponade and massive hemothorax (chest tube; &gt; 1,500 mL out = OR).' },
      { id: 'd', x: 84.7, y: 66.7, label: 'Left chest, 6th ICS, lateral to the MCL', ok: false, why: 'Outside the box: lung, diaphragm, spleen (hemo- or pneumothorax). Still FAST it: the path can angle toward the heart.' },
      { id: 'e', x: 19.4, y: 23.3, label: 'Right shoulder, lateral to the MCL', ok: false, why: 'Outside the box: lung apex and subclavian vessels. Check the arm pulses and breath sounds.' },
      { id: 'f', x: 41.7, y: 90.7, label: 'Below the right costal margin', ok: false, why: 'Outside the box, in the abdomen: <b>liver</b>. An upward path can still cross the diaphragm.' }
    ],
    done: 'All 3 found (box now shown). A wound in the box = heart injury until proven otherwise: <b>FAST and the surgeon now</b>; shock or pericardial fluid = <b>OR</b>. A negative FAST with a hemothorax can miss it. Gunshots and long blades can cross the midline from outside the box, so the path matters too.'
  };

  /* ---------- 3) five nursing actions ---------- */
  D.points = {
    items: [
      { icon: 'ecg', label: 'ECG + troponin', sev: 'info', text: 'Every suspected blunt cardiac injury: <b>12-lead ECG on arrival</b> + troponin I. Both normal = ruled out. Abnormal ECG = <b>continuous monitoring 24–48 h</b>.' },
      { icon: 'steth', label: 'Beck triad + FAST', sev: 'critical', text: '↓ BP, JVD, muffled heart sounds. In trauma JVD can be flat (also bleeding). <b>FAST</b> pericardial view: fluid + shock = <b>OR</b>.' },
      { icon: 'hand', label: 'Leave it in', sev: 'severe', text: 'An impaled knife may be plugging the hole. <b>Stabilize it</b> with bulky dressings; it comes out in the OR.' },
      { icon: 'zap', label: 'Blow → collapse: AED', sev: 'critical', text: 'Commotio cordis is <b>VF</b>. Start CPR and shock as fast as possible.' },
      { icon: 'blood', label: 'Blood, not liters of saline', sev: 'moderate', text: 'Penetrating injury with shock: <b>massive transfusion protocol</b>, limit crystalloid, and get to surgery. The fix is the OR.' }
    ]
  };

  /* ---------- 4) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'heart', label: 'Tamponade', when: 'Stab wound or wall rupture', sev: 'critical',
        signs: ['↓ BP, JVD, muffled heart sounds', 'Pulsus paradoxus, ↑ HR, then <b>PEA</b>'],
        do: ['Trauma surgeon now; FAST; blood', 'To the OR; pericardiocentesis only as a bridge'] },
      { icon: 'ecg', label: 'Dysrhythmia', when: 'Blunt cardiac injury', sev: 'severe',
        signs: ['New AF, runs of PVCs, VT', 'New RBBB or AV block'],
        do: ['12-lead; continuous ECG; ACLS as needed', 'Check K⁺ and Mg²⁺; notify'] },
      { icon: 'pump', label: 'RV pump failure', when: 'Blunt cardiac injury', sev: 'critical',
        signs: ['↓ BP with <b>↑ CVP</b> and no bleeding source', 'Cold, ↑ lactate'],
        do: ['Stat echo; rule out tamponade', 'Inotrope per order; careful fluids'] },
      { icon: 'lungs', label: 'Valve or septal tear', when: 'Blunt cardiac injury', sev: 'severe',
        signs: ['New murmur', 'Sudden pulmonary edema'],
        do: ['Echo; notify', 'Prepare for surgery'] },
      { icon: 'vessel', label: 'Aortic injury', when: 'High-speed deceleration', sev: 'critical',
        signs: ['Widened mediastinum', 'Arm BP higher than leg BP; back pain'],
        do: ['CT angiography', 'Anti-impulse per order; TEVAR'] },
      { icon: 'zap', label: 'Sudden collapse', when: 'Blow to the chest', sev: 'critical',
        signs: ['Pulseless; VF on the monitor'],
        do: ['CPR + <b>AED now</b>', 'Post-arrest care after ROSC'] }
    ]
  };

  /* ---------- 5) test ---------- */
  D.quiz = [
    { tag: 'Blunt cardiac injury', plan: [TP.ctrauma, TP.rhythm],
      q: 'A 34-year-old driver hit the steering wheel. He has a sternal bruise, sinus tachycardia at 112/min with frequent PVCs and an elevated troponin I. BP is 118/72 mmHg. Which plan should the nurse anticipate?',
      options: ['Continuous ECG monitoring for 24–48 hours', 'Discharge home if the chest x-ray shows no sternal fracture', 'An exercise stress test before discharge', 'A fibrinolytic for a suspected acute MI'], answer: 0,
      why: 'An abnormal ECG after blunt chest trauma means blunt cardiac injury is possible: admit for continuous ECG monitoring for 24–48 hours. A sternal fracture does not predict BCI either way. Fibrinolytics are dangerous in trauma.' },
    { tag: 'Penetrating injury', plan: [TP.ctrauma, TP.tamp, TP.emerg],
      q: 'A patient with a stab wound just left of the sternum at the 4th intercostal space has BP 78/62 mmHg, HR 128/min, distended neck veins and muffled heart sounds. FAST shows pericardial fluid. What is the PRIORITY?',
      options: ['Prepare for immediate transfer to the OR for repair', 'Give a 2-liter crystalloid bolus and reassess in 30 minutes', 'Obtain a CT scan of the chest with contrast', 'Remove the dressing to check the depth of the wound'], answer: 0,
      why: 'A wound in the cardiac box with Beck triad and pericardial fluid on FAST is tamponade from a heart injury. The fix is surgical repair. Do not delay for CT or large crystalloid volumes; give blood on the way.' },
    { tag: 'Impaled object', plan: [TP.ctrauma, TP.emerg],
      q: 'A patient arrives with a knife impaled in the left anterior chest. BP is 104/68 mmHg and HR 108/min. Which nursing action is appropriate?',
      options: ['Stabilize the knife in place with bulky dressings', 'Remove the knife and apply direct pressure to the wound', 'Rotate the knife gently to see whether it is loose', 'Place the patient prone to tamponade the bleeding'], answer: 0,
      why: 'An impaled object may be plugging a hole in the heart or a vessel. Leave it in, stabilize it so it cannot move, and let the surgeon remove it in the OR.' },
    { tag: 'Commotio cordis', plan: [TP.ctrauma, TP.dys, TP.rhythm],
      q: 'A 16-year-old pitcher is struck in the chest by a line drive and collapses. He is pulseless and gasping. What should the nurse do FIRST?',
      options: ['Start CPR and apply the AED as soon as one arrives', 'Place him in the recovery position and watch his breathing until help arrives', 'Check the chest wall for a fracture before any compressions', 'Obtain a 12-lead ECG to look for an injury pattern'], answer: 0,
      why: 'A blow over the heart during the T-wave upstroke can trigger VF (commotio cordis). Gasping is not normal breathing. Survival depends on immediate CPR and early defibrillation.' },
    { type: 'sata', tag: 'Aortic injury', plan: [TP.ctrauma, TP.aortic, TP.hemo],
      q: 'After a high-speed frontal crash, which findings suggest a blunt traumatic aortic injury? Select all that apply.',
      options: ['Widened mediastinum on the chest x-ray', 'Higher BP in the arms than in the legs', 'Chest or upper back pain', 'Chest pain that eases when leaning forward', 'Femoral pulses stronger than the radial pulses'], answer: [0, 1, 2],
      why: 'A tear at the isthmus bleeds into the mediastinum (wide on x-ray) and can narrow the lumen past the left subclavian, so the arms read higher than the legs. Pain eased by leaning forward is pericarditis; weak femoral pulses, not strong ones, fit an aortic tear. CT angiography confirms it.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Pasquale M, Fabian TC. Practice management guidelines for trauma from the Eastern Association for the Surgery of Trauma. J Trauma. 1998;44(6):941-956.',
      'Clancy K, Velopulos C, Bilaniuk JW, et al. Screening for blunt cardiac injury: an Eastern Association for the Surgery of Trauma practice management guideline. J Trauma Acute Care Surg. 2012;73(5 Suppl 4):S301-S306.',
      'Seamon MJ, Haut ER, Van Arendonk K, et al. An evidence-based approach to patient selection for emergency department thoracotomy: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2015;79(1):159-173.',
      'Fox N, Schwartz D, Salazar JH, et al. Evaluation and management of blunt traumatic aortic injury: a practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2015;78(1):136-146.',
      'Maron BJ, Estes NAM III. Commotio cordis. N Engl J Med. 2010;362(10):917-927.',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. Chicago, IL: American College of Surgeons; 2025.',
      'Isselbacher EM, Preventza O, Hamilton Black J III, et al. 2022 ACC/AHA guideline for the diagnosis and management of aortic disease: a report of the American Heart Association/American College of Cardiology Joint Committee on Clinical Practice Guidelines. Circulation. 2022;146(24):e334-e482.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Blunt cardiac injury screening follows the EAST guideline (ECG for all; ECG + troponin I both normal rules it out; a new ECG abnormality means admission for continuous monitoring, typically 24–48 h as in the 1998 EAST guideline). Emergency thoracotomy selection follows EAST 2015; aortic injury follows EAST 2015 and the 2022 ACC/AHA aortic guideline (TEVAR preferred). Resuscitation targets and transfusion ratios vary by trauma center protocol. Verify against current editions and local protocols.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
