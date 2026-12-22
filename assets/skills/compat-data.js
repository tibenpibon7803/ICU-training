/*!
 * compat-data.js — content for the nursing skill page modules/skills/iv-compatibility.html.
 * Original wording and drawings for ICU Training. Components: assets/skills/compat.js (format notes at its top).
 *
 * NUMBERS AND WHERE THEY COME FROM   [F] full text read   [S] search summary or extract only   [T] usual bedside teaching, no single source
 *  - Ceftriaxone + calcium: newborns 28 days or younger who need IV calcium = contraindicated; older = one after the other with a compatible flush between; never together by Y-site, any age:
 *    FDA notice 2009 (archive), UK MHRA 2009, PDR, Canadian monograph [S]. (The FDA notice prints "under 28 days", others "28 days or younger"; the page uses the wider one.)
 *  - Phenytoin: precipitates in dextrose; dilute in 0.9% saline; in-line filter 0.22 to 0.55 micron: phenytoin and Dilantin labels [S]
 *  - Bicarbonate + calcium = precipitate or haze; norepinephrine and dobutamine are incompatible with bicarbonate: sodium bicarbonate labels [S]. Bicarbonate inactivates catecholamines: neonatal guideline
 *    and an antidote monograph [S]. Norepinephrine: avoid alkalis; do not use if pinkish, dark yellow or with solids: norepinephrine labels [S]. Bicarbonate + acid = CO2 bubbles: drug monograph [S]
 *  - Furosemide: pH about 9, may precipitate below pH 7; acid drugs (labetalol, ciprofloxacin, milrinone) not in the same infusion: furosemide labels [S]. Furosemide 10 mg/mL + midazolam 2 mg/mL =
 *    solid at once: Y-site table in an injectable drug handbook [S]
 *  - Pantoprazole + midazolam: Protonix IV label [S]. Pantoprazole + norepinephrine (near or above 13 mcg/mL) or dobutamine = solid: Walker 2004, compatible below 13 mcg/mL [S]
 *  - Amiodarone + bicarbonate or heparin = solid: amiodarone label Y-site table [S]. In-line filter, dedicated central catheter if possible, max 2 mg/mL by peripheral vein if over 1 hour: labels [S]
 *  - Insulin: sticks to tubing (insulin drip page of this site). With norepinephrine: solid above 50 mcg/mL (0.05 mg/mL) in Yamashita 1996, compatible at 16 and 64 mcg/mL in a handbook table: conflict, so page says "ask" [S]
 *  - Red cells: 0.9% saline only: MSD Manual, AABB advice quoted in a review [S]. The clot risk with lactated Ringer's is debated in newer reviews [S]: the page says so. Same rule as the transfusion page
 *  - Propofol tubing and vial 12 h: propofol labels [S] (same as the drip and central line pages). Some hospitals change sooner: policy
 *  - TPN: own lumen, 1.2 micron filter, tubing every 24 h: malnutrition page of this site (ASPEN 2021) [S]. Deaths from calcium phosphate solids in IV nutrition: FDA alert 1994 [S]
 *  - Mannitol 20% and 25%: use a filter set; crystals: do not give; not with blood: mannitol labels [S]. Blood filter 170 to 260 micron: transfusion page of this site
 *  - Chart letters: C, I, variable, uncertain, no data: Vancouver Coastal Health chart key and Micromedex quick guide [S]. "Compatible" in a test can still fail at the bedside: one Y-site study [S]
 *  - Carrier: stopping it cut drug and BP at once, restart gave a spike; less dead space = smaller swings: swine/bench study and bench study with 6.185 vs 0.071 mL [S]. The minutes and mcg in the lab are
 *    COMPUTED (plug flow: volume / flow; drug 32 mcg/mL = 8 mg in 250 mL at 5 mL/h, same bag as the drip page). A teaching model, not a prediction
 *  - Pressor syringe change, BP swings: double pumping 89/224 = 39.7%, quick change 57/223 = 25.6%, automated 46/181 = 25.4%: Poiroux 2020 abstract [S]. One standard way of changing cut incidents from 17.8%
 *    to 5.9%: 2007 before-and-after study, 43 patients (PMC2246232) [F]. The drip page says "no method is proven best" for bag changes in general: this page keeps "your unit's way"
 *  - Labels near the pump and above the port closest to the patient, a labeled emergency drug port, join lines close to the patient: ISMP Canada / AAMI quick guide [S]
 *  - Meaning of same bag > same syringe > Y-site contact time; stop, clamp close to the patient, keep the tubing; order of steps: usual practice [T]
 *
 * PATIENTS (fictional). Ms. K, 64, she (line puzzle). Case: Ms. L, 58, she: midazolam 4 mg/h, furosemide 40 mg = 4 mL of 10 mg/mL.
 * Lab check at the start values (V 1 mL, 5 + 10 mL/h): lag 1/15 h = 4 min; flush 1 x 32 x 5/15 = 10.7 mcg; carrier off = 33% for 12 min; back on = 3x for 4 min (tested by script).
 */
(function () {
  'use strict';
  var D = {}, DRIP = 'drip-calculations.html', BLOOD = 'blood-transfusion.html', CVC = 'central-line-care.html', TPN = '../gastrointestinal/malnutrition.html', INS = 'insulin-drip.html';
  var TP = {
    med: 'medications (e.g., safe administration, monitoring, polypharmacy)', vasc: 'vascular access', hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', tx: 'transfusion of blood products, exchange transfusions, massive transfusions', pn: 'enteral and parenteral nutrition'
  };

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: IV compatibility' }],
    end: 'Every drip in the right line?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Drip calculations', href: DRIP, icon: 'pump' },
      { label: 'Related: Central line care', href: CVC, icon: 'syringe' },
      { label: 'Related: Blood transfusion', href: BLOOD, icon: 'blood' }
    ]
  };
  D.page = {
    title: 'IV compatibility and line planning',
    lead: 'Eight drips, four lines. What can share, what must be alone, and when to ask for more access.',
    eyebrow: 'Nursing skills · Medication safety',
    format: { type: 'skill', label: 'Skill', min: 15 },
    hero: ['#0b2545', '#5f3dc4', '#e8590c'],
    chips: ['No data = no', 'Pressors alone', 'TPN alone', 'Blood: saline only'],
    sections: [
      { id: 'wrong', nav: 'What goes wrong', title: 'Two drugs, one tube', components: ['cpnote', 'ngtabs@mixTabs', 'cpwrong', 'cpmeet'] },
      { id: 'chart', nav: 'The chart', title: 'Read the chart', components: ['ngtabs@chartTabs', 'cpchart', 'ngdecide'] },
      { id: 'pairs', nav: 'Bad pairs', title: 'Nine famous bad pairs', components: ['cppairs'] },
      { id: 'plan', nav: 'Plan the lines', title: 'Plan the lines', components: ['cpplan'] },
      { id: 'dead', nav: 'Hidden drug', title: 'The drug hiding in the tubing', components: ['ngtabs@deadTabs', 'cpcarrier', 'cpswap'], links: [{ label: 'More on pressor drips', href: DRIP + '#tubing', ghost: true }] },
      { id: 'check', nav: 'Line check', title: 'Trace it, filter it', components: ['ngtabs@lineTabs', 'cpline', 'cpfilter'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'The line turned white', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.mixTabs = { tabs: [{ label: 'What you see', icon: 'eye', show: ['cpnote', 'cpwrong'] }, { label: 'Where they meet', icon: 'cpy', show: ['cpnote', 'cpmeet'] }] };
  D.chartTabs = { tabs: [{ label: 'The letters', icon: 'book', show: ['cpchart'] }, { label: 'Your turn', icon: 'target', show: ['ngdecide'] }] };
  D.deadTabs = { tabs: [{ label: 'Carrier lab', icon: 'cpdead', show: ['cpcarrier'] }, { label: 'Changing a pressor', icon: 'refresh', show: ['cpswap'] }] };
  D.lineTabs = { tabs: [{ label: 'Bag to patient', icon: 'cplines', show: ['cpline'] }, { label: 'Who needs a filter', icon: 'cpfil', show: ['cpfilter'] }] };

  D.cpnote = { text: '<b>A teaching page, not a look-up chart.</b> Before you join two drugs, check your hospital’s compatibility program or call the pharmacist. Every time.' };

  D.cpwrong = {
    views: [
      { id: 'crystal', label: 'Crystals, cloudy', sev: 'critical', text: '<b>Solid drug.</b> It can block the line and travel to the lungs. Patients have died.' },
      { id: 'color', label: 'Color change', sev: 'severe', text: '<b>The drug has changed.</b> A pink or brown norepinephrine bag? Don’t give it. Get a new one.' },
      { id: 'gas', label: 'Gas bubbles', sev: 'severe', text: '<b>Bicarbonate met an acid.</b> The bubbles are CO₂.' },
      { id: 'none', label: 'Looks normal', sev: 'critical', text: '<b>The sneaky one.</b> Clear fluid, weak drug. All you see is a patient who stops responding.' }
    ],
    note: '<b>Clear does not mean compatible.</b> Your eyes catch only some of it.'
  };
  D.cpmeet = {
    items: [
      { id: 'y', label: 'Y-site', time: 'Together for seconds to minutes', text: '<b>Two bags, two pumps, one shared piece of tubing.</b> Most charts at the bedside answer this question only.' },
      { id: 'bag', label: 'Same bag', time: 'Together for hours', text: '<b>Leave this to pharmacy.</b> A “yes” for Y-site is not a “yes” for one bag.' },
      { id: 'syr', label: 'Same syringe', time: 'Together, full strength', text: '<b>Strong drug on strong drug.</b> Needs its own “yes” in the program. Not sure? Two syringes, flush between.' }
    ],
    note: 'A slow carrier or long tubing keeps drugs together longer, even at the Y-site.'
  };

  D.cpchart = {
    title: 'Tap a letter',
    codes: [
      { k: 'C', name: 'Compatible', go: 'yes', text: '<b>May share, as tested.</b> Same strength and same fluid as yours? Then go, and keep looking at the tubing.' },
      { k: 'I', name: 'Incompatible', go: 'no', text: '<b>Never together.</b> Different lumens. Or one after the other, with a flush that suits both.' },
      { k: 'V', name: 'Variable', go: 'ask', text: '<b>Tests disagree.</b> Strength, brand or fluid changes the answer. Keep apart until pharmacy says yes.' },
      { k: '–', name: 'No data', go: 'no', text: '<b>Nobody tested it. No data = no.</b> Keep apart and call pharmacy.' }
    ],
    ask: ['Same strength as my bags?', 'Same fluid: saline or dextrose?', 'Y-site, or same bag?', 'Three drugs? Check every pair.']
  };
  D.ngdecide = {
    title: 'You looked it up. OK to run like this?', a: { label: 'OK to run', icon: 'check' }, b: { label: 'Stop', icon: 'x' },
    items: [
      { cue: 'Chart says <b>C</b> for Y-site. Your strengths and fluids match the test.', ans: 'a', why: 'This is what C means. Still look at the tubing after you join them.' },
      { cue: 'The box is <b>empty: no data</b>. Your coworker says, “We always do it.”', ans: 'b', why: 'No data = no. Habit is not a test.' },
      { cue: 'Chart says <b>C</b> for Y-site. You want to put both <b>in one bag</b>.', ans: 'b', why: 'Different question. Same-bag mixing is a pharmacy job.' },
      { cue: 'A + B is <b>C</b>. A + C is <b>C</b>. All three would share one lumen.', ans: 'b', why: 'You have not checked B + C yet.' },
      { cue: 'Chart says <b>C</b> at 16 mcg/mL. Your bag is <b>128 mcg/mL</b>.', ans: 'b', why: 'Stronger was not tested. Call pharmacy.' },
      { cue: 'Two drugs marked <b>I</b>. One lumen for each of them.', ans: 'a', why: 'Different lumens open at different spots, so the drugs don’t meet inside the line. Both can run.' }
    ],
    done: '<b>C = as tested. V = ask. I and no data = apart.</b>'
  };

  D.cppairs = {
    title: 'Tap a pair',
    items: [
      { a: 'Ceftriaxone', b: 'Calcium', look: 'crystal', res: 'Crystals', text: 'Calcium also hides in <b>lactated Ringer’s</b> and TPN.', do: '<b>Newborn, 28 days or younger, who needs IV calcium: never.</b> Older: one after the other, line flushed well between. Never together at the Y-site.' },
      { a: 'Phenytoin', b: 'Dextrose', look: 'crystal', res: 'Crystals', text: 'It falls out of the fluid and plugs the line.', do: '<b>0.9% saline only,</b> with a filter. Flush the line with saline before and after.' },
      { a: 'Bicarbonate', b: 'Calcium', look: 'crystal', res: 'Cloudy, chalky', text: 'Both are often ordered in the same emergency.', do: '<b>Two lines,</b> or a good saline flush between. Also in a code.' },
      { a: 'Bicarbonate', b: 'Pressors', look: 'none', res: 'Weak pressor', text: 'Norepinephrine, epinephrine, dopamine, dobutamine lose strength. <b>You may see nothing.</b>', do: '<b>Never into the pressor line.</b> BP dropped after bicarbonate? Think of this.' },
      { a: 'Furosemide', b: 'Midazolam', look: 'crystal', res: 'White at once', text: 'Furosemide is a base. Acid drugs make it solid: also labetalol, milrinone, ciprofloxacin.', do: '<b>Stop and think before every furosemide push.</b> Use a clean port, saline before and after.' },
      { a: 'Pantoprazole', b: 'Many drugs', look: 'crystal', res: 'Flakes', text: 'Midazolam is on the label. Norepinephrine and dobutamine made solids in a study.', do: '<b>Give it its own line.</b> See flakes or a color change? Stop at once.' },
      { a: 'Amiodarone', b: 'Bicarb, heparin', look: 'crystal', res: 'White solid', text: 'Heparin counts too: <b>drip or lock flush</b>.', do: '<b>Its own line, central if you can.</b> Flush with what your policy allows, not heparin.' },
      { a: 'Insulin', b: 'Anything', look: 'dose', res: 'Surprise dose', text: 'Any push behind it shoves insulin in. With norepinephrine, tests disagree by strength.', do: '<b>Own line, or ask pharmacy first.</b> No pushes through it. More: <a href="' + INS + '">insulin drip</a>.' },
      { a: 'Red cells', b: 'Ringer’s, dextrose', look: 'clot', res: 'Clots, burst cells', text: 'Calcium in Ringer’s may clot blood (newer studies doubt it). Dextrose harms the cells.', do: '<b>0.9% saline only. No drugs.</b> More: <a href="' + BLOOD + '">blood transfusion</a>.' }
    ],
    note: 'Examples only. A pair that is not here is <b>not</b> safe by default.'
  };

  D.cpplan = {
    title: 'Ms. K, 64: eight drips, four lines',
    who: 'Septic shock, on the ventilator. <b>Blue = running now. Orange = just ordered.</b>',
    drips: [
      { id: 'ne', label: 'Norepinephrine', sub: 'pressor, running', run: true }, { id: 'vaso', label: 'Vasopressin', sub: 'pressor, running', run: true },
      { id: 'prop', label: 'Propofol', sub: 'sedation, running', run: true }, { id: 'tpn', label: 'TPN', sub: 'running', run: true },
      { id: 'amio', label: 'Amiodarone', sub: 'fast rhythm, running', run: true }, { id: 'ins', label: 'Insulin', sub: 'new order', run: false },
      { id: 'bic', label: 'Bicarbonate', sub: 'new order', run: false }, { id: 'rbc', label: 'Red cells', sub: 'new order, not bleeding', run: false }
    ],
    lanes: [
      { id: 'dis', label: 'Central: distal', cen: true, color: '#8a4b12' }, { id: 'mid', label: 'Central: middle', cen: true, color: '#1864ab' }, { id: 'pro', label: 'Central: proximal', cen: true, color: '#5c6773' }, { id: 'piv', label: 'Arm IV', sub: 'one only', cen: false, color: '#a61e4d' }
    ],
    tray: { label: 'No line left: ask' },
    say: {
      press: '<b>Pressors ride alone together.</b> Anything added to that line pushes or slows the pressor. BP swings.',
      tpn: '<b>TPN shares with nobody.</b> Its lumen stays its own. See <a href="' + TPN + '">malnutrition</a>.',
      rbc: '<b>Blood shares only with 0.9% saline.</b> No drugs in that line.',
      prop: '<b>Propofol gets its own line.</b> It is fat, germs love it. New tubing and vial every 12 hours, or sooner per policy.',
      amiobic: '<b>Amiodarone + bicarbonate = white solid.</b>',
      ins: '<b>Insulin: own line,</b> unless pharmacy clears the pair. Any push behind it is an insulin bolus.',
      tpnpiv: '<b>This TPN is too strong for an arm vein.</b> It needs a central lumen.',
      presspiv: '<b>You have a central line: use it for the pressors.</b> A leak in the arm can kill skin. Arm IV is for starting early, per policy.',
      running: '<b>That drip is running and she needs it.</b> Only the new orders can wait for a line.',
      amiopiv: '<b>Works, with care.</b> By arm vein over more than 1 hour: 2 mg/mL at most (label). It burns veins. A central lumen is better.'
    },
    done: '<b>Good plan.</b> Five running drips fit in four lines. The new orders do not. That is not your failure: <b>four lines are full.</b>',
    next: { q: 'What do you say to the provider?', options: [
      { text: '“Four lines are full. I need more access. Which new order goes first?”', ok: true, why: 'Clear and early. <b>Leave the red cells in the blood bank until a line is ready.</b> Once out, the clock runs.' },
      { text: '“I’ll put the insulin in with the pressors, they are both clear.”', why: 'Clear is not compatible, and the pressor line takes no guests.' },
      { text: '“I’ll stop the TPN each time and use its lumen for the drugs.”', why: 'More openings, more germs, and solids if TPN is still inside.' },
      { text: '“I’ll wait and see if one of the drips finishes by tonight.”', why: 'Bicarbonate and insulin were ordered for now. Speak up now.' }
    ] }
  };

  D.cpcarrier = {
    modes: [{ id: 'start', label: 'Start it' }, { id: 'stop', label: 'Carrier stops' }, { id: 'flush', label: 'Someone flushes' }],
    note: 'Norepinephrine 8 mg in 250 mL at 5 mL/h. A simple model: real lines blur the edges. <b>Green line = the ordered dose.</b>'
  };
  D.cpswap = {
    title: 'BP swings after a pressor syringe change',
    bars: [{ label: 'Double pumping (overlap)', v: 39.7, sev: 'critical' }, { label: 'Quick change', v: 25.6, sev: 'moderate' }, { label: 'Automated pump', v: 25.4, sev: 'moderate' }],
    text: 'One trial in six ICUs. <b>Even the best way: 1 change in 4.</b> So plan it, and stay. Use your unit’s way: in another ICU, one standard method cut problems from 18% to 6%.',
    steps: ['New bag or syringe ready <b>30 minutes early</b>', 'Same drug, same strength? Second check per policy', 'New line primed, pump <b>already running</b> before you connect', 'Swap. <b>Stay and watch the BP</b>: low = gap, high = overlap']
  };

  D.cpline = {
    title: 'Hand on the tubing, follow it',
    pins: [
      { label: 'Read the bag', text: 'Drug, strength, patient, expiry. Color and clarity: any cloud or bits?' },
      { label: 'Pump order', text: '<b>Same order as the bags,</b> left to right. Name on the pump = name on the bag. Pressors together, easy to reach.' },
      { label: 'Label under the pump', text: 'Drug name on the tubing here.' },
      { label: 'Label again near the patient', text: '<b>Just above the last port.</b> This is where people push the wrong thing.' },
      { label: 'Emergency push port', text: '<b>Pick it before you need it.</b> A line with plain fluid, close to the patient, labeled. Never on the pressor or insulin line.' },
      { label: 'The site', text: 'Clamp open? Skin fine? Join lines <b>close to the patient</b>: less hidden drug.' }
    ],
    note: 'When: start of shift, new bag, new drip, after transport, and <b>any time the patient changes for no reason</b>.'
  };
  D.cpfilter = {
    title: 'Five that need a filter',
    items: [
      { label: 'Phenytoin', size: '0.22–0.55 micron', r: 2.2, text: 'Catches crystals. Saline only.' },
      { label: 'Amiodarone', size: 'in-line filter', r: 2.2, text: 'On the label. Hospitals often use 0.2 micron.' },
      { label: 'TPN', size: '1.2 micron', r: 4.4, text: 'Every TPN bag. Alarm? Change the filter, never remove it.' },
      { label: 'Mannitol 20–25%', size: 'filter set', r: 4.4, text: 'Grows crystals when cool. See any? Don’t hang it: call pharmacy.' },
      { label: 'Blood products', size: '170–260 micron', r: 19, text: 'Big holes, big clots. Built into the blood set.' }
    ],
    note: 'Holes not to scale. Products differ: read the label. A filter does <b>not</b> make a bad pair safe.'
  };

  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'cpcry', label: 'Cloud, flakes or crystals', when: 'below a Y-site', sev: 'critical', signs: ['White or milky tubing', 'Occlusion alarm out of nowhere'], do: ['<b>Stop. Clamp close to the patient. Don’t flush.</b>', '<b>Say:</b> “Drug turned solid in the distal lumen. Some may have gone in. SpO₂ is 91. Please come.”'] },
    { icon: 'pulse', label: 'BP drops, pump says “running”', when: 'after a line change or new drip', sev: 'critical', signs: ['Carrier empty, clamp shut, or a new drug joined the line'], do: ['<b>Hand on the tubing, bag to patient</b>', '<b>Say:</b> “MAP 51. The carrier had run dry. It’s back on: I’m watching for a high BP next.”'] },
    { icon: 'heart', label: 'BP shoots up', when: 'right after a push or flush', sev: 'severe', signs: ['Someone used the pressor line'], do: ['<b>Stay. Recheck the BP each minute.</b> It may drop next', '<b>Say:</b> “The pressor line was flushed. BP 210. Do you want to treat, or wait it out?”'] },
    { icon: 'cpask', label: '“It’s only a quick push”', when: 'no free line', sev: 'moderate', signs: ['Someone reaches for a busy port'], do: ['<b>Say:</b> “Stop. That one is the pressor. Use the push port, labeled green.”'] }
  ] };

  D.case = {
    title: 'Ms. L, 58, on the ventilator',
    intro: 'Midazolam 4 mg/h runs in the <b>distal</b> lumen. Norepinephrine has its own lumen. One arm IV, capped, flushes well.',
    start: { hr: 92, sbp: 118, dbp: 66, spo2: 97, rr: 18 },
    steps: [
      { label: 'Pick the port', cue: 'Order: furosemide 40 mg IV push. Where?', options: [
        { text: 'Distal lumen, at the port under the midazolam', why: 'Furosemide + midazolam turns solid at once.' },
        { text: 'Norepinephrine lumen, slowly over a few minutes', why: 'You would push in a pressor bolus. Never here.' },
        { text: 'The capped arm IV, with saline before and after', ok: true, why: 'Clean, empty line. Nothing to react with.' } ] },
      { label: 'It turned white', cue: 'Before you get there, a helper pushes 1 mL into the <b>midazolam</b> port. The tubing turns <b>milky</b>.', options: [
        { text: 'Flush hard with 10 mL of saline to clear it', why: 'That sends the solid drug to her lungs.' },
        { text: 'Stop the pump and the push, clamp near her', ok: true, why: 'Nothing more goes in. That is the first job.' },
        { text: 'Slow the midazolam and watch the tubing', why: 'Slower is still going in.' } ] },
      { label: 'The lumen', cue: 'Pump is off, lumen is clamped. It may hold solid drug.', options: [
        { text: 'Take the tubing off, label the lumen “do not use”, call', ok: true, why: 'Provider and pharmacy decide about this lumen. Keep the tubing to show them.' },
        { text: 'Hang new midazolam tubing on that same lumen', why: 'It would push what is left inside the catheter.' },
        { text: 'Ask for alteplase, since the lumen is blocked', why: 'Alteplase melts clots, not drug crystals.' } ] },
      { label: 'Sedation is off', cue: 'Ten minutes later she bucks on the ventilator and reaches for the tube.', vitals: { hr: 118, sbp: 142, dbp: 80, spo2: 94, rr: 30 }, options: [
        { text: 'Join the midazolam to the norepinephrine lumen', why: 'The pressor line takes no guests.' },
        { text: 'Tie her wrists until the distal lumen is working', why: 'She lost her sedation. Fix that.' },
        { text: 'New bag tubing, midazolam into the arm IV, per order', ok: true, why: 'Clean line, checked, flushed. Stay with her and hold the tube. Then ask for one more IV: furosemide needs a place too.' } ], after: { hr: 98, sbp: 124, dbp: 70, spo2: 93, rr: 20 } },
      { label: 'Watch and report', cue: 'She is calm. SpO₂ was 97, now <b>93</b> and not coming up.', options: [
        { text: 'Chart “line changed” and recheck her at noon', why: 'The drop in SpO₂ may be from particles in the lungs.' },
        { text: 'Say what went in, what you see, and what you need', ok: true, why: '“Furosemide met midazolam in the distal lumen. Some may have gone in. SpO₂ 97 to 93.” Also: about 10 mg of the 40 left the syringe, so ask before repeating.' },
        { text: 'Push the other 30 mg of furosemide to help her lungs', why: 'Nobody knows how much she got. Ask first.' } ] }
    ],
    summary: '<b>Stop, clamp, no flush, call.</b> Then find the lost drug a clean line. An event report helps the next patient. The helper was not careless: the port had no label.'
  };

  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Nursing actions', icon: 'check', items: [TP.med, TP.vasc, TP.hemo, TP.pn, TP.tx, TP.emerg] }],
    source: 'This is a supporting skill, not a numbered test-plan item of its own. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'No data', plan: [TP.med], q: 'Two drugs must run at the same time. The compatibility program shows “no data” for the pair. What should the nurse do?',
      options: ['Join them and watch the tubing for 15 minutes', 'Join them at the port closest to the patient', 'Use separate lumens and call the pharmacist', 'Mix a little in a syringe and look for crystals'], answer: 2,
      why: 'No data = no. Watching or a home-made test misses drugs that lose strength without a sign.' },
    { tag: 'Weak pressor', plan: [TP.med, TP.hemo], q: 'A bicarbonate drip was joined to the norepinephrine line. The fluid is clear. Over 20 minutes the MAP falls from 70 to 56. Which cause should the nurse suspect FIRST?',
      options: ['The bicarbonate is weakening the norepinephrine', 'The bicarbonate has made crystals in the lungs', 'The norepinephrine bag has gone past its time', 'The patient has become allergic to bicarbonate'], answer: 0,
      why: 'Bicarbonate breaks down norepinephrine, and it can look perfectly clear. Give the pressor its own line again, and call.' },
    { tag: 'One line', plan: [TP.med, TP.vasc], q: 'A 45-year-old has one IV, with lactated Ringer’s running. Ceftriaxone is due. What is the BEST plan?',
      options: ['Run it with the Ringer’s at the Y-site', 'Add it to the bag of Ringer’s', 'Refuse it: he can never have both drugs', 'Pause the Ringer’s, flush, give it, flush again'], answer: 3,
      why: 'Ringer’s has calcium. In adults the two can follow each other with a good flush between. They never run together. The “never” rule is for newborns who need IV calcium.' },
    { tag: 'Carrier', plan: [TP.hemo, TP.med], q: 'The carrier fluid on a norepinephrine line ran dry for 20 minutes. MAP fell to 52. The nurse restarts the carrier at the same rate. What should the nurse expect in the next minutes?',
      options: ['A slow, steady climb back to the old MAP', 'A short surge of drug and a high BP', 'No drug at all until a new bag is hung', 'A lower MAP, because the drug is diluted'], answer: 1,
      why: 'While the carrier was off, the shared tubing filled with strong drug. The carrier now pushes it in fast. Stay at the bed.' },
    { tag: 'White line', plan: [TP.emerg], q: 'Pantoprazole is pushed into a line with midazolam. White flakes appear below the port. What does the nurse do FIRST?',
      options: ['Stop both and clamp the line near the patient', 'Flush with 10 mL of saline until it is clear', 'Call the pharmacist to ask about the pair', 'Add a filter between the port and the patient'], answer: 0,
      why: 'Keep the solid out of the patient. Then take the tubing off, check her breathing and call.' },
    { tag: 'Blood', plan: [TP.tx, TP.vasc], q: 'Red cells are ordered. The patient has norepinephrine, TPN and propofol in three lumens, and amiodarone in the arm IV. What is the BEST next step?',
      options: ['Pause the TPN and give the blood through its lumen', 'Pick up the blood now, then look for a line', 'Ask for more access before the blood is picked up', 'Run the blood with the amiodarone, slowly'], answer: 2,
      why: 'Blood shares only with 0.9% saline, and its time starts when it leaves the blood bank. Line first, blood second.' },
    { tag: 'Push port', plan: [TP.med, TP.hemo], q: 'A patient needs an IV push now. Which port is the BEST choice?',
      options: ['Insulin line, the port nearest the patient', 'Pressor line, because it is a central lumen', 'TPN line, after pausing the pump for a minute', 'Plain saline line, the port nearest the patient'], answer: 3,
      why: 'A push behind insulin or a pressor gives a sudden dose of that drug. TPN shares with nobody. Plain fluid close to the patient is safest, once the drug is checked with that fluid.' },
    { tag: 'All that apply', type: 'sata', plan: [TP.med, TP.pn, TP.tx], q: 'Which infusions need a filter in the tubing? Select ALL that apply.',
      options: ['Norepinephrine', 'TPN', 'Mannitol 20%', 'Red cells', 'Lactated Ringer’s'], answer: [1, 2, 3],
      why: 'TPN: 1.2 micron. Mannitol 20% or stronger: filter set. Blood: 170 to 260 micron. Plain fluids and norepinephrine do not call for one.' }
  ];

  D.refs = {
    list: [
      'Poiroux L, Le Roy C, Ramelet AS, et al. Minimising haemodynamic lability during changeover of syringes infusing norepinephrine in adult critical care patients: a multicentre randomised controlled trial. Br J Anaesth. 2020;125(4):622-628. doi:10.1016/j.bja.2020.06.041.',
      'Argaud L, Cour M, Martin O, et al. Changeovers of vasoactive drug infusion pumps: impact of a quality improvement program. Crit Care. 2007;11(6):R133. doi:10.1186/cc6209. PMCID PMC2246232.',
      'US Food and Drug Administration. Information for healthcare professionals: ceftriaxone. April 2009 (archived).',
      'Prescribing information (US): phenytoin sodium, sodium bicarbonate, norepinephrine bitartrate, furosemide, pantoprazole IV (Protonix I.V.), amiodarone, mannitol and propofol injections. DailyMed and manufacturer sites.',
      'Walker SE, Fan-Lun C, Wyllie A, Iazzetta J, Law S. Physical compatibility of pantoprazole with selected medications during simulated Y-site administration. Can J Hosp Pharm. 2004;57(2):90-97.',
      'Yamashita SK, Walker SE, Choudhury T, et al. Compatibility of selected critical care drugs during simulated Y-site administration. Am J Health Syst Pharm. 1996;53:1048-1051.',
      'Vancouver Coastal Health. Y-site compatibility critical care chart (key and cautions). pdtm.vch.ca.',
      'ISMP Canada. Multiple IV infusions. Safety bulletin. November 2014.',
      'AAMI Foundation. Infusion therapy: quick guide. aami.org.',
      'MSD Manual Professional. Technique of transfusion. msdmanuals.com.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the pump changeover study (PMC2246232) was read in full. Drug labels, the trial, the two drug-mixing studies and all other sources were checked through published extracts and summaries only. The Hartjes book was not opened for this page. Minutes and doses in the carrier lab are computed with a simple model. Sources disagree on insulin with norepinephrine and on Ringer’s with blood: the page says so.',
    disclaimer: 'For education and exam review. This is not a compatibility reference. Always use your hospital’s program, pharmacist, policy and orders. All patients are fictional.'
  };

  window.SHOCK_DATA = D;
})();
