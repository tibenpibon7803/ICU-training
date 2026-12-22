/*
 * MODS — STANDARD-format lesson (Multisystem 12, test plan I.E.12). Page data for ShockUI + LessonUI (redflags, case) + IcpUI icpick (assets/skills/icp.js)
 * + MultiUI mubody, musofa, mudo2, mubal, mubed (assets/multi/mods.js).
 *
 * SOURCES, number by number. [F] = full text read, [S] = abstract, summary or search extract only, [T] = common teaching, no source opened, [L] = matches a live page.
 *  No full text could be opened: PMC asked for a CAPTCHA (stopped there). So nothing below is [F].
 *  DEFINITION [S] Organs so altered that the body cannot stay in balance without support; primary = direct hit, early; secondary = through the body's own response, later (ACCP/SCCM consensus 1992).
 *  ORDER      [S] On ICU admission heart/vessels 24% and lungs 22%; during the stay lungs 43% and kidneys 36% (Sakr 2012, 2,933 patients). [S] Trauma: heart and lungs earliest, then kidneys, liver late (multicenter study, PMC11666632).
 *             [S] A mixed ICU series: brain first (mean day 1.6), liver last (mean day 4.9): search extract, primary paper not identified, so the numbers are NOT shown on the page. [S] 20,007 patients, daily SOFA over 14 days: "does not follow a course of progressive and sequential failure" (Soo 2019, Discussion, PMC6533687; it did not report an order of organs). Failing on day 1: Sakr 2012 above.
 *             The day slider curves are a teaching model, not data. [T]
 *  DEATHS     [S] ICU deaths from about 3% with no failing organ to about 91% with all six (Moreno 1999, SOFA maximum). [S] Trauma patients with multiple organ failure: lungs 23% (of 39), heart 37% (of 60), liver 50% (of only 12), kidneys 63% (of only 24); 136 patients with MODS (Ting 2024, PMC11666632).
 *  SOFA       [S] Original limits (Vincent 1996, from published tables): P/F under 400, 300, 200*, 100* (*with breathing support); platelets under 150, 100, 50, 20; bilirubin 1.2, 2.0, 6.0, 12.0; MAP under 70, then dopamine 5 or less or dobutamine,
 *             then norepinephrine or epinephrine up to 0.1, then over 0.1 mcg/kg/min; GCS 13-14, 10-12, 6-9, under 6; creatinine 1.2, 2.0, 3.5, 5.0 or urine under 500 (3 points), under 200 mL/day (4 points).
 *             [S] SOFA-2 was published in 2025 with other limits (Ranzani 2025): named, not used; its full table could not be confirmed.
 *             [S] Trend over the first 96 h: up = at least 50% died, same = 27-35%, down = under 27% (Ferreira 2001, 352 patients).
 *  OXYGEN     DO2 = CO x Hb x 1.34 x SaO2 x 10; SvO2 = SaO2 - VO2 / (CO x Hb x 13.4) (dissolved oxygen left out). [S] normal SvO2 about 70%; cells usually short under 40-50%. Goal of 65% in the game [T].
 *             [S] Fever about 10% more per degree C; shivering 38% more in older surgical patients (Frank 1995), several-fold in healthy volunteers. Rest use of 200 mL/min, pain +15%, hard breathing +20%, fever +25% and shivering +40% are model values [T].
 *             [L] one unit of red cells = Hgb up about 1 g/dL (blood-data.js). [S] usual trigger 7 g/dL in stable adults, 8 with heart disease or orthopedic surgery (AABB 2023). The game refuses blood from Hb 8 up.
 *  BUNDLE     [L] tube feed within 24-48 h (nutrition-data.js); glucose 140-180, start insulin at 180 or more on two checks (ins-data.js, ADA 2025); feed stops = dextrose per order, lower or hold the drip per protocol, recheck in about 30 min, insulin never left off in type 1 or DKA (ins-data.js, diabetes-data.js); 6 mL/kg predicted weight, plateau 30 or less (ards-data.js).
 *             [S] Stress ulcer prevention: shock, clotting problems, chronic liver disease; not for every ventilated patient; stop when the risk is gone (SCCM/ASHP 2024). [T] line review every day, mobility, clot prevention.
 *             [L] belly pressure over 20 with a new organ problem = abdominal compartment syndrome (acs-abd-data.js).
 *  FAMILY     [S] Open family presence, regular structured meetings (SCCM 2024/2025). [T] time-limited trial, wording examples.
 *  BALANCE    [T] fluid, PEEP, pressor and sedation cases: teaching cases, numbers invented. PEEP case: MAP 83 -> 59. MAP goal 65 [L].
 * PATIENTS (fictional), each used once. MAP = (SBP + 2 x DBP) / 3. SOFA sums, SvO2 and MAP checked by script.
 *   Bedside: Mr. S 58, he: SOFA 9 (3+4+1+1+0+0), 14 (3+4+3+2+2+0), 7 (2+0+2+1+2+0), order lungs, heart, kidneys, platelets, liver, brain.
 *   Case: Mrs. T 66, she: SOFA 6 (2+3+1+0+0+0) -> 10 (3+3+2+2+0+0). Quiz: Mr. B, Ms. L, Mr. F, Mrs. N, Mr. O, Ms. W, Mr. H, Mrs. C.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', ACS = '../gastrointestinal/abdominal-compartment-syndrome.html', ARDS = '../pulmonary/ards.html', INS = '../skills/insulin-drip.html', NU = '../gastrointestinal/malnutrition.html', AKI = '../renal/aki-atn.html', CVC = '../skills/central-line-care.html', DEC = '../musculoskeletal/muscular-deconditioning.html', X = window.MultiUI;
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '12. MODS' }],
    end: 'Done with MODS?',
    next: { pre: 'Next', label: 'Healthcare-associated infections', href: 'healthcare-associated-infections.html' },
    endLinks: [{ label: 'Before this: SIRS', href: 'sirs.html', icon: 'virus' }, { label: 'Related: ARDS', href: ARDS, icon: 'lungs' }, { label: 'Related: acute kidney injury', href: AKI, icon: 'kidney' }]
  };
  D.page = {
    title: 'Multi-organ dysfunction syndrome (MODS)',
    lead: 'Two or more organs can’t keep up without help. Your job: catch the next one before it falls.',
    eyebrow: 'CCRN test plan · Multisystem 12',
    format: { type: 'standard', min: 22 },
    hero: ['#1b1f3b', '#3d4a8a', '#ffb4a2'],
    chips: ['Organs fall like dominoes', 'Stop the cause first', 'Trend it every day'],
    sections: [
      { id: 'key', nav: 'Dominoes', title: 'Organs fall like dominoes', components: ['mubody'] },
      { id: 'odds', nav: 'Two ways in', title: 'Two ways in, and the odds', components: ['icpick@ways'] },
      { id: 'sofa', nav: 'SOFA', title: 'SOFA: watch the trend', components: ['musofa'] },
      { id: 'oxy', nav: 'Oxygen', title: 'The oxygen game', components: ['mudo2'] },
      { id: 'talk', nav: 'Balance', title: 'Fix one organ, hurt another', components: ['mubal'] },
      { id: 'prev', nav: 'Prevent', title: 'Keep the next domino up', components: ['icpick@prev'] },
      { id: 'bed', nav: 'Bedside', title: 'Bedside: Mr. S, three days', components: ['mubed'] },
      { id: 'fam', nav: 'Family', title: 'Talking with the family', components: ['icpick@fam'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: one organ after another', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.mubody = {
    paths: [{ label: 'Infection missed' }, { label: 'Fixed on day 1' }],
    organs: [
      { id: 'lungs', icon: 'lungs', label: 'Lungs', late: [[0, .1], [1, .62], [2, .9], [14, .85]], early: [[0, .1], [1, .62], [2, .65], [4, .45], [7, .2], [14, .05]], see: 'fast breathing, SpO₂ falls, more and more FiO₂.', help: 'small breaths, PEEP, turn prone if severe. <a href="' + ARDS + '">ARDS</a>' },
      { id: 'heart', icon: 'heart', label: 'Heart', late: [[0, .2], [1, .55], [2, .8], [14, .75]], early: [[0, .2], [1, .55], [2, .5], [4, .15], [14, 0]], see: 'MAP under 65, fast heart, cold or spotty skin, lactate up.', help: 'fluid if it helps, norepinephrine per order, echo.' },
      { id: 'brain', icon: 'brain', label: 'Brain', late: [[0, .1], [1, .35], [4, .62], [14, .62]], early: [[0, .1], [1, .35], [3, .35], [6, .1], [14, 0]], see: 'confused, restless or too sleepy. Often the <b>first quiet sign.</b>', help: 'CAM-ICU, light sedation, glasses, sleep, family voice.' },
      { id: 'kidneys', icon: 'kidney', label: 'Kidneys', late: [[0, .05], [1, .2], [2, .4], [4, .65], [14, .9]], early: [[0, .05], [2, .4], [4, .35], [7, .15], [14, 0]], see: 'urine under 0.5 mL/kg/h, creatinine and K⁺ up.', help: 'MAP up, stop kidney-toxic drugs, dialysis if needed. <a href="' + AKI + '">AKI</a>' },
      { id: 'gut', icon: 'gi', label: 'Gut', late: [[0, 0], [2, .2], [3, .35], [6, .65], [14, .7]], early: [[0, 0], [3, .2], [14, 0]], see: 'big quiet belly, vomiting, feeds not moving, black stool.', help: 'small early feeds, bowel plan, check belly pressure.' },
      { id: 'blood', icon: 'droplets', label: 'Blood', late: [[0, 0], [2, .2], [4, .4], [6, .65], [14, .65]], early: [[0, 0], [3, .25], [14, 0]], see: 'platelets fall, oozing from sites, purple spots.', help: 'treat the cause, gentle care, blood products per order.' },
      { id: 'liver', icon: 'flask', label: 'Liver', late: [[0, 0], [4, .2], [5, .35], [8, .65], [14, .85]], early: [[0, 0], [4, .15], [14, 0]], see: 'yellow eyes, bilirubin up, <b>low sugar,</b> INR up.', help: 'glucose checks, fewer liver-toxic drugs, feed. Often last to fall.' }
    ],
    intro: { late: 'One falls and leans on the next.', early: '<b>Same start.</b> The source was fixed, so most stay up.' },
    note: 'A teaching model. Often lungs and heart come first and the liver last. <b>Real patients differ:</b> a study of 20,000 found that organs do not simply fail one after another. Several can be failing on day 1. Watch all seven.'
  };

  D.ways = { cols: 3, start: 0, items: [
    { label: 'Primary', sev: 'severe', rows: [['bolt', 'Direct hit', 'the first injury damages the organ itself: lung bruise, smoke, aspiration.'], ['clock', 'When', 'early, in the first days.'], ['check', 'Do', 'treat that injury, protect the others.', 'do']] },
    { label: 'Secondary', sev: 'critical', rows: [['flame', 'Friendly fire', 'the body’s own <a href="sirs.html">inflammation</a> hurts organs <b>far from</b> the first injury.'], ['clock', 'When', 'later, often after a “second hit”: new infection, bleeding, another surgery.'], ['hand', 'Do', 'prevent the second hit. That is nursing.', 'do']] },
    { label: 'The odds', sev: 'moderate', art: X ? '<p class="mu-cap">ICU deaths by number of failing organs</p>' + X.bars([['No organ', 3], ['All six', 91]]) + '<p class="mu-cap">Trauma patients with MODS: deaths when this organ failed</p>' + X.bars([['Lungs', 23], ['Heart', 37], ['Liver', 50], ['Kidneys', 63]]) : '', rows: [['info', 'Read it right', 'every extra organ raises the risk. The first study is from the 1990s. In the trauma study only 12 patients had liver failure and 24 had kidney failure. <b>These are groups, not your patient.</b>']] }
  ] };

  D.musofa = {
    organs: [
      { icon: 'lungs', label: 'Lungs: P/F', t: ['400 or more', 'under 400', 'under 300', 'under 200 + support', 'under 100 + support'] },
      { icon: 'heart', label: 'Blood pressure', t: ['MAP 70 or more', 'MAP under 70', 'dobutamine, low dopamine', 'norepi up to 0.1', 'norepi over 0.1'] },
      { icon: 'kidney', label: 'Kidneys: creatinine', t: ['under 1.2', '1.2 to 1.9', '2.0 to 3.4', '3.5 to 4.9, urine < 500', '5 or more, urine < 200'] },
      { icon: 'droplets', label: 'Platelets', t: ['150 or more', 'under 150', 'under 100', 'under 50', 'under 20'] },
      { icon: 'flask', label: 'Liver: bilirubin', t: ['under 1.2', '1.2 to 1.9', '2.0 to 5.9', '6.0 to 11.9', '12 or more'] },
      { icon: 'brain', label: 'Brain: GCS', t: ['15', '13 to 14', '10 to 12', '6 to 9', 'under 6'] }
    ],
    presets: [{ label: 'Better', d: [[3, 4, 1, 1, 0, 1], [3, 3, 1, 1, 0, 1], [2, 1, 1, 1, 0, 0]] }, { label: 'Stuck', d: [[3, 3, 2, 1, 0, 1], [3, 4, 2, 1, 0, 1], [3, 3, 2, 1, 0, 1]] }, { label: 'Worse', d: [[2, 3, 1, 0, 0, 0], [3, 3, 2, 1, 0, 1], [3, 4, 3, 2, 1, 1]] }], start: 2,
    texts: { up: 'In one study, <b>at least half</b> of patients with a rising score died. Ask today: is the source really fixed?', same: 'In one study about <b>1 in 3</b> died. Three days of full support and no gain: what are we missing?', down: 'In one study <b>fewer than 27%</b> died. Support works. Take off what is no longer needed.' },
    note: 'Original SOFA. Norepinephrine in mcg/kg/min, urine in mL/day. A newer SOFA-2 (2025) uses other limits: check which one your unit uses. Sedated? Use the last GCS before sedation.'
  };

  D.mudo2 = { pts: [
    { label: 'Shivers', who: '<b>Back from surgery,</b> cold, shaking, in pain.', hb: 9, sa: .96, co: 6, dem: { shiver: 1, pain: 1 }, par: 2, win: '<b>Stopping the shiver was the big one.</b> Warm him, treat pain. No blood needed.' },
    { label: 'Bleeds', who: '<b>Bleeding ulcer,</b> just clipped. Pale, quiet.', hb: 6, sa: .98, co: 5, dem: {}, par: 3, win: 'Too few trucks. Oxygen can’t fix that. In real life the usual trigger is Hb 7, and a sick heart may need more.' },
    { label: 'Pump', who: '<b>Heart failure,</b> cold hands, breathing hard.', hb: 11, sa: .95, co: 3, dem: { wob: 1 }, par: 3, win: 'The trucks were too slow. Heart drug per order, and rest the breathing muscles.' },
    { label: 'Hot lungs', who: '<b>Pneumonia,</b> 39.5 °C, breathing hard.', hb: 8, sa: .90, co: 6, dem: { fever: 1, wob: 1 }, par: 3, win: 'Three small wins add up: oxygen, cooling, easier breathing.' }
  ], note: '<b>Comes back = SvO₂,</b> normal about 70%. Numbers are mL of oxygen a minute, a teaching model. <b>Trap:</b> in sepsis SvO₂ can look normal while cells starve. Watch lactate, skin and urine too.' };

  D.mubal = { items: [
    { label: 'Fluid', l: { icon: 'kidney', name: 'Kidneys' }, r: { icon: 'lungs', name: 'Lungs' }, who: '<b>Septic shock, day 3.</b> She is 7 liters up. P/F 210 → 140. Urine 20 mL/h. MAP 70. Lifting her legs did not raise her output.', opts: [
      { t: 'Another liter, for the kidneys', tilt: 1, l: 'no gain', r: 'drowning', why: 'Her heart can’t use it. It goes to the lungs, and swollen kidneys do worse.' },
      { t: 'No bolus. Ask to remove fluid', tilt: 0, l: 'steady', r: 'drier', why: 'Slow removal with diuretic or dialysis, per order, while you watch MAP and urine.' },
      { t: 'Pull off 3 liters within one hour', tilt: -1, l: 'no flow', r: 'dry', why: 'Too fast. BP crashes and the kidneys take a second hit.' }] },
    { label: 'PEEP', l: { icon: 'lungs', name: 'Lungs' }, r: { icon: 'heart', name: 'Heart' }, who: '<b>ARDS.</b> PEEP went 10 → 16. SpO₂ 88 → 95%, but BP 118/66 → 84/46.', opts: [
      { t: 'Leave it at 16: the SpO₂ is perfect now', tilt: 1, l: 'open', r: 'squeezed', why: 'Good SpO₂, much less flow. Organs can get less oxygen, not more.' },
      { t: 'Drop PEEP to 0 at once', tilt: -1, l: 'collapse', r: 'fills', why: 'The lungs fall shut in seconds.' },
      { t: 'Call now: BP help, a middle PEEP', tilt: 0, l: 'open enough', r: 'fills', why: 'MAP 59 can’t wait. Maybe volume, a pressor or a lower PEEP. Check for a pneumothorax.' }] },
    { label: 'Pressor', l: { icon: 'brain', name: 'Brain' }, r: { icon: 'hand', name: 'Gut, fingers' }, who: '<b>Norepinephrine.</b> MAP is 84, the ordered goal is 65. Fingertips are blue, the belly is swollen.', opts: [
      { t: 'Wean slowly to 65, and call', tilt: 0, l: 'fed', r: 'warmer', why: 'Above the goal he pays with fingers and gut for nothing. Blue tips and a swollen belly need a look now.' },
      { t: 'Keep it at 84, to be on the safe side', tilt: 1, l: 'fed', r: 'starving', why: 'More pressure, less flow at the ends. Gut and fingers can die.' },
      { t: 'Stop the drip', tilt: -1, l: 'starving', r: 'open', why: 'MAP falls in a minute or two. Never stop a pressor suddenly.' }] },
    { label: 'Sedation', l: { icon: 'muvent', name: 'Safe on vent' }, r: { icon: 'muwalk', name: 'Brain, muscle' }, who: '<b>ARDS, day 6, getting better.</b> FiO₂ 0.40, P/F 240. He is at RASS −4.', opts: [
      { t: 'Keep him deep, he looks peaceful', tilt: 1, l: 'quiet', r: 'wasting', why: 'More delirium, weaker muscles, more days on the ventilator.' },
      { t: 'Lighten to goal, sit, breathe', tilt: 0, l: 'calm', r: 'waking', why: 'Pain first, light sedation, breathing trial, legs over the edge.' },
      { t: 'All off, then let him wake alone', tilt: -1, l: 'pulls tube', r: 'awake', why: 'Awake, scared and alone: the tube comes out. Stay with him.' }] }
  ], done: '<b>Four for four.</b> Before every fix, ask: “Who pays for this?”' };

  D.prev = { cols: 4, start: 0, items: [
    { label: 'Feed', sev: 'normal', rows: [['mufood', 'Do', 'tube feed within <b>24 to 48 hours</b> if the gut works and BP is steady. Start low. <a href="' + NU + '">Nutrition</a>', 'do']] },
    { label: 'Glucose', sev: 'normal', rows: [['drop', 'Do', '<b>140 to 180 mg/dL.</b> Insulin per protocol from 180 on two checks.', 'do'], ['phone', 'If feeds stop', '<b>call now:</b> dextrose per order, lower or hold the drip per protocol, recheck in about 30 min. <b>Type 1 or DKA: never leave insulin off.</b> <a href="' + INS + '">Insulin drip</a>']] },
    { label: 'Vent', sev: 'normal', rows: [['muvent', 'Do', '<b>6 mL per kg of predicted weight,</b> plateau 30 or less. Head up, mouth care.', 'do']] },
    { label: 'Lines', sev: 'normal', rows: [['muline', 'Ask daily', '“Which line, which tube can go today?” <a href="' + CVC + '">Line care</a>', 'do']] },
    { label: 'Move', sev: 'normal', rows: [['muwalk', 'Do', 'light sedation, sit, stand, walk as soon as it is safe. <a href="' + DEC + '">Weakness</a>', 'do']] },
    { label: 'Clots', sev: 'normal', rows: [['clot', 'Do', 'heparin type per order, or leg pumps when bleeding. Dose missed? Ask why.', 'do'], ['warn', 'Platelets', 'down by half on heparin: call.']] },
    { label: 'Stomach', sev: 'normal', rows: [['gi', 'Ask', 'acid blocker for <b>shock, clotting problems, chronic liver disease.</b> Not for everyone. Stop it when the risk is gone.', 'do']] },
    { label: 'Belly', sev: 'normal', rows: [['gauge', 'Check', 'tight belly + less urine + higher vent pressures: <b>measure bladder pressure.</b> Over 20 with a new organ problem = emergency. <a href="' + ACS + '">More</a>', 'do']] }
  ], note: 'All per order and your unit’s protocol.' };

  D.mubed = { stages: [
    { label: 'Day 2', sev: 'severe', title: 'Two organs down. SOFA 9', v: { hr: 118, sbp: 98, dbp: 52, rr: 24, spo2: 92, t: 38.8 }, more: ['Urine', '40/h', 0], pt: { airway: 'ett', sweat: .5, mental: 3, flush: .4, urine: .4 }, rows: [['eye', 'See', '<b>Mr. S, 58, pneumonia.</b> P/F 120, norepinephrine 0.12, creatinine 1.9, platelets 140.'], ['search', 'Next domino', 'kidneys. Urine every hour, MAP at the goal.', 'do']] },
    { label: 'Day 5', sev: 'critical', title: 'Five organs hit. SOFA 14', v: { hr: 124, sbp: 94, dbp: 52, rr: 26, spo2: 91, t: 39 }, more: ['Urine', '15/h', 2], pt: { airway: 'ett', sweat: .5, mental: 4, mottle: .7, pallor: .4, edema: .7, urine: .1, conc: .9 }, rows: [['eye', 'See', 'P/F 150, norepinephrine 0.15, creatinine 3.8, platelets 72, bilirubin 2.4. Oozing at the line.'], ['phone', 'Say', '“Three more organs are sliding since day 2. Is there a second source? Can we meet with the family today?”', 'do']] },
    { label: 'Day 8', sev: 'moderate', title: 'Turning. SOFA 7', v: { hr: 92, sbp: 112, dbp: 60, rr: 20, spo2: 96, t: 37.4 }, more: ['Urine', '60/h', 0], pt: { airway: 'ett', mental: 1, edema: .4, urine: .7 }, rows: [['check', 'Why', 'pus was drained from his chest on day 5. P/F 240, norepinephrine off, creatinine 2.2, platelets 110. Bilirubin still 2.6: the liver lags.'], ['muwalk', 'Do', 'lines out, light sedation, sit up. A second hit now would undo it.', 'do']] }
  ] };

  D.fam = { cols: 2, start: 0, items: [
    { label: 'Early and often', sev: 'info', rows: [['muduo', 'Do', 'let family in, also on rounds. Plan a meeting in the first days, then regularly.', 'do'], ['mutalk', 'Ask', '“Tell me about him. What matters most to him?”', 'do']] },
    { label: 'Say it simply', sev: 'info', rows: [['mutalk', 'Say', '“His lungs, kidneys and blood pressure need machines and medicine. We watch if they need less each day.”', 'do'], ['muban', 'Not', '“He’s stable.” They hear “he’s getting better”.', 'nv']] },
    { label: 'A trial with a date', sev: 'moderate', rows: [['clock', 'How', 'the team and family agree: full support, <b>what better looks like,</b> and the day to look again.'], ['list', 'You', 'write it down, tell every shift the same plan.', 'do']] },
    { label: 'Support not working', sev: 'severe', rows: [['phone', 'Speak up', '“More support, less body. Can we talk about goals today?” Ask for palliative care.', 'do'], ['mutalk', 'Say', '“I’m worried he may die. We will keep him comfortable, whatever we decide.”', 'do'], ['muban', 'Never say', '“Do you want everything done?” or “There is nothing more to do.”', 'nv']] }
  ] };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'kidney', label: 'Urine drops', when: '2 hours in a row', sev: 'severe', signs: ['Under 0.5 mL/kg/h, catheter not blocked'], do: ['Check MAP. Call: the next organ is leaning'] },
    { icon: 'droplets', label: 'Oozing everywhere', when: 'with falling platelets', sev: 'critical', signs: ['Line sites, gums, urine'], do: ['Think <b>DIC.</b> Call. Clotting labs, no needle sticks you can skip'] },
    { icon: 'drop', label: 'Low sugar without insulin', when: 'liver failing', sev: 'critical', signs: ['Glucose under 70, sleepier'], do: ['Dextrose now per protocol. Tell the team: <b>the liver is out of sugar</b>'] },
    { icon: 'gauge', label: 'Tight belly, no urine', when: 'after lots of fluid', sev: 'critical', signs: ['Peak pressures up, BP down'], do: ['Measure bladder pressure. Call surgery early'] },
    { icon: 'flask', label: 'Lactate up, numbers fine', when: 'any day', sev: 'severe', signs: ['MAP 68, SpO₂ 96%, lactate 2 → 4'], do: ['<b>Good monitor, starving cells.</b> Skin, belly, legs, new source? Call'] }
  ] };

  D.case = {
    title: 'Mrs. T, 66, hole in the colon',
    intro: 'Repaired yesterday. She is on a ventilator and norepinephrine 0.08. Yesterday her SOFA was 6.',
    tiles: [{ key: 'hr', label: 'HR' }, { key: 'bp', label: 'BP' }, { key: 'map', label: 'MAP' }, { key: 'spo2', label: 'SpO₂' }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 130 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 130 }, spo2: { lo: 92, critLo: 88 } },
    start: { hr: 108, sbp: 104, dbp: 56, spo2: 94, rr: 20 },
    steps: [
      { label: 'Morning labs', cue: 'P/F 230 → 170. Creatinine 1.4 → 2.3. Platelets 160 → 94. MAP is at goal. What does this mean?', options: [
        { text: 'She is stable: MAP is at goal', why: 'One good number. Three organs got worse.' },
        { text: 'Three separate small problems for three teams', why: 'It is one problem with three faces.' },
        { text: 'Three organs are sliding: SOFA 10. Call now', ok: true, why: 'Up 4 in a day. The team comes and asks one thing: what is still feeding this?' },
        { text: 'The lab mixed up the tubes', why: 'Three trends in the same direction are real until proven otherwise.' }] },
      { label: 'The driver', cue: '38.9 °C. The belly drain turned brown and smells. What matters most?', vitals: { hr: 122, sbp: 98, dbp: 50, spo2: 92, rr: 24 }, options: [
        { text: 'Surgeon now: the leak must be fixed', ok: true, why: 'CT, then the operating room. No drug works while stool leaks in.' },
        { text: 'Platelets, so that the count looks better', why: 'She is not bleeding. It treats a number.' },
        { text: 'Dialysis first', why: 'Her kidneys fail because of the belly.' },
        { text: 'A stronger antibiotic and a new look at the drain tomorrow morning', why: 'Antibiotics can’t close a hole. Every hour costs an organ.' }], after: { hr: 110, sbp: 102, dbp: 54, spo2: 94, rr: 20 } },
      { label: 'Tight belly', cue: 'That night, 9 liters later: belly hard, urine 10 mL/h, peak pressures up. You…', vitals: { hr: 126, sbp: 88, dbp: 48, spo2: 90, rr: 24 }, options: [
        { text: 'Ask for another liter for the urine', why: 'More fluid makes the belly tighter.' },
        { text: 'Raise PEEP and wait', why: 'The squeeze comes from below.' },
        { text: 'Flush the Foley and recheck in two hours', why: 'A quick flush is fine. Two hours is not.' },
        { text: 'Measure bladder pressure and call', ok: true, why: '26 mmHg with failing organs: abdominal compartment syndrome. The surgeon opens the belly. Urine comes back.' }], after: { hr: 104, sbp: 112, dbp: 58, spo2: 95, rr: 20 } },
      { label: 'Shaking', cue: 'Day 4. On dialysis she turns cold and shakes. SvO₂ 71 → 49%. Hgb 8.4. Best first move?', vitals: { hr: 128, sbp: 104, dbp: 56, spo2: 94, rr: 28 }, options: [
        { text: 'Two units of red cells', why: 'Hgb did not change. The need for oxygen did.' },
        { text: 'Warm her and stop the shiver. New infection?', ok: true, why: 'Warm the dialysis return line and skin, medicine per order. SvO₂ is back at 68% in half an hour. Cultures per order.' },
        { text: 'Turn FiO₂ up to 1.0 and wait for the SvO₂ to rise', why: 'Her blood is already almost full of oxygen.' },
        { text: 'End dialysis for good', why: 'She needs it. Fix the cold.' }], after: { hr: 98, sbp: 116, dbp: 60, spo2: 95, rr: 18 } },
      { label: 'Daughter', cue: '“Tell me honestly. Will she live?” You say…', options: [
        { text: '“Of course. We have the best team here.”', why: 'A promise you can’t keep.' },
        { text: '“She may die. Two organs are getting better.”', ok: true, why: 'Honest and kind. You sit down with her and set up a meeting for today.' },
        { text: '“I’m only the nurse. I can’t say anything about it.”', why: 'You can be honest without guessing the end.' },
        { text: '“You should call everyone and prepare for the worst now.”', why: 'Too vague, and it leaves her alone with it.' }] }
    ],
    summary: '<b>Take-home:</b> trend all organs, fix the source, measure the tight belly, lower the need for oxygen, and tell the truth.'
  };

  var TP = { m: 'Multi-organ dysfunction syndrome (MODS)', i: 'Monitor and implement strategies to prevent hospital acquired infections', p: 'intra-abdominal pressure monitoring', f: 'Provide patient and family-centered care' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: [TP.m] }, { label: 'Nursing actions', icon: 'check', items: [TP.i, 'Recognize indications for and manage patients with/requiring: ' + TP.p] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Primary or secondary', plan: [TP.m], q: 'Mr. B had a crushed leg 9 days ago. Yesterday he got a line infection. Today his lungs and kidneys are failing. What is this?',
      options: ['Primary MODS from the crushed leg', 'Secondary MODS after a second hit', 'Normal healing after trauma', 'Isolated kidney disease'], answer: 1, why: 'The organs that fail were never injured. His own inflammation, restarted by the infection, hurts them.' },
    { tag: 'Trend', plan: [TP.m], q: 'Ms. L’s SOFA score was 7, then 9, then 12 over three days. MAP is 68 on norepinephrine. What is the most useful question for rounds?',
      options: ['Can we stop daily labs?', 'Can we raise the MAP goal from 65 to 90?', 'Is the source really under control?', 'Can she have more sedation?'], answer: 2, why: 'A rising score on full support means something still drives it. Find and fix the source.' },
    { tag: 'Oxygen', plan: [TP.m], q: 'Mr. F is shivering after surgery. SvO₂ fell from 70 to 50%. Hgb 9.2, SaO₂ 97%, cardiac output unchanged. What helps most?',
      options: ['Stop the shivering', 'Give 100% oxygen by mask', 'Give one unit of blood', 'Raise PEEP'], answer: 0, why: 'Delivery is the same. The need went up. Warm him and treat the shiver per order.' },
    { tag: 'Cross-talk', plan: [TP.m], q: 'PEEP is raised from 8 to 14 for Mrs. N. SpO₂ goes from 89 to 96%. Ten minutes later her BP is 82/44. What explains it best?',
      options: ['Oxygen itself lowers blood pressure', 'Her sedation wore off', 'Her kidneys lost too much water in the last ten minutes', 'Less blood gets back to her heart'], answer: 3, why: 'More pressure in the chest, less filling, less output. Call now, and check for a pneumothorax too.' },
    { tag: 'Belly pressure', plan: [TP.m, TP.p], q: 'Mr. O got 10 liters for pancreatitis. His belly is hard, urine is 10 mL/h, peak pressures climb. Bladder pressure is 25 mmHg. What comes next?',
      options: ['Another 1 L fluid bolus for the urine', 'Call now: compartment syndrome', 'Recheck tomorrow morning', 'A higher tube-feed rate'], answer: 1, why: 'Over 20 mmHg with new organ failure is an emergency. The belly may have to be opened.' },
    { tag: 'Liver', plan: [TP.m], q: 'Ms. W has MODS on day 9. Her eyes are yellow and her INR is 2.6. No insulin is running. She becomes sleepier. What should the nurse check first?',
      options: ['Blood glucose', 'Calf size', 'Weight', 'Urine color'], answer: 0, why: 'A failing liver can’t release sugar. Low glucose is fast to find and fast to fix.' },
    { type: 'sata', tag: 'Prevention', plan: [TP.m, TP.i], q: 'Mr. H has septic shock with one failing organ. Which daily actions help protect the others?',
      options: ['Ask which line can come out', 'Keep glucose at 80 to 110', 'Start low-rate tube feeds once BP is steady', 'Keep him deeply sedated all week', 'Keep tidal volume near 6 mL/kg predicted weight'], answer: [0, 2, 4], why: 'Fewer lines, early feeding and small breaths protect organs. Tight glucose causes lows, and deep sedation causes weakness and delirium.' },
    { tag: 'Goals of care', plan: [TP.m, TP.f], q: 'Mrs. C is on day 12 with five failing organs. Support goes up every day. Her son says: “She never wanted to live on machines.” What should the nurse do?',
      options: ['Tell him to wait for a sign of improvement', 'Ask him to sign a DNR form now', 'Tell the team, ask for a meeting today', 'Say that it is far too early to think about that'], answer: 2, why: 'He is telling you her values. The team must hear them today, with the family, and palliative care can help.' }
  ];
  D.refs = {
    list: [
      'Bone RC, et al. Definitions for sepsis and organ failure and guidelines for the use of innovative therapies in sepsis. Chest. 1992;101(6):1644-1655. PMID 1597042.',
      'Vincent JL, et al. Use of the SOFA score to assess the incidence of organ dysfunction/failure in intensive care units: results of a multicenter, prospective study. Crit Care Med. 1998;26(11):1793-1800. PMID 9824069.',
      'Lambden S, et al. The SOFA score: development, utility and challenges of accurate assessment in clinical trials. Crit Care. 2019;23. doi:10.1186/s13054-019-2663-7.',
      'Moreno R, et al. The use of maximum SOFA score to quantify organ dysfunction/failure in intensive care. Intensive Care Med. 1999;25(7):686-696. doi:10.1007/s001340050931.',
      'Ferreira FL, et al. Serial evaluation of the SOFA score to predict outcome in critically ill patients. JAMA. 2001;286(14):1754-1758. doi:10.1001/jama.286.14.1754.',
      'Ranzani OT, et al. Development and validation of the Sequential Organ Failure Assessment (SOFA)-2 score. JAMA. 2025;334(23):2090-2103. doi:10.1001/jama.2025.20516.',
      'Sakr Y, et al. Patterns and early evolution of organ failure in the intensive care unit and their relation to outcome. Crit Care. 2012;16. doi:10.1186/cc11868. PMC3672601.',
      'Ting RS, et al. Epidemiology of postinjury multiple organ failure: a prospective multicenter observational study. Eur J Trauma Emerg Surg. 2024. doi:10.1007/s00068-024-02630-8. PMC11666632.',
      'Soo A, et al. Describing organ dysfunction in the intensive care unit: a cohort study of 20,000 patients. Crit Care. 2019;23:186. doi:10.1186/s13054-019-2459-9. PMC6533687.',
      'Carson JL, et al. Red blood cell transfusion: 2023 AABB international guidelines. JAMA. 2023;330(19):1892-1902. PMID 37824153.',
      'MacLaren R, et al. SCCM and ASHP guideline for the prevention of stress-related gastrointestinal bleeding in critically ill adults. Crit Care Med. 2024;52(8):e421-e430. doi:10.1097/CCM.0000000000006330.',
      'Hwang DY, et al. SCCM guidelines on family-centered care for adult ICUs: 2024. Crit Care Med. 2025;53(2):e465-e482.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked (December 2026): all numbers come from abstracts, summaries and search extracts, or match other pages of this site. No full text could be opened. The day slider, the oxygen game and the balance cases are teaching models. Studies disagree on the order in which organs fail. Death rates come from older studies and one trauma study. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders, pharmacy and your unit’s protocol.'
  };
  window.SHOCK_DATA = D;
})();
