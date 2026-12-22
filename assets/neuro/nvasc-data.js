/*
 * Neurovascular abnormalities — QUICK-format lesson (Neurological 2k, test plan I.D.2k). Page data for ShockUI + NgtUI ngdecide
 * + CardioUI spot + IcpUI icpick + NsurgUI (assets/neuro/nsurg.js: nspic vessel, fix).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search summary only, [T] = common teaching, no source opened.
 *  - Aneurysm care after a bleed (nimodipine, BP, spasm days): live Stroke lesson, linked, not repeated.
 *  - AVM: never bled = about 1.4% a year (MARS 2025, 11,339 person-years); older reviews say 2-4% [S]. Page: "about 1-4% a year".
 *  - Bleeding or swelling after an AVM is closed: neighbor vessels cannot tighten; BP kept low-normal; Chyatte 1997, series of 35: 2 cases, better by day 3-4, one came back on day 8 when BP control was relaxed [S]. No agreed number.
 *  - Dural fistula: whoosh in the ear in time with the pulse, red swollen eye if near the eye; back-flow into brain veins = bleeding risk (75 untreated: 13% a year); treated by glue, surgery or radiation: StatPearls, hospital pages, series [S].
 *  - Cavernoma: slow flow, low pressure; seizures 50%, bleed 25%; not seen on an angiogram: StatPearls NBK538144 and reviews [S].
 *  - Dissection: headache, neck pain, partial Horner; antithrombotic choice individual, at least 3-6 months; thrombolysis reasonable if eligible: AHA statement 2024 (Yaghi) [S].
 *  - Venous sinus clot: therapeutic heparin, ALSO with a brain bleed at the start, strong recommendation; low molecular weight heparin preferred; 43% (34 of 79) in the trials had a bleed at the start, new bleeds only in the placebo group: ESO guideline 2017 [F]. Later warfarin or a DOAC: AHA 2024 [S]. Pregnancy, the weeks after birth and birth-control pills as risks: AHA 2024 [S]; cancer [T].
 *  - Moyamoya: keep BP, CO2 and volume normal; avoid low BP, over-breathing, dehydration; mostly expert opinion: anesthesia reviews [S].
 *  - Coil against clip: retreatment 16.4% against 4.6% at 6 years (BRAT) [S].
 *  - Flow diverter: aspirin plus a second platelet drug, about 6 months or more, no standard plan: multicenter studies [S].
 *  - After the angiogram (groin: leg straight, HOB 30 or less, bed rest about 2 h with a device, 4-6 h by hand; checks every 15 min x 4 first; back pain + low BP; wrist band; kidneys): as in the live Cardiac catheterization page.
 *  - Family: two or more first-degree relatives, about 11% have an aneurysm at screening; polycystic kidney disease: guidance differs, often if family history: reviews [S].
 * PATIENTS (fictional): five in the game, one each in the questions.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', ST = 'stroke.html#sah', CATH = '../cardiovascular/cardiac-catheterization.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2k. Neurovascular abnormalities' }],
    end: 'Done with neurovascular abnormalities?',
    next: { pre: 'Next', label: 'Space-occupying lesions', href: 'space-occupying-lesions.html' },
    endLinks: [{ label: 'Burst aneurysm (SAH) care', href: ST, icon: 'brain' }]
  };
  D.page = {
    title: 'Neurovascular abnormalities',
    lead: 'A weak wall, a tangle, a tear or a clot. Each one wants a different BP.',
    eyebrow: 'CCRN test plan · Neurological 2k',
    format: { type: 'quick', min: 8 },
    hero: ['#3a0b16', '#8f1f35', '#7f9cf5'],
    chips: ['Neuro check first', 'Vein clot = heparin', 'Never skip the stent pills'],
    sections: [
      { id: 'map', nav: 'The map', title: 'Key picture: what is wrong with the vessel?', components: ['nspic@map'] },
      { id: 'fix', nav: 'The fix', title: 'How it gets closed', components: ['nspic@fix'] },
      { id: 'after', nav: 'After', title: 'Back from the angiogram', components: ['icpick@after'] },
      { id: 'game', nav: 'Game', title: 'What is it?', components: ['spot'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.map = { art: 'vessel', items: [
    { id: 'an', label: 'Aneurysm', sev: 'critical', rows: [['warn', 'A weak bubble', 'often silent until it bursts: <b>worst headache ever.</b> New droopy lid + big pupil: it may be growing, call now.'], ['book', 'Once it bursts', 'see <a href="' + ST + '">SAH care</a>.', 'do']] },
    { id: 'avm', label: 'AVM', sev: 'severe', rows: [['warn', 'A tangle', 'arteries run straight into veins. Seizure or bleed, often young. About 1–4% bleed a year.'], ['gauge', 'Do', 'BP as ordered, seizure plan.', 'do']] },
    { id: 'fist', label: 'Fistula', sev: 'severe', rows: [['nsear', 'Short circuit in the lining', '<b>a whoosh in the ear with each heartbeat.</b> Red, swollen eye if it is near the eye.'], ['warn', 'Danger', 'blood backs up into brain veins: it can bleed.']] },
    { id: 'cav', label: 'Cavernoma', sev: 'moderate', rows: [['warn', 'A small berry', 'slow flow, low pressure. <b>Seizures</b>, small bleeds.'], ['icscan', 'Tip', 'shows on MRI, not on an angiogram.']] },
    { id: 'diss', label: 'Dissection', sev: 'critical', rows: [['warn', 'A torn neck artery', '<b>neck pain + small pupil + droopy lid.</b> After a jolt, or from nothing.'], ['phone', 'Do', 'it throws clots: stroke checks. Aspirin or a blood thinner, for months.', 'do']] },
    { id: 'sinus', label: 'Vein clot', sev: 'critical', rows: [['clot', 'Drain is plugged', 'headache for days, seizure, blurry vision. Think pregnancy, new baby, birth-control pills, cancer.'], ['syringe', 'Yes, heparin', '<b>even if some brain has bled</b>, per order. It stops the clot growing.', 'do']] },
    { id: 'moya', label: 'Moyamoya', sev: 'severe', rows: [['warn', 'Main pipes shrink', 'thin “smoke” vessels take over. Strokes, TIAs, bleeds.'], ['gauge', 'Do', '<b>never dry, never low BP, no over-breathing.</b> Calm, treat pain.', 'do']] }
  ] };

  D.fix = { art: 'fix', cols: 4, items: [
    { id: 'coil', label: 'Coil', sev: 'info', rows: [['check', 'Good', 'no open surgery. Can loosen: <b>needs scans for years.</b>'], ['eye', 'Watch', 'neuro, groin or wrist.', 'do']] },
    { id: 'clip', label: 'Clip', sev: 'info', rows: [['check', 'Good', 'lasts, fewer repeats. But a craniotomy.'], ['eye', 'Watch', 'see <a href="neurosurgery.html">Neurosurgery</a>.', 'do']] },
    { id: 'flow', label: 'Mesh', sev: 'severe', rows: [['nspill', 'Flow diverter', '<b>aspirin + a second platelet drug</b>, often 6 months or more.'], ['icban', 'Never skip', 'a missed dose can clot it: stroke. NPO, tube, surgery? Call.', 'nv']] },
    { id: 'glue', label: 'Glue', sev: 'severe', rows: [['drop', 'Embolization', 'for AVMs and fistulas. Often in stages, before surgery.'], ['eye', 'Watch', 'new deficit or headache: bleed or stroke. Call.', 'do']] }
  ] };

  D.after = { cols: 3, items: [
    { label: 'Brain', icon: 'brain', sev: 'critical', rows: [['clock', 'First', '<b>neuro check with every site check</b>: every 15 min × 4, then per order.'], ['phone', 'Any change', 'weak, no words, worse headache: call now, CT.', 'nv']] },
    { label: 'Groin', icon: 'nsleg', sev: 'severe', rows: [['bed', 'Leg straight', 'HOB 30° or less. Bed rest about 2 h with a closure device, 4–6 h by hand. Foot pulses.'], ['warn', 'Back pain + low BP', '<b>hidden bleed.</b> Flat, press above the site, call.', 'nv']] },
    { label: 'Wrist', icon: 'hand', sev: 'moderate', rows: [['hand', 'Band', 'let air out in steps, per protocol. Color, warmth, feeling.'], ['phone', 'Call', 'numb, dusky hand or a hard, painful forearm.', 'nv']] },
    { label: 'Dye', icon: 'glass', sev: 'info', rows: [['drop', 'Kidneys', 'urine, creatinine if at risk. Fluids as ordered.'], ['book', 'More', '<a href="' + CATH + '">Cardiac catheterization</a>: same site rules.']] },
    { label: 'AVM closed', icon: 'gauge', sev: 'critical', rows: [['warn', 'Breakthrough', 'normal BP is now too much for the vessels next door: <b>swelling, bleeding.</b>'], ['gauge', 'Do', 'strict BP limit as ordered, for days. Headache, seizure, weak: call.', 'do']] },
    { label: 'Family', icon: 'user', sev: 'info', rows: [['nstree', 'Ask', '<b>two or more close relatives</b> with an aneurysm, or polycystic kidneys? The doctor may offer a scan.'], ['check', 'Teach', 'stop smoking, treat BP.', 'do']] }
  ], note: 'Coiled after a bleed? BP goals and nimodipine: <a href="' + ST + '">Stroke lesson</a>.' };

  D.spot = {
    title: 'Read the clues', cols: 2,
    labels: { it: '', next: 'Next patient', perfect: 'perfect. You read all five.', retry: 'right. Play again to lock it in.', done: 'See my score' },
    options: [{ id: 'an', label: 'Aneurysm' }, { id: 'di', label: 'Dissection' }, { id: 'vc', label: 'Vein clot' }, { id: 'fi', label: 'Fistula' }],
    cases: [
      { clues: ['Ms. E, 29, gave birth 9 days ago', 'Headache for 5 days, blurry vision', 'Seizure today'], answer: 'vc', why: 'CT or MRI of the veins. Then heparin per order, even with a small bleed.' },
      { clues: ['Mr. Y, 41, neck pain since yoga', 'Left lid droops, left pupil small', 'Right hand clumsy for 10 minutes'], answer: 'di', why: 'Torn carotid that throws clots. Stroke alert, scan of the neck arteries.' },
      { clues: ['Ms. N, 57: headache behind the eye', 'Right lid droops, right pupil BIG', 'The eye points down and out'], answer: 'an', why: 'A growing aneurysm presses on the nerve. It can burst: call now.' },
      { clues: ['Mr. F, 63: “I hear my heart in my ear”', 'Whoosh for 4 months', 'Eye red and swollen'], answer: 'fi', why: 'A dural fistula. Needs an angiogram: is blood backing up into the brain?' },
      { clues: ['Mr. S, 50: headache like thunder', 'Vomits, stiff neck', 'His mother and brother had the same'], answer: 'an', why: 'Burst aneurysm until a CT says no. Two relatives: the family needs advice too.' }
    ]
  };

  var TP = { nv: 'Neurovascular abnormalities', endo: 'neuroendovascular interventions (e.g., coiling, thrombectomy)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['k. ' + TP.nv] }, { label: 'Nursing actions', icon: 'check', items: [TP.endo] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Vein clot', plan: [TP.nv], q: 'Ms. I has a clot in a brain vein. CT shows a small bleed next to it. The team orders a heparin drip. What should the nurse do?',
      options: ['Refuse it: heparin is unsafe with any bleed', 'Give half the rate until the bleed is gone', 'Give it per protocol with close neuro checks', 'Swap it for aspirin until the next CT scan'], answer: 2, why: 'The blood leaks because the drain is blocked. Guidelines recommend full heparin even with a bleed at the start. High alert: double check, watch the exam.' },
    { tag: 'After coiling', plan: [TP.nv, TP.endo, TP.emerg], q: 'Mr. O came back 2 hours ago after coiling through the groin. The groin is soft. He has new back pain, BP 88/50 and HR 118. What does the nurse suspect?',
      options: ['Bleeding behind the belly', 'A new bleed in the brain', 'A stiff back from bed rest', 'A late reaction to the dye'], answer: 0, why: 'Back pain, low BP and a fast pulse with a soft groin: blood is hiding behind the belly. Flat, press above the site, rapid response.' },
    { tag: 'AVM', plan: [TP.nv, TP.emerg], q: 'Ms. U had an AVM removed this morning. The ordered top BP is 120. It is now 146 and she says her headache is new. Why does this matter so much?',
      options: ['High BP can loosen the skin staples', 'High BP can make the kidneys leak dye', 'Vessels next door may be in spasm now', 'Vessels next door can’t handle the flow'], answer: 3, why: 'For years they were wide open. Now they get full pressure and can swell or bleed, even at a BP that is normal for others. Treat per order and call: she needs a check and likely a CT.' },
    { tag: 'Mesh stent', plan: [TP.nv, TP.endo], q: 'Mr. D got a flow diverter 3 weeks ago. He is NPO for a belly procedure, and his aspirin and clopidogrel are due. What is best?',
      options: ['Skip both until he can eat again', 'Call the stent team before any dose is missed', 'Give both and tell no one about the procedure', 'Give a double dose the next morning'], answer: 1, why: 'The mesh can clot when the drugs stop, and that means a stroke. The procedure team worries about bleeding. The two teams must decide together, before the dose is late.' },
    { tag: 'Moyamoya', plan: [TP.nv], q: 'A patient with moyamoya is in pain, breathing 34 a minute, with BP 96/54 (usual 138/80). Why is this dangerous for the brain?',
      options: ['Low BP and low CO₂ cut the blood flow', 'Fast breathing raises the CO₂ too much', 'Pain makes the thin vessels grow faster', 'Low BP lets the smoke vessels fill up'], answer: 0, why: 'The brain lives on thin side roads. Low BP and over-breathing both cut the flow. Report it, treat the pain, give fluids as ordered.' }
  ];
  D.refs = {
    list: [
      'Ferro JM, et al. European Stroke Organization guideline for the diagnosis and treatment of cerebral venous thrombosis. Eur Stroke J. 2017;2(3):195-221. doi:10.1177/2396987317719364',
      'Saposnik G, et al. Diagnosis and management of cerebral venous thrombosis: a scientific statement from the American Heart Association. Stroke. 2024;55(3):e77-e90. doi:10.1161/STR.0000000000000456',
      'Yaghi S, et al. Treatment and outcomes of cervical artery dissection in adults: a scientific statement from the American Heart Association. Stroke. 2024;55(3):e91-e106. doi:10.1161/STR.0000000000000457',
      'Kim H, et al. Risk of future hemorrhage from unruptured brain arteriovenous malformations: the Multicenter Arteriovenous Malformation Research Study (MARS). JAMA Neurol. 2025;82(12):1274-1281. doi:10.1001/jamaneurol.2025.3581',
      'Chyatte D. Normal pressure perfusion breakthrough after resection of arteriovenous malformation. J Stroke Cerebrovasc Dis. 1997;6(3):130-136.',
      'Cerebral cavernous malformations. StatPearls. NBK538144.',
      'Vranic JE, et al. The impact of dual antiplatelet therapy duration on unruptured aneurysm occlusion after flow diversion: a multicenter study. J Comput Assist Tomogr. 2023;47(5):753-758. doi:10.1097/RCT.0000000000001457',
      'Spetzler RF, McDougall CG, Zabramski JM, et al. The Barrow Ruptured Aneurysm Trial: 6-year results. J Neurosurg. 2015;123(3):609-617. doi:10.3171/2014.9.JNS141749',
      'Rinkel GJ, Ruigrok YM. Preventive screening for intracranial aneurysms. Int J Stroke. 2022;17(1):30-36. doi:10.1177/17474930211024584',
      'Update on the anesthesia management in adult patients with moyamoya disease. Curr Opin Anaesthesiol. 2024;37(5):439-445. doi:10.1097/ACO.0000000000001411',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2017 European vein-clot guideline was read in full; the rest as abstracts or search extracts. AVM bleeding rates differ (1.4% in new data, 2–4% in older reviews). No BP number is agreed after AVM surgery, and no fixed time for the mesh-stent drugs. Moyamoya advice is expert opinion. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
