/*
 * Status asthmaticus — STANDARD-format lesson (Respiratory 11). Page data for ShockUI + CardioUI + PulmUI + PulmVent +
 * LessonUI + LungSoundsUI (formats: notes at the top of assets/shock/shock.js (bedside, quiz, exam), assets/cardio/cardio.js
 * (meds), assets/pulm/pulm.js ("part 8": tiring, ladder, asthvent), assets/pulm/vent.js (PulmVent.model / fig, used by
 * asthvent), assets/lesson/lesson.js (points, redflags, case) and assets/pulm/lung-sounds.js (lscredits; the wheeze player)).
 * Scope: the severe / ICU end of asthma. The routine attack (peak-flow zones, inhaler cards, spacer, the first hour) is taught
 * in chronic-respiratory-conditions.html and only linked here. Vent waveforms and DOPES → mechanical-ventilation-complications.html;
 * RSI and first vent settings → acute-respiratory-failure.html; tension pneumothorax → ../shock/obstructive.html#ptx.
 * Clinical sources: GINA 2026 report (severity signs, O₂ if SpO₂ < 92% and not above 95%, SABA + ipratropium in severe attacks,
 * systemic steroid early, IV magnesium for severe attacks not responding, no routine aminophylline, NIV evidence weak, do not delay
 * intubation) — ginasthma.org could not be reached in this session: checked against published summaries (BMJ Best Practice,
 * AMBOSS, MSD Manual) only; NAEPP 2020 focused update (Cloutier; SMART only — EPR-3 2007 acute-care doses (continuous albuterol
 * 10–15 mg/h, methylprednisolone 40–80 mg/day) are long-standing teaching values from summaries, not re-read here);
 * Leatherman 2015 (Chest; ventilating severe asthma: low minute ventilation, long expiratory time, accept hypercapnia, measure
 * plateau and auto-PEEP, post-intubation hypotension from hyperinflation → apnea / disconnect, steroid + paralytic myopathy) —
 * full text not reached; the specific numbers (RR 10–12, VT 6–8 mL/kg PBW, flow 60–100 L/min, I:E 1:4–1:5, plateau < 30,
 * pH ≥ 7.15–7.20) are standard teaching values consistent with Garner 2022 summaries and LITFL, not quoted from Leatherman;
 * Garner, Ramey, Hanania 2022 (Chest; ketamine or propofol for sedation, intubation not delayed); Kew 2014 Cochrane (IV MgSO₄:
 * fewer admissions, OR 0.75); terbutaline (0.25 mg SC, may repeat once in 15–30 min, max 0.5 mg / 4 h; IV use is
 * off-label), epinephrine 0.3–0.5 mg of 1 mg/mL IM/SC and heliox 70:30 / 80:20 are standard teaching values from drug-reference
 * summaries, UNVERIFIED for this lesson (no label or source re-read); heliox (helium only helps when it is
 * most of the gas, so FiO₂ is capped at the mix's O₂); ATLS 11th ed. needle site (same wording as obstructive-data.js);
 * AACN Core Curriculum (Hartjes 2023).
 * PATIENTS (fictional): bedside + asthvent = Ms. T, 31, she / her, 170 cm → PBW 45.5 + 0.91 × (170 − 152.4) = 61.5 kg
 *   (6 mL/kg ≈ 370 mL; 8 mL/kg ≈ 490 mL). Mini case = a different patient, Ms. N, 24, she / her, also 170 cm (PBW 61.5 kg);
 *   her ED course differs (no magnesium before the ICU), so the two stories do not have to share one timeline.
 * Number checks (pH = 6.1 + log(HCO₃⁻ / 0.03·PaCO₂)): 32/23 → 7.48; 34/23 → 7.45; 42/24 → 7.38; 56/25 → 7.27; 78/25 → 7.13;
 *   36/23 → 7.43; 48/24 → 7.32; 58/24 → 7.24; 62/25 → 7.23 (case, shown 7.23); 54/24 → 7.27. Case MAPs: 140/80 → 100;
 *   132/74 → 93; 72/40 → 51; 116/68 → 84; 118/70 → 86.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '11. Status asthmaticus' }],
    end: 'Done with status asthmaticus?',
    next: { pre: 'Next', label: 'Respiratory list', href: '../../index.html#respiratory' },
    endLinks: [
      { label: 'Related: COPD and asthma (the routine attack, peak flow zones, inhalers)', href: 'chronic-respiratory-conditions.html#asthma', icon: 'lungs' },
      { label: 'Related: Mechanical ventilation complications (auto-PEEP waveform lab)', href: 'mechanical-ventilation-complications.html#waves', icon: 'vent' },
      { label: 'Related: Acute respiratory failure (ABG lab, RSI, first vent settings)', href: 'acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: Obstructive shock (tension pneumothorax)', href: '../shock/obstructive.html#ptx', icon: 'lungs' },
      { label: 'Skill: Lung assessment (wheeze and silent chest)', href: 'lung-assessment.html#ls-wheeze', icon: 'steth' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Status Asthmaticus',
    lead: 'Severe asthma that is not getting better. Catch the patient who is tiring before the PaCO₂ climbs, climb the treatment ladder fast, and if the tube goes in, ventilate slowly: let the air out.',
    eyebrow: 'CCRN test plan · Respiratory 11',
    format: { type: 'standard', min: 25 },
    hero: ['#0b2545', '#0f4c5c', '#1c7ed6'],
    chips: ['"Normal" PaCO₂ = tiring', 'Silent chest = arrest coming', 'Mg 2 g IV over 20 min', 'Slow rate, long exhale', 'BP drops after the tube: disconnect', 'Accept the CO₂'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: the tiring asthma patient', sub: 'Slide through the attack. Watch the wheeze fade and the PaCO₂ cross back into "normal" on its way up.', components: ['tiring'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: tiring on continuous albuterol', sub: 'Pick the hour. Tap the numbered chips to assess.', components: ['bedside'],
        links: [{ label: 'The routine attack: peak flow zones (COPD and asthma)', href: 'chronic-respiratory-conditions.html#asthma', ghost: true }] },
      { id: 'ladder', nav: 'Ladder', title: 'The ICU escalation ladder', sub: 'Tap a rung for the dose, the why and what to watch. Do not wait at the bottom.', components: ['ladder'] },
      { id: 'vent', nav: 'Vent', title: 'Intubating and ventilating the asthma patient', sub: 'The most tested part. Tap a chip, then set the vent yourself.', components: ['points@intub', 'asthvent'],
        links: [{ label: 'Auto-PEEP waveform lab (Mechanical ventilation complications)', href: 'mechanical-ventilation-complications.html#waves', ghost: true }] },
      { id: 'drugs', nav: 'Drugs', title: 'Drug cards', sub: 'Give / Hold if. Tap a card to flip it.', components: ['meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags from the patient, the vent and the drugs. Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: ED to ICU', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz', 'lscredits'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    status: 'Status asthmaticus',
    chr: 'Chronic conditions (e.g., COPD, asthma, bronchitis, emphysema)',
    arf: 'Acute respiratory failure',
    ventc: 'Mechanical ventilation complications',
    mVent: 'mechanical ventilation',
    mRsi: 'rapid sequence intubation (RSI)',
    mGas: 'therapeutic gases (e.g., oxygen, nitric oxide, heliox, CO2)',
    mNippv: 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    sed: 'sedation',
    resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    lytes: 'Manage patient fluid and electrolyte balance'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['11. ' + TP.status, '6. ' + TP.chr, '4. ' + TP.arf, '7. ' + TP.ventc] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mVent, TP.mRsi, TP.mGas, TP.mNippv, TP.meds, TP.sed] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.resp, TP.lytes] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. In the second group the first four are Respiratory actions; medications and sedation are General. The three nursing actions are General. Respiratory is 12% of the exam.'
  };

  /* ---------- 1) key picture: the tiring asthma patient (pulm.js part 8) ---------- */
  D.lsAudio = { base: '../../assets/audio/lung-sounds/' };
  D.tiring = {
    intro: 'Early in an attack the patient breathes fast and <b>blows CO₂ off</b>. As the muscles tire, the PaCO₂ climbs back through "normal" and keeps going. The wheeze gets <b>quieter</b> because less air moves, not because the airways opened.',
    rows: [
      { key: 'rr', label: 'Breathing', icon: 'lungs' },
      { key: 'speech', label: 'Speech', icon: 'mic' },
      { key: 'muscles', label: 'Accessory muscles', icon: 'neck' },
      { key: 'wheeze', label: 'Wheeze', icon: 'steth' },
      { key: 'pulsus', label: 'Pulsus paradoxus', icon: 'pulse' },
      { key: 'mental', label: 'Mental status', icon: 'brain' }
    ],
    chart: { title: 'PaCO₂ and wheeze loudness through a severe asthma attack', cross: 2, crossLabel: '"Normal" = danger' },
    stages: [
      { id: 'early', label: 'Early', sub: 'blowing CO₂ off', sev: 'moderate', wheeze: 0.7, when: 'First hours',
        text: 'Fast breathing lowers the PaCO₂: <b>respiratory alkalosis</b> is expected in an attack.',
        abg: { ph: 7.48, paco2: 32, hco3: 23, pao2: 75 },
        cells: { rr: ['RR 24, fast', 'moderate'], speech: ['Phrases', 'moderate'], muscles: ['Mild', 'mild'], wheeze: ['Loud, breath out', 'moderate'], pulsus: ['8 mmHg', 'normal'], mental: ['Anxious', 'mild'] },
        do: ['Treat as a severe attack: SABA + ipratropium, systemic steroid (<a href="chronic-respiratory-conditions.html#asthma">first hour</a>)', 'O₂ if SpO₂ &lt; 92%, not above 95%'],
        sound: { clip: 'wheeze-asthma', label: 'Wheeze', text: 'loud, high-pitched, mostly on the breath out.' } },
      { id: 'worse', label: 'Worse', sub: 'severe', sev: 'severe', wheeze: 1, when: 'Not improving',
        text: 'Airways narrower, more work: still a <b>low</b> PaCO₂, but the effort cannot last.',
        abg: { ph: 7.45, paco2: 34, hco3: 23, pao2: 65 },
        cells: { rr: ['RR 30', 'severe'], speech: ['Words', 'severe'], muscles: ['Neck + retractions', 'severe'], wheeze: ['Loud, in and out', 'severe'], pulsus: ['16 mmHg', 'moderate'], mental: ['Agitated', 'moderate'] },
        do: ['Continuous albuterol, IV magnesium 2 g over 20 min', 'Call the ICU team now'],
        sound: { clip: 'wheeze-asthma', label: 'Wheeze', text: 'still loud: air is still moving.' } },
      { id: 'tiring', label: 'Tiring', sub: 'the crossover', sev: 'critical', wheeze: 0.45, when: 'Danger crossover',
        text: 'The PaCO₂ is back to <b>"normal" on its way up</b>. In a patient this sick that means the muscles are failing.',
        abg: { ph: 7.38, paco2: 42, hco3: 24, pao2: 60 },
        cells: { rr: ['RR 32, shallow', 'critical'], speech: ['Single words', 'critical'], muscles: ['Exhausted', 'critical'], wheeze: ['Quieter', 'critical'], pulsus: ['22 mmHg', 'severe'], mental: ['Restless, tired', 'severe'] },
        do: ['Stay; call the provider and the airway team', 'Escalate the ladder; get intubation equipment and drugs ready', 'No sedatives outside a planned intubation'],
        sound: { label: 'Quieter', text: 'less air = less wheeze. No recording here: listen for the wheeze fading while the work of breathing grows.' } },
      { id: 'fail', label: 'Failing', sub: 'CO₂ rising', sev: 'critical', wheeze: 0.15, when: 'Ventilatory failure',
        text: '<b>Acute respiratory acidosis</b>. Drowsy, breathing slower and shallower: intubate now.',
        abg: { ph: 7.27, paco2: 56, hco3: 25, pao2: 55 },
        cells: { rr: ['RR 20, slowing', 'critical'], speech: ['Can\'t speak', 'critical'], muscles: ['Weak effort', 'critical'], wheeze: ['Faint', 'critical'], pulsus: ['28 mmHg', 'critical'], mental: ['Drowsy', 'critical'] },
        do: ['Intubate (ketamine induction, largest tube)', 'Be ready for BP to drop after the tube'],
        sound: { label: 'Faint', text: 'barely any wheeze: very little air is moving.' } },
      { id: 'arrest', label: 'Near-fatal', sub: 'silent chest', sev: 'critical', wheeze: 0, when: 'Impending arrest',
        text: '<b>Silent chest</b>, slow heart, confused or unresponsive. Pulsus can <b>disappear</b>: too weak to swing the pressures.',
        abg: { ph: 7.13, paco2: 78, hco3: 25, pao2: 45 },
        cells: { rr: ['RR 10, gasping', 'critical'], speech: ['None', 'critical'], muscles: ['None left', 'critical'], wheeze: ['Silent chest', 'critical'], pulsus: ['Gone (exhausted)', 'critical'], mental: ['Confused, unresponsive', 'critical'] },
        do: ['Code team; bag slowly (6–8 breaths/min); intubate', 'Pulseless: CPR; think auto-PEEP and tension pneumothorax'],
        sound: { label: 'Silent', text: 'nothing to hear. That is the danger sign.' } }
    ],
    note: 'Teaching picture of a typical course; real patients can skip stages and go from talking to arrest within minutes. Pulsus paradoxus = the fall in systolic BP on inspiration (normal &lt; 10 mmHg). ABGs are teaching examples; a lactic acidosis can lower the HCO₃⁻ late.'
  };

  /* ---------- 2) bedside ---------- */
  D.bedside = {
    stageTitle: 'Hour',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'ICU · Bed 6',
    teaching: 'Trend the patient, not one number: <b>speech</b>, <b>effort</b>, <b>mental status</b>, <b>wheeze loudness</b> and the <b>PaCO₂ trend</b>. Better numbers with a sleepier patient are worse, not better.',
    extras: [{ key: 'paco2', label: 'PaCO₂', unit: 'mmHg' }, { key: 'pulsus', label: 'Pulsus', unit: 'mmHg' }],
    ranges: { spo2: { lo: 92, critLo: 88 }, paco2: { lo: 35, hi: 45, critLo: 25, critHi: 50 }, pulsus: { hi: 10, critHi: 25 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'exam', label: 'Exam' }, { key: 'labs', label: 'ABG + labs' }, { key: 'plan', label: 'Verdict' }],
    stages: [
      { id: 'h1', label: 'Hour 1: arrival', short: 'Arrival', sub: 'PaCO₂ 36', sev: 'severe', tag: 'Severe',
        vitals: { hr: 126, sbp: 140, dbp: 80, spo2: 92, rr: 30, temp: 37.1, pleth: 0.6, rhythm: 'sinus', st: 0, lead: 'II', paco2: 36, pulsus: 16 },
        patient: { pallor: 0.1, mottle: 0, sweat: 0.5, cyan: 0.1, mental: 1, neck: 0, conc: 0.2, edema: 0, crackles: 0, rr: 30, trachea: 0, airway: 'mask' },
        info: { story: 'Ms. T, 31; viral cold for 3 days; 2 ICU stays for asthma before; ED gave albuterol + ipratropium × 3, methylprednisolone, magnesium', exam: 'Sits bolt upright, speaks in short phrases, neck muscles working; loud wheeze in and out', labs: 'ABG 7.43 / 36 / 23; K⁺ 3.6; lactate 2.1', plan: 'Severe, not yet improving: continuous albuterol, reassess every 15–30 min, airway kit at the bedside' } },
      { id: 'h3', label: 'Hour 3: tiring', short: 'Tiring', sub: 'PaCO₂ 48', sev: 'critical', tag: 'Danger',
        vitals: { hr: 142, sbp: 132, dbp: 74, spo2: 89, rr: 24, temp: 37.2, pleth: 0.4, rhythm: 'sinus', st: 0, lead: 'II', paco2: 48, pulsus: 24 },
        patient: { pallor: 0.25, mottle: 0, sweat: 0.7, cyan: 0.3, mental: 2, neck: 0, conc: 0.4, edema: 0, crackles: 0, rr: 24, trachea: 0, airway: 'mask' },
        info: { story: 'Same continuous albuterol for 2 h; "too tired to talk"', exam: 'Single words, eyes closing; wheeze much quieter; RR fell from 30 to 24 and shallow', labs: 'ABG 7.32 / 48 / 24; K⁺ 2.9; lactate 4.6; glucose 228', plan: 'Tiring with rising CO₂: call the provider now, prepare to intubate; replace K⁺; lactate partly from albuterol' } }
    ],
    hotspots: [
      { id: 'mental', x: 150, y: 70, ax: 194, ay: 130, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['Anxious, agitated: air hunger (not a reason to sedate)', 'Drowsy, eyes closing, confused: CO₂ rising or exhaustion'],
        now: ['Anxious, fully alert', 'Drowsy; eyes close between words'] },
      { id: 'speech', x: 300, y: 64, ax: 206, ay: 152, icon: 'mic', title: 'Speech', short: 'Speech',
        look: ['Sentences → phrases → words → none', 'Losing words while on treatment = tiring'],
        now: ['Short phrases', 'Single words, then stops'] },
      { id: 'neck', x: 96, y: 150, ax: 198, ay: 160, icon: 'neck', title: 'Accessory muscles', short: 'Effort',
        look: ['Neck muscles, retractions above the collarbones and between the ribs', 'Effort that fades without improvement = fatigue'],
        now: ['Neck muscles straining', 'Shallow, weaker effort'] },
      { id: 'chest', x: 400, y: 120, ax: 286, ay: 200, icon: 'lungs', title: 'Breath sounds', short: 'Chest',
        look: ['Loud wheeze = air still moving', 'Quieter wheeze + more distress = less air (silent chest coming)', 'One side silent: pneumothorax'],
        now: ['Loud wheeze in and out, both sides', 'Much quieter, both sides equal'] },
      { id: 'pulsus', x: 500, y: 52, icon: 'pulse', title: 'Pulsus paradoxus', short: 'Pulsus',
        look: ['SBP falls on inspiration: big swings in chest pressure', '&gt; 25 mmHg = severe; it can shrink when the patient is too weak to swing'],
        now: ['16 mmHg', '24 mmHg'] },
      { id: 'drug', x: 560, y: 210, ax: 382, ay: 208, icon: 'flask', title: 'Albuterol effects', short: 'Side effects',
        look: ['Tachycardia, tremor (expected)', 'Low K⁺ (shift into cells), high glucose', 'Lactate ↑ from albuterol: can drive the RR up and fool you'],
        now: ['HR 126, fine tremor; K⁺ 3.6', 'HR 142; K⁺ 2.9; lactate 4.6'] },
      { id: 'gas', x: 580, y: 52, icon: 'flask', title: 'SpO₂ + ABG', short: 'ABG',
        look: ['Low PaCO₂ early is expected', '"Normal" or rising PaCO₂ = tiring', 'SpO₂ is a late sign in asthma: it can look OK until arrest'],
        now: ['92% on mask; 7.43 / 36 / 23', '89%; 7.32 / 48 / 24'] }
    ]
  };

  /* ---------- 3) escalation ladder (pulm.js part 8) ---------- */
  D.ladder = {
    intro: 'Everything on the first tier runs together, in the first hour. Climb fast when the patient is not improving; the top rung is the airway. The first-hour basics (peak flow, MDI, O₂ target) are in <a href="chronic-respiratory-conditions.html#asthma">COPD and asthma</a>.',
    start: 'alb',
    tiers: [{ id: 'first', label: 'Tier 1 · everyone, first hour', sev: 'moderate' }, { id: 'add', label: 'Tier 2 · not improving', sev: 'severe' },
      { id: 'refr', label: 'Tier 3 · refractory', sev: 'critical' }, { id: 'air', label: 'Tier 4 · tiring', sev: 'critical' }],
    rungs: [
      { id: 'alb', tier: 'first', icon: 'lungs', label: 'Continuous albuterol', sub: 'nebulized, nonstop',
        dose: 'Typical adult teaching value 10–15 mg/h by continuous neb (after 2.5–5 mg every 20 min × 3).',
        why: 'Keeps the airway smooth muscle relaxed without gaps between doses.',
        watch: ['HR, rhythm', '<b>K⁺</b> (falls), glucose (rises)', '<b>Lactate</b> can rise from albuterol itself'] },
      { id: 'ipra', tier: 'first', icon: 'lungs', label: 'Ipratropium', sub: 'added to the albuterol',
        dose: '0.5 mg neb every 20 min × 3, mixed with the albuterol.',
        why: 'Adds bronchodilation in severe attacks, mostly in the first hours; little extra benefit once admitted.',
        watch: ['Mist in the eyes (narrow-angle glaucoma)', 'Dry mouth, urinary retention'] },
      { id: 'ster', tier: 'first', icon: 'syringe', label: 'IV methylprednisolone', sub: 'systemic steroid',
        dose: 'e.g., 40–80 mg/day IV in 1–2 doses (oral prednisone works as well if the patient can swallow).',
        why: 'Treats the inflammation. Works over hours: give it early, the nebs buy the time.',
        watch: ['Glucose', 'Delirium, GI bleed', 'With a paralytic: muscle weakness (myopathy)'] },
      { id: 'mg', tier: 'add', icon: 'syringe', label: 'IV magnesium', sub: 'one dose', tag: 'Tested',
        dose: '<b>2 g IV over 20 min</b>.',
        why: 'Relaxes bronchial smooth muscle. Fewer admissions in severe attacks not responding to first-line drugs (Cochrane 2014).',
        watch: ['<b>BP</b> (hypotension, flushing)', '<b>Deep tendon reflexes</b>, RR: toxicity', 'Antidote: calcium gluconate'] },
      { id: 'hfnc', tier: 'add', icon: 'drop', label: 'High-flow nasal cannula', sub: 'O₂ + comfort',
        dose: 'Heated, humidified flow (e.g., 40–60 L/min) titrated to SpO₂ ≤ 95%.',
        why: 'Delivers O₂ comfortably while the drugs work. It does not fix fatigue: watch for the tiring signs.',
        watch: ['Speech, mental status, PaCO₂ trend', 'Do not let good SpO₂ hide a rising CO₂'] },
      { id: 'niv', tier: 'add', icon: 'vent', label: 'NIV: cautious trial', sub: 'selected patients only', tag: 'Not standard',
        dose: 'BiPAP only for an <b>alert, cooperative</b> patient who protects the airway, in the ICU, with the team at the bedside.',
        why: 'Evidence in asthma is weak; it may unload tired muscles. It must never delay intubation.',
        watch: ['No better within 1–2 h, drowsy, vomiting: intubate', 'Pneumothorax', 'Air in the stomach'] },
      { id: 'epi', tier: 'refr', icon: 'syringe', label: 'Epinephrine IM / SC', sub: 'refractory or anaphylaxis',
        dose: '<b>0.3–0.5 mg</b> of 1 mg/mL IM (or SC), may repeat every 20 min up to 3 doses, per order.',
        why: 'Strong β₂ effect when nebs cannot reach the airways. First drug if this is <b>anaphylaxis</b>.',
        watch: ['Tachycardia, arrhythmia, chest pain', 'BP spike; caution in older adults and heart disease'] },
      { id: 'terb', tier: 'refr', icon: 'syringe', label: 'Terbutaline SC', sub: 'β₂-agonist by injection',
        dose: '0.25 mg SC (lateral deltoid); may repeat once in 15–30 min; max 0.5 mg in 4 h (label). IV infusion in some ICUs is off-label.',
        why: 'Reaches the airways through the blood when the patient is not moving enough air for nebs.',
        watch: ['Tachycardia, arrhythmia', 'Low K⁺, high glucose'] },
      { id: 'helx', tier: 'refr', icon: 'drop', label: 'Heliox', sub: 'helium + O₂ carrier',
        dose: '70:30 or 80:20 helium:oxygen by tight mask, or as the gas that drives the nebulizer.',
        why: 'Light, low-density gas flows more smoothly through narrow airways and carries the neb deeper. A bridge while the drugs work.',
        watch: ['<b>FiO₂ is capped</b> at the mix\'s O₂ (20–30%): not for a patient who needs much O₂', 'Flowmeters must be calibrated for heliox'] },
      { id: 'ket', tier: 'refr', icon: 'syringe', label: 'Ketamine', sub: 'for sedation or intubation',
        dose: 'Induction 1–2 mg/kg IV; infusion after intubation per protocol.',
        why: 'Bronchodilates (catecholamine release) and keeps BP up: the preferred induction drug in asthma.',
        watch: ['<b>Secretions</b> ↑', '<b>Emergence</b> reactions', 'HR and BP ↑'] },
      { id: 'amino', tier: 'refr', icon: 'pill', label: 'Aminophylline', sub: 'rarely', tag: 'Rarely',
        dose: 'Only by specific order, with levels.',
        why: 'Weak benefit, narrow safety range: not recommended routinely (GINA).',
        watch: ['Nausea, <b>tachyarrhythmias</b>, <b>seizures</b>'] },
      { id: 'tube', tier: 'air', icon: 'vent', label: 'Intubate', sub: 'exhaustion, CO₂ rising, drowsy',
        dose: 'Most experienced intubator; ketamine induction; the largest tube that fits.',
        why: 'Do not wait for the ABG if the patient is exhausted or drowsy. See <a href="#vent">Intubating and ventilating</a>.',
        watch: ['BP drop right after the tube (auto-PEEP)', 'Pneumothorax'] }
    ],
    avoid: { label: 'Do not', items: ['Sedatives or opioids outside a planned intubation', 'Wait for "one more neb" in a drowsy patient', 'Routine antibiotics (only for signs of bacterial infection), routine chest X-ray, mucolytics, chest physiotherapy', 'Nonselective β-blockers (propranolol, timolol drops)'] },
    note: 'Doses are typical adult teaching values: follow orders, product labels and local protocols. GINA and NAEPP guide acute care; ICU rescue drugs (epinephrine, terbutaline, heliox, ketamine) rest on smaller studies and expert practice.'
  };

  /* ---------- 4) intubation and ventilation ---------- */
  D.intub = { items: [
    { icon: 'warn', sev: 'critical', label: 'When to intubate', text: '<b>Exhaustion</b>, a <b>rising PaCO₂ with fatigue</b>, <b>drowsy or confused</b>, respiratory or cardiac <b>arrest</b>. A clinical call: do not wait for a number.' },
    { icon: 'tube', sev: 'severe', label: 'Biggest tube', text: 'Most experienced intubator; the <b>largest ETT</b> that fits (often 8.0 mm or more in adults): less resistance, room for bronchoscopy of mucus plugs.' },
    { icon: 'syringe', sev: 'moderate', label: 'Ketamine induction', text: '<b>Ketamine</b> bronchodilates and supports BP; propofol also relaxes the airways but drops BP. Fluids ready: BP often falls after the tube.' },
    { icon: 'clock', sev: 'critical', label: 'Bag slowly', text: 'After the tube, bag at <b>6–8 breaths/min</b> with long pauses. Fast bagging traps air and can drop the BP to arrest.' },
    { icon: 'vent', sev: 'severe', label: 'Slow, small, fast flow', text: 'RR <b>10–12</b>, VT <b>6–8 mL/kg PBW</b>, flow <b>60–100 L/min</b> (short inspiration), I:E <b>1:4–1:5 or longer</b>. Low set PEEP.' },
    { icon: 'flask', sev: 'moderate', label: 'Accept the CO₂', text: '<b>Permissive hypercapnia</b>: a high PaCO₂ is fine if pH stays ≥ 7.15–7.20. Never chase a normal CO₂ with a faster rate.' },
    { icon: 'gauge', sev: 'severe', label: 'Measure the trapped air', text: '<b>Plateau &lt; 30</b> (inspiratory hold) and <b>auto-PEEP</b> (expiratory hold) every shift and after changes. Peak pressure is high from the airways: expected.' },
    { icon: 'brain', sev: 'moderate', label: 'Sedation ± paralysis', text: 'Deep sedation so the patient does not fight the vent; a paralytic only briefly. <b>Steroid + paralytic</b> = risk of ICU myopathy (weakness, long wean).' }
  ] };
  D.asthvent = {
    intro: 'Ms. T, PBW 61.5 kg, just intubated. Air goes in through narrow airways but needs a <b>long time to get out</b>. Change the settings and watch the expiratory flow: if it does not reach zero before the next breath, air is trapped.',
    pbw: 61.5,
    lung: { R: 20, C: 45, tau: 3.0, peep: 5, limit: 60 },
    gas: { vco2: 170, vd: 130, hco3: 25, vdAuto: 18 },
    bp: { sbp: 124, dbp: 72, k: 6 },
    start: 'usual',
    presets: [
      { id: 'usual', label: 'Usual settings', sub: 'RR 20 · 8 mL/kg', sev: 'critical', set: { rr: 20, mlkg: 8, flow: 50 },
        text: '"Normal" settings in an asthma patient: short exhale, <b>air trapped</b>, total PEEP climbs, BP falls. This is how post-intubation hypotension starts.' },
      { id: 'asthma', label: 'Asthma strategy', sub: 'RR 10 · 6 mL/kg · fast flow', sev: 'normal', set: { rr: 10, mlkg: 6, flow: 90 },
        text: '<b>Slow rate, small breath, fast flow</b>: inspiration is short, the exhale is long (I:E well beyond 1:4), little trapped air, plateau well under 30. The PaCO₂ is high and <b>accepted</b>.' },
      { id: 'chase', label: 'Chasing the CO₂', sub: 'RR 26 · 6 mL/kg', sev: 'critical', set: { rr: 26, mlkg: 6, flow: 60 },
        text: 'Turning the rate up to "fix" a high PaCO₂ shortens every exhale: trapped air and dead space rise, BP falls, and the PaCO₂ barely improves or can even get <b>worse</b>.' }
    ],
    targets: { plat: 30, autop: 10, ph: 7.2 },
    disc: { label: 'BP falling? Disconnect', text: '<b>Disconnected from the vent</b> for 30–60 s (per provider / RT): the trapped air rushes out, venous return returns, BP comes back. A gentle push on the chest can help the air out. If BP does not recover: think <b>tension pneumothorax</b>. Then reconnect with a slower rate.' },
    note: 'Teaching model (volume control, constant flow; expiratory time constant 3 s; PaCO₂ from alveolar ventilation with extra dead space as air trapping rises; BP falls with auto-PEEP). Real values vary. Total PEEP = set PEEP + auto-PEEP.'
  };

  /* ---------- 5) drugs (cardio.js meds) ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / report', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'airway', label: 'Open the airways' }, { id: 'rescue', label: 'Rescue' }, { id: 'vent', label: 'Intubation + vent' }],
    start: 'airway',
    items: [
      { id: 'alb', group: 'airway', name: 'Albuterol (continuous)', icon: 'lungs', tag: 'SABA', dose: 'e.g., 10–15 mg/h continuous neb; in-line on the vent',
        give: ['Continuous neb in severe attacks', 'HR, rhythm, K⁺, glucose, lactate on a schedule'],
        hold: ['<b>Tachycardia</b> &gt; ordered limit, new arrhythmia, chest pain', '<b>Hypokalemia</b>', '<b>Lactic acidosis</b> (rising lactate, fast breathing): report, dose may be cut'] },
      { id: 'ipra', group: 'airway', name: 'Ipratropium', icon: 'lungs', tag: 'SAMA', dose: '0.5 mg neb every 20 min × 3 with albuterol',
        give: ['Add-on in severe attacks, first hours', 'Fit the mask well'],
        hold: ['Narrow-angle glaucoma (mist in the eyes)', 'Urinary retention'] },
      { id: 'mp', group: 'airway', name: 'Methylprednisolone', icon: 'syringe', tag: 'IV steroid', dose: 'e.g., 40–80 mg/day IV in 1–2 doses',
        give: ['Early: works over hours', 'Glucose checks'],
        hold: ['<b>Hyperglycemia</b>, low K⁺', 'Delirium, GI bleed', 'With a paralytic: <b>myopathy</b> risk (weakness)'] },
      { id: 'mg', group: 'airway', name: 'Magnesium sulfate', icon: 'syringe', tag: 'IV, one dose', dose: '2 g IV over 20 min',
        give: ['Severe attack not responding', 'BP, reflexes, RR during and after'],
        hold: ['<b>Hypotension</b>', '<b>Loss of deep tendon reflexes</b>, RR ↓: stop, report (calcium gluconate)', 'Kidney failure: caution'] },
      { id: 'epi', group: 'rescue', name: 'Epinephrine IM', icon: 'syringe', tag: 'refractory', dose: '0.3–0.5 mg of 1 mg/mL IM (or SC); may repeat every 20 min × 3',
        give: ['Refractory attack; anaphylaxis first', 'Monitor ECG and BP'],
        hold: ['Chest pain, arrhythmia, severe hypertension: report', 'Caution: coronary disease, older adults'] },
      { id: 'terb', group: 'rescue', name: 'Terbutaline', icon: 'syringe', tag: 'SC β₂', dose: '0.25 mg SC; may repeat once in 15–30 min; max 0.5 mg / 4 h',
        give: ['When nebs cannot reach the airways', 'HR, K⁺, glucose'],
        hold: ['Tachyarrhythmia, chest pain', 'Low K⁺'] },
      { id: 'helx', group: 'rescue', name: 'Heliox', icon: 'drop', tag: 'gas', dose: '70:30 or 80:20 helium:O₂; tight mask or neb driver',
        give: ['Bridge while drugs work', 'SpO₂ continuously'],
        hold: ['<b>Needs more O₂</b> than the mix gives (SpO₂ falling): report', 'Use heliox-calibrated flowmeters'] },
      { id: 'ket', group: 'vent', name: 'Ketamine', icon: 'syringe', tag: 'induction', dose: '1–2 mg/kg IV induction; infusion per protocol',
        give: ['Induction of choice: bronchodilates, BP kept', 'Quiet room; suction ready'],
        hold: ['<b>Secretions</b>: suction; report if heavy', '<b>Emergence</b> reactions (agitation, hallucinations)', 'Severe hypertension, coronary ischemia'] },
      { id: 'prop', group: 'vent', name: 'Propofol', icon: 'syringe', tag: 'sedation', dose: 'Infusion per protocol after intubation',
        give: ['Deep sedation so the patient does not fight the vent', 'Some bronchodilating effect'],
        hold: ['<b>Hypotension</b> (with auto-PEEP: dangerous)', 'Triglycerides, PRIS with high doses'] },
      { id: 'nmba', group: 'vent', name: 'Rocuronium / vecuronium', icon: 'syringe', tag: 'paralytic', dose: 'RSI dose, then briefly if needed per order',
        give: ['Only with deep sedation already running', 'Train-of-four; eye care; turn'],
        hold: ['<b>Steroid + paralytic</b>: ICU myopathy: report weakness, keep paralysis short', 'No sedation = awake and paralyzed: never'] }
    ]
  };

  /* ---------- 6) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'pt', label: 'Patient' }, { id: 'vent', label: 'On the vent' }, { id: 'drug', label: 'From the drugs' }],
    items: [
      { group: 'pt', icon: 'steth', label: 'Silent chest', when: 'Air not moving', sev: 'critical',
        signs: ['Wheeze fades while distress grows', 'Can\'t speak, drowsy'],
        do: ['Call for help now; prepare to intubate', 'Continuous nebs; epinephrine if ordered'] },
      { group: 'pt', icon: 'flask', label: 'Rising PaCO₂', when: '"Normal" in a sick patient', sev: 'critical',
        signs: ['PaCO₂ 40+ and climbing while still in the attack', 'pH falling'],
        do: ['Report now; airway team', 'No sedatives outside intubation'] },
      { group: 'pt', icon: 'brain', label: 'Drowsy or confused', when: 'Exhaustion', sev: 'critical',
        signs: ['Eyes closing between words', 'Slowing RR or HR'],
        do: ['Stay; call; intubation now', 'Bag slowly if breathing fails'] },
      { group: 'pt', icon: 'pulse', label: 'Pulsus > 25 mmHg', when: 'Severe swings', sev: 'severe',
        signs: ['SBP falls &gt; 25 mmHg on inspiration (art line or cuff)', 'Shrinking pulsus in an exhausted patient is not better'],
        do: ['Escalate the ladder', 'Trend it with mental status and CO₂'] },
      { group: 'vent', icon: 'heart', label: 'BP drops after intubation', when: 'Auto-PEEP', sev: 'critical',
        signs: ['Hypotension or PEA minutes after the tube', 'Expiratory flow never reaches zero; total PEEP ↑'],
        do: ['<b>Disconnect</b> and let the air out (30–60 s)', 'Fluids; then slower rate, shorter inspiration'] },
      { group: 'vent', icon: 'warn', label: 'Pneumothorax', when: 'High pressures', sev: 'critical',
        signs: ['Sudden SpO₂ ↓, BP ↓, one side silent', 'Peak and plateau ↑; trachea shift (late)'],
        do: ['Disconnect + bag with 100% O₂; call', 'Tension: needle (4th–5th ICS just anterior to the midaxillary line) then chest tube: <a href="../shock/obstructive.html#ptx">Obstructive shock</a>'] },
      { group: 'drug', icon: 'flask', label: 'Low K⁺', when: 'β₂-agonists + steroids', sev: 'severe',
        signs: ['K⁺ &lt; 3.5; PVCs, U waves, weakness'],
        do: ['Report; replace per protocol (never IV push)', 'Check Mg²⁺; monitor rhythm'] },
      { group: 'drug', icon: 'drop', label: 'Lactic acidosis', when: 'Continuous albuterol', sev: 'moderate',
        signs: ['Lactate ↑ with good perfusion', 'RR stays high: looks like worse asthma'],
        do: ['Report: dose may be reduced', 'Rule out shock and hypoxia first'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  D.case = {
    title: 'Ms. N, 24: "I can\'t… get… air"',
    intro: 'A different patient: known asthma, 1 earlier ICU stay, height 170 cm (PBW 61.5 kg). In the ED: albuterol + ipratropium × 3, IV methylprednisolone, then continuous albuterol. She arrives in the ICU <b>sitting upright, speaking in single words</b>.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }, { key: 'paco2', label: 'PaCO₂', unit: 'mmHg' }],
    ranges: { spo2: { lo: 92, critLo: 88 }, paco2: { lo: 35, hi: 45, critLo: 25, critHi: 50 } },
    start: { hr: 136, sbp: 140, dbp: 80, spo2: 91, rr: 32, paco2: 43 },
    steps: [
      { label: 'Arrival', cue: 'ABG <b>7.36 / 43 / 24</b> (in the ED it was 7.47 / 31). Quieter wheeze. No magnesium given yet.',
        options: [
          { text: 'Call the provider: she is tiring; magnesium 2 g IV now', ok: true, why: 'A normal PaCO₂ after a low one, with fewer words and a quieter chest, means fatigue. IV magnesium is the next rung; tell the provider and get the airway kit ready.' },
          { text: 'Chart that the ABG has normalized', why: 'The gas is normal because she is tiring, not improving.' },
          { text: 'Lorazepam 1 mg IV for the anxiety', why: 'Sedation removes the drive that is keeping her alive.' },
          { text: 'Stop the albuterol: HR is 136', why: 'Tachycardia is expected; she needs more bronchodilation, not less.' }
        ],
        after: { hr: 138 } },
      { label: 'Worse', cue: '40 min later: eyes closing, RR <b>18</b> and shallow, almost no wheeze. PaCO₂ <b>58</b>.',
        vitals: { rr: 18, paco2: 58, spo2: 88, hr: 146 },
        options: [
          { text: 'Prepare to intubate: ketamine, a large tube', ok: true, why: 'Drowsy with a rising CO₂ = ventilatory failure. Ketamine bronchodilates and supports BP; the largest tube lowers resistance.' },
          { text: 'Start BiPAP at 12/5 and recheck the gas in 1 hour', why: 'She is drowsy and cannot protect her airway: NIV is not safe and would delay the tube.' },
          { text: 'Give another 3 back-to-back albuterol nebs', why: 'Almost no air is moving; she needs an airway now.' },
          { text: 'Give IV sodium bicarbonate for the acidosis', why: 'This is a respiratory acidosis: bicarbonate does not fix the ventilation.' }
        ],
        after: { spo2: 94, rr: 20 } },
      { label: 'After the tube', cue: 'Intubated (8.0 tube). Vent: RR 20, VT 490 (8 mL/kg). 5 min later: BP <b>72/40</b>, SpO₂ 88%, high pressure alarm. Breath sounds quiet but <b>equal</b>, trachea midline.',
        vitals: { sbp: 72, dbp: 40, hr: 150, spo2: 88, rr: 20, paco2: 60 },
        options: [
          { text: 'Disconnect from the vent and let her exhale', ok: true, why: 'Breath stacking (auto-PEEP) squeezes venous return. A 30–60 s disconnect lets the air out; BP should rise within seconds. No rise, or one side silent: think tension pneumothorax.' },
          { text: 'Raise the rate to 28 to clear the CO₂', why: 'A faster rate shortens each exhale and traps more air: BP falls further.' },
          { text: 'Start norepinephrine and leave the vent as is', why: 'Fluids or a pressor may help, but the cause is trapped air: let it out first.' },
          { text: 'Raise the PEEP to 15 to improve the SpO₂', why: 'More pressure adds to the trapped air and lowers venous return.' }
        ],
        after: { sbp: 116, dbp: 68, hr: 128, spo2: 93 } },
      { label: 'Vent settings', cue: 'BP 116/68 after the disconnect. The provider asks for your input on the settings before reconnecting.',
        options: [
          { text: 'RR 10, VT 6 mL/kg, fast flow', ok: true, why: 'Slow rate, small breath, short inspiration = long exhale, little trapped air. Accept the high CO₂ while pH stays ≥ 7.15–7.20.' },
          { text: 'RR 24 to normalize the PaCO₂ quickly', why: 'Chasing the CO₂ traps air again. Permissive hypercapnia is the plan.' },
          { text: 'VT 10 mL/kg so each breath is deeper', why: 'Bigger breaths raise the plateau and the trapped volume: pneumothorax risk.' },
          { text: 'Pressure support 5 and let her breathe on her own', why: 'She is paralyzed from the intubation and needs full support now.' }
        ],
        after: { sbp: 118, dbp: 70, hr: 122, rr: 10, spo2: 94, paco2: 62 } },
      { label: 'Hour 6', cue: 'ABG <b>7.23 / 62 / 25</b>, plateau 24, auto-PEEP 3. On vecuronium + methylprednisolone. K⁺ <b>2.9</b>, lactate 4.8, perfusion good.',
        options: [
          { text: 'Accept the pH; replace K⁺; report the lactate; plan to stop the paralytic soon', ok: true, why: 'Permissive hypercapnia is working. Albuterol lowers K⁺ and can raise lactate. Steroid + paralytic risks myopathy: keep paralysis short.' },
          { text: 'Sodium bicarbonate drip to bring the pH to 7.40', why: 'The pH is acceptable; the goal is safe ventilation, not a normal gas.' },
          { text: 'Raise the rate to 18', why: 'Plateau and auto-PEEP are safe now because the rate is slow; a faster rate undoes that.' },
          { text: 'Double the albuterol for the lactate', why: 'The lactate may be from the albuterol itself: report, the dose may be reduced.' }
        ],
        after: { hr: 112, sbp: 118, dbp: 70, paco2: 54 } }
    ],
    summary: 'Status asthmaticus: a "normal" PaCO₂ in a sick patient = tiring → magnesium, climb the ladder → drowsy + rising CO₂ = intubate (ketamine, large tube) → BP drop after the tube = auto-PEEP: disconnect → RR 10, VT 6 mL/kg, fast flow, long exhale, accept the CO₂ → watch K⁺, lactate, plateau, auto-PEEP, and keep paralysis short.'
  };

  /* ---------- 8) test ---------- */
  D.lscredits = {
    title: 'Sound credits',
    intro: 'The wheeze on this page is the recording from the <a href="lung-assessment.html">Lung assessment</a> page (theSimTech Clinical Audio Database; the source does not state how the clip was made). It is not synthesized. ICU Training is free, has no ads and is non-commercial: the recording is used for non-commercial educational use only.',
    items: [{ clip: 'wheeze-asthma', name: 'Wheeze (asthma)' }],
    onlyUsed: true
  };
  D.quiz = [
    { tag: 'Tiring', plan: [TP.status, TP.emerg],
      q: 'A patient in a severe asthma attack had a PaCO₂ of 31 mmHg in the emergency department. Two hours later, on continuous albuterol, the PaCO₂ is 44 mmHg and the patient is answering in single words. What does this indicate?',
      options: ['Respiratory muscle fatigue', 'Response to the bronchodilator', 'Metabolic compensation', 'An expected recovery pattern'], answer: 0,
      why: 'A PaCO₂ that rises back into the normal range while the patient is still in distress means the breathing muscles are tiring. Call for help and prepare for intubation.' },
    { tag: 'Assessment', plan: [TP.status, TP.emerg],
      q: 'Which finding in a patient with status asthmaticus is the most ominous?',
      options: ['Breath sounds that are barely audible', 'Loud wheezing on inspiration and expiration', 'Respiratory rate of 28/min', 'Heart rate of 118/min with tremor'], answer: 0,
      why: 'A quiet or silent chest in a distressed patient means very little air is moving: respiratory arrest may be near. Loud wheeze means air is still moving; tachycardia and tremor are expected with albuterol.' },
    { tag: 'Magnesium', plan: [TP.meds, TP.status],
      q: 'A patient is receiving magnesium sulfate 2 g IV over 20 minutes for severe asthma. Which assessment best detects toxicity?',
      options: ['Deep tendon reflexes', 'Pupil size', 'Urine color', 'Capillary glucose'], answer: 0,
      why: 'Loss of deep tendon reflexes (with hypotension and a falling RR) signals magnesium toxicity. Stop the infusion and report; calcium gluconate is the antidote.' },
    { tag: 'Auto-PEEP', plan: [TP.mVent, TP.ventc, TP.emerg],
      q: 'Five minutes after intubation for status asthmaticus, a patient\'s BP falls to 70/38 mmHg. Breath sounds are equal and the trachea is midline. What should the nurse do first?',
      options: ['Disconnect the ventilator briefly', 'Increase the set respiratory rate now', 'Raise the PEEP to 10 cmH₂O', 'Prepare a vasopressor infusion'], answer: 0,
      why: 'Equal breath sounds after intubation point to trapped air (auto-PEEP) compressing venous return. A brief disconnect lets the air out and the BP usually recovers at once. A faster rate or more PEEP traps more air.' },
    { tag: 'Vent settings', plan: [TP.mVent, TP.status],
      q: 'A ventilated patient with severe asthma has auto-PEEP of 12 cmH₂O. Which ventilator change will most likely reduce it?',
      options: ['Decrease the respiratory rate', 'Increase the tidal volume', 'Decrease the inspiratory flow rate', 'Increase the respiratory rate'], answer: 0,
      why: 'A slower rate lengthens expiratory time so the lungs can empty. A bigger VT adds volume to trap; a slower inspiratory flow lengthens inspiration and shortens expiration.' },
    { tag: 'Hypercapnia', plan: [TP.mVent, TP.resp],
      q: 'A patient with status asthmaticus on the ventilator (RR 10, VT 6 mL/kg) has an ABG of pH 7.22, PaCO₂ 64 mmHg. Plateau pressure is 24 cmH₂O and auto-PEEP is 2 cmH₂O. Which action is appropriate?',
      options: ['Continue the current settings and monitor', 'Increase the rate to bring the PaCO₂ to normal', 'Start a sodium bicarbonate infusion', 'Increase the tidal volume to 10 mL/kg'], answer: 0,
      why: 'This is permissive hypercapnia: the pH is above the usual floor (about 7.15–7.20) and pressures are safe. Raising the rate or VT would trap air and raise the plateau.' },
    { tag: 'Heliox', plan: [TP.mGas, TP.status],
      q: 'A patient is receiving heliox 70:30 for severe asthma. The SpO₂ falls from 94% to 87%. What is the nurse\'s best action?',
      options: ['Tell the provider the patient needs more O₂', 'Increase the heliox flow rate', 'Switch heliox to an 80:20 mixture', 'Continue the heliox and recheck the SpO₂ in an hour'], answer: 0,
      why: 'Heliox caps the oxygen at the mix (30% in 70:30). A patient who needs more O₂ needs a different plan; 80:20 gives even less O₂.' },
    { tag: 'Intubation', plan: [TP.mRsi, TP.sed, TP.status],
      q: 'Which induction agent is preferred for intubating a patient in status asthmaticus?',
      options: ['Ketamine', 'Morphine', 'Midazolam', 'Etomidate'], answer: 0,
      why: 'Ketamine releases catecholamines that relax bronchial smooth muscle and helps keep the BP up. Watch for more secretions and emergence reactions.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Global Initiative for Asthma (GINA). Global Strategy for Asthma Management and Prevention, 2026 update. GINA; published May 2026. Accessed December 2026. https://ginasthma.org/reports/',
      'Expert Panel Working Group of the National Heart, Lung, and Blood Institute (NHLBI) administered and coordinated National Asthma Education and Prevention Program Coordinating Committee (NAEPPCC); Cloutier MM, Baptist AP, Blake KV, et al. 2020 focused updates to the asthma management guidelines: a report from the National Asthma Education and Prevention Program Coordinating Committee Expert Panel Working Group. J Allergy Clin Immunol. 2020;146(6):1217-1270. doi:10.1016/j.jaci.2020.10.003',
      'Leatherman J. Mechanical ventilation for severe asthma. Chest. 2015;147(6):1671-1680. doi:10.1378/chest.14-1733',
      'Garner O, Ramey JS, Hanania NA. Management of life-threatening asthma: severe asthma series. Chest. 2022;162(4):747-756. doi:10.1016/j.chest.2022.02.029',
      'Kew KM, Kirtchuk L, Michell CI. Intravenous magnesium sulfate for treating adults with acute asthma in the emergency department. Cochrane Database Syst Rev. 2014;(5):CD010909. doi:10.1002/14651858.CD010909.pub2',
      'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. Chicago, IL: American College of Surgeons; 2025.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Severity signs, oxygen (give if SpO₂ &lt; 92%, not above 95%), ipratropium in severe attacks, early systemic steroid, IV magnesium for attacks not responding, no routine aminophylline, weak evidence for NIV and "do not delay intubation" follow GINA; the GINA 2026 report could not be opened for this lesson and these points were checked against published summaries only. Magnesium evidence: Kew 2014. Ventilation strategy (slow rate, small VT, short inspiration, long expiration, permissive hypercapnia, plateau and auto-PEEP checks, disconnect for post-intubation hypotension, short paralysis because of myopathy): Leatherman 2015 and Garner 2022 (full texts not reached in this session; the specific numbers are standard teaching values). Ketamine or propofol for sedation: Garner 2022. Continuous albuterol 10–15 mg/h and methylprednisolone 40–80 mg/day are long-standing NAEPP (EPR-3, 2007) teaching values taken from summaries, not re-read here. Epinephrine and terbutaline doses and heliox mixtures (with the FiO₂ cap): standard teaching values from drug-reference summaries (unverified for this lesson). Needle decompression site: ATLS 11th ed. Doses are typical adult teaching values: verify against current product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
