/*
 * Traumatic brain injury: FULL-format lesson (test plan I.D.2o). Page data for ShockUI + CardioUI (spot, meds) + LessonUI (redflags) + NgtUI (ngtabs) +
 * IcpUI (icpick, icorder) + TbiUI (tbpick, tbslide, tbflap). Formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js,
 * assets/lesson/lesson.js, assets/skills/ngt.js, assets/skills/icp.js and assets/neuro/tbi.js.
 *
 * CLINICAL VALUES AND WHERE THEY COME FROM   [F] = full text read, [S] = abstract, guideline summary or search extract only, [T] = usual teaching,
 * not confirmed in a primary source. Only the CRASH-3 trial was read in full for this page. The page says so.
 *  BP floor (top number): 110 or more at age 15-49 and over 70, 100 or more at age 50-69 ............... Brain Trauma Foundation, 4th ed. (Carney 2017), level III [S]
 *  ICP: treat over 22; CPP 60-70, not over 70 with fluids and pressors ................................. same guideline [S]; same as the live ICP and EVD care skill
 *  SpO2 under 90 % = harm (floor); 94 % or more is the usual goal ....................................... Emergency Neurological Life Support 5 and 6 [S]
 *  CO2 35-45 normal; with high ICP 35-40 (one expert plan 35-38); 32-35 only as an ordered second step; herniation: about 30-35 as a short bridge, under 2 h;
 *    never routinely under 30 .......................................................................... live ICP and EVD care skill (SIBICC 2019 was read in full for that skill) [S here]
 *  Tiers. Tier 3 = barbiturate coma, craniectomy, cooling to 35-36 C .................................... SIBICC consensus poster (Hawryluk 2019) [S]
 *  PbtO2 under 20 = low ................................................................................. SIBICC oxygen paper (Chesnut 2020) [S]. BOOST-3 trial: no results found, December 2026 [S]
 *    PbtO2 plus ICP monitoring vs ICP alone: poor outcome at 6 months 52 % vs 51 %, no benefit ........ OXY-TC (2023) [S]
 *  Who needs a CT with GCS 15 after being knocked out: headache, vomiting, over 60, intoxicated, memory loss, visible injury above the collarbones, seizure
 *    (Mr. R: visible temple bruise = CT) ............................................................... New Orleans Criteria (Haydel 2000) [S]; ACEP 2023: use a decision rule [S]
 *  Barbiturate coma: EEG, low BP is the main danger, blurs the brain-death exam ........................ BTF 4th ed. and hospital protocols [S]
 *  Mannitol 0.25-1 g/kg, filter, osmolality 320, Na 155, 3 % often 250 mL, 23.4 % central line only .... live ICP and EVD care skill (sources there) [S]
 *  Glucose 140-180 ...................................................................................... same range as the live Stroke and Insulin drip pages [T for brain injury]
 *  Fever over 38 C: treat ............................................................................... live ICP and EVD care skill. Early cooling for everyone did not help: POLAR (Cooper 2018) [S]
 *  GCS mild 13-15, moderate 9-12, severe 3-8; newer frame adds blood tests, scans and history (CBI-M) .. Manley 2025 [S]
 *  Epidural: temporal bone, middle meningeal artery, up to 10 % from veins; lucid interval in about 20-50 % ............................ StatPearls and reviews [S]
 *  Subdural on CT: white under 3 days, gray 3 days to 3 weeks, dark after 3 weeks (cut-offs vary) ....... reviews [S]
 *  Surgery: epidural over 30 mL; subdural thicker than 10 mm or shift over 5 mm; GCS drop of 2 or more . Bullock 2006 [S]
 *  Artery treatment (middle meningeal artery embolization) with surgery: repeat surgery 4.1 % vs 11.3 % . EMBOLISE (Davies 2024) [S]
 *  DAI: first CT can be normal, MRI shows more .......................................................... reviews [S]. Bruises grow in the first days, blood in the folds is common [T]
 *  Skull base: raccoon eyes, Battle sign, no nasogastric tube, no nose blowing ......................... StatPearls NBK470175 [S]. Halo not specific, beta-2 transferrin, no plug [T]
 *  Tranexamic acid: within 3 h, GCS 12 or less or blood on CT, no major bleeding elsewhere, 1 g over 10 min then 1 g over 8 h. Head-injury deaths 18.5 % vs 19.8 %
 *    (not significant); mild to moderate RR 0.78 (0.64-0.95); severe 0.99 (0.91-1.07) .................. CRASH-3 (2019) [F]
 *  Steroids: 2-week deaths 21.1 % vs 17.9 % ............................................................. CRASH (Roberts 2004) [S]
 *  Seizure prevention for 7 days: BTF [S]; Neurocritical Care Society 2024 (Frontera): drug or no drug both acceptable (weak);
 *    if used, levetiracetam over phenytoin and 7 days or less (weak) .................................. abstract [S]
 *  4F-PCC for apixaban / rivaroxaban, vitamin K 10 mg IV, idarucizumab 5 g ............................. same wording as the live Stroke lesson (Vallejo 2026) [S]
 *  Andexanet alfa: no longer sold in the US after December 22, 2025 ..................................... FDA, December 18, 2025 [S]
 *  Craniectomy: fewer deaths, more survivors with severe disability .................................... RESCUEicp (Hutchinson 2016) [S]. Helmet, no pressure on that side [S/T]
 *  Concussion: rest 24-48 h, then step by step (each step about 24 h); most are well in about a month .. Amsterdam statement (Patricios 2023) [S]. Danger signs: CDC [S]
 *  Blood thinner + head injury: CT; normal CT and normal exam: no routine admission or second CT ....... ACEP policy 2023 [S]. Second impact: rare, StatPearls NBK448119 [S]
 *  Agitation: avoid haloperidol and benzodiazepines when possible; propranolol, amantadine per team .... review 2021 (PMID 33656478) [S]. Rancho levels in our own words [T]
 *  Abuse: reporting laws differ by state (US Department of Justice) [S]; face, hand, finger and rib injuries more often than in falls: Khurana 2024 [S]. Interview alone [T]
 *
 * PATIENTS (fictional; the same numbers everywhere, also in journey-tbi-data.js). MAP = DBP + (SBP - DBP) / 3; CPP = MAP - ICP (checked by script)
 *   Mr. R, 24 (he), 80 kg. Bike fall, no helmet, out for about a minute. HR 92, BP 134/78, SpO2 97, RR 16, GCS 15, pupils 3 and 3.
 *     Worse: GCS 12 (E3 V4 M5), HR 60, BP 166/84, right pupil 5. CT: right epidural 42 mL, shift 8 mm. Then GCS 7 (E1 V2 M4), HR 48, BP 188/84, RR 8, SpO2 90, right pupil 6, fixed.
 *     Airway: SpO2 98, HR 52, BP 180/84. Mannitol 1 g/kg = 80 g: HR 58, BP 172/82, pupil 5. After surgery: HR 86, BP 124/70 (MAP 88), ICP 18, CPP 70, PaCO2 28 -> 38.
 *   Mrs. W, 79 (she), 62 kg, AF, apixaban at 07:00. Slipped at 10:00, arrives 11:15. HR 88 (AF), BP 104/58, SpO2 91, RR 20, GCS 13 (E3 V4 M6), glucose 118, INR 1.3.
 *     Collar, oxygen, saline: BP 122/66, SpO2 97. CT: left subdural, old and new blood, 12 mm thick, shift 6 mm. PCC (50 units/kg would be 3,100 units). After surgery GCS 14, BP 128/68.
 *   Mr. T, 41 (he), car crash, DAI and contusions, day 3, bone out on the right. HR 96, BP 118/66 (MAP 83), ICP 25, CPP 58, SpO2 95, RR 16 (ventilator), T 38.6, GCS 6, PbtO2 17.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', NC = '../skills/neuro-check.html', ICP = '../skills/icp-evd-care.html', SI = '../endocrine/siadh.html', DI = '../endocrine/diabetes-insipidus.html', COAG = '../hematology/coagulopathies.html', ST = 'neurological-storming.html', PAD = '../skills/sedation-pain-delirium.html';

  D.backnav = {
    back: { label: 'Neurological', href: LIST }, links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Neurological', href: LIST }, { label: '2o. Traumatic brain injury' }],
    end: true, next: { pre: 'Next', label: 'Neurological list', href: LIST },
    endLinks: [{ label: 'Skill: ICP and EVD care', href: ICP, icon: 'brain' }, { label: 'Skill: Neuro check', href: NC, icon: 'eye' }, { label: 'Spinal cord injury', href: 'spinal-cord-injury.html', icon: 'spine' }, { label: 'Home', href: '../../index.html', icon: 'home' }]
  };
  D.page = {
    title: 'Traumatic brain injury',
    lead: 'The first injury is over in a second. The second one takes hours or days: low oxygen, low blood pressure, swelling. That is the one you stop.',
    eyebrow: 'CCRN test plan · Neurological 2o', format: { type: 'full', min: 55 }, hero: ['#0b2545', '#7a3b12', '#d9480f'],
    chips: ['Talks, then sleepy = call', 'SBP 110+, or 100+ at 50–69', 'SpO₂ never under 90', 'Head up, neck straight', 'Blood thinner? Reverse'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: the second injury', sub: 'A short narrated 3D journey.', components: ['journey'] },
      { id: 'kinds', nav: '5 injuries', title: 'Where is the blood?', sub: 'Tap one. Left: inside the head. Right: how the CT looks.', components: ['ngtabs@kindTabs', 'tbpick@kinds', 'spot'] },
      { id: 'second', nav: '2nd injury', title: 'Stop the second injury', sub: 'Slide it. Watch the brain around the bruise.', components: ['ngtabs@secTabs', 'tbslide@second', 'tbslide@gcs'], links: [{ label: 'How to score: Neuro check', href: NC + '#gcs', ghost: true }] },
      { id: 'base', nav: 'Skull base', title: 'Broken skull base', sub: 'Seen on the face, not always on the first CT.', components: ['tbpick@base'] },
      { id: 'hour', nav: 'First hour', title: 'The first hour', components: ['ngtabs@hourTabs', 'icorder@first', 'icpick@drugs'] },
      { id: 'hern', nav: 'Herniation', title: 'No room: herniation', sub: 'Which way is the brain pushed?', components: ['ngtabs@hernTabs', 'tbpick@hern', 'icorder@five'] },
      { id: 'icp', nav: 'High ICP', title: 'High ICP: step by step', components: ['ngtabs@icpTabs', 'icpick@tiers', 'tbflap'], links: [{ label: 'Drain, waves, leveling: ICP and EVD care', href: ICP, ghost: true }] },
      { id: 'later', nav: 'Next days', title: 'The next days', components: ['icpick@later'] },
      { id: 'conc', nav: 'Concussion', title: 'Concussion: going home', sub: 'A normal CT does not mean "nothing happened".', components: ['icpick@conc'] },
      { id: 'safe', nav: 'Was it a fall?', title: 'When the story doesn\'t fit', sub: 'Injury by another person (non-accidental trauma).', components: ['icpick@safe'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Three patients. Tap the numbers.', components: ['bedside'] },
      { id: 'meds', nav: 'Flags + drugs', title: 'Red flags and drug cards', sub: 'Tap to open.', components: ['redflags', 'meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Two patients', sub: 'A young man who "feels fine". A small fall on apixaban.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };
  D.journey = {
    src: 'journey-tbi.html?embed=1', href: 'journey-tbi.html', title: '3D animation: the second injury',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.', aspect: { narrow: '9:16', wide: '16:9' }, maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    tbi: 'Traumatic brain injury (e.g., epidural, subdural, concussion, non-accidental trauma)',
    drain: 'neurologic surgical monitoring devices and drains (e.g., ICP, ventricular drain)', surg: 'neurosurgical procedures (e.g., craniotomy, craniectomy, clipping)',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)', resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', fluid: 'Manage patient fluid and electrolyte balance'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Neurological', icon: 'brain', items: ['o. ' + TP.tbi] }, { label: 'Neurological nursing actions: patients with or requiring', icon: 'list', items: [TP.drain, TP.surg] }, { label: 'General nursing actions', icon: 'check', items: [TP.emerg, TP.resp, TP.fluid] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Neurological sits in the area with Musculoskeletal and Behavioral/Psychosocial: together 18% of the exam.'
  };

  /* ---------- the five injuries ---------- */
  D.kindTabs = { tabs: [{ label: 'See the injury', icon: 'brain', show: ['tbpick@kinds'] }, { label: 'Name it', icon: 'target', show: ['spot'] }] };
  D.kinds = { cols: 3, items: [
    { label: 'Epidural', icon: 'tblens', title: 'Epidural: fast, an artery', sub: 'Between the bone and the brain\'s cover.', figs: [{ f: 'cut', a: 'edh', cap: 'Artery, bone cracked' }, { f: 'ct', a: 'edh', cap: 'White lens' }],
      rows: [['user', 'Who', 'often young. Hit on the side of the head, broken temple.'], ['tbtalk', 'Story', '<b>out, awake, then sleepy.</b> The awake time is missing in many patients.'], ['phone', 'Do', '<b>call, CT, surgeon now.</b> Out in time, many recover well.', 'do']] },
    { label: 'Subdural', icon: 'tbcres', title: 'Subdural: often slow, a vein', sub: 'Between the cover and the brain.', figs: [{ f: 'cut', a: 'sdh', cap: 'Stretched veins tear' }, { f: 'ct', a: 'sdh:acute', cap: 'White crescent' }],
      ages: [{ label: 'New', a: 'sdh:acute', cap: 'White: first days' }, { label: 'Days to weeks', a: 'sdh:sub', cap: 'Gray: easy to miss' }, { label: 'Over 3 weeks', a: 'sdh:old', cap: 'Dark: old blood' }],
      rows: [['user', 'Who', 'older adults, alcohol, blood thinners. Also high-speed crashes.'], ['tbtalk', 'Story', 'a small fall, maybe forgotten. <b>Slowly confused, unsteady, weak on one side.</b>'], ['phone', 'Do', 'CT, reverse the blood thinner, surgeon. Old blood can come back: some teams also close the artery that feeds it.', 'do']] },
    { label: 'SAH', icon: 'drop', title: 'Blood in the folds (traumatic SAH)', sub: 'On the surface of the brain.', figs: [{ f: 'cut', a: 'sah', cap: 'Small surface vessels' }, { f: 'ct', a: 'sah', cap: 'White lines in the folds' }],
      rows: [['user', 'Who', 'common in all head injuries, often next to other damage.'], ['tbtalk', 'Story', 'headache, stiff neck. Fell first, or bled first? <b>An aneurysm can cause the fall.</b>'], ['eye', 'Do', 'neuro checks, ask about a scan of the arteries. <a href="stroke.html#sah">Aneurysm bleed</a>', 'do']] },
    { label: 'Bruise', icon: 'refresh', title: 'Bruise (contusion): front and back', sub: 'The brain hits the skull twice.', figs: [{ f: 'cut', a: 'con', cap: '1 = hit, 2 = other side' }, { f: 'ct', a: 'con', cap: 'White spots, dark edge' }],
      rows: [['user', 'Who', 'falls and crashes. Often under the forehead and temples.'], ['tbtalk', 'Story', 'confused, restless, speech or behavior changes, seizures.'], ['clock', 'Do', '<b>it can grow for days.</b> Worse exam = call, new CT.', 'do']] },
    { label: 'DAI', icon: 'tbnet', title: 'Torn wires (diffuse axonal injury)', sub: 'The head twists, long nerve fibers tear.', figs: [{ f: 'cut', a: 'dai', cap: 'Fibers stretch and tear' }, { f: 'ct', a: 'dai', cap: 'Tiny spots, or normal' }],
      rows: [['user', 'Who', 'high-speed crash, hard shaking or spinning.'], ['tbtalk', 'Story', '<b>deep coma, but the CT looks almost normal.</b>'], ['eye', 'Do', 'MRI shows it. No surgery fixes it: protect the brain, prepare the family for a long road.', 'do']] }
  ], note: 'CT pictures: the patient\'s right is on the left. Real scans often show two or three at once.' };
  D.spot = {
    title: 'Name the injury', prompt: 'What fits best?', cols: 2,
    options: [{ id: 'e', label: 'Epidural' }, { id: 's', label: 'Subdural' }, { id: 'c', label: 'Bruise' }, { id: 'd', label: 'DAI' }], labels: { it: '', next: 'Next patient', perfect: 'perfect sorting.' },
    cases: [
      { clues: ['Hit by a baseball at the temple, woke up, joked', '1 hour later: sleepy, vomits'], answer: 'e', why: 'Awake, then sleepy, after a blow to the temple: an artery is bleeding.' },
      { clues: ['81, on warfarin, "slower" for 2 weeks', 'Drags one leg. Fell last month?'], answer: 's', why: 'Slow and vague fits a vein. Easy to mistake for dementia or a stroke.' },
      { clues: ['Rollover crash, in coma since the crash', 'CT: almost nothing'], answer: 'd', why: 'Deep coma with a nearly normal CT: torn fibers. MRI shows more.' },
      { clues: ['Fell backward, hit the back of the head', 'CT: white spots under the forehead'], answer: 'c', why: 'The brain swung forward and hit the other side: contrecoup.' },
      { clues: ['CT: white crescent, crosses the bone seams', 'Heavy drinker, found on the floor'], answer: 's', why: 'Crescent = subdural. A lens usually stops at the seams.' }
    ]
  };

  /* ---------- second injury sliders ---------- */
  D.secTabs = { tabs: [{ label: 'What hurts it more', icon: 'gauge', show: ['tbslide@second'] }, { label: 'How bad? GCS', icon: 'eye', show: ['tbslide@gcs'] }] };
  function bp(f) { return [{ to: f - 1, sev: 'critical', head: 'Never here.', text: 'Even a short drop does harm. Call: fluids, pressor, and <b>look for bleeding elsewhere</b>.', hurt: 1 }, { to: 160, sev: 'normal', head: 'At or above the floor: ' + f + '.', text: 'The floor is a minimum. With an ICP monitor, aim for CPP 60–70.', hurt: 0 }, { to: 200, sev: 'severe', head: 'High: ask why.', text: 'Pain? Full bladder? <b>High with a slow pulse = pressure in the head.</b> Don\'t treat the BP alone.', hurt: 0.35 }]; }
  D.second = { brain: true, items: [
    { id: 'bp', label: 'Top BP number', icon: 'gauge', unit: 'mmHg', min: 70, max: 200, step: 1, pm: 5, start: 88, groups: [{ label: 'Age 15–49', bands: bp(110) }, { label: 'Age 50–69', bands: bp(100) }, { label: 'Over 70', bands: bp(110) }] },
    { id: 'o2', label: 'SpO₂', icon: 'lungs', unit: '%', min: 75, max: 100, step: 1, start: 84, bands: [{ to: 89, sev: 'critical', head: 'Never here.', text: 'Oxygen, open the airway, bag if needed, call.', hurt: 1 }, { to: 93, sev: 'severe', head: 'Above the floor, but no reserve.', text: '90 is the line never to cross. Most teams want 94 or more.', hurt: 0.4 }, { to: 100, sev: 'normal', head: 'Good.', text: 'Give oxygen <b>before</b> suction. Keep suction short.', hurt: 0 }] },
    { id: 'co2', label: 'CO₂ (PaCO₂)', icon: 'waves', unit: 'mmHg', min: 20, max: 65, step: 1, pm: 5, start: 56, bands: [{ to: 29, sev: 'critical', head: 'Too low: vessels clamp.', text: 'Less blood reaches the brain. Slow the bagging, check the ventilator, call.', hurt: 0.85 }, { to: 34, sev: 'severe', head: 'Only if ordered.', text: 'A second step for high ICP, or a <b>short bridge</b> in herniation.', hurt: 0.4 }, { to: 45, sev: 'normal', head: 'Normal is 35–45.', text: 'With high ICP, plans often aim lower in this range: 35–40.', hurt: 0 }, { to: 65, sev: 'critical', head: 'Too high: vessels swell open.', text: 'More blood in the box, ICP up. Sleepy, snoring, too much sedation? Help the breathing.', hurt: 0.85 }] },
    { id: 'glu', label: 'Glucose', icon: 'flask', unit: 'mg/dL', min: 40, max: 300, step: 5, pm: 10, start: 240, bands: [{ to: 69, sev: 'critical', head: 'Low: the brain has no fuel.', text: 'Treat now, recheck in 15 minutes.', hurt: 1 }, { to: 139, sev: 'info', head: 'Fine without insulin.', text: 'On an insulin drip this is too close to low: ask.', hurt: 0 }, { to: 180, sev: 'normal', head: 'Usual goal: 140–180.', text: 'Steady is better than tight.', hurt: 0 }, { to: 300, sev: 'severe', head: 'High: more damage.', text: 'Insulin per protocol. No sugar in the IV fluid.', hurt: 0.5 }] },
    { id: 'temp', label: 'Temp', icon: 'thermo', unit: '°C', min: 34, max: 41, step: 0.1, pm: 0.5, dec: 1, start: 39, bands: [{ to: 35.9, sev: 'moderate', head: 'Cold.', text: 'Cooling everyone early did not help in a big trial, and cold blood clots badly. Cooling is a last step, if ordered.', hurt: 0.3 }, { to: 37.5, sev: 'normal', head: 'Good.', text: 'Boring is perfect.', hurt: 0 }, { to: 38, sev: 'moderate', head: 'Going up.', text: 'Start early: acetaminophen per order, look for the source.', hurt: 0.3 }, { to: 41, sev: 'critical', head: 'Fever: a hot brain needs more.', text: 'Treat it, find the source, <b>stop shivering</b>.', hurt: 0.8 }] },
    { id: 'na', label: 'Sodium', icon: 'droplets', unit: 'mEq/L', min: 118, max: 168, step: 1, start: 126, bands: [{ to: 134, sev: 'critical', head: 'Low: water moves into the brain.', text: 'Swelling. Plain water and D5W make it worse. Call.', hurt: 0.8 }, { to: 145, sev: 'normal', head: 'Normal.', text: 'Check it often. A fast swing is also a danger.', hurt: 0 }, { to: 155, sev: 'moderate', head: 'High: on purpose?', text: 'OK if strong saline is ordered. If not: lots of clear urine = diabetes insipidus.', hurt: 0.1 }, { to: 168, sev: 'severe', head: 'Over 155: ask first.', text: 'Before any more mannitol or strong saline.', hurt: 0.4 }] }
  ], note: '<b>Never:</b> low BP, low oxygen, fever, low sugar, a missed seizure. Twitching, or not waking up? Ask for an EEG. BP floors: Brain Trauma Foundation. Your order wins.' };
  D.gcs = { items: [{ id: 'gcs', label: 'GCS', icon: 'eye', unit: 'of 15', min: 3, max: 15, step: 1, start: 12, bands: [
    { to: 8, sev: 'critical', head: 'Severe: 3–8.', text: 'Coma. <b>Airway at risk.</b> Breathing tube, ICU, often an ICP monitor.' },
    { to: 12, sev: 'severe', head: 'Moderate: 9–12.', text: 'Can slide into coma. ICU, close checks, new CT if worse.' },
    { to: 15, sev: 'moderate', head: 'Mild: 13–15.', text: '"Mild" is only the score. There can be blood on the CT.' }] }],
    note: '<b>The change matters more than the number:</b> down 2 points, or motor down 1 = call. Alcohol, drugs, sedation and a breathing tube blur it: write that down. A newer system adds blood tests, scans and history to the score.' };

  /* ---------- skull base ---------- */
  D.base = { cols: 4, items: [
    { label: 'Raccoon', title: 'Raccoon eyes', figs: [{ f: 'sign', a: 'eyes', cap: 'Bruises around both eyes' }], rows: [['clock', 'When', 'often hours later, no hit to the eyes needed.'], ['eye', 'Look', 'clear fluid from the nose? Smell, vision, eye movement.'], ['tbbone', 'Where', 'front of the skull base.']] },
    { label: 'Battle', title: 'Battle sign', figs: [{ f: 'sign', a: 'ear', cap: 'Bruise behind the ear' }], rows: [['clock', 'When', 'often a day later. <b>Look again on day 2.</b>'], ['eye', 'Look', 'blood behind the eardrum, hearing, a droopy face.'], ['tbbone', 'Where', 'bone around the ear.']] },
    { label: 'Halo', title: 'Halo on the gauze', figs: [{ f: 'sign', a: 'halo', cap: 'Blood in the middle, clear ring' }], rows: [['drop', 'Means', '<b>maybe CSF.</b> Tears and saliva do it too. A lab test (beta-2 transferrin) proves it.'], ['bandage', 'Do', 'loose gauze under the nose or ear, count changes, call. HOB up as ordered.', 'do'], ['tbban', 'Don\'t', 'plug it or pack it. No nose blowing, no straws.', 'nv']] },
    { label: 'Nose', title: 'Nothing up the nose', figs: [{ f: 'sign', a: 'tube', cap: 'No tube through the nose' }], rows: [['tbban', 'Never', '<b>NG tube, nose airway, nose suction.</b> They can enter the skull.', 'nv'], ['check', 'Instead', 'tube through the <b>mouth</b>, per order.', 'do'], ['thermo', 'Watch', 'fever, stiff neck, sleepier: meningitis. Preventive antibiotics are usually not needed: per team.']] }
  ] };

  /* ---------- first hour ---------- */
  D.hourTabs = { tabs: [{ label: 'Put in order', icon: 'list', show: ['icorder@first'] }, { label: 'Which drug?', icon: 'syringe', show: ['icpick@drugs'] }] };
  D.first = {
    title: 'A roofer falls 12 feet', intro: 'He is 52. GCS 7, snoring. SpO₂ 86, BP 92/54. He takes warfarin.',
    items: [
      { id: 'c', text: 'Hold his neck still, collar on', after: [], early: 'Every step moves his head. Protect the neck first.', why: 'Treat every bad head injury as a neck injury too.' },
      { id: 'a', text: 'Open the airway, oxygen, breathing tube', after: ['c'], early: 'First hold the neck.', why: 'SpO₂ 86 → 97. CO₂ 38: no fast bagging.' },
      { id: 'b', text: 'BP up: fluids or blood, find the bleeding', after: ['c', 'a'], early: 'SpO₂ is 86. Air first.', why: 'He is 52: at least 100. It is 112/64 now. Low BP? Look in the belly, chest, pelvis.' },
      { id: 's', text: 'CT of the head and neck', after: ['c', 'a', 'b'], early: 'With this airway and this BP he can die in the scanner.', why: 'White crescent, 11 mm. INR 3.1.' },
      { id: 'r', text: 'Reverse warfarin: 4-factor PCC + vitamin K', after: ['c', 'a', 'b', 's'], early: 'What are you treating? The CT and INR tell you.', why: 'Per protocol. PCC works in minutes, vitamin K holds it.' },
      { id: 'o', text: 'To the operating room', after: ['c', 'a', 'b', 's', 'r'], early: 'Which side, which clot, can he clot?', why: 'The surgeon does not wait for the last lab. The reversal runs on the way.' }
    ],
    done: 'In a real trauma room, many hands do these at once. This is the order of danger.'
  };
  D.drugs = { cols: 3, items: [
    { label: 'Reversal', icon: 'refresh', sev: 'critical', rows: [['pill', 'Warfarin', '<b>4-factor PCC + vitamin K 10 mg IV</b>, slowly.'], ['target', 'Apixaban, rivaroxaban', '<b>4-factor PCC, per protocol.</b> Off-label.'], ['cell', 'Dabigatran', 'idarucizumab 5 g IV.'], ['tbban', 'Gone', 'andexanet alfa: off the US market since December 2025. <a href="' + COAG + '">All reversals</a>', 'nv']] },
    { label: 'TXA', icon: 'clock', sev: 'severe', rows: [['clock', 'Only early', '<b>within 3 hours</b> of the injury, for some patients: GCS 12 or less, or blood on the CT. The team decides.'], ['syringe', 'Often', '1 g over 10 minutes, then 1 g over 8 hours, per order.'], ['info', 'Proof', 'overall not certain. It seemed to help mild and moderate, not severe, injury.']] },
    { label: 'Seizure', icon: 'zap', sev: 'moderate', rows: [['pill', 'Severe injury', 'often levetiracetam or phenytoin for <b>7 days, then stop</b>.'], ['info', 'Differs', 'a 2024 guideline accepts both, drug or no drug. If used: levetiracetam first, 7 days or less.'], ['warn', 'If one comes', 'treat it now. Longer than 7 days then makes sense.', 'do']] },
    { label: 'Steroids', icon: 'tbban', sev: 'critical', rows: [['tbban', 'No', '<b>more patients died with them</b> in a trial of 10,000 adults.', 'nv'], ['info', 'Mix-up', 'they shrink swelling around a <b>tumor</b>, not after an injury.']] },
    { label: 'Osmotic', icon: 'droplets', sev: 'severe', rows: [['warn', 'When', 'big pupil, posturing, high ICP. Not "just in case".'], ['drop', 'Low BP', '<b>strong saline</b>. Mannitol pulls out water and drops the BP more.', 'do']] },
    { label: 'Sedation', icon: 'bed', sev: 'info', rows: [['gauge', 'Watch', 'propofol and fentanyl can drop the BP: treat fast.'], ['eye', 'Before', 'do a neuro check <b>before</b> each push. Then you know what was the drug.', 'do']] }
  ] };

  /* ---------- herniation ---------- */
  D.hernTabs = { tabs: [{ label: 'Which way?', icon: 'tbdown', show: ['tbpick@hern'] }, { label: 'First 5 minutes', icon: 'timer', show: ['icorder@five'] }] };
  D.hern = { cols: 4, items: [
    { label: 'Temple', title: 'Temple slides inward (uncal)', sub: 'The classic one. Yellow: the nerve of the eye.', figs: [{ f: 'down', a: 'tent', cap: 'Presses brainstem and eye nerve' }], rows: [['eye', 'See', '<b>one big pupil, same side as the clot.</b> Then it stops reacting.'], ['hand', 'Then', 'weak on the other side, posturing, coma.']] },
    { label: 'Midline', title: 'Under the middle wall (subfalcine)', sub: '"Midline shift" on the CT.', figs: [{ f: 'down', a: 'mid', cap: 'One half pushes the other' }], rows: [['eye', 'See', 'sleepier, a weak leg on the other side. Pupils can be normal.'], ['warn', 'Next', 'the temple may follow.', 'nv']] },
    { label: 'Down', title: 'Straight down (central)', sub: 'Swelling on both sides.', figs: [{ f: 'down', a: 'down', cap: 'Both halves press down' }], rows: [['eye', 'See', '<b>small pupils first</b>, later fixed in the middle. Odd breathing.'], ['hand', 'Then', 'arms bend, later arms and legs stretch.']] },
    { label: 'Hole', title: 'Into the hole at the base (tonsils)', sub: 'Often from the back of the brain.', figs: [{ f: 'down', a: 'hole', cap: 'Presses the breathing center' }], rows: [['eye', 'See', 'neck pain, then <b>breathing stops</b>, BP and pulse crash.'], ['tbban', 'Danger', 'no spinal tap with a mass in the head.', 'nv']] }
  ], note: '<b>Cushing: BP up, pulse down, odd breathing.</b> It comes late. Don\'t wait for all three.' };
  D.five = {
    title: 'His left pupil just blew', intro: 'He is 35, bruise in the left temple, no spine injury. GCS 13 → 7. He still has no breathing tube.',
    items: [
      { id: 'c', text: 'Call: rapid response, neurosurgery', after: [], early: 'You can\'t do this alone. One call, then your hands.', why: '"Left pupil 7, fixed. GCS 7. He is herniating."' },
      { id: 'h', text: 'Head up 30°, neck straight, oxygen', after: ['c'], early: 'Call first. It takes seconds.', why: 'Free, and it works at once. Spine not cleared? Tilt the whole bed.' },
      { id: 'a', text: 'Breathing tube. Short bridge: CO₂ about 30–35, per order', after: ['c', 'h'], early: 'First the call and the head position.', why: 'A bridge, not a plan. Back to normal as soon as the next step works.' },
      { id: 'o', text: 'Mannitol or strong saline, per order', after: ['c', 'h', 'a'], early: 'He can\'t protect his airway. Air first.', why: 'Works within minutes. Low BP? Strong saline.' },
      { id: 's', text: 'CT, or straight to surgery', after: ['c', 'h', 'a', 'o'], early: 'First make him safe to move.', why: 'New clot. 24 minutes from pupil to surgery.' }
    ],
    done: 'Same steps as in the ICP and EVD care skill. Has a drain? Check it: open, level, not kinked. <b>Never lower the high BP alone:</b> it keeps the brain fed.'
  };

  /* ---------- tiers ---------- */
  D.icpTabs = { tabs: [{ label: 'The steps', icon: 'tbup', show: ['icpick@tiers'] }, { label: 'Bone is out', icon: 'tbbone', show: ['tbflap'] }] };
  D.tiers = { cols: 3, items: [
    { label: 'Always', icon: 'bed', sev: 'normal', rows: [['bed', 'Position', 'HOB 30°, head midline, collar and ties loose.'], ['lungs', 'Air', 'SpO₂ at goal, CO₂ 35–40.'], ['thermo', 'Quiet', 'no fever, no pain, no straining, no seizure missed.']] },
    { label: '1 First', icon: 'icdrain', sev: 'moderate', rows: [['gauge', 'Start', '<b>ICP over 22</b> for 5 minutes. CPP goal 60–70.'], ['icdrain', 'Drain', 'CSF off, per order. More sedation and pain relief.'], ['syringe', 'Osmotic', 'mannitol or strong saline.']] },
    { label: '2 Next', icon: 'gauge', sev: 'severe', rows: [['search', 'Ask', '<b>why?</b> New bleed? CT again.'], ['pump', 'Relax', 'a <b>test dose</b> of a paralytic. Keep it only if ICP falls.'], ['lungs', 'CO₂ 32–35', 'only if ordered.']] },
    { label: '3 Last', icon: 'scalpel', sev: 'critical', rows: [['scalpel', 'Craniectomy', 'bone out. <b>More survive, some with severe disability:</b> hard talks with the family.'], ['bed', 'Barbiturate coma', 'BP falls: pressor ready, EEG on. No exam left but pupils. It must wear off before any brain-death exam.'], ['snow', 'Cooling', '35–36 °C. Watch for shivering.']] },
    { label: 'Brain oxygen', icon: 'droplets', sev: 'info', rows: [['gauge', 'PbtO₂', '<b>20 or more.</b> Lower = the brain is short of oxygen, even with a good ICP.'], ['check', 'Low? Look', 'SpO₂, BP and CPP, CO₂ too low, hemoglobin, fever, seizure. Then call.', 'do'], ['info', 'Proof', 'one trial (2023) found no better recovery. A bigger one is still open.']] },
    { label: 'Herniating', icon: 'warn', sev: 'critical', rows: [['tbup', 'Skip the line', 'no step-by-step now. Everything at once: <b>First 5 minutes</b>, above.', 'do']] }
  ], note: 'Order from an expert plan (SIBICC). Your team may skip a step.' };
  D.tbflap = { title: 'No bone on the right', positions: [
    { label: 'On his back', rot: 0, ok: true, text: 'HOB 30°, head straight.' },
    { label: 'On his left side', rot: 90, ok: true, text: 'The open side is up. Neck straight, small pillow.' },
    { label: 'On his right side', rot: -90, ok: false, text: 'His weight presses on bare brain. Nothing on that side: no mask strap, no tight dressing.' }
  ], note: '<b>Sign over the bed: "No bone, right side."</b> Say it in every handoff. Helmet before he gets up. Soft and flat or a little full is OK. <b>Tense and bulging, or newly sunken with a worse exam: call.</b>' };

  /* ---------- next days ---------- */
  D.later = { cols: 3, items: [
    { label: 'Sodium swings', icon: 'droplets', sev: 'severe', rows: [['drop', 'Na⁺ up, lots of clear urine', '<b>diabetes insipidus.</b> <a href="' + DI + '">DI lesson</a>'], ['glass', 'Na⁺ down, normal or full', '<b>SIADH.</b> Less water.'], ['droplets', 'Na⁺ down, dry', '<b>salt wasting.</b> Salt and volume. <a href="' + SI + '#compare">Compare</a>'], ['clock', 'Track', 'urine every hour, Na⁺ as ordered.', 'do']] },
    { label: 'Storming', icon: 'flame', sev: 'severe', rows: [['eye', 'See', 'attacks: fast pulse, high BP, fever, sweat, stiff. Often after a touch or suction.'], ['search', 'First', 'rule out pain, infection, seizure, clot in the lung.', 'do'], ['book', 'More', '<a href="' + ST + '">Neurological storming</a>']] },
    { label: 'Angry, restless', icon: 'warn', sev: 'moderate', rows: [['search', 'First', '<b>new bleed? low oxygen? pain? full bladder? withdrawal?</b>', 'do'], ['bed', 'Then', 'dim light, one voice, few visitors, short sentences. It is the injury, not a choice.'], ['pill', 'Drugs', 'propranolol or amantadine, per team.'], ['tbban', 'Avoid', 'haloperidol and lorazepam, if possible.', 'nv'], ['book', 'Test it', '<a href="' + PAD + '">Pain, sedation, delirium</a>']] },
    { label: 'Waking up', icon: 'user', sev: 'info', rows: [['grid', 'Rancho scale', 'recovery in steps: no response → reacts → <b>confused and agitated</b> → confused but calm → does it alone.'], ['info', 'Tell them', 'the angry phase is often a step <b>forward</b>. Steps can be skipped or last for months.']] },
    { label: 'Family', icon: 'phone', sev: 'info', rows: [['tbtalk', 'Say', '"The next days can go up and down. We watch him every hour."', 'do'], ['hand', 'Give a job', 'one at a time, talk about home, bring photos. Not a quiz: "Do you know me?"'], ['tbban', 'Don\'t', 'promise a date or a full recovery.', 'nv']] },
    { label: 'Food, legs', icon: 'gi', sev: 'info', rows: [['gi', 'Feed', 'early, within the first days. Mouth tube if the skull base is broken.'], ['legs', 'Clots', 'leg pumps now. Heparin when the CT is stable and the surgeon agrees.'], ['glass', 'Swallow', 'screen before the first sip.']] }
  ] };

  /* ---------- concussion ---------- */
  D.conc = { cols: 2, items: [
    { label: 'Come back if', icon: 'warn', sev: 'critical', rows: [['warn', 'Call 911', '<b>can\'t be woken, seizure, one bigger pupil, weak or numb, slurred speech.</b>', 'nv'], ['phone', 'Also', 'headache gets worse, vomits again and again, more confused, strange behavior.', 'nv'], ['user', 'First night', 'someone stays. Sleep is OK once cleared.', 'do']] },
    { label: 'Getting back', icon: 'legs', sev: 'normal', rows: [['bed', 'Day 1–2', 'easy day, little screen time. <b>Not a dark room for a week.</b>'], ['legs', 'Then', 'walk, light work, harder work. About <b>1 day per step</b>. Clearly worse? One step back.'], ['clock', 'Most', 'feel well within about a month. If not: a concussion clinic.'], ['car', 'Driving', 'ask the provider first.']] },
    { label: 'Blood thinner', icon: 'pill', sev: 'severe', rows: [['search', 'Any hit', '<b>CT, even if fine.</b> The "no CT needed" rules don\'t count here.', 'do'], ['check', 'CT and exam normal', 'most can go home. A second CT is not routine.'], ['warn', 'Know', 'a late bleed is uncommon, but real: clear return rules, a follow-up in days.']] },
    { label: 'A second hit', icon: 'zap', sev: 'severe', rows: [['tbban', 'Never', '<b>back to play the same day.</b>', 'nv'], ['brain', 'Why', 'a second hit before healing can cause deadly swelling. Very rare, mostly young athletes.'], ['check', 'Contact sport', 'only with medical clearance.', 'do']] }
  ] };

  /* ---------- non-accidental trauma ---------- */
  D.safe = { cols: 3, items: [
    { label: 'What you notice', icon: 'eye', sev: 'severe', rows: [['tbtalk', 'Story', 'changes, or does not fit the injury. Help came late.'], ['hand', 'Body', 'injuries of <b>different ages</b>; face, neck, ribs, hands, inner arms.'], ['user', 'Room', 'one person answers everything and won\'t leave. The patient looks at them first.'], ['info', 'Careful', 'thin skin and blood thinners bruise easily. You notice. <b>You don\'t have to prove it.</b>']] },
    { label: 'What you say', icon: 'tbtalk', sev: 'info', rows: [['lock', 'Alone', '<b>private, never in front of the visitor.</b> Hospital interpreter, not family.', 'do'], ['tbtalk', 'Ask', '"I ask all my patients: does anyone hurt you, or scare you?"'], ['heart', 'Then', '"I\'m sorry this happened. It is not your fault."'], ['tbban', 'Don\'t', 'ask "why do you stay?". Don\'t confront the other person.', 'nv']] },
    { label: 'What you do', icon: 'phone', sev: 'critical', rows: [['phone', 'Tell', 'charge nurse, provider, social work. Unsafe now? Security.', 'do'], ['list', 'Report', '<b>elder or dependent adult: most states require it</b> on a reasonable suspicion. Partner violence: laws differ. Know your policy.'], ['book', 'Chart', 'the patient\'s own words in quotes. Size, color, place. No guesses.'], ['home', 'Before home', 'a safe place and a safe phone number.']] }
  ], note: 'You don\'t need certainty to report a suspicion. The agency investigates, not you.' };

  /* ---------- bedside ---------- */
  var X_C = { key: 'gcs', label: 'GCS', unit: '' }, RANGES = { hr: { lo: 60, hi: 100, critLo: 50, critHi: 130 }, map: { lo: 75, hi: 125, critLo: 65, critHi: 145 }, spo2: { lo: 94, critLo: 90 }, rr: { lo: 12, hi: 22, critLo: 9, critHi: 32 }, temp: { lo: 36, hi: 37.5, critLo: 34, critHi: 38.1 }, gcs: { lo: 15, critLo: 9 } };
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'Neuro ICU', bagLabel: 'NS', mapTarget: 80,
    teaching: 'Every check: <b>awake? words? arms and legs? pupils?</b> Compare with the last one. <b>Do the first check with the nurse who hands off.</b>',
    pearls: [{ icon: 'eye', text: '<b>Being hard to wake is the first sign. The big pupil is late.</b>' }],
    extras: [X_C, 'temp'], ranges: RANGES, infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Scan' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients. <b>Mr. R:</b> 24, 80 kg. <b>Mrs. W:</b> 79, 62 kg. <b>Mr. T:</b> 41.',
    stages: [
      { id: 'r', label: 'Mr. R, epidural', short: 'Mr. R', sub: 'sleepy again', sev: 'critical', tag: 'Epidural', vitals: { hr: 60, sbp: 166, dbp: 84, spo2: 97, rr: 14, temp: 36.8, pleth: 0.9, rhythm: 'sinus', gcs: 12 }, patient: { pallor: 0.1, sweat: 0.2, mental: 2, rr: 14, neck: 0, urine: 0.4, conc: 0.3, mottle: 0, crackles: 0 },
        info: { story: 'Bike fall, no helmet. Out for a minute, then joking. Now sleepy, headache, vomited.', labs: 'Not done yet: CT now', plan: 'Rapid response, CT, neurosurgery' } },
      { id: 'w', label: 'Mrs. W, subdural', short: 'Mrs. W', sub: 'on apixaban', sev: 'critical', tag: 'Subdural', vitals: { hr: 88, sbp: 104, dbp: 58, spo2: 91, rr: 20, temp: 36.6, pleth: 0.7, rhythm: 'afib', gcs: 13 }, patient: { pallor: 0.3, sweat: 0, mental: 2, rr: 20, neck: -0.3, urine: 0.5, conc: 0.6, mottle: 0, crackles: 0 },
        info: { story: 'Slipped at 10:00. Apixaban at 07:00. Confused, right arm drifts.', labs: 'Left subdural, old and new blood, 12 mm', plan: 'BP 110 or more, oxygen, PCC per protocol, surgeon' } },
      { id: 't', label: 'Mr. T, day 3', short: 'Mr. T', sub: 'bone out, right', sev: 'severe', tag: 'High ICP', vitals: { hr: 96, sbp: 118, dbp: 66, spo2: 95, rr: 16, temp: 38.6, pleth: 0.8, rhythm: 'sinus', gcs: 6 }, patient: { pallor: 0.2, sweat: 0.4, mental: 4, rr: 16, neck: 0, urine: 0.4, conc: 0.3, mottle: 0, crackles: 0.2, airway: 'ett' },
        info: { story: 'Car crash. Torn fibers and bruises. Head slid to the left, collar tight.', labs: 'ICP 25, CPP 58, PbtO₂ 17', plan: 'Straighten, loosen, cool the fever, then call for the next step' } }
    ],
    hotspots: [
      { id: 'mind', x: 130, y: 70, ax: 186, ay: 128, icon: 'brain', title: 'How hard to wake?', short: 'Mind', look: ['Voice, then touch, then pressure. Same way every time'], now: ['Opens eyes to voice, falls asleep mid-sentence', 'Awake, wrong day, wrong place', 'No eye opening, pulls away'] },
      { id: 'eyes', x: 270, y: 60, ax: 206, ay: 112, icon: 'eye', title: 'Pupils', short: 'Pupils', look: ['Size in mm, equal, reaction. A change = call'], now: ['Right 5, slow. Left 3', '3 and 3, brisk', '3 and 3, slow'] },
      { id: 'neck', x: 380, y: 80, ax: 214, ay: 150, icon: 'tbcollar', title: 'Neck and collar', short: 'Neck', look: ['Straight neck, collar not too tight, skin under it'], now: ['Collar on: neck not cleared', 'Collar on, thin skin: pad it', 'Turned and tight: veins can\'t empty'] },
      { id: 'arm', x: 470, y: 130, ax: 308, ay: 213, icon: 'hand', title: 'Arms and legs', short: 'Limbs', look: ['Weak side is usually across from the clot'], now: ['Left arm drifts', 'Right arm drifts. Old bruises on both arms', 'Both arms pull away from pressure'] },
      { id: 'urine', x: 500, y: 330, ax: 400, ay: 322, icon: 'drop', title: 'Urine', short: 'Urine', look: ['Sudden liters of clear urine: check Na⁺'], now: ['Normal', 'Dark: dry', 'Normal today'] }
    ]
  };

  D.redflags = { labels: { signs: 'Signs', do: 'Do now', all: 'All' }, items: [
    { icon: 'tbtalk', label: 'He talked. Now he is sleepy', when: 'first hours', sev: 'critical', signs: ['GCS down 2, vomiting, worse headache'], do: ['<b>Rapid response, CT, neurosurgery</b>'] },
    { icon: 'eye', label: 'One big pupil', when: 'any time', sev: 'critical', signs: ['BP up, pulse down, odd breathing'], do: ['Airway, head up 30°, osmotic drug per order, surgery. <b>Don\'t treat the BP alone</b>'] },
    { icon: 'gauge', label: 'Low BP in a head injury', when: 'under 110, or 100 at age 50–69', sev: 'critical', signs: ['Fast pulse, pale, belly or hip pain'], do: ['Fluids or blood, pressor per order. <b>Look for bleeding elsewhere</b>'] },
    { icon: 'drop', label: 'Clear fluid from nose or ear', when: 'also days later', sev: 'severe', signs: ['Salty taste, halo on the pillow'], do: ['Loose gauze, no plug, no nose tube. Call'] },
    { icon: 'pill', label: 'Small fall on a blood thinner', when: 'even with GCS 15', sev: 'severe', signs: ['"I\'m fine, it was nothing"'], do: ['<b>CT.</b> Which drug, last dose when?'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'icp',
    groups: [{ id: 'icp', label: 'Pressure' }, { id: 'bleed', label: 'Bleeding' }, { id: 'brain', label: 'Seizure, coma' }],
    items: [
      { id: 'man', group: 'icp', name: 'Mannitol', icon: 'syringe', tag: 'pulls water out', dose: '0.25–1 g/kg IV bolus, per order', give: ['Through a filter, Foley in, replace volume'], hold: ['<b>Low BP</b>, kidney failure', 'Osmolality over 320 or Na⁺ over 155: ask first'] },
      { id: 'hts', group: 'icp', name: 'Hypertonic saline', icon: 'droplets', tag: 'strong salt', dose: '3%: often 250 mL bolus. 23.4%: central line only. Per order', give: ['Good choice when BP is low', '3% bolus: a good big peripheral IV can do'], hold: ['Na⁺ over 155: ask first', '23.4%: high alert, two-person check'] },
      { id: 'pcc', group: 'bleed', name: '4-factor PCC', icon: 'target', tag: 'reversal', dose: 'Per protocol, by drug, INR and weight', give: ['Warfarin: <b>with</b> vitamin K', 'Apixaban, rivaroxaban: off-label'], hold: ['New clots: legs, chest, heart', 'HIT: tell the team, some brands contain heparin'] },
      { id: 'txa', group: 'bleed', name: 'Tranexamic acid', icon: 'clock', tag: 'first 3 hours', dose: 'Often 1 g over 10 min, then 1 g over 8 h, per order', give: ['Ask for the time of the injury'], hold: ['After 3 hours: no', 'Fast push drops the BP'] },
      { id: 'lev', group: 'brain', name: 'Levetiracetam', icon: 'pill', tag: 'often 7 days', dose: 'Per order. Lower with kidney disease', give: ['On time. Ask for the stop date'], hold: ['Can make patients sleepy or angry'] },
      { id: 'pen', group: 'brain', name: 'Pentobarbital', icon: 'bed', tag: 'last step', dose: 'Loading dose, then drip, per protocol', give: ['EEG on, breathing tube, arterial line'], hold: ['<b>BP falls:</b> pressor ready', 'Slow gut, infection, cold'] }
    ]
  };

  /* ---------- guided simulator: every number is from the table in the header ---------- */
  function n(x) { return Math.round(x); }
  function set(s, o) { for (var k in o) s[k] = o[k]; }
  function now(s) { return 'BP ' + n(s.sbp) + '/' + n(s.dbp); }
  function kit() { return window.ShockUI.simKit; }
  var STEPS_A = [
    { id: 'watch', label: 'First plan', accept: ['watch'], ok: ['assess'], cue: function (s) { return 'Mr. R, one hour after the fall. GCS 15, ' + now(s) + '. "I\'m fine. I just want to sleep." Bruise at the right temple. CT is ordered, the scanner is busy.'; }, ask: 'What is your plan until the CT?',
      why: '<b>Close neuro checks. Wake him every time.</b> 40 minutes later: opens eyes to voice, confused, GCS 12. Right pupil 5, left 3.', wrong: { call: 'CT is already ordered: he was out and has a temple bruise. Until then you must see any change.', air: 'He talks and breathes well.', osm: 'No sign of high pressure yet.', or: 'For what? The scan is still to come.', co2: 'He breathes on his own.', care: 'Too early. First: how will you notice a change?' } },
    { id: 'call', label: 'He changes', accept: ['call'], ok: ['assess'], cue: function (s) { return 'GCS 15 → 12. HR ' + n(s.hr) + ', ' + now(s) + '. Vomited. Right pupil bigger.'; }, ask: 'What now?',
      why: '<b>GCS down 3, big pupil, slow pulse: CT with the team, now.</b> Right epidural, 42 mL, shift 8 mm.', wrong: { watch: 'You found the change. Waiting is over.', air: 'Close. But who comes with you, and where to?', osm: 'Maybe soon. First the team.', or: 'They need a scan and a surgeon. Call.', co2: 'He breathes on his own.', care: 'Not now.' } },
    { id: 'air', label: 'He herniates', accept: ['air'], ok: ['assess', 'call'], cue: function (s) { return 'Back from CT. GCS 7, snoring, RR ' + s.rr + ', SpO₂ ' + s.spo2 + '. HR ' + n(s.hr) + ', ' + now(s) + '. Right pupil 6, fixed.'; }, ask: 'The surgeon is on the way. First?',
      why: '<b>Head up, neck straight, breathing tube.</b> CO₂ about 30–35 as a short bridge, per order. SpO₂ 98.', wrong: { watch: 'No more waiting.', osm: 'Next. He hardly breathes: air first.', or: 'Not with SpO₂ 90 and no airway.', co2: 'There is no tube yet.', care: 'Not now.' } },
    { id: 'osm', label: 'Buy time', accept: ['osm'], ok: ['assess'], cue: function (s) { return 'Tube is in. The operating room needs 10 more minutes. Pupil still 6. ' + now(s) + ', kidneys fine.'; }, ask: 'What buys time?',
      why: '<b>Mannitol 1 g/kg = 80 g, per order.</b> His BP can take it. Strong saline works too. Pupil 6 → 5.', wrong: { watch: 'He does not have that time.', call: 'They are here.', air: 'Done.', or: 'In 10 minutes. And until then?', co2: 'The short bridge is ordered. Leave it for now.', care: 'Not now.' } },
    { id: 'or', label: 'Make room', accept: ['or'], ok: ['assess'], cue: function (s) { return 'HR ' + n(s.hr) + ', ' + now(s) + '. The room is ready.'; }, ask: 'What fixes the cause?',
      why: '<b>Craniotomy: clot out, artery closed, bone back in.</b> ICP 18, CPP 70. Both pupils 3.', wrong: { watch: 'Go!', call: 'They are here.', air: 'Done.', osm: 'One dose is in. The clot must come out.', co2: 'After the clot is out.', care: 'After surgery.' } },
    { id: 'co2', label: 'Check the vent', accept: ['co2'], ok: ['assess'], cue: function (s) { return 'Back in the ICU. ICP ' + s.icp + ', CPP ' + (kit().map(s) - s.icp) + '. Blood gas: PaCO₂ ' + s.co2 + '. The ventilator still runs fast.'; }, ask: 'What do you notice?',
      why: '<b>The bridge is over.</b> CO₂ 28 starves the brain. Slower rate, per order: PaCO₂ 38.', wrong: { watch: 'Yes, but first look at the blood gas.', call: 'He is stable. Look at the blood gas.', air: 'The tube is fine. The rate is not.', osm: 'ICP is 18.', or: 'Done.', care: 'In a moment. Something is still set for an emergency.' } },
    { id: 'care', label: 'Protect', accept: ['care'], ok: ['assess', 'watch'], cue: function (s) { return 'ICP ' + s.icp + ', CPP ' + (kit().map(s) - s.icp) + ', PaCO₂ ' + s.co2 + '. Night shift begins.'; }, ask: 'What stops the second injury now?',
      why: '<b>Head up, neck straight, no fever, glucose 140–180, Na⁺, seizure drug with a stop date.</b>', wrong: { call: 'He is stable.', air: 'Done.', osm: 'ICP is under 22.', or: 'Done.', co2: '38 is right.' } }
  ];
  var WRONG_A = { sleep: 'He may sleep. But how will you know if he can still wake up?', bpd: 'This high BP pushes blood into a tight brain. Take it away and the brain starves.', dex: 'Steroids after a head injury: more deaths.' };
  var STEPS_B = [
    { id: 'abc', label: 'Neck, air, BP', accept: ['abc'], ok: ['assess'], cue: function (s) { return 'Mrs. W, 11:15. Slipped at 10:00. Confused, GCS 13. ' + now(s) + ', SpO₂ ' + s.spo2 + '. Neck hurts.'; }, ask: 'What comes before the scan?',
      why: '<b>Collar, oxygen, saline.</b> She is over 70: top number 110 or more. Now 122/66, SpO₂ 97. Belly and hips checked: no bleeding.', wrong: { ct: 'Soon. BP 104 and SpO₂ 91 hurt her brain right now.', pcc: 'Reverse what? No CT yet.', or: 'No scan yet.', ask: 'Important. Not in this minute.', calm: 'She is calm.' } },
    { id: 'ct', label: 'Scan', accept: ['ct'], ok: ['assess'], cue: function (s) { return now(s) + ', SpO₂ ' + s.spo2 + '. Right arm drifts. AF on apixaban, last dose 07:00.'; }, ask: 'Now?',
      why: '<b>CT of the head and neck.</b> Left subdural, old and new blood, 12 mm, shift 6 mm. Neck: no fracture.', wrong: { abc: 'Done. She is ready to travel.', pcc: 'Very likely. First see the bleed.', or: 'The surgeon asks for the CT.', ask: 'Soon.', calm: 'She is calm.' } },
    { id: 'pcc', label: 'Reverse', accept: ['pcc'], ok: ['assess'], cue: function () { return 'Bleed on the CT. INR 1.3. Last apixaban less than 5 hours ago.'; }, ask: 'What stops it from growing?',
      why: '<b>4-factor PCC, per protocol.</b> INR 1.3 does not mean that apixaban is gone.', wrong: { abc: 'BP and oxygen are good.', ct: 'Just done.', or: 'She still can\'t clot. Reverse now, on the way.', ask: 'Soon.', calm: 'She is calm.' } },
    { id: 'or', label: 'Make room', accept: ['or'], ok: ['assess'], cue: function () { return 'PCC is in. 12 mm thick, shift 6 mm, sleepier: GCS 12.'; }, ask: 'What next?',
      why: '<b>Surgery: over 10 mm thick or over 5 mm shift.</b> Family told, consent signed. Blood out. GCS 14.', wrong: { abc: 'BP and oxygen are good.', ct: 'You know enough.', pcc: 'One dose is in. More = clots.', ask: 'After surgery, alone with her.', calm: 'She is not agitated. She is sleepy: that is worse.' } },
    { id: 'ask', label: 'Something is off', accept: ['ask'], ok: ['assess'], cue: function () { return 'Next morning, GCS 14. Bruises on both upper arms, some yellow, some blue. Her son answers for her: "She is just clumsy." She looks down.'; }, ask: 'What do you do?',
      why: '<b>Alone: "Does anyone hurt you or scare you?"</b> She nods. Social work, report as the law says, her words in the chart, safe plan.', wrong: { abc: 'Her BP is good.', ct: 'Her exam is better, not worse.', pcc: 'No.', or: 'Done.', calm: 'She is calm. Too quiet, maybe.' } },
    { id: 'calm', label: 'Night', accept: ['calm'], ok: ['assess'], cue: function () { return '02:00, the next night. She pulls at her IV and wants to go home. Pupils equal, moves everything, SpO₂ 96, glucose 134.'; }, ask: 'What first?',
      why: '<b>Exam unchanged, oxygen and sugar good: so pain, bladder, glasses, light, a calm voice.</b> She had a full bladder.', wrong: { abc: 'SpO₂ and BP are good.', ct: 'If her exam gets worse: yes, at once. Now it is the same.', pcc: 'No.', or: 'Done.', ask: 'Reported. Tonight she needs something simpler.' } }
  ];
  var WRONG_B = { vitk: 'Vitamin K is for warfarin. It does not undo apixaban.', home: 'Small fall, blood thinner, confused: she stays, and gets watched.', conf: 'It can make her less safe. Talk to her alone, not to him.', lor: 'It hides the neuro exam, and can make her more confused. Find the cause first.' };
  D.sim = {
    ranges: RANGES, monitor: { extras: [X_C], title: 'Head injury simulator', mapTarget: 80 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Head injury simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Mr. R', sub: 'talks, then sleepy', bag: 'NS', start: 'Mr. R, 24, 80 kg. Bike fall, no helmet. Out for a minute, now awake.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (s) { return '<b>' + now(s) + ', ICP ' + s.icp + ', PaCO₂ ' + s.co2 + '.</b> Three days later he asks for his bike. <b>Take-home:</b> talks, then sleepy = call. Airway, osmotic drug, surgeon. Fast breathing is only a bridge: turn it back.'; } },
      { id: 'b', label: 'Mrs. W', sub: 'small fall, apixaban', bag: 'NS', start: 'Mrs. W, 79, 62 kg, AF on apixaban. Slipped in the kitchen.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (s) { return '<b>' + now(s) + ', GCS ' + s.gcs + '.</b> <b>Take-home:</b> BP and oxygen before the scan. Blood thinner: CT and the right reversal. See the whole person: bruises of different ages, a visitor who answers for her. Agitated? Neuro check first.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Neuro check + monitor', short: 'neuro check', icon: 'eye', kind: 'test' },
      { id: 'sleep', label: 'Let him sleep', short: 'sleep', icon: 'bed', kind: 'test', only: ['a'] },
      { id: 'call', label: 'Rapid response, CT', short: 'rapid response', icon: 'phone', kind: 'test', only: ['a'] },
      { id: 'bpd', label: 'Labetalol for the high BP', short: 'labetalol', icon: 'heart', kind: 'blood', only: ['a'] },
      { id: 'watch', label: 'Neuro checks, wake him each time', short: 'close checks', icon: 'clock', kind: 'test', only: ['a'] },
      { id: 'osm', label: 'Mannitol 80 g, per order', short: 'mannitol', icon: 'syringe', kind: 'blood', only: ['a'] },
      { id: 'dex', label: 'Steroid for the swelling', short: 'steroid', icon: 'pill', kind: 'blood', only: ['a'] },
      { id: 'air', label: 'Head up, breathing tube', short: 'airway', icon: 'airway', kind: 'test', only: ['a'] },
      { id: 'co2', label: 'Slow the ventilator, per order', short: 'vent rate', icon: 'lungs', kind: 'test', only: ['a'] },
      { id: 'care', label: 'Protection bundle', short: 'protection', icon: 'check', kind: 'test', only: ['a'] },
      { id: 'home', label: 'Send her home, small fall', short: 'home', icon: 'home', kind: 'test', only: ['b'] },
      { id: 'pcc', label: '4-factor PCC, per protocol', short: 'PCC', icon: 'target', kind: 'blood', only: ['b'] },
      { id: 'abc', label: 'Collar, oxygen, saline', short: 'collar, O₂, BP', icon: 'tbcollar', kind: 'test', only: ['b'] },
      { id: 'vitk', label: 'Vitamin K alone', short: 'vitamin K', icon: 'flask', kind: 'blood', only: ['b'] },
      { id: 'ask', label: 'See her alone and ask', short: 'ask alone', icon: 'tbtalk', kind: 'test', only: ['b'] },
      { id: 'ct', label: 'CT head and neck', short: 'CT', icon: 'search', kind: 'test', only: ['b'] },
      { id: 'lor', label: 'Lorazepam IV', short: 'lorazepam', icon: 'syringe', kind: 'blood', only: ['b'] },
      { id: 'calm', label: 'Bladder, pain, glasses, quiet', short: 'comfort', icon: 'glass', kind: 'test', only: ['b'] },
      { id: 'conf', label: 'Confront the son', short: 'confront', icon: 'warn', kind: 'test', only: ['b'] },
      { id: 'or', label: 'To the operating room', short: 'surgery', icon: 'scalpel', kind: 'test' }
    ],
    init: function (sc) {
      var s = sc.id === 'a' ? { scn: 'a', hr: 92, sbp: 134, dbp: 78, spo2: 97, rr: 16, gcs: 15, mental: 0, icp: 0, co2: 0 } : { scn: 'b', hr: 88, sbp: 104, dbp: 58, spo2: 91, rr: 20, gcs: 13, mental: 2, icp: 0, co2: 0 };
      set(s, { t: 0, ph: 0, harm: false, ct: false, tube: false, osm: false, done: false, care: false, abc: false, pcc: false, asked: false, calm: false, low: false }); return s;
    },
    act: function (s, id) {
      var m = '', v = 'normal', a = s.scn === 'a';
      function worse() { s.ph = 1; set(s, { gcs: 12, hr: 60, sbp: 166, dbp: 84, rr: 14, mental: 2 }); }
      if (id === 'assess') { s.t += 2; v = 'info'; m = 'HR ' + n(s.hr) + ', ' + now(s) + ', GCS ' + s.gcs + (a ? (s.ph === 0 ? ', pupils 3 and 3.' : s.done ? ', pupils 3 and 3, ICP ' + s.icp + '.' : ', right pupil bigger.') : ', pupils equal.'); }
      else if (id === 'watch') { if (s.ph === 0) { s.t += 40; worse(); m = '<b>You catch it at 40 minutes:</b> GCS 12, right pupil 5.'; v = 'severe'; } else { s.t += 15; if (s.done) { m = 'Checks every hour: no change.'; v = 'info'; } else { s.harm = true; m = 'You write it down. He gets worse.'; v = 'critical'; } } }
      else if (id === 'sleep') { s.harm = true; s.t += 90; if (s.ph === 0) { worse(); } m = s.done ? 'He sleeps. Nobody checks the pupils.' : 'He "sleeps" for 90 minutes. He is hard to wake now.'; v = 'critical'; }
      else if (id === 'call') { if (s.ph === 0) { s.t += 10; m = 'The team looks: GCS 15. "He was out and has a temple bruise: he is next for CT. Check him often."'; v = 'info'; } else if (!s.ct) { s.t += 15; s.ct = true; s.ph = 2; set(s, { gcs: 7, hr: 48, sbp: 188, dbp: 84, rr: 8, spo2: 90, mental: 4 }); m = 'CT: <b>right epidural, 42 mL, shift 8 mm.</b> On the way back he stops answering.'; v = 'critical'; } else { s.t += 2; m = 'The team is here.'; v = 'info'; } }
      else if (id === 'air') { s.t += 8; if (s.tube) { m = 'The tube is in place.'; v = 'info'; } else if (s.ph < 2) { m = 'He is breathing well by himself, SpO₂ ' + s.spo2 + '. Head up is good.'; v = 'info'; } else { s.tube = true; set(s, { spo2: 98, hr: 52, sbp: 180, dbp: 84, rr: 20, co2: 32 }); m = 'Head up 30°, tube in. SpO₂ 98, PaCO₂ 32 as a short bridge.'; } }
      else if (id === 'osm') { s.t += 10; if (s.done) { s.harm = true; set(s, { sbp: 98, dbp: 54 }); m = 'ICP was fine. Liters of urine, ' + now(s) + '.'; v = 'critical'; } else if (s.osm) { s.harm = true; m = 'Again? He loses water and BP. The clot must come out.'; v = 'severe'; } else if (s.ph === 0) { s.harm = true; m = 'No sign of high pressure. Mannitol only makes him dry.'; v = 'severe'; } else { s.osm = true; if (s.ph === 2) { set(s, { hr: 58, sbp: 172, dbp: 82 }); m = '80 g through a filter. The pupil is a little smaller: 5.'; } else { m = 'It buys time. But nobody knows yet what is in his head.'; v = 'moderate'; } } }
      else if (id === 'or') {
        if (s.done) { s.t += 2; m = 'Surgery is done.'; v = 'info'; }
        else if (!s.ct) { s.t += 5; m = 'The surgeon: "What does the CT show?"'; v = 'info'; }
        else if (a) { s.t += 90; s.done = true; if (!s.tube) { s.harm = true; s.tube = true; } set(s, { hr: 86, sbp: 124, dbp: 70, icp: 18, co2: 28, spo2: 98, rr: 22, gcs: 7 }); m = '<b>Clot out, artery closed.</b> Sedated. ICP 18.'; }
        else { s.t += 1200; s.done = true; if (!s.pcc) { s.harm = true; m = 'She bleeds again in surgery: nobody reversed the apixaban. '; v = 'critical'; } set(s, { gcs: 14, mental: 1, sbp: 128, dbp: 68, spo2: 96 }); m += '<b>Blood out.</b> She wakes up, GCS 14. The night is quiet.'; }
      }
      else if (id === 'co2') { s.t += 20; if (!s.tube) { m = 'He is not on a ventilator.'; v = 'info'; } else if (!s.done) { s.harm = true; s.co2 = 44; m = 'PaCO₂ 44 with this clot: more pressure. Leave the bridge until the clot is out.'; v = 'severe'; } else { s.co2 = 38; s.rr = 14; m = 'PaCO₂ 38. ICP stays ' + s.icp + '.'; } }
      else if (id === 'care') { s.t += 20; if (!s.done) { m = 'All good ideas. But something bigger is happening.'; v = 'info'; } else { s.care = true; m = 'Neck straight, 36.9 °C, glucose 152, Na⁺ 141, levetiracetam until day 7.'; } }
      else if (id === 'bpd') { s.t += 5; s.harm = true; set(s, { sbp: 92, dbp: 50 }); if (s.ph && !s.done) { s.gcs = Math.max(4, s.gcs - 2); s.mental = 4; } m = now(s) + '. Far too low for an injured brain.'; v = 'critical'; }
      else if (id === 'dex') { s.t += 5; s.harm = true; m = 'Steroids don\'t help here. In a big trial more patients died.'; v = 'critical'; }
      else if (id === 'abc') { s.t += 10; if (s.abc) { if (s.spo2 < 94) { m = 'SpO₂ ' + s.spo2 + ': open the airway, more oxygen. Now 96.'; s.spo2 = 96; } else { m = now(s) + ', SpO₂ ' + s.spo2 + '. Good.'; v = 'info'; } } else { s.abc = true; set(s, { sbp: 122, dbp: 66, spo2: 97, rr: 16 }); m = 'Collar on, ' + now(s) + ', SpO₂ 97.'; } }
      else if (id === 'ct') { s.t += 15; if (s.ct) { m = s.done ? 'The space is empty. No new blood.' : 'The same: 12 mm.'; v = 'info'; } else { s.ct = true; m = '<b>Left subdural, 12 mm, shift 6 mm.</b> Old and new blood.'; if (!s.abc) { s.harm = true; s.sbp = 92; s.dbp = 50; s.spo2 = 87; m += ' But in the scanner: ' + now(s) + ', SpO₂ 87.'; v = 'critical'; } } }
      else if (id === 'pcc') { s.t += 20; if (!s.ct) { s.harm = true; m = 'Clotting factors with no CT. If there is no bleed, you only added a clot risk.'; v = 'severe'; } else if (s.pcc) { s.harm = true; m = 'A second full dose: high risk of clots.'; v = 'critical'; } else { s.pcc = true; if (!s.done) { s.gcs = 12; } m = 'PCC is in.' + (s.done ? '' : ' She is sleepier: GCS 12.'); if (!s.done) v = 'severe'; } }
      else if (id === 'vitk') { s.t += 30; s.harm = true; m = 'Nothing happens. 30 minutes lost.'; v = 'severe'; }
      else if (id === 'home') { s.t += 60; s.harm = true; s.gcs = Math.max(6, s.gcs - 4); s.mental = 4; m = 'An hour later the ambulance brings her back: GCS ' + s.gcs + '.'; v = 'critical'; }
      else if (id === 'ask') { s.t += 15; if (!s.done) { m = 'The right question, the wrong moment.'; v = 'info'; } else { if (!s.asked) s.t += 1065; s.asked = true; m = 'She nods and cries. <b>Report made, social work here, visits by her choice.</b> The day passes quietly.'; } }
      else if (id === 'conf') { s.t += 5; s.harm = true; m = 'He shouts, then wants to take her home. She goes silent.'; v = 'critical'; }
      else if (id === 'calm') { s.t += 20; s.calm = true; m = s.done ? 'Bladder scan 550 mL: emptied. Glasses on, light down. She sleeps.' : 'She is not restless. She is hurt.'; if (!s.done) v = 'info'; }
      else if (id === 'lor') { s.t += 10; s.harm = true; s.gcs = Math.max(6, s.gcs - 3); s.spo2 = 89; m = 'GCS ' + s.gcs + ', SpO₂ 89. Is it the drug or the bleed? Now nobody knows.'; v = 'critical'; }
      return { text: m, sev: v };
    },
    derive: function (s) {
      var al = [], a = s.scn === 'a';
      if (s.sbp < 110) al.push({ sev: 'critical', text: now(s) + ': under 110.' });
      if (s.spo2 < 94) al.push({ sev: s.spo2 <= 90 ? 'critical' : 'severe', text: 'SpO₂ ' + s.spo2 + '.' });
      if (a && s.ph === 1) al.push({ sev: 'critical', text: 'GCS ' + s.gcs + ', was 15. Right pupil bigger.' });
      if (a && s.ph === 2 && !s.done) al.push({ sev: 'critical', text: 'Herniating: right pupil fixed.' });
      if (a && s.done && s.co2 < 35) al.push({ sev: 'severe', text: 'PaCO₂ ' + s.co2 + ': too low now.' });
      if (!a && !s.ct) al.push({ sev: 'severe', text: 'No CT yet.' });
      if (!a && s.ct && !s.pcc) al.push({ sev: 'critical', text: 'Apixaban is not reversed.' });
      return {
        vitals: { hr: s.hr, sbp: s.sbp, dbp: s.dbp, spo2: s.spo2, rr: s.rr, pleth: 0.8, rhythm: a ? 'sinus' : 'afib', gcs: s.gcs },
        patient: { pallor: a ? 0.1 : 0.3, sweat: a && s.ph === 2 && !s.done ? 0.5 : 0, mental: s.mental, rr: s.rr, neck: 0, urine: 0.5, conc: 0.2, mottle: 0, crackles: 0, airway: s.tube ? 'ett' : !a && s.abc ? 'nc' : undefined },
        alerts: al,
        labs: a ? [{ label: 'ICP', value: s.done ? '' + s.icp : 'not measured', sev: s.done ? 'normal' : 'info' }, { label: 'PaCO₂', value: s.co2 ? '' + s.co2 : 'not measured', sev: s.co2 ? (s.co2 < 35 || s.co2 > 40 ? 'severe' : 'normal') : 'info' }] : [{ label: 'CT', value: s.ct ? (s.done ? 'blood out' : '12 mm') : '?', sev: s.done ? 'normal' : 'critical' }, { label: 'Apixaban', value: s.pcc ? 'PCC given' : 'active', sev: s.pcc ? 'normal' : 'critical' }],
        totals: [{ label: 'elapsed', value: s.t < 90 ? s.t + ' min' : (s.t / 60).toFixed(1) + ' h' }]
      };
    },
    checks: [
      { label: 'Top BP number 110 or more', hint: 'Both patients: under 50, and over 70', test: function (v, s) { return s.sbp >= 110; } },
      { label: 'SpO₂ 94 or more', hint: 'Never under 90', test: function (v, s) { return s.spo2 >= 94; } },
      { label: 'Room made', hint: 'Clot out', test: function (v, s) { return s.done; } },
      { label: 'Safe choices', hint: 'No harm so far', test: function (v, s) { return s.harm ? false : null; } }
    ]
  };

  /* ---------- quiz (15) ---------- */
  D.quiz = [
    { tag: 'Talks, then sleepy', plan: [TP.tbi, TP.emerg], q: 'A 22-year-old hit his temple on the ice. He was out briefly, then alert for an hour. Now he vomits and opens his eyes only to pressure. Which injury fits best?',
      options: ['Chronic subdural hematoma', 'Diffuse axonal injury', 'Epidural hematoma', 'Concussion only'], answer: 2, why: 'A temple blow, an awake hour, then fast decline: an artery is bleeding outside the dura. DAI means coma from the start. A concussion does not get sleepier like this.' },
    { tag: 'CT look', plan: [TP.tbi], q: 'The CT report of an 80-year-old says: dark, crescent-shaped collection on the left, crossing the suture lines. What does it describe?',
      options: ['A subdural that is weeks old', 'A fresh epidural', 'Fresh blood in the brain folds', 'A new bruise with swelling'], answer: 0, why: 'Crescent = subdural. Fresh blood is white; after about 3 weeks it is dark. A lens that stops at the sutures is epidural.' },
    { tag: 'BP floor', plan: [TP.tbi, TP.resp], q: 'Four patients have a severe head injury. Whose blood pressure is under the Brain Trauma Foundation floor?',
      options: ['Age 58, BP 104/60', 'Age 62, BP 112/58', 'Age 24, BP 118/70', 'Age 76, BP 106/62'], answer: 3, why: 'Over 70 and 15 to 49: 110 or more. Age 50 to 69: 100 or more. So 106 at age 76 is too low, and 104 at age 58 is just above the floor.' },
    { tag: 'Low BP', plan: [TP.emerg, TP.tbi], q: 'A driver with a small frontal bruise on CT and GCS 13 has HR 128 and BP 86/50. What should the nurse suspect first?',
      options: ['High ICP from the bruise', 'Bleeding somewhere else', 'Cushing triad', 'Diabetes insipidus'], answer: 1, why: 'A small brain injury does not explain shock. High ICP raises BP and slows the pulse. Look in the chest, belly, pelvis and long bones, and treat the BP now.' },
    { tag: 'Skull base', plan: [TP.tbi, TP.emerg], q: 'A patient has bruises around both eyes and clear fluid from the nose. He needs his stomach emptied. What is the safest plan?',
      options: ['A small, well-lubricated NG tube', 'Nasal packing first, then an NG tube', 'A tube through the mouth, per order', 'An NG tube with the head bent back'], answer: 2, why: 'Signs of a broken skull base: nothing goes through the nose, whatever its size. Do not plug the leak either.' },
    { tag: 'CO₂', plan: [TP.tbi, TP.resp], q: 'After a craniotomy, ICP is 14 and the pupils are equal. The blood gas shows PaCO₂ 27. What should the nurse do?',
      options: ['Ask for a lower ventilator rate', 'Leave it: low CO₂ protects the brain', 'Ask for a mannitol bolus', 'Raise the rate until ICP is under 10'], answer: 0, why: 'Very low CO₂ narrows the vessels and starves the brain. Fast breathing is only a short bridge in herniation. ICP 14 needs no treatment.' },
    { tag: 'Herniation', plan: [TP.emerg, TP.drain], q: 'A patient with a right-sided clot has a new right pupil of 7 mm, fixed. HR 46, BP 196/88. Which order should the nurse question?',
      options: ['3% saline 250 mL bolus', 'Head of bed 30 degrees', 'CT now, surgeon at the bedside', 'Labetalol to bring BP under 140'], answer: 3, why: 'The high BP pushes blood into a tight brain. Lower it and the brain starves. Treat the pressure in the head, and the BP follows.' },
    { tag: 'Reversal', plan: [TP.meds, TP.tbi], q: 'A 70-year-old on rivaroxaban, last dose 4 hours ago, has an acute subdural. INR 1.4. Which treatment should the nurse expect?',
      options: ['Vitamin K 10 mg IV, given slowly', '4-factor PCC per protocol', 'Platelets', 'Andexanet alfa'], answer: 1, why: 'PCC is the usual choice (off-label). Vitamin K is for warfarin. Andexanet left the US market in December 2025. A low INR does not prove that the drug is gone.' },
    { tag: 'Steroids', plan: [TP.meds, TP.tbi], q: 'A new resident orders high-dose methylprednisolone for a patient with severe head injury "to reduce swelling". What is the best response?',
      options: ['Give it, and check glucose every hour', 'Give half the dose and call pharmacy', 'Hold it and call: steroids raise deaths here', 'Give it only if ICP stays over 22 for 5 minutes'], answer: 2, why: 'In a trial of about 10,000 adults, more patients died with the steroid. Swelling around a tumor is a different problem.' },
    { tag: 'Osmotic drug', plan: [TP.meds, TP.fluid], q: 'ICP is 29 for 10 minutes in a 35-year-old with multiple injuries. BP 102/58, Na⁺ 141. Head is up, neck straight, CSF drained. Which ordered drug fits best?',
      options: ['Hypertonic saline bolus', 'Mannitol 1 g/kg', 'Furosemide 40 mg IV', 'D5W with potassium'], answer: 0, why: 'BP is already under 110. Mannitol makes the patient lose water and lowers BP more. Strong saline lowers ICP and supports volume. D5W makes the brain swell.' },
    { tag: 'No bone', plan: [TP.surg, TP.tbi], q: 'A patient had a right craniectomy yesterday; the bone is out. Which finding needs a correction right away?',
      options: ['The site is soft and moves a little with each heartbeat', 'HOB is at 30 degrees', 'She lies on her left side', 'A rolled towel presses on the right side of her head'], answer: 3, why: 'Nothing may press where the bone is missing. Soft and pulsing is expected. The side with bone, or the back, is fine.' },
    { tag: 'Brain oxygen', plan: [TP.drain, TP.resp], q: 'PbtO₂ falls from 28 to 15. ICP 16, CPP 66, SpO₂ 97, temperature 37.0. The ventilator was changed an hour ago. Which value should the nurse check first?',
      options: ['Serum osmolality', 'PaCO₂', 'Urine specific gravity', 'Ammonia'], answer: 1, why: 'Under 20 is low. ICP, CPP, SpO₂ and temperature are fine. After a ventilator change, a low CO₂ narrows the vessels and less oxygen arrives.' },
    { tag: 'Going home', plan: [TP.tbi], q: 'A runner with a concussion and a normal CT goes home. Which statement shows that she understood?',
      options: ['"I stay in a dark room until all symptoms are gone."', '"If the headache is gone tonight, I race tomorrow."', '"Short walks from tomorrow, then a bit more each day."', '"A normal CT means that my brain was not injured."'], answer: 2, why: 'One or two easy days, then step by step. Long dark-room rest slows recovery. A concussion does not show on CT. Racing needs clearance.' },
    { tag: 'The story', plan: [TP.tbi, TP.emerg], q: 'An 84-year-old with a new subdural has bruises of different colors on the inner arms. His caregiver says: "He falls a lot," and stays in the room. What is the nurse\'s best next step?',
      options: ['Ask the caregiver to explain each of the bruises', 'Wait for proof before telling anyone', 'Write "victim of abuse" in the chart', 'Talk with him alone, then report per policy'], answer: 3, why: 'Ask in private. A reasonable suspicion is enough: most states require a report for older adults. Chart what you see and his own words, not a verdict. Confronting the caregiver can put him in danger.' },
    { type: 'sata', tag: 'Second injury', plan: [TP.tbi, TP.fluid], q: 'Day 2 of a severe head injury, ICP 19. Which findings need action now? Select all that apply.',
      options: ['Temperature 38.9 °C', 'Glucose 158', 'Head turned to the right, collar tight', 'PaCO₂ 38', 'Na⁺ 128, was 138 yesterday'], answer: [0, 2, 4], why: 'Fever, blocked neck veins and falling sodium all raise ICP or hurt the brain. Glucose 158 and PaCO₂ 38 are in the usual goal.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Carney N, Totten AM, O’Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6-15. doi:10.1227/NEU.0000000000001432',
      'Hawryluk GWJ, et al. A management algorithm for patients with intracranial pressure monitoring: the Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC). Intensive Care Med. 2019. PMC6863785',
      'CRASH-3 Trial Collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3). Lancet. 2019;394:1713-1723. doi:10.1016/S0140-6736(19)32233-0',
      'CRASH Trial Collaborators. Effect of intravenous corticosteroids on death within 14 days in 10,008 adults with clinically significant head injury. Lancet. 2004. PMID 15474134',
      'Cooper DJ, Nichol AD, et al. Effect of early sustained prophylactic hypothermia on neurologic outcomes among patients with severe traumatic brain injury (POLAR). JAMA. 2018;320(21):2211-2220. doi:10.1001/jama.2018.17075',
      'Hutchinson PJ, et al. Trial of decompressive craniectomy for traumatic intracranial hypertension (RESCUEicp). N Engl J Med. 2016. PMID 27602507',
      'Bullock MR, et al. Guidelines for the surgical management of traumatic brain injury. Neurosurgery. 2006;58(3 Suppl).',
      'EMBOLISE trial: adjunctive middle meningeal artery embolization for subdural hematoma. N Engl J Med. 2024;391(20):1890-1900. PMID 39565988',
      'OXY-TC trial: intracranial pressure monitoring with and without brain tissue oxygen pressure monitoring for severe traumatic brain injury. Lancet Neurol. 2023;22:1005-1014. PMID 37863590',
      'Haydel MJ, et al. Indications for computed tomography in patients with minor head injury (New Orleans Criteria). N Engl J Med. 2000;343:100-105.',
      'Neurocritical Care Society. Guidelines for seizure prophylaxis in adults hospitalized with moderate-severe traumatic brain injury. Neurocrit Care. 2024;40(3):819-844. doi:10.1007/s12028-023-01907-x',
      'Vallejo MC, Kennedy LS, Dengler B, et al. Treatment of antithrombotic-associated intracranial hemorrhage in adults: a focused guideline update from the Neurocritical Care Society and the Society of Critical Care Medicine. Neurocrit Care. 2026;45:887-911. doi:10.1007/s12028-026-02601-4',
      'US Food and Drug Administration. Safety communication on andexanet alfa (Andexxa). December 18, 2025.',
      'Neurocritical Care Society. Emergency Neurological Life Support: traumatic brain injury protocol, versions 5.0 and 6.0.',
      'Patricios JS, et al. Consensus statement on concussion in sport: the 6th International Conference on Concussion in Sport, Amsterdam, October 2022. Br J Sports Med. 2023;57:695-711. PMID 37316210',
      'American College of Emergency Physicians. Clinical policy: critical issues in the management of adult patients presenting to the emergency department with mild traumatic brain injury. Ann Emerg Med. 2023;81:e63. PMC10617828',
      'StatPearls. Epidural hematoma (NBK518982); Basilar skull fractures (NBK470175); Second impact syndrome (NBK448119). Treasure Island, FL: StatPearls Publishing.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: only the CRASH-3 trial was read in full for this page. All other sources were checked as abstracts, guideline summaries and search extracts in December 2026. Usual teaching, not confirmed in a primary source: the glucose goal of 140–180 for brain injury, the halo sign and not plugging a leak, how bruises grow, signs of each kind of herniation, bone-side care, how to talk about abuse. Where sources differ: SpO₂ (never under 90; many want 94 or more), CO₂ with high ICP (35–40, one expert plan 35–38), seizure prevention (7 days in one guideline, another accepts giving it or not, and 7 days or less if given), brain oxygen monitoring (one trial found no benefit, another is still open), tranexamic acid (who benefits). ICP, CPP, CO₂ and osmotic numbers match the ICP and EVD care skill; reversal matches the Stroke lesson. Abuse reporting laws differ by state.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your trauma and massive-transfusion protocols, product labels, and your state\'s reporting law.'
  };
  window.SHOCK_DATA = D;
})();
