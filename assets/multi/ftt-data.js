/*
 * Failure to thrive — QUICK-format lesson (Multisystem, test plan I.E.7). Page data for ShockUI (exam, quiz) + IcpUI icpick (assets/skills/icp.js)
 * + HaiUI hatabs, hadecide, habundle (assets/multi/hai.js) + ComfortUI cfpillars, cffrail, cfcheck (assets/multi/comfort.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  No clinical source was read in full.
 *  PILLARS   [S] four areas: weak function, poor nutrition, low mood, poor thinking (Robertson, Am Fam Physician 2004).
 *  LABEL     [S] Tsui 2020: 88% of older adults admitted as "failure to thrive" had an acute illness at discharge; from triage to admission took 10 h 40 min against 6 h 58 min (3 h 42 min longer; 60 patients, one hospital); they stayed 18.3 against 10.2 days.
 *  WEIGHT    [S] 5% or more in 6-12 months; no cause found in 6-28% (Am Fam Physician 2021). No routine appetite stimulants or high-calorie supplements (American Geriatrics Society, Choosing Wisely).
 *  FRAILTY   [S] Clinical Frailty Scale 2.0, nine levels, scored as he was about two weeks before he got sick (Rockwood 2020). Own words, own drawing. 5 or more is often used as "frail".
 *            [S] about 3 in 10 ICU patients are frail; more hospital deaths (risk ratio 1.71), fewer go home (0.59) (Muscedere 2017).
 *  ALBUMIN   [L] albumin and prealbumin show inflammation, not nutrition: nutrition-data.js, ngt-data.js.
 *  REFEEDING [L] phosphate falls when food starts; call for under 2.0 mg/dL or a drop over 0.5; thiamine 100 mg before food; labs at least daily in week 1: nutrition-data.js, ngt-data.js. [S] ASPEN 2020: fall within 5 days.
 *  ABUSE     [S] every state has reporting laws, who must report differs; suspicion is enough; Adult Protective Services; Eldercare Locator 1-800-677-1116; danger now: 911. Talk to patient and caregiver apart (Am Fam Physician 2014). [L] tbi-data.js: same rule.
 *            [S] signs: bruises, pressure sores, weight loss, dirty, late care, dehydration, fear, missing drugs, unpaid bills. They can also come from illness.
 *  ADVANCED DEMENTIA [S] careful hand feeding over a feeding tube (American Geriatrics Society).
 *  CAUSES, PLAN, WEIGHTS IN THE EXAMPLES [T] or our own. Script check: 62 to 55 kg = 11.3%.
 * PATIENTS (fictional): Mrs. V (pillars). Quiz: Mr. S, Mrs. T, Mr. U, Mrs. W, Mr. Y.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', NUT = '../gastrointestinal/malnutrition.html', NGT = '../skills/ng-tube-feeding.html#refeed', DEL = '../behavioral/delirium.html', MOOD = '../behavioral/mood-disorders.html', DECON = '../musculoskeletal/muscular-deconditioning.html', PAL = 'palliative-care.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '7. Failure to thrive' }],
    end: 'Done with failure to thrive?',
    next: { pre: 'Next', label: 'Multisystem list', href: LIST },
    endLinks: [{ label: 'Lesson: Malnutrition', href: NUT, icon: 'cffood' }]
  };
  D.page = {
    title: 'Failure to thrive',
    lead: 'A clue, not a diagnosis.',
    eyebrow: 'CCRN test plan · Multisystem 7',
    format: { type: 'quick', min: 8 },
    hero: ['#2f2a1f', '#7a5c2e', '#ffd8a8'],
    chips: ['Find the cause', 'Not “just age”'],
    sections: [
      { id: 'pillars', nav: '4 pillars', title: 'Key picture: four pillars', components: ['cfpillars'] },
      { id: 'frail', nav: 'How frail?', title: 'How frail was he before?', components: ['hatabs@fTabs', 'cffrail', 'hadecide'] },
      { id: 'plan', nav: 'Find and fix', title: 'Find it, fix it, protect her', components: ['hatabs@pTabs', 'icpick@causes', 'habundle', 'cfcheck'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.cfpillars = { roof: 'Mrs. V, 84', items: [
    { id: 'eat', label: 'Eating', icon: 'cffood', rows: [['eye', 'See', '62 kg last winter, now 55. Dress hangs, tray untouched. <b>5% or more in 6–12 months counts.</b>'], ['cftalk', 'Ask', '“Does it hurt to chew?” “Who shops and cooks?”', 'do']], fix: '<b>Teeth in, sit up, food she likes,</b> help with the tray. Swallow check, dietitian.' },
    { id: 'move', label: 'Moving', icon: 'cfwalk', rows: [['eye', 'See', 'walked to the store in spring. Now bed to chair. Falls.'], ['cftalk', 'Ask', '“What could you do a month ago?”', 'do']], fix: '<b>Out of bed today</b> if safe. Therapy, glasses, shoes. <a href="' + DECON + '">Weakness</a>' },
    { id: 'mood', label: 'Mood', icon: 'heart', rows: [['eye', 'See', '“I’m just a burden.” Husband died in May. Doesn’t look up.'], ['cftalk', 'Ask', '“What did you enjoy before?” “Any thoughts of ending your life?”', 'do']], fix: '<b>Low mood can be treated at any age.</b> Tell the team, visitors, chaplain. <a href="' + MOOD + '">Mood</a>' },
    { id: 'think', label: 'Thinking', icon: 'brain', rows: [['eye', 'See', 'pills mixed up, stove left on. Or <b>suddenly</b> confused?'], ['cftalk', 'Ask family', '“Is this new?” New = delirium until proven otherwise.', 'do']], fix: '<b>CAM-ICU, hearing aids, sleep,</b> stop drugs that cloud. <a href="' + DEL + '">Delirium</a>' }
  ], start: '', done: '<b>The roof is level again.</b> One pillar pulls down the others. Fixing one helps them all.' };

  D.fTabs = { tabs: [{ label: 'Frailty picture', icon: 'cfwalk', show: ['cffrail'] }, { label: 'True or not?', icon: 'search', show: ['hadecide'] }] };
  D.cffrail = { start: 6, items: [
    { sev: 'normal', name: 'Very fit', text: 'Trains, fast, full of energy.' },
    { sev: 'normal', name: 'Fit', text: 'No active illness, active now and then.' },
    { sev: 'normal', name: 'Managing well', text: 'Illness under control, only walks.' },
    { sev: 'info', name: 'Slowing down', text: 'Tired all day, but needs no help.' },
    { sev: 'moderate', name: 'Mildly frail', text: 'Needs help with money, shopping, heavy housework.' },
    { sev: 'moderate', name: 'Moderately frail', text: 'Needs help outside, on stairs, with a bath.' },
    { sev: 'severe', name: 'Severely frail', text: 'Needs help with all body care. Not close to dying.' },
    { sev: 'severe', name: 'Very severely frail', text: 'Full care. May not survive a small illness.' },
    { sev: 'critical', name: 'Near the end of life', text: 'Expected to live under 6 months, whatever he can do.' }
  ], say: [{ max: 4, sev: 'normal', text: 'Aim: <b>back to this level.</b>' }, { max: 6, sev: 'moderate', text: 'Aim: <b>move early, feed, guard the skin,</b> plan for going home now.' }, { max: 9, sev: 'severe', text: 'Aim: all that, plus <b>“What matters most to him?”</b> <a href="' + PAL + '">Palliative care</a>' }],
    note: 'Based on the Clinical Frailty Scale, our words and drawing. <b>Score him as he was 2 weeks before this illness.</b> It never decides alone who gets care.' };
  D.hadecide = { title: 'True or not?', opts: [{ id: 't', label: 'True', icon: 'check' }, { id: 'n', label: 'Not true', icon: 'x' }], items: [
    { cue: '“Albumin 2.4 shows how well she eats.”', ans: 'n', why: 'Low albumin shows <b>illness and inflammation.</b> For food, use weight, intake and muscle.' },
    { cue: '“Losing weight is a normal part of getting old.”', ans: 'n', why: '<b>Look for a cause.</b> Most often there is one.' },
    { cue: '“Failure to thrive on the chart can hide a sick patient.”', ans: 't', why: 'In one small study <b>88% turned out to have an acute illness,</b> and they waited almost 4 hours longer to be admitted.' },
    { cue: '“An appetite pill is the first step.”', ans: 'n', why: 'Megestrol can cause clots. <b>Fix drugs, teeth, mood, company at meals.</b>' }
  ], done: '<b>Weigh her. Ask. Look for the cause.</b>' };

  D.causes = { cols: 3, items: [
    { label: 'Drugs', icon: 'cfpill', sev: 'severe', rows: [['cfpill', 'Look for', 'digoxin, metformin, opioids, sleeping pills, water pills. Dry mouth, no taste, nausea.'], ['check', 'Do', '<b>bring the full list to the pharmacist.</b> What can stop?', 'do']] },
    { label: 'Teeth, mouth', icon: 'cftooth', sev: 'moderate', rows: [['eye', 'Look', 'loose dentures, sores, white patches.'], ['check', 'Do', 'mouth care, dentures from home, soft food.', 'do']] },
    { label: 'Swallow', icon: 'droplets', sev: 'severe', rows: [['eye', 'Look', 'cough at meals, wet voice, food left in the cheek.'], ['cfban', 'Do', '<b>nothing by mouth until checked,</b> speech therapy.', 'do']] },
    { label: 'Depression', icon: 'heart', sev: 'moderate', rows: [['cftalk', 'Ask', '“Little joy? Feeling down?” Ask about suicide too.', 'do'], ['info', 'Know', 'grief, alcohol, being alone.']] },
    { label: 'Thyroid, sugar', icon: 'gland', sev: 'info', rows: [['flask', 'Labs', 'TSH, glucose, A1c, calcium, blood count, per order.'], ['info', 'Know', 'in older adults a fast thyroid may show only as weight loss and AFib.']] },
    { label: 'Cancer, organs', icon: 'search', sev: 'severe', rows: [['eye', 'Look', 'blood in stool, lump, cough, breathless with food, chronic infection.'], ['phone', 'Do', 'report it. Heart, lung and kidney failure also burn muscle.', 'do']] },
    { label: 'No food', icon: 'cffood', sev: 'moderate', rows: [['cftalk', 'Ask', '“Do you ever run out of food or money?”', 'do'], ['check', 'Do', 'social work, Meals on Wheels.']] },
    { label: 'Pain', icon: 'cfnerve', sev: 'moderate', rows: [['cftalk', 'Ask', 'what hurts when he eats, sits, walks.', 'do'], ['info', 'Learn', '<a href="pain.html">Pain</a>']] },
    { label: 'Abuse, neglect', icon: 'cfshield', sev: 'critical', rows: [['eye', 'Look', 'story and injury don’t match. Dirty, dry, untreated sores.'], ['phone', 'Do', '<b>next tab: “Safe at home?”</b>', 'do']] }
  ] };

  D.pTabs = { tabs: [{ label: 'Causes', icon: 'search', show: ['icpick@causes'] }, { label: 'Plan', icon: 'list', show: ['habundle'] }, { label: 'Safe at home?', icon: 'cfshield', show: ['cfcheck'] }] };
  D.habundle = { sets: [
    { label: 'First meals', icon: 'cffood', title: 'Mrs. V barely ate for 10 days', items: [
      { t: 'K, Mg, phosphate before feeding', ok: 1, why: '<b>Food pulls them into the cells.</b> Low already? Replace first, per order.' },
      { t: 'Thiamine before food or dextrose', ok: 1, why: 'Often 100 mg, per order. Protects brain and heart.' },
      { t: 'Start low, go up over days', ok: 1, why: '<b>Refeeding syndrome</b> comes in the first 5 days: weak, puffy, short of breath, odd rhythm.' },
      { t: 'Labs every day, call if PO₄ under 2', ok: 1, why: 'Or a drop of more than 0.5 mg/dL. <a href="' + NGT + '">Refeeding</a>' },
      { t: 'Full calories tonight', why: 'The fastest way to a deadly low phosphate.' },
      { t: 'Albumin twice a week', why: 'It tells you about inflammation, not about meals. Weigh her instead.' }], done: '<b>Slow is safe.</b> <a href="' + NUT + '">Malnutrition</a>' },
    { label: 'Every day', icon: 'clock', title: 'Hold up all four pillars', items: [
      { t: 'Out of bed for meals', ok: 1, why: 'Moving, eating, waking up, seeing people: <b>four in one.</b>' },
      { t: 'Glasses, hearing aids, dentures', ok: 1, why: 'No teeth, no food. No ears, no talk.' },
      { t: 'One nurse asks about mood', ok: 1, why: 'And tells the team what she said.' },
      { t: 'Ask: “What matters most?”', ok: 1, why: 'Maybe more treatment, maybe home. <b>Goals steer the plan.</b> <a href="' + PAL + '">How to ask</a>' },
      { t: 'Bed rest until she is stronger', why: 'Bed rest is what makes her weaker.' },
      { t: 'Feeding tube for late dementia', why: 'It does not help them live longer or better. <b>Slow hand feeding</b> is advised.' }], done: '<b>Small things, every shift.</b>' }
  ] };
  D.cfcheck = { sev: ['info', 'moderate', 'critical'], items: [
    { t: 'Bruises that don’t fit the story', icon: 'hand' }, { t: 'Fear when one person visits', icon: 'face' }, { t: 'Never left alone to talk', icon: 'cfpeople' }, { t: 'Dirty, dry, untreated sores', icon: 'droplets' },
    { t: 'Drugs missing or too many', icon: 'cfpill' }, { t: 'Bills unpaid, money gone', icon: 'cfpaper' }
  ], say: ['Tap what you see. <b>Talk to the patient alone.</b> “Has anyone hurt you or kept food or pills from you?”', '<b>Suspicion is enough, you don’t need proof.</b> Tell charge nurse, provider, social work. Report to Adult Protective Services as your state requires.', '<b>Report today.</b> Your own legal duty may remain even if you told your boss: know your state. Chart exact words and size of marks. Danger now? Security, 911.'],
    note: 'Illness can look the same, so describe, don’t accuse. Don’t confront the caregiver. Find your state’s office: Eldercare Locator, 1-800-677-1116.' };

  var TP = { ftt: 'Failure to thrive', bar: 'Address barriers to nutritional/fluid adequacy (e.g., chewing/swallowing difficulties, alterations in hunger and thirst, inability to self-feed)', feed: 'feeding and supplementation', mob: 'early mobility', fam: 'Provide patient and family-centered care' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['7. ' + TP.ftt] }, { label: 'Nursing actions', icon: 'check', items: [TP.bar, TP.fam] }, { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.feed, TP.mob] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'The label', plan: [TP.ftt], q: 'Mr. S, 86, comes in with “failure to thrive”. He stopped eating 3 days ago and is newly confused. Temp 96.4°F, HR 104, RR 26, BP 98/56. What should the nurse think of first?',
      options: ['Normal aging for a man of 86', 'An acute illness such as sepsis', 'Poor care in his nursing home', 'Dementia that has become worse'], answer: 1, why: 'A sudden change is an emergency until proven otherwise. Older adults with sepsis may be cold and simply “not eating”. Screen and call now.' },
    { tag: 'Day 2 of feeding', plan: [TP.feed], q: 'Mrs. T hardly ate for two weeks. Tube feeding began yesterday. Phosphate fell from 3.1 to 1.7 mg/dL and she feels weak. What should the nurse do?',
      options: ['Raise the rate, because she needs more calories', 'Recheck phosphate with next week’s routine labs', 'Give her a cup of milk with each of her meals', 'Call for a replacement and a slower feeding rate'], answer: 3, why: 'That is phosphate under 2.0 and a fall of 1.4 in one day: refeeding. Expect IV phosphate, K and Mg checks, thiamine and slower feeding. Low phosphate can stop the breathing muscles.' },
    { tag: 'Alone with him', plan: [TP.fam, TP.ftt], q: 'Mr. U has bruises on both upper arms and looks at his nephew before each answer. The nephew says, “He falls a lot.” What should the nurse do first?',
      options: ['Find a private moment and ask Mr. U', 'Tell the nephew that you will report him today', 'Wait until there is clear proof of abuse', 'Ask the nephew to write down what happened'], answer: 0, why: 'Speak with him alone, chart what you see and hear, and report your suspicion as state law says. Proof is not your job. A confrontation can put him in danger.' },
    { tag: 'Which number?', plan: [TP.bar], q: 'Mrs. W has pneumonia. Which finding tells you most about poor nutrition over the last months?',
      options: ['Albumin of 2.3 g/dL on today’s labs', 'Prealbumin of 9 mg/dL on today’s labs', 'Weight 55 kg, down from 62 in winter', 'Phosphate of 3.4 mg/dL on today’s labs'], answer: 2, why: 'That is 11% of her weight, with muscle loss. Albumin and prealbumin fall with any infection, whatever she ate.' },
    { tag: 'He won’t eat', plan: [TP.bar, TP.feed], q: 'Mr. Y, 81, leaves every tray full. He is alert and passed his swallow screen. His dentures are at home, he eats alone in bed, and he started a new sleeping pill. What should the nurse try first?',
      options: ['Ask for a feeding tube this afternoon', 'Dentures in, chair for meals, pill reviewed', 'Ask for megestrol to raise his appetite', 'Give high-calorie drinks in place of his meals'], answer: 1, why: 'Fix the simple barriers first. Tubes and appetite drugs bring risk, and geriatric guidance advises against routine use.' }
  ];
  D.refs = {
    list: [
      'Robertson RG, Montagnini M. Geriatric failure to thrive. Am Fam Physician. 2004;70(2):343-350.',
      'Tsui C, et al. The diagnosis “failure to thrive” and its impact on the care of hospitalized older adults: a matched case-control study. BMC Geriatr. 2020;20:62. PMC7023702.',
      'Rockwood K, Theou O. Using the Clinical Frailty Scale in allocating scarce health care resources. Can Geriatr J. 2020. PMC7458601.',
      'Muscedere J, et al. The impact of frailty on intensive care unit outcomes: a systematic review and meta-analysis. Intensive Care Med. 2017. PMID 28676896.',
      'Gaddey HL, Holder K. Unintentional weight loss in older adults. Am Fam Physician. 2021;104(1):34-40.',
      'American Geriatrics Society. Choosing Wisely: ten things clinicians and patients should question.',
      'ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract. 2020. PMID 32115791.',
      'Detecting elder abuse and neglect: assessment and intervention. Am Fam Physician. 2014;89(6):453.',
      'Administration for Community Living. Eldercare Locator; Adult Protective Services. acl.gov.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts and abstracts, no source in full. Refeeding and albumin points match our Malnutrition page. Frailty levels: our own words; use the official card at work. Common teaching without a source opened: drug and lab lists, example questions, daily plan. Abuse reporting rules differ by state. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders, your state’s reporting law and your hospital’s policy.'
  };
  window.SHOCK_DATA = D;
})();
