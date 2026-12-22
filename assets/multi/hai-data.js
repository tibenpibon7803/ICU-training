/*
 * Healthcare-associated infections — STANDARD-format lesson (Multisystem, test plan I.E.9). Page data for ShockUI (bedside, exam, quiz) + CardioUI meds
 * + LessonUI (redflags, case) + IcpUI icpick, icorder (assets/skills/icp.js) + HaiUI (assets/multi/hai.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 * No source was read in full for this page.
 *  WHAT COUNTS [S] about 1 in 38 hospital patients on any day in the 2023 survey (1 in 31 in 2015); about 60% of these infections not tied to a device or procedure: CDC news release July 15, 2026. [S] date of event on hospital day 3 or later, admission = day 1: NHSN chapter 2.
 *            [L] line or urinary catheter in for more than 2 days (cvc-data.js, foley-data.js); pneumonia after 48 h in the hospital or on the ventilator (pneumonia page). [T] surgical infection within 30 or 90 days, by operation.
 *  DAY COUNTER [S] 3-7% more risk for each catheter day: NHSN CAUTI chapter 7; the same range as bacteriuria per day in a review. Page arithmetic: 1 - (1 - p)^day. Day 1: 3-7, day 3: 9-20, day 5: 14-30, day 10: 26-52. Bacteria in urine, not always infection.
 *  LINE      [L] hub scrub 5 s minimum, many units 15 s; clear dressing 7 days, sooner if loose or damp; daily chlorhexidine wash: cvc-data.js (SHEA/IDSA/APIC 2022). [S] daily chlorhexidine bath in the ICU, high-quality evidence: search extract.
 *  CATHETER  [L] bag low and off the floor, closed system, no routine change, no antiseptic cleaning while it is in, no culture for smell or cloudiness: foley-data.js.
 *  VENT      [L] head of bed 30-45 degrees, brush teeth without chlorhexidine, light sedation + breathing trial, move, circuit only if soiled, cuff 20-30: pneumonia, ventilation complications, suctioning pages.
 *  SURGERY   [S] clip only if hair is in the way, antibiotic stops when the wound is closed, above 35.5 C, glucose 110-150 after surgery for all, below 110 harmful: SHEA/IDSA/APIC 2022 extracts and SHEA press release. [T] antibiotic within 1 h before the cut (2 h for vancomycin).
 *  C. DIFF   [S] test new, unexplained 3 or more loose stools in 24 h; many hospitals not within 48 h of a laxative: IDSA/SHEA 2017. [T] no test of cure. [T] sick patient on a laxative: call, test anyway.
 *            [S] fidaxomicin 200 mg twice a day for 10 days suggested first; vancomycin 125 mg by mouth 4 times a day for 10 days. Fulminant: vancomycin 500 mg 4 times a day by mouth or tube, rectal if ileus, with metronidazole 500 mg IV every 8 h: 2021 update.
 *            [S] severe: WBC 15,000 or more, or creatinine over 1.5; fulminant: low BP or shock, ileus, megacolon; surgery signs: Surgical Infection Society and AAST pages.
 *            [L] soap and water, sources differ; sporicidal cleaner; sign stays 48 h after diarrhea ends or longer: ppe-data.js. [S] SHEA 2022: soap and water preferred after care.
 *  CULTURES  [S] 2 to 4 sets, 10 mL in each bottle, 20-30 mL per set, contamination under 3%, 1% possible: CDC lab quality pages. [T] air bottle first with a butterfly, order of steps, no culture from an old IV.
 *  TIME-OUT  [S] review at 48-72 h: AAFP 2022, CDC Core Elements extracts.
 *  WASH, NOSE [S] everyone in the ICU, chlorhexidine wash + mupirocin: 44% fewer bloodstream infections of any germ (REDUCE MRSA 2013). Iodophor in the nose did less well (JAMA 2023). Not in eyes or ears, above the jaw off limits, let dry, no rinsing, compatible lotion, nose twice a day for 5 days: AHRQ protocol.
 *  C. AURIS  [S] contact precautions, EPA List P, tell the public health department and the next hospital: CDC. [L] CRE, MRSA signs: ppe-data.js.
 *  SEPSIS SIGN [L] RR 22 or more: SIRS page, sepsis check, rapid response skill.
 * PATIENTS (fictional), each used once. Counter: none. Rounds: Mrs. D, 67. Bedside: Mr. L, 62: 128/70 (MAP 89), 118/64 (82), 92/48 (63). Case: Mr. R, 71: 124/70 (88), 88/46 (60). Quiz: Ms. A, Mr. B, Mrs. C, Mr. E, Ms. F, Mr. G, Mrs. H, Mr. K.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', CVC = '../skills/central-line-care.html', FOL = '../skills/foley-care.html', PPE = '../skills/isolation-ppe.html', PNA = '../pulmonary/acute-respiratory-infection.html', VENT = '../pulmonary/mechanical-ventilation-complications.html', WND = '../skills/wound-drain-care.html', SEP = '../skills/rapid-response-sepsis.html#sepsis';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '9. Healthcare-associated infections' }],
    end: 'Done with hospital infections?',
    next: { pre: 'Next', label: 'Infectious diseases', href: 'infectious-diseases.html' },
    endLinks: [{ label: 'Skill: Central line care', href: CVC, icon: 'haline' }, { label: 'Skill: Foley catheter', href: FOL, icon: 'droplets' }, { label: 'Skill: Isolation and PPE', href: PPE, icon: 'hand' }]
  };
  D.page = {
    title: 'Healthcare-associated infections',
    lead: 'They came in without it. Clean hands, fewer tubes, early eyes.',
    eyebrow: 'CCRN test plan · Multisystem 9',
    format: { type: 'standard', min: 20 },
    hero: ['#0b2f3a', '#0f6674', '#ffc857'],
    chips: ['1 in 38 patients', 'Can it come out today?', 'Clean hands'],
    sections: [
      { id: 'key', nav: 'Key picture', title: 'Key picture: every tube is a door', components: ['hamap'] },
      { id: 'days', nav: 'Device days', title: 'Can it come out today?', components: ['hatabs@dayTabs', 'haround', 'hadays'] },
      { id: 'bed', nav: 'Bedside', title: 'Bedside: where is the fever from?', components: ['bedside'] },
      { id: 'hands', nav: 'Hands', title: 'Clean hands: which moment?', components: ['hahand'] },
      { id: 'bundle', nav: 'Bundles', title: 'Build the bundle', components: ['habundle'] },
      { id: 'cdiff', nav: 'C. diff', title: 'C. diff: test, treat, clean', components: ['hatabs@cdTabs', 'hadecide@stool', 'icpick@cd'] },
      { id: 'culture', nav: 'Cultures', title: 'Cultures: right test, right time', components: ['hatabs@cuTabs', 'icorder', 'hadecide@cult'] },
      { id: 'unit', nav: 'Whole unit', title: 'Protect the whole unit', components: ['icpick@unit'] },
      { id: 'drugs', nav: 'Drugs', title: 'Drug cards', components: ['meds'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: “The diarrhea stopped!”', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.hamap = { cols: 3, items: [
    { label: 'CLABSI', x: 148, y: 84, sev: 'critical', head: 'CLABSI: blood infection from a central line', rows: [['haline', 'Gets in', 'through the hub, the skin around it, a loose dressing.'], ['hand', 'Habit', '<b>scrub the hub, every time.</b> <a href="' + CVC + '#hub">How</a>', 'do'], ['eye', 'Clue', 'fever or chills, often after a flush. The skin can look normal.']] },
    { label: 'CAUTI', x: 306, y: 148, sev: 'moderate', head: 'CAUTI: urine infection from a catheter', rows: [['droplets', 'Gets in', 'along the tube, or back up from the bag.'], ['hand', 'Habit', '<b>take it out early.</b> Until then: bag low, tube closed. <a href="' + FOL + '#out">How</a>', 'do'], ['eye', 'Clue', 'fever, flank or low belly pain. Cloudy urine alone is not a clue.']] },
    { label: 'VAP', x: 84, y: 116, sev: 'severe', head: 'VAP: pneumonia on the ventilator', rows: [['lungs', 'Gets in', 'spit from the mouth slides past the cuff.'], ['hand', 'Habit', '<b>head up 30–45°, brush teeth, wake and wean.</b> <a href="' + PNA + '#prevent">Bundle lab</a>', 'do'], ['eye', 'Clue', 'needs more oxygen or PEEP, thick sputum, fever. VAE is the counting name for “the vent settings got worse”. <a href="' + VENT + '">More</a>']] },
    { label: 'SSI', x: 198, y: 78, sev: 'moderate', head: 'SSI: infection where the surgeon cut', rows: [['bandage', 'Gets in', 'skin germs during surgery, or dirty hands after it.'], ['hand', 'Habit', '<b>clean hands before you touch the dressing.</b> <a href="' + WND + '#cut">Incision care</a>', 'do'], ['eye', 'Clue', 'more pain, redness, pus or an open edge, days later.']] },
    { label: 'C. diff', x: 246, y: 100, sev: 'severe', head: 'C. diff: gut infection after antibiotics', rows: [['hatoilet', 'Gets in', 'antibiotics kill good gut germs, then swallowed spores grow.'], ['hand', 'Habit', '<b>gloves, gown, then soap and water.</b> Spores survive gel.', 'do'], ['eye', 'Clue', '3 or more new loose stools in 24 hours, belly pain, high WBC.']] },
    { label: 'Superbugs', x: 331, y: 98, sev: 'critical', head: 'MRSA, VRE, CRE, <i>Candida auris</i>', rows: [['habug', 'Gets in', 'rides on hands, rails, cuffs and stethoscopes.'], ['hand', 'Habit', '<b>clean hands and shared gear.</b> <i>C. auris</i> needs its own wipe (EPA List P). <a href="' + PPE + '">Signs</a>', 'do'], ['eye', 'Clue', 'often none: the patient carries it. Read the lab alert and the last hospital’s notes.']] }
  ], note: '<b>What counts?</b> It shows up on hospital day 3 or later (older rule: after 48 hours). Line or Foley: in for more than 2 days. After surgery: up to 30 or 90 days, depending on the operation.' };

  D.dayTabs = { tabs: [{ label: 'Play: 5 mornings', icon: 'bed', show: ['haround'] }, { label: 'Why it matters', icon: 'clock', show: ['hadays'] }] };
  D.haround = {
    who: '<b>Mrs. D, 67,</b> septic shock. You ask on rounds each morning: keep it, or take it out?',
    devs: [{ id: 'line', label: 'Central line', icon: 'haline' }, { id: 'foley', label: 'Foley', icon: 'droplets' }],
    days: [
      { cue: 'Norepinephrine is running. MAP 66. Urine each hour guides her fluids.', need: { line: true, foley: true }, keep: { line: '<b>Yes.</b> A vasopressor is a good reason.', foley: '<b>Yes.</b> Hourly urine changes her treatment.' }, out: { line: '<b>She needs it.</b> Norepinephrine is running in it.', foley: '<b>She needs it.</b> The team treats by hourly urine today.' } },
      { cue: 'Norepinephrine is off since 02:00, MAP 74. She has one small IV that leaks. Urine is good and no longer guides fluids. She can use a bedpan.', need: { line: true, foley: false }, keep: { line: '<b>For today, yes.</b> Her other IV is bad. Get two good ones now.', foley: '<b>An extra day.</b> “Easier” is not a reason. Bedpan, commode or an external catheter.' }, out: { line: '<b>Not yet.</b> She would have no safe IV. Fix that first, then ask again.', foley: '<b>Out.</b> Per order or your nurse-driven protocol. Watch for her first pee.' } },
      { cue: 'Two good IVs in her arms. Her antibiotic is safe in a small vein.', need: { line: false, foley: false }, keep: { line: '<b>An extra day.</b> “Just in case” is how lines get infected.', foley: '<b>An extra day.</b> Nothing needs it now.' }, out: { line: '<b>Out, per order.</b> Flat, hold pressure, airtight dressing.', foley: '<b>Out.</b> Better late than never.' } },
      { cue: 'She sits in the chair and eats lunch. Moving to the floor soon.', need: { line: false, foley: false }, keep: { line: '<b>An extra day.</b> Don’t send a line to the floor that nobody uses.', foley: '<b>An extra day.</b> It also ties her to the bed.' }, out: { line: '<b>Out.</b>', foley: '<b>Out.</b>' } },
      { cue: 'She walks to the door. Transfer today.', need: { line: false, foley: false }, keep: { line: '<b>An extra day.</b> The floor will ask why.', foley: '<b>An extra day.</b> The floor will ask why.' }, out: { line: '<b>Out.</b>', foley: '<b>Out.</b>' } }
    ],
    best: '<b>No extra days.</b> The device that is out can’t get infected.', some: '<b>Each one was a free chance for germs.</b> Ask every morning: “What is it for today?”'
  };
  D.hadays = { max: 14, lo: 3, hi: 7, text: function (d, lo, hi) { return '<b>About ' + lo + ' to ' + hi + ' of 100</b> patients would have bacteria in the urine by now.' + (d < 3 ? ' Good day to take it out.' : d < 7 ? ' What is it for today?' : ' And the count keeps climbing.'); }, note: 'Each figure = 5 patients. Red = low guess, orange = high guess. Our math from 3–7% a day (CDC). Bacteria alone is not yet an infection, but no catheter means no CAUTI. Lines follow the same idea.' };

  D.bedside = {
    stageTitle: 'Day', infoTitle: 'what is going on', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'NS', mapTarget: 65,
    teaching: 'New fever? Go <b>door by door</b>: lungs, line, urine, wound, gut. Look first, then culture what fits.',
    extras: [{ key: 'temp', label: 'Temp', unit: '°F', dec: 1 }, { key: 'fio2', label: 'FiO₂', unit: '%' }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 130 }, map: { lo: 65, hi: 105, critLo: 65, critHi: 130 }, spo2: { lo: 93, critLo: 88 }, rr: { lo: 12, hi: 21, critHi: 30 }, temp: { lo: 96.8, hi: 100.4, critLo: 95, critHi: 104 }, fio2: { hi: 50, critHi: 80 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'vent', label: 'Vent' }, { key: 'plan', label: 'Do' }],
    infoNote: 'Fictional patient.',
    stages: [
      { id: 'a', label: 'Day 2, stable', short: 'Day 2', sub: 'Stable', sev: 'normal', tag: 'no fever',
        vitals: { hr: 88, sbp: 128, dbp: 70, spo2: 96, rr: 16, pleth: 0.9, rhythm: 'sinus', temp: 98.9, fio2: 40 },
        patient: { mental: 1, rr: 16, urine: 0.5, conc: 0.2, airway: 'ett' },
        info: { story: '62, tube in after a car crash. Line and Foley too.', vent: 'FiO₂ 40%, PEEP 5', plan: 'Ask: which tube can go?' } },
      { id: 'b', label: 'Day 5, something new', short: 'Day 5', sub: 'Fever', sev: 'moderate', tag: '101.1 °F',
        vitals: { hr: 106, sbp: 118, dbp: 64, spo2: 93, rr: 22, pleth: 0.8, rhythm: 'sinus', temp: 101.1, fio2: 50 },
        patient: { mental: 1, rr: 22, urine: 0.35, conc: 0.4, airway: 'ett' },
        info: { story: 'First fever at 04:00. “Culture everything?”', vent: 'FiO₂ 50%, PEEP 5', plan: 'Check all doors, then call' } },
      { id: 'c', label: 'Day 6, the source shows', short: 'Day 6', sub: 'Sick', sev: 'critical', tag: 'VAP + sepsis',
        vitals: { hr: 124, sbp: 92, dbp: 48, spo2: 90, rr: 28, pleth: 0.55, rhythm: 'sinus', temp: 102.4, fio2: 60 },
        patient: { mental: 2, rr: 28, urine: 0.12, conc: 0.8, pallor: 0.3, crackles: 0.7, airway: 'ett' },
        info: { story: 'Suctioned every hour. X-ray: new white patch, left base.', vent: 'FiO₂ 60%, PEEP 8', plan: 'Sepsis steps: cultures, antibiotic within 1 hour' } }
    ],
    hotspots: [
      { id: 'tube', x: 330, y: 60, ax: 228, ay: 125, icon: 'lungs', title: 'Lungs and tube', short: 'Lungs', look: ['Sputum, cuff, vent needs'], now: ['Thin, clear. Suction twice a shift', 'More and thicker. Needs more oxygen', 'Thick, green, every hour. Here it is'] },
      { id: 'line', x: 150, y: 60, ax: 210, ay: 165, icon: 'haline', title: 'Central line', short: 'Line', look: ['Dressing, skin, chills after a flush'], now: ['Clean, dry, sealed', 'Still clean. No chills', 'Clean. Blood cultures will tell'] },
      { id: 'urine', x: 470, y: 300, ax: 380, ay: 262, icon: 'droplets', title: 'Urine', short: 'Urine', look: ['Bag low, no kink, pain?'], now: ['Clear yellow', 'Cloudy. No flank or belly pain', 'Little and dark: he is dry, from sepsis'] },
      { id: 'gut', x: 510, y: 150, ax: 320, ay: 215, icon: 'hatoilet', title: 'Belly and stool', short: 'Belly', look: ['Soft? How many stools?'], now: ['Soft. One formed stool', 'Soft. None today', 'Soft. One loose stool: not a C. diff test'] }
    ]
  };

  D.hahand = {
    names: ['Before you touch', 'Before a clean job', 'After body fluid', 'After the patient', 'After the room'],
    items: [
      { cue: 'You walk in to feel her pulse.', m: 1, use: 'gel', why: '<b>Clean before you touch,</b> even for ten seconds.' },
      { cue: 'You moved the bed rail. Now you will open the central line hub.', m: 2, use: 'gel', why: '<b>Right before the clean job.</b> The rail made your hands dirty again.' },
      { cue: 'You emptied the urine bag. Gloves are off, hands look clean.', m: 3, use: 'gel', why: '<b>Gloves leak.</b> Clean hands before the next job. Can you see dirt? Then soap.' },
      { cue: 'You only silenced the pump. You never touched her. You leave.', m: 5, use: 'gel', why: '<b>The pump counts too.</b> This one is missed a lot.' },
      { cue: '<b>C. diff</b> room. You turned the patient. Gown and gloves are off.', m: 4, use: 'soap', why: '<b>Spores wash off, gel does not kill them.</b> Rub, rinse, dry.' },
      { cue: '<b>Norovirus.</b> He vomited, and your hands feel wet under the gloves.', m: 3, use: 'soap', why: '<b>Gel is weak against norovirus.</b> Go to the sink.' }
    ],
    done: '<b>Before, before, after, after, after.</b> Gloves never replace clean hands.',
    note: 'Sources differ on gel after <i>C. diff</i> care: many hospitals want the sink every time, some only in outbreaks. Gloves always. Follow your sign. <a href="' + PPE + '#hands">How long to rub</a>'
  };

  D.habundle = { sets: [
    { label: 'Line', title: 'Stop CLABSI', items: [
      { t: 'Ask daily: still needed?', ok: 1, why: '<b>The strongest step.</b> No line, no line infection.' },
      { t: 'Scrub the hub, let it dry', ok: 1, why: '<b>At least 5 seconds,</b> many units 15. Before every syringe.' },
      { t: 'Chlorhexidine wash every day', ok: 1, why: '<b>Fewer germs on the skin,</b> fewer in the blood.' },
      { t: 'Dressing dry and sealed', ok: 1, why: '<b>Loose, wet or bloody? Change it now,</b> not on day 7.' },
      { t: 'New line every week', why: 'A new hole on a calendar does not lower infection. Change a line for a reason.' },
      { t: 'Antibiotic “to protect the line”', why: 'It does not protect, and it breeds resistance and <i>C. diff</i>.' }], done: '<b>Shield full.</b> <a href="' + CVC + '">Central line skill page</a>' },
    { label: 'Foley', title: 'Stop CAUTI', items: [
      { t: 'Ask daily: still needed?', ok: 1, why: '<b>Most of the risk is time.</b>' },
      { t: 'Bag low, never on the floor', ok: 1, why: '<b>Urine must run down, not back.</b> Also during transport.' },
      { t: 'Keep the system closed', ok: 1, why: '<b>Samples come from the port.</b> Never pull the tubes apart.' },
      { t: 'Tube secured, no kinks', ok: 1, why: '<b>No pulling, no pooling.</b>' },
      { t: 'New catheter every week', why: 'Change it for blockage, infection or a broken system, not by the calendar.' },
      { t: 'Antiseptic on the opening daily', why: 'Soap and water with the bath is enough. Antiseptic every day does not help.' }], done: '<b>Shield full.</b> <a href="' + FOL + '">Foley skill page</a>' },
    { label: 'Vent', title: 'Stop VAP', items: [
      { t: 'Head of bed 30–45°', ok: 1, why: '<b>Less stomach fluid in the lungs,</b> if his spine and BP allow it.' },
      { t: 'Brush the teeth', ok: 1, why: '<b>Brush, moisten, suction.</b> A toothbrush beats a rinse.' },
      { t: 'Wake up and breathe daily', ok: 1, why: '<b>Tube out sooner.</b> Light sedation, then a breathing trial.' },
      { t: 'Get him moving', ok: 1, why: '<b>Edge of bed, chair.</b> Stronger cough, fewer vent days.' },
      { t: 'Chlorhexidine mouth rinse for all', why: 'No longer routine: no clear gain, possible harm. Your unit may differ.' },
      { t: 'New vent circuit every day', why: 'Opening it lets germs in. Change it when it is dirty or broken.' }], done: '<b>Shield full.</b> <a href="' + PNA + '#prevent">Bundle lab</a>' },
    { label: 'Surgery', title: 'Stop SSI', items: [
      { t: 'Clip hair, never shave', ok: 1, why: '<b>Razors cut the skin.</b> Clip only if hair is in the way.' },
      { t: 'Antibiotic just before the cut', ok: 1, why: '<b>Usually within 1 hour,</b> vancomycin within 2. Then stop when the wound is closed.' },
      { t: 'Keep the patient warm', ok: 1, why: '<b>Above 35.5 °C (95.9 °F).</b> Cold skin gets less blood and heals badly.' },
      { t: 'Glucose 110–150 after surgery', ok: 1, why: '<b>For all patients,</b> per insulin protocol. Under 110 is dangerous.' },
      { t: 'Antibiotics until drains are out', why: 'Extra days add harm, not safety.' },
      { t: 'Open the dressing each shift to look', why: 'Each look lets germs in. Follow the surgeon’s order. Soaked or smelly? Call.' }], done: '<b>Shield full.</b> <a href="' + WND + '#cut">Incision care</a>' }
  ] };

  D.cdTabs = { tabs: [{ label: 'Send the stool?', icon: 'flask', show: ['hadecide@stool'] }, { label: 'Treat + clean', icon: 'hapill', show: ['icpick@cd'] }] };
  D.stool = { title: 'Send the C. diff test?', opts: [{ id: 'y', label: 'Send it', icon: 'check' }, { id: 'n', label: 'Don’t send', icon: 'haban' }], items: [
    { cue: '4 watery stools since midnight. Day 6 of ceftriaxone. No laxative, no new tube feeding.', ans: 'y', why: '3 or more new loose stools in 24 hours with no other reason. <b>Sign on the door now,</b> don’t wait for the lab.' },
    { cue: '3 loose stools today. She got senna and polyethylene glycol last night and this morning. Belly soft, no fever.', ans: 'n', why: '<b>Laxatives first.</b> Ask to stop them, then look again after about 48 hours. A healthy carrier can test positive.' },
    { cue: 'Treated for C. diff. Stools are formed again. “Send one more to prove he is cured?”', ans: 'n', why: 'The test can stay positive for weeks in a cured patient. <b>Follow the stools, not the lab.</b>' },
    { cue: '6 watery stools, belly pain, WBC 24,000, day 8 of antibiotics. He had one senna yesterday.', ans: 'y', why: '<b>Sick beats the laxative rule.</b> Call and send it. Your hospital may need a provider to approve.' }
  ], done: '<b>New, loose, 3 or more, no laxative, or sick.</b> Never test a formed stool.' };
  D.cd = { cols: 4, items: [
    { label: 'First time', icon: 'hapill', sev: 'info', rows: [['hapill', 'Suggested first', '<b>fidaxomicin 200 mg</b> by mouth twice a day, 10 days. It comes back less often.'], ['hapill', 'Or', '<b>vancomycin 125 mg by mouth</b> 4 times a day, 10 days.'], ['haban', 'Never', '<b>IV vancomycin for C. diff:</b> it does not reach the gut.', 'nv'], ['check', 'Also', 'ask: can the other antibiotic stop? No loperamide.', 'do']] },
    { label: 'Very sick', icon: 'warn', sev: 'critical', rows: [['warn', 'Fulminant', 'low BP or shock, bowel stops, or a huge colon.'], ['hapill', 'Orders', '<b>vancomycin 500 mg</b> by mouth or tube 4 times a day <b>+ metronidazole 500 mg IV</b> every 8 hours. Bowel not moving? Vancomycin <b>rectally</b> too.'], ['info', 'Labs', 'severe: WBC 15,000 or more, or creatinine over 1.5.']] },
    { label: 'Surgeon', icon: 'scalpel', sev: 'critical', rows: [['phone', 'Call early if', 'hard or swelling belly, more pain, rising pressor, new confusion, lactate up, breathing fails.', 'do'], ['warn', 'Trap', '<b>stools stop and the belly grows:</b> that is worse, not better.', 'nv']] },
    { label: 'Room', icon: 'hatoilet', sev: 'moderate', rows: [['hand', 'You', 'gown, gloves, own toilet, own cuff. <b>Soap and water</b> on the way out.'], ['flask', 'Clean', '<b>bleach or another spore killer</b> (EPA List K), wet for the time on the label.'], ['clock', 'Sign stays', 'at least 48 hours after diarrhea ends. Many keep it the whole stay.']] }
  ] };

  D.cuTabs = { tabs: [{ label: 'Blood culture', icon: 'blood', show: ['icorder'] }, { label: 'Culture or not?', icon: 'droplets', show: ['hadecide@cult'] }] };
  D.icorder = {
    title: 'A clean blood culture', intro: 'New fever, cultures ordered. A dirty sample means days of wrong antibiotics. Goal: under 3 of 100 dirty, and 1 is possible.',
    items: [
      { id: 'vein', text: 'Clean hands, pick a fresh vein', after: [], early: '', why: 'Not an old IV. From the line only if ordered, paired with a vein.' },
      { id: 'tops', text: 'Pop the caps, scrub the bottle tops', after: ['vein'], early: 'Hands and vein first.', why: 'The cap is a dust cover. The top is not sterile.' },
      { id: 'skin', text: 'Scrub the skin, let it dry', after: ['tops'], early: 'Get the bottles ready first, so the clean skin does not wait.', why: 'Drying does the killing. <b>Don’t touch the spot again.</b>' },
      { id: 'draw', text: 'Draw, 10 mL in each bottle', after: ['skin'], early: 'The skin is not ready.', why: 'Too little blood misses the germ. Butterfly? Fill the air (aerobic) bottle first.' },
      { id: 'second', text: 'Second set from another site', after: ['draw'], early: 'Finish the first set.', why: 'A skin germ in one set only is often dirt. In both sets: believe it.' },
      { id: 'label', text: 'Label at the bedside: site and time', after: ['second'], early: 'Nothing to label yet.', why: 'Label each set before you leave the room.' },
      { id: 'abx', text: 'Give the antibiotic', after: ['label'], early: 'Cultures first when it takes only minutes. In shock, never let them delay the drug.', why: 'In septic shock: within 1 hour.' }
    ],
    done: 'Clean, full, two sites, labeled, then treat.'
  };
  D.cult = { title: 'Send a culture?', opts: [{ id: 'y', label: 'Culture', icon: 'flask' }, { id: 'n', label: 'No culture', icon: 'haban' }], items: [
    { cue: 'Foley day 6. Urine is cloudy and smells. No fever, no pain, clear head.', ans: 'n', why: '<b>Smell is not infection.</b> Ask if the Foley can go.' },
    { cue: 'Foley day 6. Chills, 102.2 °F, flank pain.', ans: 'y', why: 'He has signs. <b>From the port, never the bag.</b> In for weeks? Ask about a new catheter first.' },
    { cue: 'Line day 8. New fever 101.8 °F, BP drifting down, clean-looking site.', ans: 'y', why: 'Two blood sets: one from the line, one from a vein, per order. <b>Think <a href="' + SEP + '">sepsis</a>.</b>' },
    { cue: 'On the vent, thin clear sputum, no fever, settings the same. “It’s Monday, send a sputum.”', ans: 'n', why: 'Every tube grows something by day 5. <b>No change, no culture.</b>' },
    { cue: 'The line is out, no fever. “Send the tip?”', ans: 'n', why: 'A tip alone proves nothing. Send it only when asked for a suspected line infection.' }
  ], done: '<b>Culture the patient’s signs, not the routine.</b> A needless culture becomes a needless antibiotic, then <i>C. diff</i>.' };

  D.unit = { cols: 4, items: [
    { label: 'Time-out', icon: 'clock', sev: 'info', rows: [['clock', 'When', '<b>48 to 72 hours</b> after the first antibiotic dose.'], ['hatalk', 'Ask', '“Cultures are back. Still infected? Can we go narrower? Pill instead of IV? What is the stop date?”', 'do'], ['info', 'Why you', 'you see the culture, the diarrhea and the IV first.']] },
    { label: 'Daily wash', icon: 'habath', sev: 'info', rows: [['habath', 'Do', '<b>chlorhexidine from the jaw down</b>, every ICU day. Folds, groin, around lines.', 'do'], ['clock', 'Then', 'let it dry. <b>Don’t rinse.</b> Only lotion that is approved with it.'], ['haban', 'Keep out of', 'eyes and ears. Not with an allergy.', 'nv']] },
    { label: 'Nose', icon: 'face', sev: 'info', rows: [['hapill', 'What', '<b>mupirocin</b> in each nostril twice a day for 5 days, per order.'], ['info', 'Proof', 'washing everyone in the ICU + mupirocin: <b>44% fewer</b> bloodstream infections in a large US trial. Iodine in the nose did less well.']] },
    { label: 'Outbreak', icon: 'phone', sev: 'severe', rows: [['warn', 'Think it when', 'two patients share the same germ, or <b>one</b> has <i>C. auris</i> or CRE. Or staff and patients all vomit.'], ['phone', 'Tell', 'charge nurse and <b>infection prevention, the same shift</b>. They call public health.', 'do'], ['bed', 'Handoff', 'say the germ and the sign <b>before</b> CT or transfer.', 'do']] }
  ], note: 'Which patients get the wash or the nose drug differs by hospital: follow your policy.' };

  D.meds = {
    labels: { give: 'Use', hold: 'Watch / stop', tap: 'Tap a card to flip', all: 'All' },
    items: [
      { id: 'fdx', name: 'Fidaxomicin', icon: 'hapill', tag: 'C. diff, first choice', dose: '200 mg by mouth twice a day, 10 days', give: ['Suggested before vancomycin (2021)', 'Costly: ask early about discharge supply'], hold: ['Allergy to a macrolide: tell the provider', 'Too little data in fulminant disease'] },
      { id: 'vpo', name: 'Vancomycin by mouth', icon: 'hapill', tag: 'C. diff', dose: '125 mg 4 times a day, 10 days. Fulminant: 500 mg', give: ['Stays in the gut, where the germ is', 'By tube or <b>rectally</b> when the bowel stops'], hold: ['<b>The order says IV for C. diff? Call</b>', 'Levels are usually not needed. Ask if kidneys fail and the gut is inflamed'] },
      { id: 'mtz', name: 'Metronidazole IV', icon: 'drop', tag: 'only if fulminant', dose: '500 mg IV every 8 hours', give: ['<b>Added</b> to vancomycin, never alone, in fulminant C. diff'], hold: ['Numb feet, seizures, confusion: call', 'Raises warfarin effect: watch INR'] },
      { id: 'mup', name: 'Mupirocin, nose', icon: 'face', tag: 'clears MRSA', dose: 'Both nostrils, twice a day, 5 days', give: ['With the daily chlorhexidine wash', 'Press nostrils together, massage 1 minute'], hold: ['Nasal packing or allergy: skip, tell the team'] }
    ]
  };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'haline', label: 'Chills after a flush', when: 'central line in', sev: 'critical', signs: ['Shaking, fever, BP falls'], do: ['<b>Stop using the line, call.</b> A pressor is in it? Keep it running until there is another access', 'Paired cultures, sepsis steps'] },
    { icon: 'gi', label: 'C. diff, belly swells', when: 'stools slow down', sev: 'critical', signs: ['Hard belly, low BP, WBC very high'], do: ['<b>Rapid response + surgeon.</b> Nothing by mouth until told, lactate, X-ray or CT'] },
    { icon: 'lungs', label: 'Vent needs jump', when: 'after stable days', sev: 'severe', signs: ['More FiO₂ or PEEP, thick sputum'], do: ['Rule out a plug, a leak and a moved tube. Then <b>think VAP</b>: call, culture per order'] },
    { icon: 'brain', label: 'Confused, cold or fast', when: 'any device, any day', sev: 'critical', signs: ['RR 22 or more, low BP, less urine. <b>May have no fever</b>'], do: ['<b>Think sepsis.</b> <a href="' + SEP + '">First steps</a>'] }
  ] };

  D.case = {
    title: 'Mr. R, 71, day 9 in the ICU',
    intro: 'Pneumonia, getting better. Day 9 of antibiotics. Tonight: <b>5 watery stools</b>. No laxatives, no new tube feeding.',
    tiles: [{ key: 'temp', label: 'Temp', unit: '°F' }, { key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'st', label: 'Stools', unit: '/day' }],
    start: { temp: '100.6', hr: 98, sbp: 124, dbp: 70, st: '5' },
    steps: [
      { label: 'First', cue: 'It smells like C. diff. What do you do first?', options: [
        { text: 'Send the stool, add the sign when it is positive', why: 'Hours of spores on rails and hands by then.' },
        { text: 'Enteric sign, gown and gloves, then send it', ok: true, why: 'Suspected is enough. The test is positive 3 hours later.' },
        { text: 'Give loperamide so that he can sleep', why: 'It traps the toxin inside. Not before C. diff is ruled out.' }] },
      { label: 'Order', cue: 'The order reads: <b>vancomycin 125 mg IV</b> every 6 hours for C. diff.', options: [
        { text: 'Hang it slowly over 60 minutes', why: 'IV vancomycin does not reach the gut.' },
        { text: 'Hold it until the level is back', why: 'The dose is not the problem. The route is.' },
        { text: 'Call: this should be by mouth', ok: true, why: 'The provider changes it to oral. You also ask if the pneumonia antibiotic can stop. It can: day 9 is enough.' }] },
      { label: 'Leaving', cue: 'You changed his bed. Gown and gloves are off. Your hands look clean.', options: [
        { text: 'Soap and water at the sink', ok: true, why: 'Rubbing and rinsing carries spores away. His cuff and stethoscope stay in the room.' },
        { text: 'Two pumps of gel at the door', why: 'Gel does not kill spores. Two pumps don’t either.' },
        { text: 'Nothing, since you wore gloves', why: 'Gloves leak, and hands get dirty when they come off.' }] },
      { label: 'Day 11', cue: '<b>Day 11.</b> “Good news, no stool since midnight!” His belly is round and tight. He is confused.', vitals: { temp: '102.0', hr: 126, sbp: 88, dbp: 46, st: '0' }, options: [
        { text: 'Chart that the drug works', why: 'Look at the BP and the belly.' },
        { text: 'Rapid response and a surgeon now', ok: true, why: 'Low BP and a bowel that stopped: fulminant C. diff. WBC is 38,000, the CT shows a huge colon.' },
        { text: 'Ask for a laxative to get him going', why: 'A stretched, sick colon can tear.' }] },
      { label: 'New plan', cue: 'He gets fluids and norepinephrine. Which orders fit?', options: [
        { text: 'More oral vancomycin, rectal too, plus IV metronidazole', ok: true, why: 'Vancomycin 500 mg by tube and rectally, metronidazole by IV because the gut is not moving. The surgeon stays close.' },
        { text: 'Stop oral drugs and give IV vancomycin at a higher dose', why: 'No IV dose of vancomycin treats the inside of the colon.' },
        { text: 'Switch to fidaxomicin alone, since vancomycin has failed', why: 'Too little data in fulminant disease. Vancomycin is the drug here.' }], after: { temp: '101.2', hr: 108, sbp: 104, dbp: 58, st: '0' } }
    ],
    summary: '<b>Take-home:</b> sign first, vancomycin by mouth, soap and water. When stools stop and the belly grows, call. The best step came before: fewer antibiotic days.'
  };

  var TP = { hai: 'Healthcare-associated infections', prev: 'Monitor and implement strategies to prevent hospital acquired infections', sep: 'Early sepsis identification' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['9. ' + TP.hai] }, { label: 'Nursing actions', icon: 'check', items: [TP.prev, TP.sep] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Remove it', plan: [TP.hai, TP.prev], q: 'Ms. A, day 5, has been off vasopressors for 24 hours and has two good IVs. Her triple-lumen line is clean and works well. What should the nurse do on rounds?',
      options: ['Ask for a preventive antibiotic', 'Ask for a new line at another site', 'Ask if the line can come out', 'Ask for cultures from each lumen'], answer: 2, why: 'She no longer needs it. Taking it out ends the risk. Routine changes, antibiotics and cultures without signs do not prevent infection.' },
    { tag: 'What counts', plan: [TP.hai], q: 'Mr. B was admitted on Monday with a broken hip and clear lungs. On Thursday he has a fever and a new pneumonia. How is it counted?',
      options: ['Healthcare-associated', 'Present on admission', 'Community-acquired', 'Ventilator-associated'], answer: 0, why: 'Monday is day 1, Thursday is day 4. New infections on day 3 or later count as healthcare-associated. He was never on a ventilator.' },
    { tag: 'Stool test', plan: [TP.hai, TP.prev], q: 'Mrs. C has 3 loose stools today. She had two doses of a laxative since last night. Her belly is soft, temperature 98.8 °F, WBC 8,000. Which action is best?',
      options: ['Send a C. diff test right away', 'Start oral vancomycin and send a test', 'Give loperamide and keep the laxative', 'Ask to stop the laxative, then recheck'], answer: 3, why: 'The laxative explains the stools and she is not sick. A test now could find harmless carriage and lead to needless treatment.' },
    { tag: 'Route', plan: [TP.hai], q: 'Mr. E has his first C. diff infection, with normal BP and a soft belly. Which order should the nurse question?',
      options: ['Fidaxomicin 200 mg by mouth twice a day', 'Vancomycin 1 g IV every 12 hours', 'Contact enteric precautions', 'Stop the ceftriaxone if possible'], answer: 1, why: 'IV vancomycin does not reach the inside of the colon. Fidaxomicin or vancomycin by mouth treats C. diff.' },
    { tag: 'Culture', plan: [TP.hai, TP.sep], q: 'One of two blood culture sets from Ms. F grows a common skin germ. She has no fever and feels well. What does this most likely mean?',
      options: ['A dirty sample from the skin', 'A sure sign of a line infection', 'A sample with too much blood', 'A lab error with the labels'], answer: 0, why: 'A skin germ in only one set of a well patient points to contamination. This is why two sets from two sites, a good scrub and dry skin matter. The provider decides.' },
    { tag: 'VAP', plan: [TP.hai, TP.prev], type: 'sata', q: 'Mr. G is on the ventilator. Which steps help prevent pneumonia? Select all that apply.',
      options: ['Head of bed at 30 to 45 degrees', 'A new ventilator circuit each day', 'Toothbrushing and mouth suction', 'Daily wake-up and breathing trial', 'Deep sedation so he does not cough'], answer: [0, 2, 3], why: 'Head up, clean teeth and fewer ventilator days work. Opening the circuit daily adds germs. Deep sedation keeps the tube in longer.' },
    { tag: 'Time-out', plan: [TP.hai, TP.prev], q: 'Mrs. H has had two broad antibiotics for 3 days. Her culture grows one germ that a simple drug kills. She is better. What should the nurse suggest?',
      options: ['Keep both drugs, since she is better', 'Add a third drug until she goes home', 'Ask about changing to the simpler drug', 'Stop all antibiotics before the call'], answer: 2, why: 'At 48 to 72 hours, results are back: narrow the drug and set a stop date. This lowers the risk of C. diff and resistance. The nurse asks, the provider orders.' },
    { tag: 'Danger', plan: [TP.hai, TP.sep], q: 'Mr. K, day 3 of C. diff treatment, had 8 stools yesterday and none today. His belly is hard and swollen, BP 86/44. What should the nurse do first?',
      options: ['Give a stool softener tonight', 'Call a rapid response', 'Document that he improves', 'Repeat the C. diff test'], answer: 1, why: 'Low BP with a silent, swollen belly is fulminant C. diff. He needs help now, a surgeon, and vancomycin by tube and rectally with IV metronidazole.' }
  ];
  D.refs = {
    list: [
      'Centers for Disease Control and Prevention. New CDC data shows decline in healthcare-associated infections. News release, July 15, 2026.',
      'Centers for Disease Control and Prevention, National Healthcare Safety Network. Identifying healthcare-associated infections (HAI) for NHSN surveillance. In: NHSN Patient Safety Component Manual, Chapter 2. January 2026.',
      'Centers for Disease Control and Prevention, National Healthcare Safety Network. Urinary tract infection (catheter-associated urinary tract infection [CAUTI] and non-catheter-associated urinary tract infection [UTI]) events. In: NHSN Patient Safety Component Manual, Chapter 7.',
      'Johnson S, Lavergne V, Skinner AM, et al. Clinical practice guideline by the Infectious Diseases Society of America (IDSA) and Society for Healthcare Epidemiology of America (SHEA): 2021 focused update guidelines on management of Clostridioides difficile infection in adults. Clin Infect Dis. 2021;73(5):e1029-e1044.',
      'McDonald LC, Gerding DN, Johnson S, et al. Clinical practice guidelines for Clostridium difficile infection in adults and children: 2017 update by the Infectious Diseases Society of America (IDSA) and Society for Healthcare Epidemiology of America (SHEA). Clin Infect Dis. 2018;66(7):e1-e48.',
      'Kociolek LK, et al. Strategies to prevent Clostridioides difficile infections in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2023. PMC10917144.',
      'Calderwood MS, Anderson DJ, Bratzler DW, et al. Strategies to prevent surgical site infections in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2023;44(5):695-720. PMC10867741.',
      'Buetti N, et al. Strategies to prevent central line-associated bloodstream infections in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2022;43(5):553-569. PMC9096710.',
      'Centers for Disease Control and Prevention. Preventing adult blood culture contamination: a quality tool for clinical laboratory professionals.',
      'Huang SS, et al. Targeted versus universal decolonization to prevent ICU infection. N Engl J Med. 2013. PMID 23718152.',
      'Huang SS, et al. Nasal iodophor antiseptic vs nasal mupirocin antibiotic in the setting of chlorhexidine bathing to prevent infections in adult ICUs. JAMA. 2023. PMC10565599.',
      'Agency for Healthcare Research and Quality. Universal ICU decolonization: an enhanced protocol. ahrq.gov/hai/universal-icu-decolonization.',
      'Centers for Disease Control and Prevention. Candida auris: infection control guidance. cdc.gov/candida-auris/hcp/infection-control.',
      'Centers for Disease Control and Prevention. Core elements of hospital antibiotic stewardship programs. cdc.gov/antibiotic-use/hcp/core-elements/hospital.html.',
      'Health care-associated infections: best practices for prevention. Am Fam Physician. 2022;105(3):262.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and summaries of these sources. None was read in full for this page. Line, Foley, ventilator and isolation facts match our skill pages. Common teaching without a source text: the 30 or 90 days after surgery, antibiotic timing before the cut, no test after a cure, the order of blood culture steps. The Foley day counter is our own math. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders and your hospital’s infection prevention policies.'
  };
  window.SHOCK_DATA = D;
})();
