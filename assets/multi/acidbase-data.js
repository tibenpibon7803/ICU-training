/*
 * Acid-base imbalance: FULL lesson data (modules/multisystem/acid-base.html). Components: assets/multi/acidbase.js (abseesaw, abfour, abgas, abcomp, abgap, abshift, abvent) + shared ones.
 * [F] = full text read (the parts used). [S] = abstract, summary or search extract only. [L] = same number as a live page of this site. [T] = usual teaching, not confirmed in a primary source.
 *
 *  FORMULA      pH = 6.1 + log10(HCO3 / (0.03 x PaCO2)) (Henderson-Hasselbalch) [S]. Every gas on the page was checked with it by script.
 *  NORMALS      pH 7.35-7.45, PaCO2 35-45, HCO3 22-26, PaO2 80-100 [L acute-respiratory-failure.html]
 *  COMPENSATION Metabolic acidosis: PaCO2 = 1.5 x HCO3 + 8 +/- 2 (Winter) [S Merck Manual][L]. Metabolic alkalosis: 0.7 x HCO3 + 21 [L]; other source + 20, +/- 5 [S PMC9416819]. The tool stops at 55: Merck compensation table, as cited by the reviewer, not re-read [S]; PMC9416819 uses the straight line with no stop.
 *               High CO2: HCO3 + 1 per 10 new, + 3.5-4 per 10 old [L]; Merck 3-4 old [S]. Low CO2: - 2 per 10 new, - 4-5 per 10 old [S Merck][L]. Never overshoots [S Merck].
 *               Lungs answer in minutes to hours, kidneys need days (Merck: small rise at once, full over days) [S]
 *  GAP          Na - Cl - HCO3, 12 or less = normal; + 2.5 per 1 g/dL albumin under 4 [S Merck, MDCalc text][L dka.html]. The normal range differs by lab (4-12 in one source) [S].
 *               Delta ratio (gap - 12) / (24 - HCO3): 0.4-0.8 mixed with a no-gap acidosis, 0.8 or 1 to 2 gap only, over 2 plus an alkalosis or an old high HCO3 [S LITFL, MDCalc text].
 *               GOLD MARK: Mehta 2008 [S]. MUDPILES: older word [T]. No gap: diarrhea, saline, RTA [S StatPearls]
 *  LACTATE      over 2 high, 4 or more danger, repeat 2-4 h [L sepsis.html]. Type A / B, drugs: metformin, linezolid, propofol, albuterol, epinephrine [S Zanza 2022]. D-lactate is missed by the usual test [S].
 *               Metformin: dialysis recommended at lactate over 20 or pH 7.0 or less, or shock (EXTRIP 2015) [S]
 *  ALKALOSIS    Urine chloride under 20 = responds to chloride [S Merck] (others use 10). Saline, KCl; acetazolamide lowers K [S Merck]. Acetazolamide 500 mg IV once was the studied dose (Pickkers 2006, Mazur 1999) [S]; may change little (2023 review) [S].
 *               Not with low potassium or sodium, not in cirrhosis; sulfa cross-reaction possible [S StatPearls NBK532282, UK and US label extracts]
 *  POTASSIUM    Rises mostly in no-gap (mineral acid) acidosis, little in lactic acidosis; in DKA it is the missing insulin [S Merck]
 *  CALCIUM      Free calcium moves about 0.36 mmol/L per 1.0 pH, opposite to the pH (Arch Pathol Lab Med 2002) [S]
 *  HEART        Acidemia: weaker squeeze, wide vessels, pressors work less, arrhythmia [S Merck, Kimmoun 2015]. No proven pH limit where harm begins [S Kimmoun].
 *  BICARBONATE  BICARICU-2 (2025): 640 patients, pH 7.20 or lower + AKI: death at 90 days 62.1 vs 61.7%, kidney replacement 35 vs 50% [S]. DKA only under pH 7.0 [L]. Not routine before intubation [F PMC7214321].
 *               Makes CO2, lowers free calcium [S Kimmoun]; sodium and fluid load, precipitates with calcium [S label][L iv-compatibility.html]. Wide QRS after tricyclic overdose, very high potassium [T].
 *  TUBE         Avoid intubation in severe metabolic acidosis if possible; brief apnea drops the pH; own breathing can exceed 40 L/min; watch air trapping [F PMC4703154].
 *               Rate at least the rate before; most tolerate up to 30/min; 8 mL/kg predicted weight; gas soon after [F PMC7214321]. The page allows up to 36 on the model: told as "per provider".
 *               BiPAP numbers and limits, SpO2 88-92 in COPD, call to intubate under 7.25 when BiPAP fails: [L acute-respiratory-failure.html]
 *               Model: PaCO2 = 17 x 34 x (600 - 150) / (rate x (breath - 150)); same CO2 production, dead space 150 mL (assumption, teaching only).
 *  AFTER HIGH CO2  Bring PaCO2 down slowly to the patient's own level; fast fall = alkalosis, seizures [S Merck]; low chloride keeps HCO3 high [S PMC3580678]
 *  OPIOID PUMP  Stop the pump before or with naloxone: hospital PCA guidelines named by the reviewer, not re-read [S]
 *  SALICYLATE   Alkaline blood 7.45-7.50 around intubation, bicarbonate even when pH is a little high, replace potassium, dialysis by level or brain signs: ACMT guidance [S]
 *  TOXIC ALCOHOL  Fomepizole 15 mg/kg IV, then 10 mg/kg every 12 h x 4 doses, then 15 mg/kg every 12 h, over 30 min; every 4 h during dialysis (UK label: 1 mg/kg/h drip instead) [S label summaries]. Bicarbonate and dialysis per poison center [S].
 *               Snow vision = methanol, kidney failure = antifreeze [L toxic-data.js]. Side pain with the kidney injury: [T]. Mr. G drank antifreeze.
 *  VENOUS GAS   pH about 0.03 lower, HCO3 about 1 higher, PCO2 about 4 higher but -20 to +26 in single patients; normal venous PCO2 makes a high arterial one unlikely [S 2014 and 2010 reviews]
 *  SAMPLE       Bubble: PaO2 up, PaCO2 down [S Biswas]. Wait: analyze within 10-15 min at room temperature (AARC 1992), PaCO2 up after 30 min [S]. Liquid heparin: PaCO2 and HCO3 falsely low [S]
 *
 *  PATIENTS (all fictional; checked by script)
 *   Mrs. H 69 she, COPD. Home gas 60/32 = 7.35. Now 84/34 = 7.23. BiPAP 72/34 = 7.30. After vomiting 90/34 = 7.20. Ventilator too fast 40/34 = 7.55. Slowed 60/34 = 7.38. Day 3 52/42 = 7.53. End 58/34 = 7.39.
 *   Mr. G 52 he, 70 kg predicted, drank antifreeze. 17/5 = 7.09. Na 140, Cl 104, gap 31, lactate 2.4. Breathes 34 x 600 mL = 20.4 L/min.
 *       Ventilator 24 x 500: 31/5 = 6.83. 34 x 560: 19/5 = 7.04. After dialysis 19/20 = 7.65. Slowed 35/20 = 7.38.
 *   Ms. V 34 she, vomiting 5 days: 48/38 = 7.52. Na 138, Cl 86, K 2.7, gap 14.
 *   Mr. N 71 he, kidneys failing: 30/15 = 7.32.
 */
(function () {
  'use strict';
  var D = {}, P = '../pulmonary/', ARF = P + 'acute-respiratory-failure.html', DKA = '../endocrine/dka.html', AKI = '../renal/aki-atn.html', SEP = 'sepsis.html', AST = P + 'status-asthmaticus.html', IVC = '../skills/iv-compatibility.html';
  function pH(c, b) { return 6.1 + Math.log(b / (0.03 * c)) / Math.LN10; }
  D.backnav = {
    back: { label: 'Multisystem', href: '../../index.html#multisystem' }, links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: '../../index.html#multisystem' }, { label: 'Acid-base imbalance' }],
    end: 'pH, who caused it, who is helping, oxygen. Then fix the cause.', next: { pre: 'Next', label: 'Multisystem list', href: '../../index.html#multisystem' },
    endLinks: [{ label: 'Related: Acute respiratory failure (ABG lab)', href: ARF + '#abg', icon: 'lungs' }, { label: 'Related: DKA', href: DKA, icon: 'glass' }, { label: 'Related: AKI and ATN', href: AKI, icon: 'kidney' }, { label: 'Related: Sepsis', href: SEP, icon: 'virus' }]
  };
  D.page = {
    title: 'Acid-base imbalance', lead: 'A blood gas is a seesaw: the lungs on one side, the kidneys on the other. Four questions, and you can read any gas.',
    eyebrow: 'CCRN test plan · Multisystem 1', format: { type: 'full', min: 55 }, hero: ['#0b2545', '#1864ab', '#d9480f'],
    chips: ['CO₂ = acid, lungs', 'HCO₃⁻ = base, kidneys', '4 questions', 'Low albumin hides a gap', 'Match the breathing'],
    sections: [
      { id: 'watch', nav: 'Watch', title: 'Watch: the body\'s balance', sub: 'A short narrated 3D journey.', components: ['journey'] },
      { id: 'saw', nav: 'Key picture', title: 'The seesaw', sub: 'Load a problem, or change each side. Then let the other side help.', components: ['abseesaw'] },
      { id: 'read', nav: 'Read a gas', title: 'Read it in 4 steps', components: ['ngtabs@readTabs', 'abfour', 'abgas', 'abcomp'], links: [{ label: 'More gases: ABG lab', href: ARF + '#abg', ghost: true }] },
      { id: 'four', nav: '4 disorders', title: 'The four disorders', sub: 'Tap one: cause, look, fix, trap.', components: ['icpick@board'] },
      { id: 'gap', nav: 'Anion gap', title: 'Is there an extra acid?', components: ['ngtabs@gapTabs', 'abgap', 'icpick@gold', 'icpick@lact'] },
      { id: 'salts', nav: 'K, Ca, bicarb', title: 'What acid does, and bicarbonate', components: ['ngtabs@saltTabs', 'abshift', 'icpick@bicarb'] },
      { id: 'vent', nav: 'Ventilator', title: 'Before and after the tube', components: ['ngtabs@ventTabs', 'abvent', 'icpick@posthyp'] },
      { id: 'mix', nav: 'Mixed + sample', title: 'Two problems at once, and bad samples', components: ['ngtabs@mixTabs', 'icpick@mixed', 'icpick@sample'] },
      { id: 'bedside', nav: 'At the bedside', title: 'At the bedside', sub: 'Too sleepy, too fast, too dry. Tap the numbers.', components: ['bedside'] },
      { id: 'meds', nav: 'Flags + drugs', title: 'Red flags and drug cards', sub: 'Tap to open.', components: ['redflags', 'meds'] },
      { id: 'sim', nav: 'What\'s next?', title: 'What\'s next? Two patients', sub: 'She is too tired to breathe. He breathes to stay alive.', components: ['sim'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };
  D.journey = {
    src: 'journey-acid-base.html?embed=1', href: 'journey-acid-base.html', title: '3D animation: the body\'s balance',
    caption: 'Tap play to watch with the narrator (captions on). Pause or skip scenes any time. Narration: <a href="../../assets/audio/CREDITS.txt">voice credits</a>.', aspect: { narrow: '9:16', wide: '16:9' }, maxVh: 85
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    ab: 'Acid-base imbalance', tox: 'Recognize and manage signs and symptoms of toxin/drug exposure', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    resp: 'Evaluate patient’s response to interventions', fluid: 'Manage patient fluid and electrolyte balance', meds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'virus', items: ['1. ' + TP.ab] }, { label: 'Multisystem nursing actions', icon: 'list', items: [TP.tox] }, { label: 'General nursing actions', icon: 'check', items: [TP.fluid, TP.emerg, TP.resp] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Multisystem is 16% of the exam.'
  };

  /* ---------- key picture ---------- */
  D.abseesaw = {
    presets: [
      { label: 'Healthy', icon: 'check', co2: 40, hco3: 24, sev: 'normal', head: 'Level.', text: 'Orange = CO₂, the acid side. Blue = bicarbonate (HCO₃⁻), the base side.' },
      { label: 'Too slow', icon: 'bed', co2: 64, hco3: 26, sev: 'severe', head: 'Respiratory acidosis.', text: 'Opioids: he breathes 7 a minute. <b>CO₂ stays in.</b>', help: { hco3: 33, head: 'The kidneys keep bicarbonate.', text: 'It takes <b>days</b>. Better, but not level.' } },
      { label: 'Too fast', icon: 'lungs', co2: 26, hco3: 21, sev: 'severe', head: 'Respiratory alkalosis.', text: 'Lung clot, pain, fear: <b>too much CO₂ goes out.</b>', help: { hco3: 18, head: 'The kidneys let bicarbonate go.', text: 'Over days. Almost level.' } },
      { label: 'Diarrhea', icon: 'drop', co2: 40, hco3: 14, sev: 'critical', head: 'Metabolic acidosis.', text: '<b>Bicarbonate is lost</b> with the stool.', help: { co2: 29, head: 'The lungs breathe faster.', text: 'It starts in <b>minutes</b>. Fast, deep breaths are help, not panic.' } },
      { label: 'Vomiting', icon: 'gi', co2: 40, hco3: 38, sev: 'severe', head: 'Metabolic alkalosis.', text: '<b>Stomach acid is lost.</b> Bicarbonate is left over.', help: { co2: 48, head: 'The lungs slow down.', text: 'Only a little: the body still needs oxygen.' } },
      { label: 'Both sides', icon: 'abmix', co2: 55, hco3: 14, sev: 'critical', head: 'Two acidoses at once.', text: 'After a cardiac arrest: no breaths <b>and</b> lactic acid.', help: { co2: 29, head: 'Someone must breathe for him.', text: 'The ventilator can take the CO₂ side. The acid needs blood flow.' } }
    ], note: 'pH = 6.1 + log (HCO₃⁻ ÷ (0.03 × PaCO₂)). Help never goes past the middle.'
  };

  /* ---------- read a gas ---------- */
  D.readTabs = { tabs: [{ label: '4 steps', icon: 'list', show: ['abfour'] }, { label: 'Practice', icon: 'target', show: ['abgas'] }, { label: 'Is it helping?', icon: 'calc', show: ['abcomp'] }] };
  D.abfour = {
    gas: { co2: 30, hco3: 15, o2: 68, on: 'room air' }, who: '<b>Mr. N, 71.</b> Kidneys failing, nausea, breathes 26 a minute.',
    steps: [
      { short: 'pH', ask: 'Acid or base?', hot: ['ph'], sev: 'severe', ans: '7.32: acid.', text: 'Under 7.35 = acid. Over 7.45 = base.' },
      { short: 'Who?', ask: 'Which side fits the pH?', hot: ['ph', 'co2', 'hco3'], sev: 'severe', ans: 'HCO₃⁻ 15: metabolic.', text: 'Low HCO₃⁻ makes acid: it fits. Low CO₂ makes base: it did not cause this.' },
      { short: 'Help?', ask: 'Is the other side helping?', hot: ['co2', 'hco3'], sev: 'normal', ans: 'Yes, as much as it should.', text: '1.5 × 15 + 8 = 30.5, give or take 2. His PaCO₂ is 30.' },
      { short: 'O₂', ask: 'Is there enough oxygen?', hot: ['o2'], sev: 'moderate', ans: '68: low.', text: 'A separate question, every time. Fluid in the lungs? Check SpO₂ and listen.' }
    ],
    note: '<b>Normal pH, but both sides off?</b> Full help from the kidneys over days, or two problems. The story tells you which.'
  };
  D.abgas = {
    cases: [
      { who: '<b>Day 1 after surgery,</b> morphine pump. Hard to wake.', co2: 64, hco3: 26, o2: 58, on: '2 L', a: ['acid', 'lung', 'new', 'low'], w: ['7.23: acid.', 'High CO₂ = acid: the lungs.', 'CO₂ is 24 up, HCO₃⁻ only 2 up: new.', '58: too low.'], name: 'New respiratory acidosis', sev: 'critical', act: '<b>Stop the pump.</b> Wake him, open the airway, bag. Call. Naloxone per order.' },
      { who: '<b>Diarrhea for 5 days,</b> dizzy.', co2: 29, hco3: 14, o2: 94, a: ['acid', 'met', 'yes', 'ok'], w: ['7.31: acid.', 'Low HCO₃⁻ = acid: metabolic.', '1.5 × 14 + 8 = 29. Exactly.', '94: fine.'], name: 'Metabolic acidosis, lungs help', sev: 'moderate', act: 'Fluid and potassium per order. Check the gap: it should be normal.' },
      { who: '<b>COPD clinic visit.</b> Feels as usual.', co2: 56, hco3: 31, o2: 60, a: ['ok', 'lung', 'yes', 'ok'], w: ['7.37: normal, on the acid side of 7.40.', 'High CO₂ is the acid one: the lungs.', 'CO₂ 16 up, HCO₃⁻ 7 up: old, the kidneys help.', '60: fine for him.'], name: 'Old high CO₂, his normal', sev: 'normal', act: 'Don\'t "fix" it. Write it down: you will need it on a bad day.' },
      { who: '<b>Sudden chest pain,</b> long flight yesterday. Lungs clear.', co2: 26, hco3: 21, o2: 61, a: ['base', 'lung', 'new', 'low'], w: ['7.53: base.', 'Low CO₂ = base: the lungs.', 'CO₂ 14 down, HCO₃⁻ 3 down: new.', '61: too low.'], name: 'New respiratory alkalosis', sev: 'severe', act: 'Not "just anxious": low oxygen. Think lung clot. Call.' },
      { who: '<b>DKA for 10 hours.</b> Was breathing 32, now 18 and sleepy.', co2: 32, hco3: 8, o2: 88, a: ['acid', 'met', 'no', 'ok'], w: ['7.02: acid.', 'Low HCO₃⁻: metabolic.', '1.5 × 8 + 8 = 20. PaCO₂ is 32: too high.', '88: fine.'], name: 'Metabolic acidosis, and the lungs give up', sev: 'critical', act: 'He is tired. Call now.' },
      { who: '<b>Stomach tube on suction</b> for 4 days.', co2: 46, hco3: 37, o2: 84, a: ['base', 'met', 'yes', 'ok'], w: ['7.53: base.', 'High HCO₃⁻ = base: metabolic.', '0.7 × 37 + 21 = 47. Fits.', '84: fine.'], name: 'Metabolic alkalosis, lungs help', sev: 'moderate', act: 'Chloride, potassium and fluid per order. Ask: is suction still needed?' },
      { who: '<b>COPD, 10 L mask</b> since the ambulance. Sleepy.', co2: 76, hco3: 32, o2: 118, on: '10 L', a: ['acid', 'lung', 'no', 'high'], h: { 2: 'New would be HCO₃⁻ about 28, old about 37 to 38. He is in between.' }, w: ['7.25: acid.', 'High CO₂: the lungs.', 'More help than new, less than old: <b>new on top of old.</b>', '118: too high for him.'], name: 'Old CO₂ problem, now worse', sev: 'critical', act: 'Oxygen down to SpO₂ 88–92%. Call: BiPAP?' },
      { who: '<b>Pneumonia, shivering,</b> BP 88/50. Breathes 30.', co2: 24, hco3: 11, o2: 62, a: ['acid', 'met', 'yes', 'low'], w: ['7.28: acid.', 'Low HCO₃⁻: metabolic.', '1.5 × 11 + 8 = 24.5. Fits.', '62: too low.'], name: 'Metabolic acidosis, lungs work hard', sev: 'severe', act: 'Lactate. Sepsis steps now.' },
      { who: '<b>Swallowed a bottle of aspirin</b> this morning. Ears ring.', co2: 16, hco3: 10, o2: 98, a: ['ok', 'both', 'no', 'ok'], h: { 1: 'Normal pH. But look: both numbers are far off, and it is only hours old.' }, w: ['7.42: normal.', 'Low CO₂ = base. Low HCO₃⁻ = acid. <b>Both.</b>', '1.5 × 10 + 8 = 23. PaCO₂ is 16: too low.', '98: fine.'], name: 'Two problems hide behind a normal pH', sev: 'critical', act: 'Poison center, salicylate level.' },
      { who: '<b>On the ventilator,</b> rate 24, FiO₂ 0.8.', co2: 27, hco3: 21, o2: 210, on: 'FiO₂ 0.8', a: ['base', 'lung', 'new', 'high'], w: ['7.51: base.', 'Low CO₂: the ventilator is his lungs.', 'CO₂ 13 down, HCO₃⁻ 3 down: new.', '210: too much.'], name: 'Ventilator too fast, oxygen too high', sev: 'moderate', act: 'Pain? Fear? If not: ask about a lower rate and FiO₂.' },
      { who: '<b>COPD, on furosemide</b> for swollen legs.', co2: 60, hco3: 38, o2: 62, a: ['ok', 'both', 'no', 'ok'], h: { 1: 'Normal pH. But does the old CO₂ explain an HCO₃⁻ of 38?' }, w: ['7.42: normal.', 'High CO₂ = acid. High HCO₃⁻ = base. <b>Both.</b>', 'Old CO₂ of 60 explains HCO₃⁻ 31 to 32, not 38.', '62: fine for him.'], name: 'Old high CO₂ plus diuretic alkalosis', sev: 'moderate', act: 'Check potassium and chloride. Ask about the diuretic.' },
      { who: '<b>Pulse back after CPR.</b> Bagged slowly.', co2: 55, hco3: 14, o2: 59, on: 'bag, O₂', a: ['acid', 'both', 'no', 'low'], h: { 1: 'High CO₂ = acid. Low HCO₃⁻ = acid. Look at both.' }, w: ['7.03: acid.', 'High CO₂ and low HCO₃⁻: <b>both make acid.</b>', '1.5 × 14 + 8 = 29. PaCO₂ is 55: far too high.', '59: too low.'], name: 'Two acidoses at once', sev: 'critical', act: 'Better breaths and better blood flow. Check the tube.' }
    ], note: 'Fictional gases, each checked with the formula. No oxygen written = room air.'
  };
  D.abcomp = {
    items: [
      { id: 'mac', label: 'Low HCO₃⁻', icon: 'drop', min: 5, max: 21, start: 12, m: [8, 60, 36], rule: '1.5 × HCO₃⁻ + 8, ± 2 (Winter\'s).', text: { lo: 'A second problem blows off CO₂: sepsis, aspirin, pain.', ok: 'The lungs do their part.', hi: '<b>The patient is getting tired,</b> or the lungs are sick too. Call.' } },
      { id: 'mal', label: 'High HCO₃⁻', icon: 'gi', min: 28, max: 48, start: 38, m: [20, 75, 48], rule: '0.7 × HCO₃⁻ + 21, about ± 5, not over about 55.', text: { lo: 'Something also drives the breathing: pain, low oxygen.', ok: 'Slow breathing, as expected.', hi: 'A lung problem too. Sleepy? COPD?' } },
      { id: 'rac', label: 'High CO₂, new', icon: 'clock', min: 46, max: 90, start: 70, m: [10, 50, 27], rule: 'HCO₃⁻ up 1 per 10.', text: { lo: 'A metabolic acidosis too: check lactate.', ok: 'New: the kidneys had no time.', hi: 'Older than you think, or an alkalosis too.' } },
      { id: 'racc', label: 'High CO₂, old', icon: 'home', min: 46, max: 90, start: 60, m: [10, 50, 32], rule: 'HCO₃⁻ up 3.5 to 4 per 10.', text: { lo: 'New trouble on top of old, or a metabolic acidosis.', ok: 'Old: probably the patient\'s normal.', hi: 'An alkalosis too: diuretic, vomiting, steroids.' } },
      { id: 'ral', label: 'Low CO₂, new', icon: 'lungs', min: 15, max: 34, start: 25, m: [5, 35, 21], rule: 'HCO₃⁻ down 2 per 10.', text: { lo: 'A metabolic acidosis too: check the gap.', ok: 'New: hours.', hi: 'An alkalosis too.' } },
      { id: 'ralc', label: 'Low CO₂, old', icon: 'liver', min: 15, max: 34, start: 30, m: [5, 35, 20], rule: 'HCO₃⁻ down 4 to 5 per 10.', text: { lo: 'A metabolic acidosis too.', ok: 'Old: pregnancy, liver disease, high altitude.', hi: 'Newer than you think, or an alkalosis too.' } }
    ], note: 'Books differ a little (old high CO₂: 3 to 4, or 3.5 to 5). It is a check, not a verdict.'
  };

  /* ---------- four disorders ---------- */
  D.board = { cols: 2, items: [
    { label: 'Respiratory acidosis', icon: 'bed', sev: 'severe', rows: [['search', 'Cause', 'opioids, tired COPD or asthma, weak muscles, blocked tube.'], ['eye', 'See', '<b>sleepy, headache, flapping hands,</b> flushed. Slow or shallow breaths.'], ['lungs', 'Fix', '<b>more air in and out:</b> wake, open the airway, naloxone, BiPAP, tube, per order.', 'do'], ['warn', 'Trap', 'SpO₂ 98% on oxygen says nothing about CO₂. In asthma a "normal" PaCO₂ = tiring. <a href="' + AST + '">Asthma</a>', 'nv']] },
    { label: 'Respiratory alkalosis', icon: 'lungs', sev: 'moderate', rows: [['search', 'Cause', 'low oxygen, lung clot, pain, fear, early sepsis, aspirin, ventilator too fast.'], ['eye', 'See', '<b>tingling lips and fingers, cramps,</b> dizzy.'], ['check', 'Fix', 'oxygen, pain relief, a calm voice, lower rate.', 'do'], ['warn', 'Trap', '<b>never a paper bag.</b> "Anxious" is the last answer, not the first.', 'nv']] },
    { label: 'Metabolic acidosis', icon: 'drop', sev: 'critical', rows: [['search', 'Cause', 'lactate, ketones, kidneys, poison. Or lost bicarbonate: diarrhea.'], ['eye', 'See', '<b>deep, fast breaths, clear lungs,</b> nausea, low BP, confusion.'], ['target', 'Fix', 'the cause: flow, insulin, dialysis, antidote.', 'do'], ['warn', 'Trap', '<b>don\'t sedate the fast breathing.</b> It keeps the pH up.', 'nv']] },
    { label: 'Metabolic alkalosis', icon: 'gi', sev: 'moderate', rows: [['search', 'Cause', 'vomiting, stomach suction, loop diuretics. Low chloride and potassium keep it going.'], ['eye', 'See', 'slow breaths, weak, cramps, extra beats. <b>Hard to wean.</b>'], ['droplets', 'Fix', '<b>saline + potassium chloride</b> if dry. Swollen? Acetazolamide, once potassium is back. Per order.', 'do'], ['flask', 'Clue', 'urine chloride under 20: chloride will help. Higher and not on a diuretic: think hormones.'], ['warn', 'Trap', 'HCO₃⁻ stays high until chloride and potassium are back.', 'nv']] }
  ] };

  /* ---------- gap ---------- */
  D.gapTabs = { tabs: [{ label: 'The gap', icon: 'abcol', show: ['abgap'] }, { label: 'Which acid?', icon: 'abtox', show: ['icpick@gold'] }, { label: 'Lactate', icon: 'flask', show: ['icpick@lact'] }] };
  D.abgap = {
    presets: [
      { label: 'Healthy', icon: 'check', v: { na: 140, cl: 104, hco3: 24, alb: 4 }, say: 'Gray = the usual unmeasured salts.' },
      { label: 'Poor flow', icon: 'flask', v: { na: 138, cl: 102, hco3: 10, alb: 4 }, say: 'Lactate is the likely one.' },
      { label: 'Diarrhea', icon: 'drop', v: { na: 140, cl: 116, hco3: 14, alb: 4 }, say: 'Chloride fills the space.' },
      { label: 'Low albumin', icon: 'warn', v: { na: 138, cl: 107, hco3: 19, alb: 2 }, say: '<b>12 looked normal.</b> Low albumin hid it.' },
      { label: 'Sepsis + saline', icon: 'droplets', v: { na: 142, cl: 116, hco3: 12, alb: 3 }, say: 'Lactate plus a lot of chloride.' },
      { label: 'Sepsis + vomiting', icon: 'abmix', v: { na: 140, cl: 90, hco3: 20, alb: 3 }, say: 'Only the gap shows how sick she is.' }
    ], note: '12 or less is normal here; your lab may differ. Delta ratio = (true gap − 12) ÷ (24 − HCO₃⁻). A rough guide. More: <a href="' + DKA + '#numbers">the gap in DKA</a>.'
  };
  D.gold = { cols: 3, items: [
    { label: 'Lactate', icon: 'flask', sev: 'critical', rows: [['eye', 'Clue', 'cold skin, low BP, or a drug.'], ['check', 'Send', 'lactate. High? Next tab.', 'do']] },
    { label: 'Ketones', icon: 'glass', sev: 'severe', rows: [['eye', 'Clue', 'fruity breath, thirst. Also after alcohol without food, or with <b>SGLT2 pills and near-normal glucose.</b>'], ['check', 'Send', 'blood ketones, glucose.', 'do']] },
    { label: 'Kidneys', icon: 'kidney', sev: 'severe', rows: [['eye', 'Clue', 'little urine, high creatinine, itching.'], ['check', 'Send', 'creatinine, potassium. <a href="' + AKI + '">AKI</a>', 'do']] },
    { label: 'Aspirin', icon: 'abpill', sev: 'critical', rows: [['eye', 'Clue', '<b>ears ring, fast breaths, fever.</b> Cream and oil too.'], ['check', 'Send', 'salicylate level, and again in hours.', 'do']] },
    { label: 'Toxic alcohol', icon: 'abtox', sev: 'critical', rows: [['eye', 'Clue', 'antifreeze, methanol: <b>looks drunk, then sick.</b> Blurred vision (methanol), kidney failure (antifreeze).'], ['phone', 'Do', 'poison center <b>1-800-222-1222</b>. Fomepizole per order.', 'do']] },
    { label: 'Daily pain pills', icon: 'abpill', sev: 'moderate', rows: [['eye', 'Clue', '<b>acetaminophen</b> for weeks, thin, sick: a rare acid (oxoproline). Also liver failure after an overdose.'], ['check', 'Send', 'level, liver tests.', 'do']] }
  ], note: '<b>GOLD MARK:</b> Glycols, Oxoproline, L-lactate, D-lactate, Methanol, Aspirin, Renal failure, Ketoacidosis. (Older word: MUDPILES.) <b>No gap?</b> Diarrhea, a lot of saline, or RTA: a kidney tube that can\'t save bicarbonate or dump acid.' };
  D.lact = { cols: 3, items: [
    { label: 'Type A: no flow', icon: 'heart', sev: 'critical', rows: [['search', 'Who', 'shock, bleeding, arrest, dead bowel, very low oxygen.'], ['check', 'Do', 'bring back flow and oxygen. Repeat in 2 to 4 hours.', 'do'], ['book', 'More', '<a href="' + SEP + '#hour">Lactate in sepsis</a>']] },
    { label: 'Type B: flow is fine', icon: 'syringe', sev: 'severe', rows: [['syringe', 'Drugs', '<b>epinephrine, albuterol, metformin, linezolid, propofol.</b>'], ['liver', 'Body', 'liver failure, a seizure, cancer, low thiamine (vitamin B1).'], ['check', 'Do', 'read the drug list out loud on rounds.', 'do']] },
    { label: 'Hidden: D-lactate', icon: 'gi', sev: 'moderate', rows: [['user', 'Who', 'short bowel, confused after a big sweet meal.'], ['warn', 'Trap', 'the usual lactate test is <b>normal</b>. It needs its own test.']] }
  ], note: 'Metformin + failing kidneys + high lactate: stop it, call. Dialysis is recommended when lactate is over 20 or pH is 7.0 or lower, or in shock.' };

  /* ---------- salts + bicarbonate ---------- */
  D.saltTabs = { tabs: [{ label: 'K⁺ and calcium', icon: 'bolt', show: ['abshift'] }, { label: 'Bicarbonate?', icon: 'syringe', show: ['icpick@bicarb'] }] };
  D.abshift = { bands: [
    { to: 7.2, label: 'Severe acid', sev: 'critical', head: 'Heart weak, vessels wide.', text: 'Pressors work less. Potassium can climb. Free calcium up.', do: 'monitor on, recheck potassium. Peaked T waves? Call.' },
    { to: 7.34, label: 'Acid', sev: 'severe', head: 'Acid goes in, potassium comes out.', text: 'Most with lost bicarbonate or failing kidneys. Lactate alone moves it little. In DKA it is the missing insulin.', do: 'expect potassium to <b>fall</b> when the acid is treated.' },
    { to: 7.45, label: 'Normal', sev: 'normal', head: 'In place.', text: 'Slide left for acid, right for base.', do: 'read potassium together with the pH.' },
    { to: 7.8, label: 'Base', sev: 'severe', head: 'Potassium goes in, calcium sticks to albumin.', text: '<b>Tingling, cramps, long QT, extra beats.</b> Total calcium can look normal.', do: 'ask for <b>ionized</b> calcium, potassium and magnesium.' }
  ], note: 'A drawing, not a calculator. The dots show the direction only.' };
  D.bicarb = { cols: 3, items: [
    { label: 'Often yes', icon: 'check', sev: 'normal', rows: [['abpill', 'Poisons', 'aspirin, tricyclics with a wide QRS, toxic alcohols.'], ['drop', 'Lost bicarbonate', 'severe diarrhea, RTA.'], ['bolt', 'Potassium', 'very high, with acidosis: an add-on, never alone.']] },
    { label: 'Maybe', icon: 'scale', sev: 'moderate', rows: [['kidney', 'AKI + pH 7.20 or less', 'in a 2025 trial: <b>less dialysis (35% vs 50%), same number of deaths.</b> <a href="' + AKI + '">AKI</a>'], ['glass', 'DKA', 'only under pH 7.0. <a href="' + DKA + '#fix">DKA</a>']] },
    { label: 'Mostly no', icon: 'x', sev: 'severe', rows: [['flask', 'Lactic acidosis', 'the number looks better, the patient often doesn\'t. Fix the flow.'], ['lungs', 'High CO₂', '<b>bicarbonate turns into CO₂.</b> A patient who can\'t blow it off gets worse.', 'nv']] },
    { label: 'What it costs', icon: 'warn', sev: 'severe', rows: [['bolt', 'Falls', 'potassium and free calcium.'], ['droplets', 'Rises', 'sodium, fluid, CO₂.'], ['needle', 'Vein', 'burns if it leaks: a good line.']] },
    { label: 'Before you push', icon: 'syringe', sev: 'info', rows: [['lungs', 'Ask', '<b>"Can this patient breathe off the extra CO₂?"</b>', 'do'], ['flask', 'Know', 'last potassium and ionized calcium.'], ['x', 'Never', 'in one line with calcium. It clumps. <a href="' + IVC + '">Compatibility</a>', 'nv']] },
    { label: 'After', icon: 'clock', sev: 'info', rows: [['check', 'Recheck', 'gas, potassium, calcium, sodium, per order.', 'do'], ['lungs', 'Ventilator', 'don\'t slow the rate.', 'nv']] }
  ], note: 'Always per order. Experts disagree: no trial shows one pH where everyone needs it.' };

  /* ---------- ventilator ---------- */
  D.ventTabs = { tabs: [{ label: 'Match his breathing', icon: 'abvent', show: ['abvent'] }, { label: 'CO₂ down too fast', icon: 'warn', show: ['icpick@posthyp'] }] };
  D.abvent = {
    hco3: 5, dead: 150, before: { rr: 34, vt: 600, co2: 17 }, start: { rr: 14, vt: 455 }, maxRR: 36,
    who: '<b>Mr. G, 52, HCO₃⁻ 5.</b> He breathes 34 a minute, deep: PaCO₂ 17, pH 7.09. Now he needs a tube. <b>Set the ventilator.</b>',
    note: '<b>Before the tube, ask:</b> can we avoid it? Most skilled person, shortest pause, breathe for him while the drugs work. "What rate do we set?" Rates over 30 can trap air. A model with the same CO₂ production: real gases differ.'
  };
  D.posthyp = { cols: 3, items: [
    { label: 'What happens', icon: 'lungs', sev: 'severe', rows: [['clock', 'Before', 'CO₂ was high for months. The kidneys saved bicarbonate.'], ['abvent', 'Tube in', 'CO₂ falls to 40 in an hour. <b>The bicarbonate is still there: pH 7.55.</b>']] },
    { label: 'What you see', icon: 'eye', sev: 'critical', rows: [['bolt', 'Signs', 'twitching, seizure, extra beats, BP drop.'], ['moon', 'Later', 'she won\'t breathe on her own: no drive. Weaning fails.']] },
    { label: 'What to do', icon: 'check', sev: 'normal', rows: [['target', 'Goal', '<b>her own CO₂, not 40.</b> Look for the old gas.', 'do'], ['clock', 'Speed', 'down over hours. Aim for the pH, per order.'], ['droplets', 'Then', 'chloride and potassium, so the kidneys can let go.', 'do']] }
  ], note: 'No old gas? A high HCO₃⁻ on old labs is the clue.' };

  /* ---------- mixed + samples ---------- */
  D.mixTabs = { tabs: [{ label: 'Two problems', icon: 'abmix', show: ['icpick@mixed'] }, { label: 'Vein or artery?', icon: 'abbub', show: ['icpick@sample'] }] };
  D.mixed = { cols: 2, items: [
    { label: 'Aspirin overdose', icon: 'abpill', sev: 'critical', rows: [['flask', 'Gas', '<b>pH 7.42, PaCO₂ 16, HCO₃⁻ 10.</b> Looks fine. It isn\'t.'], ['lungs', 'Why', 'it drives the breathing <b>and</b> makes acid.'], ['syringe', 'Care', 'bicarbonate drip, potassium, dialysis if severe, per poison center.', 'do'], ['warn', 'Tube', 'very risky: slow breaths push aspirin into the brain. Keep the pH high, breathe fast.', 'nv']] },
    { label: 'Sepsis + vomiting', icon: 'virus', sev: 'critical', rows: [['flask', 'Gas', '<b>pH 7.41, PaCO₂ 39, HCO₃⁻ 24.</b> All normal!'], ['abcol', 'But', 'Na⁺ 140, Cl⁻ 86: <b>gap 30.</b> Lactate 9.'], ['lungs', 'Why', 'lactic acid used up the extra bicarbonate from vomiting.'], ['check', 'Rule', 'sick patient: always do the gap.', 'do']] },
    { label: 'COPD + diuretic', icon: 'lungs', sev: 'moderate', rows: [['flask', 'Gas', 'pH 7.42, PaCO₂ 60, HCO₃⁻ 38.'], ['warn', 'Trap', 'the high HCO₃⁻ slows breathing even more.'], ['check', 'Do', 'potassium, chloride, ask about the dose.', 'do']] },
    { label: 'Liver + kidneys', icon: 'liver', sev: 'severe', rows: [['lungs', 'Liver', 'breathes too fast for months.'], ['kidney', 'Kidneys', 'now acid stays in.'], ['warn', 'Trap', 'pH looks better while the patient gets worse.', 'nv']] }
  ] };
  D.sample = { cols: 3, items: [
    { label: 'Vein is enough', icon: 'check', sev: 'normal', rows: [['ph', 'pH, HCO₃⁻', 'close: pH about 0.03 lower, HCO₃⁻ about 1 higher.'], ['target', 'Good for', 'DKA trends, "is there acid?", first lactate.'], ['lungs', 'CO₂ normal?', 'then a high arterial CO₂ is unlikely.']] },
    { label: 'Artery, please', icon: 'warn', sev: 'severe', rows: [['spo2', 'Oxygen', 'a vein says nothing about PaO₂.'], ['lungs', 'High venous CO₂', 'can be 20 off in one patient. Check the artery.'], ['heart', 'Shock', 'vein and artery drift apart.']] },
    { label: 'Air bubble', icon: 'abbub', sev: 'moderate', rows: [['warn', 'Shows', '<b>PaO₂ too high, PaCO₂ too low.</b>'], ['check', 'Do', 'push it out at once, cap, no shaking with air inside.', 'do']] },
    { label: 'Sat too long', icon: 'clock', sev: 'moderate', rows: [['warn', 'Shows', 'cells keep working: <b>PaCO₂ and lactate up, pH and PaO₂ down.</b>'], ['check', 'Do', 'run it within 10 to 15 minutes. Ice: ask your lab.', 'do']] },
    { label: 'Too much heparin', icon: 'syringe', sev: 'moderate', rows: [['warn', 'Shows', 'liquid heparin thins it: <b>PaCO₂ and HCO₃⁻ too low.</b>'], ['check', 'Do', 'use the ready-made syringe, fill to the mark, roll.', 'do']] },
    { label: 'Doesn\'t fit?', icon: 'eye', sev: 'info', rows: [['spo2', 'Compare', 'PaO₂ 45 but SpO₂ 97%? Probably a vein.'], ['check', 'Do', 'note oxygen, rate and temperature. <b>Look at the patient, then repeat.</b>', 'do']] }
  ] };

  /* ---------- bedside ---------- */
  var X_P = { key: 'ph', label: 'pH', unit: '', dec: 2 }, X_C = { key: 'co2', label: 'PaCO₂', unit: 'mmHg', dec: 0 };
  var RANGES = { hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 130 }, spo2: { lo: 88, critLo: 85 }, rr: { lo: 12, hi: 21, critLo: 9, critHi: 30 }, ph: { lo: 7.35, hi: 7.45, critLo: 7.2, critHi: 7.6 }, co2: { lo: 35, hi: 45, critLo: 18, critHi: 75 } };
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearls', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'NS', mapTarget: 65,
    teaching: 'The breathing tells you a lot: <b>is it the problem, or the help?</b>', pearls: [{ icon: 'lungs', text: '<b>Slow and sleepy = CO₂ in. Fast and deep with clear lungs = acid inside.</b>' }],
    extras: [X_P, X_C], ranges: RANGES, infoRows: [{ key: 'story', label: 'Story' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Priority' }], infoNote: 'Fictional patients. You meet Mrs. H and Mr. G again in the simulator.',
    stages: [
      { id: 'h', label: 'Mrs. H, too slow', short: 'Mrs. H', sub: 'CO₂ stays in', sev: 'critical', tag: 'Respiratory acidosis', vitals: { hr: 108, sbp: 148, dbp: 84, spo2: 98, rr: 10, pleth: 1, rhythm: 'sinus', ph: r2(84, 34), co2: 84 }, patient: { pallor: 0, sweat: 0.3, mental: 2, rr: 10, neck: 0.3, urine: 0.6, conc: 0.3, mottle: 0, crackles: 0, flush: 0.5, airway: 'nc' },
        info: { story: '69, COPD. 6 L oxygen since the ambulance.', labs: 'HCO₃⁻ 34, old gas: PaCO₂ 60, pH 7.35', plan: 'Oxygen to 88–92%, then more air: BiPAP' } },
      { id: 'g', label: 'Mr. G, too much acid', short: 'Mr. G', sub: 'acid inside', sev: 'critical', tag: 'Metabolic acidosis', vitals: { hr: 118, sbp: 108, dbp: 62, spo2: 99, rr: 34, pleth: 0.7, rhythm: 'sinus', ph: r2(17, 5), co2: 17 }, patient: { pallor: 0.2, sweat: 0.5, mental: 1, rr: 34, neck: -0.2, urine: 0.2, conc: 0.6, mottle: 0.1, crackles: 0 },
        info: { story: '52. Found with an empty antifreeze bottle.', labs: 'HCO₃⁻ 5, gap 31, lactate 2.4', plan: 'Antidote, dialysis. Don\'t slow his breathing' } },
      { id: 'v', label: 'Ms. V, too much base', short: 'Ms. V', sub: 'too much base', sev: 'severe', tag: 'Metabolic alkalosis', vitals: { hr: 112, sbp: 98, dbp: 60, spo2: 94, rr: 11, pleth: 0.6, rhythm: 'sinus', ph: r2(48, 38), co2: 48 }, patient: { pallor: 0.3, sweat: 0, mental: 0, rr: 11, neck: -0.6, urine: 0.2, conc: 1, mottle: 0, crackles: 0 },
        info: { story: '34. Vomiting for 5 days.', labs: 'HCO₃⁻ 38, K⁺ 2.7, Cl⁻ 86', plan: 'Saline, potassium chloride, monitor' } }
    ],
    hotspots: [
      { id: 'mind', x: 130, y: 70, ax: 186, ay: 128, icon: 'brain', title: 'Mind', short: 'Mind', look: ['Sleepy + COPD = check CO₂'], now: ['Falls asleep while talking', 'Slurred, confused, looks drunk', 'Clear, weak, tingling lips'] },
      { id: 'chest', x: 270, y: 60, ax: 236, ay: 200, icon: 'lungs', title: 'Breathing', short: 'Breaths', look: ['Count, and look how deep'], now: ['10, shallow, faint wheeze', '34, deep, lungs clear', '11, shallow'] },
      { id: 'hand', x: 470, y: 130, ax: 308, ay: 213, icon: 'hand', title: 'Hands', short: 'Hands', look: ['Hold the hands up: do they flap?'], now: ['Warm, flapping', 'Cool, damp', 'Fingers cramp under the cuff'] },
      { id: 'urine', x: 500, y: 330, ax: 400, ay: 322, icon: 'drop', title: 'Urine', short: 'Urine', look: ['The slow helper: is it working?'], now: ['50 mL/h', '20 mL/h', '20 mL/h, dark'] }
    ]
  };
  function r2(c, b) { return Math.round(pH(c, b) * 100) / 100; }

  D.redflags = { labels: { signs: 'Signs', do: 'Do now', all: 'All' }, items: [
    { icon: 'lungs', label: 'Fast breather gets slow', when: 'DKA, sepsis, poison, asthma', sev: 'critical', signs: ['Rate falls, sleepy, PaCO₂ rises to "normal"'], do: ['<b>Not better: tired. Call now</b>, bag ready'] },
    { icon: 'bed', label: 'Sleepy with SpO₂ 98%', when: 'COPD, opioids', sev: 'critical', signs: ['Slow breaths, flapping hands'], do: ['Wake, airway. Blood gas. COPD: oxygen to 88–92%'] },
    { icon: 'heart', label: 'pH under 7.20', when: 'any cause', sev: 'critical', signs: ['BP falls, pressor climbs, extra beats'], do: ['Call. Potassium, lactate, gap. <b>Treat the cause</b>'] },
    { icon: 'bolt', label: 'Twitching after the tube', when: 'first hours, COPD', sev: 'severe', signs: ['pH over 7.50, PaCO₂ far under the old one'], do: ['<b>Ask to slow the ventilator.</b> Ionized calcium, potassium'] },
    { icon: 'abcol', label: 'Normal gas, sick patient', when: 'always do the gap', sev: 'severe', signs: ['True gap over 12, high lactate'], do: ['Two problems hide each other. Tell the team'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / watch', tap: 'Tap a card to flip', all: 'All' }, start: 'acid', groups: [{ id: 'acid', label: 'Too much acid' }, { id: 'base', label: 'Too much base' }],
    items: [
      { id: 'bic', group: 'acid', name: 'Sodium bicarbonate', icon: 'syringe', tag: 'not for all', dose: 'Dose and speed per order/protocol', give: ['Good line, flush before and after', 'Only if CO₂ can leave'], hold: ['K⁺ and ionized calcium fall', '<b>Never with calcium in one line</b>', 'Sodium, fluid, burning vein'] },
      { id: 'fom', group: 'acid', name: 'Fomepizole', icon: 'abtox', tag: 'antidote', dose: '15 mg/kg IV first, then 10 mg/kg every 12 h × 4 doses, then 15 mg/kg, per order', give: ['<b>Early: don\'t wait for the level</b>', 'Slowly, over 30 minutes'], hold: ['Dialysis takes it out: often every 4 hours then, per order', 'Headache, nausea'] },
      { id: 'nal', group: 'acid', name: 'Naloxone', icon: 'needle', tag: 'opioid', dose: 'Small steps, per order/protocol', give: ['Goal: he breathes, not wide awake in pain'], hold: ['<b>Wears off before the opioid:</b> keep watching', 'Sudden pain, high BP'] },
      { id: 'kcl', group: 'base', name: 'Potassium chloride', icon: 'bolt', tag: 'high alert', dose: 'Per order/protocol, by pump', give: ['Brings back both: K⁺ and chloride', 'Replace magnesium too'], hold: ['<b>Never IV push</b>', 'No urine? Ask first', 'Monitor, burning vein'] },
      { id: 'ns', group: 'base', name: '0.9% saline', icon: 'droplets', tag: 'chloride', dose: 'Per order', give: ['Dry from vomiting or suction', 'Works when urine chloride is low'], hold: ['Heart failure, swelling', 'Too much makes acid'] },
      { id: 'acz', group: 'base', name: 'Acetazolamide', icon: 'drop', tag: 'swollen + base', dose: 'Often 500 mg IV once, per order', give: ['Kidneys let bicarbonate go', 'When saline would be too much fluid'], hold: ['<b>Lowers potassium: fix it first</b>', '<b>Not in cirrhosis.</b> Ask about sulfa allergy', 'Studies: small effect on weaning'] }
    ]
  };

  /* ---------- guided simulator: every number is from the table in the header ---------- */
  function set(s, o) { for (var k in o) s[k] = o[k]; }
  function mp(s) { return Math.round((s.sbp + 2 * s.dbp) / 3); }
  function gas(s) { return 'pH ' + r2(s.co2, s.hco3).toFixed(2) + ', PaCO₂ ' + s.co2 + ', HCO₃⁻ ' + s.hco3; }
  var STEPS_A = [
    { id: 'o2', label: 'First look', accept: ['o2'], ok: ['assess'], cue: function (s) { return 'Mrs. H, COPD. Six liters of oxygen since the ambulance. SpO₂ ' + s.spo2 + '%, breaths ' + s.rr + '. She falls asleep in mid-sentence.'; }, ask: 'First?',
      why: '<b>Oxygen down to 88–92%, sit up, call.</b> SpO₂ 90. Too much oxygen can push CO₂ up.', wrong: { gas: 'Right after. What can you fix with your hand now?', bipap: 'You need the order. Call.', tube: 'She still answers.', fast: 'She has no ventilator.', cl: 'What is her pH? You don\'t know yet.', slow: 'She has no ventilator.' } },
    { id: 'gas', label: 'Gas', accept: ['gas'], ok: ['assess'], cue: function (s) { return 'SpO₂ ' + s.spo2 + '%. The provider is on the way. Her chart has a gas from the clinic: pH 7.35, PaCO₂ 60, HCO₃⁻ 32.'; }, ask: 'What do you want to know?',
      why: '<b>pH 7.23, PaCO₂ 84, HCO₃⁻ 34. Old was 60: new trouble on top of old.</b>', wrong: { o2: 'Done.', bipap: 'Very likely. The gas shows how bad it is.', fast: 'She has no ventilator.', tube: 'She still answers.', cl: 'Not her problem now.', slow: 'She has no ventilator.' } },
    { id: 'bipap', label: 'More air', accept: ['bipap'], ok: ['assess'], cue: function (s) { return gas(s) + '. She opens her eyes, can cough, no vomiting. Faint wheeze.'; }, ask: 'What helps the CO₂ out?',
      why: '<b>BiPAP, nebulizer, steroid, per order.</b> Bigger breaths. You stay at the bedside.', wrong: { o2: 'Oxygen is right. CO₂ needs bigger breaths.', gas: 'You have it.', fast: 'Right idea. But she has no ventilator: what can do it?', tube: 'BiPAP first: she can cough and protect her airway.', cl: 'Not now.', slow: 'She has no ventilator.' } },
    { id: 're', label: 'Working?', accept: ['gas'], ok: ['assess'], cue: function (s) { return 'One hour on BiPAP. Breaths ' + s.rr + ', SpO₂ ' + s.spo2 + '%, a bit more awake.'; }, ask: 'How do you know that it works?',
      why: '<b>pH 7.30, PaCO₂ 72: better.</b> But two hours later she vomits into the mask and stops answering.', wrong: { o2: 'It is at 90.', bipap: 'It runs.', fast: 'Maybe. First: how is she doing now?', tube: 'She is better. Prove it.', cl: 'Not now.', slow: 'BiPAP helps. Don\'t slow it.' } },
    { id: 'tube', label: 'Vomit', accept: ['tube'], ok: ['assess'], cue: function (s) { return 'Vomit in the mask. Only groans. SpO₂ ' + s.spo2 + '%. New ' + gas(s) + '.'; }, ask: 'Now?',
      why: '<b>Mask off, head to the side, suction, call to intubate.</b> The tube is in. The ventilator starts at 22 breaths.', wrong: { o2: 'Her airway is full.', gas: 'You have it. Act.', bipap: 'It blows vomit into her lungs.', cl: 'Airway first.', slow: 'Airway first.', fast: 'Airway first.', o2up: 'Her airway is full. Clear it first.' } },
    { id: 'slow', label: 'Twitching', accept: ['slow'], ok: ['assess'], cue: function (s) { return 'Forty minutes later: ' + gas(s) + '. Her face twitches, extra beats.'; }, ask: 'Her CO₂ is "normal". What do you say?',
      why: '<b>"Her normal is 60, not 40. Can we slow the rate?"</b> pH 7.38, twitching stops. Two days go by, with furosemide for her legs.', wrong: { o2: 'SpO₂ is fine.', gas: 'You just got it.', bipap: 'She has a tube.', tube: 'It is in.', cl: 'Soon. What dropped her CO₂?', fast: 'Then the pH goes even higher.', bic: 'She has too much base already.', o2up: 'SpO₂ is fine.', loraz: 'It hides the twitching. Its cause is the pH.' } },
    { id: 'cl', label: 'Weaning', accept: ['cl'], ok: ['assess'], cue: function (s) { return 'Day 3. Awake, but breathes only 7 times a minute on the breathing trial. ' + gas(s) + ', K⁺ ' + s.k.toFixed(1) + ', chloride 86.'; }, ask: 'What holds her back?',
      why: '<b>Too much base: no drive to breathe. Potassium chloride, diuretic paused, per order.</b> Acetazolamide only later, when her potassium is back.', wrong: { o2: 'SpO₂ is fine.', gas: 'You have it. Read the HCO₃⁻.', bipap: 'Air is not the reason.', tube: 'It is still in.', slow: 'She is slow enough. Why?', fast: 'That hides the reason.', bic: 'She has too much base already.', o2up: 'SpO₂ is fine.', loraz: 'She breathes 7 a minute. Not less, please.' } }
  ];
  var WRONG_A = { o2up: 'SpO₂ was fine, and she got sleepier. For her, more is not better.', loraz: 'It takes away her last breaths.', bic: 'It turns into CO₂. She can\'t blow it off.' };
  var STEPS_B = [
    { id: 'gas', label: 'Why so fast?', accept: ['gas'], ok: ['assess'], cue: function (s) { return 'Mr. G, brought in "drunk and panicking". Breaths ' + s.rr + ', deep. Lungs clear, SpO₂ ' + s.spo2 + '%. "My side hurts." Little urine.'; }, ask: 'What do you suggest?',
      why: '<b>Gas and labs: pH 7.09, PaCO₂ 17, HCO₃⁻ 5.</b> Na⁺ 140, Cl⁻ 104: gap 31. Lactate 2.4: not enough to explain it.', wrong: { tox: 'Good thought. What proves the acid?', plan: 'No tube yet. First: why so fast?', dial: 'First you need the reason.', slow: 'He has no ventilator.', fast: 'He has no ventilator.' } },
    { id: 'tox', label: 'Which acid?', accept: ['tox'], ok: ['assess'], cue: function () { return 'Gap 31, ketones negative, creatinine 1.9. His brother brings an empty bottle: antifreeze.'; }, ask: 'What now?',
      why: '<b>Poison center, fomepizole 15 mg/kg per order, now. Kidney team called for dialysis.</b> But he gets sleepy and vomits.', wrong: { gas: 'You have it.', plan: 'He still protects his airway. Stop the poison first.', dial: 'Yes, call them. What stops the poison in the meantime?', slow: 'He has no ventilator.', fast: 'He has no ventilator.' } },
    { id: 'plan', label: 'The tube', accept: ['plan'], ok: ['assess'], cue: function (s) { return 'He vomits and no longer coughs. The team will intubate. He still breathes ' + s.rr + ' a minute.'; }, ask: 'What do you say before the drugs go in?',
      why: '<b>"His pH is 7.09 and he breathes 34. How do we keep that up?"</b> Best person, short pause, bag him fast. Tube in.', wrong: { gas: 'Known. Speak now.', tox: 'It runs.', dial: 'The machine comes in an hour. The tube comes now.', slow: 'It must be fast, not slow.', fast: 'Right idea. Say it before the drugs.' } },
    { id: 'fast', label: 'Settings', accept: ['fast'], ok: ['assess'], cue: function (s) { return 'The ventilator runs at 24 breaths of 500 mL. BP ' + s.sbp + '/' + s.dbp + ', extra beats. ' + gas(s) + '.'; }, ask: 'What is wrong?',
      why: '<b>12 L a minute. He did 20.4.</b> Now 34 breaths of 560 mL, per provider: 19 L.', wrong: { loraz: 'The machine is too slow. He is not too fast.', gas: 'You just got it.', tox: 'It runs.', plan: 'You said it. The machine is still slower than he was.', dial: 'On the way. He has minutes.', slow: 'It is already too slow.' } },
    { id: 're', label: '20 minutes', accept: ['gas'], ok: ['assess'], cue: function (s) { return '34 breaths. BP ' + s.sbp + '/' + s.dbp + '. The flow line comes back to zero before each breath: no trapped air.'; }, ask: 'What do you check?',
      why: '<b>pH 7.04, PaCO₂ 19.</b> Close to his own breathing. Still very sick.', wrong: { loraz: 'He is calm. Did the new settings work?', tox: 'It runs.', plan: 'Done.', dial: 'Next. Do the new settings work?', slow: 'Not yet.', fast: 'Even faster traps air. Check first.' } },
    { id: 'dial', label: 'Get it out', accept: ['dial'], ok: ['assess'], cue: function () { return 'The dialysis nurse is here. The catheter is in.'; }, ask: 'What takes the poison and the acid out?',
      why: '<b>Dialysis for 8 hours. Fomepizole more often during it, per order.</b>', wrong: { loraz: 'He is calm. The acid is still there.', gas: 'Just done.', tox: 'It stops new acid. The old acid is still there.', plan: 'Done.', slow: 'Not yet: HCO₃⁻ is still 5.', fast: 'It buys time only.' } },
    { id: 'slow', label: 'Next morning', accept: ['slow'], ok: ['assess'], cue: function (s) { return 'HCO₃⁻ is 20. The ventilator still runs at 34. ' + gas(s) + '. His fingers twitch.'; }, ask: 'What did everybody forget?',
      why: '<b>The rate. The acid is gone, so the help must go too.</b> Down in steps: pH 7.38.', wrong: { gas: 'You have it.', tox: 'The level is low.', plan: 'Done.', dial: 'It did its job.', fast: 'He has too little CO₂ already.', bic: 'He has too much base now.', loraz: 'It hides the twitching. Its cause is the pH.' } }
  ];
  var WRONG_B = { loraz: 'His breathing keeps the pH at 7.09. Calm it, and his heart may stop.', o2up: 'SpO₂ is 99%. Oxygen is not the problem.', bic: 'It can be ordered here, with the poison center. It does not replace the step you need now.' };
  D.sim = {
    ranges: RANGES, monitor: { extras: [X_P, X_C], title: 'Acid-base simulator', mapTarget: 65 },
    labels: { checks: 'Check after every action', actions: 'Actions', monitor: 'Acid-base simulator', intro: 'Guided: choose the best next step. Free play: experiment. Switching restarts the run.' },
    scenarios: [
      { id: 'a', label: 'Mrs. H', sub: 'tired COPD', bag: 'NS', start: 'Mrs. H, 69. COPD, more short of breath for 3 days.', steps: STEPS_A, wrong: WRONG_A,
        summary: function (s) { return '<b>' + gas(s) + ', K⁺ ' + s.k.toFixed(1) + '.</b> The tube comes out the next day. <b>Take-home:</b> look for the old gas. Oxygen 88–92%. BiPAP needs an airway that works. <b>Her goal is her own CO₂.</b> Chloride and potassium free her from the ventilator.'; } },
      { id: 'b', label: 'Mr. G', sub: 'acid, needs a tube', bag: 'LR', start: 'Mr. G, 52. Confused, breathing hard.', steps: STEPS_B, wrong: WRONG_B,
        summary: function (s) { return '<b>' + gas(s) + '.</b> <b>Take-home:</b> fast, deep breaths with clear lungs = acid. Do the gap. Avoid the tube if you can. If not, <b>match the breathing first, then turn it down when the acid is gone.</b> When he wakes: a safe room and a psychiatry visit.'; } }
    ],
    actions: [
      { id: 'assess', label: 'Look at the patient + monitor', short: 'look', icon: 'eye', kind: 'test' },
      { id: 'loraz', label: 'Lorazepam: restless', short: 'lorazepam', icon: 'syringe', kind: 'blood' },
      { id: 'gas', label: 'Blood gas and labs', short: 'gas', icon: 'flask', kind: 'test' },
      { id: 'o2', label: 'Oxygen to 88–92%, call', short: 'oxygen 88–92', icon: 'target', kind: 'test', only: ['a'] },
      { id: 'tox', label: 'Poison center, fomepizole', short: 'antidote', icon: 'abtox', kind: 'blood', only: ['b'] },
      { id: 'slow', label: 'Ask: slower ventilator rate', short: 'slower', icon: 'clock', kind: 'test' },
      { id: 'o2up', label: 'More oxygen: 15 L mask', short: 'more oxygen', icon: 'spo2', kind: 'test' },
      { id: 'tube', label: 'Mask off, suction, intubate', short: 'intubate', icon: 'abvent', kind: 'test', only: ['a'] },
      { id: 'fast', label: 'Ask: faster, deeper breaths', short: 'faster', icon: 'lungs', kind: 'test' },
      { id: 'bic', label: 'Bicarbonate, 2 syringes', short: 'bicarbonate', icon: 'drop', kind: 'blood' },
      { id: 'plan', label: 'Speak up: match his breathing', short: 'speak up', icon: 'phone', kind: 'test', only: ['b'] },
      { id: 'bipap', label: 'BiPAP, nebulizer, per order', short: 'BiPAP', icon: 'lungs', kind: 'test', only: ['a'] },
      { id: 'dial', label: 'Dialysis, per order', short: 'dialysis', icon: 'kidney', kind: 'blood', only: ['b'] },
      { id: 'cl', label: 'Potassium chloride, diuretic off', short: 'KCl', icon: 'bolt', kind: 'blood', only: ['a'] }
    ],
    init: function (sc) {
      var s = sc.id === 'a' ? { scn: 'a', hr: 108, sbp: 148, dbp: 84, spo2: 98, rr: 10, co2: 84, hco3: 34, k: 4.6, mental: 2 } : { scn: 'b', hr: 118, sbp: 108, dbp: 62, spo2: 99, rr: 34, co2: 17, hco3: 5, k: 5.4, mental: 1 };
      set(s, { t: 0, o2: false, bip: false, vom: false, tube: false, right: false, tox: false, dial: false, twitch: false, got: false, end: false, harm: false }); return s;
    },
    act: function (s, id) {
      var m = '', v = 'normal', a = s.scn === 'a';
      function no(x) { v = 'info'; m = x; s.t += 2; }
      if (id === 'assess') { s.t += 2; v = 'info'; m = 'HR ' + s.hr + ', BP ' + s.sbp + '/' + s.dbp + ' (MAP ' + mp(s) + '), breaths ' + s.rr + ', SpO₂ ' + s.spo2 + '%. ' + ['Awake.', 'Drowsy.', 'Sleepy, answers to voice.', 'Does not answer.'][s.mental] + (s.twitch ? ' Twitching.' : ''); }
      else if (id === 'gas') {
        s.t += 10; m = gas(s) + ', K⁺ ' + s.k.toFixed(1) + '.'; if (!s.got) s.got = true;
        if (a && s.bip && !s.vom && !s.tube) { m = gas(s) + (s.co2 <= 72 ? '. Better.' : '. Not better.') + ' Two hours later she vomits into the mask.'; v = 'severe'; s.t += 120; s.vom = true; set(s, { co2: 90, spo2: 84, rr: 8, mental: 3, hr: 122, sbp: 104, dbp: 60 }); }
      }
      else if (id === 'o2') { if (s.o2 && s.spo2 <= 95) no('SpO₂ is ' + s.spo2 + '%.'); else { s.t += 5; s.o2 = true; if (!s.vom) s.spo2 = s.tube ? 92 : 90; m = 'SpO₂ ' + s.spo2 + '%. The provider is coming.'; } }
      else if (id === 'o2up') { s.t += 15; if (a && !s.tube) { s.harm = true; s.o2 = false; set(s, { spo2: s.vom ? 90 : 100, co2: s.co2 + 8, rr: Math.max(6, s.rr - 2), mental: 3 }); m = 'SpO₂ ' + s.spo2 + '%, PaCO₂ ' + s.co2 + ', deeper asleep.'; v = 'critical'; } else no('SpO₂ was already fine. No change.'); }
      else if (id === 'bipap') { if (s.tube) no('She has a tube.'); else if (s.vom) { s.harm = true; s.spo2 = 78; s.t += 5; m = 'Vomit is blown into her lungs. SpO₂ 78%.'; v = 'critical'; } else if (s.bip) no('It runs.'); else { s.t += 60; s.bip = true; if (!s.o2) { s.o2 = true; s.spo2 = 91; } set(s, { co2: 72, rr: 20, mental: 1, hr: 98, sbp: 138, dbp: 78 }); m = 'One hour: breaths 20, chest moves more, SpO₂ ' + s.spo2 + '%.'; } }
      else if (id === 'tube') { if (s.tube) no('It is in.'); else { if (!s.vom) s.harm = true; s.t += 40; s.bip = false; s.vom = false; s.tube = true; s.o2 = true; s.twitch = true; m = 'Tube in, ventilator at 22 breaths. ' + (s.harm && s.rr ? '' : ''); set(s, { co2: 40, spo2: 95, rr: 22, mental: 3, hr: 104, sbp: 106, dbp: 60, k: 3.4 }); m += gas(s) + '. Twitching.'; v = 'severe'; } }
      else if (id === 'slow') {
        if (a) { if (!s.tube) no('She has no ventilator. Slower is the last thing she needs.'); else if (s.right) no('The rate is right.'); else { s.right = true; s.twitch = false; s.co2 = 60; m = gas(s) + '. The twitching stops. Two days go by.'; s.t = 4320; set(s, { co2: 52, hco3: 42, k: 2.9, rr: 7, mental: 0, hr: 88, sbp: 124, dbp: 70, spo2: 92 }); } }
        else if (!s.tube) no('He has no ventilator yet.'); else if (s.dial && !s.end) { s.t += 60; s.end = true; s.twitch = false; set(s, { co2: 35, rr: 20, hr: 84, mental: 0, sbp: 122, dbp: 70 }); m = gas(s) + '. The twitching stops.'; } else if (s.end) no('The rate is right.'); else { s.harm = true; s.t += 15; set(s, { co2: 40, rr: 16, sbp: 62, dbp: 32 }); s.right = false; m = gas(s) + '. BP 62/32.'; v = 'critical'; }
      }
      else if (id === 'fast') {
        if (a) { if (!s.tube) no('Right idea. That is what BiPAP does.'); else { s.harm = true; s.t += 20; s.twitch = true; s.co2 = Math.max(30, s.co2 - 12); s.rr = 28; s.right = false; m = gas(s) + '. More twitching.'; v = 'critical'; } }
        else if (!s.tube) no(s.rr >= 30 ? 'He does it himself already: 34.' : s.end ? 'He breathes well now.' : 'He has no ventilator. Bag him and call.'); else if (s.end) no('The rate is right. Faster makes too much base.'); else if (s.dial) { s.harm = true; s.t += 10; m = 'Even more base. ' + gas(s) + '.'; v = 'critical'; } else if (s.right) no('34 is close to his own. More traps air.'); else { s.right = true; s.t += 20; set(s, { co2: 19, rr: 34, sbp: 102, dbp: 58, hr: 112 }); m = '34 breaths of 560 mL. BP 102/58.'; }
      }
      else if (id === 'loraz') { s.t += 10; if (s.tube) no('Calm already.'); else if (s.end) no('He is awake and calm. No reason for it.'); else if (a) { s.harm = true; set(s, { rr: 6, co2: s.co2 + 14, spo2: Math.min(s.spo2, 84), mental: 3 }); m = 'Breaths 6, ' + gas(s) + '.'; v = 'critical'; } else { s.harm = true; set(s, { rr: 20, co2: 32, sbp: 70, dbp: 38, mental: 3 }); m = 'Calm. Breaths 20, ' + gas(s) + ', BP 70/38.'; v = 'critical'; } }
      else if (id === 'bic') { s.t += 10; if (a) { s.harm = true; if (s.tube) { s.hco3 += 3; m = gas(s) + '. She already had too much base.'; } else { s.hco3 += 2; s.co2 += 10; m = 'PaCO₂ ' + s.co2 + '. She can\'t blow it off.'; } v = 'critical'; } else if (s.dial) { s.harm = true; m = 'He has no acid left to treat.'; v = 'severe'; } else { m = 'A small lift for a short time, if ordered with the poison center. The poison is still there.'; v = 'moderate'; } }
      else if (id === 'tox') { if (s.tox) no('It runs.'); else { s.t += 30; s.tox = true; if (!s.tube && !s.end) { s.mental = 3; m = 'Fomepizole is in. New acid stops. But he vomits and gets sleepy.'; } else m = 'Fomepizole is in. New acid stops.'; } }
      else if (id === 'plan') { if (s.tube) no('He has the tube.'); else if (s.end) no('He is awake. No tube now.'); else { if (!s.tox) s.harm = true; s.t += 15; s.tube = true; set(s, { co2: 31, rr: 24, sbp: 84, dbp: 44, hr: 128, mental: 3 }); m = 'Tube in, short pause. First settings: 24 breaths of 500 mL.' + (s.tox ? '' : ' But he still protected his airway, and no antidote is in.'); v = 'severe'; } }
      else if (id === 'dial') { if (s.dial) no('Done.'); else if (mp(s) < 65) no('BP ' + s.sbp + '/' + s.dbp + '. First the breathing.'); else if (!s.tube && s.mental === 3) no('He vomits and does not answer. Airway first.'); else { s.t = Math.max(s.t, 60) + 480; s.dial = true; set(s, { hco3: 20, k: 3.9, hr: 96, sbp: 114, dbp: 64 }); if (s.tube) { s.twitch = true; s.co2 = 19; s.rr = 34; m = '8 hours later: HCO₃⁻ 20. The ventilator still runs at 34.'; } else { set(s, { co2: 35, rr: 18, mental: 0 }); s.end = true; m = '8 hours later: ' + gas(s) + '. No tube needed.'; } if (!s.tox) { v = 'severe'; m += ' No antidote yet: acid can come back.'; } } }
      else if (id === 'cl') { if (!s.tube) no('Potassium 4.6. No reason now.'); else if (!s.right) no('First: what dropped her CO₂?'); else if (s.end) no('Potassium is ' + s.k.toFixed(1) + '.'); else { s.t += 1440; s.end = true; set(s, { co2: 58, hco3: 34, k: 4.1, rr: 16 }); m = 'A day later: ' + gas(s) + '. She breathes 16 a minute on her own.'; } }
      return { text: m, sev: v };
    },
    derive: function (s) {
      var al = [], a = s.scn === 'a', p = r2(s.co2, s.hco3);
      if (p < 7.2) al.push({ sev: 'critical', text: 'pH ' + p.toFixed(2) + '.' }); else if (p > 7.5) al.push({ sev: 'severe', text: 'pH ' + p.toFixed(2) + ': too much base.' });
      if (mp(s) < 65) al.push({ sev: 'critical', text: 'MAP ' + mp(s) + '.' });
      if (a && !s.tube && s.spo2 > 92) al.push({ sev: 'severe', text: 'SpO₂ ' + s.spo2 + '%: her goal is 88–92.' }); if (s.spo2 < 88) al.push({ sev: 'critical', text: 'SpO₂ ' + s.spo2 + '%.' });
      if (!a && !s.tox) al.push({ sev: 'severe', text: 'Cause not treated.' });
      if (s.k < 3) al.push({ sev: 'severe', text: 'K⁺ ' + s.k.toFixed(1) + '.' });
      return {
        vitals: { hr: s.hr, sbp: s.sbp, dbp: s.dbp, spo2: s.spo2, rr: s.rr, pleth: mp(s) < 65 ? 0.4 : 0.8, rhythm: 'sinus', ph: p, co2: s.co2 },
        patient: { pallor: mp(s) < 65 ? 0.4 : 0.1, sweat: s.end ? 0 : 0.4, mental: s.mental, rr: s.rr, neck: a ? 0.2 : -0.2, urine: 0.5, conc: 0.3, mottle: 0, crackles: 0, flush: a && !s.tube ? 0.4 : 0, airway: s.tube ? 'ett' : s.bip ? 'mask' : a ? 'nc' : undefined },
        alerts: al,
        labs: [{ label: 'pH', value: p.toFixed(2), sev: p < 7.2 || p > 7.6 ? 'critical' : p < 7.35 || p > 7.45 ? 'severe' : 'normal' }, { label: 'PaCO₂', value: String(s.co2), sev: s.co2 > 75 || s.co2 < 18 ? 'critical' : s.co2 > 45 || s.co2 < 35 ? 'moderate' : 'normal' }, { label: 'HCO₃⁻', value: String(s.hco3), sev: s.hco3 < 10 || s.hco3 > 40 ? 'critical' : s.hco3 < 22 || s.hco3 > 26 ? 'moderate' : 'normal' }, { label: 'K⁺', value: s.k.toFixed(1), sev: s.k < 3 ? 'critical' : s.k > 5 || s.k < 3.5 ? 'severe' : 'normal' }],
        totals: [{ label: 'elapsed', value: s.t < 90 ? s.t + ' min' : s.t < 1440 ? (s.t / 60).toFixed(1) + ' h' : 'day ' + (Math.floor(s.t / 1440) + (s.t >= 4320 ? 0 : 1)) }]
      };
    },
    checks: [
      { label: 'pH 7.20 or more', hint: 'Under it the heart gets weak', test: function (v, s) { return r2(s.co2, s.hco3) >= 7.2; } },
      { label: 'pH not over 7.50', hint: 'Over it: twitching, extra beats', test: function (v, s) { return r2(s.co2, s.hco3) <= 7.5; } },
      { label: 'MAP 65 or more', hint: 'Acid lowers the BP', test: function (v, s) { return mp(s) >= 65; } },
      { label: 'Safe choices', hint: 'No harm so far', test: function (v, s) { return s.harm ? false : null; } }
    ]
  };

  /* ---------- quiz (15) ---------- */
  D.quiz = [
    { tag: 'Read it', plan: [TP.ab], q: 'Two hours after surgery: pH 7.22, PaCO₂ 66, HCO₃⁻ 26, breaths 8. How do you read this gas?',
      options: ['Metabolic acidosis, the lungs help', 'Respiratory acidosis, old and stable', 'Respiratory acidosis, new', 'Metabolic alkalosis, the lungs help'], answer: 2, why: 'Acid pH with a high PaCO₂: the lungs. PaCO₂ is 26 up, HCO₃⁻ only 2 up, so the kidneys had no time: new. Wake him, open the airway, think opioid.' },
    { tag: 'His normal', plan: [TP.ab, TP.resp], q: 'A man with COPD waits for discharge. SpO₂ 90% on 1 L, awake, talking: pH 7.36, PaCO₂ 58, HCO₃⁻ 32. What is the best action?',
      options: ['Leave it as it is and chart it as his baseline', 'Raise the oxygen until SpO₂ is over 96%', 'Start BiPAP to bring PaCO₂ to 40', 'Ask for bicarbonate to raise the pH'], answer: 0, why: 'pH is normal and HCO₃⁻ has risen as expected for an old high CO₂. He looks well and SpO₂ is in his 88–92% range. The number helps the next team.' },
    { tag: 'Too normal', plan: [TP.ab, TP.emerg], q: 'A patient with DKA breathed 34 a minute all night. Now 16, drowsy: pH 7.12, PaCO₂ 38, HCO₃⁻ 12. What does this mean?',
      options: ['PaCO₂ is normal, so the lungs are not involved', 'The insulin works and she can finally rest', 'She needs a small dose of sedation to sleep', 'She is too tired to compensate: call now'], answer: 3, why: 'Expected PaCO₂ is 1.5 × 12 + 8 = 26, give or take 2. At 38 her lungs no longer help. A "normal" PaCO₂ here is an alarm.' },
    { tag: 'Hidden gap', plan: [TP.ab], q: 'Na⁺ 138, Cl⁻ 106, HCO₃⁻ 20, albumin 1.6 g/dL. What is the corrected anion gap?',
      options: ['12: normal', '18: high', '15: high', '6: low'], answer: 1, why: '138 − 106 − 20 = 12. Albumin is 2.4 under 4: add 2.5 × 2.4 = 6. True gap 18. Look for lactate, ketones, kidneys, poison.' },
    { tag: 'Six liters later', plan: [TP.fluid, TP.ab], q: 'After 6 L of 0.9% saline: pH 7.31, PaCO₂ 31, HCO₃⁻ 15, Na⁺ 142, Cl⁻ 118, lactate 1.1, albumin 4. What should the nurse suggest?',
      options: ['Antibiotics for a hidden infection', 'Two more liters of the same fluid', 'A balanced fluid if more is needed', 'A test for toxic alcohols'], answer: 2, why: 'Gap 142 − 118 − 15 = 9: no extra acid. The chloride from the saline caused it. A balanced fluid stops adding to it.' },
    { tag: 'Suction', plan: [TP.fluid, TP.meds], q: 'Day 4 of stomach suction plus furosemide. Dry mouth, K⁺ 2.9, Cl⁻ 88. pH 7.51, PaCO₂ 47, HCO₃⁻ 36. Which orders fit best?',
      options: ['0.9% saline and potassium chloride', 'Sodium bicarbonate and more furosemide', 'A faster ventilator rate and sedation', 'Dextrose 5% in water and calcium'], answer: 0, why: 'He lost acid, chloride and potassium. The kidneys let bicarbonate go only when chloride, potassium and volume are back.' },
    { tag: '"Just anxious"', plan: [TP.ab, TP.emerg], q: 'Day 3 after hip surgery: sudden fear, breaths 32. Room air: pH 7.51, PaCO₂ 27, HCO₃⁻ 21, PaO₂ 58. What is the best next step?',
      options: ['Coach slow breathing and recheck in an hour', 'Oxygen, call, and think of a lung clot', 'Let him breathe into a paper bag', 'Give an anxiety drug, then repeat the gas'], answer: 1, why: 'Low CO₂ from fast breathing, but the oxygen is low too. Fear alone does not do that. A paper bag lowers oxygen further.' },
    { tag: 'Before the tube', plan: [TP.ab, TP.emerg], q: 'Severe metabolic acidosis, pH 7.05, breaths 36 and deep. He must be intubated. Which plan is safest?',
      options: ['Rate 12 and small breaths, to protect the lungs', 'Rate 16, then a gas the next morning', 'A long-acting paralytic, with no rush', 'A high rate from the start, gas within minutes'], answer: 3, why: 'His fast breathing holds the pH. A slow rate or a long pause lets CO₂ climb and the heart can stop. Match his breathing, watch for trapped air, check early.' },
    { tag: 'Perfect pH', plan: [TP.tox, TP.ab], q: 'She took many aspirin tablets 6 hours ago. Breaths 32, ringing ears. pH 7.41, PaCO₂ 18, HCO₃⁻ 11. What is right?',
      options: ['The pH is normal: she can go to a general ward', 'Her kidneys have fully compensated already', 'Two problems cancel out: call the poison center', 'Fast breathing is the problem: slow it down'], answer: 2, why: 'Expected PaCO₂ would be 24.5; it is 18. Aspirin makes acid and drives breathing. Kidneys need days, not 6 hours. A normal pH can hide severe poisoning.' },
    { tag: 'Bicarbonate?', plan: [TP.meds, TP.ab], q: 'DKA: pH 7.08, HCO₃⁻ 5, K⁺ 4.6, BP 124/70, breaths 30. A family member asks for "the bicarb". What is the best answer?',
      options: ['Fluid and insulin stop the acid; bicarbonate is kept for a lower pH', 'It will be given now, because every pH under 7.35 needs it', 'It is never used in any patient, because it always does harm', 'It will be given first, and insulin only after the pH is normal'], answer: 0, why: 'Insulin stops the ketones. In DKA, bicarbonate is considered only under pH 7.0. It lowers potassium, which insulin does too.' },
    { tag: 'Odd result', plan: [TP.ab, TP.resp], q: 'Room air, SpO₂ 91%, but PaO₂ is 138. You remember foam in the syringe. What should the nurse do?',
      options: ['Turn the oxygen off, PaO₂ is too high', 'Trust the gas: it beats the finger probe', 'Subtract 40 from the PaO₂ and chart it', 'Send a new sample without air'], answer: 3, why: 'Air in the syringe raises PaO₂ and lowers PaCO₂. A result that does not fit the patient is repeated, not corrected by guess.' },
    { tag: 'Vein or artery', plan: [TP.ab], q: 'For which question is a venous gas NOT enough?',
      options: ['Is the pH in DKA getting better?', 'Is oxygen exchange in ARDS getting worse?', 'Is the bicarbonate low in kidney failure?', 'Is there a big acid problem at all?'], answer: 1, why: 'A vein shows pH and HCO₃⁻ well enough for trends. It says nothing about how well the lungs load oxygen.' },
    { tag: 'Tingling', plan: [TP.fluid, TP.ab], q: 'After hours of fast breathing: pH 7.56, cramping hands, tingling lips. Total calcium is normal. Which test explains it?',
      options: ['Ionized calcium', 'Serum albumin', 'Vitamin D level', 'Uric acid'], answer: 0, why: 'In alkaline blood more calcium sticks to albumin. The total stays the same, the free part falls, and nerves fire.' },
    { tag: 'After the tube', plan: [TP.ab, TP.resp], q: 'COPD, usual PaCO₂ 62. One hour on the ventilator: pH 7.56, PaCO₂ 40, HCO₃⁻ 35. Muscle twitching. What should the nurse ask for?',
      options: ['A higher rate to reach a PaCO₂ of 35', 'Bicarbonate, because the kidneys are weak', 'A lower rate, back toward his usual PaCO₂', 'No change: PaCO₂ of 40 is the goal for all'], answer: 2, why: 'His kidneys saved bicarbonate for months. When CO₂ falls in an hour, the base is left over. The goal is his own PaCO₂ and a normal pH.' },
    { type: 'sata', tag: 'Lactate 5, warm hands', plan: [TP.tox, TP.meds], q: 'Lactate is 5.0, but BP, skin and urine are good. Which could raise it? Select all that apply.',
      options: ['Albuterol nebulizers back to back', 'Furosemide 40 mg IV', 'Linezolid for 4 weeks', 'Metformin with new kidney failure', 'Aspirin 81 mg a day'], answer: [0, 2, 3], why: 'Type B lactate: blood flow is fine, but a drug or disease changes how cells make or clear it. Epinephrine, propofol, liver failure and seizures do it too.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Mosier JM, Joshi R, Hypes C, et al. The physiologically difficult airway. West J Emerg Med. 2015;16(7):1109-1117. doi:10.5811/westjem.2015.8.27467. PMC4703154',
      'Lentz S, Grossman A, Koyfman A, Long B. High-risk airway management in the emergency department. Part I: diseases and approaches. J Emerg Med. 2020;59(1):84-95. doi:10.1016/j.jemermed.2020.05.008. PMC7214321',
      'Merck Manual, Professional Version. Acid-base disorders; metabolic acidosis; metabolic alkalosis; respiratory acidosis.',
      'Berend K, de Vries APJ, Gans ROB. Physiological approach to assessment of acid-base disturbances. N Engl J Med. 2014;371(15):1434-1445.',
      'Morikawa MJ, Ganesh PR. Acid-base interpretation: a practical approach. Am Fam Physician. 2025;111(2):148-155.',
      'Mehta AN, Emmett JB, Emmett M. GOLD MARK: an anion gap mnemonic for the 21st century. Lancet. 2008;372:892.',
      'BICARICU-2 trial: sodium bicarbonate for severe metabolic acidemia and acute kidney injury. JAMA. 2025;334(22):2000-2010. doi:10.1001/jama.2025.20231',
      'Jaber S, Paugam C, Futier E, et al. Sodium bicarbonate therapy for patients with severe metabolic acidaemia in the intensive care unit (BICAR-ICU). Lancet. 2018;392:31-40. doi:10.1016/S0140-6736(18)31080-8',
      'Kimmoun A, Novy E, Auchet T, Ducrocq N, Levy B. Hemodynamic consequences of severe lactic acidosis in shock states: from bench to bedside. Crit Care. 2015;19:175. doi:10.1186/s13054-015-0896-7. PMC4391479',
      'Zanza C, Facelli V, Romenskaya T, et al. Lactic acidosis related to pharmacotherapy and human diseases. Pharmaceuticals. 2022;15(12):1496. doi:10.3390/ph15121496. PMC9787936',
      'EXTRIP Workgroup. Extracorporeal treatment for metformin poisoning: systematic review and recommendations. Crit Care Med. 2015. PMID 25860205',
      'American College of Medical Toxicology. Guidance document: management priorities in salicylate toxicity. J Med Toxicol. 2015. PMC4371029',
      'The role of venous blood gas in the emergency department: a systematic review and meta-analysis. Eur J Emerg Med. 2014. PMID 23903783',
      'Pickkers P, et al. Clinical pharmacodynamics of acetazolamide in critically ill patients with metabolic alkalosis. Crit Care. 2006. PMC1550864',
      'Fomepizole injection. Prescribing information (dosage and administration).',
      'Acetazolamide. StatPearls. Treasure Island, FL: StatPearls Publishing. NBK532282.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the two airway papers were read in the parts used here. All other sources were checked only as abstracts, summaries and search extracts in December 2026. Fomepizole dosing was checked from label summaries. Every gas was checked with the formula. Usual teaching, not confirmed in a primary source: bedside signs, how patients with old low CO₂ look, bicarbonate for tricyclics and high potassium, naloxone tips, side pain after antifreeze. Where sources differ: fomepizole during dialysis (every 4 hours or a drip), the highest PaCO₂ in metabolic alkalosis (some stop at 55), old high CO₂ (HCO₃⁻ up 3 to 5 per 10), the normal gap, urine chloride (10 or 20), and who should get bicarbonate.',
    disclaimer: 'For education only. Patients are fictional; the seesaw and the ventilator are teaching models. Always follow provider orders, your unit\'s protocols, pharmacy, the poison center and product labels.'
  };
  window.SHOCK_DATA = D;
})();
