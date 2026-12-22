/*
 * Space-occupying lesions — QUICK-format lesson (Neurological 2m, test plan I.D.2m). Page data for ShockUI + NgtUI ngdecide
 * + IcpUI icpick + NsurgUI (assets/neuro/nsurg.js: nspic mass).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search summary only, [T] = common teaching, no source opened.
 *  - Signs by place: Merck / MSD Manual table, tumor center pages [S]. Sun-down details and "same-side clumsy" [T].
 *  - Morning headache: about one third have night or morning headache; the classic pattern is uncommon; tension-type is most common: reviews of the 111-patient study [S].
 *  - Dexamethasone: 10 mg IV, then 4 mg every 6 h until swelling signs settle: US product label [S] (label says IM for the repeat doses; page says "per order"). Milder signs 4-8 mg a day, severe 16 mg a day or more: brain metastasis guideline 2010 [S]. Lower doses worked as well with less harm in two trials [S]. Taper over 2 weeks or longer if symptoms: guideline [S].
 *    Harms: high glucose, stomach bleeding, no sleep, weak thighs, infection: cancer center leaflet, reviews [S]. Stomach protection: order differs [T]. "Works in hours to days", infection without fever [T].
 *  - Not for head injury: 10,008 adults, deaths at 2 weeks 21.1% against 17.9% with the steroid methylprednisolone: CRASH 2004 [S]. Brain Trauma Foundation, 4th ed.: steroids not recommended [S].
 *  - Suspected brain lymphoma: hold steroids until the biopsy if the patient is stable: reviews [S].
 *  - Abscess: steroid for severe swelling or herniation (strong, low evidence); antibiotics may wait for the needle sample if not severely ill and surgery is within about 24 h; no routine seizure drug: ESCMID 2024 [S]. Seizure at the start 25-35%; no LP; fever can be absent: Merck / MSD Manual, StatPearls [S].
 *  - Colloid cyst: sudden block, sudden death, EVD can save: StatPearls NBK470314 [S]. No LP with a mass or block: as in the live Hydrocephalus lesson.
 *  - Slow bleed (chronic subdural): weeks after a small fall [T].
 *  - Seizure drug only after a seizure: SNO / EANO 2021, Level A; around surgery, not enough evidence [S].
 *  - Clot prevention: boots, low-dose heparin often from about 24 h after surgery: reviews [S]. "Only with the surgeon's OK" [T].
 *  - Biopsy: 45 of 1,500 had trouble (3.0%), about half in the first hour, three quarters within 6 h: Mathon 2022 [S].
 *  - Pituitary bleed: hydrocortisone 100-200 mg IV first, daily vision checks: UK / Society for Endocrinology guidance 2016 [S].
 *  - Mannitol and hypertonic saline: live ICP and EVD care page.
 * PATIENTS (fictional): five in the game, one each in the questions.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', EVD = '../skills/icp-evd-care.html', AI = '../endocrine/adrenal-insufficiency.html', HY = 'hydrocephalus.html', HYG = '../endocrine/hyperglycemia.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2m. Space-occupying lesions' }],
    end: 'Done with space-occupying lesions?',
    next: { pre: 'Next', label: 'Neurological list', href: LIST },
    endLinks: [{ label: 'Skill: ICP and EVD care', href: EVD, icon: 'drop' }]
  };
  D.page = {
    title: 'Space-occupying lesions (e.g., brain tumors, cysts)',
    lead: 'The skull is a closed box. A mass takes room, then swelling takes the rest.',
    eyebrow: 'CCRN test plan · Neurological 2m',
    format: { type: 'quick', min: 8 },
    hero: ['#1f1c3d', '#4a3f8f', '#ffe066'],
    chips: ['Mass = no LP', 'Steroid: tumor yes, injury no', 'Never stop it suddenly'],
    sections: [
      { id: 'map', nav: 'Where', title: 'Key picture: where does it sit?', components: ['nspic@map'] },
      { id: 'what', nav: 'What', title: 'What is taking the room?', components: ['icpick@what'] },
      { id: 'dex', nav: 'Steroid', title: 'Dexamethasone: shrink the swelling', components: ['icpick@dex'] },
      { id: 'care', nav: 'Care', title: 'What you do', components: ['icpick@care'] },
      { id: 'game', nav: 'Game', title: 'Steroid ordered: give or ask?', components: ['ngdecide'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.map = { art: 'mass', items: [
    { id: 'front', label: 'Frontal', sev: 'severe', rows: [['user', 'See', '<b>“He’s not himself”:</b> flat, rude, no drive. Weak other side. Few words (left side).'], ['hand', 'Do', 'fall plan. Short, simple steps.', 'do']] },
    { id: 'temp', label: 'Temporal', sev: 'severe', rows: [['bolt', 'See', '<b>seizures:</b> odd smell, staring, lip smacking. Lost words, bad memory.'], ['hand', 'Do', 'seizure precautions.', 'do']] },
    { id: 'par', label: 'Parietal', sev: 'moderate', rows: [['hand', 'See', '<b>ignores one side</b>, numb, can’t dress or find the way.'], ['bed', 'Do', 'check that arm: is it under him? Call light on the good side.', 'do']] },
    { id: 'occ', label: 'Occipital', sev: 'moderate', rows: [['eye', 'See', '<b>half the view is gone</b> in both eyes. Bumps into things.'], ['hand', 'Do', 'tray and phone on the side he sees.', 'do']] },
    { id: 'cereb', label: 'Cerebellum', sev: 'critical', rows: [['legs', 'See', '<b>drunk walk</b>, clumsy hand on the same side, vomiting.'], ['phone', 'Danger', 'blocks the CSF fast. Sleepier = CT now.', 'nv']] },
    { id: 'stem', label: 'Brainstem', sev: 'critical', rows: [['lungs', 'See', 'double vision, crooked face, <b>choking, odd breathing</b>.'], ['phone', 'Do', 'NPO, suction, airway close by.', 'do']] },
    { id: 'pit', label: 'Pituitary', sev: 'severe', rows: [['eye', 'See', '<b>loses both outer sides of the view.</b> Hormones too high or too low.'], ['phone', 'Vision worse', 'call now. It can bleed: see below.', 'nv']] }
  ] };

  D.what = { cols: 3, items: [
    { label: 'Tumor', icon: 'brain', sev: 'severe', rows: [['brain', 'Starts here', 'slow or fast. Seizure, headache, weak side over weeks.'], ['syringe', 'Next', 'MRI, biopsy or surgery.']] },
    { label: 'Spread', icon: 'target', sev: 'severe', rows: [['target', 'Metastasis', '<b>lung, breast, melanoma, kidney.</b> Often several, with a lot of swelling. Some bleed.']] },
    { label: 'Abscess', icon: 'virus', sev: 'critical', rows: [['virus', 'Pus', 'teeth, ears, sinuses, heart valve. <b>Fever can be missing.</b> Seizures are common.'], ['clock', 'Ask', 'needle sample or antibiotics first? Very sick: don’t wait.', 'do']] },
    { label: 'Colloid cyst', icon: 'droplets', sev: 'critical', rows: [['warn', 'A plug', 'small, but it can shut the CSF path <b>in minutes: collapse.</b>'], ['phone', 'Do', 'bad headache or sleepy = call. EVD. See <a href="' + HY + '">Hydrocephalus</a>.', 'do']] },
    { label: 'Slow bleed', icon: 'blood', sev: 'severe', rows: [['clock', 'Old subdural', 'weeks after a small fall. Older, on a blood thinner. <b>Looks like stroke or dementia.</b>'], ['search', 'Ask', '“Any fall in the last months?”', 'do']] },
    { label: 'Pituitary bleed', icon: 'eye', sev: 'critical', rows: [['warn', 'Apoplexy', 'thunder headache, vision loss, droopy lid, <b>low BP, low glucose</b>.'], ['syringe', 'First', '<b>hydrocortisone</b>, often 100–200 mg IV, per order. Then the eye and surgery teams.', 'do']] }
  ] };

  D.dex = { cols: 4, items: [
    { label: 'Give', icon: 'syringe', sev: 'normal', rows: [['syringe', 'Typical, big swelling', '<b>10 mg IV, then 4 mg every 6 hours</b>, per order. Milder: often 4–8 mg a day.'], ['clock', 'Works', 'in hours to days. Crashing now? <a href="' + EVD + '">Mannitol or hypertonic saline</a>.']] },
    { label: 'Not for', icon: 'icban', sev: 'critical', rows: [['icban', 'Head injury', '<b>more deaths</b> in a trial of 10,000 patients.', 'nv'], ['phone', 'Possible lymphoma', 'ask before the biopsy: it can melt the proof away.', 'do']] },
    { label: 'Watch', icon: 'glass', sev: 'severe', rows: [['glass', 'Glucose', 'check even without diabetes: <a href="' + HYG + '">Hyperglycemia</a>.'], ['warn', 'Also', 'stomach bleeding (ask about a PPI), infection without fever, no sleep, wild mood, weak thighs.']] },
    { label: 'Taper', icon: 'clock', sev: 'critical', rows: [['icban', 'Never stop suddenly', 'the swelling comes back, and the adrenals are asleep: <b>low BP</b>.', 'nv'], ['book', 'See', '<a href="' + AI + '">Adrenal insufficiency</a>.']] }
  ] };

  D.care = { cols: 3, items: [
    { label: 'Headache', icon: 'warn', sev: 'severe', rows: [['clock', 'Red flags', 'worse in the morning, lying down, coughing, with vomiting. <b>But most tumor headaches look ordinary.</b>'], ['phone', 'Plus sleepy', 'call now, CT.', 'nv']] },
    { label: 'No LP', icon: 'icban', sev: 'critical', rows: [['icban', 'With a mass', 'taking CSF from below can pull the brain down.', 'nv'], ['bed', 'Do', 'HOB 30°, neck straight, no straining. <a href="' + EVD + '">ICP care</a>.', 'do']] },
    { label: 'Seizure', icon: 'bolt', sev: 'severe', rows: [['nspill', 'Drug', 'if he <b>had</b> a seizure. Not for everyone with a tumor.'], ['clock', 'Do', 'never late with a dose. NPO? Ask for IV.', 'do']] },
    { label: 'Leg clots', icon: 'clot', sev: 'severe', rows: [['legs', 'High risk', 'boots on, walk early.'], ['syringe', 'Heparin', 'often about 24 h after surgery, <b>only with the surgeon’s OK</b>.', 'do']] },
    { label: 'Biopsy', icon: 'target', sev: 'critical', rows: [['blood', 'It can bleed', 'most trouble shows <b>within 6 hours</b>, half in the first.'], ['phone', 'Do', 'small hole, full neuro checks. New deficit = CT.', 'do']] },
    { label: 'Talk', icon: 'ictalk', sev: 'info', rows: [['ictalk', 'Early', '“What matters most to you?” while he can still answer.'], ['user', 'Palliative team', 'helps with symptoms <b>beside</b> treatment. It is not giving up.', 'do']] }
  ] };

  D.ngdecide = {
    title: 'Does this order fit?', a: { label: 'Fits: give it', icon: 'check' }, b: { label: 'Ask first', icon: 'phone' },
    items: [
      { cue: '<b>Ms. R,</b> lung cancer, two brain metastases with big swelling, sleepy. Dexamethasone 10 mg IV.', ans: 'a', why: 'This is what it is for. Baseline glucose, then check it often.' },
      { cue: '<b>Mr. K,</b> fell off a ladder, bruised and swollen brain. Dexamethasone 10 mg IV.', ans: 'b', why: 'Head injury: steroids raised deaths. Question it.' },
      { cue: '<b>Mr. A,</b> on 16 mg a day for 3 weeks. New order: stop dexamethasone today.', ans: 'b', why: 'No sudden stop. Ask for a taper.' },
      { cue: '<b>Ms. Y,</b> new mass, “lymphoma?”, biopsy tomorrow, GCS 15. Dexamethasone 4 mg every 6 h.', ans: 'b', why: 'It can hide the diagnosis. She is stable: ask if it can wait.' },
      { cue: '<b>Mr. Q,</b> brain abscess, antibiotics running, swelling with a shift, very sleepy. Dexamethasone IV.', ans: 'a', why: 'Guidelines allow it for severe swelling. Without that, no.' }
    ],
    done: 'Tumor swelling: yes. Head injury: no. Sudden stop: never.'
  };

  var TP = { sol: 'Space-occupying lesions (e.g., brain tumors, cysts)', surg: 'neurosurgical procedures (e.g., craniotomy, craniectomy, clipping)', sz: 'seizure precautions', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['m. ' + TP.sol] }, { label: 'Nursing actions', icon: 'check', items: [TP.sz] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Sudden block', plan: [TP.sol, TP.emerg], q: 'Ms. M has a small colloid cyst and waits for surgery. She has a sudden bad headache, vomits, and now opens her eyes only to pain. What should the nurse prepare for?',
      options: ['A lumbar puncture to lower the pressure', 'An EVD to drain fluid from above the block', 'A dose of dexamethasone, then a recheck', 'An EEG to look for a hidden seizure'], answer: 1, why: 'The cyst plugged the CSF path. Pressure rises in minutes. Airway, call, CT, EVD. An LP could pull the brain down.' },
    { tag: 'Pituitary bleed', plan: [TP.sol, TP.emerg], q: 'Mr. Z has a known pituitary tumor. He has a thunder headache, new vision loss and BP 84/48. Glucose is 68. Which ordered drug is the most urgent?',
      options: ['Hydrocortisone 100 mg IV', 'Levetiracetam 1,000 mg IV', 'Mannitol 50 g IV', 'Levothyroxine 100 mcg IV'], answer: 0, why: 'He bled into the gland that calls for cortisol. Without it, BP and glucose crash. Steroid first, with fluids, then the eye and surgery teams.' },
    { tag: 'Steroid', plan: [TP.sol], q: 'Mr. H takes dexamethasone 4 mg every 6 hours for a brain tumor. He has no diabetes. Which finding should the nurse report first?',
      options: ['He slept 4 hours last night', 'He is hungry between meals', 'His stool is black and sticky', 'His face looks a little rounder'], answer: 2, why: 'Black, sticky stool can be a stomach bleed. Poor sleep, hunger and a round face are common with steroids. Tell the team about them, but they can wait.' },
    { tag: 'Biopsy', plan: [TP.sol, TP.surg], q: 'Ms. G had a needle biopsy of a brain mass 90 minutes ago. The hole is dry. She now can’t find words. What is the best action?',
      options: ['Wait: speech is often slow after anesthesia', 'Give her a letter board and recheck at noon', 'Put pressure on the small biopsy wound', 'Call now: she may be bleeding inside'], answer: 3, why: 'A dry hole says nothing about the inside. Most trouble after a biopsy shows in the first 6 hours. New deficit = CT now.' },
    { tag: 'Where?', plan: [TP.sol], q: 'Mr. V has a mass in the right parietal lobe. Which finding fits best?',
      options: ['He walks as if he were drunk', 'He leaves food on the left side', 'He chokes on sips of water', 'He smells burnt rubber, then stares'], answer: 1, why: 'The right parietal lobe looks after the left side of the world. Drunk walk: cerebellum. Choking: brainstem. Odd smell and staring: temporal lobe.' }
  ];
  D.refs = {
    list: [
      'Dexamethasone sodium phosphate injection. US prescribing information. DailyMed.',
      'Ryken TC, et al. The role of steroids in the management of brain metastases: a systematic review and evidence-based clinical practice guideline. J Neurooncol. 2010. PMCID PMC2808527.',
      'Effect of intravenous corticosteroids on death within 14 days in 10,008 adults with clinically significant head injury (MRC CRASH trial). Lancet. 2004. PMID 15474134.',
      'Brain Trauma Foundation. Guidelines for the management of severe traumatic brain injury. 4th ed. braintrauma.org',
      'Walbert T, et al. SNO and EANO practice guideline update: anticonvulsant prophylaxis in patients with newly diagnosed brain tumors. Neuro Oncol. 2021. PMCID PMC8563323.',
      'Bodilsen J, et al. European Society of Clinical Microbiology and Infectious Diseases guidelines on diagnosis and treatment of brain abscess in children and adults. Clin Microbiol Infect. 2024;30(1):66-89.',
      'Mathon B, et al. Severity, timeline, and management of complications after stereotactic brain biopsy. J Neurosurg. 2022;136(3):867-876. doi:10.3171/2021.3.JNS21134',
      'Society for Endocrinology endocrine emergency guidance: emergency management of pituitary apoplexy in adult patients. Endocr Connect. 2016.',
      'Colloid brain cyst. StatPearls. NBK470314.',
      'Common localizing manifestations of primary brain tumors. Merck Manual Professional Version.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts, label extracts and search extracts only, no full text. Steroid doses differ: 10 mg then 4 mg every 6 hours is the label dose; for milder signs a guideline uses 4–8 mg a day. Seizure drugs around surgery: evidence is thin, teams differ. The head-injury trial used methylprednisolone. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
