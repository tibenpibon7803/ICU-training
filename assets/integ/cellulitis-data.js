/*
 * Cellulitis — QUICK-format lesson (Integumentary 5a). Page data for ShockUI + InfectUI (assets/integ/infect.js: ifdepth, ifedge, ifgame) +
 * RenalUI (assets/renal/renal.js: rnpick).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. No source was read in full.
 *  [S] Layers: erysipelas = upper deep skin, sharp raised edge; cellulitis = deeper skin and fat, blurry edge (StatPearls).   [T] impetigo = top skin, honey crust; abscess = pocket of pus.
 *  [S] No pus: aim at strep; pus or abscess: open and drain, culture, MRSA drugs such as TMP-SMX or doxycycline, stronger IV drugs if severe (IDSA 2014, summaries). No newer IDSA guideline was found in December 2026.
 *  [S] MRSA cover without pus: past MRSA, very sick, no response to first drug (IDSA 2011 MRSA guideline summary, Alberta pathway).   [T] injected drugs, puncture injury; vancomycin and cefazolin as usual IV examples.
 *  [S] About 5 days (AHRQ clinician guide).   [T] longer if not better.   [S] Lift the leg, treat what let germs in (AHRQ one-pager, IDSA excerpt).   [T] toe webs and tinea as the way in.
 *  [S] Redness may look the same or slightly larger in the first 1-2 days; pain, heat and fever should ease (AHRQ script). No better at 48 to 72 h: look again. Draw around it before treatment (NICE NG141).
 *  [S] Misdiagnosed: mean 41%, range 19-83% in one review (PMC10406744 abstract); about 30% of admissions (AAFP 2021). Page says "about 1 in 3". Both legs at once is rare: stasis dermatitis far more likely (NEJM Journal Watch).
 *  [S] Look-alikes list: contact dermatitis, stasis dermatitis, phlebitis, gout, lymphedema, DVT, necrotizing fasciitis, septic arthritis (AAFP 2021).   [T] the drawn clues for gout, DVT, tape rash, IV vein.
 *  [S] Dark skin: redness less clear, purple, brown or darker (dermatology review PMC10324847 extract, MSD Manual, NICE).   [T] feel with the back of the hand.
 *  [S] Eye: bulging, pain when the eye moves, weak movement, worse vision; can go to the brain's veins; eye doctor, CT (Merck/MSD Manual, EyeWiki, CHOP).
 *  [S] Bites: cat, hand, puncture, weak immune system = high risk; amoxicillin-clavulanate; hand bites usually left open; rabies check (AAFP 2014, 2023).   [T] human bites.
 *  [S] Diabetes / SGLT2 and genital or perineal infection: FDA 2018.   [T] foot check, bone, glucose; glucose 140-180 matches live page hyperglycemia.html.
 *  [S] Slider "Racing", first hour: pain too big for the skin = call now for a surgeon. High suspicion should lead to early surgical consultation (Fernando 2019, PubMed 29672405, abstract); same rule as necrotizing-fasciitis.html.
 *  [T] Sizes, temperatures, pain scores and hours in the leg slider are made up to teach the pattern. "Pen line" cm are part of the drawing.
 * Drawings: original.  PATIENTS (fictional): game: Mr. A 58, Mrs. B 74, Mr. C 63, Ms. D 41, Mr. E 66, Ms. F 52, Mr. G 45. Quiz patients have no names.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#endo-heme-gi-renal-integ', NF = 'necrotizing-fasciitis.html', WD = '../skills/wound-drain-care.html', IV = '../skills/iv-insertion.html', DM = '../endocrine/diabetes-mellitus.html', SEP = '../shock/distributive.html#septic';

  D.backnav = {
    back: { label: 'Integumentary', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Integumentary', href: LIST }, { label: '5a. Cellulitis' }],
    end: 'Done with cellulitis?',
    next: { pre: 'Next', label: 'IV infiltration', href: 'iv-infiltration.html' },
    endLinks: [{ label: 'Related: Necrotizing fasciitis', href: NF, icon: 'warn' }]
  };
  D.page = {
    title: 'Cellulitis',
    lead: 'A hot, sore, swollen patch. How deep is it, is it growing, and is it really cellulitis?',
    eyebrow: 'CCRN test plan · Integumentary 5a',
    format: { type: 'quick', min: 9 },
    hero: ['#2b0f1d', '#8a2c4a', '#f0a3a0'],
    chips: ['Mark the edge', 'Both legs? Think again', 'Huge pain = surgeon'],
    sections: [
      { id: 'depth', nav: 'How deep', title: 'Key picture: how deep is it?', components: ['ifdepth'] },
      { id: 'edge', nav: 'Mark the edge', title: 'Mark the edge', components: ['ifedge'] },
      { id: 'game', nav: 'Or not?', title: 'Cellulitis or not?', components: ['ifgame'] },
      { id: 'treat', nav: 'Treat it', title: 'Treat it', components: ['rnpick@treat'] },
      { id: 'miss', nav: 'Don’t miss', title: 'Do not miss these', components: ['rnpick@miss'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };
  var TP = { cel: 'Cellulitis', nf: 'Necrotizing fasciitis', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Integumentary', icon: 'hand', items: ['a. ' + TP.cel, 'c. ' + TP.nf] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025).'
  };

  D.ifdepth = {
    start: 'cel',
    items: [
      { id: 'imp', label: 'Impetigo', sub: 'top skin', sev: 'mild', rows: [['eye', 'Looks', 'honey-colored crusts. Spreads by touch.'], ['bolt', 'You do', 'gloves, gown per policy, own towels. Antibiotic cream or pills per order.', 'do']] },
      { id: 'ery', label: 'Erysipelas', sub: 'upper deep skin', sev: 'moderate', rows: [['eye', 'Looks', '<b>raised, shiny, sharp edge.</b> You can feel the step. Face or leg, often with fever.'], ['bolt', 'You do', 'treat like cellulitis without pus: usually strep.', 'do']] },
      { id: 'cel', label: 'Cellulitis', sub: 'deep skin + fat', sev: 'severe', rows: [['eye', 'Looks', '<b>hot, swollen, sore, blurry edge.</b> Usually one side.'], ['bolt', 'You do', 'mark the edge, lift the leg, antibiotic on time, find the way in.', 'do']] },
      { id: 'abs', label: 'Abscess', sub: 'a pocket of pus', sev: 'severe', rows: [['eye', 'Looks', 'a sore lump that feels <b>soft, like a water balloon</b>.'], ['bolt', 'You do', '<b>pus has to come out.</b> Ask for drainage and a culture. Do not squeeze it.', 'do']] },
      { id: 'fas', label: 'Fascia', sub: 'necrotizing', sev: 'critical', rows: [['warn', 'Looks', '<b>not so bad on top, terrible pain.</b> The deep layer dies first.', 'nv'], ['phone', 'You do', '<b>surgeon now.</b> See <a href="' + NF + '">Necrotizing fasciitis</a>.', 'do']] }
    ],
    note: '<b>On dark skin,</b> redness looks purple or brown, or hides. Use the back of your hand: heat, firm, sore. Compare with the other side.'
  };

  D.ifedge = {
    start: 'ok',
    modes: [
      { id: 'ok', label: 'Getting better', max: 72, step: 4, startH: 24, r: [[0, 1], [24, 1.12], [48, 0.82], [72, 0.6]], temp: [[0, 101.8], [24, 100.2], [48, 98.9], [72, 98.6]], pain: [[0, 6], [24, 4], [48, 3], [72, 1]],
        say: [{ to: 8, sev: 'info', text: '<b>Draw it. Write date and time.</b> Start before the first dose if you can. Feel for the edge, don’t just look.' }, { to: 36, sev: 'mild', text: '<b>A little past the line on day 1 can be normal</b> if pain, heat and fever ease. Keep going, check each shift.' }, { to: 60, sev: 'normal', text: '<b>Inside the line.</b> It works. Keep the leg up. Ask: IV to pills?' }, { to: 72, sev: 'normal', text: '<b>Shrinking.</b> Often about <b>5 days</b> of antibiotic is enough. Longer if it heals slowly. Peeling or a dark stain can stay.' }] },
      { id: 'no', label: 'Not better', max: 72, step: 4, startH: 48, r: [[0, 1], [24, 1.2], [48, 1.45], [72, 1.75]], temp: [[0, 101.8], [24, 101.7], [48, 102], [72, 102.4]], pain: [[0, 6], [24, 6], [48, 7], [72, 8]],
        say: [{ to: 20, sev: 'info', text: '<b>Too early to judge.</b> Line on, leg up, dose given on time?' }, { to: 40, sev: 'moderate', text: '<b>Still hot, still sore.</b> Tell the provider at rounds. Look closer: soft lump? Toe webs?' }, { to: 72, sev: 'severe', text: '<b>2 days in and still growing: call.</b> Ask four things: hidden <b>pus</b>? <b>MRSA</b>? leg <b>down</b> all day? <b>Wrong diagnosis</b>?' }] },
      { id: 'race', label: 'Racing', max: 6, step: 1, startH: 3, dusky: 2, r: [[0, 1], [6, 1.9]], temp: [[0, 100.4], [6, 103.1]], pain: [[0, 8], [2, 10], [6, 10]],
        say: [{ to: 1, sev: 'severe', text: '<b>Pain this bad for a small patch?</b> That does not fit. <b>Call now</b> and ask for a surgeon. Stay and watch the edge.' }, { to: 6, sev: 'critical', text: '<b>Past the line in hours, awful pain, dusky skin: surgeon NOW.</b> Think <a href="' + NF + '">necrotizing fasciitis</a>. Don’t wait for a scan or a lab.' }] }
    ],
    note: 'Numbers are made up to show the pattern. A new edge? Draw a second line. Never wipe off the first.'
  };

  D.ifgame = {
    kinds: [{ id: 'y', label: 'Cellulitis', icon: 'check' }, { id: 'n', label: 'Look-alike', icon: 'search' }, { id: 's', label: 'Surgeon now', icon: 'warn' }],
    cases: [
      { pic: 'cel', tone: 'dark', who: 'Mr. A, 58', clue: 'One shin, <b>hot and sore since yesterday</b>. 101.5 °F. Cracked skin between the toes.', a: 'y', name: 'Cellulitis', why: 'One side, fast, hot, and a way in.', act: 'mark the edge, leg up, antibiotic, treat the toes.', no: 'One leg, one day, hot, fever, cracked toes. What does that add up to?' },
      { pic: 'both', tone: 'light', who: 'Mrs. B, 74', clue: '<b>Both</b> shins brown-red for <b>months</b>. Itchy, scaly, swollen. No fever.', a: 'n', name: 'Stasis dermatitis', why: 'Leaky leg veins stain the skin. Both legs at once is rarely infection.', act: 'legs up, skin cream, ask about compression after a pulse check.', no: 'Both legs, for months, no fever. Germs rarely do that.' },
      { pic: 'dvt', tone: 'medium', who: 'Mr. C, 63, bed rest day 5', clue: 'One <b>whole calf bigger</b>, dull ache, a little warm. Skin color almost normal. No fever.', a: 'n', name: 'Possible DVT', why: 'The size changed more than the skin.', act: '<b>call today:</b> leg ultrasound. No SCD on that leg until it is cleared. New chest pain or low SpO₂: rapid response.', no: 'Swelling leads, the skin is nearly normal. Look at the vein, not the skin.' },
      { pic: 'tape', tone: 'medium', who: 'Ms. D, 41', clue: 'A <b>square</b> rash under the old dressing. <b>Itches</b> more than it hurts.', a: 'n', name: 'Contact dermatitis', why: 'Germs don’t draw squares. Tape or cleaner did.', act: 'take it off, rinse, other tape, chart the reaction.', no: 'Look at the shape. And it itches.' },
      { pic: 'toe', tone: 'light', who: 'Mr. E, 66, on furosemide', clue: 'Woke at 3 a.m.: <b>big toe joint</b> red, hot. Even the sheet hurts.', a: 'n', name: 'Gout, most likely', why: 'One joint, overnight, on a diuretic.', act: 'call. A hot joint can also be <b>infected</b>: the provider may need joint fluid.', no: 'The heat sits on one joint. Which crystals do that?' },
      { pic: 'vein', tone: 'dark', who: 'Ms. F, 52', clue: 'Forearm IV, day 4. A sore line runs <b>up the vein</b>. It feels like a cord.', a: 'n', name: 'IV phlebitis', why: 'It follows the vein.', act: 'IV out, warm pack, new site on the other arm. See <a href="' + IV + '">IV care</a>. Pus or fever: call.', no: 'Follow the line. What is under it?' },
      { pic: 'nec', tone: 'medium', who: 'Mr. G, 45', clue: 'Small scrape. Faint color, but <b>pain 10 of 10</b>. Swelling goes past the color. HR 124.', a: 's', name: 'Early necrotizing infection', why: 'The pain is far bigger than the picture.', act: '<b>surgeon and rapid response now.</b> See <a href="' + NF + '">the lesson</a>.', no: 'Compare the pain with the skin. Do they match?' }
    ],
    end: '<b>About 1 in 3 “cellulitis” patients has something else.</b> Ask three things: one side? new and fast? hot and sore? Then: does the pain fit?'
  };

  D.treat = {
    name: 'Treat it', cols: 3, start: 'nopus',
    items: [
      { id: 'nopus', label: 'No pus', icon: 'virus', sev: 'moderate', rows: [['syringe', 'Aim at', '<b>strep.</b> Often cefazolin IV, then pills.'], ['warn', 'Add MRSA cover if', 'sepsis, past MRSA, injected drugs, a puncture, or the first drug fails. Often vancomycin.']] },
      { id: 'pus', label: 'Pus', icon: 'ifpus', sev: 'severe', rows: [['scalpel', 'First', '<b>drain it.</b> Send the culture.', 'do'], ['syringe', 'Aim at', '<b>staph, MRSA too.</b> Pills or IV: how sick is the patient?']] },
      { id: 'up', label: 'Leg up', icon: 'ifup', sev: 'normal', rows: [['ifup', 'You do', '<b>above the heart</b>, on pillows, heel floating. Less swelling, less pain, faster healing.', 'do'], ['warn', 'Careful', 'bad arteries or a cold foot: ask first. SCD on a hot leg: ask first.']] },
      { id: 'door', label: 'The way in', icon: 'iftoe', sev: 'normal', rows: [['search', 'Look', '<b>between the toes</b>, heels, old IV sites, bites, needle marks.'], ['bolt', 'You do', 'dry the toe webs. Ask for fungus cream. If you skip this, it comes back.', 'do']] },
      { id: 'sick', label: 'Sepsis?', icon: 'pulse', sev: 'critical', rows: [['eye', 'See', 'low BP, fast HR, confused, fast breathing.'], ['bolt', 'You do', 'lactate, blood cultures, antibiotics within 1 hour. See <a href="' + SEP + '">Septic shock</a>.', 'do']] }
    ],
    note: 'Drug choice follows allergies, local germs and the order.'
  };
  D.miss = {
    name: 'Do not miss', cols: 4, start: 'eye',
    items: [
      { id: 'eye', label: 'Eye', icon: 'eye', sev: 'critical', rows: [['warn', 'Behind the eye', '<b>bulging, hurts to move, double or worse vision.</b> Can cost the eye and reach the brain.', 'nv'], ['phone', 'You do', '<b>call now:</b> eye doctor, CT, IV antibiotics. Swollen lid, eye itself normal? Milder. Still check vision every shift.', 'do']] },
      { id: 'bite', label: 'Bite', icon: 'ifbite', sev: 'severe', rows: [['warn', 'High risk', '<b>cat, human, hand, deep hole.</b> Cat teeth inject germs deep.'], ['bolt', 'You do', 'rinse well. Expect amoxicillin-clavulanate, often left open. Ask: tetanus? rabies?', 'do']] },
      { id: 'dm', label: 'Diabetes', icon: 'drop', sev: 'severe', rows: [['warn', 'Risk', 'numb feet: <b>little pain, big infection.</b> Bone may be infected.'], ['bolt', 'You do', 'look at both soles. Check glucose. Sore groin or genitals: call now. See <a href="' + DM + '">Diabetes</a>.', 'do']] },
      { id: 'deep', label: 'Deeper', icon: 'flame', sev: 'critical', rows: [['warn', 'Red flags', '<b>pain too big, swelling past the color, dusky, blisters, numb, crackle, shock.</b>', 'nv'], ['phone', 'You do', '<b>one is enough: surgeon now.</b> See <a href="' + NF + '">Necrotizing fasciitis</a>.', 'do']] }
    ]
  };

  D.quiz = [
    { tag: 'The edge', plan: [TP.cel],
      q: 'Leg cellulitis, 20 hours after the first antibiotic dose. The edge is 1 cm past the pen line. Temp fell from 101.8 to 100.0 °F and pain from 7 to 4. What is the BEST action?',
      options: ['Ask for a stronger antibiotic right now', 'Wipe off the old line, draw a new one', 'Go on, draw the new edge with the time', 'Call the surgeon for an urgent look'], answer: 2,
      why: 'Slight spread on day 1 can be normal when fever and pain ease. Keep the first line, add a second one and check each shift. Still growing at 48 hours is different: call.' },
    { tag: 'Two legs', plan: [TP.cel],
      q: 'A patient has had brown-red, itchy, scaly skin on both lower legs for months. No fever, normal WBC. What does this MOST likely show?',
      options: ['Stasis dermatitis from weak leg veins', 'Cellulitis that has crossed over to both legs', 'Necrotizing infection in an early stage', 'Erysipelas with a slow, silent course'], answer: 0,
      why: 'Both sides, months, itch and no fever point to vein disease. Cellulitis is usually one leg, new, hot and sore. Antibiotics do not help stasis dermatitis.' },
    { tag: 'Soft lump', plan: [TP.cel],
      q: 'On day 2 of cefazolin, the thigh is still hot. You feel a sore, soft lump that moves like fluid. What should the nurse expect?',
      options: ['A warm pack and the same drug', 'Drainage, a culture and MRSA cover', 'A tight wrap to push the fluid out', 'Firm pressing on it to empty the pus'], answer: 1,
      why: 'A pocket of pus must be drained. Antibiotics alone reach it poorly. Pus also makes staph, including MRSA, more likely. Squeezing can push germs deeper.' },
    { tag: 'Eye', plan: [TP.cel, TP.emerg],
      q: 'A patient with sinusitis has a red, swollen eyelid. Now the eye bulges, and looking sideways hurts. What is the PRIORITY?',
      options: ['Cool packs and a check next shift', 'Antibiotic eye drops as ordered', 'Head up, cold packs, tell the morning team', 'Call now for an urgent eye exam and CT'], answer: 3,
      why: 'Bulging and pain with movement mean the infection is behind the eye. Vision can be lost, and it can spread to the brain. Lid swelling alone, with a normal eye, is less dangerous.' },
    { tag: 'Does it fit?', plan: [TP.nf, TP.emerg],
      q: 'A small pink patch on the calf. The patient rates pain 10 of 10 after two doses of opioid. HR is 126. The calf is firm well past the pink area. What should the nurse do FIRST?',
      options: ['Give a third dose and recheck in an hour', 'Mark the edge and check it again at shift change', 'Call the surgeon and the rapid response team', 'Send the patient for an MRI of the leg'], answer: 2,
      why: 'Pain far bigger than the skin shows, swelling past the color and a fast heart rate mean necrotizing infection until a surgeon says no. Pain relief and marking are fine, but nothing may delay the surgeon.' }
  ];

  D.refs = {
    list: [
      'Stevens DL, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10-e52. doi:10.1093/cid/ciu296',
      'IDSA guidelines on the treatment of MRSA infections in adults and children. Practice guidelines. Am Fam Physician. 2011;84(4):455.',
      'Agency for Healthcare Research and Quality. Cellulitis clinician guide; Cellulitis portal responses; Skin and soft tissue one-pager. ahrq.gov.',
      'National Institute for Health and Care Excellence. Cellulitis and erysipelas: antimicrobial prescribing. NICE guideline NG141.',
      'Applying a clinical prediction rule to distinguish lower extremity cellulitis from its mimics. Am Fam Physician. 2021;104(3):309.',
      'Clinical mimics: an emergency medicine-focused review of cellulitis mimics. PubMed 29079067.',
      'Fernando SM, et al. Necrotizing soft tissue infection: diagnostic accuracy of physical examination, imaging, and LRINEC score: a systematic review and meta-analysis. Ann Surg. 2019. PMID 29672405.',
      'Erysipelas. StatPearls. NBK532247. Cellulitis. StatPearls. NBK549770.',
      'Preseptal and orbital cellulitis. MSD Manual Professional Version. msdmanuals.com.',
      'Dog and cat bites: rapid evidence review. Am Fam Physician. 2023;108(5). PMID 37983702.',
      'US Food and Drug Administration. Drug safety communication: SGLT2 inhibitors and rare serious infection of the genital area. 2018.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: sources were read as abstracts, excerpts or search summaries, not in full text. No newer IDSA skin infection guideline than 2014 was found (December 2026). Sources differ on when it should look better (1 to 3 days) and on how often cellulitis is misdiagnosed (19 to 83%, often quoted as about 30%). Usual teaching without a source opened: impetigo care, toe web care, the clues for gout, DVT, tape rash and vein irritation, SCD advice, and drug examples. The leg slider is a teaching sketch. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; numbers are typical adult teaching values. Always follow provider orders and your hospital’s protocols.'
  };
  window.SHOCK_DATA = D;
})();
