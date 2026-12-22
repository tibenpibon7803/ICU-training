/*
 * Pain — QUICK-format lesson (Multisystem, test plan I.E.14). Page data for ShockUI (exam, quiz) + IcpUI icpick (assets/skills/icp.js)
 * + HaiUI hatabs, hadecide, habundle (assets/multi/hai.js) + ComfortUI cfpath, cfequi, cfposs (assets/multi/comfort.js).
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search extract or summary only, [T] = common teaching, no source opened, [L] = same as a live page here.
 *  No clinical source was read in full, except a short AACN blog about the 2025 update.
 *  SCORES    [L] CPOT 0-8, over 2 = likely pain; BPS 3-12, over 5 = likely pain; vital signs alone are not a pain score: pad-data.js.
 *  PATH      [T] where each drug works, simplified. NSAIDs and acetaminophen also act in other places.
 *  GUIDES    [S] PADIS 2018: acetaminophen added to an opioid, low-dose ketamine after surgery, a nerve drug for nerve pain, no routine IV lidocaine or NSAID as an add-on, massage, cold for procedures; lowest opioid dose before procedures. [F] the 2025 update changed other topics, not pain.
 *  OPIOIDS   [S] equal IV doses: morphine 10 mg = hydromorphone 1.5 mg (older tables) or 2 mg (McPherson 2018) = fentanyl 0.1 or 0.15 mg; switching: cut 25-50%.
 *            [S] start and length: fentanyl 1-2 min, 0.5-1 h; hydromorphone 5-15 min, 3-6 h; morphine 5-10 min, 3-6 h (sources differ). [L] morphine leftovers build up with weak kidneys: ckd-data.js. [T] hydromorphone leftovers too, less.
 *            Script check: 4 mg morphine = 0.6-0.8 mg hydromorphone = 40-60 mcg fentanyl; after a 25-50% cut 0.3-0.6 mg, 20-45 mcg.
 *  TOLERANT  [S] 60 mg or more of oral morphine a day, or an equal dose, for a week or longer (FDA). Hyperalgesia: more drug, more and wider pain (reviews).
 *  POSS      [S] steps S, 1, 2, 3, 4 (Pasero); 3 = too sleepy, cut the dose; 4 = stop, naloxone, call. Own words. [L] naloxone 0.04-0.4 mg IV in small steps: code-data.js. Breath, ETCO2 and SpO2 values on the drawing: our example.
 *  PCA       [S] no proxy, no background drip for a patient new to opioids, SpO2 and capnography (APSF, ISMP extracts).
 *  LIMITS    [S] acetaminophen 4,000 mg in 24 h from all sources (50 kg or more). [L] cirrhosis 2-3 g: hepatic page. [S] ketorolac 5 days at most, 120 mg a day, 60 mg a day if 65 or older, under 50 kg or with moderately raised creatinine; contraindicated in advanced kidney disease and when low volume puts the kidneys at risk (label). The page is stricter: creatinine up = hold and call. [L] hold in AKI and shock: aki-data.js.
 *            [S] gabapentin with an opioid, lung disease or age: slow breathing (FDA 2019). [S] ketamine 0.5 mg/kg, then 1-2 mcg/kg/min in PADIS.
 *  EPIDURAL  [S] new or lasting weakness = possible hematoma: urgent MRI, surgery within 8-12 h. [T] sympathetic block and low BP; anticoagulant timing per protocol.
 *  LAST      [L] signs, lipid 20%, over 70 kg often 100 mL in 2-3 min: toxic-data.js.
 *  PROCEDURE [S] Europain 2014: chest tube removal 5, wound drain removal 4.5, arterial line 4 out of 10 on average.
 * PATIENTS (fictional), quiz only: Mr. M, Mrs. N, Mr. O, Ms. P, Mrs. R.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#multisystem', PAD = '../skills/sedation-pain-delirium.html', TOX = '../multisystem/toxic-exposure.html', CKD = '../renal/ckd.html';
  D.backnav = {
    back: { label: 'Multisystem', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Multisystem', href: LIST }, { label: '14. Pain' }],
    end: 'Done with pain?',
    next: { pre: 'Next', label: 'Failure to thrive', href: 'failure-to-thrive.html' },
    endLinks: [{ label: 'Skill: Sedation, pain and delirium', href: PAD, icon: 'hamoon' }]
  };
  D.page = {
    title: 'Pain',
    lead: 'Ask first. Block it in more than one place.',
    eyebrow: 'CCRN test plan · Multisystem 14',
    format: { type: 'quick', min: 10 },
    hero: ['#4a1230', '#a3324b', '#ffb199'],
    chips: ['Ask, treat, ask again', 'Mix it'],
    sections: [
      { id: 'path', nav: 'Pain path', title: 'Key picture: from skin to brain', components: ['cfpath'] },
      { id: 'type', nav: 'Which pain?', title: 'Which pain is it?', components: ['hatabs@yTabs', 'icpick@types', 'hadecide'] },
      { id: 'mix', nav: 'Mix', title: 'Mix the tools', components: ['hatabs@mTabs', 'habundle', 'icpick@tools'] },
      { id: 'opioid', nav: 'IV opioids', title: 'IV opioids, safely', components: ['hatabs@oTabs', 'cfposs', 'cfequi', 'icpick@pca'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  D.cfpath = { start: 'Red line = pain. <b>Tap a drug to see where it blocks.</b> Try three.', drugs: [
    { label: 'NSAID', icon: 'cfpill', at: [0], text: '<b>Skin:</b> less swelling, less alarm. Hard on kidneys, stomach, platelets.' },
    { label: 'Nerve block', icon: 'syringe', at: [1], text: '<b>Nerve:</b> the wire is cut for hours.' },
    { label: 'Gabapentin', icon: 'cfnerve', at: [2], text: '<b>Spinal cord:</b> calms over-active nerves. For burning, shooting pain. Can make him sleepy.' },
    { label: 'Epidural', icon: 'cfpump', at: [2], text: '<b>Spinal cord:</b> numbs a belt of the body. Watch BP and leg strength.' },
    { label: 'Ketamine', icon: 'syringe', at: [2, 3], text: '<b>Cord and brain:</b> turns the volume down. Low dose, next to an opioid.' },
    { label: 'Opioid', icon: 'syringe', at: [2, 3], text: '<b>Cord and brain:</b> strong. But it also slows breathing and the bowel.' },
    { label: 'Acetaminophen', at: [3], text: '<b>Mostly brain:</b> a mild base for almost everyone.' },
    { label: 'Cold, splint', icon: 'snow', at: [0], text: '<b>Skin:</b> cold pack, pillow on the ribs, new position. Free and fast.' },
    { label: 'Music, touch', icon: 'heart', at: [3], text: '<b>Brain:</b> fear and noise turn pain up. Massage, music, a calm voice turn it down.' }
  ], note: 'Simplified: many drugs work in more than one place.' };

  D.yTabs = { tabs: [{ label: 'Six kinds', icon: 'cfnerve', show: ['icpick@types'] }, { label: 'How to score', icon: 'face', show: ['hadecide'] }] };
  D.types = { cols: 3, items: [
    { label: 'Body', icon: 'cube', sev: 'severe', rows: [['cftalk', 'Sounds like', '“sharp”, “aching”. He can point to it.'], ['eye', 'Seen in', 'cut, rib fracture, chest tube.'], ['cfpill', 'Works', 'acetaminophen, NSAID if safe, block, opioid.', 'do']] },
    { label: 'Organ', icon: 'gi', sev: 'severe', rows: [['cftalk', 'Sounds like', '“deep”, “cramping”, “squeezing”. Hard to point to. May show up elsewhere: heart in the arm.'], ['warn', 'Think', '<b>new organ pain: find the cause</b> while you treat.', 'do']] },
    { label: 'Nerve', icon: 'cfnerve', sev: 'critical', rows: [['cftalk', 'Sounds like', '“burning”, “electric”. A light sheet hurts.'], ['eye', 'Seen in', 'shingles, diabetes, Guillain-Barré, amputation.'], ['cfpill', 'Works', 'gabapentin or pregabalin + opioid. Opioid alone does little.', 'do']] },
    { label: 'New or old?', icon: 'clock', sev: 'moderate', rows: [['clock', 'Acute', 'a warning. Fades as he heals.'], ['clock', 'Chronic', 'over 3 months. HR and BP may be normal. <b>Still real.</b>'], ['cftalk', 'Ask', '“What do you take at home?” Keep the base going, per order.', 'do']] },
    { label: 'Tolerant', icon: 'cfpill', sev: 'moderate', rows: [['info', 'Is', 'the body is used to it: about <b>60 mg oral morphine a day for a week</b> or more.'], ['syringe', 'So', 'home dose <b>plus</b> extra for the new pain. That is not “drug seeking”.', 'do'], ['warn', 'After a break', 'tolerance fades. The old dose can stop his breathing.']] },
    { label: 'More = worse', icon: 'warn', sev: 'critical', rows: [['warn', 'Clue', '<b>dose goes up, pain goes up and spreads.</b> Opioid hyperalgesia.'], ['phone', 'Do', 'call. Rule out a new problem. Often less opioid, another opioid, or ketamine.', 'do']] }
  ] };
  D.hadecide = { title: 'How do you score it?', opts: [{ id: 's', label: 'Ask him', icon: 'cftalk' }, { id: 'c', label: 'CPOT or BPS', icon: 'face' }, { id: 't', label: 'Can’t score', icon: 'cfban' }], items: [
    { cue: 'On a ventilator, awake, nods yes and no.', ans: 's', why: '<b>Self-report wins,</b> tube or not. Point to a 0–10 board.' },
    { cue: 'Sedated, can’t answer. Frowns and grabs when you turn him.', ans: 'c', why: 'CPOT <b>over 2</b> or BPS <b>over 5</b> = likely pain. <a href="' + PAD + '#pain">Practice CPOT</a>' },
    { cue: 'On a paralytic drip. HR went from 80 to 128.', ans: 't', why: 'He can’t frown or move. <b>Assume pain:</b> treat before procedures, keep opioid and sedation running, look for other causes.' },
    { cue: 'Dementia, says “fine”, holds his hip, moans.', ans: 'c', why: 'Ask, <b>and watch.</b> His body says no. Ask family how he shows pain.' },
    { cue: 'BP 118/70, HR 76. He says 8 out of 10.', ans: 's', why: '<b>Believe him.</b> Vital signs are a reason to look, not a pain score.' }
  ], done: '<b>Ask. Can’t? Watch. Treat. Score again:</b> IV drug 15–30 minutes, pill about an hour.' };

  D.mTabs = { tabs: [{ label: 'Build the mix', icon: 'target', show: ['habundle'] }, { label: 'Tool cards', icon: 'list', show: ['icpick@tools'] }] };
  D.habundle = { sets: [
    { label: 'Broken ribs', icon: 'lungs', title: '68, four ribs, afraid to cough', items: [
      { t: 'Acetaminophen on a schedule', ok: 1, why: '<b>A steady base,</b> not only when he asks.' },
      { t: 'Ask about a nerve block or epidural', ok: 1, why: '<b>Often the best helper for ribs:</b> he can breathe deep and cough.' },
      { t: 'Small opioid dose before turns', ok: 1, why: '<b>Ahead of the pain,</b> not after it.' },
      { t: 'Pillow on the ribs, cold pack', ok: 1, why: 'Hold the pillow tight when he coughs.' },
      { t: 'Fentanyl patch today', why: 'Slow and strong. Only for people already used to opioids. Not for new pain.' },
      { t: 'Ketorolac until he goes home', why: '<b>5 days at most,</b> and less at 68. Check kidneys and bleeding first.' }], done: '<b>He coughs. That prevents pneumonia.</b>' },
    { label: 'Weak kidneys', icon: 'kidney', title: 'Belly surgery, creatinine 3.4', items: [
      { t: 'Acetaminophen, count every source', ok: 1, why: 'Safe base for most kidneys. <b>Add up all of it:</b> IV, pills, combo pills.' },
      { t: 'Fentanyl, small doses', ok: 1, why: '<b>No toxic leftovers</b> that wait for the kidney.' },
      { t: 'Numbing block of the belly wall', ok: 1, why: 'Works where it hurts. Nothing for the kidney to clear.' },
      { t: 'Ask about low-dose ketamine', ok: 1, why: 'Less opioid needed after surgery. Per order.' },
      { t: 'Morphine drip', why: 'Its leftovers build up: <b>sleepy, twitching, slow breathing.</b> <a href="' + CKD + '">CKD</a>' },
      { t: 'Ketorolac', why: 'It can finish off a weak kidney.' }], done: '<b>Comfort without a hidden pile-up.</b>' },
    { label: 'Burning legs', icon: 'cfnerve', title: 'Guillain-Barré, on a ventilator', items: [
      { t: 'Gabapentin by tube', ok: 1, why: '<b>For nerve pain.</b> Dose by kidney function. Watch sleepiness.' },
      { t: 'Opioid too, lowest dose that works', ok: 1, why: 'The guideline pairs it with the nerve drug.' },
      { t: 'Sheet cradle, turn often', ok: 1, why: 'A sheet can feel like fire.' },
      { t: 'Yes/no board, ask every time', ok: 1, why: 'His mind is clear. <b>Ask him,</b> even if his face can’t move.' },
      { t: 'More opioid only, until it stops', why: 'Nerve pain answers poorly to opioid alone. You get sleep, not relief.' },
      { t: 'Wait until he can speak', why: 'That may take weeks.' }], done: '<b>Right drug for the right kind.</b>' }
  ] };

  D.oTabs = { tabs: [{ label: 'Too sleepy?', icon: 'hamoon', show: ['cfposs'] }, { label: 'Compare', icon: 'cfscale', show: ['cfequi'] }, { label: 'PCA', icon: 'cfpump', show: ['icpick@pca'] }] };
  D.cfposs = { start: 3, items: [
    { k: 'S', label: 'Asleep, easy to wake', sev: 'normal', eyes: 'closed', vals: [14, 40, 97], rows: [['check', 'OK', 'wake him to be sure. Normal sleep looks the same from the door.', 'do']] },
    { k: '1', label: 'Awake, alert', sev: 'normal', eyes: 'open', vals: [16, 38, 97], rows: [['check', 'OK', 'a dose is fine if he has pain.', 'do']] },
    { k: '2', label: 'A bit drowsy', sev: 'normal', eyes: 'half', vals: [13, 42, 97], rows: [['eye', 'OK, but watch', 'finishes his sentences. Look again after each dose.', 'do']] },
    { k: '3', label: 'Nods off as he talks', sev: 'severe', eyes: 'slit', vals: [10, 54, 96], rows: [['cfban', 'Stop here', '<b>no more opioid now, even if he says “9 out of 10”.</b> Stay, stimulate, call for a lower dose.', 'nv'], ['warn', 'See it?', 'CO₂ is up. SpO₂ still looks fine.']] },
    { k: '4', label: 'Hard to wake', sev: 'critical', eyes: 'out', vals: [6, 72, 88], rows: [['bolt', 'Now', '<b>stop opioid, open airway, bag, rapid response.</b> Naloxone 0.04–0.4 mg IV in small steps, per protocol.', 'do'], ['clock', 'Then', 'it wears off before the opioid does. Watch for hours.']] }
  ], note: 'Idea of the Pasero opioid sedation scale (POSS), our words. Numbers are an example. Extra risk: sleep apnea, age, benzodiazepine, gabapentin.' };
  D.cfequi = { min: 2, max: 10, start: 4, cut: [.25, .5], rows: [
    { name: 'Morphine', per: [1, 1], unit: 'mg', dec: 0, on: '5–10 min', last: '3–6 h', kid: ['critical', 'avoid'] },
    { name: 'Hydro|morphone', per: [.15, .2], unit: 'mg', dec: 2, on: '5–15 min', last: '3–6 h', kid: ['moderate', 'careful'] },
    { name: 'Fentanyl', per: [10, 15], unit: 'mcg', dec: 0, on: '1–2 min', last: '½–1 h', kid: ['normal', 'better'] }
  ], text: 'Kidneys = if they are weak. <b>Hydromorphone is 5–7 times stronger, mg for mg.</b> Mixing up the two can stop a patient’s breathing.', cutText: '<b>25–50% less</b> on a switch: he is less used to the new drug. Then titrate. Order and pharmacist decide.', note: 'Tables differ, so you see a range. For understanding, not for converting a dose alone. Long fentanyl drips last much longer.' };
  D.pca = { cols: 2, items: [
    { label: 'Who presses?', icon: 'hand', sev: 'critical', rows: [['hand', 'Only him', '<b>too sleepy to press = too sleepy for more.</b> That is the safety lock.'], ['cfban', 'No proxy', 'not family, not you. Teach visitors, put up a sign.', 'nv']] },
    { label: 'Set up', icon: 'cfpump', sev: 'severe', rows: [['cfpeople', 'Two nurses', 'drug, <b>concentration,</b> dose, lockout, limit.', 'do'], ['warn', 'New to opioids?', 'usually no background drip.']] },
    { label: 'Watch', icon: 'waves', sev: 'info', rows: [['waves', 'Capnography', 'sees trouble first. SpO₂ is late, above all on oxygen.'], ['face', 'Each check', 'pain <b>and</b> sleepiness <b>and</b> breaths, counted.', 'do']] },
    { label: 'Not for him?', icon: 'x', sev: 'moderate', rows: [['x', 'If', 'confused, can’t press, can’t understand.'], ['clock', 'Then', 'nurse-given doses on time.', 'do']] }
  ] };

  D.tools = { cols: 3, items: [
    { label: 'Before it hurts', icon: 'clock', sev: 'severe', rows: [['warn', 'Worst', 'chest tube out, drain out, arterial line.'], ['clock', 'Do', 'dose first, <b>wait for the peak</b> (fentanyl minutes, morphine up to 20), then start. Cold pack before a chest tube comes out.', 'do'], ['cftalk', 'Say', '“Tell me to stop and I stop.”']] },
    { label: 'Acetaminophen', sev: 'moderate', rows: [['warn', 'Limit', '<b>4 g in 24 hours, all sources.</b> Many hospitals use 3 g. Cirrhosis: 2–3 g.'], ['info', 'IV form', 'can drop the BP.']] },
    { label: 'NSAID', icon: 'cfpill', sev: 'severe', rows: [['cfban', 'Not with', 'weak kidneys, low volume or shock, bleeding, stomach ulcer, heart surgery (CABG).', 'nv'], ['clock', 'Ketorolac', '<b>5 days at most.</b> Lower dose at 65+ or under 50 kg. Creatinine up? Hold it and call. In the ICU: not routine.']] },
    { label: 'Ketamine', icon: 'syringe', sev: 'moderate', rows: [['syringe', 'Low dose', 'next to an opioid, mostly after surgery. Breathing usually stays.'], ['eye', 'Watch', 'strange dreams, seeing things, drool, BP up. Calm room.', 'do']] },
    { label: 'Gabapentin', icon: 'cfnerve', sev: 'moderate', rows: [['kidney', 'Kidneys', 'lower dose, or it builds up.'], ['warn', 'With opioid', 'or in lung disease or old age: <b>can slow breathing.</b> Don’t stop it suddenly.']] },
    { label: 'Epidural', icon: 'cfpump', sev: 'critical', rows: [['drop', 'BP falls', 'lie flat, call, fluid or pressor per order.'], ['legs', 'Legs', '<b>new weakness or numbness that won’t fade: call now.</b> Blood by the cord. MRI, surgery within hours.', 'do'], ['cfban', 'Blood thinner', 'never give or pull the catheter without checking the timing.', 'nv']] },
    { label: 'Nerve block', icon: 'syringe', sev: 'critical', rows: [['warn', 'Toxic (LAST)', '<b>numb mouth, ringing ears, metal taste,</b> then seizure, arrest.'], ['bolt', 'Do', 'stop the pump, call, get lipid 20%. <a href="' + TOX + '">Steps</a>', 'do'], ['cfshield', 'Protect', 'the numb arm or leg. He can’t feel pressure.']] },
    { label: 'No drug', icon: 'heart', sev: 'info', rows: [['heart', 'Try', 'massage, music, cold, new position, glasses, sleep. <b>Next to drugs, not instead.</b>', 'do']] },
    { label: 'Guideline', icon: 'book', sev: 'info', rows: [['book', '2018', 'assess first, treat pain before sedation, use a mix.'], ['book', '2025', 'update on sedation, delirium, moving and sleep. <b>Pain advice unchanged.</b>']] }
  ] };

  var TP = { pain: 'Pain', ass: 'Conduct pain assessments', ev: 'Evaluate patient’s response to interventions', cap: 'capnography (ETCO2)', non: 'complementary alternative medicine and/or non-pharmacologic interventions', med: 'medications (e.g., safe administration, monitoring, polypharmacy)', pro: 'procedural care' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'pulse', items: ['14. ' + TP.pain] }, { label: 'Nursing actions', icon: 'check', items: [TP.ass, TP.ev] }, { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.cap, TP.non, TP.med, TP.pro] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Score it', plan: [TP.ass], q: 'Mr. M is on a ventilator, lightly sedated and can’t answer. CPOT is 5 when he is turned and 1 at rest. HR is 84 and BP 122/70. What does this mean?',
      options: ['He has no pain, because HR and BP are normal', 'He needs deeper sedation around the clock', 'Turning hurts: give a dose before the next turn', 'The CPOT score does not work on a ventilator'], answer: 2, why: 'CPOT over 2 means likely pain, whatever the vital signs say. Treat before the thing that hurts.' },
    { tag: 'So sleepy', plan: [TP.med, TP.cap], q: 'Mrs. N, on a morphine PCA, falls asleep in the middle of a sentence. She says her pain is 8. Breaths 10, ETCO₂ 54, SpO₂ 97% on 2 L. What should the nurse do first?',
      options: ['Stop the PCA, stay with her and call', 'Press the button once for her, then watch', 'Let her sleep, since SpO₂ is normal', 'Add a small lorazepam dose so she relaxes'], answer: 0, why: 'Nodding off while talking comes before breathing stops, and her CO₂ is already up. Oxygen hides it on SpO₂.' },
    { tag: 'The switch', plan: [TP.med], q: 'Mr. O gets morphine 4 mg IV with fair relief. Creatinine is now 3.8. The new order reads “hydromorphone 4 mg IV”. What should the nurse do?',
      options: ['Give it, since the two doses are the same', 'Give half of it and chart the rest as wasted', 'Give it slowly over at least 10 minutes', 'Hold it and call: that is far too strong'], answer: 3, why: 'Morphine 4 mg equals about 0.6–0.8 mg hydromorphone. 4 mg is five times too much or more. Call the prescriber and pharmacist.' },
    { tag: 'Epidural', plan: [TP.pain, TP.ev], q: 'Ms. P has a chest epidural with ropivacaine and fentanyl. At 08:00 she lifted both legs. At 11:00 she can’t lift them and her back hurts. What should the nurse do?',
      options: ['Raise the epidural rate to treat the back pain', 'Call the pain team or anesthesia right now', 'Check her legs again at the end of the shift', 'Pull the epidural catheter out, then call'], answer: 1, why: 'New weakness and back pain can be blood pressing on the cord. Hours decide if she walks. Expect the pump off and an urgent MRI. Removal needs an order.' },
    { tag: 'Burning', plan: [TP.pain, TP.med], q: 'Mrs. R says her foot burns “like electricity”, and even the sheet hurts. Two extra fentanyl doses made her drowsy but did not help. Which idea should the nurse bring to rounds?',
      options: ['A drug for nerve pain, such as gabapentin', 'A higher fentanyl rate through the whole night', 'Ketorolac for at least the next ten days', 'A propofol drip so that she can sleep well'], answer: 0, why: 'Burning and pain from light touch point to nerve pain. Add a nerve drug, dosed for her kidneys, and watch how sleepy she is.' }
  ];
  D.refs = {
    list: [
      'Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873. doi:10.1097/CCM.0000000000003299.',
      'Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2025;53(3):e711-e727.',
      'Puntillo KA, et al. Determinants of procedural pain intensity in the intensive care unit: the Europain study. Am J Respir Crit Care Med. 2014;189(1):39-47. PMID 24262016.',
      'McPherson ML. Demystifying Opioid Conversion Calculations. 2nd ed. ASHP; 2018. (Equal doses as quoted in open summaries.)',
      'Pasero C. Assessment of sedation during opioid administration for pain management; Pasero opioid-induced sedation scale. (Summaries.)',
      'Anesthesia Patient Safety Foundation; Institute for Safe Medication Practices. PCA monitoring and PCA by proxy.',
      'Schwenk ES, et al. Consensus guidelines on the use of intravenous ketamine infusions for acute pain management. Reg Anesth Pain Med. 2018. PMID 29870457.',
      'US Food and Drug Administration. Serious breathing problems with gabapentin and pregabalin. Drug Safety Communication. December 2019.',
      'US prescribing information: ketorolac injection; acetaminophen injection.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: search extracts, abstracts and labels in part; no guideline in full. Sources differ on equal doses (hydromorphone 1.5 or 2 mg, fentanyl 100 or 150 mcg for 10 mg IV morphine) and on how fast and how long each opioid works. The ketorolac label allows a lower dose when creatinine is moderately raised; here we say hold it and call, like our AKI page. CPOT, BPS, naloxone and local anesthetic numbers match our other pages. Common teaching without a source opened: the pain path, the word clues, the 3 g acetaminophen limit in many hospitals, times for scoring again, epidural BP steps. The 2023 book is listed for further reading; it was not opened for this page.',
    disclaimer: 'For education only. Patients are fictional. Follow provider orders and your hospital’s pain, PCA and epidural policies.'
  };
  window.SHOCK_DATA = D;
})();
