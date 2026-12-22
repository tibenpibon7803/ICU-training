/*
 * Hydrocephalus — QUICK-format lesson (Neurological 2e, test plan I.D.2e). Page data for ShockUI + CardioUI spot + NgtUI ngtabs
 * (assets/skills/ngt.js) + IcpUI icpick (assets/skills/icp.js) + HydroUI (assets/neuro/hydro.js: hyriver, hysigns, hyshunt).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search summary only, [T] = common teaching, no source opened.
 *  - CSF: about 450-700 mL made a day: Vieira 2022 [F]; about 500 mL a day, about 150 mL in the system: StatPearls NBK519007 [S]. Page: "about 500 mL a day".
 *  - Obstructive = block inside the ventricles; communicating = poor uptake, often after a bleed or infection: StatPearls NBK560875 [S].
 *  - Normal pressure hydrocephalus: walking first and improves most, then thinking and urine; pressure can read normal: StatPearls NBK542247 [S].
 *    PENS trial 2025, 99 patients: an open shunt gave faster walking at 3 months; falls 25% against 46%: abstract [S].
 *  - Upgaze trouble / sunset eyes from pressure on the top of the brainstem; sixth nerve = classic false localizing sign (J Neurol Neurosurg Psychiatry 2003;74:415) [S]. Sleepiness first, order of the face steps, and "call now" for a new eye change: [T].
 *  - Shunt trouble: headache, sleepy, vomiting, personality change; a normal CT does not rule it out (about one third): review PMC7053664 [S]. Belly pain with infection [T].
 *    Patients should not pump the valve: Hydrocephalus Association page [S]. Overdrainage: headache worse upright, better lying; subdural: device leaflets [S].
 *    MRI changed the setting in 56.7% of 210 exposures of valves without a lock; locking valves resist: Acta Neurochir (Wien) 2022;164:495-498, PubMed 34787715 [S].
 *  - Lumbar puncture with a mass or a blocked path: herniation risk, CT first: StatPearls and hospital guidance [S].
 *  - After aneurysm bleeding: about 20-30% get early hydrocephalus, most within 48 h; some improve on their own, a comatose patient needs prompt drainage: NICE NG228 evidence review [S].
 * PATIENTS (fictional): five in the game, one each in the questions.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', EVD = '../skills/icp-evd-care.html', NC = '../skills/neuro-check.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2e. Hydrocephalus' }],
    end: 'Done with hydrocephalus?',
    next: { pre: 'Next', label: 'Neurological list', href: LIST },
    endLinks: [{ label: 'Skill: ICP and EVD care', href: EVD, icon: 'drop' }]
  };
  D.page = {
    title: 'Hydrocephalus',
    lead: 'Too much CSF in the brain. Sleepier is the first alarm.',
    eyebrow: 'CCRN test plan · Neurological 2e',
    format: { type: 'quick', min: 8 },
    hero: ['#0b2545', '#1c4f8a', '#4aa3e0'],
    chips: ['Sleepier = CT', 'No LP with a block', 'Shunt + headache = call'],
    sections: [
      { id: 'river', nav: 'The river', title: 'Key picture: the CSF river', components: ['hyriver'] },
      { id: 'signs', nav: 'Signs', title: 'Sudden or slow?', components: ['ngtabs@signTabs', 'hysigns', 'icpick@slow'] },
      { id: 'shunt', nav: 'Shunt', title: 'The shunt: what can go wrong', components: ['hyshunt'] },
      { id: 'do', nav: 'You do', title: 'Three moments that matter', components: ['icpick@acts'] },
      { id: 'game', nav: 'Game', title: 'Five patients', components: ['spot'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };
  D.signTabs = { tabs: [{ label: 'Sudden: hours', icon: 'bolt', show: ['hysigns'] }, { label: 'Slow: months', icon: 'hywalk', show: ['icpick@slow'] }] };

  D.hyriver = { items: [
    { id: 'flow', label: 'Flowing', sev: 'normal', vents: 'Ventricles: normal', pressure: 'Pressure: normal', rows: [['drop', 'Every day', 'about 500 mL is made, flows around the brain, and goes back into the blood.'], ['hand', 'Tap', 'spot 1 or 2 to block the river.']] },
    { id: 'inside', label: 'Blocked inside', sev: 'critical', vents: 'Big above the block', pressure: 'Pressure: high', rows: [['hyban', 'Obstructive', 'a tumor, clot, cyst or swelling plugs the path. <b>Can kill in hours.</b>'], ['warn', 'Remember', '<b>no lumbar puncture.</b> Pulling from below can drag the brain down.', 'nv']] },
    { id: 'roof', label: 'Drain clogged', sev: 'severe', vents: 'All ventricles big', pressure: 'Pressure: high', rows: [['drop', 'Communicating', 'the path is open, but blood or pus clogs the exit.'], ['list', 'Think', '<b>subarachnoid bleed, meningitis.</b> Days or weeks later too.']] },
    { id: 'nph', label: 'Normal pressure', sev: 'moderate', vents: 'All ventricles big', pressure: 'Pressure: often normal', rows: [['hywalk', 'Older adult', 'slow over months: <b>wobbly, wet, wacky.</b>'], ['check', 'Why care', 'it looks like dementia, but a shunt can help walking.']] }
  ] };

  D.hysigns = { items: [
    { id: 'ok', label: 'Awake', sev: 'normal', rows: [['eye', 'Now', 'learn how he looks today. You need it to see a change.']] },
    { id: 'sleepy', label: 'Sleepy', sev: 'moderate', rows: [['warn', 'First sign', '<b>sleepier, slower, confused.</b> Not “finally resting”.'], ['phone', 'Do', 'wake him, repeat the <a href="' + NC + '">neuro check</a>, call.', 'do']] },
    { id: 'sick', label: 'Vomits', sev: 'moderate', rows: [['bolt', 'Pressure', 'headache, vomiting, blurry vision.'], ['phone', 'Do', 'don’t just give the nausea drug. Neuro check first, then call.', 'do']] },
    { id: 'eyes', label: 'Eyes', sev: 'severe', rows: [['eye', 'Sunset', 'eyes sit low and can’t look up.'], ['eye', 'Sixth nerve', 'one eye turns in, sees double. High pressure alone can do it.'], ['phone', 'Do', '<b>new eye change = call now.</b> Neuro check, get ready for CT.', 'do']] },
    { id: 'late', label: 'Late', sev: 'critical', rows: [['warn', 'Herniation', 'big fixed pupil, BP up, pulse down, odd breathing.'], ['phone', 'Do', 'rapid response, airway, HOB 30°, get ready for an EVD.', 'do']] }
  ] };
  D.slow = { cols: 3, start: 0, items: [
    { label: 'Wobbly', icon: 'hywalk', sev: 'moderate', rows: [['hywalk', 'Walks', 'short steps, wide feet, as if <b>glued to the floor</b>. Usually first, and helped the most.'], ['hand', 'You do', 'fall plan now. Gait belt, clear floor.', 'do']] },
    { label: 'Wet', icon: 'drop', sev: 'moderate', rows: [['drop', 'Bladder', 'has to run, then leaks.'], ['hand', 'You do', 'toilet by the clock. Rushing to the toilet = falls.', 'do']] },
    { label: 'Wacky', icon: 'brain', sev: 'moderate', rows: [['brain', 'Mind', 'slow, forgetful, no drive. Easy to call it “just age”.'], ['list', 'Next', 'the team may drain some CSF to test. <b>Time the walk</b> before and after.']] }
  ] };

  D.hyshunt = { items: [
    { id: 'ok', label: 'Works', sev: 'normal', rows: [['hytube', 'VP shunt', 'drains from the brain to the belly, under the skin.'], ['ictalk', 'Ask', 'Why? When put in, last fixed? Which valve and setting? <b>“Does this feel like the last time it failed?”</b>']] },
    { id: 'block', label: 'Blocked', sev: 'critical', rows: [['warn', 'See', 'headache, vomiting, <b>sleepy</b>, “not himself”.'], ['phone', 'Do', 'call neurosurgery. CT and shunt X-rays. <b>A normal CT does not rule it out.</b>', 'do'], ['hyban', 'Don’t', 'pump the valve, unless neurosurgery orders it.', 'nv']] },
    { id: 'germ', label: 'Infected', sev: 'severe', rows: [['thermo', 'See', 'fever, red or sore skin over the tube, belly pain, stiff neck. Often in the first months.'], ['phone', 'Do', 'call. Only trained staff tap a shunt, sterile. Antibiotics per order.', 'do']] },
    { id: 'over', label: 'Too much', sev: 'severe', rows: [['bed', 'See', 'headache <b>worse sitting up, better lying down</b>.'], ['warn', 'Risk', 'the brain pulls away and veins tear: subdural. New weakness or sleepy = CT now.']] },
    { id: 'mri', label: 'MRI', sev: 'moderate', rows: [['hymag', 'Magnet', 'can <b>change the setting</b> of a programmable valve. Some newer valves lock.'], ['hand', 'Do', 'tell MRI and neurosurgery <b>before</b>. Setting checked <b>after</b>, before he goes home.', 'do']] }
  ] };

  D.acts = { cols: 3, start: 0, items: [
    { label: 'LP ordered', icon: 'syringe', sev: 'critical', rows: [['hyban', 'Stop and ask', 'sleepy, big pupil, weak side, known mass or a block? <b>CT first.</b> LP can cause herniation.', 'nv'], ['check', 'May be right', 'open path, CT seen: LP or a lumbar drain can treat it.']] },
    { label: 'After SAH', icon: 'drop', sev: 'critical', rows: [['clock', 'When', 'about 1 in 4, most in the first 2 days. It can also come later.'], ['phone', 'Do', '<b>sleepier = call, CT now, EVD tray ready.</b> Also check for a new bleed, vasospasm, low Na⁺, seizure.', 'do']] },
    { label: 'EVD in', icon: 'hytube', sev: 'info', rows: [['icdrain', 'Now', 'zero at the ear, chamber as ordered, close it before you move him.'], ['book', 'Learn', '<a href="' + EVD + '">Skill: ICP and EVD care</a>']] }
  ] };

  D.spot = {
    title: 'What is going on?', cols: 1,
    labels: { next: 'Next patient', perfect: 'perfect. You read all five.', retry: 'right. Play again to lock it in.', done: 'See my score' },
    options: [{ id: 'sah', label: 'Clogged after a bleed' }, { id: 'blk', label: 'Shunt is blocked' }, { id: 'inf', label: 'Shunt is infected' }, { id: 'ovr', label: 'Draining too much' }, { id: 'nph', label: 'Normal pressure type' }],
    cases: [
      { clues: ['Ms. R, 52, day 1 after an aneurysm bleed', 'GCS 14 at 20:00, 11 at 23:00', 'No shunt, glucose 118'], answer: 'sah', why: 'Call, CT now, EVD tray ready. The CT also looks for a new bleed.' },
      { clues: ['Mr. T, 24, VP shunt since childhood', 'Headache, vomits, hard to wake', 'No fever. CT read as “no change”'], answer: 'blk', why: 'A normal CT does not clear him. Call neurosurgery.' },
      { clues: ['Ms. L, 35, shunt fixed 5 weeks ago', 'Temp 38.9 °C, belly pain', 'Red, warm line along her neck'], answer: 'inf', why: 'Red skin over the tube with fever. Call; expect a sterile tap and antibiotics.' },
      { clues: ['Mr. G, 70, shunt opened wider last week', 'Bad headache when he sits up', 'Gone when he lies flat'], answer: 'ovr', why: 'Report it. Watch for a subdural: weakness, confusion, sleepy.' },
      { clues: ['Ms. W, 76, more falls over 8 months', 'Feet seem stuck to the floor', 'Leaks urine, slower thinking'], answer: 'nph', why: 'Wobbly, wet, wacky. Fall plan, and ask about a work-up.' }
    ]
  };

  var TP = { hy: 'Hydrocephalus', dev: 'neurologic surgical monitoring devices and drains (e.g., ICP, ventricular drain)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['e. ' + TP.hy] }, { label: 'Nursing actions', icon: 'check', items: [TP.dev] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'After SAH', plan: [TP.hy, TP.emerg], q: 'Mr. A is 20 hours past an aneurysm bleed. He was awake at 02:00. At 04:00 he opens his eyes only to a shoulder squeeze. BP 148/76, glucose 132, pupils equal. What is the best action?',
      options: ['Let him sleep and recheck at 06:00', 'Call now and prepare for a stat CT', 'Give his PRN pain dose early', 'Lay him flat to feed the brain'], answer: 1, why: 'Sleepier in the first two days after a bleed: hydrocephalus or a new bleed until CT shows otherwise. Have the EVD tray ready.' },
    { tag: 'LP danger', plan: [TP.hy], q: 'Ms. C has a headache, vomiting, and trouble looking up. CT shows a mass blocking the fluid path and big ventricles above it. Which order should the nurse question?',
      options: ['Keep the head of the bed at 30°', 'Neuro checks every 15 minutes', 'Neurosurgery to place an EVD', 'Lumbar puncture to lower pressure'], answer: 3, why: 'The path is blocked. Draining from below can pull the brain down. The safe exit is from above: an EVD.' },
    { tag: 'Shunt', plan: [TP.hy, TP.emerg], q: 'Mr. J, 29, has a VP shunt. He has vomited all day and is hard to wake. His mother says, “This is just like the last time it failed.” The CT is read as unchanged. What should the nurse do?',
      options: ['Call neurosurgery: it may still be blocked', 'Tell his mother the shunt is working', 'Press the valve 10 times to clear it', 'Treat it as a stomach virus and give fluids'], answer: 0, why: 'About one in three blocked shunts can have an unchanged CT. The family often knows. Pumping the valve is not a nursing step unless it is ordered.' },
    { tag: 'MRI', plan: [TP.hy], q: 'A patient with a programmable shunt valve is back from an MRI. She feels well. What does the nurse make sure happens before she goes home?',
      options: ['The valve is pressed to test the flow', 'She lies flat for the next 24 hours', 'The valve setting is checked', 'A spinal tap measures her pressure'], answer: 2, why: 'A magnet can change the setting, and she may feel fine at first. Trained staff read it with a special tool or X-ray.' },
    { tag: 'Slow type', plan: [TP.hy], q: 'Mr. N, 78, may have normal pressure hydrocephalus. Which change is most likely to improve after a shunt?',
      options: ['His walking', 'His memory', 'His hearing', 'His headache'], answer: 0, why: 'Walking usually changes first and improves most. Memory helps less often. Headache and hearing loss are not part of the usual three.' }
  ];
  D.refs = {
    list: [
      'Hydrocephalus. StatPearls. NBK560875.', 'Normal pressure hydrocephalus. StatPearls. NBK542247.', 'Physiology, cerebral spinal fluid. StatPearls. NBK519007.',
      'Luciano MG, et al. A randomized trial of shunting for idiopathic normal-pressure hydrocephalus. N Engl J Med. 2025;393(22):2198-2209.',
      'Ventriculoperitoneal shunts in the emergency department: a review. PMC7053664.',
      'Magnetic resonance imaging-related programmable ventriculoperitoneal shunt valve setting changes occur often. Acta Neurochir (Wien). 2022;164(2):495-498. doi:10.1007/s00701-021-05060-2.',
      'National Institute for Health and Care Excellence. Subarachnoid haemorrhage caused by a ruptured aneurysm: diagnosis and management (NG228), evidence review on hydrocephalus.',
      'Vieira TW, Sakamoto VTM, Araujo BR, Dal Pai D, Blatt CR, Caregnato RCA. External ventricular drains: development and evaluation of a nursing clinical practice guideline. Nurs Rep. 2022;12(4):933-944. doi:10.3390/nursrep12040090.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: only the Vieira drain guideline was read in full; the others as abstracts or search extracts. Rates after a bleed differ between studies (about 20–30%). The order of signs is common teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
