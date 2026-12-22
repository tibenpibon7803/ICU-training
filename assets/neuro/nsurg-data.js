/*
 * Neurosurgery — QUICK-format lesson (Neurological 2j, test plan I.D.2j). Page data for ShockUI + NgtUI ngtabs, ngdecide
 * + IcpUI icpick + NsurgUI (assets/neuro/nsurg.js: nspic ops, flap; nsclock).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract or search summary only, [T] = common teaching, no source opened.
 *  - Clot after surgery: 50 of 2,305 patients (2.2%); 44 of the 50 got worse within 6 h, 6 after more than 24 h; posterior fossa and emergency cases need longer watching, so the clot lane runs to the end: Taylor, J Neurosurg 1995;82:48-50 [S].
 *  - BP: no agreed limit. Many teams keep the top number under 160, some under 140; higher BP in hours 3-12 in patients who bled: awake craniotomy study PMC11339099, trial protocol NCT07093151 [S].
 *    A sudden stubborn BP rise can mean pressure in the head: critical care reference site [S].
 *  - Seizure: 23 of 538 elective craniotomies within 24 h (about 4%): older series [S]. Preventive drugs: order differs [S].
 *  - Air under pressure: sleepy, headache, CT; an emergency: case series and reviews [S]. Swelling peak on days 2-3: [T]. The lanes in the clock are a sketch.
 *  - HOB 30 degrees after craniotomy: usual, thin evidence; flat raised ICP in one small study: 2026 study PMC12832652 [S]. Below the tent: sources differ (surgeon's order) [T].
 *  - Burr hole for a chronic subdural: some keep the bed flat at first; drain often 48 h: reviews [S].
 *  - Posterior fossa: swallowing trouble pooled 21.7%: Duan 2024 [S]. Hydrocephalus and CSF leak common: series [S].
 *  - Through the nose: no nose blowing, no straws, sneeze with the mouth open, no bending: hospital leaflets, 2 to 12 weeks [S].
 *    CPAP: D'Ignazio 2021 [F]: not used right after surgery, usual restart 2-4 weeks, one late air leak at 5 weeks. Gravbrot 2020 [S]: 38 patients restarted at a median of 3 weeks, no leaks or air. No agreed date.
 *    Low sodium: lowest around days 5-7, a top reason to come back: 2022 review PMC9272295 (read in part) [S]. No nose tubes: [T] (tube can pass through the repair).
 *  - DI call trigger, over 250-300 mL/h for 2-3 h with SG under 1.005: live Diabetes insipidus lesson [S].
 *  - No bone flap: helmet when up: Swedish study and hospital leaflets [S]. Sign on the bed and not lying on that side: [T], a survey found few units do extra when turning [S].
 *  - Sunken flap: lay flat, fluids, close the CSF drain; mannitol, draining and hyperventilation make it worse; bone put back = cure: Akins 2008 and case series [S].
 *  - Swollen eyelid after a front craniotomy, expected for a few days [T].
 * PATIENTS (fictional): five in the game, one each in the questions.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', EVD = '../skills/icp-evd-care.html', NC = '../skills/neuro-check.html', DI = '../endocrine/diabetes-insipidus.html', SI = '../endocrine/siadh.html';
  D.backnav = {
    back: { label: 'Neurological', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2j. Neurosurgery' }],
    end: 'Done with neurosurgery?',
    next: { pre: 'Next', label: 'Neurovascular abnormalities', href: 'neurovascular-abnormalities.html' },
    endLinks: [{ label: 'Skill: ICP and EVD care', href: EVD, icon: 'drop' }]
  };
  D.page = {
    title: 'Neurosurgery',
    lead: 'He was awake an hour ago. Now he is sleepy. That is your alarm.',
    eyebrow: 'CCRN test plan · Neurological 2j',
    format: { type: 'quick', min: 8 },
    hero: ['#0b2d2b', '#17655f', '#f3c56b'],
    chips: ['Sleepier = CT', 'Clot: first 6 hours', 'No bone = no pressure'],
    sections: [
      { id: 'ops', nav: 'The cut', title: 'Key picture: which operation?', components: ['nspic@ops'] },
      { id: 'clock', nav: 'After', title: 'The clock after surgery', components: ['nsclock'] },
      { id: 'two', nav: 'Two specials', title: 'Two with their own rules', components: ['ngtabs@twoTabs', 'icpick@nose', 'nspic@flap'] },
      { id: 'game', nav: 'Game', title: 'Five patients, one phone', components: ['ngdecide'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };

  D.ops = { art: 'ops', items: [
    { id: 'above', label: 'Above tent', sev: 'severe', bed: 30, bedText: 'often 30°', rows: [['scalpel', 'Craniotomy', 'bone out, work, bone back.'], ['eye', 'Watch', '<b>sleepy, weak side, speech, seizure.</b>', 'do']] },
    { id: 'below', label: 'Below tent', sev: 'critical', bed: 30, bedText: 'per order', rows: [['warn', 'Little room', 'the brainstem is next door. <b>Breathing can stop fast.</b>'], ['eye', 'Watch', 'breathing, pulse, <b>swallow and cough</b>, vomiting, CSF leak. NPO until screened.', 'do']] },
    { id: 'burr', label: 'Burr hole', sev: 'moderate', bed: 0, bedText: 'per order', rows: [['drop', 'Small holes', 'for an old bleed, a drain or a biopsy.'], ['eye', 'Watch', 'new headache or sleepy: it can bleed again. Drain level as ordered.', 'do']] },
    { id: 'big', label: 'Craniectomy', sev: 'critical', bed: 30, bedText: 'often 30°', rows: [['scalpel', 'Bone stays out', 'so a swollen brain has room.'], ['eye', 'Watch', 'feel the flap each check: soft or tense? <b>Nothing presses there.</b>', 'do']] },
    { id: 'nose', label: 'Through the nose', sev: 'severe', bed: 30, bedText: 'often 30°', rows: [['nsnose', 'Pituitary', 'no head wound, but a patch at the skull base.'], ['eye', 'Watch', '<b>vision, urine, clear drip from the nose.</b>', 'do']] }
  ], note: 'The tent: a tough fold between the big brain and the cerebellum.' };

  D.nsclock = {
    lanes: [{ label: 'Clot (most in 6 h)', from: 0, to: 7, color: '#c92a2a' }, { label: 'Seizure', from: 0, to: 7, color: '#7048e8' }, { label: 'Air under pressure', from: 0, to: 6, color: '#1c7ed6' }, { label: 'Swelling', from: 3, to: 7, color: '#e8590c' }],
    stops: [
      { at: 'Arrival', sev: 'severe', head: 'Get your baseline', rows: [['steth', 'With the OR nurse', 'full <a href="' + NC + '">neuro check</a> together. Which deficits are old?'], ['gauge', 'Ask', 'BP limit? <b>Often under 160, some under 140.</b> HOB? Drain?', 'do']] },
      { at: '1 hour', sev: 'critical', head: 'Is he waking up?', rows: [['clock', 'Check', 'hourly or more, per order. He should get <b>clearer each time</b>.'], ['phone', 'Not waking', 'don’t blame the anesthesia. Call, CT.', 'nv']] },
      { at: '3 hours', sev: 'critical', head: 'Clot time', rows: [['blood', 'Most clots', '<b>show in the first 6 hours</b> (44 of 50 in one study).'], ['gauge', 'BP', 'pain, full bladder, shivering push it up. Fix them, then the drip.', 'do']] },
      { at: '6 hours', sev: 'critical', head: 'Sleepier or weaker?', rows: [['phone', 'Do', '<b>call, glucose, CT now.</b> Clot, swelling, air and seizure look alike.', 'do'], ['warn', 'BP jumps', 'and the pulse drops? Pressure in the head, not “just pain”.', 'nv']] },
      { at: '12 hours', sev: 'severe', head: 'The quiet seizure', rows: [['bolt', 'Look for', 'staring, eyes to one side, one hand jerking, <b>won’t wake up</b>.'], ['phone', 'Do', 'side, airway, time it, call. EEG if he stays sleepy.', 'do']] },
      { at: '24 hours', sev: 'severe', head: 'Safer, not safe', rows: [['blood', 'Late clots', 'still happen. Keep the checks.'], ['clot', 'Legs', 'boots on. Heparin <b>only when surgery says so</b>.', 'do']] },
      { at: '2 days', sev: 'severe', head: 'Swelling builds', rows: [['brain', 'Slow slide', 'a bit slower, headache, vomits. HOB as ordered, neck straight.'], ['phone', 'Do', 'compare with yesterday’s notes. Report small steps down.', 'do']] },
      { at: '3 days', sev: 'moderate', head: 'Swelling peaks', rows: [['thermo', 'Also think', 'fever, stiff neck, wet dressing: infection, CSF leak.'], ['drop', 'Clear fluid', 'from wound, ear or nose: call. Don’t pack it.', 'do']] }
    ],
    note: 'Times are a sketch. No BP limit is proven: use the one ordered.'
  };

  D.twoTabs = { tabs: [{ label: 'Through the nose', icon: 'nsnose', show: ['icpick@nose'] }, { label: 'No bone flap', icon: 'nshelm', show: ['nspic@flap'] }] };
  D.nose = { cols: 3, items: [
    { label: 'Never', icon: 'icban', sev: 'critical', rows: [['nsnose', 'No', '<b>nose blowing, straws, NG or nasal tubes, nose suction.</b> Sneeze with the mouth open. Don’t bend or strain.', 'nv']] },
    { label: 'CPAP', icon: 'nsmask', sev: 'critical', rows: [['nsair', 'Pressure', 'can push air into the head. <b>Not until the surgeon says yes</b>; many wait 2–4 weeks.'], ['phone', 'Sleep apnea', 'plan before night: HOB up, oxygen, close watch. Can’t breathe? Airway first, call.', 'do']] },
    { label: 'Clear drip', icon: 'drop', sev: 'severe', rows: [['drop', 'CSF leak', 'watery, salty, worse leaning forward. Swallows a lot at night?'], ['phone', 'Do', 'call. HOB up. No packing. Risk: meningitis.', 'do']] },
    { label: 'Vision', icon: 'eye', sev: 'critical', rows: [['eye', 'Test', 'each eye: “how many fingers?” Look to the sides too.'], ['phone', 'Worse', '<b>call now.</b> A clot can press on the eye nerves.', 'nv']] },
    { label: 'Urine flood', icon: 'glass', sev: 'severe', rows: [['drop', 'DI', 'pale, <b>over 250–300 mL/h for 2–3 hours</b>, thirsty, Na⁺ up.'], ['phone', 'Do', 'call: Na⁺, urine SG. See <a href="' + DI + '">Diabetes insipidus</a>.', 'do']] },
    { label: 'Day 5–7', icon: 'clock', sev: 'severe', rows: [['warn', 'Na⁺ falls', 'headache, nausea, confused at home. A top reason to come back.'], ['book', 'See', 'teach the family, check Na⁺: <a href="' + SI + '">SIADH</a>.', 'do']] }
  ] };
  D.flap = { art: 'flap', cols: 4, items: [
    { id: 'soft', label: 'Soft', sev: 'normal', rows: [['hand', 'Good', 'soft, level with the bone. Chart it each check.'], ['bed', 'Do', '<b>sign on the bed: “No bone, left”.</b> Turn him off that side.', 'do']] },
    { id: 'bulge', label: 'Tense', sev: 'critical', rows: [['warn', 'Pressure up', 'hard or higher than before: swelling, clot, fluid.'], ['phone', 'Do', 'neuro check, HOB up, call.', 'do']] },
    { id: 'sunk', label: 'Sunken', sev: 'severe', rows: [['warn', 'Weeks later', 'headache, weak, confused, <b>worse sitting up</b>.'], ['phone', 'Do', 'lay flat, call. Ask about fluids and closing a CSF drain. <b>Mannitol makes it worse.</b>', 'do']] },
    { id: 'helmet', label: 'Out of bed', sev: 'info', rows: [['nshelm', 'Helmet on', 'before he sits up or walks. Off in bed: skin check.'], ['check', 'The cure', 'bone or a plate goes back later.']] }
  ] };

  D.ngdecide = {
    title: 'Call now, or can it wait?', a: { label: 'Call now', icon: 'phone' }, b: { label: 'Can wait', icon: 'clock' },
    items: [
      { cue: '<b>Mr. L,</b> craniotomy 4 h ago. GCS 15 at noon, 13 now. BP 178/88, was 138/76.', ans: 'a', why: 'Sleepier plus BP up in clot time. Call, CT now.' },
      { cue: '<b>Ms. G,</b> craniotomy at the front 2 days ago. Puffy eyelid. GCS 15, strong, sees well.', ans: 'b', why: 'Expected swelling. Cool cloth, keep checking the pupil under that lid.' },
      { cue: '<b>Ms. P,</b> pituitary surgery yesterday. Clear, salty drip when she leans forward.', ans: 'a', why: 'CSF leak. HOB up, no nose blowing, call.' },
      { cue: '<b>Mr. J,</b> no bone flap for 3 weeks. Flap soft and level. Walks with his helmet. Same mild headache as yesterday.', ans: 'b', why: 'Stable, and the helmet is on. Tell the team on rounds.' },
      { cue: '<b>Ms. K,</b> surgery below the tent 10 h ago. Wet voice, chokes on spit, RR 9.', ans: 'a', why: 'Brainstem and swallow in danger. Airway, rapid response, CT.' }
    ],
    done: 'Sleepier, new weak, clear drip, can’t swallow: <b>these never wait.</b>'
  };

  var TP = { ns: 'Neurosurgery', act: 'neurosurgical procedures (e.g., craniotomy, craniectomy, clipping)', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['j. ' + TP.ns] }, { label: 'Nursing actions', icon: 'check', items: [TP.act] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'First hours', plan: [TP.ns, TP.act, TP.emerg], q: 'Mr. R is 5 hours past a craniotomy. He talked at 14:00. At 15:00 he only moans and his right arm drifts. Glucose 124. What is the best action?',
      options: ['Hold his opioid and recheck at 16:00', 'Call now and get ready for a CT', 'Raise the oxygen and let him rest', 'Give his next seizure dose early'], answer: 1, why: 'Most clots show themselves in the first 6 hours. A new weak arm is not from the opioid. CT decides: clot, swelling or air.' },
    { tag: 'Nose surgery', plan: [TP.ns], q: 'Ms. A has sleep apnea. She had pituitary surgery through the nose this morning. At bedtime her family brings her CPAP. What should the nurse do?',
      options: ['Hold it and call the surgical team', 'Use it at half of the usual pressure', 'Use it, since apnea is the bigger risk', 'Swap it for a nasal airway overnight'], answer: 0, why: 'Air pressure can go through the fresh repair into the head. The surgeon decides when. She still needs a night plan: HOB up, oxygen, close watch. Nothing goes in the nose.' },
    { tag: 'Below the tent', plan: [TP.ns, 'swallow evaluation'], q: 'Mr. T had a tumor removed from the cerebellum yesterday. He is awake and asks for water. What comes first?',
      options: ['A small glass of thickened juice', 'Sips of water while he lies flat', 'A swallow screen while he sits up', 'Ice chips once he feels hungry'], answer: 2, why: 'The nerves for swallowing leave the brainstem right there. About 1 in 5 has trouble swallowing after this surgery. Screen first.' },
    { tag: 'Sunken flap', plan: [TP.ns, TP.act], q: 'Ms. V has no bone flap for 6 weeks and a lumbar drain. When she sits up she gets confused and weak, and the flap is sunken. Which order should the nurse question?',
      options: ['Lay her flat in bed', 'Give an IV fluid bolus', 'Close the lumbar drain', 'Give mannitol 50 g IV'], answer: 3, why: 'Air pressure is pushing the brain in. Taking more fluid out of the brain makes it worse. Flat, fluids and a closed drain help until the bone goes back.' },
    { tag: 'Blood pressure', plan: [TP.ns], q: 'Two hours after a craniotomy, a patient’s BP is 172/90. The ordered limit is 160. She is awake, GCS 15, and grimaces. What should the nurse do first?',
      options: ['Lower the head of the bed to flat', 'Check for pain and a full bladder', 'Accept it until the next set of labs', 'Send her for a CT without calling'], answer: 1, why: 'Her exam is good and there is a fixable reason. Treat it now and recheck in minutes. Still over 160: start the ordered drug. Exam changes: call and CT.' }
  ];
  D.refs = {
    list: [
      'Taylor WA, Thomas NW, Wellings JA, et al. Timing of postoperative intracranial hematoma development and implications for the best use of neurosurgical intensive care. J Neurosurg. 1995;82(1):48-50.',
      'The role of postoperative blood pressure management in early postoperative hemorrhage in awake craniotomy glioma patients. Neurosurg Rev. 2024. doi:10.1007/s10143-024-02661-0. PMCID PMC11339099.',
      'A prospective observational study of head-of-bed adjustment for patients following elective craniotomy based on cerebral autoregulation. Front Med. 2026. doi:10.3389/fmed.2025.1713881. PMCID PMC12832652.',
      'Duan, et al. Prevalence of dysphagia following posterior fossa tumor resection: a systematic review and meta-analysis. BMC Cancer. 2024;24:896. doi:10.1186/s12885-024-12656-1',
      'D’Ignazio T, et al. Delayed CPAP-induced pneumocephalus and meningitis posttranssphenoidal surgery. Case Rep Crit Care. 2021;2021:8855879.',
      'Gravbrot N, Jahnke H, White WL, Little AS. Resumption of positive-pressure ventilation devices for obstructive sleep apnea following transsphenoidal surgery. J Neurol Surg B Skull Base. 2020;81(3):237-243.',
      'Ghiam MK, Chyou DE, Dable CL, et al. 30-day readmissions and coordination of care following endoscopic transsphenoidal pituitary surgery: experience with 409 patients. J Neurol Surg B Skull Base. 2022;83(Suppl 2):e410-e418. PMCID PMC9272295.',
      'Akins PT, Guppy KH. Sinking skin flaps, paradoxical herniation, and external brain tamponade: a review of decompressive craniectomy management. Neurocrit Care. 2008;9:269-276.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the CPAP case report was read in full, the readmission study in part; the rest as abstracts or search extracts. Sources differ on BP limits, on bed height below the tent and after burr holes, and on when CPAP is safe. Swelling times, the bed sign and “no nose tubes” are common teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your unit’s policy.'
  };
  window.SHOCK_DATA = D;
})();
