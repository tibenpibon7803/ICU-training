/*
 * Sedation, pain and delirium — a supporting nursing SKILL page (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, quiz, exam, refs) + CardioUI meds (assets/cardio/cardio.js) + LessonUI (assets/lesson/lesson.js:
 * points, redflags, case) + PadUI (assets/skills/pad.js: pdorder, pdrass, pdladder, pdcpot, pdcam, pdsat, pdtof, pdday).
 * Audience: bedside ICU nurses. Goal: pain first, then sedation, then delirium; look for the cause before turning up the drip.
 *
 * NUMBERS AND THEIR SOURCE   [F] = full text read   [S] = search summary / abstract only   [T] = common teaching, no source opened
 *   RASS +4 to -5; look, then voice, then touch; -1 eye contact over 10 s, -2 under 10 s, -3 moves without eye contact, -4 moves or opens eyes to touch only,
 *     -5 nothing ... Sessler 2002 table as reprinted by the MSD Manual, WVU, Northern Health [S]. (One "modified RASS" sheet prints the
 *     10 s rule the other way round; the original is used here. For -4 many reprints say only "any movement"; one table found in a search says
 *     "moves or opens eyes", which leaves no gap between -3 and -5. The original paper was not opened.)
 *   Light sedation = RASS -2 to +1 (no full consensus) ............. nursing summary of PADIS 2018 [S]. Other lessons on this site: -2 to 0
 *   RASS at least every 4 h ........................................ a university trauma ICU guideline, 2023 [S]
 *   Deep sedation on purpose: before / during a paralytic .......... Murray 2016 abstract [S]; RASS -4 to -5: hospital reference [S].
 *     Prone / severe ARDS: ARDS lesson on this site. High ICP, status epilepticus ... [T]
 *   CPOT 4 parts, 0-2 each, total 0-8 .............................. PMC6255280 table [S]; body-part descriptions in our own words [T]
 *     likely pain at 3 or more ("above 2") ......................... teaching text and a trial record [S]; one review prints "above 3" [S];
 *     brain injury (CPOT-Neuro): 2 or more = mild to severe pain ... Gelinas 2021 abstract [S]
 *   BPS 3-12 (PMC6255280 table [S]); above 5 = significant pain .... review of the PAD guideline [S]
 *   Self-report first; vital signs only a cue ...................... PADIS 2018 summaries [S]
 *   CAM-ICU: 1 and 2 and (3 or 4); letters: more than 2 errors of 10; 3 = RASS other than 0; 4 = more than 1 error; not at RASS -4 / -5
 *     .............................................................. worksheets reprinted by UCSF, VUMC, WVU [S]; studies [S]
 *     Hypoactive delirium often missed ............................. PMC reviews [S]. Letters and thinking questions here are ORIGINAL practice items
 *   2025 update (Lewis): dexmedetomidine over propofol for light sedation; bradycardia, not for deep sedation; enhanced mobilization (examples: early, twice daily,
 *     cycling) ..................................................... SCCM guideline page [S]; melatonin
 *     (best dose unknown); benzodiazepines for anxiety: not enough evidence; music, virtual reality show promise; no recommendation for or
 *     against antipsychotics; all conditional ...................... AACN article by panel member A. Krupp, 2025 [F]; guideline abstract [S]
 *   PADIS 2018: no antipsychotics to prevent or routinely treat delirium; low-dose ketamine with an opioid after surgery ... summaries [S]
 *   Fentanyl 25-50 mcg bolus; infusion 25-100 mcg/h ................ hospital protocols (25-150, 50-200 mcg/h) [S]; other lessons on this site
 *   Hydromorphone 0.2-0.5 mg IV .................................... two hospital protocols (0.2-0.4; 0.25-0.5 mg) [S]; kidney ... PMC review [S]
 *   Propofol 5-50 mcg/kg/min ....................................... hospital protocol, review [S]; tubing / vial 12 h, PRIS over 5 mg/kg/h for over
 *     48 h ......................................................... US label [S]. 5 mg/kg/h = 83 mcg/kg/min (checked). Triglycerides after 2 days [S]
 *   Dexmedetomidine 0.2-0.7 mcg/kg/h, up to 24 h ................... US label [S]; up to 1.5 = this site's other lessons and common protocols
 *     Breathing: respiratory depression is among the most common reactions (US label 2021 [S]); watch breathing in patients with no tube
 *     (Canadian monographs [S]); airway obstruction, apnea, low oxygen (UK product summary [S])
 *     Withdrawal: high BP, fast HR, sweating, agitation (64 % of 42 patients) ... PMC study [S]
 *   Midazolam 1-2 mg IV ............................................ other lesson on this site. Lorazepam: no dose given (not verified).
 *     Lorazepam carrier propylene glycol: acidosis, kidney injury; osmol gap ... abstracts [S]
 *   Ketamine and haloperidol side effects, QTc over 500 ms ......... other lessons on this site; [T]
 *   Awakening trial. Screen failures (seizures / alcohol withdrawal, agitation, paralytics, myocardial ischemia) and trial failures (anxiety,
 *     agitation, pain, distress, fast breathing, low oxygen, arrhythmia); pass = opens eyes to voice, or 4 h without sedation ... Alkhateeb 2025 [F]
 *     raised ICP; RR over 35 or SpO2 under 88 % for 5 min; restart at half dose; pain drug continues for active pain ... AHRQ, Girard summaries [S]
 *   Train-of-four alone is not enough; eye care (strong) ........... Murray 2016 abstract [S]; common goal 1-2 of 4 ... other lessons on this site [T]
 *   RASS not usable in paralyzed patients; BIS under 60 does not prove deep sedation ... Tasaka 2016 abstract [S]
 *   Withdrawal: opioid over 3-5 days, long benzodiazepine use; can start within 12 h ... reviews [S]; signs: hospital list [S]
 *   Agitation: examine before sedating; pain, low oxygen, withdrawal ... MSD Manual [S]; bladder, glucose, tube checks ... [T]
 *   ABCDEF letters ................................................. Alkhateeb 2025 [F]. The hour-by-hour plan is our own example.
 *   CPOT body part: guarding, slow and careful = 1; pulling at tubes, thrashing = 2 ... hospital reprints (LHSC, Baptist Health) [S]
 *   Case arithmetic: CPOT 2+1+1+1 = 5 (RASS +1, guarding, not thrashing); letter errors 4 (checked by script).
 * RASS, CPOT, BPS and CAM-ICU belong to their authors: described briefly in our own words, originals cited. Fictional patients only.
 * Test-plan wording in D.exam is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026.
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Sedation, pain and delirium' }],
    end: 'Done with sedation, pain and delirium?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Neuro check (sedated or paralyzed)', href: 'neuro-check.html#sedated', icon: 'brain' },
      { label: 'Related: Mechanical ventilation complications', href: '../pulmonary/mechanical-ventilation-complications.html', icon: 'lungs' }
    ]
  };

  D.page = {
    title: 'Sedation, Pain and Delirium',
    lead: 'Pain first. Then sedation. Then delirium. Find the cause before you turn up the drip.',
    eyebrow: 'Behavioral and Multisystem · Skill',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#0b5563', '#12a4b8'],
    chips: [{ label: 'RASS goal', nl: 'often −2 to +1' }, { label: 'CPOT', nl: 'under 3' }],
    sections: [
      { id: 'order', nav: 'Order', title: 'Always in this order', sub: 'He has a breathing tube. Tap 1, 2, 3.', components: ['pdorder'] },
      { id: 'pain', nav: 'Pain', title: 'Is it pain?', sub: 'Ask first. If they cannot answer, read the body.', components: ['pdladder', 'pdcpot'] },
      { id: 'rass', nav: 'RASS', title: 'How awake?', sub: 'Look, then voice, then touch. Tap a score.', components: ['pdrass'] },
      { id: 'cam', nav: 'CAM-ICU', title: 'Is it delirium?', sub: 'Test four patients. Quiet patients count too.', components: ['pdcam', 'points@types'] },
      { id: 'drugs', nav: 'Drugs', title: 'Pain drug first', sub: 'Then the lightest sedation, per order.', components: ['meds', 'points@news'] },
      { id: 'wake', nav: 'Wake-up', title: 'Daily wake-up, and paralytics', sub: 'One you wake daily. One you never wake.', components: ['pdsat', 'pdtof'] },
      { id: 'day', nav: 'Good day', title: 'A day that prevents delirium', sub: 'The ABCDEF bundle, hour by hour. Tap a time.', components: ['pdday'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Agitation is a sign, not a diagnosis.', components: ['points@first', 'redflags'] },
      { id: 'case', nav: 'Case', title: 'Mini case: “Can you turn up the propofol?”', sub: 'Find the cause first.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions.', components: ['quiz', 'exam'] }
    ]
  };

  /* ---------- 1) order ---------- */
  D.pdorder = {
    steps: [
      { label: 'Pain', title: 'Pain', pin: [178, 178], fig: { eyes: 'tight', brow: 'angry', aR: 'guard', aL: 'rest', vent: 'cough' }, ask: 'Ask: “Are you in pain?” A nod counts. No answer? Watch the face and body.', tool: '0 to 10 if they can answer. CPOT or BPS if not.', yes: '<b>Pain?</b> Treat it now. Many patients then need less sedation, or none.' },
      { label: 'Sedation', title: 'Sedation', pin: [114, 62], fig: { eyes: 'half', aR: 'rest', aL: 'rest', nurse: 'voice' }, ask: 'How awake now? What is the <b>ordered goal</b>?', tool: 'RASS, +4 to −5.', yes: '<b>Too deep?</b> Ask to go down. <b>Too restless?</b> Look for the cause first.' },
      { label: 'Delirium', title: 'Delirium', pin: [160, 32], fig: { eyes: 'open', brow: 'worry', aR: 'squeeze', aL: 'rest' }, ask: 'Can they pay attention? Is the thinking clear?', tool: 'CAM-ICU, once they respond to your voice.', yes: '<b>Positive?</b> Tell the team. Look for infection, low oxygen, drugs, pain, no sleep.' }
    ],
    foot: '<b>Then do it again.</b> Often every 4 hours, and after each drug change. Follow your policy.'
  };

  /* ---------- 2) pain ---------- */
  D.pdladder = {
    title: 'Asking about pain',
    steps: [
      { label: 'Ask.', text: '0 to 10. Nod, point or blink is fine.' },
      { label: 'Watch.', text: 'CPOT or BPS if they cannot tell you.' },
      { label: 'Think.', text: 'Surgery? Tubes? Old back pain?' },
      { label: 'Treat, recheck.', text: 'Medicate <b>before</b> turns, per order.' }
    ],
    myth: { title: 'Heart rate and BP are not a pain score.', text: 'A jump is only a cue to check. Normal numbers do not rule pain out.' }
  };
  D.pdcpot = {
    cut: 3,
    rows: [
      { id: 'face', label: 'Face', icon: 'face', opts: ['Relaxed', 'Tight, frowning', 'Full grimace, eyes shut hard'] },
      { id: 'body', label: 'Body', icon: 'user', opts: ['Lies still, at ease', 'Slow, guards the sore spot', 'Thrashing, pulls at tubes'] },
      { id: 'musc', label: 'Muscles (bend the arm)', icon: 'hand', opts: ['Loose', 'Stiff, resists', 'Very stiff, cannot bend'] },
      { id: 'vent', label: 'With the ventilator', icon: 'lungs', opts: ['Breathes with it', 'Coughs, settles', 'Fights it, alarms'], voice: ['Normal voice, or quiet', 'Sighs, moans', 'Cries out'] }
    ],
    cases: [
      { who: 'Mr. B', tube: true, clue: 'After belly surgery. Brow tight. Hand stays over the wound. Arm resists when you bend it. Breathes with the vent.', a: { face: 1, body: 1, musc: 1, vent: 0 }, why: '1 + 1 + 1 + 0 = <b>3</b>. Likely pain: treat.' },
      { who: 'Ms. C', long: true, tube: true, clue: 'During suction she coughs, then settles. Brow tight. Arms loose, body still.', a: { face: 1, body: 0, musc: 0, vent: 1 }, why: '1 + 0 + 0 + 1 = <b>2</b>. Below 3. Score again at rest.' },
      { who: 'Mr. D', tube: false, clue: 'No tube, confused. Being turned: full grimace, cries out, pulls at his IV. Arms stiff, but you can bend them.', a: { face: 2, body: 2, musc: 1, vent: 2 }, why: '2 + 2 + 1 + 2 = <b>7</b>. Stop the turn. Treat first.' }
    ]
  };

  /* ---------- 3) RASS ---------- */
  function f(eyes, brow, aR, aL, o) { return Object.assign({ eyes: eyes, brow: brow, aR: aR, aL: aL }, o || {}); }
  D.pdrass = {
    levels: [
      { v: 4, name: 'Violent', off: 'combative', step: 'look', see: 'Hits, kicks, climbs out. <b>Danger to you.</b> Get help.', fig: f('wide', 'angry', 'swing', 'swing', { vent: 'fight' }) },
      { v: 3, name: 'Pulling at tubes', off: 'very agitated', step: 'look', see: 'Grabs the tube or lines. <b>Danger to the patient.</b>', fig: f('wide', 'angry', 'reach', 'fidget', { vent: 'fight' }) },
      { v: 2, name: 'Thrashing', off: 'agitated', step: 'look', see: 'Keeps moving without a purpose, or fights the ventilator.', fig: f('wide', 'worry', 'fidget', 'fidget', { vent: 'fight' }) },
      { v: 1, name: 'Uneasy', off: 'restless', step: 'look', goal: true, see: 'Worried, fidgets a little. Not forceful.', fig: f('open', 'worry', 'fidget', 'rest') },
      { v: 0, name: 'Awake and calm', off: 'alert and calm', step: 'look', goal: true, see: 'Eyes open on their own. Looks at you.', fig: f('open', 'calm', 'rest', 'rest') },
      { v: -1, name: 'Sleepy, stays with you', off: 'drowsy', step: 'voice', goal: true, see: 'Opens eyes to your voice. Holds eye contact <b>more than 10 seconds</b>.', fig: f('half', 'calm', 'rest', 'rest', { nurse: 'voice' }) },
      { v: -2, name: 'Wakes, drifts off', off: 'light sedation', step: 'voice', goal: true, see: 'Eye contact to your voice, but <b>less than 10 seconds</b>.', fig: f('slit', 'calm', 'rest', 'rest', { nurse: 'voice' }) },
      { v: -3, name: 'Moves, never looks', off: 'moderate sedation', step: 'voice', see: 'Moves or opens eyes to your voice, but <b>no eye contact</b>.', fig: f('shut', 'calm', 'fidget', 'rest', { nurse: 'voice' }) },
      { v: -4, name: 'Reacts only to touch', off: 'deep sedation', step: 'touch', see: 'Nothing to voice. Moves <b>or opens eyes</b> when you shake the shoulder or press.', fig: f('shut', 'tense', 'fidget', 'flop', { nurse: 'touch' }) },
      { v: -5, name: 'Nothing', off: 'unarousable', step: 'touch', see: 'No response to voice or touch. <b>Not ordered or new? Airway, vital signs, call.</b>', fig: f('shut', 'calm', 'flop', 'flop', { nurse: 'touch' }) }
    ],
    cases: [
      { who: 'Mr. G', look: 'Eyes closed, still.', voice: 'Opens his eyes, looks at you for 4 seconds, then sleeps.', figs: { look: f('shut', 'calm', 'rest', 'rest'), voice: f('slit', 'calm', 'rest', 'rest', { nurse: 'voice' }) }, v: -2, why: 'Eye contact under 10 seconds.' },
      { who: 'Ms. H', long: true, look: 'Awake. Has pulled out one IV and is reaching for the tube.', figs: { look: f('wide', 'angry', 'reach', 'fidget', { vent: 'fight' }) }, v: 3, why: 'Pulling out lines is +3. Stay with her and look for the cause.' },
      { who: 'Mr. J', look: 'Eyes closed, still.', voice: 'No response, twice.', touch: 'You shake his shoulder: he moves his arm. Eyes stay shut.', figs: { look: f('shut', 'calm', 'rest', 'rest'), voice: f('shut', 'calm', 'rest', 'rest', { nurse: 'voice' }), touch: f('shut', 'tense', 'fidget', 'rest', { nurse: 'touch' }) }, v: -4, why: 'Only touch works. Is that deep on purpose? If the goal is light, ask to reduce.' },
      { who: 'Ms. K', long: true, look: 'Eyes closed.', voice: 'Turns her head and opens her eyes. She never looks at you.', figs: { look: f('shut', 'calm', 'rest', 'rest'), voice: f('slit', 'calm', 'rest', 'rest', { nurse: 'voice', stir: true }) }, v: -3, why: 'Movement but no eye contact. Eyes open is not enough.' }
    ],
    note: '<b>Deep (−4 to −5) needs a reason and an order:</b> a paralytic, prone or severe ARDS, high brain pressure, nonstop seizures. Others: light. Some units aim for −2 to 0.'
  };

  /* ---------- 4) CAM-ICU ---------- */
  D.pdcam = {
    letters: 'RAATKALAMO',
    boxes: [
      { label: 'Sudden or changing', rule: 'Different from normal, or up and down in the last 24 hours.' },
      { label: 'Poor attention', rule: 'You say 10 letters. The patient squeezes your hand <b>only on A</b>.' },
      { label: 'Not alert', rule: 'Use the RASS right now. Sleepy counts. Agitated counts.' },
      { label: 'Muddled thinking', rule: 'A few yes / no questions and one simple command.' }
    ],
    cases: [
      { who: 'Mr. L', fig: { eyes: 'half', aR: 'rest', aL: 'rest' }, rass: '−1', story: '71, on the vent. Quiet, “no trouble at all”.', f1: 'Clear at home. Since yesterday he drifts between awake and sleepy.', f1ok: true, sq: [0, 1, 0, 0, 0, 0, 1, 1, 0, 1], f3: true, end: 'Quiet (hypoactive) delirium. Easy to miss, because he bothers no one. Tell the team.' },
      { who: 'Ms. M', long: true, fig: { eyes: 'open', aR: 'rest', aL: 'rest' }, rass: '0', story: '58, on the vent. Awake and calm.', f1: 'Overnight she was confused and pulled at her gown. This morning she is calm.', f1ok: true, sq: [0, 1, 1, 0, 0, 1, 0, 0, 0, 0], f3: false, end: 'Good attention rules it out <b>for now</b>. Delirium comes and goes: test again next shift, or if she changes.' },
      { who: 'Mr. P', fig: { eyes: 'shut', aR: 'flop', aL: 'flop' }, rass: '−4', story: '64, on propofol. Moves only when you shake him.', f1: '', f1ok: true, sq: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], f3: true, end: 'This is <b>not</b> a negative test. Ask: does he need to be this deep? Test when he responds to voice.' },
      { who: 'Ms. R', long: true, fig: { eyes: 'open', brow: 'worry', aR: 'rest', aL: 'rest', tube: false, mouth: 'smile' }, rass: '0', story: '80, tube out yesterday. Smiles and nods at everything.', f1: 'Her son says: “This is not my mother. She was sharp last week.”', f1ok: true, sq: [1, 1, 0, 0, 1, 1, 1, 0, 1, 0], f3: false,
        f4: { items: [['Is snow hot?', 'Yes (wrong)', false], ['Do birds have wings?', 'Yes', true], ['Is a mouse bigger than a horse?', 'Yes (wrong)', false], ['Can you wear a shoe?', 'Yes', true], ['“Close your eyes, then nod.”', 'Smiles, does neither (wrong)', false]] }, end: 'Awake, smiling and still delirious. Without the test you would miss it. Believe the family.' }
    ]
  };
  D.types = {
    items: [
      { icon: 'moon', label: 'Quiet', sev: 'critical', text: '<b>Hypoactive.</b> Sleepy, slow, stares, “a good patient”. <b>The one we miss.</b>' },
      { icon: 'bolt', label: 'Loud', sev: 'severe', text: '<b>Hyperactive.</b> Restless, pulling lines, seeing things. Easy to spot.' },
      { icon: 'book', label: 'Real tool', sev: 'info', text: 'Ours is only practice. At the bedside use the official CAM-ICU worksheet and training manual (icudelirium.org).' }
    ]
  };

  /* ---------- 5) drugs ---------- */
  D.meds = {
    start: 'pain',
    groups: [{ id: 'pain', label: 'Pain' }, { id: 'sed', label: 'Sedation' }, { id: 'del', label: 'Delirium' }],
    items: [
      { id: 'fent', group: 'pain', name: 'Fentanyl', icon: 'syringe', tag: 'usual first choice', dose: 'Often 25–50 mcg IV; 25–100 mcg/h, per order', give: ['CPOT 3 or more, or before a painful turn', 'Works in minutes: score again soon'], hold: ['Slow breathing without a set vent rate', 'BP or heart rate dropping: call', 'Builds up over days: slow to wake', 'Start a bowel plan'] },
      { id: 'hydro', group: 'pain', name: 'Hydromorphone', icon: 'syringe', tag: 'opioid', dose: 'Often 0.2–0.5 mg IV, per order', give: ['Longer pain relief than one fentanyl dose', 'Often picked over morphine when kidneys are weak'], hold: ['<b>Much stronger per mg than morphine.</b> Check drug and dose twice', 'Slow breathing, hard to wake', 'Low BP'] },
      { id: 'ket', group: 'pain', name: 'Ketamine', icon: 'syringe', tag: 'add-on', dose: 'Low-dose infusion with an opioid, per order', give: ['May cut the opioid need, for example after surgery', 'Usually keeps breathing and BP up'], hold: ['BP or heart rate already high', 'Scary dreams, seeing things: quiet room, tell the team', 'More saliva: suction'] },
      { id: 'prop', group: 'sed', name: 'Propofol', icon: 'drop', tag: 'fast on, fast off', dose: 'Often 5–50 mcg/kg/min, per order', give: ['Quick wake-ups for neuro checks', 'Deep sedation when ordered', '<b>No pain relief:</b> give a pain drug too'], hold: ['<b>Low BP</b>', '<b>Triglycerides</b> high: check after about 2 days', '<b>PRIS:</b> acid blood, high K⁺, dark urine, odd rhythm. Call. Risk rises above 5 mg/kg/h (83 mcg/kg/min) for over 48 h; some use 4', 'Milky fat: new tubing every 12 h'] },
      { id: 'dex', group: 'sed', name: 'Dexmedetomidine', icon: 'drop', tag: 'light, wakes to voice', dose: 'Label 0.2–0.7 mcg/kg/h; many units allow up to 1.5', give: ['Light sedation, less delirium', 'Slows breathing less than other sedatives: helps when weaning'], hold: ['<b>Slow heart rate</b>, heart block, low BP', '<b>No tube:</b> watch breathing, airway and SpO₂. It can still cause slow breathing or a blocked airway', '<b>Deep sedation or a paralytic:</b> not enough', 'Long infusion stopped at once: BP and heart rate can jump'] },
      { id: 'benzo', group: 'sed', name: 'Midazolam / lorazepam', icon: 'syringe', tag: 'not for routine use', dose: 'Midazolam often 1–2 mg IV; lorazepam per order', give: ['Seizures, alcohol withdrawal', 'When other sedatives fail'], hold: ['<b>More delirium</b>, longer on the vent', 'Builds up in older, kidney or liver patients', 'Lorazepam drip, high dose: solvent can cause acidosis and kidney injury'] },
      { id: 'halo', group: 'del', name: 'Haloperidol, quetiapine', icon: 'brain', tag: 'not routine', dose: 'Short term only, per order', give: ['Severe distress or danger, after you look for the cause', 'Ask every day: can we stop?'], hold: ['<b>QTc over 500 ms</b>, low K⁺ or Mg²⁺', 'Stiff muscles, fever', 'Not to prevent delirium'] },
      { id: 'mel', group: 'del', name: 'Melatonin', icon: 'moon', tag: 'new in 2025', dose: 'At night, per order. Best dose not known', give: ['Suggested for sleep and less delirium', 'Works with dark and quiet, not instead of them'], hold: ['Cannot swallow and no feeding tube', 'Very sleepy already: ask first'] }
    ]
  };
  D.news = {
    items: [
      { icon: 'drop', label: 'Sedation', sev: 'info', text: '<b>2025 SCCM update:</b> for <b>light</b> sedation, dexmedetomidine is suggested over propofol. Not if the heart is slow or deep sedation is needed.' },
      { icon: 'walk', label: 'Mobility', sev: 'info', text: '<b>2025:</b> more than usual care is suggested. For example: start early, twice a day, or a bed bike. Safety screen first. Watch the rhythm.' },
      { icon: 'moon', label: 'Sleep', sev: 'info', text: '<b>2025:</b> melatonin is suggested. The best dose is not known.' },
      { icon: 'face', label: 'Anxiety', sev: 'info', text: '<b>2025:</b> not enough proof for benzodiazepines. Try music, a calm voice, family.' }
    ]
  };

  /* ---------- 6) wake-up + paralytic ---------- */
  D.pdsat = {
    items: [
      { label: 'Treating seizures', why: 'The sedative may be what stops the seizures.' },
      { label: 'Treating alcohol withdrawal', why: 'Stopping could bring on seizures.' },
      { label: 'Very agitated now', why: 'Find the cause first: oxygen, tube, pain.' },
      { label: 'Paralytic running', why: '<b>Never.</b> The patient would be awake and unable to move.' },
      { label: 'Heart ischemia, last 24 h', why: 'Waking up is stress for the heart.' },
      { label: 'High brain pressure', why: 'Waking can raise it more.' },
      { label: 'Deep sedation ordered on purpose', why: 'Check the reason and the goal with the provider.' }
    ],
    pass: '<b>Checked them all and none is true?</b> Screen passed. Stop the sedative per protocol. If there is active pain, keep the pain drug.',
    flow: [
      { label: 'Stop', icon: 'drop', text: 'Sedative off, per protocol. Tell the patient where they are. Stay close: hands go to the tube.' },
      { label: 'Watch', icon: 'eye', text: '<b>Trouble:</b> agitation, pain, hard breathing, RR over 35, SpO₂ under 88%, new rhythm.' },
      { label: 'Passed', icon: 'check', text: 'Opens eyes to voice and no trouble. Next: the breathing trial, if that screen is passed too.' },
      { label: 'Failed', icon: 'refresh', text: 'Treat pain first. Many protocols restart at <b>half the old dose</b>, then adjust. Try again tomorrow.' }
    ]
  };
  D.pdtof = {
    start: 2,
    before: ['Pain drug and sedative running', 'Deep: RASS −4 to −5, before the paralytic', 'Baseline train-of-four', 'Only then the paralytic, per order'],
    reads: [
      { sev: 'critical', title: 'too much block, or bad contact', text: 'Check the electrodes. Tell the provider: the <b>paralytic</b> may need to go down. <b>Keep the sedative and pain drug running.</b>' },
      { sev: 'normal', title: 'common goal', text: 'Usual target is 1 to 2. Follow the order.' },
      { sev: 'normal', title: 'common goal', text: 'Usual target is 1 to 2. Follow the order.' },
      { sev: 'moderate', title: 'light block', text: 'Breathing against the vent? Report it.' },
      { sev: 'moderate', title: 'little or no block', text: 'Muscles work. Compare with the goal.' }
    ],
    trust: [['RASS', false], ['CPOT', false], ['CAM-ICU', false], ['Pupils', true]],
    note: '<b>Twitches show muscle, not sleep.</b> Tears, sweating, HR or BP jumps? Maybe awake: call, deepen sedation per order. Eye gel, lids closed.'
  };

  /* ---------- 7) day ---------- */
  D.pdday = {
    stops: [
      { time: '07:00', h: 7, label: 'Three checks', icon: 'list', tag: 'AD', text: 'Pain, RASS, CAM-ICU at handoff. Say the RASS <b>goal</b> out loud.' },
      { time: '09:00', h: 9, label: 'Wake up, breathe', icon: 'sun', tag: 'B', text: 'Blinds open. Awakening trial, then breathing trial, if both screens pass.' },
      { time: '10:00', h: 10, label: 'Rounds', icon: 'syringe', tag: 'C', text: 'Ask: Can we go lighter? Can we stop the benzodiazepine? Which tube or line can come out?' },
      { time: '11:00', h: 11, label: 'Eyes and ears', icon: 'glasses', tag: 'D', text: 'Glasses on, hearing aids in. Clock and calendar in view. Say the day and place.' },
      { time: '14:00', h: 14, label: 'Move', icon: 'walk', tag: 'E', text: 'Sit on the edge, stand, chair, walk. A tube is not a reason to stay in bed. Screen first and go as a team.' },
      { time: '16:00', h: 16, label: 'Family', icon: 'user', tag: 'F', text: 'Family talks, brings photos and music. Ask them: “Is this how he normally is?”' },
      { time: '19:00', h: 19, label: 'Check again', icon: 'refresh', tag: 'AD', text: 'Same three checks with the night nurse. Delirium changes through the day.' },
      { time: '22:00', h: 22, label: 'Real night', icon: 'moon', tag: 'D', text: 'Lights and TV off, alarms set sensibly. Group your care. Earplugs, eye mask. Move the bath to daytime.' }
    ]
  };

  /* ---------- 8) red flags ---------- */
  D.first = {
    items: [
      { icon: 'lungs', label: 'Oxygen', sev: 'critical', text: 'SpO₂, color, chest rise. <b>Low: 100% oxygen</b>, look at the vent, call. Agitation can be the first sign.' },
      { icon: 'airway', label: 'Tube', sev: 'critical', text: 'Depth at the lip, ETCO₂ wave, both sides moving. Kinked, bitten, plugged? Suction.' },
      { icon: 'face', label: 'Pain', sev: 'severe', text: 'CPOT. Lying on a line? New belly or chest pain?' },
      { icon: 'drop', label: 'Glucose', sev: 'severe', text: 'One fingerstick. Low sugar can look like agitation.' },
      { icon: 'bladder', label: 'Bladder', sev: 'severe', text: 'Kinked catheter? Bladder scan. Constipated?' },
      { icon: 'brain', label: 'Then brain', sev: 'severe', text: 'Delirium, withdrawal, stroke, fear. New weakness or unequal pupils: call now.' }
    ]
  };
  D.redflags = {
    labels: { signs: 'You see', do: 'You do' },
    items: [
      { icon: 'zap', label: 'Withdrawal', when: 'Alcohol, opioid or sedative stopped', sev: 'critical', signs: ['Sweating, shaking, fast heart rate, high BP, fever', 'Can start within 12 hours after an opioid stops', 'Seizures with alcohol or benzodiazepines'], do: ['Call. Ask what was stopped, and home alcohol and drugs.', 'After days on a drip: ask for a taper, not a sudden stop.', 'Rule out infection and low oxygen too.'] },
      { icon: 'lungs', label: 'Too sleepy', when: 'Deeper than the goal', sev: 'critical', signs: ['RASS −4 or −5 with a light goal', 'No tube: breathing under 8 to 10 a minute, pinpoint pupils'], do: ['Airway and breathing first. Call.', 'Stop or lower the drip per protocol. Naloxone per order for an opioid.', 'New and not explained by drugs? Neuro check, glucose, think stroke.'] },
      { icon: 'pulse', label: 'Heart rate falling', when: 'On dexmedetomidine', sev: 'severe', signs: ['Heart rate under your order’s limit, or pauses', 'BP drops with it'], do: ['Check pulse and BP. Lower or stop per order and call.', 'Never give it as a fast push.'] },
      { icon: 'flask', label: 'Propofol syndrome (PRIS)', when: 'High dose, more than 2 days', sev: 'critical', signs: ['Acid blood, lactate up, K⁺ up', 'Dark urine, CK up', 'New heart block or slow rhythm'], do: ['Call now. Expect to stop propofol and switch.', 'ECG, blood gas, K⁺, CK, triglycerides per order.'] }
    ]
  };

  /* ---------- 9) case: Mr. T ---------- */
  D.case = {
    title: 'Mr. T, 63: pneumonia, day 4 on the ventilator',
    intro: 'Propofol 20 mcg/kg/min, fentanyl 50 mcg/h. RASS goal −2 to 0. All morning he was calm.',
    tiles: [{ key: 'rass', label: 'RASS' }, { key: 'cpot', label: 'CPOT' }, { key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    ranges: { cpot: { hi: 2, critHi: 4 } },
    start: { rass: '−1', cpot: 0, hr: 84, sbp: 128, dbp: 72, spo2: 96 },
    steps: [
      { label: 'Go and look', vitals: { rass: '+3', cpot: '?', hr: 124, sbp: 168, dbp: 92, spo2: 88 }, ask: 'What do you do first?',
        cue: '<b>14:10.</b> He grabs at the tube. The high-pressure alarm rings. A colleague calls: “Can you turn up the propofol?”',
        options: [
          { text: 'Give a propofol bolus so he stops fighting the vent', why: 'It hides the sign. His SpO₂ is 88%: he may be fighting because he cannot get air.' },
          { text: 'Hold the tube, give 100% oxygen, check the chest', ok: true, why: 'Oxygen and tube come first. The tube is at the same mark. You suction a thick plug and the alarm stops.' },
          { text: 'Tie both wrists, then page the provider for new orders', why: 'Restraints do not fix low oxygen and can make agitation worse. They need an order and a reason.' }
        ], after: { spo2: 96, hr: 112 } },
      { label: 'Score pain', vitals: { rass: '+1', cpot: '?', hr: 110, sbp: 160, dbp: 88 }, ask: 'What is his CPOT?',
        cue: '<b>14:16.</b> Oxygen is fine now. He no longer pulls at the tube, but he is not at ease. Full grimace. He moves slowly and one hand guards his lower belly. Arms are stiff but bend. He coughs on the vent, then settles.',
        options: [
          { text: '5: pain is likely, so keep looking for the source', ok: true, why: 'Face 2 + body 1 + muscles 1 + vent 1 = 5. And his hand shows you where.' },
          { text: '2: this looks like anxiety, so ask for some lorazepam', why: 'Count again: a full grimace alone is 2. Lorazepam also brings more delirium.' },
          { text: 'It cannot be scored while he is this uneasy', why: 'You can score any patient whose body can move. Only paralysis or no movement stops you.' }
        ] },
      { label: 'Fix the cause', vitals: { cpot: 5 },
        cue: '<b>14:20.</b> Glucose is 118. His lower belly is hard and round. The urine bag has been empty since noon.', ask: 'What next?',
        options: [
          { text: 'Give the PRN fentanyl and recheck his belly in 1 hour', why: 'Pain relief is fine, but the cause would still be there and still growing.' },
          { text: 'Start a second sedative and let him rest until evening', why: 'More sedation, same full bladder.' },
          { text: 'Check the catheter for a kink, then rescore pain', ok: true, why: 'The tubing was kinked under his leg. Per protocol you free it and 700 mL drains. If the CPOT were still 3 or more: PRN fentanyl.' }
        ], after: { rass: '−1', cpot: 1, hr: 88, sbp: 132, dbp: 74 } },
      { label: 'Test for delirium', ask: 'What is the CAM-ICU result?',
        cue: '<b>16:00.</b> Calm and quiet, RASS −1. The propofol was never increased. His wife says he is “not himself” since last night. Letter test: 4 errors.',
        options: [
          { text: 'Negative: he is calm now, awake and gives no trouble', why: 'Calm is not clear. Quiet delirium is the kind we miss.' },
          { text: 'Positive: sudden change, poor attention, RASS not 0', ok: true, why: 'Check 1 yes, 4 errors is more than 2, and RASS −1 is not 0. Tell the team and look for causes.' },
          { text: 'Unable to assess: he has a breathing tube', why: 'The test was made for patients who cannot speak. Only RASS −4 or −5 stops you.' }
        ] },
      { label: 'Plan the night', ask: 'What do you suggest at handoff?',
        cue: '<b>18:45.</b> The night nurse asks for your plan.',
        options: [
          { text: 'Glasses, daylight, movement, sleep, lighter sedation', ok: true, why: 'Non-drug care is the base. Also ask the provider about switching to dexmedetomidine, and about melatonin.' },
          { text: 'Haloperidol every 6 hours until the test turns negative', why: 'Antipsychotics are not routine for delirium. They do not shorten the stay, and the QTc can stretch.' },
          { text: 'Lorazepam at bedtime so that he sleeps through the night', why: 'Benzodiazepines raise the risk of delirium. Drugged sleep is not real sleep.' }
        ] }
    ],
    summary: '<b>Three causes, and none of them was “not enough propofol”:</b> a mucus plug, a full bladder, and delirium underneath. Oxygen, tube, pain, glucose, bladder. Then think about sedation.'
  };

  /* ---------- 10) exam + quiz ---------- */
  var TP = {
    agit: 'Agitation', del: 'Delirium', sud: 'Substance use disorder', pain: 'Pain',
    tools: 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)',
    cpa: 'Conduct pain assessments', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed', sed: 'sedation',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these topics', icon: 'brain', items: ['Behavioral a. ' + TP.agit, 'Behavioral c. ' + TP.del, 'Behavioral i. ' + TP.sud, 'Multisystem 14. ' + TP.pain] },
      { label: 'Nursing actions', icon: 'check', items: [TP.cpa, TP.tools, TP.sed, TP.meds] }
    ],
    source: 'This is a supporting skill, not a numbered test-plan item: it shows up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Agitation', plan: [TP.agit, TP.emerg],
      q: 'A ventilated patient who was calm suddenly thrashes and reaches for the tube. SpO₂ is 86%. What should the nurse do first?',
      options: ['Increase the propofol infusion', 'Give 100% oxygen and check the tube', 'Do the CAM-ICU letter test', 'Give the PRN fentanyl dose'], answer: 1,
      why: 'Sudden agitation with a low SpO₂ is an airway or breathing problem until proven otherwise. Sedation could hide it. Pain and delirium come after oxygen and tube.' },
    { tag: 'RASS', plan: [TP.agit, TP.sed],
      q: 'A sedated patient opens her eyes to the nurse’s voice, holds eye contact for about 5 seconds, then falls asleep. What is the RASS?',
      options: ['−1', '−2', '−3', '−4'], answer: 1,
      why: 'Eye contact to voice for less than 10 seconds = −2. Longer than 10 seconds = −1. Movement without eye contact = −3. Response only to touch = −4.' },
    { tag: 'Pain', plan: [TP.pain, TP.cpa],
      q: 'An intubated patient cannot follow commands. During a turn: full grimace, thrashing, arms stiff but they bend, coughs but settles on the ventilator. What is the CPOT?',
      options: ['3', '4', '6', '8'], answer: 2,
      why: 'Face 2 + body 2 + muscles 1 + ventilator 1 = 6. At 3 or more, pain is likely: pause the turn and treat.' },
    { tag: 'Pain', plan: [TP.pain, TP.cpa],
      q: 'An intubated patient is awake at RASS 0 and nods to questions. What is the best way to assess his pain?',
      options: ['Follow the trend in heart rate and BP', 'Score the CPOT from the foot of the bed', 'Ask his wife how much pain he has', 'Ask him to point to a number from 0 to 10'], answer: 3,
      why: 'The patient’s own report comes first, and a tube does not stop pointing. Behavior scales are for patients who cannot report. Vital signs are only a cue.' },
    { tag: 'Delirium', plan: [TP.del, TP.tools],
      q: 'A patient has been confused since last night. He makes 5 errors on the letter test. RASS is −1. How should the nurse chart the CAM-ICU?',
      options: ['Positive', 'Negative', 'Unable to assess', 'Incomplete until the thinking questions are done'], answer: 0,
      why: 'Sudden change + poor attention (more than 2 errors) + a RASS that is not 0 = positive. The thinking questions are needed only when the RASS is 0.' },
    { tag: 'Delirium', plan: [TP.del, TP.tools],
      q: 'A patient on propofol does not respond to voice and moves only when his shoulder is shaken. What should the nurse do about the CAM-ICU?',
      options: ['Chart it as negative', 'Chart it as positive', 'Chart “unable to assess” and retest later', 'Do the letter test while pressing on his sternum'], answer: 2,
      why: 'Only touch works, so the RASS is −4. The CAM-ICU cannot be done at −4 or −5. Ask whether he needs to be that deep, then test again.' },
    { tag: 'Drugs', plan: [TP.sed, TP.meds],
      q: 'On day 4 of a high-dose propofol infusion, a patient has a new metabolic acidosis, K⁺ 6.1, dark urine and a new slow rhythm. What should the nurse expect?',
      options: ['Stop propofol and change the sedative', 'Add dexmedetomidine to the propofol', 'Raise the propofol to protect the heart', 'Give a fluid bolus and keep the same rate'], answer: 0,
      why: 'This fits propofol infusion syndrome. Call now and expect the drug to be stopped. Dexmedetomidine could slow the heart further.' },
    { tag: 'Paralytic', plan: [TP.sed, TP.meds],
      q: 'A patient on cisatracurium has a train-of-four of 2 of 4. Heart rate and BP jump during care and tears run down his face. What is the main concern?',
      options: ['The paralytic dose is too low', 'He may be awake and in pain', 'The nerve stimulator is failing', 'He has delirium'], answer: 1,
      why: 'Twitches show muscle block, not sedation. Tears with a jump in heart rate and BP can mean awareness or pain. Call and deepen sedation and pain control per order. Never lighten the sedation while he is paralyzed.' },
    { tag: 'Prevention', type: 'sata', plan: [TP.del],
      q: 'Which nursing actions help prevent delirium?',
      options: ['Glasses and hearing aids in place', 'Getting out of bed early', 'Dark and quiet at night', 'Lorazepam every night for sleep', 'Scheduled haloperidol for all ventilated patients'], answer: [0, 1, 2],
      why: 'Senses, movement and real sleep help. Benzodiazepines raise the risk, and antipsychotics are not recommended for prevention.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2025;53(3):e711-e727. doi:10.1097/CCM.0000000000006574',
      'Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873.',
      'Krupp A. Key takeaways from the 2025 focused update to the PADIS guidelines: updates, evidence gaps and implementation. American Association of Critical-Care Nurses. Published September 29, 2025. https://www.aacn.org/blog/key-takeaways-2025-update-padis-guidelines',
      'Sessler CN, Gosnell MS, Grap MJ, et al. The Richmond Agitation-Sedation Scale: validity and reliability in adult intensive care unit patients. Am J Respir Crit Care Med. 2002;166(10):1338-1344. (RASS)',
      'Gélinas C, Fillion L, Puntillo KA, Viens C, Fortier M. Validation of the Critical-Care Pain Observation Tool in adult patients. Am J Crit Care. 2006;15(4):420-427. (CPOT)',
      'Payen JF, Bru O, Bosson JL, et al. Assessing pain in critically ill sedated patients by using a behavioral pain scale. Crit Care Med. 2001;29(12):2258-2263. (BPS)',
      'Ely EW, Inouye SK, Bernard GR, et al. Delirium in mechanically ventilated patients: validity and reliability of the Confusion Assessment Method for the Intensive Care Unit (CAM-ICU). JAMA. 2001;286(21):2703-2710. Official worksheet and training manual: https://www.icudelirium.org',
      'Girard TD, Kress JP, Fuchs BD, et al. Efficacy and safety of a paired sedation and ventilator weaning protocol for mechanically ventilated patients in intensive care (Awakening and Breathing Controlled trial): a randomised controlled trial. Lancet. 2008;371(9607):126-134.',
      'Alkhateeb T, Semler MW, Girard TD, Ely EW, Stollings JL. Comparison of SAT and SBT conduct during the ABC trial and PILOT trial. J Intensive Care Med. 2025;40(1):3-9. doi:10.1177/08850666231213337',
      'Precedex (dexmedetomidine hydrochloride) injection. Prescribing information. Hospira, Inc.; 2021. https://www.accessdata.fda.gov/drugsatfda_docs/label/2021/206628s017lbl.pdf',
      'Murray MJ, DeBlock H, Erstad B, et al. Clinical practice guidelines for sustained neuromuscular blockade in the adult critically ill patient. Crit Care Med. 2016;44(11):2079-2103.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'Checked for this page: the Krupp and Alkhateeb articles in full; the guidelines, original scale papers, drug labels and hospital protocols through abstracts and search extracts only; the Core Curriculum was not reopened. Sources differ: light sedation is −2 to +1 or −2 to 0; the CPOT line is 3 in most, above 3 in one review, and 2 in a study of brain-injured patients; for RASS −4, some reprints say “any movement” and others add eye opening. BPS runs 3 to 12, with pain likely above 5. RASS, CPOT, BPS and CAM-ICU belong to their authors: they are described here in our own words for teaching. The day plan is an example.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your unit’s sedation, pain, delirium and paralytic protocols, the official tools and product labels.'
  };

  window.SHOCK_DATA = D;
})();
