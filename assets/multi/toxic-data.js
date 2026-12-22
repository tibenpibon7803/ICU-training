/*
 * Toxic exposure — STANDARD-format lesson (Multisystem, test plan I.E.22). Page data for ShockUI (bedside, exam, quiz) + LessonUI (redflags, case)
 * + IcpUI icpick, icorder (assets/skills/icp.js) + HaiUI hatabs, habundle (assets/multi/hai.js) + ToxicUI (assets/multi/toxic.js).
 *
 * SAFETY RULE FOR THIS FILE: written for nurses who treat. No amounts that harm, no "how much is dangerous", no recipes. Keep it that way.
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 * No source was read in full for this page.
 *  TOXIDROMES [S] Merck toxic syndromes table (opioid, sympathomimetic, cholinergic, anticholinergic). [L] sedative and serotonin pattern: sud-data.js, mood-data.js. Pupil mm, rates and temperatures of the drawn patients are invented to fit.
 *  FIRST      [S] poison center or toxicologist early; naloxone before thinking of flumazenil when both drugs may be in: AHA 2023 poisoning update. [T] glucose, 12-lead, acetaminophen + salicylate level for every unknown overdose; order of the steps.
 *  OPIOID     [L] naloxone 0.04-0.4 mg IV in small steps, breathing is the goal, wears off in 20-90 min, drip = two-thirds of the dose that worked per hour: sud-data.js.
 *  BENZO      [S] flumazenil: important risks limit its use (AHA 2023). [L] can start a seizure.
 *  ACETAMINOPHEN [S] nomogram: single ingestion, known time, 4-24 h; US line 150 mcg/mL at 4 h (reviews, Merck). Our arithmetic: 150 x 2^(-(h-4)/4): 8 h 75, 12 h 37.5, 16 h 18.75, 24 h 4.7.
 *             [S] unknown time or repeated doses: treat if level over 20 mcg/mL or AST/ALT abnormal; stop only when level under 10, INR under 2, ALT/AST normal or clearly falling, patient well: Dart 2023 summaries (UMEM). [S] stages 0-24, 24-72, 72-96 h: Merck table; after that recovery [T].
 *             [T] works best started within 8 hours. [L] reactions, bags: hepatic-data.js. The two curves are a sketch.
 *  SALICYLATE [S] fast breathing plus acid; bicarbonate drip; intubation very risky, keep the high minute ventilation: ACMT statement summaries. [S] dialysis: altered mental status, new oxygen need, over 100 mg/dL (over 90 with kidney trouble): EXTRIP 2015 abstract extracts.
 *             pH by Henderson-Hasselbalch, 6.1 + log(HCO3 / (0.03 x PaCO2)): 20/14 = 7.47, 40/14 = 7.17, 26/20 = 7.51. Gas values are examples. The dots are a sketch.
 *  BETA-BLOCKER / CCB [S] high-dose insulin early (AHA 2023); 1 unit/kg, then start 1 unit/kg/h, up to 10 (CHOP poison center tips, a reference table); high glucose is a CCB clue (review). [T] glucose every 15-30 min and K every hour at the start; calcium first; glucagon mainly beta-blocker, vomiting [L].
 *  DIGOXIN    [S] Fab: life-threatening rhythm, K over 5.5 in adults; K falls fast after it; levels unreliable after it: label extracts, StatPearls.
 *  TCA        [S] QRS over 100 ms; bicarbonate 1 mEq/kg, blood pH 7.45-7.55 (CHOP; another source 7.5-7.55). [T] no flumazenil, no phenytoin, watch K.
 *  ORGANOPHOSPHATE [S] atropine often 2 mg, repeat or double about every 5 min until the lungs are dry; pralidoxime with it, proof is mixed; no succinylcholine (EPA chart, teaching documents). [T] wide pupils or a fast heart are not the stop sign.
 *             [S] gear on first; cleaning runs together with resuscitation and must not delay it (Sydney Children's Hospitals Network policy; Tintinalli-based summary, NSW Health). So in the ordering game airway needs only the gear first.
 *  CO         [S] pulse oximeter unreliable; half-life about 320 min on room air, 74 min on 100% oxygen. [S] hyperbaric chamber: passed out, neuro signs, pregnancy, heart ischemia, COHb over 25%; proof is contested.
 *  CYANIDE    [S] hydroxocobalamin 5 g IV over 15 min, do not wait for the test; red skin, false labs and SpO2, "blood leak" alarm on dialysis.
 *  ALCOHOLS   [S] fomepizole 15 mg/kg first dose, more often during dialysis; oxalate crystals; eye harm in methanol, kidney harm in ethylene glycol.
 *  IRON       [S] deferoxamine up to 15 mg/kg/h, low BP, pink-orange urine, serum iron over 500 mcg/dL.   LEAD [S] stop the source; succimer or calcium EDTA; dimercaprol no longer made (Vanderbilt 2023). [T] never edetate disodium.
 *  METHEMOGLOBIN [S] methylene blue 1 mg/kg (US label), others 1-2 mg/kg over 5 min; SpO2 drops for a short time after it; not in G6PD deficiency; serotonin risk. [T] SpO2 stuck near 85%.
 *  LOCAL ANESTHETIC [S] lipid 20%, over 70 kg: 100 mL over 2-3 min, then 250 mL over 15-20 min (StatPearls); small epinephrine doses; no propofol in an unstable patient.
 *  SULFONYLUREA [S] octreotide after dextrose; watch 12-24 h.   BLOOD THINNERS [L] coag-data.js.
 *  CHARCOAL   [S] within about 1 hour, longer in some cases; not with an unprotected airway, blocked or torn gut, hydrocarbons; does not hold iron, lithium, acids (sources disagree on alcohols).
 *  DIALYSIS   [S] salicylate, methanol, ethylene glycol, lithium: EXTRIP. [T] metformin with severe acid; not digoxin, not TCA.
 *  HAZMAT     [S] taking off clothes removes up to 90% of radioactive dust; life-saving care comes before decontamination (REMM, CDC). [T] chemical rinse with water, nerve agents, anthrax not person to person, smallpox airborne + contact.
 * PATIENTS (fictional), each used once. Bedside: Mrs. C, 66: 108/62 (MAP 77), 76/38 (51), 104/58 (73). Case: Mr. T, 31: 96/54 (68), 108/64 (79), 88/48 (61), 116/70 (85), 118/72 (87). Quiz: Ms. A, Mr. B, Mrs. D, Mr. E, Ms. F, Mr. G, Mrs. H, Mr. J.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', SI = '../behavioral/suicidal-ideation.html', SUD = '../behavioral/substance-use-disorder.html', LIV = '../gastrointestinal/hepatic-failure.html', COAG = '../hematology/coagulopathies.html#reverse', PPE = '../skills/isolation-ppe.html', INS = '../skills/insulin-drip.html', AKI = '../renal/aki-atn.html', SZ = '../neurological/seizure-disorders.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '22. Toxic exposure' }],
    end: 'Done with poisons?',
    next: { pre: 'Next', label: 'Thermoregulation', href: 'thermoregulation.html' },
    endLinks: [{ label: 'Lesson: Substance use disorder', href: SUD, icon: 'txpill' }, { label: 'Lesson: Suicidal ideation', href: SI, icon: 'txtalk' }]
  };
  D.page = {
    title: 'Toxic ingestion/inhalations/exposure',
    lead: 'Read the body, support the breathing, call the poison center.',
    eyebrow: 'CCRN test plan · Multisystem 22',
    format: { type: 'standard', min: 20 },
    hero: ['#16302b', '#1f6f5c', '#ffd43b'],
    chips: ['Pupils, skin, heart rate', 'EKG early', '1-800-222-1222'],
    sections: [
      { id: 'key', nav: 'Key picture', title: 'Key picture: the body tells you', components: ['txface', 'txhelp'] },
      { id: 'first', nav: 'First steps', title: 'First steps, any poison', components: ['icorder'] },
      { id: 'antidote', nav: 'Antidotes', title: 'Antidote board', components: ['txboard'] },
      { id: 'pills', nav: 'Two pills', title: 'Two everyday pills', components: ['hatabs@pTabs', 'txapap', 'txgas'] },
      { id: 'clean', nav: 'Get it out', title: 'Get it out: charcoal, dialysis', components: ['habundle'] },
      { id: 'ecg', nav: 'EKG clues', title: 'EKG clues', components: ['txecg'] },
      { id: 'bed', nav: 'Bedside', title: 'Bedside: the wrong pill box', components: ['bedside'] },
      { id: 'hazmat', nav: 'Hazmat', title: 'Hazmat, bioterror, radiation', components: ['icpick'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: the wide QRS', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.txface = { items: [
    { id: 'opi', label: 'Opioid', sev: 'critical', p: { pupil: 1.6, skin: 'cool', lid: .75, mouth: 'open', cyan: 1 }, hr: 54, temp: 35.8, rr: 5, pup: 'Pinpoint', skin: 'Cool', gut: 'Quiet', cause: 'fentanyl, oxycodone, methadone, morphine drip.', first: '<b>bag-mask, then naloxone</b> 0.04–0.4 mg IV in small steps, per order. Goal: breathing, not wide awake. <a href="' + SUD + '">Practice it</a>' },
    { id: 'sed', label: 'Sedative', sev: 'severe', p: { pupil: 4, skin: 'pale', lid: .85, mouth: 'flat' }, hr: 64, temp: 36.2, rr: 9, pup: 'Normal', skin: 'Cool, dry', gut: 'Quiet', cause: 'benzodiazepines, alcohol, sleeping pills.', first: '<b>airway and breathing.</b> Time is the treatment. Check glucose, look for a head injury.' },
    { id: 'cho', label: 'Cholinergic', sev: 'critical', p: { pupil: 1.4, skin: 'pale', sweat: 1, tears: 1, drool: 1, mouth: 'open' }, hr: 44, temp: 36.8, rr: 30, pup: 'Pinpoint, tears', skin: 'Soaked', gut: 'Loud, diarrhea', cause: 'bug spray and farm chemicals, nerve agents.', first: '<b>protect yourself, clothes off, suction,</b> atropine per order.' },
    { id: 'ant', label: 'Anti­cholinergic', sev: 'severe', p: { pupil: 8.6, skin: 'red', mouth: 'dry' }, hr: 132, temp: 38.9, rr: 20, pup: 'Very wide', skin: 'Red, hot, dry', gut: 'Silent, full bladder', cause: 'diphenhydramine, some bladder and stomach drugs, TCAs.', first: '<b>EKG, cool, benzodiazepine,</b> bladder scan. He picks at the air: calm voice.' },
    { id: 'sym', label: 'Stimulant', sev: 'critical', p: { pupil: 7.6, skin: 'red', sweat: 1, angry: 1, mouth: 'grit' }, hr: 148, temp: 39.6, rr: 26, pup: 'Wide', skin: 'Hot and wet', gut: 'Active', cause: 'cocaine, methamphetamine, MDMA (sympathomimetic).', first: '<b>benzodiazepine, active cooling,</b> EKG, quiet room. Beta-blocker? Pause and ask.' },
    { id: 'ser', label: 'Serotonin', sev: 'severe', p: { pupil: 7.2, skin: 'pale', sweat: 1, shake: 1, clonus: 1, mouth: 'flat' }, hr: 122, temp: 38.8, rr: 24, pup: 'Wide', skin: 'Sweaty', gut: 'Loud, diarrhea', cause: 'SSRI plus linezolid, methylene blue, tramadol or fentanyl.', first: '<b>stop the drug, benzodiazepine, cool.</b> Push the foot up: it beats (clonus). <a href="thermoregulation.html#look">Compare with NMS</a>' }
  ], why: {
    opi: 'Pinpoint pupils <b>and</b> slow breathing.', sed: 'Asleep and slow, but the pupils are <b>normal</b>.', cho: 'Pinpoint and <b>everything leaks</b>.', ant: 'Wide, red and <b>dry</b>. Belly silent.', sym: 'Wide and <b>wet</b>, everything fast, no foot beats.', ser: 'Wide and wet <b>plus shaking and foot beats</b>, loud belly.'
  }, done: '<b>Small + slow breaths: opioid. Small + wet: cholinergic. Wide + dry: anticholinergic. Wide + wet: stimulant or serotonin.</b>', note: 'Drawn patients, invented numbers. Real patients often took a mix, so the picture may not fit.' };
  D.txhelp = { text: '<b>Call early, for any poison.</b> The poison center guides the antidote. Maybe on purpose? Stay with the patient and see <a href="' + SI + '">Suicidal ideation</a>.' };

  D.icorder = {
    title: 'A coworker brings in a man covered in farm spray', intro: 'He is weak and drooling. Build the first ten minutes.',
    items: [
      { id: 'safe', text: 'Gown, gloves, face shield on', after: [], early: 'You could be the second patient.', why: 'Unknown gas or chemical? Stay out and call the hazmat team.' },
      { id: 'dec', text: 'Clothes off, rinse with water', after: ['safe'], early: 'Protect yourself first.', why: 'Outside or in the decon room. Bag the clothes. Helpers breathe for him during it if he can’t.' },
      { id: 'air', text: 'Suction, oxygen, support breathing', after: ['safe'], early: 'Protect yourself first.', why: 'With your gear on, do this while others take his clothes off. Never let the rinse delay his air.' },
      { id: 'glu', text: 'Glucose and 12-lead EKG', after: ['air', 'dec'], early: 'Air and clean skin first.', why: 'Low glucose looks like every overdose. QRS and QT warn before the crash.' },
      { id: 'call', text: 'Call Poison Help with the label', after: ['air', 'dec'], early: 'Air and clean skin first.', why: 'Name, time, all bottles found. They stay on the line for the next steps.' },
      { id: 'lab', text: 'Send levels and other labs', after: ['glu'], early: 'The fingerstick and EKG give answers in minutes.', why: '<b>Acetaminophen and salicylate levels in every overdose:</b> both can look fine early. Add a gas, electrolytes, pregnancy test. A urine drug screen misses a lot.' }
    ],
    done: 'You are safe, he is clean, he breathes. <b>Next: atropine per order until the lungs are dry.</b> In real life many hands do this at once.'
  };

  D.txboard = { groups: [{ id: 'p', label: 'Pills' }, { id: 'h', label: 'Heart' }, { id: 'c', label: 'Chemical' }, { id: 'g', label: 'Gas, blood' }, { id: 'u', label: 'On the unit' }], items: [
    { g: 'p', label: 'Acetaminophen', icon: 'txpill', anti: 'N-acetylcysteine', rows: [['eye', 'Clue', 'often none on day 1. That is the trap.'], ['clock', 'Do', '<b>start early,</b> best within 8 hours. Late still helps.', 'do'], ['info', 'More', '<a href="#pills">timeline below</a>, <a href="' + LIV + '#acute">the bags and reactions</a>.']] },
    { g: 'p', label: 'Opioid', icon: 'txpill', anti: 'Naloxone', rows: [['eye', 'Clue', 'pinpoint pupils, slow breaths.'], ['syringe', 'Do', '<b>air first,</b> then 0.04–0.4 mg IV steps per order.', 'do'], ['clock', 'Trap', 'it <b>wears off in 20–90 minutes.</b> Repeat, or a drip.', 'nv']] },
    { g: 'p', label: 'Benzo', icon: 'txpill', anti: 'Mostly none: breathe for them', rows: [['eye', 'Clue', 'sleepy, normal pupils.'], ['txban', 'Trap', '<b>flumazenil can start a seizure</b> you then can’t treat: daily benzo user, seizure history, or a TCA on board. Rarely used, only per order.', 'nv']] },
    { g: 'p', label: 'Sulfonylurea', icon: 'flask', anti: 'Dextrose, then octreotide', rows: [['eye', 'Clue', 'glipizide, glyburide. <b>Glucose falls again and again.</b>'], ['syringe', 'Why', 'dextrose makes the pancreas release more insulin. Octreotide blocks that.'], ['clock', 'Do', 'glucose often, for a day or longer per plan. Kidney failure: longer.', 'do']] },
    { g: 'h', label: 'Beta-blocker, calcium blocker', short: 'BB, CCB', icon: 'heart', anti: 'Calcium, glucagon, high-dose insulin', rows: [['eye', 'Clue', 'slow and low. <b>High glucose</b> points to a calcium blocker.'], ['syringe', 'Expect', '<b>insulin 1 unit/kg, then 1 unit/kg/h and up.</b> Far above a normal <a href="' + INS + '">drip</a>, and meant to be. Double check it with pharmacy.', 'do'], ['warn', 'Watch', 'glucose every 15–30 minutes, K⁺ hourly at first. Glucagon: vomiting, so head up.']] },
    { g: 'h', label: 'Digoxin', icon: 'pulse', anti: 'Digoxin immune Fab', rows: [['eye', 'Clue', 'nausea, yellow halos, slow pulse with extra beats.'], ['flask', 'Give when', 'dangerous rhythm, or <b>K⁺ over 5.5</b> in an acute overdose.', 'do'], ['warn', 'After', '<b>K⁺ falls fast.</b> The digoxin level is no longer reliable.']] },
    { g: 'h', label: 'TCA', icon: 'bolt', anti: 'Sodium bicarbonate', rows: [['eye', 'Clue', 'amitriptyline: sleepy, fast heart, <b>QRS over 100 ms,</b> seizure.'], ['syringe', 'Do', '1 mEq/kg IV push per order, <b>watch the QRS get narrow.</b> Blood pH goal about 7.45–7.55. K⁺ drops.', 'do'], ['txban', 'Never', 'flumazenil.', 'nv']] },
    { g: 'c', label: 'Bug spray, nerve agent', icon: 'txwash', anti: 'Atropine + pralidoxime', rows: [['eye', 'Clue', 'organophosphate: wet everywhere, slow heart, weak.'], ['lungs', 'Do', 'atropine, often 2 mg, repeated or doubled about every 5 minutes <b>until the lungs are dry.</b>', 'do'], ['txban', 'Trap', 'wide pupils or a fast heart are <b>not</b> the stop sign. No succinylcholine: it lasts too long.', 'nv']] },
    { g: 'c', label: 'Antifreeze or wood alcohol', short: 'Antifreeze, wood alcohol', icon: 'flask', anti: 'Fomepizole, dialysis', rows: [['eye', 'Clue', 'looks drunk, then <b>very acid, wide gap.</b> Blurry “snow” vision: methanol. Kidney failure, crystals in urine: ethylene glycol.'], ['clock', 'Do', 'first dose 15 mg/kg per order, <b>before the level is back.</b> More often during dialysis.', 'do']] },
    { g: 'c', label: 'Iron', icon: 'txpill', anti: 'Deferoxamine', rows: [['eye', 'Clue', 'vomits, bloody stool, then a quiet pause, then shock and acid.'], ['drop', 'Watch', '<b>BP falls if it runs fast</b> (usual limit 15 mg/kg/h). Pink-orange urine is expected.']] },
    { g: 'c', label: 'Lead', icon: 'warn', anti: 'Stop the source, chelation', rows: [['eye', 'Clue', 'belly pain, anemia, weak wrist, confusion. Old paint, bullets, some imported spices.'], ['check', 'Do', 'succimer by mouth or <b>calcium</b> EDTA, per poison center.', 'do'], ['txban', 'Mix-up', 'edetate <b>di</b>sodium is a different drug and can drop calcium to a deadly low.', 'nv']] },
    { g: 'g', label: 'Carbon monoxide', icon: 'txgas', anti: '100% oxygen', rows: [['eye', 'Clue', 'headache, vomiting, whole family sick, winter heater.'], ['warn', 'Trap', '<b>SpO₂ reads normal.</b> Send a COHb level.', 'nv'], ['txmask', 'Do', '100% oxygen now. Time to clear half: about 5 hours on room air, 75 minutes on 100%. Passed out, confused, pregnant, chest pain: ask about a pressure chamber.', 'do']] },
    { g: 'g', label: 'Cyanide', icon: 'flame', anti: 'Hydroxo­cobalamin', rows: [['eye', 'Clue', 'smoke from a house fire, or a long nitroprusside drip. <b>Lactate very high,</b> low BP.'], ['syringe', 'Do', '5 g IV over 15 minutes per order. <b>Don’t wait for the test.</b> Draw labs first if it costs no time.', 'do'], ['info', 'Expect', 'red skin up to 2 weeks, red urine about 5 weeks, false labs and SpO₂, “blood leak” alarm on dialysis.']] },
    { g: 'g', label: 'Methemo­globin', icon: 'drop', anti: 'Methylene blue', rows: [['eye', 'Clue', 'numbing spray, dapsone, nitrites. <b>Brown blood, SpO₂ stuck near 85%</b> on any oxygen.'], ['syringe', 'Do', '1 mg/kg IV slowly per order. SpO₂ dips for a moment: the dye fools it.', 'do'], ['txban', 'Ask first', '<b>G6PD deficiency</b> (red cells burst) and <b>SSRI, SNRI, MAOI, linezolid</b> (serotonin).', 'nv']] },
    { g: 'u', label: 'Local anesthetic', icon: 'syringe', anti: 'Lipid emulsion 20%', rows: [['eye', 'Clue', 'nerve block or epidural: <b>numb mouth, ringing ears, metal taste,</b> seizure, arrest.'], ['syringe', 'Do', 'stop the pump, get help and the LAST kit. Over 70 kg: often 100 mL over 2–3 minutes, then a drip.', 'do'], ['txban', 'Avoid', 'propofol in an unstable patient. Epinephrine only in small doses.', 'nv']] },
    { g: 'u', label: 'Blood thinner', icon: 'blood', anti: 'Depends on the drug', rows: [['check', 'Warfarin', 'vitamin K + 4-factor PCC.'], ['check', 'Heparin', 'protamine.'], ['check', 'Apixaban', '4-factor PCC, per protocol.'], ['info', 'Doses', '<a href="' + COAG + '">Reversal board</a>.']] }
  ], note: 'Every antidote: per order and protocol, with the poison center. Doses are examples for adults.' };

  D.pTabs = { tabs: [{ label: 'Acetaminophen', icon: 'clock', show: ['txapap'] }, { label: 'Aspirin', icon: 'lungs', show: ['txgas'] }] };
  D.txapap = { start: 8, stages: [
    { to: 23, sev: 'moderate', name: 'Day 1: looks fine', text: 'Maybe nausea. AST is normal. <b>Don’t be fooled:</b> start N-acetylcysteine if the level is high, or if the result would come after hour 8.' },
    { to: 71, sev: 'severe', name: 'Days 2 and 3: false peace', text: 'Feels better, but <b>AST climbs</b> and the right belly hurts. Watch INR, glucose, creatinine.' },
    { to: 96, sev: 'critical', name: 'Days 3 and 4: worst time', text: '<b>Liver failure:</b> yellow, bleeding, confused, low glucose. Transplant center early.' },
    { to: 120, sev: 'mild', name: 'Day 5 on: healing', text: 'Those who get through heal well. Stop only when the level is almost gone, INR and AST are better, and he is well.' }
  ], note: 'Sketch. <b>The chart works for one overdose at a known time.</b> Time unknown, or too much over days? Don’t use it: treat if the level is over 20 mcg/mL or AST is up, and call.' };
  D.txgas = { items: [
    { label: 'Breathes fast', sev: 'moderate', co2: 20, bic: 14, text: '<b>Two problems at once:</b> aspirin drives fast breathing <b>and</b> makes acid. The pH can look normal. Ringing ears, fever, sweat, confusion. <b>Fast breathing keeps him alive.</b>' },
    { label: 'Sedated, slow vent', sev: 'critical', co2: 40, bic: 14, text: '<b>“Normal” breaths are deadly here.</b> CO₂ rises, blood turns acid, aspirin moves into the brain. Avoid sedation. Must he be intubated? Expert hands, bicarbonate per order, <b>high vent rate at once.</b>' },
    { label: 'Bicarb drip', sev: 'normal', co2: 26, bic: 20, text: '<b>Traps aspirin in blood and urine.</b> Keep K⁺ up, or the urine stays acid. Glucose too: the brain can be low when the fingerstick is fine. <b>Confused, needs oxygen, or level over 100 mg/dL: dialysis.</b>' }
  ], note: 'Example gases, sketched dots. Repeat the level every few hours: it can climb late.' };

  D.habundle = { sets: [
    { label: 'Charcoal: say no', title: 'When is charcoal wrong?', items: [
      { t: 'Sleepy, airway not protected', ok: 1, why: '<b>Charcoal in the lungs can kill.</b> Never tube a patient only to give it.' },
      { t: 'Iron or lithium', ok: 1, why: '<b>It does not stick to metals.</b> Acids and alkalis neither.' },
      { t: 'Drain cleaner', ok: 1, why: '<b>Burned gut can tear,</b> and black gut blinds the scope.' },
      { t: 'Lamp oil, gasoline', ok: 1, why: '<b>Vomiting it into the lungs is the danger.</b>' },
      { t: 'Belly blocked or no bowel sounds', ok: 1, why: '<b>It turns to a plug.</b>' },
      { t: 'Awake, took heart pills 40 minutes ago', why: 'This is the best patient for it: awake, early, dangerous drug. Per order.' },
      { t: 'Long-acting pills, awake, poison center agrees', why: 'Slow-release pills can still be in the gut hours later. It may help.' }], done: '<b>Awake, early, and a poison that sticks.</b> Head up, sip or tube, per order.' },
    { label: 'Dialysis: say yes', title: 'What can dialysis pull out?', items: [
      { t: 'Aspirin', ok: 1, why: '<b>Yes.</b> Fixes the acid too.' },
      { t: 'Lithium', ok: 1, why: '<b>Yes.</b> The level bounces back after: recheck.' },
      { t: 'Methanol', ok: 1, why: '<b>Yes.</b> Fomepizole is needed more often during it.' },
      { t: 'Ethylene glycol', ok: 1, why: '<b>Yes.</b> Same rule for fomepizole.' },
      { t: 'Metformin, very acid', ok: 1, why: '<b>Yes,</b> when lactate is very high and pH very low.' },
      { t: 'Digoxin', why: 'It hides in the tissues, not the blood. Use Fab.' },
      { t: 'Amitriptyline (TCA)', why: 'Bound tight in the tissues. Use bicarbonate.' }], done: '<b>Small, in the blood, not stuck to protein or tissue.</b> Get the kidney team early. <a href="' + AKI + '">Dialysis care</a>' }
  ] };

  D.txecg = { items: [
    { label: 'Wide QRS', sev: 'critical', wave: { rate: 118, qrs: .15, qt: .36, pr: .15, t: .2 }, rows: [['txpill', 'Think', 'TCA, diphenhydramine, cocaine, some rhythm drugs.'], ['syringe', 'Do', '<b>sodium bicarbonate now,</b> per order. Repeat the EKG after each push.', 'do']] },
    { label: 'Long QT', sev: 'severe', wave: { rate: 66, qt: .6 }, rows: [['txpill', 'Think', 'methadone, citalopram, haloperidol, some antibiotics.'], ['flask', 'Do', '<b>magnesium, K⁺ up, pads near.</b> Over 500 ms: torsades risk.', 'do']] },
    { label: 'Slow, blocked', sev: 'critical', wave: { rate: 36, qrs: .1, drop: 1, p: 0 }, rows: [['txpill', 'Think', 'beta-blocker, calcium blocker, digoxin, clonidine, bug spray.'], ['heart', 'Do', '<b>pacer pads on.</b> Glucose high? Lean to calcium blocker. The antidote matters more than the pacer.', 'do']] },
    { label: 'Extra beats', sev: 'severe', wave: { rate: 62, pvc: 1, t: .12, qt: .34 }, rows: [['txpill', 'Think', 'digoxin: extra beats <b>and</b> a slow node.'], ['flask', 'Do', 'K⁺, Mg²⁺, digoxin level, Fab per order.', 'do']] }
  ], note: 'Drawn strips, one lead. Use a real 12-lead and repeat it: poison keeps soaking in.' };

  D.bedside = {
    stageTitle: 'Time', infoTitle: 'what is going on', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'NS', mapTarget: 65,
    teaching: 'Extended-release pills crash <b>late</b>. A patient who looks fine at hour 1 can be in shock at hour 6.',
    extras: [{ key: 'glu', label: 'Glucose', unit: 'mg/dL' }, { key: 'k', label: 'K⁺', unit: 'mEq/L', dec: 1 }],
    ranges: { hr: { lo: 60, hi: 100, critLo: 45, critHi: 130 }, map: { lo: 65, hi: 105, critLo: 60, critHi: 130 }, spo2: { lo: 93, critLo: 88 }, rr: { lo: 12, hi: 21, critHi: 30 }, glu: { lo: 70, hi: 180, critLo: 60, critHi: 250 }, k: { lo: 3.5, hi: 5, critLo: 2.8, critHi: 6 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Do' }],
    infoNote: 'Fictional patient. Doses per order and poison center.',
    stages: [
      { id: 'a', label: 'Hour 1, looks well', short: 'Hour 1', sub: 'Looks well', sev: 'mild', tag: 'don’t relax',
        vitals: { hr: 62, sbp: 108, dbp: 62, spo2: 97, rr: 16, pleth: 0.85, rhythm: 'sinus', glu: 168, k: 4.1 },
        patient: { mental: 0, rr: 16, urine: 0.5, conc: 0.2 },
        info: { story: 'Mrs. C, 66. Took her husband’s pill box by mistake: diltiazem ER.', plan: 'EKG, 2 IVs, Poison Help, ICU bed' } },
      { id: 'b', label: 'Hour 6, crash', short: 'Hour 6', sub: 'Crash', sev: 'critical', tag: 'slow + low',
        vitals: { hr: 38, sbp: 76, dbp: 38, spo2: 93, rr: 20, pleth: 0.4, rhythm: 'chb', glu: 286, k: 4.0 },
        patient: { mental: 2, rr: 20, urine: 0.1, conc: 0.7, pallor: 0.5, sweat: 0.4 },
        info: { story: 'Dizzy, then hard to wake. Glucose 286, no diabetes.', plan: 'Calcium, pressor, high-dose insulin, pads on' } },
      { id: 'c', label: 'Hour 9, on insulin', short: 'Hour 9', sub: 'On insulin', sev: 'moderate', tag: 'better',
        vitals: { hr: 64, sbp: 104, dbp: 58, spo2: 96, rr: 18, pleth: 0.75, rhythm: 'sinus', glu: 132, k: 3.3 },
        patient: { mental: 1, rr: 18, urine: 0.35, conc: 0.4 },
        info: { story: 'Insulin 2 units/kg/h plus dextrose drip. The heart squeezes again.', plan: 'Glucose every 15–30 min, K⁺ replaced per order' } }
    ],
    hotspots: [
      { id: 'heart', x: 330, y: 60, ax: 250, ay: 170, icon: 'heart', title: 'Heart and EKG', short: 'Heart', look: ['Rate, PR, blocks, pads'], now: ['62, PR a little long', '38, heart block. Pads on', '64, normal beats'] },
      { id: 'glu', x: 510, y: 150, ax: 420, ay: 215, icon: 'flask', title: 'Glucose', short: 'Glucose', look: ['Why is it high?'], now: ['168: a first hint', '286: the drug blocks her own insulin', '132 on dextrose. Low can come any minute'] },
      { id: 'skin', x: 470, y: 300, ax: 380, ay: 262, icon: 'hand', title: 'Skin and feet', short: 'Skin', look: ['Warm or cold?'], now: ['Warm, dry', 'Cool, slow refill', 'Warm again'] },
      { id: 'line', x: 150, y: 60, ax: 210, ay: 165, icon: 'syringe', title: 'Lines', short: 'Lines', look: ['Calcium, insulin, dextrose'], now: ['Two good IVs before she needs them', 'Calcium burns a small vein: big vein or central line', 'Strong insulin: own line, second nurse check'] }
    ]
  };

  D.icpick = { cols: 4, items: [
    { label: 'Chemical', icon: 'txwash', sev: 'severe', rows: [['txban', 'Stop', 'not into your unit before decon.', 'nv'], ['txwash', 'Do', '<b>clothes off, lots of water.</b> Brush dry powder off first. Eyes: rinse.', 'do'], ['lungs', 'Many wet, twitching people', 'nerve agent: atropine, pralidoxime, benzodiazepine for seizures.']] },
    { label: 'Germs', icon: 'virus', sev: 'severe', rows: [['eye', 'Smallpox', 'same-stage bumps, face and arms. <b>Airborne + contact.</b>'], ['eye', 'Anthrax', 'flu, then shock, wide chest on X-ray. <b>Not person to person.</b>'], ['phone', 'Do', 'mask, isolate, call infection prevention. <a href="' + PPE + '">Isolation and PPE</a>', 'do']] },
    { label: 'Radiation', icon: 'txrad', sev: 'severe', rows: [['heart', 'First', '<b>save the life, then wash.</b>', 'do'], ['txwash', 'Then', 'clothes off removes up to 90%. Wipe, scan with a meter, repeat.'], ['info', 'Exposed is not dirty', 'after an X-ray type beam the patient is not radioactive.'], ['clock', 'Clue', 'early vomiting and a falling lymphocyte count: high dose.']] },
    { label: 'Smoke', icon: 'flame', sev: 'critical', rows: [['eye', 'Clue', 'soot in the nose, hoarse voice, burned lashes.'], ['lungs', 'Do', '<b>early airway, 100% oxygen,</b> COHb and lactate. Think CO <b>and</b> cyanide.', 'do']] }
  ] };

  D.redflags = { labels: { signs: 'You see', do: 'You do' }, items: [
    { icon: 'bolt', label: 'QRS gets wider', when: 'sleepy after pills', sev: 'critical', signs: ['QRS over 100 ms, BP falls'], do: ['<b>Call now, bicarbonate per order.</b> Pads on, seizure setup ready'] },
    { icon: 'lungs', label: 'Sleepy again', when: '20 to 90 min after naloxone', sev: 'critical', signs: ['Under 10 breaths, SpO₂ drops'], do: ['Bag-mask, repeat the dose that worked, ask for a drip'] },
    { icon: 'brain', label: 'Aspirin, now quiet', when: 'was breathing fast', sev: 'critical', signs: ['Slower breaths, drowsy: <b>tired, not better</b>'], do: ['<b>Rapid response.</b> Gas, bicarbonate, dialysis'] },
    { icon: 'txgas', label: 'Headache, SpO₂ 99%', when: 'fire, heater, garage', sev: 'severe', signs: ['Others in the house are sick too'], do: ['100% oxygen, COHb level. <b>Get the others out</b>'] }
  ] };

  D.case = {
    title: 'Mr. T, 31, found by his sister',
    intro: 'He is drowsy and mumbles. An empty amitriptyline bottle and other pills lay next to him. She last saw him well <b>4 hours ago</b>.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'qrs', label: 'QRS', unit: 'ms' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    start: { hr: 134, sbp: 96, dbp: 54, qrs: '110', spo2: 94 },
    steps: [
      { label: 'First', cue: 'He opens his eyes to voice. Glucose 104. What first?', options: [
        { text: 'Airway watch, monitor, 12-lead EKG', ok: true, why: 'He can crash within minutes. The EKG shows a wide QRS. Poison Help is on the line.' },
        { text: 'Activated charcoal by mouth', why: 'He is drowsy and it is late. It could end in his lungs.' },
        { text: 'Flumazenil to wake him up', why: 'With a TCA on board it can start a seizure.' }] },
      { label: 'EKG', cue: 'QRS is now <b>132 ms</b>, BP 88/48. Which order fits?', vitals: { hr: 138, sbp: 88, dbp: 48, qrs: '132', spo2: 93 }, options: [
        { text: 'Amiodarone 150 mg over 10 minutes', why: 'It slows conduction even more.' },
        { text: 'Sodium bicarbonate 1 mEq/kg IV push', ok: true, why: 'Sodium and a higher pH free the heart channels. QRS narrows to 104 ms.' },
        { text: 'Wait until the drug level is back', why: 'The QRS is the level that counts.' }], after: { hr: 122, sbp: 108, dbp: 64, qrs: '104', spo2: 95 } },
      { label: 'Seizure', cue: 'He seizes for one minute. IV works.', options: [
        { text: 'Phenytoin by slow IV push', why: 'It blocks the same heart channels.' },
        { text: 'Wait: it will stop by itself', why: 'A seizure makes acid, and acid makes this poison stronger.' },
        { text: 'Lorazepam per order, airway ready', ok: true, why: 'It stops. He is intubated, the vent is set so he does not get acid. QRS is checked again.' }] },
      { label: 'Labs', cue: 'Six hours after he was last seen well: acetaminophen <b>180 mcg/mL</b>. AST normal.', options: [
        { text: 'Repeat the liver tests in two days', why: 'By then the damage is done.' },
        { text: 'Start N-acetylcysteine now', ok: true, why: 'We don’t know when he took it, so the chart does not count. A level over 20 mcg/mL is enough to treat. A normal AST means early, not safe.' },
        { text: 'No action, since the AST is normal', why: 'AST rises only after about a day.' }], after: { hr: 98, sbp: 116, dbp: 70, qrs: '92', spo2: 98 } },
      { label: 'Day 2', cue: 'The tube is out. He whispers: “I’m sorry.” What now?', vitals: { hr: 88, sbp: 118, dbp: 72, qrs: '88', spo2: 97 }, options: [
        { text: '“Don’t think about it, just rest now.”', why: 'It closes the door he just opened.' },
        { text: '“Think of how your sister must feel.”', why: 'Guilt adds weight.' },
        { text: '“I’m glad you’re here. Did you want to die?”', ok: true, why: 'Kind and direct. He nods. A sitter stays, the room is made safe, psychiatry comes. 988 goes in his plan.' }] }
    ],
    summary: '<b>Take-home:</b> the EKG found the poison, bicarbonate narrowed the QRS, a routine level found a second poison. Then someone asked the hard question. <a href="' + SI + '">How to ask</a>'
  };

  var TP = { tox: 'Toxic ingestion/inhalations/exposure', act: 'Recognize and manage signs and symptoms of toxin/drug exposure', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['22. ' + TP.tox] }, { label: 'Nursing actions', icon: 'check', items: [TP.act, TP.emerg] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Toxidrome', plan: [TP.tox, TP.act], q: 'Ms. A is confused and picks at the air. HR 128, temperature 101.8 °F, wide pupils, dry red skin, no bowel sounds, bladder scan 700 mL. Which cause fits best?',
      options: ['Cocaine', 'Diphenhydramine', 'An organophosphate', 'Oxycodone'], answer: 1, why: 'Hot, dry, wide pupils, silent belly and a full bladder: anticholinergic. Cocaine patients are wet with sweat. Organophosphates and opioids give small pupils.' },
    { tag: 'Acetaminophen', plan: [TP.tox], q: 'Mr. B took extra acetaminophen every few hours for three days for a toothache. Level 32 mcg/mL, AST 410. What should the nurse expect?',
      options: ['A plot on the 4-hour nomogram', 'Discharge, since the level is low', 'Activated charcoal every 4 hours', 'N-acetylcysteine without the nomogram'], answer: 3, why: 'The nomogram is only for one overdose at a known time. With repeated doses, a level over 20 or a raised AST means treat.' },
    { tag: 'Aspirin', plan: [TP.tox, TP.act], q: 'Mrs. D, with severe aspirin poisoning, was just intubated. PaCO₂ was 21 before. The ventilator is set to 12 breaths a minute. What should the nurse do first?',
      options: ['Ask for a much higher rate right now', 'Add sedation so she rests on the vent', 'Recheck the gas in about one hour', 'Lower the rate to protect her lungs'], answer: 0, why: 'Her fast breathing held the pH up. At 12 breaths CO₂ climbs, blood turns acid and aspirin enters the brain. This can kill within minutes.' },
    { tag: 'Verapamil shock', plan: [TP.tox], q: 'Mr. E has shock from verapamil. The order: regular insulin 1 unit/kg IV, then 1 unit/kg/h, with dextrose. Pharmacy and poison center agree. What is the best action?',
      options: ['Refuse, since the dose is ten times too high', 'Give one tenth of it and watch his glucose', 'Double check it, start it, check glucose often', 'Hold it until his glucose is above 300'], answer: 2, why: 'High-dose insulin helps the poisoned heart squeeze. It is meant to be high. Check with a second nurse, and watch glucose and K⁺ closely.' },
    { tag: 'The garage', plan: [TP.tox, TP.emerg], q: 'Ms. F was found in a garage with a running car. She has a headache and vomits. SpO₂ is 99% on room air. What comes first?',
      options: ['Room air, since her SpO₂ is normal', '100% oxygen by non-rebreather mask', 'Nasal cannula at 2 L and a chest X-ray', 'Methylene blue by slow IV push'], answer: 1, why: 'The pulse oximeter reads carbon monoxide as oxygen. Give 100% oxygen and send a COHb level. Later, ask gently whether it was on purpose.' },
    { tag: 'Bug spray', plan: [TP.tox, TP.act], q: 'Mr. G was exposed to an organophosphate. After several atropine doses his pupils are wide and HR is 118, but his lungs still bubble with fluid. What does this mean?',
      options: ['He has had too much atropine', 'He now needs a beta-blocker', 'His treatment goal has been met', 'He still needs more atropine'], answer: 3, why: 'The goal is dry lungs and easier breathing. Pupils and heart rate are not the stop sign. Continue per order.' },
    { tag: 'Methylene blue', plan: [TP.tox], q: 'Mrs. H has methemoglobin of 34% after a throat spray. Methylene blue is ordered. Which facts must the nurse report before giving it? Select all that apply.', type: 'sata',
      options: ['She takes sertraline every day', 'Her SpO₂ reads 85% on oxygen', 'She has G6PD deficiency', 'Her blood looks chocolate brown', 'She got linezolid this morning'], answer: [0, 2, 4], why: 'Sertraline and linezolid can bring on serotonin syndrome. In G6PD deficiency the drug may fail and break red cells. Brown blood and SpO₂ near 85% are the expected signs of the illness.' },
    { tag: 'Mixed pills', plan: [TP.tox, TP.act], q: 'Mr. J took a mix of pills. He is on daily alprazolam. He is sleepy, RR 14, SpO₂ 96%, QRS 118 ms. Which order should the nurse question?',
      options: ['Flumazenil by IV', 'A repeat 12-lead EKG', 'An acetaminophen level', 'Sodium bicarbonate by IV'], answer: 0, why: 'He breathes well. In a daily user with a wide QRS, flumazenil can cause seizures. The other orders all fit.' }
  ];
  D.refs = {
    list: [
      'Lavonas EJ, et al. 2023 American Heart Association focused update on the management of patients with cardiac arrest or life-threatening toxicity due to poisoning. Circulation. 2023;148:e149-e184. doi:10.1161/CIR.0000000000001161.',
      'Part 10: adult and pediatric special circumstances of resuscitation: 2025 American Heart Association guidelines for cardiopulmonary resuscitation and emergency cardiovascular care. Circulation. 2025;152(suppl 2). PMID 41122893.',
      'Dart RC, et al. Management of acetaminophen poisoning in the US and Canada: a consensus statement. JAMA Netw Open. 2023;6(8):e2327739. doi:10.1001/jamanetworkopen.2023.27739.',
      'Merck Manual Professional Version. Common toxic syndromes; Stages of acute acetaminophen poisoning; Rumack-Matthew nomogram; Iron poisoning; Lead poisoning. merckmanuals.com.',
      'American College of Medical Toxicology. Guidance document: management priorities in salicylate toxicity. PMC4371029.',
      'Juurlink DN, Gosselin S, Kielstein JT, et al. Extracorporeal treatment for salicylate poisoning: systematic review and recommendations from the EXTRIP workgroup. Ann Emerg Med. 2015;66(2):165-181. PMID 25986310.',
      'Extracorporeal treatment for lithium poisoning: systematic review and recommendations from the EXTRIP workgroup. Clin J Am Soc Nephrol. 2015;10(5):875-887. PMC4422246.',
      'Extracorporeal treatment for ethylene glycol poisoning: systematic review and recommendations from the EXTRIP workgroup. Crit Care. 2023;27:56. PMID 36765419.',
      'The Poison Control Center at Children’s Hospital of Philadelphia. High-dose insulin therapy for calcium channel blocker poisoning; Cyclic antidepressant poisoning. Quick treatment tips. chop.edu.',
      'DigiFab (digoxin immune fab, ovine). Prescribing information. DailyMed, US National Library of Medicine.',
      'Chyka PA, Seger D, Krenzelok EP, Vale JA. Position paper: single-dose activated charcoal. Clin Toxicol (Phila). 2005. PMID 15822758.',
      'Sydney Children’s Hospitals Network. Organophosphate/carbamate exposure: management. Guideline 2012-9045 v4; 2021. schn.health.nsw.gov.au.',
      'South Eastern Sydney Local Health District. Organophosphate agents: teaching summary based on Tintinalli’s Emergency Medicine. seslhd.health.nsw.gov.au.',
      'US Environmental Protection Agency. Recognition and management of pesticide poisonings. 6th ed. Chapter 5: organophosphates.',
      'Neal JM, et al. The American Society of Regional Anesthesia and Pain Medicine local anesthetic systemic toxicity checklist: 2020 version. Reg Anesth Pain Med. 2021;46(1):81-82.',
      'Dougherty PP, Klein-Schwartz W. Octreotide’s role in the management of sulfonylurea-induced hypoglycemia. J Med Toxicol. 2010. PMID 20352540.',
      'Vanderbilt University Medical Center, Tennessee Poison Center. With dimercaprol no longer being manufactured, how should we treat severe lead poisoning? June 23, 2023.',
      'Radiation Emergency Medical Management (REMM). Procedures for radiation decontamination. US Department of Health and Human Services.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and summaries of these sources. None was read in full for this page. Naloxone, N-acetylcysteine reactions and blood thinner reversal match our other lessons. Sources differ on methylene blue (1 or 1–2 mg/kg), the bicarbonate pH goal, pralidoxime (proof is mixed), charcoal timing and the pressure chamber. Common teaching without a source opened: levels for every overdose, the 8-hour goal, glucose and K⁺ timing on high-dose insulin, no phenytoin in TCA poisoning, SpO₂ near 85%, metformin dialysis, chemical and germ cards. Curves, gases and strips are sketches. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional and the drawings are simplified. Follow provider orders, your hospital’s protocols and the poison center (1-800-222-1222). In danger now, in the US: call or text 988.'
  };
  window.SHOCK_DATA = D;
})();
