/*!
 * ppe-data.js — content for the nursing skill page modules/skills/isolation-ppe.html.
 * Original wording and drawings for ICU Training. Components: assets/skills/ppe.js (format notes at its top).
 *
 * NUMBERS AND WHERE THEY COME FROM   [F] full text read   [S] search summary or extract only   [T] usual bedside teaching, no single source
 *  - Sign for each germ, gown + gloves / surgical mask / respirator: CDC isolation guideline 2007 (Siegel) [F]; norovirus moved to contact, CDC 2019 update [S];
 *    COVID-19 = N95 or higher, gown, gloves, eye protection: CDC [S]; C. auris and CRE = contact: CDC [S]. Measles: N95 for all staff, immune or not: CDC [S]
 *  - COVID-19 on the door: CDC names the gear, hospitals choose the sign; airborne + contact comes closest [T]
 *  - Meningococcal: droplet for the first 24 h of antibiotics [F]. Pertussis: droplet, 5 days of antibiotics [F]
 *  - Measles: airborne until 4 days after the rash starts [F]; measles air up to 2 h [S]. Varicella and disseminated zoster: until lesions are dry and crusted [F]
 *  - Influenza: 7 days from onset or 24 h after fever and symptoms resolve, whichever is longer: CDC [S], same as the pneumonia page
 *  - TB: 3 negative smears, or another cause proven: CDC [S], same as the pneumonia page
 *  - C. diff: at least 48 h after diarrhea stops, or the whole stay: CDC [S]. Norovirus: at least 48 h after symptoms stop: CDC [S] (one state asks for 72 h [S])
 *  - C. diff hands: soap and water [F, 2007]; CDC's newer hand page keeps gel as routine and soap and water for outbreaks, gloves always [S]. Page states both.
 *  - Shingles in one spot, normal immune system, covered = standard [F]
 *  - Protective environment: allogeneic stem cell transplant; positive pressure, filtered air, no flowers or plants; no routine gown/mask/gloves [F]. Neutropenia: per hospital policy [S]
 *  - Unknown rash + fever: spots with cough and runny nose = airborne; blisters = airborne + contact; tiny purple spots = droplet for 24 h of antibiotics [F, Table 2]
 *  - PPE on: gown, mask or respirator, goggles or shield, gloves. Off, example 1: gloves, goggles, gown, mask. Example 2: gown with gloves, goggles, mask.
 *    Respirator comes off after leaving the room and closing the door; bottom strap first: CDC poster [S]
 *  - 46% of glove and gown removals (200 of 435) left contamination on skin or clothes: Tomas 2015 [S]. Gloves off before gown raised hand contamination: Okamoto 2019 [S]
 *  - Fit test before first use and every year, again if the face changes; seal check every time; no facial hair under the seal; loose hood PAPR needs no fit test: OSHA/NIOSH [S]
 *  - Hand gel until dry, about 20 s; soap rub at least 15 s: CDC [S]. Five moments: WHO, described in our own words [S]
 *  - Negative pressure room: 6 air changes/h (older) or 12 (new), door closed, check pressure daily with a visible test even if there is a monitor [F]
 *  - Air 99.9% clean: 35 min at 12 air changes/h, 69 min at 6: CDC table [S]; script: ln(1000)/12*60 = 34.5, /6*60 = 69.1
 *  - Transport: only if needed, mask on the patient, cover wounds, tell the other side [F]. Intubated: filter on the exhaled side of the circuit [T]
 *  - Aerosol-making procedures: CDC 2007 [F]. Code blue: suspected or confirmed COVID-19 = put on PPE, then begin CPR: AHA 2022 interim guidance and newsroom [S];
 *    AHA 2025: PPE during CPR is reasonable [S]. Same order for TB and other airborne germs, and gloves-and-start for touch germs: usual practice, not a quoted guideline [T]
 *  - Droplet sign: mask; eye cover only for expected splash. CDC 2007 makes no recommendation on routine eye cover (unresolved issue) [S]; some state signs ask for it [S]
 *  - C. auris: some quats do not work, use an EPA List P product; C. diff: EPA List K: CDC [S]
 *  - Needle stick: wash with soap and water, flush splashes with water, irrigate eyes: NIOSH [S]. HIV medicine: as soon as possible, within 72 h, 28 days; last test at 12 weeks: 2025 USPHS guideline [S]
 *  - Hepatitis B: HBIG + vaccine best within 24 h; hepatitis C: blood test within 48 h, then 3-6 weeks and 4-6 months if the source is positive or can't be tested: same as the liver disease page, MMWR 2020 [S]
 */
(function () {
  'use strict';
  var D = {}, PNA = '../pulmonary/acute-respiratory-infection.html', LIV = '../gastrointestinal/liver-disease.html';
  var TP = {
    inf: 'Infectious diseases', hai: 'Healthcare-associated infections', prev: 'Monitor and implement strategies to prevent hospital acquired infections',
    fam: 'Provide patient and family-centered care', tr: 'intrahospital transport', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Isolation' }],
    end: 'Gloves off, hands clean?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Pneumonia', href: PNA, icon: 'lungs' },
      { label: 'Related: Liver disease (hepatitis B and C)', href: LIV, icon: 'drop' }
    ]
  };
  D.page = {
    title: 'Isolation and PPE',
    lead: 'Pick the sign. Dress for it. Undress without spreading it.',
    eyebrow: 'Nursing skills · Safety',
    format: { type: 'skill', label: 'Skill', min: 15 },
    hero: ['#0b2545', '#0d5c63', '#e8590c'],
    chips: ['Sign first', 'Front is dirty', 'Hands, every time', 'Stuck? Wash, tell, go'],
    sections: [
      { id: 'sign', nav: 'Door signs', title: 'Pick the door sign', components: ['ngtabs@signTabs', 'ppgame', 'ppsigns'] },
      { id: 'dress', nav: 'Dress + undress', title: 'Dress the nurse', components: ['ngtabs@dressTabs', 'ppdress', 'ppfit'] },
      { id: 'hands', nav: 'Hands', title: 'Five moments for clean hands', components: ['pphands'] },
      { id: 'icu', nav: 'ICU specials', title: 'ICU specials', components: ['ngtabs@icuTabs', 'ppair', 'points', 'ppstop'] },
      { id: 'stick', nav: 'Needle stick', title: 'Stuck or splashed', components: ['ngtabs@stickTabs', 'foorder', 'pptime'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'The cough in bed 9', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };
  D.signTabs = { tabs: [{ label: 'Play: 12 patients', icon: 'ppdoor', show: ['ppgame'] }, { label: 'The six signs', icon: 'grid', show: ['ppsigns'] }] };
  D.dressTabs = { tabs: [{ label: 'On and off', icon: 'ppgown', show: ['ppdress'] }, { label: 'N95 or PAPR', icon: 'ppn95', show: ['ppfit'] }] };
  D.icuTabs = { tabs: [{ label: 'Air room', icon: 'ppfan', show: ['ppair'] }, { label: 'Code, CT, visitors', icon: 'bed', show: ['points'] }, { label: 'When does it stop?', icon: 'clock', show: ['ppstop'] }] };
  D.stickTabs = { tabs: [{ label: 'What to do', icon: 'ppneedle', show: ['foorder'] }, { label: 'The clock', icon: 'clock', show: ['pptime'] }] };

  /* ---------- 1) signs ---------- */
  D.ppsigns = { start: 'enteric', signs: [
    { id: 'std', label: 'Standard', sub: 'everyone', color: '#dfe5ec', ink: '#0b2545', icon: 'ppgel', wear: ['gel', 'gloves', 'eye'], who: '<b>Every patient, every time.</b>', room: 'Any room.', hands: 'Gel, before and after. Gloves for wet things. Mask and eye cover if it can splash.' },
    { id: 'contact', label: 'Contact', sub: 'by touch', color: '#ffd43b', ink: '#0b2545', icon: 'ppglove', wear: ['gel', 'gown', 'gloves'], who: 'MRSA, CRE, <i>Candida auris</i>.', room: 'Single room. Own stethoscope, cuff, thermometer.', hands: 'Gel before and after.' },
    { id: 'enteric', label: 'Contact enteric', sub: 'stool', color: '#a4693d', ink: '#fff', icon: 'pptoilet', wear: ['gown', 'gloves', 'soap'], who: '<i>C. diff</i>, norovirus.', room: 'Single room, own toilet or commode. <b>Cleaner that kills spores.</b>', hands: '<b>Soap and water on the way out.</b> Gel does not kill spores.' },
    { id: 'droplet', label: 'Droplet', sub: 'cough, sneeze', color: '#51b364', ink: '#0b2545', icon: 'drop', wear: ['gel', 'mask'], who: 'Flu, whooping cough, meningococcal (first 24 h).', room: 'Single room. The door may stay open.', hands: 'Gel before and after. Eye cover if it can splash.' },
    { id: 'airborne', label: 'Airborne', sub: 'floats in air', color: '#3b8ee0', ink: '#0b2545', icon: 'ppfan', wear: ['n95', 'door', 'fan'], who: 'TB, measles, chickenpox, shingles all over.', room: '<b>Negative pressure. Door closed.</b>', hands: 'Gel before and after.' },
    { id: 'protect', label: 'Protective', sub: 'guards patient', color: '#c9b3f2', ink: '#0b2545', icon: 'ppshield', wear: ['gel', 'door', 'flower'], who: 'Donor stem cell transplant. Very low neutrophils: <b>per your policy</b>.', room: 'Clean air blows <b>out</b>. No plants or flowers. No sick visitors.', hands: '<b>Hand cleaning does the most.</b>' }
  ], note: 'Colors and names differ between hospitals. <b>Follow the sign on your door.</b> Not sure? Start with the stricter one, then ask infection prevention.' };

  D.ppgame = { ask: 'Which sign? Some doors need two.', items: [
    { who: 'Mrs. A, 74, six watery stools', clue: '<b><i>C. diff</i> test is positive.</b> She had antibiotics last week.', ans: ['enteric'], wear: ['gown', 'gloves', 'soap'], why: 'Spores live on hands and rails. Most hospitals: <b>soap and water</b>, and a cleaner that kills spores.', tip: { contact: 'Close. Gown and gloves, yes. But gel does not kill these spores.' } },
    { who: 'Mr. B, 61, leg abscess', clue: 'Culture grows <b>MRSA</b>. The dressing is wet.', ans: ['contact'], wear: ['gel', 'gown', 'gloves'], why: 'MRSA rides on hands and equipment. Your policy may limit this sign to some MRSA patients.', tip: { enteric: 'No stool problem here, and gel works on MRSA.' } },
    { who: 'Ms. C, 45, sudden vomiting', clue: 'Diarrhea too. Two nurses have it now. <b>Norovirus.</b>', ans: ['enteric'], wear: ['gown', 'gloves', 'soap'], why: 'Gel is weak against norovirus. <b>Soap and water.</b> Mask if she is vomiting.', tip: { contact: 'Close. But think about which hand cleaning works.' } },
    { who: 'Mr. D, 68, fever and body aches', clue: 'Cough, SpO₂ 90%. <b>Influenza A positive.</b>', ans: ['droplet'], wear: ['gel', 'mask'], why: 'Big drops, short range: a surgical mask at the door. <b>N95 for intubation or bronchoscopy.</b>', tip: { airborne: 'Too much for routine flu care. The N95 comes out for intubation or bronchoscopy.' } },
    { who: 'Mrs. E, 70, on high-flow oxygen', clue: '<b>COVID-19 positive</b> since yesterday.', ans: ['airborne', 'contact'], wear: ['n95', 'gown', 'eye', 'gloves'], why: '<b>N95, gown, gloves and eye cover.</b> Many hospitals have one special COVID sign. The air room goes first to patients who need aerosol procedures.', tip: { droplet: 'A surgical mask is not enough here: CDC asks for an N95.' } },
    { who: 'Mr. F, 52, cough for a month', clue: 'Night sweats, weight loss, a hole in the lung on X-ray. <b>TB?</b>', ans: ['airborne'], wear: ['n95', 'door', 'fan'], why: '<b>Suspected is enough.</b> Sign up now, not when the lab calls.', tip: { droplet: 'TB floats and stays in the air. A surgical mask does not protect you.' } },
    { who: 'Ms. G, 29, red eyes, cough', clue: 'Spots began on her face and move down. <b>Measles.</b>', ans: ['airborne'], wear: ['n95', 'door', 'fan'], why: 'It can hang in the air for up to 2 hours. N95 for all; send in staff who are <b>immune</b>.', tip: { droplet: 'Measles spreads much farther than drops.' } },
    { who: 'Mr. H, 66, lymphoma', clue: 'Blisters on his chest, back and legs: <b>shingles all over</b>.', ans: ['airborne', 'contact'], wear: ['n95', 'gown', 'gloves', 'door', 'fan'], why: 'Same rule as <b>chickenpox</b>: air and touch, until every blister is dry and crusted. Staff who are not immune stay out.', tip: { droplet: 'Think of chickenpox: it floats.' } },
    { who: 'Ms. I, 20, stiff neck, purple spots', clue: 'Fever 103. First antibiotic is going in. <b>Meningococcal?</b>', ans: ['droplet'], wear: ['gel', 'mask'], why: 'Droplet for the <b>first 24 hours of antibiotics</b>. Were you near her airway without a mask? Call employee health.', tip: { airborne: 'It travels in drops, not floating air.' } },
    { who: 'Mr. J, 33, coughs until he vomits', clue: '<b>Whooping cough</b> (pertussis) test is positive.', ans: ['droplet'], wear: ['gel', 'mask'], why: 'Droplet until <b>5 days</b> of antibiotics that work.', tip: { airborne: 'It feels airborne, but this one travels in drops.' } },
    { who: 'Mrs. K, 57, chemo last week', clue: 'Neutrophils 200. No infection found.', ans: ['protect'], wear: ['gel', 'door', 'flower'], why: 'Here the sign guards <b>her</b>. Rules differ: many units use it for very low counts, others do not. <b>Clean hands do the most.</b>', tip: { std: 'Many policies add more when neutrophils are this low.' } },
    { who: 'Mr. L, 24, fever and a rash', clue: 'Flat red spots, cough, runny nose. Just flew in. <b>Cause unknown.</b>', ans: ['airborne'], wear: ['n95', 'door', 'fan'], why: 'It could be measles. <b>Start strict, step down later.</b> Blisters? Add contact. Tiny purple spots? Think droplet.', tip: { std: 'Don’t wait for the answer. What is the worst it could be?', droplet: 'What if it is measles? Start with the stricter sign.' } }
  ], bonus: { title: '4 bonus doors', items: [
    { who: 'Mrs. M, 63, from another ICU', clue: 'Skin swab grows <b><i>Candida auris</i></b>. She has no fever.', ans: ['contact'], wear: ['gel', 'gown', 'gloves'], why: 'A fungus that stays on skin and rails for weeks. Some usual wipes fail: <b>use the product on your list for <i>C. auris</i></b> (EPA List P).', tip: { std: 'She looks well, but she sheds it on everything.', enteric: 'It lives on skin, and gel works.' } },
    { who: 'Mr. N, 71, catheter urine', clue: 'Culture: <b>CRE</b>, a bug that carbapenems can’t kill.', ans: ['contact'], wear: ['gel', 'gown', 'gloves'], why: 'Usually for the <b>whole stay</b>. Stopping is infection prevention’s call.', tip: { enteric: 'It is not a spore. Gel works.' } },
    { who: 'Ms. O, 59, pneumonia', clue: 'Sputum grows <b>pneumococcus</b>. Virus tests are negative.', ans: ['std'], wear: ['gel', 'gloves', 'eye'], why: 'Most bacterial pneumonia needs <b>no extra sign</b>.', tip: { droplet: 'Not every cough. Viruses are ruled out.' } },
    { who: 'Mr. P, 48, here for a GI bleed', clue: 'He has <b>HIV</b>, on treatment.', ans: ['std'], wear: ['gel', 'gloves', 'eye'], why: 'Blood is blood: the <b>same care for everyone</b>. A sign would only expose his diagnosis.', tip: { contact: 'Touching him does not spread it.', protect: 'He needs no shield for this.' } }
  ] }, done: '<b>Touch, drops or air?</b> Ask that at every door.', end: '<b>All 16 doors done.</b> No sign does not mean no germs.' };

  /* ---------- 2) dress and undress ---------- */
  D.ppdress = { start: 3, sets: [
    { label: 'C. diff', sub: 'contact enteric', gear: ['gown', 'gloves'] }, { label: 'Flu', sub: 'droplet', gear: ['mask'] },
    { label: 'TB', sub: 'airborne', gear: ['n95'] }, { label: 'COVID-19', sub: 'the full set', gear: ['gown', 'n95', 'eye', 'gloves'] }],
    on: { start: '<b>Tap what comes first.</b> Take only what this door needs.',
      ok: { gel: '<b>Clean hands first.</b>', gown: '<b>Gown.</b> Neck to knees, tie neck and waist.', mask: '<b>Mask.</b> Nose, mouth and chin. Pinch the metal strip.', n95: '<b>N95.</b> Then a seal check, every time.', eye: '<b>Eyes covered.</b> Your own glasses don’t count.', gloves: '<b>Gloves last,</b> over the cuffs.' },
      early: { gel: 'Clean your hands before you touch any gear.', gown: 'Something else comes first.', mask: 'The gown goes on first.', n95: 'The gown goes on first.', eye: 'Mask first: the eye cover sits on top of it.', gloves: 'Gloves go last, so they can cover the cuffs.' },
      extra: { gown: 'A gown is for touch germs, or when you expect a splash.', mask: 'No mask needed for the germ itself. Add one if you expect a splash.', maskair: 'A surgical mask leaks at the sides. This germ needs an N95.', n95: 'An N95 is for airborne germs and COVID, or for aerosol procedures.', eye: 'Only when you expect a splash or a cough in the face. Some hospitals want it for every droplet room: follow your sign.', gloves: 'Gloves only for wet or dirty things.' },
      done: '<b>Ready.</b>' },
    off: { start: '<b>Green = germs on the gear.</b> Don’t let them reach you. What comes off first?',
      ok: { gloves: '<b>Gloves off.</b> Glove touches glove, skin touches skin.', gown: '<b>Gown off.</b> Ties, then pull away from the neck and roll it inside out.', both: '<b>All in one.</b> Pull the gown from the front, roll it inside out, and peel the gloves off with it.', eye: '<b>Eye cover off</b> from behind. Never touch the front.', mask: '<b>Mask off</b> by the ties or loops. Never touch the front.', n95: '<b>N95 off, outside.</b> Bottom strap, then top. Don’t touch the front.', exit: '<b>Out, door closed.</b> N95 still on.', wash: '<b>Good.</b> Clean them any time they may be dirty. Keep going.' },
      bad: { gown: '<b>Dirty gloves at your neck.</b> Untying a gown with gloves on puts germs on your skin.', eye: '<b>Dirty gloves by your eyes and hair.</b>', maskglove: '<b>Dirty gloves on your face.</b>', maskearly: '<b>Too early.</b> Your nose and mouth are bare while dirty gear is still on.', n95: '<b>You are still in the room.</b> You just breathed the air. Step out and shut the door first.', exit: '<b>Dirty gear in the hall.</b> Now the door handle has it. Gown, gloves and eye cover come off inside.', washglove: '<b>Not over gloves.</b> Take them off first.' },
      done: '<b>Clean exit.</b> Hands washed, no germs on you.', dirty: '<b>Hands are clean, but germs reached your {where}.</b> Wash that skin, change what is dirty, and try again.' },
    note: '<b>CDC shows two ways off.</b> 1: gloves, eyes, gown, mask. 2: gown and gloves in one, eyes, mask. Follow yours. In one study <b>46 in 100</b> removals left a marker on skin or clothes. For <i>C. diff</i>, end at the sink.' };

  D.ppfit = { tabs: [
    { id: 'fit', label: 'Fit test', when: 'Once a year', text: '<b>Which N95 fits your face?</b> You wear it in a hood with a bitter or sweet mist. Taste it? It leaks. Again if your face changes: weight, teeth, surgery.' },
    { id: 'seal', label: 'Seal check', when: 'Every time', text: '<b>Is it on right, now?</b> Both hands over it. Breathe out: no air at the edges. Breathe in: it pulls to your face. Air at the nose? Pinch again.' },
    { id: 'papr', label: 'PAPR', when: 'Beard, or no N95 fits', text: '<b>A fan blows filtered air into a hood.</b> A loose hood needs no fit test. Check battery and airflow before you go in. Hard to hear: use hand signs.' }
  ], beard: { label: 'Try it with a beard', text: '<b>No seal.</b> Hair under the edge lets air in. Shave, or use a loose hood PAPR.' } };

  /* ---------- 3) hands ---------- */
  D.pphands = { moments: [
    { label: 'Before you touch', text: '<b>1. Before you touch the patient.</b> Even for a pulse or a handshake.' },
    { label: 'Before a clean job', text: '<b>2. Right before a clean job.</b> Line access, dressing, suction, meds. You touched the rail on the way? Clean again.' },
    { label: 'After body fluid', text: '<b>3. After body fluid, even with gloves.</b> Emptied the urine bag? Gloves off, clean hands, then the next job.' },
    { label: 'After the patient', text: '<b>4. After you touch the patient.</b> Before you touch the chart or your phone.' },
    { label: 'After the room', text: '<b>5. After you touch the things around.</b> Pump alarm, bed rail, vent. You never touched the patient? Still yes.' }
  ], times: [
    { icon: 'ppgel', label: 'Gel: rub until dry', text: 'About 20 seconds. Thumbs, fingertips, between.' },
    { icon: 'ppsoap', label: 'Soap: rub 15 to 20 s', text: 'Hands you can <b>see</b> are dirty, norovirus, <i>C. diff</i>, after the toilet.' }
  ], note: '<b>Sources differ on <i>C. diff</i>:</b> CDC’s newer page allows gel for routine care and asks for soap and water in outbreaks. Many hospitals want the sink every time. Gloves always. Follow your sign.' };

  /* ---------- 4) ICU specials ---------- */
  D.ppair = { views: [
    { id: 'ok', label: 'Working', sev: 'normal', text: '<b>Air goes in and is sucked out.</b> A tissue strip at the door gap bends <b>into</b> the room. Do this check every day, even with a wall monitor.' },
    { id: 'open', label: 'Door open', sev: 'severe', text: '<b>Air spills into the hall.</b> In and out fast, then shut it. Plan your supplies before you go in.' },
    { id: 'fail', label: 'Strip blows out', sev: 'critical', text: '<b>The room has failed.</b> Door shut, N95 on, call facilities and infection prevention. Move the patient to a working room.' },
    { id: 'left', label: 'Patient has left', sev: 'info', text: '' }
  ], ach: [{ v: 12, label: 'New room: 12/h' }, { v: 6, label: 'Old room: 6/h' }], note: 'Numbers = air changes an hour, with perfect mixing. Your policy sets the wait. Never run a protective room and an air room the same way: one blows out, the other pulls in.' };

  D.points = { items: [
    { icon: 'heart', label: 'Code blue', sev: 'critical', text: '<b>COVID, TB or another germ in the air: gear first, then compressions.</b> CPR, bagging and intubation spray fine drops. Call the code, dress fast, few people in, door shut. A runner stays outside. Keep a full set at the door. <b>Touch germs only (MRSA, <i>C. diff</i>)? Don’t let a gown hold up compressions:</b> gloves on and start, per your policy.' },
    { icon: 'lungs', label: 'Tube, suction, scope', sev: 'severe', text: '<b>Procedures that make mist:</b> intubation, open suction, bronchoscopy. Eye cover, gown, gloves. <b>N95</b> for TB, COVID, flu and other lung germs. Air room if you have one. Closed suction helps.' },
    { icon: 'bed', label: 'Going to CT', sev: 'moderate', text: '<b>Is the trip needed?</b> Mask on the patient, wounds covered, clean sheet. Tell CT the sign <b>before</b> you leave. Take dirty gear off, clean hands, fresh gear for the ride if you will touch. <b>Intubated?</b> Filter on the breathing-out side.' },
    { icon: 'steth', label: 'Shared things', sev: 'info', text: '<b>Leave it in the room.</b> If it must come out, wipe it and let it <b>stay wet for the time on the label</b>. Spores: bleach or another product labeled for <i>C. diff</i> (EPA List K). Usual wipes don’t do it.' },
    { icon: 'user', label: 'Visitors', sev: 'normal', text: '<b>Show, don’t just point.</b> Help with gear and hands. Sick visitors wait at home, or use video. Explain: “The sign is about the germ, not about you.”' },
    { icon: 'eye', label: 'The lonely patient', sev: 'moderate', text: '<b>Isolated patients can get fewer visits.</b> Look in often, group your tasks, call light in reach, phone or video with family. Falls and skin need the same checks.' }
  ] };

  D.ppstop = { title: 'Earliest day the sign can come down', bars: [
    { label: 'Flu', days: 7, text: '<b>7 days,</b> or 24 h after fever and symptoms end if that is later' },
    { label: 'Whooping cough', days: 5, text: '<b>5 days</b> of antibiotics' },
    { label: 'Measles', days: 4, text: '<b>4 days</b> after the rash starts' },
    { label: 'C. diff', days: 2, text: '<b>48 h</b> after diarrhea stops. Many keep it the whole stay' },
    { label: 'Norovirus', days: 2, text: '<b>48 h</b> after symptoms stop' },
    { label: 'Meningococcal', days: 1, text: '<b>24 h</b> of antibiotics' }
  ], open: [
    { label: 'TB', text: '3 negative smears, or another cause is proven. If it is TB: treated and getting better, too.' },
    { label: 'Chickenpox', text: 'Every blister dry and crusted.' },
    { label: 'COVID-19', text: 'Depends on how sick, and on immunity. Ask.' },
    { label: 'MRSA, CRE, C. auris', text: 'Infection prevention decides. Often the whole stay.' }
  ], note: '<b>You never take a sign down alone.</b> Weak immune system = longer. Per policy, with infection prevention.' };

  /* ---------- 5) exposure ---------- */
  D.foorder = { title: 'A bloody needle went through your glove', prompt: 'Tap what comes <b>next</b>.', items: [
    { t: 'Stop. Make the needle and patient safe', d: 'sharp into the box, hand over the task', no: 'The needle is still in your hand. Nobody else should get stuck.' },
    { t: 'Wash with soap and water', d: 'splash: flush nose, mouth, skin with water; eyes with water or saline. No squeezing, no bleach', no: 'Wash first. It takes a minute.' },
    { t: 'Tell the charge nurse, leave the floor', d: 'your patient is covered, you go', no: 'You can’t leave before someone has your patient.' },
    { t: 'Go to employee health or the ED now', d: 'nights too. Not after the shift', no: 'Tell someone first, so your patient is covered.' },
    { t: 'Blood tests: the source and you', d: 'source tested per your state’s rules: HIV, hepatitis B, hepatitis C', no: 'You need to be at employee health for this.' },
    { t: 'First HIV pills, if they say so', d: 'don’t wait for results if the risk is real', no: 'They look at the risk and draw blood first. It goes fast.' },
    { t: 'Book your follow-up tests, write the report', d: 'which device, how deep, what happened', no: 'Treatment first. Paper later.' }
  ], done: 'Wash, tell, go. In that order, within minutes.' };
  D.pptime = { title: 'How long do you have?', max: 96, start: 2, lanes: [
    { label: 'HIV', zones: [{ to: 24, sev: 'normal', text: '<b>Go now.</b> Pills work best within hours. 28 days, last blood test at 12 weeks.' }, { to: 72, sev: 'moderate', text: '<b>Late, but still go.</b> Up to 72 hours. Every hour counts.' }, { to: 96, sev: 'critical', text: '<b>Past 72 hours.</b> Usually too late for the pills. Still get tested and ask the expert.' }] },
    { label: 'Hepatitis B', zones: [{ to: 24, sev: 'normal', text: '<b>Immune? Usually nothing to do.</b> Not immune: antibodies (HBIG) and vaccine, best within 24 hours.' }, { to: 96, sev: 'moderate', text: '<b>Later than ideal. Still go.</b> Employee health decides on HBIG and vaccine.' }] },
    { label: 'Hepatitis C', zones: [{ to: 48, sev: 'info', text: '<b>No pill prevents it.</b> Blood test now, within 48 hours. If the source has it or can’t be tested, again at 3 to 6 weeks and 4 to 6 months. If you catch it, it can be cured.' }, { to: 96, sev: 'moderate', text: '<b>Baseline test is late. Get it now.</b> Then the same follow-up.' }] }
  ], note: 'Not a treatment order. Employee health, or the national clinician PEP line, decides. Hepatitis details: <a href="' + LIV + '">liver disease lesson</a>.' };

  /* ---------- 6) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'ppfan', label: 'Air room alarm', when: 'TB or measles inside', sev: 'critical', signs: ['The monitor is red, or the tissue strip blows <b>out</b>', 'The door won’t close'], do: ['<b>Door shut, N95 on.</b> Keep others out of that hall', '<b>Say:</b> “Bed 9 has lost negative pressure, TB patient inside. I need facilities now and another air room.”'] },
    { icon: 'ppn95', label: 'Your gear fails inside', when: 'strap snaps, gown tears', sev: 'severe', signs: ['Air at your cheeks, wet mask, blood through the glove'], do: ['<b>Patient safe, then out.</b> Undress in order, clean hands, new gear', '<b>Say:</b> “My N95 broke in the TB room for about 5 minutes. Who do I report to?”'] },
    { icon: 'eye', label: 'Splash in your eye', when: 'blood or lung fluid', sev: 'critical', signs: ['Burning, or nothing at all. <b>It still counts</b>'], do: ['<b>Flush the eye now.</b> Contacts out', '<b>Say:</b> “Blood in my right eye at 03:10. Take my patients. I am going to employee health.”'] },
    { icon: 'thermo', label: 'New rash and fever', when: 'any patient, or you', sev: 'severe', signs: ['Spots with a cough, blisters, or purple dots', 'Patient was in an open bay'], do: ['<b>Mask on the patient, door shut, stricter sign first</b>', '<b>Say:</b> “New rash with fever, could be measles. I need an air room and infection prevention.”'] }
  ] };

  /* ---------- 7) case ---------- */
  D.case = {
    title: 'Mr. V, 52, bed 9',
    intro: 'Admitted for “pneumonia” on 6 L. He tells you: cough for <b>a month</b>, night sweats, 20 lb lost. His brother had TB.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'rr', label: 'Resp', unit: '/min' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    start: { hr: 104, sbp: 118, dbp: 70, rr: 26, spo2: 92 },
    steps: [
      { label: 'Sign', cue: 'No TB test yet. The door has a droplet sign. What now?', options: [
        { text: 'Keep droplet until the first smear is back', why: 'That can take a day. Everyone breathes his air until then.' },
        { text: 'Mask on him, air room, airborne sign now', ok: true, why: 'Suspected is enough. You can always step down.' },
        { text: 'Add gown and gloves to the droplet sign', why: 'TB travels in air. A gown does not help with that.' } ], after: 'He is in the air room.' },
      { label: 'Room', cue: 'Your tissue strip at the door gap blows OUT into the hall.', options: [
        { text: 'Trust the green light on the wall monitor', why: 'The strip shows what the air really does.' },
        { text: 'Prop the door so the pressure can even out', why: 'That sends his air into the hall.' },
        { text: 'Shut the door, call facilities, find another room', ok: true, why: 'A room that blows out is worse than none.' } ], after: 'A second room: the strip bends in.' },
      { label: 'Airway', cue: 'He tires. The team will intubate.', vitals: { hr: 128, sbp: 104, dbp: 62, rr: 38, spo2: 84 }, options: [
        { text: 'N95 or PAPR, eye cover, gown, gloves; few people', ok: true, why: 'Intubation makes mist. Best skilled person, door shut.' },
        { text: 'Surgical masks for speed, since he is crashing', why: 'An N95 takes seconds. A surgical mask leaks.' },
        { text: 'Whole team inside, so that help is close', why: 'Everyone inside breathes it. Helpers wait outside, dressed.' } ], after: 'Tube in.' },
      { label: 'Stick', cue: 'A bloody needle goes through your glove.', vitals: { hr: 108, sbp: 112, dbp: 66, rr: 18, spo2: 96 }, options: [
        { text: 'Finish the shift, then call employee health', why: 'HIV pills work best within hours.' },
        { text: 'Squeeze it hard and wipe with bleach', why: 'No proof it helps. Bleach burns the skin.' },
        { text: 'Wash, hand over, go to employee health now', ok: true, why: 'Soap and water. Then they decide on tests and pills.' } ], after: 'You are back in two hours, first dose taken.' },
      { label: 'CT', cue: 'He needs a chest CT, on the vent. What makes the trip safe?', options: [
        { text: 'Filter on the breathing-out side, CT told first', ok: true, why: 'He can’t wear a mask on a tube. CT clears the room and plans the cleaning.' },
        { text: 'A surgical mask taped over the tube and circuit', why: 'It filters nothing and hides the tube.' },
        { text: 'Tell the CT staff the sign when you arrive', why: 'Too late: the waiting area is full.' } ], after: 'CT done, tube secure.' }
    ],
    summary: '<b>Suspect = isolate.</b> Trust the strip, dress before you help, call ahead. And when you are the one hurt: <b>wash, tell, go</b>.'
  };

  /* ---------- 8) exam + quiz ---------- */
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Multisystem', icon: 'virus', items: [TP.hai, TP.inf] }, { label: 'Nursing actions', icon: 'check', items: [TP.prev, TP.tr, TP.fam, TP.emerg] }],
    source: 'A supporting skill, not a numbered test-plan item of its own. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Sign', plan: [TP.inf], q: 'A patient with cancer has fluid-filled blisters on his face, trunk and both legs. Which precautions come FIRST?',
      options: ['Droplet, with a surgical mask at the door', 'Contact only, with a gown and gloves', 'Airborne and contact, with the door shut', 'Standard, until the swab result is back'], answer: 2,
      why: 'Shingles all over the body spreads like chickenpox: through air and touch. One covered spot in a patient with normal immunity needs only standard precautions.' },
    { tag: 'Take it off', plan: [TP.prev], q: 'You leave the room of a patient with TB. When does the N95 come off?',
      options: ['Outside, after the door is closed', 'Inside, right after the gloves', 'Inside, next to the exhaust vent', 'Outside, just before the next patient'], answer: 0,
      why: 'The room air is the danger. Step out, close the door, then lift it off by the straps, bottom strap first, and clean your hands.' },
    { tag: 'Spores', plan: [TP.hai, TP.prev], q: 'A bladder scanner must leave the room of a patient with C. diff. What makes it safe for the next patient?',
      options: ['Alcohol wipes on the probe and handle', 'A spore-killing product, kept wet as labeled', 'A new plastic cover over the probe', 'The usual unit wipe, used twice and then air-dried'], answer: 1,
      why: 'Alcohol and many usual wipes do not kill spores. The surface must stay wet for the time on the label.' },
    { tag: 'Code blue', plan: [TP.emerg, TP.prev], q: 'A patient with COVID-19 goes into cardiac arrest. You are in the hall in scrubs. What do you do FIRST?',
      options: ['Start compressions, and let the team bring your gear', 'Send in the closest person to start, dressed or not', 'Wait at the door until the whole code team is ready', 'Call the code and put on full gear, N95 included'], answer: 3,
      why: 'Compressions and bagging can spread the virus through the air. Call for help and dress fast, then start. Gear kept at the door saves the seconds.' },
    { tag: 'Seal', plan: [TP.prev], q: 'A nurse passed his yearly N95 fit test in March. In May he has a short beard. What is right?',
      options: ['A tighter bottom strap makes up for the beard', 'His fit test is good until next March', 'He needs a clean shave or a loose-fitting PAPR', 'A surgical mask on top will close the gaps'], answer: 2,
      why: 'Hair under the edge breaks the seal, whatever the fit test said. A loose hood PAPR does not need a face seal.' },
    { tag: 'Transport', plan: [TP.tr, TP.prev], q: 'A patient with influenza, on 3 L nasal cannula, must go to CT. Which step protects others MOST on the way?',
      options: ['An N95 for each person in the hallway', 'A surgical mask on the patient', 'A gown and gloves on the patient', 'A fan on the transport stretcher'], answer: 1,
      why: 'Stop the drops at the source: the mask goes on the patient, over the cannula. Then call ahead so CT is ready.' },
    { tag: 'Needle stick', plan: [TP.emerg], q: 'At 02:00 a nurse is stuck by a needle from a patient with HIV. She has washed the wound. What is the BEST next step?',
      options: ['Hand over her patients and be seen now', 'Wait for the morning employee health clinic', 'Wait until the viral load result is back', 'Send her own blood and finish the shift'], answer: 0,
      why: 'HIV pills work best within hours and are started within 72 hours. The ED covers nights. Results can follow after the first dose.' },
    { tag: 'All that apply', type: 'sata', plan: [TP.prev], q: 'Which moments call for clean hands? Select ALL that apply.',
      options: ['After silencing a pump, without touching the patient', 'After taking off gloves', 'Before opening a central line hub', 'Between a dirty dressing and a clean one, same patient', 'Before leaving an empty hallway'], answer: [0, 1, 2, 3],
      why: 'Things around the patient carry germs, gloves leak and get touched as they come off, and a dirty job before a clean one needs clean hands in between.' }
  ];

  /* ---------- 9) refs ---------- */
  D.refs = {
    list: [
      'Siegel JD, Rhinehart E, Jackson M, Chiarello L; HICPAC. 2007 guideline for isolation precautions: preventing transmission of infectious agents in health care settings. Am J Infect Control. 2007;35(10 Suppl 2):S65-S164. PMCID PMC7119119.',
      'Centers for Disease Control and Prevention. Sequence for putting on and removing personal protective equipment (PPE). cdc.gov.',
      'Centers for Disease Control and Prevention. Clinical safety: hand hygiene for healthcare workers. cdc.gov/clean-hands.',
      'Centers for Disease Control and Prevention. Infection control guidance: SARS-CoV-2; Candida auris; C. diff; measles; seasonal influenza in healthcare settings. cdc.gov.',
      'World Health Organization. My 5 moments for hand hygiene. who.int.',
      'Occupational Safety and Health Administration. Respiratory protection standard, 29 CFR 1910.134. osha.gov.',
      'Tomas ME, et al. Contamination of health care personnel during removal of personal protective equipment. JAMA Intern Med. 2015;175(12):1904-1910.',
      'American Heart Association. 2025 Guidelines for CPR and ECC. cpr.heart.org.',
      'Atkins DL, Sasson C, Hsu A, et al. 2022 interim guidance to health care providers for basic and advanced cardiac life support in adults, children, and neonates with suspected or confirmed COVID-19. Circ Cardiovasc Qual Outcomes. 2022;15(4):e008900. doi:10.1161/CIRCOUTCOMES.122.008900',
      '2025 US Public Health Service guidelines for the management of occupational exposures to HIV and recommendations for postexposure prophylaxis in healthcare settings. Infect Control Hosp Epidemiol. 2025;46:863-873. doi:10.1017/ice.2025.10254',
      'Moorman AC, et al. Testing and clinical management of health care personnel potentially exposed to hepatitis C virus: CDC guidance, United States, 2020. MMWR Recomm Rep. 2020;69(6):1-8.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: the 2007 CDC isolation guideline was read in full. Newer CDC pages, OSHA, WHO, AHA and the needle stick guidelines were checked through published summaries only. “Gear first” in a code comes from COVID-19 guidance. Starting with gloves for touch germs, the filter on transport and “few people in the room” are usual practice. Isolation rules change: your infection prevention team has the last word.',
    disclaimer: 'For education and exam review. Follow your hospital’s policy and your provider’s orders. All patients are fictional.'
  };

  window.SHOCK_DATA = D;
})();
