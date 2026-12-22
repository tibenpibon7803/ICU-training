/*
 * Abdominal assessment — a supporting nursing SKILL page (not a numbered test-plan item itself). Page data for ShockUI
 * (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags, case) +
 * AbdUI (assets/skills/abdomen.js: aborder, abmap, ablook, ablisten, abfeel, abcolor, abgame).
 * Audience: bedside ICU nurses. Goal: a fast, gentle belly check and the right call.
 *
 * NUMBERS AND THEIR SOURCE   [F] = full text read   [S] = search summary / abstract only   [T] = common teaching, no source opened
 *   BOWEL SOUNDS. Breum 2015 (PMC4566372): 98 patients with suspected blockage, 53 doctors, recordings of 25 seconds: median sensitivity 0.42
 *     (range 0.19-0.64), specificity 0.78; called abnormal in 26% with and 23% without blockage (P = 0.08); median kappa 0.29; authors: do not
 *     base decisions in possible blockage on bowel sounds. Drawn as "about 4 of 10"; bars: 42% (sensitivity) and 22% (100 - specificity 78%).
 *     The 26% / 23% pair is a different statistic and is not shown ............................................................................. [F]
 *     Felder 2014: 41 physicians, 177 volunteers; low sensitivity, agreement 54%, "not useful" ............................................... [S]
 *     No study found that tests bowel sounds as an ICU decision tool. Reintam Blaser 2015: belly symptoms in about half of ICU patients ....... [S]
 *     Counter-view: one ICU narrative review and a 1998 agreement study are more positive (page: "sources differ") .......................... [S]
 *     Tube feeding: bowel sounds not needed to start (ASPEN pathway citing the 2016 guideline; Tatsumi 2019) .................................. [S]
 *     Normal about 5-30 or 5-35 a minute; "absent" only after 2, 3 or 5 minutes, by source (nursing texts, StatPearls NBK459220) .............. [S]
 *   ORDER look, listen, percuss, feel: StatPearls NBK459220, nursing texts. Reason (touching may change sounds) is textbook opinion; no trial found [S]
 *     Painful spot last, knees bent ............................................................................................................ [S]
 *   REBOUND: cough or light tap as gentler tests; accuracy differs between studies (1996 appendicitis study) .................................. [S]
 *   ANEURYSM. Lederle and Simel 1999: palpation appears safe, no rupture from it reported, and it cannot rule an aneurysm out; nursing texts:
 *     do not palpate when a bruit is heard. Page: no deep pressing, call; the disagreement is stated .......................................... [S]
 *     Enlarged spleen, no deep palpation ....................................................................................................... [T]
 *   FLANK / NAVEL BRUISE: about 1% each in pancreatitis (770 patients, 9 and 9 cases); neither sensitive nor specific; takes 24-48 h ........... [S]
 *   REFERRED PAIN: gallbladder / liver to right shoulder or shoulder blade, spleen to left shoulder, pancreas to the back ...................... [S]
 *     Other routes (stone to groin, appendix starts at the navel, aneurysm to back) ............................................................ [T]
 *   MESENTERIC ISCHEMIA: severe pain with a soft belly early; peritonitis = late, dead bowel likely; early CT angiography (WSES 2022 / 2017) ... [S]
 *   STOOL / NG: black stool from about 100-200 mL of upper blood; coffee ground = slow or stopped; red or maroon stool can be a fast upper bleed;
 *     iron and bismuth turn stool black (MSD / Merck Manual) ................................................................................... [S]
 *     Feculent output = low blockage, clay stool = no bile, drain colors ....................................................................... [T]
 *     Normal lactate does not rule it out (Intensive Care Med 2024 review and others) .......................................................... [S]
 *   OPEN WOUND WITH BOWEL: wet sterile saline dressing, surgical emergency (StatPearls); low Fowler (head at most
 *     about 20 degrees up), knees bent (American Nurse, nursing texts) [S]; NPO [T]
 *   STOMA: pink to red and moist; dusky, purple, brown, black, dry = poor blood flow, most often in the first 24 h; report now ................. [S]
 *     Check every 4 h early after surgery: one teaching source ................................................................................. [S]
 *   ABDOMINAL COMPARTMENT SYNDROME: above 20 mmHg with new organ failure: live lesson abdominal-compartment-syndrome.html ....................... [F there]
 *   SEDATED PATIENT: standard pain tools needed; grimace, HR, ventilator fighting ............................................................... [S/T]
 *     Steroids and sedation can hide a hard belly ............................................................................................... [T]
 *   Call-now / call-soon / watch lines are our own teaching thresholds: the page tells the reader to follow the unit's call criteria.
 *
 * PATIENTS (fictional). Case: Mr. V, 64, he, COPD, ventilator, methylprednisolone, light sedation, tube feeding. MAP is computed by the page:
 *   128/70 -> 89, 118/66 -> 83, 114/62 -> 79, 104/58 -> 73, 92/50 -> 64, 84/46 -> 59, 98/56 -> 70.
 * Test-plan wording in D.exam is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026, as in assets/site/curriculum.js.
 */
(function () {
  'use strict';
  var D = {};
  var ACS = '../gastrointestinal/abdominal-compartment-syndrome.html', SBAR = 'sbar-handoff.html';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Abdominal assessment' }],
    end: 'Done with the abdominal assessment?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Next: Acute abdominal trauma', href: '../gastrointestinal/acute-abdominal-trauma.html', icon: 'car' },
      { label: 'Related: Abdominal compartment syndrome', href: ACS, icon: 'gauge' },
      { label: 'Related: SBAR and speaking up', href: SBAR, icon: 'phone' }
    ]
  };

  D.page = {
    title: 'Abdominal Assessment',
    lead: 'Look, listen, tap, feel. Then decide: is this belly an emergency?',
    eyebrow: 'Gastrointestinal · Skill',
    format: { type: 'skill', label: 'Skill', min: 15 },
    hero: ['#2b1408', '#7a3413', '#d9743a'],
    chips: ['Hands last', 'Hard belly = call now', 'Bowel sounds never rule it out'],
    sections: [
      { id: 'map', nav: 'Order + map', title: 'The order and the map', components: ['aborder', 'abmap'] },
      { id: 'look', nav: 'Look', title: 'Look', sub: 'Light on, gown up, sheet to the hips. Tap a picture.', components: ['ablook'] },
      { id: 'listen', nav: 'Listen', title: 'Listen', sub: 'One minute of bowel sounds, drawn. No audio needed.', components: ['ablisten'] },
      { id: 'feel', nav: 'Feel', title: 'Feel', sub: 'Warm hand, flat fingers, knees bent. Watch the face, not your hand.', components: ['abfeel', 'points@gentle'] },
      { id: 'colors', nav: 'Colors', title: 'Read the color', sub: 'Tube, stool, drain, stoma.', components: ['abcolor'] },
      { id: 'game', nav: 'Emergency?', title: 'Is this belly an emergency?', sub: 'Six patients. You decide how fast to call.', components: ['abgame'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags, and what to say', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Case', title: 'Mini case: he cannot tell you', sub: 'Five decisions.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) order + map ---------- */
  D.aborder = {
    ask: 'Put the steps in order',
    items: [
      { id: 'look', label: 'Look', icon: 'eye', why: 'Free, painless, and it shows the most.', no: 'Start with your eyes. Nothing hurts yet.' },
      { id: 'listen', label: 'Listen', icon: 'steth', why: 'Before any touching: pressing may change the sounds.', no: 'Touch can wait. Your stethoscope comes before your hands.' },
      { id: 'tap', label: 'Tap', icon: 'abpercuss', why: 'Percuss lightly. Drum sound = gas. Dull = fluid, organ or full bladder.', no: 'Tapping moves the belly too. One step comes before it.' },
      { id: 'feel', label: 'Feel', icon: 'hand', why: 'Light first, <b>painful spot last</b>.', no: 'Hands come last. Once it hurts, the belly tightens and you learn less.' }
    ],
    done: 'Ask “where does it hurt?” and go there last. After pain, the whole belly tightens.'
  };
  D.abmap = {
    tabs: ['4 quarters', '9 areas'],
    start: ['ruq', 'r2'],
    sets: [[
      { id: 'ruq', label: 'Right upper', organs: ['liver', 'gb', 'kidR'], under: 'Liver, gallbladder, right kidney, first part of the bowel', think: 'Gallbladder, liver, ulcer. A right lung pneumonia can hurt here too.', ref: ['rsho', 'rscap'], refText: 'right shoulder and <b>right shoulder blade</b>.' },
      { id: 'luq', label: 'Left upper', organs: ['stomach', 'spleen', 'pancreas', 'kidL'], under: 'Stomach, spleen, pancreas tail, left kidney', think: '<b>Spleen bleed</b>, pancreatitis, ulcer. Heart attack too: get an EKG.', ref: ['lsho', 'back'], refText: '<b>left shoulder</b> (spleen), straight to the back (pancreas).' },
      { id: 'rlq', label: 'Right lower', organs: ['append', 'colon', 'bowel'], under: 'Appendix, start of the colon, right ovary', think: 'Appendix, ovary or tubal pregnancy, hernia, kidney stone.', ref: ['navel', 'groinR'], refText: 'appendix pain often <b>starts at the navel</b>. A stone goes to the groin.' },
      { id: 'llq', label: 'Left lower', organs: ['colon', 'bowel'], under: 'Last part of the colon, left ovary', think: 'Diverticulitis, hard stool, poor blood flow to the colon, ovary.', ref: ['groinL', 'lowback'], refText: 'lower back or left groin.' }
    ], [
      { id: 'r1', label: 'Right, under the ribs', organs: ['liver', 'gb'], under: 'Liver, gallbladder', think: 'Gallbladder, liver swelling, right lung base.', ref: ['rsho', 'rscap'], refText: 'right shoulder and shoulder blade.' },
      { id: 'r2', label: 'Upper middle', organs: ['stomach', 'pancreas', 'aorta'], under: 'Stomach, pancreas, aorta', think: 'Ulcer, pancreatitis, aorta, <b>heart attack: get an EKG</b>.', ref: ['back', 'chest'], refText: 'straight <b>through to the back</b> (pancreas, aorta).' },
      { id: 'r3', label: 'Left, under the ribs', organs: ['spleen', 'stomach'], under: 'Spleen, stomach', think: 'Spleen bleed, left lung base.', ref: ['lsho'], refText: '<b>left shoulder</b>.' },
      { id: 'r4', label: 'Right side', organs: ['kidR', 'colon'], under: 'Right kidney, colon', think: 'Kidney infection or stone.', ref: ['flankR', 'groinR'], refText: 'right flank and groin.' },
      { id: 'r5', label: 'Around the navel', organs: ['bowel', 'aorta'], under: 'Small bowel, aorta', think: 'Early appendix, blocked bowel, <b>bowel without blood</b>, aorta.', ref: ['back'], refText: 'the back. <b>Tearing back pain + low BP: think aorta.</b>' },
      { id: 'r6', label: 'Left side', organs: ['kidL', 'colon'], under: 'Left kidney, colon', think: 'Kidney infection or stone.', ref: ['flankL', 'groinL'], refText: 'left flank and groin.' },
      { id: 'r7', label: 'Right groin area', organs: ['append', 'colon'], under: 'Appendix, start of the colon', think: 'Appendix, ovary, hernia.', ref: ['navel'], refText: 'may start at the navel, then move here.' },
      { id: 'r8', label: 'Above the pubic bone', organs: ['bladder'], under: 'Bladder, uterus', think: '<b>Full bladder: scan it.</b> Kinked catheter? Infection, pelvis.', ref: ['lowback', 'low'], refText: 'lower back.' },
      { id: 'r9', label: 'Left groin area', organs: ['colon'], under: 'Last part of the colon', think: 'Diverticulitis, hard stool, ovary, hernia.', ref: ['groinL', 'lowback'], refText: 'left groin or lower back.' }
    ]]
  };

  /* ---------- 2) look ---------- */
  D.ablook = {
    items: [
      { pic: 'dist', label: 'Swollen', sev: 'severe', text: 'Gas, fluid, stool or <b>blood</b>. New and tight is the worry.', do: 'Compare with yesterday. Tight + low urine + high vent pressures: <a href="' + ACS + '">compartment syndrome</a>?' },
      { pic: 'scar', label: 'Scars', sev: 'info', text: 'Old surgery can leave bands inside. They can block the bowel.', do: 'Ask what was done. Vomiting + scars + swollen: think blockage.' },
      { pic: 'open', label: 'Wound opens', sev: 'critical', text: 'A sudden gush of pink fluid can come first. Then bowel may show.', do: 'Call now. <b>Cover with sterile gauze wet with saline.</b> Never push it back. Head of the bed only a little up, knees bent, NPO.' },
      { pic: 'navel', label: 'Navel bruise', sev: 'critical', text: 'Blue around the navel: blood may be inside the belly. Rare and late (a day or two).', do: 'Call. Check BP, HR, Hgb. <b>No bruise does not mean no bleed.</b>' },
      { pic: 'flank', label: 'Flank bruise', sev: 'critical', text: 'Blood may sit <b>behind</b> the belly: after a groin stick, on blood thinners, bad pancreatitis.', do: 'Roll and look at the back. Outline it, call, ask about anticoagulants.' },
      { pic: 'veins', label: 'Big veins', sev: 'moderate', text: 'Blood finds a way around a sick liver.', do: 'Think varices: black stool or red vomit is an emergency. Check fluid in the belly, mind, platelets.' },
      { pic: 'hernia', label: 'Bulge', sev: 'moderate', text: 'Bowel through a weak spot. Fine if soft and it goes back.', do: '<b>Hard, red, painful or stuck: call now.</b> Do not force it back.' },
      { pic: 'pulse', label: 'Beating lump', sev: 'critical', text: 'A wide, beating lump: possible aortic aneurysm. A thin person may show a normal beat.', do: '<b>Hands off.</b> With back pain or low BP, call now.' },
      { pic: 'drain', label: 'Drain', sev: 'info', text: 'Where is it, what color, how much, is it still working?', do: 'Sudden red, sudden stop, or bile: call. See the colors below.' }
    ]
  };

  /* ---------- 3) listen ---------- */
  D.ablisten = {
    items: [
      { id: 'normal', label: 'Normal', text: '<b>Soft clicks and gurgles, not regular.</b> About 5 to 30 a minute.', do: 'Good to chart. It does <b>not</b> clear a painful belly.' },
      { id: 'hyper', label: 'Very busy', text: '<b>Loud, nonstop.</b> Diarrhea, blood in the gut, laxatives, or an early blockage.', do: 'Look at the stool. Cramps + vomiting + swelling: call.' },
      { id: 'high', label: 'High, tinkling', text: '<b>Rushes of high, thin sounds</b>, often with a cramp. Classic for a blockage, but often missing.', do: 'Swollen or vomiting? Stop tube feeding per policy and call.' },
      { id: 'none', label: 'Silent', text: '<b>Nothing.</b> Slow bowel after surgery or opioids, or a very sick belly.', do: 'Books say listen 2 to 5 minutes. <b>In pain or unstable? Skip that and call.</b>' }
    ],
    proof: {
      title: 'How good is listening?', caught: 4,
      line: '<b>Doctors heard “abnormal” in only about 4 of 10 real blockages.</b>',
      a: { label: 'Blocked: called abnormal', v: 42 }, b: { label: 'Not blocked: called abnormal', v: 22 },
      note: 'Recordings of 98 patients, 53 doctors, middle values (Breum 2015). Not an ICU study: we found none that tests this in the ICU, and opinions differ. <b>Chart the sounds. Decide on pain, belly, vitals and output.</b> You don’t need bowel sounds to start tube feeding.'
    },
    bruit: '<b>NG on suction?</b> Pause it while you listen, then turn it back on. <b>A whoosh with each heartbeat</b> is a bruit: a narrow or wide artery. New? Report it, and don’t press there.'
  };

  /* ---------- 4) feel ---------- */
  D.abfeel = {
    items: [
      { id: 'soft', label: 'Soft', sev: 'normal', text: 'Your fingers sink in. The face stays calm.', do: 'Reassuring, but not proof. <b>Terrible pain + soft belly = think bowel without blood. Call now.</b>' },
      { id: 'tender', label: 'Tender', sev: 'moderate', text: 'It hurts where you press.', do: 'Name the spot. Pain score. Recheck soon, and call if new or growing.' },
      { id: 'guard', label: 'Guarding', sev: 'severe', text: 'The muscle tightens <b>when you touch</b>. It can be cold hands or fear.', do: 'Warm hands, slow breath, knees bent, try again. <b>Still tight: call.</b>' },
      { id: 'rigid', label: 'Rigid', sev: 'critical', text: '<b>Hard like a board, all the time.</b> The patient lies very still.', do: '<b>Call now.</b> NPO, stop tube feeding. Do not keep pressing.' },
      { id: 'rebound', label: 'Rebound', sev: 'critical', text: 'It hurts more when the hand <b>lets go</b>: the lining is inflamed.', do: 'Kinder test: <b>ask for a cough</b> or tap lightly. Sharp pain = same message. Call.' },
      { id: 'bladder', label: 'Full bladder', sev: 'mild', text: 'Smooth, round, dull when tapped, right above the pubic bone. Patient may be restless.', do: 'Check the catheter for a kink. <b>Bladder scan</b>, then act per protocol.' }
    ]
  };
  D.gentle = {
    items: [
      { icon: 'abvent', label: 'Sedated, on the vent', sev: 'severe', text: 'He can’t say “ouch.” Watch while you press: <b>grimace, stiff arms, pulling up the legs, HR and BP jump, fighting the vent.</b> Use your pain scale. Sedation and steroids can hide a hard belly.' },
      { icon: 'abaorta', label: 'Aneurysm?', sev: 'critical', text: '<b>No deep pressing.</b> Call. (One review found gentle feeling did not cause rupture. But it also can’t rule an aneurysm out, so there is nothing to gain.)' },
      { icon: 'abspleen', label: 'Big or hurt spleen', sev: 'critical', text: '<b>Light touch only</b> in the left upper belly after trauma, or with a known big spleen (mono, blood cancer, liver disease). It can tear.' },
      { icon: 'clock', label: 'Same hands', sev: 'info', text: 'Change over time tells more than one exam. <b>Check together at handoff</b>, so the next nurse feels the same belly. A pen mark or tape for girth: only a rough guide.' }
    ]
  };

  /* ---------- 5) colors ---------- */
  D.abcolor = {
    tabs: [
      { id: 'ng', label: 'NG, vomit', items: [
        { name: 'Pale yellow', color: '#eee7b4', tag: 'ok', text: '<b>Stomach juice.</b> Chart the amount. A lot, day after day, costs fluid and potassium.' },
        { name: 'Green', color: '#6b9a3a', tag: 'soon', text: '<b>Bile.</b> Some is normal with a tube on suction. <b>Green vomit + swollen belly = blockage until proven otherwise.</b>' },
        { name: 'Coffee ground', color: '#6b4a35', grain: '#241308', tag: 'soon', text: '<b>Old blood</b> that met stomach acid. Slow or stopped bleed. Check vitals, Hgb, blood thinners. HR up or BP down? Call now.' },
        { name: 'Bright red', color: '#d3202c', tag: 'now', text: '<b>Bleeding now.</b> Head up, turn to the side, suction ready. Two large IVs, type and cross. Liver disease? Think varices.' },
        { name: 'Brown, smells', color: '#8a6a2c', grain: '#5b4217', tag: 'now', text: '<b>Smells like stool:</b> a low, long-standing blockage. Stop feeding, NPO. High risk of breathing it in.' }
      ], foot: 'A gastric tube that stops draining is not always good news: check for a kink or clog first.' },
      { id: 'stool', label: 'Stool', items: [
        { name: 'Black, tarry', color: '#17120f', tag: 'now', text: '<b>Sticky, shiny, strong smell: digested blood</b>, usually from high up. About half a cup of blood is enough. Iron and bismuth turn stool black too, but not tarry.' },
        { name: 'Maroon', color: '#6d1023', tag: 'now', text: '<b>Dark red, mixed in.</b> From the small bowel or right colon, or a <b>fast</b> bleed from the stomach.' },
        { name: 'Bright red', color: '#d3202c', wet: 1, tag: 'now', tagText: 'Call: how much?', text: 'Usually low: colon, hemorrhoid, a tube in the rectum. <b>Streaks, stable: call today. Pooling, clots, dizzy or fast heart: call now.</b> With low BP it can be a stomach bleed.' },
        { name: 'Clay, pale', color: '#d9cfb8', tag: 'soon', text: '<b>No bile gets through.</b> Look for yellow eyes, dark urine, itching. Recent barium can do this too.' },
        { name: 'Watery', color: '#a98b3c', wet: 1, tag: 'soon', text: 'Tube feeding, laxatives, antibiotics, <i>C. diff</i>. Small leaks around <b>hard stool</b> too. Test per protocol, protect the skin.' }
      ], foot: 'Look before you flush or empty. Chart color, amount, smell. A photo only if your policy allows it.' },
      { id: 'drain', label: 'Drain', items: [
        { name: 'Pink, clear', color: '#f3a9a0', tag: 'ok', text: '<b>Expected after surgery.</b> Should get paler and less each day.' },
        { name: 'Bright red', color: '#d3202c', tag: 'now', text: '<b>Fresh blood</b>, more or thicker than before. Vitals, dressing, call the surgeon. Clots can also block a drain and hide the bleed.' },
        { name: 'Green, gold', color: '#93a32e', tag: 'now', text: '<b>Bile where bile should not be:</b> a leak, unless this is a bile drain.' },
        { name: 'Brown', color: '#7b5426', grain: '#4c3110', tag: 'now', text: '<b>Looks or smells like stool: the bowel leaks.</b> Fever and a fast heart often come along.' },
        { name: 'Cloudy', color: '#e3d79f', tag: 'soon', text: '<b>Pus or infection.</b> Milky white after eating or feeding can be lymph fluid. Tell the team, cultures per order.' }
      ], foot: '<b>Suddenly zero?</b> Kinked, clogged or out of place. Know the call limits written in the orders.' },
      { id: 'stoma', label: 'Stoma', items: [
        { name: 'Pink, red', color: '#d9434e', tag: 'ok', text: '<b>Wet and red like the inside of your cheek.</b> A little blood when wiped is fine. Swollen in the first weeks is usual.' },
        { name: 'Pale', color: '#eec0b4', rim: '#b98274', tag: 'soon', text: '<b>Low hemoglobin or little blood flow.</b> Check vitals and Hgb.' },
        { name: 'Dusky', color: '#7d3a63', rim: '#4a1d39', tag: 'now', text: '<b>Purple or dark red: not enough blood.</b> Most often in the first 24 hours. Surgeon now. Is the pouch ring too tight?' },
        { name: 'Black', color: '#231a1c', rim: '#000', hole: '#5b4a4e', dry: 1, tag: 'now', text: '<b>Black or brown, dry: dying tissue.</b> Surgeon now. How deep it goes decides the plan.' },
        { name: 'Edge open', color: '#d9434e', gap: 1, tag: 'soon', text: '<b>The stoma pulls off the skin</b>, or sinks. Tell surgeon and wound nurse. Sunk below the skin with pain or fever: call now.' }
      ], foot: 'Use a <b>clear pouch</b> after surgery, so you can see it. Check it each time you check vitals at first, or as ordered. No gas or stool yet is common for a few days.' }
    ]
  };

  /* ---------- 6) game ---------- */
  D.abgame = {
    labels: { now: 'Call now', soon: 'Call soon', watch: 'Watch' },
    legend: '<b>Now:</b> phone in hand, stay with the patient. <b>Soon:</b> within the hour. <b>Watch:</b> treat per orders, recheck this shift. Your unit’s call rules come first.',
    cases: [
      { who: 'Ms. B, 52', clue: 'Takes ibuprofen every day. <b>Sudden</b> belly pain 20 minutes ago. She lies perfectly still. Belly is <b>hard as a board</b>. Bowel sounds: a few.', vit: 'HR 124 · BP 104/62 · RR 28', a: 'now', name: 'Call now: a hole in the gut',
        why: '<b>Sudden + still + hard = perforation.</b> Stomach acid and air leak out. NPO, IV access, surgeon, CT per order.', say: '“Sudden severe pain, <b>board-hard belly</b>, HR 124. I think it is a perforation. Please come now.”',
        no: { soon: 'A hard belly doesn’t wait an hour.', watch: 'A few bowel sounds prove nothing. The belly is hard.' } },
      { who: 'Mr. H, 68', clue: 'Old surgery scar. Vomited <b>green</b> three times. Cramps in waves, no gas since yesterday. Belly is swollen, but <b>soft between cramps</b>.', vit: 'HR 94 · BP 132/78 · temp 98.8 °F', a: 'soon', name: 'Call soon: likely a blockage',
        why: '<b>Green vomit + swollen + no gas.</b> NPO, head up, expect an NG tube to suction and imaging. <b>Pain all the time, fever, hard belly or fast heart? Now it is “call now.”</b>', say: '“He vomits bile, is swollen and passes no gas. Stable. I hold everything by mouth. <b>NG tube and CT?</b>”',
        no: { now: 'Understandable, and never wrong to ask. But he is stable and soft: within the hour is the fit here.', watch: 'It can turn into dead bowel. Don’t wait for the next round.' } },
      { who: 'Mrs. F, 74', clue: 'Atrial fibrillation, blood thinner on hold. Pain “<b>11 out of 10</b>” for an hour. You press: the belly is <b>soft</b>.', vit: 'HR 118, irregular · BP 108/60', a: 'now', name: 'Call now: bowel without blood',
        why: '<b>Pain far worse than the belly looks.</b> A clot may block the bowel’s artery. Every hour counts. She needs CT angiography. A hard belly comes late, and so can a high lactate.', say: '“<b>Pain out of proportion</b>, AFib, off her blood thinner. I worry about mesenteric ischemia. CT angio now?”',
        no: { soon: 'In an hour more bowel may be dead.', watch: 'The soft belly is the trap. Believe the pain.' } },
      { who: 'Mr. N, 59', clue: 'Two large <b>maroon</b> stools in 30 minutes. Pale, sweaty, dizzy. Belly soft, no pain.', vit: 'HR 122 · BP 88/52 · RR 24', a: 'now', name: 'Call now: big bleed',
        why: '<b>Low BP + maroon stool = fast bleed</b>, maybe from the stomach. Rapid response, two large IVs, type and cross, blood per protocol. See <a href="../shock/hypovolemic.html">Hypovolemic shock</a>.', say: '“Two large maroon stools, <b>BP 88/52, HR 122</b>. He is in shock. I need blood and GI now.”',
        no: { soon: 'He is already in shock.', watch: 'No pain is common in a bleed. Look at the BP.' } },
      { who: 'Ms. J, 45', clue: 'Severe pancreatitis, ventilator, 8 L positive. Belly is <b>tight like a drum</b>. Urine 10 mL/h for 2 hours. Peak pressure went from 28 to 42.', vit: 'HR 120 · BP 90/54 · SpO₂ 91%', a: 'now', name: 'Call now: compartment syndrome?',
        why: '<b>Tight belly + no urine + high vent pressure.</b> Get a bladder pressure per order. Above 20 with a new failing organ is the danger line: see <a href="' + ACS + '">Abdominal compartment syndrome</a>.', say: '“Tense belly, <b>urine 10 mL/h, peak pressure 42</b>. I want a bladder pressure and surgery to look.”',
        no: { soon: 'Kidneys, lungs and BP are failing right now.', watch: 'More fluid and time make it worse.' } },
      { who: 'Mr. P, 63', clue: 'On a fentanyl drip. <b>No stool for 4 days</b>, but he passes gas. Belly full and soft, not tender. Tube feeding goes in fine, no vomiting.', vit: 'HR 78 · BP 126/74 · temp 98.4 °F', a: 'watch', name: 'Watch: constipation from opioids',
        why: 'Start or step up the <b>bowel plan per order</b>, raise it on rounds, move him. <b>Call if:</b> vomiting, no gas, swelling, pain, or fever.', say: '“No stool for 4 days on fentanyl, soft belly, passing gas. <b>Can we step up the bowel regimen?</b>”',
        no: { now: 'Soft, passing gas, calm vitals. Nothing here is failing.', soon: 'No new warning sign. Use the bowel orders and bring it up on rounds.' } }
    ],
    end: '<b>Three things decide:</b> how sudden, how hard, how sick. Bowel sounds decided none of them.'
  };

  /* ---------- 7) red flags ---------- */
  D.redflags = {
    labels: { signs: 'You see', do: 'You do and say' },
    items: [
      { icon: 'warn', label: 'Hard, still, in pain', when: 'Perforation, peritonitis', sev: 'critical', signs: ['Rigid belly, coughing hurts', 'Fast heart, fever, later low BP'], do: ['Stop feeding, NPO, IV access', '<b>Say:</b> “New rigid belly since 14:00. HR 124. I am worried about a perforation. <b>I need you at the bedside now.</b>”'] },
      { icon: 'bolt', label: 'Huge pain, soft belly', when: 'Bowel without blood', sev: 'critical', signs: ['Pain does not fit the exam', 'AFib, pressors, shock, clots before', 'Later: bloody stool, high lactate'], do: ['Don’t wait for lactate or a hard belly', '<b>Say:</b> “Pain out of proportion. <b>Can we get a CT angiogram now?</b>”'] },
      { icon: 'drop', label: 'Pale, dizzy, belly or back pain', when: 'Bleed inside', sev: 'critical', signs: ['Falling BP, rising HR, falling Hgb', 'New flank, back or left shoulder pain', 'After a groin stick, a fall, or on blood thinners'], do: ['Rapid response. Type and cross. Ask to stop anticoagulants', '<b>Say:</b> “I think he is <b>bleeding into his belly</b>. Hgb 9.8 to 7.6.”'] },
      { icon: 'gauge', label: 'Tight belly, no urine', when: 'Compartment syndrome', sev: 'critical', signs: ['Urine down, vent pressures up, BP down', 'After lots of fluid or blood'], do: ['Loosen what squeezes. Bladder pressure per order. See the <a href="' + ACS + '">lesson</a>', '<b>Say:</b> “Tense belly with <b>new organ trouble</b>. Please call surgery.”'] },
      { icon: 'abbelly', label: 'Dusky or black stoma', when: 'First days after surgery', sev: 'severe', signs: ['Purple, brown, black, dry or cold'], do: ['Loosen a tight pouch ring', '<b>Say:</b> “The stoma was red at 08:00 and is <b>dusky now</b>. Surgeon to the bedside, please.”'] }
    ]
  };

  /* ---------- 8) case ---------- */
  D.case = {
    title: 'Mr. V, 64: COPD, on the ventilator',
    intro: 'Day 5. Light sedation, high-dose steroids, tube feeding at goal. He cannot speak. More on calling: <a href="' + SBAR + '">SBAR</a>.',
    start: { hr: 88, sbp: 128, dbp: 70, spo2: 96, rr: 18 },
    steps: [
      { label: 'Notice', vitals: { hr: 112, sbp: 118, dbp: 66, spo2: 95, rr: 28 }, ask: 'What do you do next?',
        cue: '<b>02:00.</b> He fights the vent and pulls up his legs. The tube is in place, suctioned, breath sounds equal, no alarm for a leak or a plug.',
        options: [
          { text: 'Raise the sedation until he follows the vent', why: 'That hides the message. Find the cause first.' },
          { text: 'Look for pain: pain scale, then belly head to groin', ok: true, why: 'Lungs are checked. Legs pulled up points to the belly.' },
          { text: 'Tie his wrists, so he can’t pull at the tube', why: 'Restraints treat your worry, not his pain.' }
        ] },
      { label: 'Find', vitals: { hr: 116, sbp: 114, dbp: 62, spo2: 94, rr: 30 }, ask: 'What does this mean?',
        cue: '<b>02:05.</b> Belly is swollen and <b>firm everywhere</b>. A light touch: he grimaces, HR jumps to 130. You hear bowel sounds.',
        options: [
          { text: 'Bowel sounds are there, so it is not serious', why: 'Sounds do not rule anything out. His belly and face do the talking.' },
          { text: 'Gas from tube feeding, so slow it and recheck at 06:00', why: 'Four hours is too long for a firm, painful belly.' },
          { text: 'Possible peritonitis, partly hidden by steroids', ok: true, why: 'Steroids and sedation blunt the signs. What you feel may be less than what is there.' }
        ] },
      { label: 'Call', vitals: { hr: 118, sbp: 104, dbp: 58, spo2: 94, rr: 30 }, ask: 'Which call works best?',
        cue: '<b>02:10.</b> You stop the tube feeding and pick up the phone.',
        options: [
          { text: '“Firm belly, grimace on touch, HR 118, on steroids. Perforation? Please come now.”', ok: true, why: 'Finding, numbers, worry, request. Ten seconds.' },
          { text: '“Mr. V is restless tonight. Could I have something to calm him down, please?”', why: 'You will get a sedative. The belly is missing.' },
          { text: '“His belly seems a bit different. Maybe somebody could look at it on rounds?”', why: 'No numbers, no worry, no time. It will wait until morning.' }
        ] },
      { label: 'Orders', vitals: { hr: 124, sbp: 92, dbp: 50, spo2: 93, rr: 30 }, ask: 'Which order do you question?',
        cue: '<b>02:25.</b> X-ray shows <b>free air</b> under the diaphragm. Surgery is on the way. Orders appear.',
        options: [
          { text: 'Broad antibiotics after blood cultures', why: 'This order fits. Gut bacteria are leaking. Don’t let cultures delay the dose.' },
          { text: 'Contrast enema and restart feeding at half rate', ok: true, why: 'Free air = a hole. Nothing in from above or below. Speak up, read it back.' },
          { text: 'Fluid bolus, lactate, type and cross', why: 'This order fits. MAP is 64 and he is going to the OR.' }
        ] },
      { label: 'Go', vitals: { hr: 128, sbp: 84, dbp: 46, spo2: 93, rr: 30 }, ask: 'What is your priority?',
        cue: '<b>02:40.</b> MAP 59 while the OR gets ready.',
        options: [
          { text: 'Fluids and pressor per order, antibiotic in, then go', ok: true, why: 'Shock care runs while the source gets fixed. MAP 70 at the OR door.' },
          { text: 'Hold him in the ICU until his BP is normal', why: 'It won’t be normal while the gut leaks. The OR is the treatment.' },
          { text: 'Give the evening laxative before he leaves', why: 'Nothing by tube. It would run into the belly.' }
        ], after: { hr: 114, sbp: 98, dbp: 56, spo2: 95, rr: 20 } }
    ],
    summary: '<b>Fighting the vent can be belly pain. Firm + grimace = call. Bowel sounds changed nothing. Steroids hide it.</b> The surgeon closed a hole in his duodenum. 40 minutes from first sign to OR.'
  };

  /* ---------- 9) exam + quiz ---------- */
  var TP = {
    bow: 'Bowel infarction, obstruction, perforation (e.g., mesenteric ischemia, adhesions)', per: 'Peritonitis', acs: 'Abdominal compartment syndrome', gib: 'Acute GI hemorrhage', trau: 'Acute abdominal trauma', sur: 'GI surgeries (e.g., Whipple, esophagectomy, resections)',
    drains: 'gastrointestinal drains', tubes: 'enteral tubes', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    dev: 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these topics', icon: 'gi', items: [{ text: TP.acs, href: ACS }, { text: TP.trau, href: '../gastrointestinal/acute-abdominal-trauma.html' }, TP.gib, TP.bow, TP.sur, TP.per] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.tubes, TP.drains, TP.dev] }
    ],
    source: 'This is a supporting skill, not a numbered test-plan item: it shows up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Order', plan: [TP.emerg],
      q: 'A patient points to pain in the right lower belly. In which order should the nurse examine the abdomen?',
      options: ['Look, feel, tap, listen, painful area first', 'Listen, look, feel, tap, painful area last', 'Look, listen, tap, feel, painful area last', 'Look, tap, listen, feel, painful area first'], answer: 2,
      why: 'Eyes first, then stethoscope, then light tapping, then hands. The painful area comes last, because pain makes the whole belly tighten.' },
    { tag: 'Pain', plan: [TP.bow],
      q: 'A patient with atrial fibrillation has sudden, unbearable belly pain. The belly is soft and only mildly tender. Lactate is normal. What is the BEST action?',
      options: ['Call now and ask about a CT angiogram', 'Give an antacid and check again in an hour', 'Repeat the lactate, and call if it rises', 'Wait for guarding, then notify the surgeon'], answer: 0,
      why: 'Pain out of proportion suggests bowel without blood flow. Early on, the belly can be soft and lactate normal. Waiting for guarding means waiting for dead bowel.' },
    { tag: 'Bowel sounds', plan: [TP.bow, TP.per],
      q: 'Two days after bowel surgery a patient has new rigidity, HR 126 and temp 101.8 °F. The nurse hears active bowel sounds. How should this finding be used?',
      options: ['It makes a leak or perforation unlikely', 'It means the bowel has woken up as expected', 'It calls for 5 more minutes of listening', 'It does not change the need to call now'], answer: 3,
      why: 'Bowel sounds are a weak sign and cannot rule out a leak. A rigid belly with fever and a fast heart is an emergency.' },
    { tag: 'Sedated', plan: [TP.per, TP.emerg],
      q: 'A sedated, ventilated patient grimaces, HR rises from 84 to 118, and the ventilator alarms each time the nurse touches the belly. What does this MOST likely show?',
      options: ['Too little sedation for routine care', 'Abdominal pain that needs a work-up', 'A normal reflex under light sedation', 'A plugged tube that needs suctioning'], answer: 1,
      why: 'The change comes with each touch of the belly: that is pain behavior. Look for the cause before giving more sedation.' },
    { tag: 'Stoma', plan: [TP.sur, TP.dev],
      q: 'Twelve hours after a colostomy, which finding needs a call to the surgeon right away?',
      options: ['A swollen, wet, red stoma', 'No stool in the pouch yet', 'A drop of blood when it is wiped', 'A purple stoma that feels cool'], answer: 3,
      why: 'Purple and cool means poor blood flow. Swelling, a little blood with wiping and no stool yet are expected this early.' },
    { tag: 'Output', plan: [TP.gib, TP.tubes],
      q: 'An NG tube has drained 60 mL of coffee-ground fluid. HR 82, BP 128/76, Hgb is unchanged. What does it suggest?',
      options: ['Old blood, from a slow or stopped bleed', 'Fresh blood, from a fast active bleed', 'Bile, from a blockage of the small bowel', 'Stool, from a blockage of the colon'], answer: 0,
      why: 'Stomach acid turns blood dark and grainy. The patient still needs a call, trends of HR, BP and Hgb, and a look at blood thinners.' },
    { tag: 'Gentle hands', type: 'sata', plan: [TP.trau, TP.emerg],
      q: 'In which patients should the nurse avoid deep palpation?',
      options: ['A wide, beating lump in the mid-belly', 'Constipation with a soft, full belly', 'A blow to the left ribs with left shoulder pain', 'Mono with a known large spleen', 'Mild gas pain after a clear-liquid meal'], answer: [0, 2, 3],
      why: 'A possible aneurysm, a possibly torn spleen and a large spleen should not be pressed deeply. The other two may be felt gently.' },
    { tag: 'First call', plan: [TP.bow, TP.gib],
      q: 'Which patient does the nurse see FIRST?',
      options: ['No stool for 3 days, soft belly, passing gas', 'Green NG output, stable vitals, less swollen', 'Black, tarry stool, HR 124, BP 92/50, pale', 'Loose stool on tube feeding, HR 88, no pain'], answer: 2,
      why: 'Tarry stool with a fast heart and low BP is a bleed with shock. The others are stable and can wait a little.' }
  ];

  D.refs = {
    list: [
      'Breum BM, Rud B, Kirkegaard T, Nordentoft T. Accuracy of abdominal auscultation for bowel obstruction. World J Gastroenterol. 2015;21(34):10018-10024. PMCID: PMC4566372.',
      'Felder S, et al. Usefulness of bowel sound auscultation: a prospective evaluation. J Surg Educ. 2014;71(5):768-773.',
      'Reintam Blaser A, Starkopf J, Malbrain ML. Abdominal signs and symptoms in intensive care patients. Anaesthesiol Intensive Ther. 2015;47(4):379-387. PMID 25973664.',
      'Bala M, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg. 2022;17:54. doi:10.1186/s13017-022-00443-x',
      'Lederle FA, Simel DL. Does this patient have abdominal aortic aneurysm? JAMA. 1999;281(1):77-82.',
      'StatPearls. Abdominal examination. NCBI Bookshelf NBK459220.',
      'StatPearls. Grey-Turner sign. NCBI Bookshelf.',
      'American Society for Parenteral and Enteral Nutrition. Enteral nutrition care pathway for critically ill adult patients. nutritioncare.org.',
      'American Nurse. Wound dehiscence. https://www.myamericannurse.com/wound-dehiscence/',
      'Merck Manual, Professional Version. Overview of gastrointestinal bleeding.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2015 bowel sound study was read in full. All other sources were checked in abstracts and summaries only, and the Core Curriculum was not reopened. Sources differ: how many bowel sounds are normal (5 to 30 or 35 a minute), how long to listen before writing “absent” (2 to 5 minutes), and whether feeling an aneurysm is risky. “Listen before you touch” is textbook advice; we found no trial behind it. Drain colors, stool-like output and light touch on a large spleen are common teaching. The three call levels are our own teaching tool.',
    disclaimer: 'For education only. Patients are fictional and the pictures are drawings. Always follow provider orders, your unit’s call criteria and policies, and your scope of practice.'
  };

  window.SHOCK_DATA = D;
})();
