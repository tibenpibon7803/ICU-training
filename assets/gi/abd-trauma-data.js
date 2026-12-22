/*
 * Acute abdominal trauma — QUICK-format lesson (Gastrointestinal 3b). Page data for ShockUI + LessonUI + AbdUI
 * (component formats: notes at the top of shock.js, lesson.js and assets/skills/abdomen.js: abtrauma, abfast, abwatch, abdia, ablook).
 *
 * SOURCES. [F] = full text opened, relevant sections read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened.
 *  [F] Coccolini 2017 (PMC5562999, WSES spleen): CT for stable patients; no surgery first if stable without other injury; not with peritonitis, evisceration, impalement;
 *      observation + bed rest for moderate / severe injury in the first 48-72 h; embolization for blush, pseudoaneurysm; surgery if unstable or Hgb keeps falling;
 *      19% of delayed ruptures in the first 48 h, more often day 4-10; don't stay alone in the first weeks after discharge; vaccines against pneumococcus,
 *      H. influenzae, meningococcus no sooner than 14 days after splenectomy, before discharge if they may be missed; flu vaccine.
 *  [F] Podda 2022 (PMC9560023, WSES follow-up): grade III: out of bed after 2 days if no other reason to stay; grade IV-V: also three Hgb, 8 h apart, within 10%; long strict bed
 *      rest not needed; Hgb about every 8 h in high grades; clot prevention 48-72 h; repeat imaging 48-72 h from grade III; heavy activity: 3-5 weeks (low) to 2-4 months (high grade).
 *  [S] Vaccine timing differs: a 2026 trauma center protocol: day 14 or before discharge, whichever comes first; another center: once stable, no 14-day wait. CDC: Hib, MenACWY, MenB, pneumococcal.
 *  [S] Coccolini 2020 (WSES liver): same idea for liver: stable = no surgery first; CT is the standard.
 *  [S] FAST: 4 windows; needs about 150-200 mL of fluid (review PMC10413405); weak for bowel, diaphragm, retroperitoneum (Radiopaedia, ACEP Sonoguide); negative does not rule out injury.
 *      Unstable + positive = laparotomy, stable = CT (EAST 2002, trauma center algorithm).
 *  [S] Fluid around the heart: surgeon first, also when stable (MDCalc FAST page, penetrating chest wounds: emergent surgery; unclear = heart ultrasound or pericardial window).
 *      Blunt trauma, Witt 2017 (75 patients): unstable = surgery; small effusion without worrying signs may be watched. So the page leaves the decision to the surgeon.
 *  [S] Smyth 2022 (WSES bowel): seat belt sign = about 12% chance of bowel injury; about 20% of bowel injuries missed on the first CT; admit for serial exams.
 *  [S] Coccolini 2019 (WSES-AAST pancreas): amylase and lipase from 3-6 h after injury, repeat; repeat CT 12-24 h if still suspected. Signs may take hours (StatPearls).
 *  [S] Diaphragm: left side more often seen; NG tube coiled in the chest; chest tube risk (StatPearls).
 *  [S] Morey 2021 / Morey 2014 (AUA urotrauma): blood at the meatus after pelvic trauma = retrograde urethrogram; stable + gross hematuria + pelvic fracture = cystogram. "No catheter first": MSD Manual.
 *  [S] Pelvic binder at the greater trochanters, not the iliac crests; often placed too high (StatPearls, NSW, radiograph reviews). It does not stop arterial bleeding by itself.
 *  [S] Impaled object: secure, remove only in the OR (StatPearls). Evisceration: moist sterile cover, don't push back (PubMed 34969144).
 *  [S] CRASH-2 2010 / 2011: TXA 1 g over 10 min, then 1 g over 8 h; within 3 h; later may harm. Same as the live Hypovolemic shock page.
 *  [S] Coccolini 2018 (WSES open abdomen): pH < 7.2, temp < 34 C, clotting failure, lasting low BP = reasons for a short operation. Low calcium as 4th point: reviews 2020-2021.
 *  [S] "Hit most often": blunt = spleen and liver (sources disagree which is first); penetrating = liver and bowel; the rest of the colors is [T].
 *  [T] Back to the OR in about 1-2 days; left shoulder pain from the spleen (also [S]); aorta / vena cava signs; bladder wound signs.
 *  PATIENT (fictional): Mr. K, 34, he, motorcycle, grade III spleen injury. Hgb 12.6, 12.1, 11.9, 11.8, 11.7: last ones within 10% (10% of 12.1 = 1.2). Day 5: 8.4.
 */
(function () {
  'use strict';
  var D = {};
  var ACS = 'abdominal-compartment-syndrome.html', HYPO = '../shock/hypovolemic.html', EX = '../skills/abdominal-assessment.html';

  D.backnav = {
    back: { label: 'Gastrointestinal', href: '../../index.html#endo-heme-gi-renal-integ' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: '../../index.html#endo-heme-gi-renal-integ' }, { label: '3b. Acute abdominal trauma' }],
    end: 'Done with acute abdominal trauma?',
    next: { pre: 'Next', label: 'Acute GI hemorrhage', href: 'gi-hemorrhage.html' },
    endLinks: [
      { label: 'Skill: Abdominal assessment', href: EX, icon: 'hand' },
      { label: 'Related: Hypovolemic shock', href: HYPO, icon: 'drop' },
      { label: 'Related: Abdominal compartment syndrome', href: ACS, icon: 'gauge' }
    ]
  };

  D.page = {
    title: 'Acute Abdominal Trauma',
    lead: 'The belly can hide liters of blood. Know what was hit, watch it, and call early.',
    eyebrow: 'CCRN test plan · Gastrointestinal 3b',
    format: { type: 'quick', min: 7 },
    hero: ['#2b1408', '#8a2b1a', '#e8590c'],
    chips: ['Unstable + fluid = OR', 'Stable = CT', 'One exam is never enough', 'TXA within 3 h'],
    sections: [
      { id: 'organs', nav: 'What was hit?', title: 'The key picture: what was hit?', sub: 'Pick blunt or penetrating, then tap an organ.', components: ['abtrauma'] },
      { id: 'fast', nav: 'FAST', title: 'FAST: black means fluid', sub: 'Change the patient. Watch the next step change.', components: ['abfast'] },
      { id: 'spleen', nav: 'Watch', title: 'No surgery? Then you are the alarm', sub: 'Many spleen and liver injuries heal without surgery. Tap through the days.', components: ['abwatch'] },
      { id: 'dc', nav: 'Diamond', title: 'Bleeding to death: the lethal diamond', sub: 'Each corner makes the others worse. Tap one.', components: ['abdia'] },
      { id: 'must', nav: 'Do and don’t', title: 'Do and don’t', sub: 'Tap a picture.', components: ['ablook'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    tr: 'Acute abdominal trauma', acs: 'Abdominal compartment syndrome', shock: 'Shock states', bow: 'Bowel infarction, obstruction, perforation (e.g., mesenteric ischemia, adhesions)',
    tx: 'transfusion of blood products, exchange transfusions, massive transfusions', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    post: 'pre- and post-operative care'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Gastrointestinal', icon: 'gi', items: ['b. ' + TP.tr, { text: 'a. ' + TP.acs, href: ACS }] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.tx, TP.post] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) key picture ---------- */
  D.abtrauma = {
    modes: [{ id: 'blunt', label: 'Blunt: crash, fall, blow' }, { id: 'pen', label: 'Penetrating: stab, gunshot' }],
    start: 0,
    items: [
      { id: 'spleen', label: 'Spleen', organs: ['spleen'], x: 238, y: 142, ax: 218, ay: 150, hit: { blunt: 2, pen: 1 }, how: { blunt: 'blow to the left side, broken left lower ribs.', pen: 'left side wound, even in the low chest or back.' }, see: 'left upper pain, <b>left shoulder pain</b>, HR up, Hgb down.', do: 'No deep pressing. Serial exams and Hgb per order. Type and cross.' },
      { id: 'liver', label: 'Liver', organs: ['liver', 'gb'], x: 96, y: 150, hit: { blunt: 2, pen: 2 }, how: { blunt: 'blow to the right side, broken right lower ribs.', pen: 'big and in front, so often hit.' }, see: 'right upper and <b>right shoulder pain</b>, HR up. Later: fever, yellow skin, bile in a drain.', do: 'Same watch as the spleen. Fever or new pain days later: call, think bile leak or abscess.' },
      { id: 'bowel', label: 'Bowel', organs: ['bowel', 'colon'], x: 182, y: 258, hit: { blunt: 1, pen: 2 }, how: { blunt: 'lap belt or handlebar crushes it.', pen: 'lots of bowel in the way: often several holes.' }, see: '<b>quiet at first.</b> Hours later more pain, fever, HR up, hard belly.', do: 'Repeat exams. The first CT can miss it. Worse? Call, NPO. Antibiotics per order.' },
      { id: 'panc', label: 'Pancreas', organs: ['pancreas'], x: 168, y: 191, hit: { blunt: 1, pen: 1 }, how: { blunt: 'steering wheel or handlebar pushes it against the spine.', pen: 'deep wound, rarely alone.' }, see: 'upper belly pain <b>to the back, hours later</b>.', do: 'Lipase and amylase from 3 to 6 h after injury, then again per order. An early normal value proves nothing.' },
      { id: 'gu', label: 'Kidney, bladder', organs: ['kidR', 'kidL', 'bladder'], x: 98, y: 212, hit: { blunt: 1, pen: 1 }, how: { blunt: 'blow to the flank. A full bladder can burst.', pen: 'back, flank or low belly wound.' }, see: '<b>blood in the urine</b>, flank bruise, can’t pee.', do: 'Save and show the first urine. <b>Blood at the urine opening? No catheter</b> until checked.' },
      { id: 'pelvis', label: 'Pelvis', organs: ['pelvis'], x: 76, y: 292, hit: { blunt: 2, pen: 1 }, how: { blunt: 'big force: crash, crush, fall from height.', pen: 'low belly or buttock wound.' }, see: 'pelvic pain, legs uneven, <b>shock without a clear source</b>.', do: '<b>Don’t rock it.</b> Binder per protocol. No log roll until cleared, if you can avoid it.' },
      { id: 'dia', label: 'Diaphragm', organs: ['diaph'], x: 178, y: 118, hit: { blunt: 1, pen: 1 }, how: { blunt: 'sudden pressure bursts it, seen more on the left.', pen: 'any wound between nipples and belly button.' }, see: 'short of breath, less air on the left, <b>NG tube curled in the chest</b> on X-ray.', do: 'Call before anyone puts in a chest tube: gut may be in the chest.' },
      { id: 'vess', label: 'Big vessels', organs: ['aorta'], x: 145, y: 226, hit: { blunt: 1, pen: 1 }, how: { blunt: 'very big force, sudden stop.', pen: 'deep middle wound. Shock within minutes.' }, see: '<b>swelling fast, BP crashing</b>, a cold leg without pulse.', do: 'Massive transfusion, OR now. IVs <b>above</b> the diaphragm. See <a href="' + HYPO + '">Hypovolemic shock</a>.' }
    ]
  };

  /* ---------- 2) FAST ---------- */
  D.abfast = {
    wins: [
      { id: 'ruq', label: 'Right: liver, kidney', x: 92, y: 192, wet: '<b>Black between liver and kidney.</b> Blood often shows here first.', dry: '<b>Liver and kidney touch.</b> Only a thin white line.' },
      { id: 'luq', label: 'Left: spleen, kidney', x: 212, y: 178, wet: '<b>Black around the spleen</b> or under the diaphragm.', dry: '<b>Spleen and kidney touch.</b> No black line.' },
      { id: 'pelvis', label: 'Low: behind the bladder', x: 145, y: 312, wet: '<b>Black behind the bladder.</b> A full bladder makes it easier to see.', dry: '<b>Only the bladder is black:</b> that is urine, inside a clear wall.' },
      { id: 'heart', label: 'Heart', x: 145, y: 96, wet: '<b>Black around the heart:</b> think <a href="../cardiovascular/cardiac-tamponade.html">tamponade</a>.', dry: '<b>Nothing black around the heart.</b>',
        out: {
          u: { c: 'no', t: 'Surgeon and OR, now', text: 'Shock + fluid around the heart = <b>tamponade until proven otherwise</b>. Blood running. The team opens or drains the chest.' },
          s: { c: 'no', t: 'Call the surgeon now', text: '<b>Stable can change in minutes.</b> Do not leave for CT until the surgeon decides. Expect a heart ultrasound or the OR. Monitor on, blood ready.' }
        } }
    ],
    out: {
      uy: { c: 'no', t: 'Operating room, now', text: 'Shock + free fluid = bleeding belly. No CT. Blood running, consent and family on the way.' },
      un: { c: 'no', t: 'Find the bleed: keep looking', text: 'Chest, pelvis, behind the belly, thighs, floor. Repeat FAST. <b>Too unstable for a trip to CT</b> unless the team decides.' },
      sy: { c: 'wa', t: 'CT with contrast', text: 'CT shows <b>which</b> organ and how bad. Go with a monitor, blood ready. BP drops? Turn around and call.' },
      sn: { c: 'ok', t: 'CT, or watch closely', text: 'The team decides by injury and exam. <b>No fluid does not mean no injury:</b> repeat belly checks.' }
    },
    limits: '<b>FAST finds fluid, not organs.</b> It needs about 150 to 200 mL. It can miss <b>bowel, diaphragm and bleeding behind the belly</b>.'
  };

  /* ---------- 3) nonoperative watch ---------- */
  D.abwatch = {
    who: '<b>Mr. K, 34</b>, motorcycle crash. Spleen injury grade III on CT. Stable, no surgery. ICU with monitor.',
    stops: [
      { t: '0 h', hgb: 12.6, hr: 104, bp: '118/70', sev: 'moderate', title: 'Set up the watch', text: 'Bed rest and NPO per order. Two IVs, type and cross. <b>Mark the sore spot and feel it with the next nurse.</b>' },
      { t: '8 h', hgb: 12.1, hr: 96, bp: '120/72', sev: 'mild', title: 'Repeat, repeat', text: 'Belly, vitals, pain, urine on schedule. Hgb about every 6 to 8 h per order. IV fluids can lower it a little.' },
      { t: '16 h', hgb: 11.9, hr: 90, bp: '122/74', sev: 'normal', title: 'Holding', text: '<b>The trend matters, not one number.</b> A small drop with calm vitals is fine.' },
      { t: '24 h', hgb: 11.8, hr: 86, bp: '120/76', sev: 'normal', title: 'Steady', text: 'Three values within 10%. <b>Clot prevention:</b> ask when to start (often day 2 to 3).' },
      { t: '48 h', hgb: 11.7, hr: 82, bp: '124/76', sev: 'normal', title: 'Up and walking', text: 'Out of bed when the order says so, often after about 2 days. Long strict bed rest doesn’t prevent rupture. Repeat scan may come now.' },
      { t: 'Day 5', hgb: 8.4, hr: 128, bp: '86/50', sev: 'critical', title: 'Delayed rupture: call now', text: '<b>New left shoulder pain, pale, dizzy.</b> Late rupture comes most often on days 4 to 10. Rapid response, blood, surgeon, OR.' }
    ],
    foot: '<p><b>Blush on CT, or Hgb drifting down while stable?</b> Expect angioembolization: a coil closes the artery. Afterward: groin or wrist site, pulses, belly pain, fever.</p>' +
      '<p><b>Spleen removed?</b> Vaccines: pneumococcus, meningococcus, Hib. Usually 14 days later, or before discharge if they might be missed (hospitals differ). <b>For life: fever = emergency room now.</b></p>'
  };

  /* ---------- 4) lethal diamond ---------- */
  D.abdia = {
    mid: 'Bleeding',
    corners: [
      { label: 'Cold', text: '<b>Cold blood doesn’t clot.</b> Danger under 95 °F (35 °C), severe under 93.2 °F (34 °C).', do: 'Warm room, warm blanket, <b>warmed blood</b>. Wet clothes off, cover the head.' },
      { label: 'No clotting', text: 'Clotting factors are used up and watered down.', do: 'Plasma and platelets with the red cells, per protocol. <b>Go easy on saline.</b> TXA within 3 h of injury.' },
      { label: 'Low calcium', text: '<b>Citrate in donor blood binds calcium.</b> Weak heart, low BP, poor clotting.', do: 'Check ionized calcium often. Replace it per protocol during massive transfusion.' },
      { label: 'Acid', text: '<b>No blood flow, so lactate rises.</b> Danger under pH 7.2.', do: 'Stop the bleed and give blood. Trend lactate and base deficit.' }
    ],
    steps: [{ t: 'OR, short', text: 'Stop bleeding, close holes, pack. Leave the belly open.' }, { t: 'ICU, fix', text: 'Warm, clot, clear the acid, calcium. Count the packs in report.' }, { t: 'OR again', text: 'Often in 1 to 2 days: packs out, repair, close.' }],
    foot: 'This is <b>damage control surgery</b>. Open belly: keep the suction dressing sealed, chart the output, call for bright red. <b>Pressure can still build up:</b> see <a href="' + ACS + '">Abdominal compartment syndrome</a>.'
  };

  /* ---------- 5) do and don't ---------- */
  D.ablook = {
    items: [
      { pic: 'binder', label: 'Pelvic binder', sev: 'severe', text: 'Goes over the <b>hip bones you feel at the side of the thighs</b> (greater trochanters). Not at the waist: too high is the most common mistake.', do: 'Check the level, pulses and skin. Only the team takes it off.' },
      { pic: 'impaled', label: 'Object stuck in', sev: 'critical', text: 'It may be plugging a vessel.', do: '<b>Leave it in.</b> Pad it, tape it so it can’t move. It comes out in the OR.' },
      { pic: 'open', label: 'Bowel outside', sev: 'critical', text: 'It dries out and swells.', do: 'Sterile gauze <b>wet with saline</b>, cover on top. Never push it back. OR.' },
      { pic: 'nofoley', label: 'No catheter yet', sev: 'critical', text: '<b>Blood at the urine opening</b>, bruised scrotum or perineum, can’t pee: the urethra may be torn.', do: 'Stop and call. An X-ray with contrast comes first. A tube through the skin may be needed.' },
      { pic: 'belt', label: 'Seat belt mark', sev: 'severe', text: 'About <b>1 in 8</b> has a bowel injury. The first CT misses some.', do: 'Watch even with a clean CT. More pain, fever, HR up: call.' },
      { pic: 'clock3', label: 'TXA: 3 hours', sev: 'severe', text: 'Helps clots hold. Best in the first hour. <b>After 3 hours it can harm.</b>', do: 'Ask: “<b>When was the injury?</b>” Often 1 g over 10 min, then 1 g over 8 h, per protocol.' }
    ]
  };

  /* ---------- 6) quiz ---------- */
  D.quiz = [
    { tag: 'FAST', plan: [TP.tr, TP.shock],
      q: 'After a crash: BP 78/44, HR 138, two units of blood in. FAST shows fluid between liver and kidney. What should the nurse prepare for?',
      options: ['CT of the abdomen with contrast', 'Transfer to the operating room', 'A repeat FAST after one hour', 'Angiography on the next free slot'], answer: 1,
      why: 'Unstable with free fluid means the belly is bleeding. The operating room comes next. CT is for patients who are stable enough to travel.' },
    { tag: 'Spleen watch', plan: [TP.tr],
      q: 'A patient with a grade III spleen injury is on day 6 without surgery. Which finding is MOST worrying?',
      options: ['Hgb 11.4, was 11.6 yesterday', 'Mild soreness when he coughs', 'A yellow-green bruise on the left side', 'New left shoulder pain and HR 122'], answer: 3,
      why: 'Blood under the diaphragm hurts in the left shoulder. With a fast heart on days 4 to 10, think delayed rupture. The others fit healing.' },
    { tag: 'Seat belt sign', plan: [TP.tr, TP.bow],
      q: 'A patient has a bruise across the lower belly from a lap belt. The first CT is normal. Eight hours later pain is worse, HR is 116 and temp is 101.1 °F. What is the BEST action?',
      options: ['Call the surgeon about a bowel injury', 'Give pain medicine and let him sleep', 'Reassure him, since the CT was normal', 'Check again after the next Hgb result'], answer: 0,
      why: 'Bowel injuries can be missed on the first CT and show up hours later. Rising pain, HR and temperature need a surgeon now.' },
    { tag: 'Catheter', plan: [TP.tr],
      q: 'A man with a pelvic fracture has blood at the opening of the penis. The order set includes a urinary catheter. What should the nurse do?',
      options: ['Insert a smaller catheter with extra gel', 'Insert it, then send the urine to the lab', 'Hold the catheter and call the provider', 'Remove the pelvic binder, then insert it'], answer: 2,
      why: 'Blood at the opening suggests a torn urethra. A catheter can make it worse. Contrast imaging of the urethra usually comes first. The binder stays on.' },
    { tag: 'Diamond', plan: [TP.tr, TP.tx],
      q: 'After damage control surgery and 10 units of red cells: temp 93.6 °F, pH 7.18, ionized calcium low, oozing from all sites. Which plan is BEST?',
      options: ['Room-temperature saline, then red cells only', 'Warming, plasma and platelets, calcium per protocol', 'Back to the OR at once to close the belly', 'Sodium bicarbonate alone until the pH is normal'], answer: 1,
      why: 'Cold, acid, poor clotting and low calcium feed each other, so all are treated together. Closing comes later, when he is warm and clotting. Heavy bleeding from one site would change the plan: call the surgeon.' }
  ];

  D.refs = {
    list: [
      'Coccolini F, Montori G, Catena F, et al. Splenic trauma: WSES classification and guidelines for adult and pediatric patients. World J Emerg Surg. 2017;12:40. doi:10.1186/s13017-017-0151-4',
      'Podda M, De Simone B, Ceresoli M, et al. Follow-up strategies for patients with splenic trauma managed non-operatively: the 2022 World Society of Emergency Surgery consensus document. World J Emerg Surg. 2022;17:52. doi:10.1186/s13017-022-00457-5',
      'Coccolini F, et al. Liver trauma: WSES 2020 guidelines. World J Emerg Surg. 2020;15:24.',
      'Smyth L, Bendinelli C, et al. WSES guidelines on blunt and penetrating bowel injury: diagnosis, investigations, and treatment. World J Emerg Surg. 2022;17:13. doi:10.1186/s13017-022-00418-y',
      'Coccolini F, et al. Duodeno-pancreatic and extrahepatic biliary tree trauma: WSES-AAST guidelines. World J Emerg Surg. 2019;14:56. doi:10.1186/s13017-019-0278-6',
      'Coccolini F, et al. The open abdomen in trauma and non-trauma patients: WSES guidelines. World J Emerg Surg. 2018;13:7. doi:10.1186/s13017-018-0167-4',
      'Morey AF, et al. Urotrauma guideline 2020: AUA guideline. J Urol. 2021;205(1):30-35.',
      'CRASH-2 collaborators. The importance of early treatment with tranexamic acid in bleeding trauma patients: an exploratory analysis of the CRASH-2 randomised controlled trial. Lancet. 2011;377(9771):1096-1101.',
      'American College of Emergency Physicians. Sonoguide: FAST. October 19, 2021. https://www.acep.org/sonoguide/basic/fast',
      'MDCalc. Focused assessment with sonography for trauma (FAST). https://www.mdcalc.com/calc/4037/focused-assessment-sonography-trauma-fast',
      'Witt CE, et al. Management of pericardial fluid in blunt trauma. J Trauma Acute Care Surg. 2017;82(4):733-741. PMID 28129264.',
      'Centers for Disease Control and Prevention. Adult immunization schedule by medical condition and other indication (asplenia).',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the two spleen guidelines (2017 and 2022) were read in full text. The other sources were checked in abstracts and summaries only. Sources differ: bed rest (2 to 3 days in 2017, shorter in 2022), and vaccines after emergency splenectomy (14 days, or earlier so they are not missed). A small amount of fluid around the heart after blunt trauma is sometimes only watched: that is the surgeon’s decision. “Hit most often” is a rough guide: sources disagree whether spleen or liver comes first. Return to the OR in 1 to 2 days, and signs of large vessel injury, are common teaching. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders, your trauma team and your hospital’s protocols.'
  };

  window.SHOCK_DATA = D;
})();
