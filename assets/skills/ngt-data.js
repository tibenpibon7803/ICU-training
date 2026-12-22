/*
 * NG tube and tube feeding — a supporting SKILL page in Nursing skills (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, tiles, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags, case)
 * + LinesUI apcheck (assets/skills/lines.js) + CvcUI cltrouble (assets/skills/cvc.js) + NgtUI (assets/skills/ngt.js). Audience: bedside nurses.
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search summary or secondary copy only.
 * Read in full: Boeykens 2023 (PMC10439641) and Preiser 2021 (PMC8669237, which quotes the 2016 SCCM/ASPEN and 2019 ESPEN wording side by side).
 *  - Nose-earlobe-xiphoid (NEX) right at best in 72.4%, often too short; CoNEX = NEX x 0.38696 + 30.37 + 6 cm; 218 ICU patients, one center, all tips
 *    > 3 cm in the stomach; not in guidelines yet: Boeykens 2023 [F]. The rounded results match its Table 1 (checked by script).
 *  - X-ray = reference standard, but 12 of 21 tube deaths in a UK report came from misread films; air "whoosh" test unsafe, never use; pH cut-off 5,
 *    strips hard to read between 5 and 6; half of end checks above the cut-off; CO2 detects the airway during passing, not the sole check: Boeykens 2023 [F].
 *    UK policies use 5 or 5.5 [S]. Feed buffers acid, so pH helps less with continuous feeding: nursing reviews [S]. Acid blockers raising pH: general pharmacology.
 *  - 14 of 740 tubes went into the airway, 13 of the 14 patients were intubated: Boeykens 2023 [F]. 1.9% of 9,931 thin tubes in the airway, 35 pneumothoraces:
 *    AACN practice alert, public part [F]; the recommendations are behind a login [S]: X-ray before first use, two or more bedside methods during passing,
 *    no air or bubbling test, mark the exit site, check the position every 4 hours [S]. Gastric suction tubes later used for feeding are included [S].
 *  - No blind nasal tube with basilar skull or major face fracture; recent nose, throat, esophageal surgery; clotting problems = relative: StatPearls, AMBOSS,
 *    OpenRN [S]. Oral route considered instead: AMBOSS [S]. Never move a surgeon's tube: standard teaching, no source text found.
 *    Varices: not an absolute contraindication without active bleeding or recent banding (ACG 2018, ESPEN 2020); StatPearls is stricter [S].
 *  - Salem sump: two channels, blue air vent open, never closed while on suction, air may be injected to clear it; continuous 30-40 mmHg or intermittent up to 120:
 *    Argyle manual [S]. OpenRN: low suction up to 80 mmHg, usually intermittent [S]; Merck: intermittent, to avoid ulcers [S]. The page gives no mmHg: "as ordered".
 *    Tail above the stomach, no fluid in it: teaching sites [S]. Sump sizes 14-18 Fr: product lists [S]. Small-bore 8-12 Fr: usual sizes, not found in a cited source.
 *    PEG often about 18-20 Fr; tube through the skin when needed for 4 weeks or more: Preiser 2021 [F].
 *  - Start within 24-48 h, low dose; hold in uncontrolled shock or while being resuscitated, bowel ischemia, obstruction, uncontrolled GI bleeding; restart low once
 *    controlled: SCCM/ASPEN 2016 and ESPEN 2019 as quoted in Preiser 2021 [F]. NUTRIREA-2: full early feeding on pressors, more bowel ischemia [F, same].
 *    No agreed norepinephrine cut-off: review 2020 [S]. So the page gives no number.
 *  - Residuals: not routine; if a unit measures, do not hold under 500 mL without other signs of intolerance: SCCM/ASPEN 2016, in Preiser 2021 [F]. ESPEN: delay when
 *    above 500 mL in 6 h [F, same]. AACN aspiration alert (2016/2018) lists residuals among 4-hourly signs [S]: stated on the page as a difference.
 *  - Trophic rate 10-20 mL/h: review [S]. To goal over 24-48 h at high NUTRITION risk, while watching for refeeding (SCCM/ASPEN 2016, expert consensus) vs slower,
 *    70% or less at first (ESPEN 2019): Preiser 2021 [F]. ASPEN 2022 (Compher): 12-25 kcal/kg/day in the first 7-10 days [S]; the page says only "less food".
 *  - Head of bed 30-45 degrees: AACN alert, hospital guides [S]; same as skin-data.js and acute-respiratory-infection-data.js.
 *  - Hang time: open liquid 8 h, powder mixed 4 h, closed 24-48 h per maker: ASPEN care pathway [S]; open set every 24 h: 2009 ASPEN summary [S].
 *  - Flush 30 mL every 4 h: Merck Manual, ASPEN home checklist [S]. 15 mL or more before and after each drug: ASPEN 2026 leaflet [S]. NHS uses 30 mL [S].
 *    Sterile water for weak immune system or small-bowel tube: UK guidance speaks of sterile syringes; policies vary, so "per policy".
 *  - Blue dye: FDA advisory 2003, 12 deaths reported, cause not proven [S].
 *  - Volume-based catch-up: PEP uP protocol, top rate 150 mL/h [S]. Calculator limits: 2,400 mL / 16 h = 150 mL/h, so the goal rate never passes that cap. Arithmetic checked by script.
 *  - Refeeding: phosphate, K, Mg at least daily in week 1; phosphate < 0.65 mmol/L (2.0 mg/dL) or a drop > 0.16 mmol/L (0.5 mg/dL): check 2-3 times a day, replace,
 *    hold energy down for 48 h: ESPEN in Preiser 2021 [F]. Thiamine 100 mg before food or dextrose; labs every 12 h for 3 days in high risk: ASPEN 2020 [S].
 *  - Phenytoin: feeds off 2 h before and after; warfarin 1-2 h; ciprofloxacin 2 h, but IV or another antibiotic first: NHS Specialist Pharmacy Service [S].
 *    Ciprofloxacin oral suspension: not through a feeding or NG tube: Drugs.com and a Wikidoc copy of the label directions [S]; FDA label itself not opened. Levothyroxine: 30 min to 2 h in different
 *    sources; weekly thyroid tests advised in one study [S]. The page says "ask pharmacy" for all four.
 *  - Unclogging: warm water, 30-60 mL syringe, back and forth, wait 5 min, repeat; then enzyme + bicarbonate; no cola or cranberry: UVA Parrish 2014, Utah project [S].
 *    Never a stylet: maker and safety teaching, no source text found.
 *  - Bridle: fewer tubes pulled out (OR 0.16), more nosebleeds or ulcers: meta-analysis and systematic review [S].
 *  - Diarrhea: feeding usually goes on; drugs with sorbitol and C. difficile are common causes: reviews, NEJM summary 1990 [S].
 *  - Stomach suction loses acid, chloride and K: metabolic alkalosis: nursing references [S].
 *  - PEG tract forms in about 2-4 weeks; out within 4 weeks = no blind replacement (StatPearls; UVA 2021); a 2026 surgical guide uses 2 weeks; RCH 12 weeks [S].
 *    External bumper 1-2 cm from the skin: ESGE 2020 [S].
 *  - Removal: 10-20 mL of air, breath held, pinch, steady pull: OpenRN [S].
 *  - Usual practice, no source text found: suction off 30-60 min after meds, pulling tape and mouth care steps, chloride-rich fluid for alkalosis from suction,
 *    no loperamide before C. difficile is ruled out, lung collapse after a tube leaves the lung (watch and X-ray).
 *  - Case arithmetic: 1,440 / 24 = 60; 60 x 10 h = 600; 1,440 - 600 = 840; 840 / 10 h = 84 mL/h. Checked by script.
 * Test-plan wording in D.exam is quoted verbatim from assets/site/curriculum.js. Fictional patients. Teaching values only.
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: NG tube' }],
    end: 'Done with the tube?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Suctioning and trach care', href: 'suctioning-trach-care.html', icon: 'lungs' },
      { label: 'Related: Skin and pressure injury', href: 'skin-pressure-injury.html', icon: 'bandage' }
    ]
  };

  D.page = {
    title: 'NG Tube and Tube Feeding',
    lead: 'Right tube, right place, right rate. And know when to stop.',
    eyebrow: 'Nursing skills · Tubes and nutrition',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#0e6172', '#c77700'],
    chips: ['X-ray before first use', 'Head up 30–45°', 'Never the air test', 'Flush 30 mL every 4 h'],
    sections: [
      { id: 'tubes', nav: 'Which tube', title: 'Which tube is it?', sub: 'Tap a tube. The yellow dot is the tip.', components: ['ngtubes', 'ngvent'] },
      { id: 'before', nav: 'Before', title: 'Before you pass it', components: ['tiles@before', 'ngmeasure'] },
      { id: 'pass', nav: 'Pass it', title: 'Pass the tube', sub: 'You choose. The tube goes where you send it.', components: ['ngpass'] },
      { id: 'place', nav: 'Right place?', title: 'Is it in the right place?', components: ['points@checks', 'ngxray'] },
      { id: 'feed', nav: 'Feed', title: 'Feeding lab', sub: 'Four small labs. Tap a tab.', components: ['ngtabs@feedTabs', 'ngbed', 'ngdecide@feedCalls', 'ngcalc', 'nghang', 'points@feedPts'] },
      { id: 'refeed', nav: 'Refeeding', title: 'Starved? Go slow', components: ['ngrefeed'] },
      { id: 'hands', nav: 'Meds + hands-on', title: 'Meds and hands-on', components: ['ngtabs@medTabs', 'apcheck', 'ngdecide@crush', 'points@clash'] },
      { id: 'trouble', nav: 'Fix it', title: 'Eight problems', sub: 'What comes first?', components: ['cltrouble'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: '“I hear it. Start the feed.”', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) which tube ---------- */
  D.ngtubes = { tubes: [
    { id: 'salem', label: 'Salem sump', size: 'big, about 14–18 Fr', fr: 16, use: 'Empties the stomach. Short-term meds or feeding if ordered.', suction: '<b>Yes</b>, low, as ordered. No blue tail on the tube? Intermittent only.', watch: 'Stiff and wide: sore nose and throat.' },
    { id: 'small', label: 'Small-bore', size: 'thin, about 8–12 Fr', fr: 10, use: 'Feeding and meds. Softer on the nose.', suction: '<b>No.</b> The soft wall collapses.', watch: 'Clogs fast. Its guide wire makes it easy to enter the lung.' },
    { id: 'og', label: 'OG (mouth)', size: 'big, about 14–18 Fr', fr: 16, use: 'Same jobs through the mouth. Often in intubated patients, or when the nose is not safe.', suction: '<b>Yes</b>, like a Salem sump.', watch: 'Awake patients gag and bite it.' },
    { id: 'nj', label: 'Nasojejunal', size: 'thin, about 8–12 Fr', fr: 10, use: 'Feeds past the stomach: slow stomach, high aspiration risk.', suction: '<b>No.</b>', watch: '<b>No big boluses.</b> Use a pump. Ask pharmacy: some drugs need the stomach.' },
    { id: 'peg', label: 'PEG', size: 'often about 18–20 Fr', fr: 18, use: 'Through the skin into the stomach. Needed about 4 weeks or more.', suction: 'Not routine. Drain to a bag if ordered.', watch: 'Date placed. Disc about 1–2 cm off the skin.' },
    { id: 'pegj', label: 'PEG-J / J', size: 'thin inner tube', fr: 9, use: 'Feeds the small bowel through the skin. A PEG-J also has a stomach port.', suction: 'J port: <b>no</b>. Stomach port: drain if ordered.', watch: '<b>Read the port</b> before you connect. Don’t twist a J tube.' }
  ] };
  D.ngvent = { title: 'The blue tail is an air vent', states: [
    { id: 'up', label: 'Above the stomach', sev: 'normal', text: '<b>Right.</b> Air goes down the blue tail, so suction cannot grab the stomach wall. A soft hiss is good.' },
    { id: 'down', label: 'Hanging low', sev: 'severe', text: '<b>It leaks.</b> Stomach fluid runs out like a siphon. Lift the tail, then check that the big channel is open.' },
    { id: 'clamp', label: 'Clamped', sev: 'critical', text: '<b>No air in.</b> Suction pulls on the stomach wall: sore, then bleeding. Never clamp, knot or plug it on suction.' },
    { id: 'fluid', label: 'Fluid inside', sev: 'severe', text: '<b>The vent is blocked.</b> Never put water, feed or meds in it. Clear it with a push of <b>air</b>, per policy.' }
  ], note: 'An anti-reflux valve is fine if it fits your tube. Blue end goes in the blue tail.' };

  /* ---------- 2) before ---------- */
  D.before = [
    { icon: 'block', sev: 'critical', title: 'Skull base or face fracture', text: '<b>Not through the nose:</b> it could enter the skull. Clear fluid from nose or ears, black eyes after trauma? Stop. Ask about the mouth.' },
    { icon: 'scalpel', sev: 'critical', title: 'New esophagus or stomach surgery', text: '<b>Never pass or move it blindly.</b> A push can open the stitches. If it slips or stops: <b>don’t touch, call the surgeon.</b>' },
    { icon: 'phone', sev: 'moderate', title: 'Bleeding risk, varices, narrowing', text: '<b>Ask first.</b> Varices are not always a “no”. <b>Active bleeding or fresh banding</b> changes the answer.' }
  ];
  D.ngmeasure = { title: 'Measuring lab', points: ['Nose', 'Earlobe', 'Xiphoid'], done: '<b>Measured.</b> Mark that spot. Now see why it may be too short.', sliderLabel: 'Nose, ear, xiphoid', start: 50, min: 40, max: 69,
    note: 'The old way was right in about 72% at best. CoNEX did well in 218 ICU patients at one hospital, but is not in guidelines yet. <b>Use your policy’s method. The X-ray decides.</b> Xiphoid = lower tip of the breastbone.' };

  /* ---------- 3) pass it ---------- */
  D.ngpass = { labels: { pull: 'Pull back, let him breathe' }, steps: [
    { ask: 'Mr. L is awake and follows commands. How do you start?', fig: 'out', options: [
      { text: 'Lay him flat so the tube slides down', why: 'Flat makes vomiting and aspiration more likely.' },
      { text: 'Sit him up, agree on a “stop” sign', ok: true, why: 'Suction, towel, water and basin ready. Pick the side he breathes through best. Can’t sit up? Follow the order.' },
      { text: 'Numb his throat and ask him not to swallow', why: 'You need his swallow. It opens the food pipe.' }] },
    { ask: 'The tip is wet with water-based gel. Which way?', fig: 'out', options: [
      { text: 'Up, toward the space between his eyes', why: 'That hits the soft shelves in the nose. It hurts and bleeds.', fig: 'up', pull: true },
      { text: 'Fast and firm, so it is over quickly', why: 'Speed tears the lining. Resistance? Stop, turn gently, or try the other side.' },
      { text: 'Straight back, toward the ear', ok: true, why: 'The nose runs straight back, not up. Never force it.', fig: 'throat' }] },
    { ask: 'The tip is at the back of his throat. Now?', fig: 'throat', options: [
      { text: 'Chin down, push as he swallows', ok: true, why: 'The lid closes over the windpipe. Sips of water if allowed, a few centimeters with each swallow. Nothing by mouth? Dry swallow.', fig: 'food' },
      { text: 'Head back, chin up, one long push', why: '<b>That opens the airway.</b> The tube is in his windpipe.', fig: 'lung', pull: true },
      { text: 'Push while he takes a deep breath in', why: '<b>The windpipe is wide open on a breath in.</b> The tube followed the air.', fig: 'lung', pull: true }] },
    { cue: 'Good technique lowers the risk, not to zero. This time: he coughs hard, turns gray and cannot say his name.', ask: 'What do you do?', fig: 'lungbad', options: [
      { text: 'Tell him coughing is normal and keep going', why: 'A light gag is normal. No voice, blue or hard cough is not.' },
      { text: 'Give water to help him swallow it', why: 'Water could go straight into the lung.' },
      { text: 'Pull it back out of the airway right now', ok: true, why: 'Oxygen, let him rest, look at him. Try again only when he is well, and ask for help after repeated tries.', fig: 'out' }] },
    { cue: 'New try. It slides easily to the mark. Then he gags.', ask: 'What do you check first?', fig: 'coil', options: [
      { text: 'Look in his mouth with a light', ok: true, why: 'It is coiled in the mouth. Pull back and try again. Ask him to speak, too.', fig: 'stomach' },
      { text: 'Push 10 cm more to get past the gag', why: 'You would only add more loops.' },
      { text: 'Tape it and get the X-ray for the answer', why: 'Look first. It takes 5 seconds.' }] },
    { ask: 'Now it is at the mark, mouth clear. Next?', fig: 'stomach', options: [
      { text: 'Start the feed slowly while you wait for X-ray', why: 'Slow feed in a lung is still feed in a lung.' },
      { text: 'Tape it, chart the cm, get an X-ray', ok: true, why: 'Nothing goes in until the film is read. <b>Guide wire:</b> out per the maker’s steps, and <b>never back in</b> while the tube is in him.', fig: 'fixed' },
      { text: 'Push air in and listen over his stomach', why: 'A tube in the lung can sound the same.' }] }
  ], done: '<b>Sedated or intubated? They may not cough.</b> In one ICU study, 14 tubes went into the airway. 13 of those patients had a breathing tube. The cuff does not stop it.' };

  /* ---------- 4) right place ---------- */
  D.checks = { items: [
    { icon: 'ngfilm', label: 'X-ray', sev: 'normal', text: '<b>The standard before first use</b> after blind placement, for feed and meds. Read by someone trained, and written down. Suction tube now used for feeding? It needs one too.' },
    { icon: 'steth', label: 'Air test', sev: 'critical', text: '<b>Never.</b> The “whoosh” also sounds right in the lung or esophagus. People have died. Bubbles in water: also no.' },
    { icon: 'flask', label: 'pH strip', sev: 'moderate', text: '<b>5 or less points to the stomach</b> (some policies say 5.5). Acid blockers and feed push it up, so a high pH proves nothing. It cannot rule out the esophagus.' },
    { icon: 'lungs', label: 'CO₂', sev: 'info', text: 'Checked <b>while passing</b>. CO₂ found = airway: pull it out. No CO₂ does not prove stomach. You still need the X-ray.' },
    { icon: 'ruler', label: 'The mark', sev: 'info', text: '<b>Chart the cm at the nostril.</b> Check at least every shift, before each use, and every 4 hours while feeding (AACN). Look in the mouth too.' },
    { icon: 'refresh', label: 'X-ray again', sev: 'severe', text: 'Mark moved. Big vomit or coughing fit. New breathing trouble. Coil in the mouth. Fluid looks different. <b>Stop, then ask for a new film.</b>' }
  ] };
  D.ngxray = { labels: { ok: 'Safe place', no: 'Don’t use' }, films: [
    { id: 'good', ok: true, name: 'In the stomach', look: 'Straight down the middle, past the point where the windpipe splits. Crosses the diaphragm. Tip well below it, on the patient’s left.' },
    { id: 'lung', ok: false, name: 'In the right lung', look: 'It turns off where the windpipe splits and stays <b>above</b> the diaphragm. Feed here can kill. Don’t use it. Call: it comes out now.' },
    { id: 'high', ok: false, name: 'Too high', look: 'The tip is just under the diaphragm, but the <b>side holes are still in the esophagus</b>. Feed can come back up. Call: it needs to go deeper, then a new film.' },
    { id: 'coil', ok: false, name: 'Coiled in the esophagus', look: 'It goes down, turns and climbs back up. The tip never reaches the stomach. Don’t use it. Replace per order.' },
    { id: 'post', ok: true, name: 'Past the stomach', look: 'Through the stomach, back across the middle, into the small bowel. <b>Good if that is what was ordered.</b> Pump only, no big boluses. Ordered in the stomach? Call.' }
  ], done: '<b>Ask four things.</b> Down the middle? Past the split? Under the diaphragm? Tip and side holes in the stomach?', note: 'Teaching drawings. Look at the film, but wait for the written read. Misread X-rays are a known cause of tube deaths.' };

  /* ---------- 5) feeding ---------- */
  D.feedTabs = { tabs: [
    { label: 'Head up', icon: 'bed', show: ['ngbed'] }, { label: 'Feed or hold?', icon: 'hand', show: ['ngdecide@feedCalls'] },
    { label: 'Rate', icon: 'gauge', show: ['ngcalc'] }, { label: 'Hang, flush', icon: 'ngbag', show: ['nghang', 'points@feedPts'] }] };
  D.medTabs = { tabs: [
    { label: 'Step by step', icon: 'list', show: ['apcheck'] }, { label: 'Crush it?', icon: 'pill', show: ['ngdecide@crush'] }, { label: 'Drug clashes', icon: 'warn', show: ['points@clash'] }] };
  D.ngbed = { start: 15, zones: [
    { to: 25, sev: 'critical', text: '<b>Too flat.</b> Feed can run back up and into the lungs. Must lie flat? Pause the feed per policy.' },
    { to: 45, sev: 'normal', text: '<b>30–45°: the target</b>, unless there is an order against it. Spine or hip precautions? Ask about tilting the whole bed.' },
    { to: 75, sev: 'moderate', text: '<b>Fine for the lungs, hard on the skin.</b> He slides down and the tailbone gets sheared. Check it often.' }] };
  D.feedCalls = { title: 'Feed or hold?', a: { label: 'Feed', icon: 'check' }, b: { label: 'Hold, call', icon: 'block' }, items: [
    { cue: 'ICU hour 30. Ventilated, tube confirmed, off pressors, belly soft. Not fed yet.', ans: 'a', why: '<b>Early feeding: within 24–48 hours</b> if stable. Often 10–20 mL/h first, then up as ordered. Ask on rounds.' },
    { cue: 'Norepinephrine went from 0.05 to 0.3 mcg/kg/min in 2 hours. Lactate is climbing.', ans: 'b', why: 'Shock is not controlled. The gut gets little blood, and feeding makes it work.' },
    { cue: 'Norepinephrine low and steady all day. MAP 70, lactate falling, belly soft. Order: 10 mL/h.', ans: 'a', why: 'Shock is controlled: a low rate is usually fine. Keep checking the belly. There is no agreed “safe” pressor number.' },
    { cue: 'Your unit still checks residuals. You get 320 mL. No vomiting, belly soft.', ans: 'a', why: '<b>Under 500 mL alone is not a reason to stop</b> (US guideline). Routine checks are no longer advised. Some policies still list them: follow yours.' },
    { cue: 'He vomits. His belly is tight, bigger and painful.', ans: 'b', why: 'Several signs together: he is not tolerating it. Turn him on his side, suction his mouth, then call.' },
    { cue: 'Two loose stools since breakfast. Belly soft, no fever.', ans: 'a', why: 'Don’t starve him for loose stool. Look for the cause: liquid meds with sorbitol, antibiotics, <i>C. difficile</i>.' }
  ], done: '<b>Hold for:</b> climbing pressors, a tight painful belly, vomiting, a blocked bowel, active stomach or gut bleeding, a tube that moved. <b>Feed off and on insulin? Tell the team now and check glucose.</b>' };
  D.ngcalc = { title: 'Rate and catch-up', vol: [600, 2400, 60, 1200], hrs: [16, 24, 20], given: 480, left: 8, cap: 150,
    capText: '<b>Too fast.</b> One known protocol stops at 150 mL/h. At 150 you could give {give} of the {left} mL. Don’t chase the rest: tell the team.',
    note: 'Practice only. Your order sets the rate and the top speed. Small-bowel feeds and refeeding risk: don’t catch up without asking.' };
  D.nghang = { title: 'How long can it hang?', max: 48, rows: [
    { label: 'Mixed powder', from: 4, text: 'germs grow fast' },
    { label: 'Open system', from: 8, text: 'poured from cans' },
    { label: 'Closed system', from: 24, to: 48, text: 'sealed, ready to hang' }
  ], note: 'Read the maker’s label and your policy. Date and time every set (open system: new set every 24 h). Never top off old formula.' };
  D.feedPts = { items: [
    { icon: 'droplets', label: 'Flush', sev: 'info', text: '<b>30 mL of water every 4 hours</b> is a common minimum, plus before and after meds and each time you stop. On fluid limits? Ask for the volume. Chart it as intake.' },
    { icon: 'block', label: 'Blue dye', sev: 'critical', text: '<b>Never color the feed</b> to look for aspiration. Deaths were reported to the FDA. It also does not work well.' },
    { icon: 'clock', label: 'How fast?', sev: 'moderate', text: '<b>Starved or at refeeding risk? Go slow.</b> The 2016 US guideline moved patients at high <i>nutrition</i> risk to goal in 24–48 h, watching for refeeding. Newer US (2022) and European guidance accept less food in the first week. <b>Follow the order.</b>' }
  ] };

  /* ---------- 6) refeeding ---------- */
  D.ngrefeed = { title: 'Where did the phosphate go?', states: [
    { id: 'starve', label: 'Not eating', sev: 'moderate', levels: [.75, .75, .75], text: '<b>The labs can look normal.</b> The body’s stores are empty. Think: many days without food, big weight loss, alcohol use.' },
    { id: 'feed', label: 'Food, too fast', sev: 'critical', levels: [.25, .25, .5], text: '<b>Sugar brings insulin. Insulin pushes phosphate, K⁺ and Mg into the cells.</b> Blood levels crash: weak breathing muscles, bad rhythms, heart failure.' },
    { id: 'plan', label: 'Slow, with a plan', sev: 'normal', levels: [.75, .75, .75], text: '<b>1.</b> Labs first, fix low ones. <b>2.</b> Thiamine <b>before</b> food or dextrose. <b>3.</b> Start low. <b>4.</b> Labs often. <b>5.</b> Phosphate drops? Call: expect replacement and a slower feed.' }
  ], note: '<b>Call for phosphate under 2.0 mg/dL, or down more than 0.5.</b> Thiamine is often 100 mg to start, per order. Labs: at least daily in week one; every 12 hours for 3 days if high risk.' };

  /* ---------- 7) meds + hands-on ---------- */
  D.apcheck = { sets: [
    { label: 'Give meds', icon: 'pill', steps: [
      { t: 'Tube in place, feed paused', d: 'check the mark first' },
      { t: 'Flush with water', d: 'at least 15 mL. Weak immune system or small-bowel tube: often sterile water, per policy' },
      { t: 'One drug at a time', d: 'crush fine, mix with water, never into the feed bag. Ask pharmacy which form is safe for the tube' },
      { t: 'Flush between each drug', d: 'at least 15 mL' },
      { t: 'Last flush, feed back on', d: 'suction tube? Off suction for 30–60 minutes after meds, per policy' }],
      warn: '<b>ENFit syringes and connectors only.</b> They don’t fit an IV line. Never use an adapter to get around that. Trace the tube from patient to bag.' },
    { label: 'Unclog', icon: 'ngloo', steps: [
      { t: 'Look for a kink or a closed clamp' },
      { t: 'Pull back gently on a big syringe', d: '30–60 mL size. Small ones push too hard' },
      { t: 'Warm water, gently back and forth', d: 'wait 5 minutes, try again' },
      { t: 'Still stuck? Enzyme mix, per order', d: 'pancreatic enzyme with bicarbonate, left in as your policy says' },
      { t: 'No luck? Call. It may need a new tube' }],
      warn: '<b>Never force it. Never use a wire or stylet:</b> it can cut through tube and stomach. No cola or cranberry juice: acid makes the feed curdle.' },
    { label: 'Secure', icon: 'bandage', steps: [
      { t: 'Clean, dry skin; skin prep', d: 'new tape or holder when loose or damp' },
      { t: 'Tube hangs free in the nostril', d: 'no pull up or sideways' },
      { t: 'Look at the nostril every shift', d: 'move the pressure point' },
      { t: 'Mouth care, lips moist, throat spray if ordered', d: 'the nose, mouth and throat get dry and sore' },
      { t: 'Clip slack to the gown', d: 'not to the bed' }],
      warn: '<b>Keeps pulling it out? Ask about a bridle</b> (a loop behind the nose wall). Fewer lost tubes, more nosebleeds and sores. Not with a broken nose or face.' },
    { label: 'Remove', icon: 'x', steps: [
      { t: 'Order in hand, suction off', d: 'did he pass the “off suction” trial or swallow test?' },
      { t: 'Sit up, towel and tissue ready' },
      { t: 'Push 10–20 mL of air, per policy', d: 'clears the fluid, so it won’t drip in the throat' },
      { t: 'Tape off. Deep breath and hold' },
      { t: 'Pinch the tube, one steady pull', d: 'it sticks? <b>Stop and call</b>' },
      { t: 'Mouth and nose care, chart it', d: 'watch for nausea, vomiting, a swelling belly' }] }
  ] };
  D.crush = { title: 'Crush it for the tube?', a: { label: 'OK to crush', icon: 'check' }, b: { label: 'Don’t. Ask', icon: 'phone' }, items: [
    { cue: 'Metoprolol <b>succinate ER</b> 50 mg', ans: 'b', why: 'ER = 24 hours of drug. Crushed, it all hits at once. Ask for the short-acting kind.' },
    { cue: 'Plain furosemide tablet 40 mg', ans: 'a', why: 'Immediate release. Crush fine, mix with water, give it alone.' },
    { cue: 'Pantoprazole <b>delayed-release</b> tablet', ans: 'b', why: 'The coat protects it from acid. Pharmacy has a form for tubes.' },
    { cue: 'Potassium chloride <b>ER</b> tablet', ans: 'b', why: 'Never crush it. Ask for the liquid, and dilute it as pharmacy says.' }
  ], done: '<b>ER, XR, SR, CR, DR, EC on the label? Stop.</b> Also ask about hazardous drugs. <b>Next tab: four drugs that clash with the feed.</b>' };
  D.clash = { items: [
    { icon: 'brain', label: 'Phenytoin', sev: 'severe', text: '<b>Feed can cut the level sharply.</b> Often: feed off 2 hours before and after, per pharmacy, and check drug levels. Feed off for hours means missed calories, and low glucose on insulin: ask for a plan.' },
    { icon: 'blood', label: 'Warfarin', sev: 'severe', text: 'Works less with feed running. Often: feed off 1–2 hours before and after, per pharmacy. <b>Watch the INR</b>, above all when feeding starts or stops.' },
    { icon: 'virus', label: 'Ciprofloxacin', sev: 'moderate', text: 'Feed binds it: less antibiotic in the blood. <b>Never the liquid form: it is not made for tubes.</b> Ask first about IV or another antibiotic. If it must go by tube, often: feed off 2 hours before and after, per pharmacy.' },
    { icon: 'gland', label: 'Levothyroxine', sev: 'moderate', text: 'Absorbed less. Sources say 30 minutes to 2 hours apart. <b>Expect thyroid tests.</b>' }
  ] };

  /* ---------- 8) problems ---------- */
  D.cltrouble = { items: [
    { label: 'Vomiting', icon: 'ngvomit', sev: 'critical', cue: 'Mr. B vomits feed. He coughs, SpO₂ drops to <b>87%</b>.', options: [
      { text: 'Slow the feed to half and recheck soon', why: 'He may have feed in his lungs. Half is still too much.' },
      { text: 'Stop the feed, turn him, suction his mouth', ok: true, why: 'Clear the airway first. Then oxygen.' },
      { text: 'Check the residual to see how much is left', why: 'That number does not help his airway.' }],
      then: ['Oxygen, head up, call. Listen to the lungs', 'Check the mark. <b>Tube may have moved:</b> new X-ray before you use it', 'Ask about a slower rate, a drug that moves the stomach, or a small-bowel tube'] },
    { label: 'Clogged', icon: 'ngplug', sev: 'moderate', cue: 'The pump alarms. The small-bore tube will not flush.', options: [
      { text: 'Push hard with a 5 mL syringe', why: 'Small syringe, high pressure: the tube can burst.' },
      { text: 'Put the guide wire back in to open the tube up', why: 'It can go through the tube and the gut wall.' },
      { text: 'Check for a kink, then warm water, gently', ok: true, why: 'Big syringe, back and forth, wait 5 minutes, repeat.' }],
      then: ['Enzyme mix per order if water fails', 'Prevent it: flush every 4 hours and around <b>every</b> drug'] },
    { label: 'Half out', icon: 'out', sev: 'severe', cue: 'The mark was 58 cm at the nostril. Now it says <b>44 cm</b>. The feed is running.', options: [
      { text: 'Stop the feed, tape it where it is, call', ok: true, why: 'The tip may be in the esophagus. He could aspirate.' },
      { text: 'Push it back to 58 and carry on with the feed', why: 'You can’t see where it goes. It may coil or enter the airway.' },
      { text: 'Push air in and listen for the sound', why: 'The air test is not a check. Not here, not ever.' }],
      then: ['Expect: tube out and a new one, or moved per order. <b>X-ray before use</b>', 'After stomach surgery: hands off, surgeon now', 'On insulin? Check glucose'] },
    { label: 'Diarrhea', icon: 'droplets', sev: 'moderate', cue: 'Five watery stools today. Feed at goal. On antibiotics and <b>four liquid drugs</b>.', options: [
      { text: 'Stop the feed until all of the stool is firm', why: 'He loses food, and the feed is often not the cause.' },
      { text: 'Water down the formula by half', why: 'Less food, more handling, more germs.' },
      { text: 'Keep feeding, call to review the drugs', ok: true, why: 'Many liquid drugs contain sorbitol, which pulls water into the gut.' }],
      then: ['Ask about a <i>C. difficile</i> test. Until you know: gown, gloves, soap and water', 'No loperamide until it is ruled out', 'Watch K⁺, fluid and skin'] },
    { label: 'High output', icon: 'ngbag', sev: 'severe', cue: 'Salem sump on suction: <b>1,400 mL</b> in 8 hours. K⁺ 3.0, bicarbonate 34.', options: [
      { text: 'Clamp the tube to save fluid', why: 'The stomach fills and he vomits.' },
      { text: 'Report volume and labs, ask for replacement', ok: true, why: 'He loses acid, chloride and K⁺: <b>metabolic alkalosis</b>.' },
      { text: 'Chart it and compare it at the end of next shift', why: 'K⁺ is already low. Rhythm problems come next.' }],
      then: ['On the monitor. Expect K⁺, chloride-rich fluid (0.9% saline), Mg check', 'Count output every shift or hourly if ordered', 'Bright blood? Call now. New coffee grounds? Check vitals and tell the team; call now if HR is up or BP is down'] },
    { label: 'Nose sore', icon: 'ngnose', sev: 'moderate', cue: 'A dark, sore spot at the edge of the nostril. The tape pulls the tube up.', options: [
      { text: 'Retape it so the tube hangs free', ok: true, why: 'Take the pressure off first. This is a device pressure injury.' },
      { text: 'Put thick gel on it and leave the tape', why: 'The pressure is still there.' },
      { text: 'Pull the tube out right away', why: 'He would lose food and meds. Free the spot first.' }],
      then: ['Report and chart it, picture per policy', 'Ask: thinner tube? Other nostril? Still needed?'] },
    { label: 'In the lung', icon: 'lungs', sev: 'critical', cue: 'X-ray calls: the new tube is in the <b>right lung</b>. Nothing has gone in yet. SpO₂ 95%.', options: [
      { text: 'Pull it to 25 cm and try again from there', why: 'It can slide back into the same airway.' },
      { text: 'Flush it first, so it does not clog', why: 'That puts water in his lung.' },
      { text: 'Cap it and call: it comes out now', ok: true, why: 'Nothing goes in. Label it, get help at the bedside for removal.' }],
      then: ['<b>Lung can collapse after it comes out.</b> Watch breathing, expect another X-ray', 'Feed already went in? Stop, suction per order, call a rapid response if he is worse'] },
    { label: 'PEG out', icon: 'ngpeg', sev: 'critical', cue: 'Ms. H’s PEG is on the sheet. It was placed <b>9 days ago</b>.', options: [
      { text: 'Slide a new tube in before the hole shuts', why: 'The path is not healed. The tube can end up in the belly, not the stomach.' },
      { text: 'Cover it with clean gauze and call now', ok: true, why: '<b>Under about 4 weeks: never blindly.</b> The team replaces it with a scope or X-ray.' },
      { text: 'Wait for rounds, she is not hungry', why: 'Stomach fluid may leak into the belly.' }],
      then: ['Nothing in the stomach. Watch for fever, a hard painful belly', '<b>Older than 4 weeks?</b> Still call right away: the hole can shut within hours. Trained staff replace it, position checked before use', '<b>PEG only leaks?</b> Check the disc: about 1–2 cm off the skin, not digging in. Clean and dry. Can’t push or turn it, or pain with feeding? Stop and call'] }
  ] };

  /* ---------- 9) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'lungs', label: 'Cough, blue, no voice', when: 'while you pass the tube', sev: 'critical', signs: ['Hard cough, SpO₂ falls, cannot speak', 'Intubated: vent alarms, lost volume. Often <b>no sign at all</b>'], do: ['<b>Pull the tube out of the airway now.</b> Oxygen', '<b>Say:</b> “It went into the airway. It is out. SpO₂ is 90 and rising. Please come look before I try again.”'] },
    { icon: 'warn', label: 'Breathless after the feed starts', when: 'minutes to hours', sev: 'critical', signs: ['Fast breathing, new oxygen need, feed-colored sputum', 'Mark moved, or just vomited'], do: ['<b>Stop the feed</b>, sit up, suction, oxygen', '<b>Say:</b> “I think he aspirated tube feed. The feed is off. SpO₂ is 86 on 6 liters. I need you here and an X-ray.”'] },
    { icon: 'gi', label: 'Hard, painful belly', when: 'feeding on pressors, or fresh PEG', sev: 'critical', signs: ['Bigger and tight, pain worse than it looks', 'Lactate or pressor going up, bloody stool'], do: ['<b>Stop the feed.</b> Think gut without blood flow, or a leak', '<b>Say:</b> “His belly is hard, lactate went from 2 to 4.5 and norepinephrine is up. I stopped the feed. Can surgery see him?”'] },
    { icon: 'heart', label: 'Weak or new rhythm, day 1–5', when: 'after food restarts', sev: 'severe', signs: ['Weak, short of breath, confused, swelling', 'Phosphate, K⁺ or Mg falling'], do: ['Monitor on, labs now, <b>don’t speed up the feed</b>', '<b>Say:</b> “Day 2 of feeding. Phosphate fell from 2.6 to 1.6. I think this is refeeding. Can we replace it and slow the feed?”'] }
  ] };

  /* ---------- 10) mini case ---------- */
  D.case = {
    title: 'Ms. D, 58, pneumonia',
    intro: 'Ventilated, day 2, no pressors. She ate almost nothing for 8 days and drinks alcohol daily. A small-bore feeding tube was just placed: 57 cm at the nostril.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'phos', label: 'Phosphate', unit: 'mg/dL' }, { key: 'k', label: 'K⁺', unit: 'mEq/L' }],
    ranges: { phos: { lo: 2.5, hi: 4.5, critLo: 2 }, k: { lo: 3.5, hi: 5, critLo: 3 } },
    start: { hr: 92, sbp: 118, dbp: 66, spo2: 96, phos: 2.6, k: 3.6 },
    steps: [
      { label: 'X-ray', cue: 'A coworker pushes air in and listens. “I hear it in the stomach. She did not cough. Start the feed.”', options: [
        { text: 'Start at 10 mL/h and watch her closely', why: 'Even a little feed in the lung does harm.' },
        { text: 'Check with a second nurse, then start', why: 'Two people can hear the same wrong sound.' },
        { text: 'Keep it off until the X-ray is read', ok: true, why: 'The air test is not proof. And a sedated patient may not cough.' },
        { text: 'Give her meds now, the feed later', why: 'Meds in the lung are just as dangerous.' }] },
      { label: 'Before', cue: 'The film is read: tip in the stomach. You chart 57 cm. Order: start at 20 mL/h, goal 60 mL/h. What do you ask for first?', options: [
        { text: 'A stool softener and a bowel regimen', why: 'Maybe later. Something more dangerous comes first.' },
        { text: 'Thiamine, and a plan for phosphate', ok: true, why: '8 days without food plus alcohol: high refeeding risk. Thiamine goes in before the feed.' },
        { text: 'A faster start, because she is so far behind', why: 'Fast food after starving is what hurts her.' },
        { text: 'A residual check every 4 hours', why: 'Not advised as a routine, and not her main risk.' }] },
      { label: 'Labs', cue: 'Next morning. Feed at 40 mL/h. She triggers the vent weakly. New labs are back.', vitals: { hr: 108, sbp: 112, dbp: 62, spo2: 95, phos: 1.6, k: 3.1 }, options: [
        { text: 'Call with the labs, don’t speed up', ok: true, why: 'Phosphate is under 2.0 and fell by 1.0. Expect phosphate, K⁺ and Mg, more labs, and a slower feed for about 2 days.' },
        { text: 'Go to 60 mL/h, she needs more calories', why: 'More sugar pushes even more phosphate into the cells.' },
        { text: 'Recheck the labs tomorrow morning', why: 'Weak breathing muscles can’t wait a day.' },
        { text: 'Stop all feeding for the week', why: 'She still needs food. Slower, with replacement.' }] },
      { label: 'Tube', cue: 'Day 6. Labs are normal. Feed at 60 mL/h since 06:00. At <b>16:00</b> she coughs hard. The nostril mark reads <b>48 cm</b>.', vitals: { hr: 104, sbp: 126, dbp: 70, spo2: 91, phos: 3.1, k: '4.0' }, options: [
        { text: 'Slide it back to 57 cm and tape it', why: 'Blind pushing can send it to the lung.' },
        { text: 'Test the pH, and feed if it is under 7', why: '7 is far too high a limit, and the mark has moved 9 cm.' },
        { text: 'Finish this bag, then get an X-ray', why: 'The tip may be in her esophagus right now.' },
        { text: 'Stop the feed, call for an X-ray', ok: true, why: 'Suction her airway, head up, tape the tube where it is, watch her breathing. She is not on insulin, or you would check glucose too.' }], after: { hr: 90, sbp: 122, dbp: 68, spo2: 96 } },
      { label: 'Catch up', cue: 'A new tube is confirmed by X-ray. The team checked her lungs and today’s phosphate, and says catch-up is safe. At <b>20:00</b> the feed can restart. Goal 1,440 mL by 06:00. She got 600. Her order allows catch-up to 150 mL/h.', ask: 'What rate reaches the goal?', options: [
        { text: '60 mL/h', why: '60 × 10 hours = 600. She ends 240 mL short.' },
        { text: '84 mL/h', ok: true, why: '1,440 − 600 = 840 mL left. 840 ÷ 10 hours = 84. Under the 150 limit.' },
        { text: '144 mL/h', why: 'That is 1,440 ÷ 10. It forgets the 600 she already had.' },
        { text: '210 mL/h', why: 'That is 840 ÷ 4, the hours it was off. Use the hours <b>left</b>.' }] }
    ],
    summary: '<b>Four saves:</b> no feed on an air test, thiamine before food, a call for falling phosphate, a stop when the mark moved. <b>Check the mark every time you touch the tube.</b>'
  };

  /* ---------- 11) exam panel + questions ---------- */
  var TP = {
    mal: 'Malnutrition and malabsorption',
    en: 'enteral and parenteral nutrition', tube: 'enteral tubes', feed: 'feeding and supplementation', drain: 'gastrointestinal drains',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Gastrointestinal', icon: 'gi', items: [TP.mal] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'check', items: [TP.en, TP.tube, TP.feed, TP.drain] },
      { label: 'Nursing actions', icon: 'warn', items: [TP.emerg] }
    ],
    source: 'A supporting skill, not a numbered test-plan item: tubes and feeding show up inside questions on GI problems, aspiration and electrolytes. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Placement', plan: [TP.tube], q: 'A small-bore feeding tube was placed blindly in Mr. A, who is sedated and intubated. He did not cough, and air is heard over the stomach. What should the nurse do before the first feeding?',
      options: ['Start water at 10 mL/h as a test', 'Repeat the air test with a second nurse', 'Wait until an X-ray confirms the tip', 'Check that the cuff pressure is normal'], answer: 2,
      why: 'Sedated patients may not cough, and a tube can slip past the cuff. Air sounds cannot tell lung from stomach. X-ray is the standard before first use.' },
    { tag: 'Salem sump', plan: [TP.drain], q: 'Green fluid drips from the blue tail of Ms. P’s Salem sump. The tail hangs below the mattress. What is the best action?',
      options: ['Lift the tail and clear it with air', 'Clamp the tail until the shift change', 'Flush the tail with 30 mL of tap water', 'Connect the tail to the wall suction too'], answer: 0,
      why: 'A low tail works like a siphon. Raise it, clear it with air per policy, and check that the big channel drains. It is an air vent: no clamp, no fluid, no suction.' },
    { tag: 'Trauma', plan: [TP.tube, TP.emerg], q: 'Mr. S has a basilar skull fracture and needs his stomach emptied. There is an order for a nasogastric tube. What should the nurse do?',
      options: ['Use extra gel and the smallest nasal tube', 'Pass it with his head tilted back', 'Pass it through the nostril that does not drip', 'Hold it and ask about an oral tube'], answer: 3,
      why: 'A nasal tube could go through the fracture into the skull. No nostril is safe. Question the order; the mouth route is often used instead.' },
    { tag: 'Position', plan: [TP.tube], q: 'Before giving meds, the nurse sees that Ms. G’s feeding tube is at 46 cm at the nostril. It was charted at 55 cm after the X-ray. What comes first?',
      options: ['Advance it 9 cm and tape it well', 'Stop the feeding and leave the tube where it is', 'Give the meds, then report the change', 'Flush with 30 mL to see if it still works'], answer: 1,
      why: 'The tip has moved 9 cm and may sit in the esophagus. Nothing goes in and nobody pushes it back blindly. Call, and get a new X-ray.' },
    { tag: 'Tolerance', plan: [TP.en, TP.feed], q: 'Mr. K gets gastric feeding at 50 mL/h. His unit still measures residuals, and this one is 280 mL. His belly is soft and he has not vomited. What should the nurse do?',
      options: ['Continue the feeding and keep watching him', 'Hold the feeding for 4 hours and remeasure', 'Throw the 280 mL away and cut the rate in half', 'Lay him flat to help the stomach empty'], answer: 0,
      why: 'Under 500 mL with no other sign is not a reason to stop, per the US critical care guideline. Needless holds leave patients underfed.' },
    { tag: 'Refeeding', plan: [TP.mal, TP.feed], q: 'Mr. V, who lost 30 lb and ate little for 2 weeks, started tube feeding yesterday. Today phosphate fell from 3.0 to 1.7 mg/dL, and he is weak and breathing fast. What does the nurse expect?',
      options: ['A higher rate to rebuild his muscle', 'A fluid bolus and a diuretic', 'Phosphate replacement and a slower feed', 'A change to a formula with more sugar'], answer: 2,
      why: 'This is refeeding syndrome. Insulin drives phosphate, potassium and magnesium into the cells. Replace them, give thiamine, slow the feed and check labs often.' },
    { tag: 'PEG', plan: [TP.tube, TP.emerg], q: 'Mr. O pulls out a PEG that was placed 12 days ago. He looks comfortable. What is the best nursing action?',
      options: ['Slip a urinary catheter into the hole at once', 'Put the same tube back after rinsing it', 'Pass an NG tube and restart the feeding', 'Cover the site and call the team right away'], answer: 3,
      why: 'At 12 days the tract is not healed. A tube pushed in blindly can land outside the stomach and cause peritonitis. The team replaces it under direct view or imaging.' },
    { tag: 'Pressors', plan: [TP.en, TP.emerg], q: 'Ms. T is fed at 40 mL/h. Over 3 hours her norepinephrine has tripled, lactate has doubled and her belly is firm and painful. What should the nurse do first?',
      options: ['Lower the rate to 20 mL/h and recheck', 'Stop the feeding and call the provider', 'Ask for a drug to speed up the stomach', 'Check a residual and hold if over 500 mL'], answer: 1,
      why: 'Growing shock plus a painful belly may mean the gut is not getting blood. Stop feeding and call now. A residual number would only delay that.' },
    { type: 'sata', tag: 'Meds by tube', plan: [TP.tube, TP.feed], q: 'The nurse gives meds through Mr. J’s feeding tube. Which actions are safe? Select all that apply.',
      options: ['Give each drug on its own, with a flush between', 'Crush the extended-release tablet very finely', 'Use an ENFit syringe', 'Stir the drugs into the feeding bag', 'Ask pharmacy how to time his phenytoin'], answer: [0, 2, 4],
      why: 'One drug at a time with flushes prevents clogs. ENFit does not fit IV lines. Feed lowers phenytoin levels. Crushed ER drugs release the whole dose at once, and drugs never go in the formula.' }
  ];

  D.refs = {
    list: [
      'Boeykens K, Holvoet T, Duysburgh I. Nasogastric tube insertion length measurement and tip verification in adults: a narrative review. Crit Care. 2023;27:317. doi:10.1186/s13054-023-04611-6',
      'Preiser JC, Arabi YM, Berger MM, et al. A guide to enteral nutrition in intensive care units: 10 expert tips for the daily practice. Crit Care. 2021;25:424. doi:10.1186/s13054-021-03847-4',
      'McClave SA, Taylor BE, Martindale RG, et al. Guidelines for the provision and assessment of nutrition support therapy in the adult critically ill patient (SCCM and ASPEN). JPEN J Parenter Enteral Nutr. 2016;40(2):159-211. doi:10.1177/0148607115621863',
      'Compher C, Bingham AL, McCall M, et al. Guidelines for the provision of nutrition support therapy in the adult critically ill patient: The American Society for Parenteral and Enteral Nutrition. JPEN J Parenter Enteral Nutr. 2022;46(1):12-41. doi:10.1002/jpen.2267',
      'Singer P, Blaser AR, Berger MM, et al. ESPEN guideline on clinical nutrition in the intensive care unit. Clin Nutr. 2019;38(1):48-79. doi:10.1016/j.clnu.2018.08.037',
      'American Association of Critical-Care Nurses. Practice alert: Initial and ongoing verification of feeding tube placement in adults. 2016, evidence update 2020. aacn.org.',
      'American Association of Critical-Care Nurses. Practice alert: Prevention of aspiration in adults. aacn.org.',
      'Heyland DK, Cahill NE, Dhaliwal R, et al. Enhanced protein-energy provision via the enteral route in critically ill patients: a single center feasibility trial of the PEP uP protocol. Crit Care. 2010;14(2):R78. doi:10.1186/cc8991',
      'da Silva JSV, Seres DS, Sabino K, et al. ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract. 2020;35(2):178-195. doi:10.1002/ncp.10474',
      'NHS Specialist Pharmacy Service. Managing interactions between medicines and enteral feeds. sps.nhs.uk.',
      'Drugs.com. Cipro (oral suspension): drug information. drugs.com.',
      'US Food and Drug Administration. Public health advisory: reports of blue discoloration and death in patients receiving enteral feedings tinted with the dye FD&C Blue No. 1. September 29, 2003.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the first two papers were read in full, and the second quotes the US (2016) and European (2019) feeding rules. The other sources were checked through summaries, not in full. Sources differ on how fast to reach the feeding goal, residual checks, pH limit (5 or 5.5), flush volume, suction setting, drug timing and how old a PEG path must be. Your policy, the order and the maker’s instructions come first.',
    disclaimer: 'For education only. Patients are fictional and pictures are simplified. Follow provider orders, your unit’s policy and the device instructions, and get checked off before you do these skills on a patient.'
  };

  window.SHOCK_DATA = D;
})();
