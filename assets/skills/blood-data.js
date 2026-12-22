/*
 * Blood transfusion — a supporting SKILL page in Nursing skills (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, tiles, quiz, exam, refs, Patient) + LessonUI (assets/lesson/lesson.js: points, redflags, case)
 * + BloodUI (assets/skills/blood.js). Audience: bedside nurses. The mechanism of TRALI, TACO and the rest belongs to the later
 * test-plan lesson; this page gives recognition and first actions.
 *
 * SOURCES, number by number.  [F] = full text opened, relevant passages read, [S] = search extract or summary only.
 *  - Red cells: out of controlled storage no more than 30 min, transfusion complete within 4 h, 170-200 micron filter; platelets: start within
 *    30 min of leaving storage, not through a set already used for red cells: Association of Anaesthetists 2025 (PMC11885198) [F, UK].
 *    30 min return rule: systematic review 2012 (weak evidence), Canada uses 60 min since 2016 [S]. The page says "about 30 min, policy".
 *  - 4 h limit and first 15 min watch, only 0.9% saline in bag or tubing, calcium in LR can clot, hypotonic fluid bursts cells: Merck Manual [S];
 *    LR label (not in the same set as citrated blood) [S]. AABB Circular of Information June 2024: exists, could not be opened.
 *  - Start of the 4 h (leaving the refrigerator or spiking) differs between hospital policies [S]: page uses the earlier one, and the quiz
 *    question states which rule applies. Clock: "Don't start it" from 2 h left (120 min) is a teaching choice, no source: 320 mL in 2 h is already
 *    160 mL/h, with no room for a slow start.
 *  - Filter 170-260 micron (sources 170-200 and 170-260): Springer chapter 2018 (PMC7121298) [F]. Platelets not through a warmer or rapid
 *    infuser: same chapter [F]; other sources and devices differ, so "per policy and device".
 *  - One unit of red cells: Hgb up about 1 g/dL: PMC7121298 [F]. Volume about 350 mL, 1.5-4 h; plasma 200-250 mL, 30-60 min; platelets
 *    250-350 mL, about 1 h, count up 30,000-60,000; cryo pool 90-120 mL, 15-30 min: Bloodworks Northwest table [S]. UK: cryo pool 30-60 min [F].
 *  - Cryo 10 units raises fibrinogen about 50 mg/dL (same as coag-data.js) [S]. Sources differ: a 5-6 unit pool about 50 [S]. Page: "about 50 or more".
 *  - Plasma usual adult dose 3-4 units (10-15 mL/kg): AAFP / summaries [S].
 *  - Slow start about 2 mL/min = 120 mL/h (sources 60-120, one uses 100 mL/h), nurse stays 15 min: nursing texts, Bloodworks [S].
 *  - Vital signs before, at 15 min and at the end are the common minimum; between them practice varies; hourly is common; one study proposes 7
 *    checks; about 15% of reactions fell in the first 15 min in a cited cohort, most in the first 2 h in the study hospital: PMC12735709 [F].
 *  - Tubing: every unit or about every 4 h: nursing texts [S] (same as cvc-data.js). Some policies allow 2-4 units inside 4 h [S].
 *  - Gauge 20-22 routine, 16-18 rapid in adults: ivteam / Canadian guide [S]; Merck prefers 18 or larger [S]. Page: 18-20 preferred, smaller = slower.
 *  - Pressure bag up to 300 mmHg with a gauge, no BP cuff; warmer alarm above 42 C (107.6 F): Manitoba guideline [S].
 *  - Two people, or one plus barcode system if policy allows: Joint Commission NPSG.01.03.01, 2019 copy [S]; replaced for hospitals
 *    on January 1, 2026 by the National Performance Goals [S]; where the two-person wording now sits was not found. AABB: two people [S].
 *  - ABO-mismatched red cell deaths reported to FDA: 80 in 2000-2019; wrong patient, wrong unit or wrong blood in tube the most common causes:
 *    Storch 2020 abstract [S]. "Clerical errors the most common cause of acute hemolytic reactions": PMC7121298 [F].
 *    NOT "most fatal reactions": TACO is the leading cause of reported transfusion deaths (FDA FY2021 via AABB News; FY2022 via Springer) [S].
 *  - Sample less than 3 days old if transfused or pregnant in the past 3 months: 21 CFR 606.151(b) [S].
 *  - Reaction timing and signs: fever 38 C (100.4 F) or more and a rise of 1 C (1.8 F) or more, or chills, within 4 h; allergic within 4 h; hemolytic within
 *    24 h; TRALI within 6 h; TACO within 12 h: NHSN definitions as quoted in Ackfeld 2022 (PMC9144124) [F]; NHSN fever text [S]. NHSN says its
 *    definitions are for counting, not bedside care [S]. Hypotensive reaction: 30 mmHg fall: Oman consensus (PMC4117654) [F].
 *  - Germs in the bag: suspect at 39 C (102.2 F) or more, a rise of 2 C (3.6 F) or more, or ANY fever with chills, rigors or severe hypotension:
 *    PMC4117654 [F]. The red flag therefore uses the lower reaction-fever limit (1.8 F, to 100.4 F or more) once BP is falling.
 *  - Stop, keep the vein open with saline, recheck ID and labels, call, samples and first urine to the blood bank; mild hives may be restarted slowly
 *    after treatment, watched: PMC4117654, PMC9144124 [F]. The Oman paper also allows it for mild fever; this page keeps the stricter rule (hives only).
 *    Mild = localized rash or hives with nothing else; widespread hives = moderate to severe, discontinue: PMC4117654 [F].
 *  - Hemolytic: fluids for urine output 0.5-1 mL/kg/h: PMC9144124 [F]. Anaphylaxis: IM epinephrine 0.5 mg of 1 mg/mL (Oman) [F]; page says
 *    "IM epinephrine per protocol", no dose. TACO: upright, oxygen, diuretic: PMC9144124 [F] and summaries [S].
 *  - O Rh-positive for men and women past childbearing in emergencies, O negative when pregnancy is possible: AABB Bulletin 19-02 [S], PMC11885198 [F].
 *    Plasma AB, or low-titer A, when the type is unknown: PMC11885198 [F], trauma studies [S].
 *  - Irradiated cells: transplant, some immune defects and drugs, blood from relatives; potassium leaks faster: PMC7121298 [F].
 *  - Massive transfusion 1:1:1, ionized Ca under 1.12 mmol/L, tranexamic acid within 3 h: same as hypovolemic-data.js and coag-data.js.
 *    (UK 2025 goal: ionized Ca above 1.0.) Transfuse under 7 (stable), 8 with heart disease: same as anemia-data.js.
 *  - Clinical reasoning, no single source: exact words to say, sitting with the patient, order of pick-up tasks.
 *  - Arithmetic (MAP = (SBP + 2 x DBP) / 3; 2 mL/min x 15 = 30 mL; mL/h to finish) checked by script.
 *    Case: 350 mL unit, 30 mL in 15 min, then 100 mL/h for 60 min = 130 mL in, 220 mL left; the full unit would take about 3 h 27 min.
 * Test-plan wording in D.exam is quoted verbatim from assets/site/curriculum.js. Fictional patients. Unit numbers are invented.
 */
(function () {
  'use strict';
  var D = {}, ANE = '../hematology/anemia.html', COA = '../hematology/coagulopathies.html', HYP = '../shock/hypovolemic.html';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Blood transfusion' }],
    end: 'Unit finished?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Next step: Anemia, when to transfuse', href: ANE, icon: 'drop' },
      { label: 'Related: Hypovolemic shock', href: HYP, icon: 'blood' }
    ]
  };
  D.page = {
    title: 'Blood Transfusion',
    lead: 'Right blood, right patient, slow start, sharp eyes. And at the first bad sign: stop.',
    eyebrow: 'Nursing skills · Blood products',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#5c1a2b', '#c92a2a'],
    chips: ['Check at the bed', 'Saline only', 'Stay 15 minutes', 'Done in 4 hours'],
    sections: [
      { id: 'map', nav: 'The trip', title: 'One unit, nine steps', sub: 'Tap a step.', components: ['bldflow'] },
      { id: 'check', nav: 'Bedside check', title: 'Bedside check game', sub: 'Eight units. Some are safe. Some are not.', components: ['bldcheck'] },
      { id: 'type', nav: 'Blood types', title: 'Which blood fits?', components: ['bldabo'] },
      { id: 'products', nav: 'Products', title: 'Four products', components: ['bldprod'] },
      { id: 'setup', nav: 'Set-up', title: 'Set it up, beat the clock', components: ['bldset', 'bldclock'] },
      { id: 'first', nav: 'First minutes', title: 'The first minutes', sub: 'Six patients. Stop, slow, or keep going?', components: ['bldsim'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'mtp', nav: 'Massive', title: 'Massive transfusion in brief', components: ['points', 'tiles'] },
      { id: 'case', nav: 'Mini case', title: 'One unit, weak heart', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) the whole process ---------- */
  D.bldflow = { lanes: [
    { label: 'Get ready', color: '#1565c0', steps: [
      { label: 'Order + consent', icon: 'pen', text: 'Which product, how many, how fast, any special needs. Consent signed. Ask: <b>“Any reaction to blood before?”</b>', trap: 'Patient says no to blood? Stop here and tell the provider.' },
      { label: 'Type + screen', icon: 'flask', text: 'Two identifiers, then <b>label the tube at the bed</b>, before you walk away.', trap: 'The sample expires. Often after 3 days, so check the date.' },
      { label: 'IV + vital signs', icon: 'syringe', text: 'Working IV, saline and blood tubing ready. Temperature, HR, BP, RR, SpO₂, and listen to the lungs.', trap: 'Fever already? Tell the provider first. It will hide a reaction.' }] },
    { label: 'At the bed', color: '#c92a2a', steps: [
      { label: 'Pick up', icon: 'bagb', text: '<b>One patient at a time.</b> Look at the bag: clots, odd color, leaks? Send it back.', trap: 'Never park it in the unit refrigerator.' },
      { label: 'Check', icon: 'tag', text: 'Patient, wristband, order, tag, bag. <b>Two people, at the bed.</b> Some hospitals allow one person plus a scanner.', trap: 'Not at the desk. Not from memory.' },
      { label: 'Start slow', icon: 'slow', text: 'About <b>2 mL a minute</b> (120 mL/h) or the rate in your policy. In 15 minutes only 30 mL goes in.', trap: 'Massive bleeding is different: it runs fast, and you still check.' }] },
    { label: 'Watch and finish', color: '#2b8a3e', steps: [
      { label: 'First 15 min', icon: 'eye', text: '<b>Stay with the patient.</b> Vital signs again at 15 minutes. Then raise the rate per order.', trap: 'A few mL of the wrong type can already do harm.' },
      { label: 'Done by 4 h', icon: 'clock', text: 'Keep checking, often every hour. Vital signs at the end.', trap: 'Not done at 4 hours? Take it down. Warm blood grows germs.' },
      { label: 'Chart + watch', icon: 'book', text: 'Unit number, start and stop times, volume, vital signs, how the patient did.', trap: 'Breathing trouble can start <b>up to 12 hours later</b>. Pass it on in report.' }] }
  ] };

  /* ---------- 2) bedside check ---------- */
  var RC = 'Red cells', NO = 'None';
  D.bldcheck = {
    start: 'Tap the box that does not match. No problem? Tap “Everything matches”.',
    done: '<b>Wrong-type red cell deaths mostly start with a mix-up:</b> wrong patient, wrong unit, or the wrong name on the tube. This check is the last wall. <b>Anything off, even one digit: do not give it. Call the blood bank.</b>',
    rounds: [
      { now: '12/22/26, 14:10', say: { name: 'Rosa Delgado', dob: '03/14/1958' }, band: { name: 'Rosa Delgado', dob: '03/14/1958', mrn: '4471902' }, order: { what: RC, need: NO },
        tag: { name: 'Rosa Delgado', mrn: '4471920', type: 'O Pos', unit: 'W0000 26 104417' }, bag: { product: RC, unit: 'W0000 26 104417', type: 'O Pos', exp: '01/09/27', need: NO },
        bad: ['band.mrn', 'tag.mrn'], hint: 'Read the ID numbers out loud, digit by digit.', why: 'ID ends in 02 on the band, 20 on the tag. Same name, maybe another patient.' },
      { now: '12/22/26, 09:30', say: { name: 'Alan Brooks', dob: '11/30/1971' }, band: { name: 'Alan Brooks', dob: '11/30/1971', mrn: '5520318' }, order: { what: RC, need: NO },
        tag: { name: 'Alan Brooks', mrn: '5520318', type: 'A Pos', unit: 'W0000 26 118834' }, bag: { product: RC, unit: 'W0000 26 118834', type: 'A Pos', exp: '01/02/27', need: NO },
        bad: [], hint: '', why: 'You read every box. That is the job.' },
      { now: '12/22/26, 11:45', say: { name: 'Mei Tan', dob: '07/08/1966' }, band: { name: 'Mei Tan', dob: '07/08/1966', mrn: '3390745' }, order: { what: RC, need: NO },
        tag: { name: 'Mei Tan', mrn: '3390745', type: 'B Pos', unit: 'W0000 26 127056' }, bag: { product: RC, unit: 'W0000 26 127065', type: 'B Pos', exp: '12/30/26', need: NO },
        bad: ['tag.unit', 'bag.unit'], hint: 'Compare the unit number on the bag and on the tag.', why: '56 on the tag, 65 on the bag. The tag belongs to another unit.' },
      { now: '12/22/26, 16:20', say: { name: 'Omar Haddad', dob: '02/19/1980' }, band: { name: 'Omar Haddad', dob: '02/19/1980', mrn: '6104483' }, order: { what: RC, need: NO },
        tag: { name: 'Omar Haddad', mrn: '6104483', type: 'A Pos', unit: 'W0000 26 131290' }, bag: { product: RC, unit: 'W0000 26 131290', type: 'O Pos', exp: '01/11/27', need: NO },
        bad: [], hint: '', why: 'O red cells fit an A patient: <b>different, but compatible</b>. Your policy may ask for a call when the types differ. Not sure? Call before you spike.' },
      { now: '12/22/26, 08:15', say: { name: 'June Parker', dob: '09/25/1990' }, band: { name: 'June Parker', dob: '09/25/1990', mrn: '2857716' }, order: { what: RC, need: 'Irradiated' },
        tag: { name: 'June Parker', mrn: '2857716', type: 'O Neg', unit: 'W0000 26 140022' }, bag: { product: RC, unit: 'W0000 26 140022', type: 'O Neg', exp: '01/05/27', need: NO },
        bad: ['order.need', 'bag.need'], hint: 'Read the special needs on the order.', why: 'Irradiated was ordered, for example after a stem cell transplant. This bag is not. Send it back.' },
      { now: '12/22/26, 13:00', say: { name: 'David Kim', dob: '06/02/1949' }, band: { name: 'David Kim', dob: '06/20/1949', mrn: '7713064' }, order: { what: RC, need: NO },
        tag: { name: 'David Kim', mrn: '7713064', type: 'AB Pos', unit: 'W0000 26 152371' }, bag: { product: RC, unit: 'W0000 26 152371', type: 'AB Pos', exp: '01/08/27', need: NO },
        bad: ['say.dob', 'band.dob'], hint: 'Listen to the patient, then read the band.', why: 'He says June 2, the band says June 20. <b>The band itself may be on the wrong person.</b> Ask, never tell: “What is your birth date?”' },
      { now: '12/22/26, 19:40', say: { name: 'Grace Osei', dob: '12/01/1975' }, band: { name: 'Grace Osei', dob: '12/01/1975', mrn: '4068259' }, order: { what: RC, need: NO },
        tag: { name: 'Grace Osei', mrn: '4068259', type: 'B Pos', unit: 'W0000 26 163548' }, bag: { product: RC, unit: 'W0000 26 163548', type: 'A Pos', exp: '01/12/27', need: NO },
        bad: ['tag.type', 'bag.type'], hint: 'Look at both blood types.', why: 'A cells into a B patient: her plasma attacks them within minutes. <b>This can kill.</b>' },
      { now: '12/22/26, 10:05', say: { name: 'Paul Novak', dob: '05/17/1962' }, band: { name: 'Paul Novak', dob: '05/17/1962', mrn: '9925170' }, order: { what: RC, need: NO },
        tag: { name: 'Paul Novak', mrn: '9925170', type: 'O Pos', unit: 'W0000 26 170913' }, bag: { product: RC, unit: 'W0000 26 170913', type: 'O Pos', exp: '12/21/26', need: NO },
        bad: ['bag.exp'], hint: 'What is the date today?', why: 'It expired yesterday. Back to the blood bank.' }
    ]
  };

  /* ---------- 3) ABO / Rh ---------- */
  D.bldabo = {
    start: 'A+',
    emerg: '<b>Bleeding out, type unknown?</b> O red cells now. <b>O negative</b> for anyone who could become pregnant. O positive is common for men and older women, per policy. Plasma: AB. Some hospitals use A plasma in an emergency until the type is known: the one exception to the picture above. <b>Draw the sample first if you can.</b>',
    plt: '<b>Platelets:</b> same type is best, another type is often given. The blood bank decides. Rh negative and could become pregnant? Ask about Rh.'
  };

  /* ---------- 4) products ---------- */
  D.bldprod = { items: [
    { label: 'Red cells', name: 'Red cells: carry oxygen', look: { fill: '#c92a2a', w: 48, h: 58 }, rows: [
      ['target', 'For', 'Low Hgb with a reason, or bleeding'], ['drop', 'Size', 'about 350 mL'], ['clock', 'Time', 'often 1.5–4 h; bleeding: fast'], ['pulse', 'Expect', 'Hgb up about <b>1 g/dL</b> per unit']],
      watch: 'Weak heart or kidneys, or over 70: <b>slower, per order</b>. One unit, then look again.' },
    { label: 'Plasma', name: 'Plasma: clotting factors', look: { fill: '#ffd43b', w: 44, h: 52 }, rows: [
      ['target', 'For', 'Bleeding with a long PT/INR, massive transfusion'], ['drop', 'Size', '200–250 mL a unit, often 3–4 units'], ['clock', 'Time', '30–60 min a unit'], ['pulse', 'Expect', 'PT/INR shorter']],
      watch: 'A lot of volume for the lungs. <b>Not for “just volume”.</b> Comes frozen: thawing takes time.' },
    { label: 'Platelets', name: 'Platelets: make the plug', look: { fill: '#ffe8a3', w: 54, h: 48 }, rows: [
      ['target', 'For', 'Very low count, or bleeding with a low count'], ['drop', 'Size', 'about 250–350 mL'], ['clock', 'Time', 'about 1 h; start soon after it arrives'], ['pulse', 'Expect', 'count up by <b>30,000–60,000</b>']],
      watch: '<b>Never in a refrigerator.</b> New tubing, not the set used for red cells. Stored at room temperature, so <b>fever = think germs</b>.' },
    { label: 'Cryo', name: 'Cryo: fibrinogen', look: { fill: '#ffec99', w: 32, h: 36 }, rows: [
      ['target', 'For', 'Bleeding with low fibrinogen'], ['drop', 'Size', 'small, about 90–120 mL a pool'], ['clock', 'Time', '15–60 min; use soon after thawing'], ['pulse', 'Expect', 'fibrinogen up about 50 mg/dL or more']],
      watch: 'Recheck fibrinogen after. More in <a href="' + COA + '">Coagulopathies</a>.' }
  ] };

  /* ---------- 5) set-up ---------- */
  D.bldset = { pins: [
    { label: 'Pressure bag', text: 'Only for fast transfusion. <b>Up to 300 mmHg</b>, with a gauge. No BP cuff: it squeezes unevenly.' },
    { label: 'Saline only', text: '<b>0.9% saline is the only fluid</b> with red cells. Lactated Ringer’s has calcium: clots. Dextrose: cells swell and burst.' },
    { label: 'Y tubing', text: 'Prime with saline. New set <b>every unit or about every 4 hours</b>, per policy.' },
    { label: 'Filter', text: 'Built into the blood set (about 170–260 microns). It catches clots. <b>All four products need it.</b> Cover the filter with fluid.' },
    { label: 'Warmer', text: 'For fast or large transfusion, or cold antibodies. Only a real blood warmer: <b>never a microwave, hot water or a pocket</b>.' },
    { label: 'IV size', text: '<b>18–20 gauge</b> is best. Smaller works, but slower. Bleeding: two large IVs, 16–18 gauge.' },
    { label: 'Nothing else', text: '<b>No drugs in this line.</b> Need a dose? Use another IV.' }
  ], note: 'Using a pump? It must be approved for blood. Warmer for platelets: follow your policy and the device.' };
  D.bldclock = {
    back: 30, limit: 240, step: 15, vols: [320, 350, 10],
    texts: {
      ok: '<b>Start it, or send it back now.</b> After about 30 minutes most blood banks can’t take it back.',
      late: '<b>Too late to return for reuse.</b> Call the blood bank. If they say start, it must still finish in {h}.',
      short: '<b>Only {h} left. Don’t start it.</b> Too little time for a slow start and a safe rate. Call the blood bank for another unit.',
      never: '<b>4 hours are up. Do not start it.</b> Back to the blood bank.',
      over: '<b>4 hours are up. Take it down,</b> even with blood left. Chart the volume that went in.',
      run: 'Needs <b>{r} mL/h</b> to finish. {h} left.',
      tight: 'Needs <b>{r} mL/h</b>, with {h} left. <b>Too fast for this patient? Don’t rush it.</b> Call. The rest may have to be thrown away.',
      done: '<b>Finished.</b> Vital signs, flush with saline, chart.'
    },
    note: 'Some policies count 4 hours from the refrigerator, others from the spike. The earlier one is safer. Weak heart? Ask <b>before</b> pick-up if the unit can be split.'
  };

  /* ---------- 6) first minutes ---------- */
  D.bldsim = {
    start: { q: 'The check is done. How do you start?', options: [
      { text: 'About 2 mL a minute, and stay', ok: true, why: 'Slow start: 30 mL in 15 minutes. You stay.' },
      { text: 'Full rate, to beat the 4 hours', why: 'If it is the wrong blood, more goes in before you see it.' },
      { text: 'Slow, then go chart outside', why: 'The first signs show on the patient, not in the chart.' }] },
    acts: [
      { id: 'line', label: 'New tubing + saline', icon: 'drop' }, { id: 'half', label: 'Restart at half speed', icon: 'refresh' },
      { id: 'id', label: 'Recheck band, tag, bag', icon: 'tag' }, { id: 'flush', label: 'Flush the old tubing', icon: 'syringe' },
      { id: 'call', label: 'Call provider + blood bank', icon: 'phone' }, { id: 'send', label: 'Send bag, tubing, samples', icon: 'flask' }],
    no: {
      half: 'Not this blood, not now.',
      flush: 'The old tubing is full of blood. Flushing pushes it in.'
    },
    pts: [
      { who: 'Mr. V, 58.', base: { hr: 82, sbp: 126, dbp: 74, temp: 98.2, spo2: 97, rr: 16 }, min: 8, now: { hr: 124, sbp: 88, dbp: 50, temp: 100.8, spo2: 95, rr: 26 },
        says: '“My back hurts. Something is wrong.” His urine turns dark red.', look: { pallor: 0.5, sweat: 0.8, mental: 2, dark: true, urine: 0.3 }, right: 'stop',
        no: { slow: 'Every mL makes it worse.', go: 'Back pain in the first minutes is a danger sign.' }, why: 'Stopped. His own body is attacking the cells.',
        need: ['line', 'id', 'call', 'send'], then: { q: 'It was another patient’s unit. What else?', options: [
          { text: 'Find out who has his blood', ok: true, why: 'A swap has two victims. Then saline per order to keep urine flowing, and watch K⁺.' },
          { text: 'Fix the tag and carry on', why: 'Wrong blood never goes back up. Keep the tag as it is.' },
          { text: 'Give a diuretic for the red urine', why: 'BP is 88/50. He needs fluid first, per order.' }] },
        name: 'Wrong blood: acute hemolytic reaction', sum: '<b>Back or flank pain, fever, low BP, dark urine, oozing.</b> Never restart. A sedated patient can’t complain: watch the BP and the urine.' },
      { who: 'Ms. A, 45.', base: { hr: 90, sbp: 118, dbp: 70, temp: 98.2, spo2: 98, rr: 16 }, min: 15, now: { hr: 88, sbp: 122, dbp: 72, temp: 98.8, spo2: 98, rr: 16 },
        says: '“I’m fine. A bit cold in here.” No shaking, skin clear, lungs clear.', look: {}, right: 'go',
        no: { stop: 'Up 0.6 °F and she is well. A reaction fever is up 1.8 °F or more, to at least 100.4 °F.', slow: 'Nothing here needs slowing. She would run out of time.' }, why: 'All steady. Blanket on, rate up per order.',
        name: 'No reaction', sum: '<b>Now the full rate per order.</b> Keep looking: many reactions start after the first 15 minutes. Call bell in her hand.' },
      { who: 'Mr. R, 36.', base: { hr: 80, sbp: 122, dbp: 76, temp: 98.6, spo2: 98, rr: 14 }, min: 25, now: { hr: 88, sbp: 124, dbp: 76, temp: 98.6, spo2: 98, rr: 16 },
        says: 'He scratches: itchy bumps on his arm. Voice normal, lungs clear.', look: { hives: 1 }, right: 'stop',
        no: { slow: 'Stop first. Hives can be the start of something bigger.', go: 'Hives can be the start of anaphylaxis.' }, why: 'Stopped. Airway, breathing and BP are fine.',
        need: ['line', 'id', 'call'], actNo: { send: 'Not yet. For simple hives the unit may be restarted. Keep it clamped and clean.', half: 'Only after treatment, and only if ordered.' },
        then: { q: 'After diphenhydramine per order, the itch is gone. Now?', options: [
          { text: 'Restart slowly, if it is ordered', ok: true, why: 'New order, slow rate, you stay. It must still finish in the 4 hours.' },
          { text: 'Restart it myself, he looks well', why: 'This needs an order.' },
          { text: 'Give the rest fast, before it returns', why: 'Fast is the wrong way to test an allergy.' }] },
        name: 'Simple hives: mild allergic reaction', sum: '<b>The only reaction where the same bag may go back up</b>, on an order, and only for a few hives. Hives all over? Don’t restart. Wheeze, swelling, low BP or vomiting? Think anaphylaxis: never restart.' },
      { who: 'Mrs. J, 79, heart failure.', base: { hr: 78, sbp: 134, dbp: 72, temp: 98.0, spo2: 96, rr: 18 }, min: 70, now: { hr: 110, sbp: 182, dbp: 98, temp: 98.2, spo2: 86, rr: 32 },
        says: '“I can’t breathe lying down.” Crackles, full neck veins.', look: { neck: 0.9, cyan: 0.5, mental: 2, crackles: 1 }, right: 'stop',
        no: { slow: 'Her lungs are filling now. Slower still adds volume.', go: 'SpO₂ 86% and she fights for air.' }, why: 'Stopped. Too much volume for her heart.',
        need: ['line', 'id', 'call', 'send'], then: { q: 'What does she need right now?', options: [
          { text: 'Sit up, oxygen, diuretic per order', ok: true, why: 'Legs down helps too. Keep the saline as slow as it can go.' },
          { text: 'Lie flat and give a saline bolus', why: 'More volume and flat lungs make it worse.' },
          { text: 'IV antihistamine, then watch her', why: 'This is fluid, not allergy.' }] },
        name: 'Overload: TACO', sum: '<b>Breathless + HIGH BP.</b> The leading cause of reported transfusion deaths. It can come up to 12 hours after the unit.' },
      { who: 'Mr. F, 63.', base: { hr: 84, sbp: 130, dbp: 78, temp: 98.4, spo2: 97, rr: 16 }, min: 50, now: { hr: 108, sbp: 138, dbp: 80, temp: 101.3, spo2: 96, rr: 22 },
        says: 'He shakes with chills. Lungs clear, urine yellow.', look: { flush: 0.8, mental: 1, shake: true }, right: 'stop',
        no: { slow: 'You can’t tell harmless fever from dirty or wrong blood by looking.', go: 'Up 2.9 °F with chills is a reaction until proven otherwise.' }, why: 'Stopped. Up 2.9 °F, with chills.',
        need: ['line', 'id', 'call', 'send'], then: { q: '“Isn’t that just a common fever?”', options: [
          { text: 'Maybe. The lab rules out worse first', ok: true, why: 'Wrong blood and germs start the same way. Cultures and acetaminophen per order.' },
          { text: 'Yes, so restart after acetaminophen', why: 'That would hide the warning and keep the blood running.' },
          { text: 'Yes, so there is no need to report it', why: 'Every reaction is reported.' }] },
        name: 'Fever and chills', sum: '<b>Often harmless, but you can’t know yet.</b> Fever with <b>falling BP</b>: think germs in the bag. Cultures and antibiotics fast, per order.' },
      { who: 'Ms. K, 51.', base: { hr: 86, sbp: 124, dbp: 72, temp: 98.6, spo2: 97, rr: 16 }, min: 90, now: { hr: 122, sbp: 84, dbp: 48, temp: 100.8, spo2: 82, rr: 36 },
        says: 'Suddenly gasping. Pink froth. Neck veins flat.', look: { cyan: 0.8, pallor: 0.3, mental: 2, neck: -0.6, sweat: 0.5, crackles: 1 }, right: 'stop',
        no: { slow: 'She is crashing. Stop.', go: 'SpO₂ 82% and BP 84/48.' }, why: 'Stopped. Rapid response called.',
        need: ['line', 'id', 'call', 'send'], then: { q: 'What do you expect for her?', options: [
          { text: 'Breathing support, and support for the BP', ok: true, why: 'Oxygen, maybe a ventilator. Fluid or a pressor per order.' },
          { text: 'A diuretic, just as for any wet lung', why: 'BP is 84/48. Leaky lungs, not too much volume.' },
          { text: 'The rest of the unit once SpO₂ is up', why: 'Never this unit again.' }] },
        name: 'Lung injury: TRALI', sum: '<b>Breathless + LOW BP, often fever.</b> During or within 6 hours. Early on it can look like overload, dirty blood or anaphylaxis: <b>stop first, sort later</b>.' }
    ]
  };

  /* ---------- 7) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'lungs', label: 'Throat tight, hoarse, wheeze', when: 'often within minutes', sev: 'critical', signs: ['Swelling, hives or none, vomiting', 'BP falls'], do: ['<b>Stop the blood. IM epinephrine per protocol</b>, oxygen, rapid response', '<b>Say:</b> “Anaphylaxis during a transfusion. Blood is stopped. I need epinephrine now.”'] },
    { icon: 'virus', label: 'High fever and falling BP', when: 'think germs in the bag', sev: 'critical', signs: ['Hard shaking chills, fast pulse', '<b>With a falling BP, any reaction fever counts:</b> up 1.8 °F, to 100.4 °F or more', 'Platelets are the usual suspect'], do: ['<b>Stop.</b> Keep the bag for culture. Blood cultures, then antibiotics fast, per order', '<b>Say:</b> “Temp went from 98.4 to 102.6 during platelets. BP is 84 over 46. I think the unit may be contaminated.”'] },
    { icon: 'drop', label: 'Sedated patient, dark urine', when: 'nobody can say “my back hurts”', sev: 'critical', signs: ['BP drops with no other reason', 'Oozing from IV sites, pain at the IV, red or brown urine'], do: ['<b>Stop. Read the band and the bag again</b>', '<b>Say:</b> “Possible wrong blood. Transfusion is stopped at 40 mL. BP is 86 over 48, urine is red.”'] },
    { icon: 'clock', label: 'Breathless hours after the unit', when: 'up to 12 hours', sev: 'severe', signs: ['New oxygen need, crackles', 'BP high (overload) or low (lung injury)'], do: ['Oxygen, vital signs, call. It still counts as a reaction', '<b>Say:</b> “She finished a unit 5 hours ago. Now SpO₂ is 87% on room air. Could this be the blood?”'] },
    { icon: 'warn', label: '“Just hang it, we’re busy”', when: 'you are pushed to skip the check', sev: 'severe', signs: ['One checker, or a check at the desk', 'Two patients’ units in one hand'], do: ['<b>Stop and check at the bed.</b> It takes about a minute', '<b>Say:</b> “I can’t spike it until we both read the band. Come with me now, please.”'] }
  ] };

  /* ---------- 8) massive transfusion ---------- */
  D.points = { items: [
    { icon: 'blood', label: 'Balance', sev: 'critical', text: 'Red cells, plasma and platelets close to <b>1:1:1</b>, per protocol. Less clear fluid.' },
    { icon: 'bolt', label: 'Calcium', sev: 'severe', text: 'Citrate in the bags binds it. Tingling, twitching, long QT, low BP. Replace per protocol when <b>ionized Ca²⁺ is under 1.12 mmol/L</b>.' },
    { icon: 'thermo', label: 'Warm', sev: 'moderate', text: 'Blood warmer, blankets, warm room. Cold blood does not clot, and the heart gets irritable.' },
    { icon: 'pulse', label: 'Potassium', sev: 'info', text: 'It leaks out of stored cells. Fast units push it up: <b>watch for tall, peaked T waves</b>.' }
  ] };
  D.tiles = [
    { icon: 'tag', sev: 'critical', title: 'Fast, but never blind', text: 'Every unit still gets a check: band, tag, bag. Give one person the job.<span class="bld-lk"><a class="btn btn-ghost" href="' + HYP + '">Hypovolemic shock</a><a class="btn btn-ghost" href="' + COA + '">Coagulopathies</a></span>' },
    { icon: 'hand', sev: 'info', title: 'Patient says no to blood', text: 'Talk alone, ask product by product, chart it, tell the team early. There is a lot to offer.<span class="bld-lk"><a class="btn btn-ghost" href="' + ANE + '">Anemia: options</a></span>' }
  ];

  /* ---------- 9) mini case ---------- */
  D.case = {
    title: 'Mrs. L, 74, heart failure',
    intro: 'Hgb 6.7, no bleeding, tired and pale. Consent is signed. Order: one unit of red cells.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'temp', label: 'Temp', unit: '°F' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    start: { hr: 84, sbp: 138, dbp: 76, temp: '98.2', spo2: 95 },
    steps: [
      { label: 'Ready', cue: 'The blood bank calls: the unit is ready. Her only IV has just leaked.', options: [
        { text: 'Pick up the unit now, then look for a vein', why: 'The clock starts when it leaves the refrigerator.' },
        { text: 'New IV and vital signs first, then pick it up', ok: true, why: 'Ready patient first, then blood.' },
        { text: 'Pick it up and keep it in the unit refrigerator', why: 'Only a monitored blood refrigerator is safe.' },
        { text: 'Ask for two units now to save a second trip', why: 'One unit is ordered, and extra volume is her danger.' }] },
      { label: 'Check', cue: 'A colleague at the desk: “I checked it when it came up. Just hang it.”', options: [
        { text: 'Hang it, since a second person did check it', why: 'A desk check never sees the wristband.' },
        { text: 'Read the tag and bag alone, then hang it', why: 'You need a second person, or a scanner if your policy allows.' },
        { text: '“Come to the bed. We read the band together.”', ok: true, why: 'Patient, band, order, tag, bag. All match.' },
        { text: 'Compare it with the room number and name', why: 'A room number is not an identifier.' }] },
      { label: 'Rate', cue: 'All matches. Her heart is weak. What is the plan?', options: [
        { text: 'Slow start, stay 15 min, then a slow ordered rate', ok: true, why: 'And still done in 4 hours. Ask if a diuretic is planned.' },
        { text: 'Run it over 6 hours to protect her heart', why: 'The limit is 4 hours. Ask the blood bank to split the unit.' },
        { text: 'Run it wide open so the volume is over sooner', why: 'Fast volume is how overload starts.' },
        { text: 'Mix it with 500 mL of saline so it runs easily', why: 'More volume for a weak heart.' }] },
      { label: 'Breathless', cue: 'At 75 minutes she sits bolt upright, coughing. Crackles, full neck veins.', vitals: { hr: 114, sbp: 178, dbp: 97, temp: '98.4', spo2: 86 }, options: [
        { text: 'Cut the rate in half and recheck in 15 minutes', why: 'She is in trouble now.' },
        { text: 'Push furosemide through the blood tubing', why: 'No drugs in this line, and the blood would still be running.' },
        { text: 'Lay her flat and raise her legs', why: 'That sends more blood to full lungs.' },
        { text: 'Stop the blood, keep her upright, oxygen, call', ok: true, why: 'Breathless with high BP: think overload (TACO). New tubing, saline as slow as it can go.' }], after: { hr: 92, sbp: 146, dbp: 80, temp: '98.4', spo2: 95 } },
      { label: 'The rest', cue: 'After a diuretic per order she breathes easily. 220 mL is left in the bag.', ask: 'What do you do with it?', options: [
        { text: 'Restart it slowly, as she looks well again', why: 'Only simple hives may be restarted, and only on an order.' },
        { text: 'Send bag and tubing to the blood bank, report it', ok: true, why: 'Plus samples per policy. Chart the time, the volume in and what you did.' },
        { text: 'Throw it away and chart “well tolerated”', why: 'The blood bank needs the bag and the report.' },
        { text: 'Keep it cold in case tonight’s Hgb is low', why: 'An opened unit is never saved.' }] }
    ],
    summary: '<b>Patient ready, then blood. Check at the bed. Slow start. Breathless = stop.</b> Tell the next shift: watch her lungs for 12 hours, and flag her for next time: slower, smaller, diuretic plan first.'
  };

  /* ---------- 10) exam panel + questions ---------- */
  var TP = {
    txr: 'Transfusion reactions (e.g., TRALI, TACO)',
    tx: 'transfusion of blood products, exchange transfusions, massive transfusions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Hematology and Immunology', icon: 'drop', items: ['f. ' + TP.txr] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.tx] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg] }
    ],
    source: 'A supporting skill, not a numbered test-plan item: it covers giving blood and the first actions in a reaction. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Bedside check', plan: [TP.tx], q: 'At the bedside, Mr. H’s name matches the blood bank tag. His ID number on the wristband differs from the tag by one digit. The unit is needed soon. What should the nurse do?',
      options: ['Give it, since the name and the blood type match', 'Correct the digit on the tag and have it co-signed', 'Ask him to confirm his birth date, then start it', 'Hold the unit and call the blood bank'], answer: 3,
      why: 'One wrong digit can mean another patient. Nobody “fixes” a tag at the bed, and a matching name is not enough.' },
    { tag: 'First action', plan: [TP.txr, TP.emerg], q: 'Ten minutes into a unit of red cells, Ms. N has chills and low back pain. BP fell from 122/70 to 94/52. Which action comes first?',
      options: ['Call the provider and report the vital signs', 'Stop the transfusion at the roller clamp', 'Give acetaminophen for the chills', 'Send a urine sample for hemoglobin'], answer: 1,
      why: 'This may be the wrong blood. Every mL counts, so stop first. Then new tubing with saline, recheck the ID, call, and send samples.' },
    { tag: 'Keeping the vein open', plan: [TP.txr], q: 'The nurse has stopped a transfusion for a suspected reaction. How should the IV be kept open?',
      options: ['Run saline with new tubing, joined at the IV hub', 'Open the saline side of the same Y tubing', 'Flush the blood tubing with 20 mL of saline', 'Lock the IV and leave the blood tubing attached'], answer: 0,
      why: 'The old tubing still holds blood. Opening its saline side or flushing it pushes that blood into the patient.' },
    { tag: 'Overload', plan: [TP.txr], q: 'An hour into his second unit, Mr. D, 80, is breathless. BP 176/96 (was 136/78), temperature unchanged, crackles, full neck veins. The blood is stopped. What should the nurse expect next?',
      options: ['A saline bolus and flat positioning', 'IM epinephrine and an antihistamine', 'Upright position, oxygen and a diuretic', 'Blood cultures and broad antibiotics'], answer: 2,
      why: 'Breathless with high BP and full neck veins points to overload (TACO). Fluid would make it worse. No sign of allergy or infection.' },
    { tag: 'Compatibility', plan: [TP.tx], q: 'Mrs. S is B positive. Which red cell unit can she receive?',
      options: ['A positive', 'AB positive', 'O negative', 'AB negative'], answer: 2,
      why: 'O cells carry no A or B flags, and Rh negative cells are fine for an Rh positive patient. A and AB cells both carry the A flag, which her plasma attacks.' },
    { tag: 'Tubing and fluids', plan: [TP.tx], q: 'Mr. C has one IV, with lactated Ringer’s running. A unit of red cells is ready to be picked up. What is the best plan?',
      options: ['Run the blood with the Ringer’s to dilute it', 'Place a second IV and use only saline with the blood', 'Change the Ringer’s to 5% dextrose for the blood', 'Pause the Ringer’s and spike blood on that same tubing'], answer: 1,
      why: 'Calcium in Ringer’s can clot the blood, and dextrose can burst the cells. Blood gets its own filter set, primed with saline.' },
    { tag: 'Time limit', plan: [TP.tx], q: 'Hospital policy counts the 4 hours from the time a unit leaves the refrigerator. A unit left at 13:00 and was started at 13:25. At 17:00, 60 mL is still in the bag. The patient is well. What should the nurse do?',
      options: ['Take it down and chart the volume given', 'Finish the last 60 mL over 30 minutes', 'Let it run until 17:25, then stop it', 'Change the tubing and finish the bag'], answer: 0,
      why: 'Four hours from 13:00 is 17:00, so the time is up. Some hospitals count from the spike: know your policy. New tubing does not make old blood safe.' },
    { tag: 'Massive transfusion', plan: [TP.tx, TP.emerg], q: 'After 8 fast units, Mr. W’s bleeding slows. His fingers twitch, the QT is long, and BP drifts down. Temperature is 97.9 °F. Which result should the nurse look at first?',
      options: ['Hemoglobin level', 'Serum magnesium', 'Serum lactate', 'Ionized calcium'], answer: 3,
      why: 'Citrate in the bags binds calcium: twitching, long QT and a weak heartbeat. Replace it per protocol. Potassium matters too, but would show as peaked T waves.' },
    { type: 'sata', tag: 'Stop or go', plan: [TP.txr, TP.tx], q: 'For which patients should the nurse stop the transfusion now? Select all that apply.',
      options: ['Temperature 98.0 before, 98.7 °F now, feels well', 'New hives on the arms, breathing normally', 'Temperature 98.4 before, 101.0 °F now, shivering', 'New wheeze and swollen lips', 'BP 118/70 before, 126/74 now, asking for lunch'], answer: [1, 2, 3],
      why: 'Hives, fever up 2.6 °F with chills, and airway swelling are all reactions: stop. Only the simple hives may be restarted later, on an order. The other two are normal changes.' }
  ];

  D.refs = {
    list: [
      'AABB, America’s Blood Centers, American Red Cross, Armed Services Blood Program. Circular of Information for the Use of Human Blood and Blood Components. June 2024.',
      'Shah A, Klein AA, Agarwal S, et al. Association of Anaesthetists guidelines: the use of blood components and their alternatives. Anaesthesia. 2025. PMC11885198.',
      'Ackfeld T, Schmutz T, Guechi Y, Le Terrier C. Blood transfusion reactions: a comprehensive review of the literature including a Swiss perspective. J Clin Med. 2022;11(10):2859. PMC9144124.',
      'Al-Riyami AZ, Al-Hashmi S, Al-Arimi Z, et al. Recognition, investigation and management of acute transfusion reactions: consensus guidelines for Oman. Sultan Qaboos Univ Med J. 2014;14(3):e306. PMC4117654.',
      'Mordiffi SZ, Wan SW, Lee SY, et al. Optimizing monitoring frequency during blood transfusions: a review of guidelines and a retrospective cohort to define a 7-point schedule. Nurs Rep. 2025;15(12):421. PMC12735709.',
      'Cywinski JB, et al. Blood products transfusion. In: Basic Sciences in Anesthesia. Springer; 2018:465. PMC7121298.',
      'Storch EK, Rogerson B, Eder AF. Trend in ABO-incompatible RBC transfusion-related fatalities reported to the FDA, 2000-2019. Transfusion. 2020;60(12):2867-2875. doi:10.1111/trf.16121',
      'US Food and Drug Administration. Fatalities reported to FDA following blood collection and transfusion: annual summary for FY2022.',
      'Centers for Disease Control and Prevention. National Healthcare Safety Network Biovigilance Component: Hemovigilance Module Surveillance Protocol.',
      'Vlaar APJ, Toy P, Fung M, et al. A consensus redefinition of transfusion-related acute lung injury. Transfusion. 2019;59:2465-2476. doi:10.1111/trf.15311',
      'AABB. Association Bulletin 19-02 (use of group O red blood cells). 2019.',
      'Joint Commission. National Patient Safety Goal NPSG.01.03.01: eliminate transfusion errors related to patient misidentification. Replaced for hospitals on January 1, 2026 by the National Performance Goals (Goal 1: right patient, right care).',
      'Code of Federal Regulations. 21 CFR 606.151: compatibility testing.',
      'Merck Manual Professional Edition. Technique of transfusion.',
      'Nickel B, Gorski L, Kleidon T, et al. Infusion therapy standards of practice, 9th edition. J Infus Nurs. 2024;47(1S suppl 1):S1-S285.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the five publications with a PMC number were opened in full text and searched for time limits, filters, monitoring and reactions. The FDA, CDC, AABB, Joint Commission, Merck and Storch items were checked in search extracts only. The infusion standards and the Hartjes book are listed as further reading and were not opened for this page. Sources differ on the start of the 4 hours, the 30-minute return rule (Canada uses 60), A plasma in emergencies, the first rate, tubing changes, IV size and how often to take vital signs. Your blood bank and hospital policy come first.',
    disclaimer: 'For education only. Patients, unit numbers and labels are fictional and pictures are simplified. Follow provider orders, your transfusion policy and your blood bank, and get checked off before you give blood.'
  };

  window.SHOCK_DATA = D;
})();
