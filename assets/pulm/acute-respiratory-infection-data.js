/*
 * Acute respiratory infection (e.g., pneumonia) — STANDARD-format lesson (Respiratory 5). Page data for ShockUI + CardioUI +
 * PulmUI + LessonUI + LungSoundsUI (formats: notes at the top of assets/shock/shock.js (bedside, steps, tiles, quiz),
 * assets/cardio/cardio.js (classify, meds, contra), assets/pulm/pulm.js (part 3: score, extended with result / badge /
 * totalText; part 5: pna, sorter, bundle, classify picture vis 'pna'), assets/lesson/lesson.js (redflags, case) and
 * assets/pulm/lung-sounds.js (lscards, lscredits)).
 * Clinical source of truth: ATS/IDSA 2019 CAP guideline (Metlay: severe CAP = 1 major or ≥ 3 minor criteria; inpatient severe
 * CAP: β-lactam + macrolide or β-lactam + respiratory fluoroquinolone; MRSA / Pseudomonas: prior respiratory isolation → add
 * cover + culture (non-severe and severe); hospitalization with IV antibiotics in the last 90 days → culture, add cover only in
 * severe CAP or with locally validated risk factors; blood + sputum cultures in severe CAP or MRSA / Pseudomonas risk;
 * pneumococcal + Legionella urinary antigens in severe CAP; procalcitonin NOT to decide whether to start antibiotics; standard
 * antibacterial therapy even when influenza tests positive; no routine anaerobic coverage for suspected aspiration;
 * oseltamivir when influenza circulates; PSI preferred over CURB-65 for site of care), the 2025 ATS CAP guideline (Jones,
 * published online July 18, 2025; IDSA did not endorse: lung ultrasound acceptable in place of chest X-ray where expertise
 * exists; < 5 days (minimum 3) for outpatients and non-severe inpatients who reach clinical stability (conditional); ≥ 5 days
 * for severe CAP (strong); systemic corticosteroids suggested for severe CAP (not influenza), recommended against in non-severe
 * CAP), the SCCM 2024 corticosteroid focused update (Chaudhuri: corticosteroids for severe bacterial CAP), CAPE COD (Dequin
 * 2023: hydrocortisone 200 mg/day by continuous infusion started within 24 h, for 4 days; on day 4 predefined criteria chose a
 * total of 8 days (taper after day 4) or 14 days (200 mg/day to day 7, then taper); ICU severe CAP; septic shock on
 * vasopressors, influenza and aspiration pneumonia excluded), IDSA/ATS 2016 HAP/VAP guideline (Kalil: antibiogram-guided
 * empiric therapy; anti-pseudomonal β-lactam ± MRSA cover; 7 days), Surviving Sepsis 2026 (Prescott, published March 2026:
 * antimicrobials ideally within 1 h for possible septic shock or probable sepsis, within 3 h for possible sepsis without shock;
 * qSOFA not to be used alone for screening (NEWS / NEWS2, MEWS or SIRS instead); ≥ 30 mL/kg crystalloid in the first 3 h
 * suggested; IV corticosteroids suggested for septic shock. Checked in the SCCM listing and secondary summaries, not the full
 * text), Surviving Sepsis 2021 (Evans: hydrocortisone example threshold norepinephrine ≥ 0.25 mcg/kg/min for ≥ 4 h; whether
 * that wording carried into 2026 is unverified),
 * SHEA/IDSA/APIC 2022 VAP prevention (Klompas: HOB 30–45°, minimize sedation with SAT + SBT, early mobility, toothbrushing
 * WITHOUT chlorhexidine, circuit change only if soiled / malfunctioning; subglottic secretion drainage = additional approach;
 * chlorhexidine oral care and probiotics not recommended), CDC 2007 isolation guideline (Siegel), IDSA 2018 influenza
 * guideline (Uyeki 2019), CDC seasonal-influenza infection control in healthcare settings (droplet 7 days after onset or 24 h
 * after fever and symptoms resolve, whichever is longer), vancomycin AUC monitoring consensus (Rybak 2020), ACIP 2024
 * pneumococcal conjugate vaccine for all adults ≥ 50 (Kobayashi, MMWR 2025) and the AACN Core Curriculum (Hartjes 2023).
 * Not verified in the primary text (secondary sources only): the exact hydrocortisone dose wording in the 2025 ATS guideline
 * (the 200 mg/day regimen is from CAPE COD and the SCCM 2024 update); ETT cuff pressure 20–30 cmH₂O is standard nursing
 * practice, not a SHEA 2022 recommendation; the Jones 2025 volume / issue / first page (212(1):24) come from the journal's article
 * URL and the end page from a secondary source; the SSC 2026 print volume and pages were not yet available.
 * Overlap is linked, not repeated: ABGs, O₂ ladder, HFNC / NIV / intubation → acute-respiratory-failure.html; ARDS, lung-
 * protective ventilation, proning → ards.html; breath sounds, egophony → lung-assessment.html; sepsis bundle, fluids,
 * vasopressors → ../shock/distributive.html#septic (the Sepsis lesson will replace it); empyema → the future pleural lesson.
 * The coarse-crackles quiz player reuses the Lung assessment recording (assets/audio/lung-sounds/coarse-crackles.mp3, theSimTech)
 * and its credit line from clips.json, exactly as on that page.
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from assets/site/curriculum.js (CCRN Exam Handbook
 * (Direct Care), Nov 2026, Adult CCRN Test Plan). Teaching values only (doses assume normal kidney function); fictional
 * patients. Number checks: CURB-65 for bedside patient 1 (confused, BUN 32, RR 32, SBP 86, age 72) = 5. Case MAP: 84/46 → 59;
 * 96/54 → 68; 104/58 → 73; 118/66 → 83; 122/68 → 86. Case minor criteria: confusion, RR ≥ 30, multilobar, WBC 3.1, P/F ≤ 250
 * (SpO₂ 86% on a non-rebreather), hypotension needing aggressive fluids = 6 (BUN and platelets not given).
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '5. Acute respiratory infection' }],
    end: 'Done with pneumonia?',
    next: { pre: 'Next', label: 'Respiratory list', href: '../../index.html#respiratory' },
    endLinks: [
      { label: 'Related: Acute respiratory failure (ABGs, oxygen ladder, high-flow, BiPAP, intubation)', href: 'acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: ARDS (when pneumonia floods both lungs)', href: 'ards.html', icon: 'lungs' },
      { label: 'Related: COPD and asthma (infection is the top trigger of a flare)', href: 'chronic-respiratory-conditions.html', icon: 'lungs' },
      { label: 'Related: Mechanical ventilation complications (VAP vs VAE, cuff pressure, weaning)', href: 'mechanical-ventilation-complications.html', icon: 'lungs' },
      { label: 'Related: Pleural space abnormalities (parapneumonic effusion, empyema, chest tubes)', href: 'pleural-space-abnormalities.html#effusion', icon: 'lungs' },
      { label: 'Related: Distributive shock (septic shock: fluids, norepinephrine, hour-1)', href: '../shock/distributive.html#septic', icon: 'drop' },
      { label: 'Skill: Lung assessment (coarse crackles, bronchial breath sounds, egophony)', href: 'lung-assessment.html#together', icon: 'steth' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Acute Respiratory Infection (Pneumonia)',
    lead: 'Where it was caught decides the bug. Judge how sick, culture first, treat within the hour, isolate the right way, and stop the next VAP before it starts.',
    eyebrow: 'CCRN test plan · Respiratory 5',
    format: { type: 'standard', min: 25 },
    hero: ['#0b2545', '#0f4c5c', '#1c7ed6'],
    chips: ['CAP · HAP · VAP', '1 major or ≥ 3 minor = ICU', 'Cultures, then antibiotics', 'Septic shock: abx < 1 h', 'TB = airborne + N95', 'HOB 30–45°'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: where it was caught decides the bug', sub: 'Pick a setting. Tap the bugs, the risk factors and the lobes on the X-ray.', components: ['pna'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', sub: 'Pick a patient. Tap the numbered chips to assess.', components: ['bedside'],
        links: [{ label: 'Coarse crackles, bronchial sounds, egophony (Lung assessment)', href: 'lung-assessment.html#together', ghost: true }] },
      { id: 'severity', nav: 'How sick?', title: 'How sick? What to send?', sub: 'Tick the findings: CURB-65 estimates risk, the IDSA/ATS criteria decide the ICU. Then tap the tests.', components: ['score', 'points@dx'] },
      { id: 'special', nav: 'Special bugs', title: 'Special infections and isolation', sub: 'Pick a bug, then play the isolation game.', components: ['classify@special', 'sorter'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: the first hour and the next five days', sub: 'Step through care, sort the steroid patients, then flip the drug cards.', components: ['steps', 'contra@steroid', 'meds'] },
      { id: 'prevent', nav: 'Prevent', title: 'Prevent it: VAP bundle and aspiration', sub: 'Raise the bed, set the cuff, build the bundle.', components: ['bundle', 'points@prevent'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags from the lung, the blood and the drugs. Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: severe CAP, ED to ICU', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz', 'lscredits'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    inf: 'Acute respiratory infection (e.g., pneumonia)',
    ards: 'Acute respiratory distress syndrome (ARDS)',
    arf: 'Acute respiratory failure',
    ventc: 'Mechanical ventilation complications',
    hai: 'Healthcare-associated infections',
    id: 'Infectious diseases',
    sepsis: 'Sepsis',
    shock: 'Shock states (e.g., distributive, obstructive)',
    mVent: 'mechanical ventilation',
    mNippv: 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)',
    mO2: 'oxygen therapy delivery devices',
    mPrev: 'prevention of complications related to mechanical ventilation and NIPPV',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    early: 'Early sepsis identification',
    hacq: 'Monitor and implement strategies to prevent hospital acquired infections',
    resp: 'Evaluate patient’s response to interventions',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['5. ' + TP.inf, '4. ' + TP.arf, '3. ' + TP.ards, '7. ' + TP.ventc] },
      { label: 'Multisystem', icon: 'grid', items: ['9. ' + TP.hai, '10. ' + TP.id, '16. ' + TP.sepsis, '17. ' + TP.shock] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mO2, TP.mNippv, TP.mVent, TP.mPrev, TP.meds] },
      { label: 'Nursing actions', icon: 'check', items: [TP.early, TP.hacq, TP.resp] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions. Third group: the first four are Respiratory, medications is General. "Early sepsis identification" and hospital-acquired infections are Multisystem actions. Respiratory is 12% of the exam.'
  };

  /* ---------- 1) key picture: setting → bugs, drugs, X-ray (pulm.js part 5) ---------- */
  D.pna = {
    settings: [
      { id: 'cap', label: 'CAP', sub: 'ward', sev: 'moderate', lobes: ['rll'], bronch: true, lobe: 'rll',
        when: '<b>Community-acquired</b>, not severe: started outside hospital (or &lt; 48 h after admission).',
        cxr: 'Lobar consolidation with air bronchograms: one lobe turns white.',
        bugs: [
          { label: 'S. pneumoniae', tag: '#1', text: 'Pneumococcus: sudden fever, rigors, rusty sputum, pleuritic pain, lobar consolidation. Urinary antigen can be positive.' },
          { label: 'H. influenzae', text: 'Smokers and COPD; often with <i>Moraxella</i>.' },
          { label: 'Atypicals', tag: 'Mycoplasma, Chlamydia', text: 'Younger, dry cough, headache, gradual onset; X-ray looks worse than the patient. β-lactams do not cover them: add a macrolide or doxycycline, or use a fluoroquinolone.' },
          { label: 'Viruses', tag: 'flu, COVID, RSV', text: 'Common in winter. A positive viral test does <b>not</b> rule out bacteria: inpatients with CAP still get standard antibiotics (IDSA/ATS 2019).' }
        ],
        rx: ['<b>β-lactam + macrolide</b> (e.g., ceftriaxone + azithromycin)', 'or a <b>respiratory fluoroquinolone</b> alone (levofloxacin, moxifloxacin)'],
        add: { mrsa: 'Prior MRSA in the airway: add <b>vancomycin or linezolid</b> and culture. Recent hospitalization + IV antibiotics: culture, add cover only with locally validated risk factors.', pseudo: 'Prior <i>Pseudomonas</i> in the airway: <b>anti-pseudomonal β-lactam</b> (piperacillin-tazobactam, cefepime, meropenem) and culture. Recent hospitalization + IV antibiotics: culture, cover only with locally validated risk.' } },
      { id: 'scap', label: 'Severe CAP', sub: 'ICU', sev: 'critical', lobes: ['rul', 'rll'], bronch: true, lobe: 'rul',
        when: '<b>Severe CAP</b>: 1 major or ≥ 3 minor criteria (see <a href="#severity">How sick?</a>). Often septic.',
        cxr: 'Multilobar consolidation: a minor criterion by itself.',
        bugs: [
          { label: 'S. pneumoniae', tag: '#1', text: 'Still the top bacterium in the ICU. Bacteremia and empyema are more common in severe disease.' },
          { label: 'Legionella', text: 'Water systems, hotels, cruises. High fever, diarrhea, confusion, <b>hyponatremia</b>, raised LFTs. Urinary antigen in severe CAP. Covered by the macrolide or fluoroquinolone.' },
          { label: 'S. aureus', tag: 'incl. MRSA', text: 'After influenza; necrotizing, cavitating pneumonia; hemoptysis. Gram-positive cocci in clusters on sputum Gram stain.' },
          { label: 'Gram-negatives', tag: 'Klebsiella, Pseudomonas', text: 'Alcohol use disorder, structural lung disease (bronchiectasis), recent hospital stay with IV antibiotics.' },
          { label: 'Influenza', text: 'Test when flu circulates; start <b>oseltamivir</b> without waiting for the result.' }
        ],
        rx: ['<b>β-lactam + macrolide</b> (ceftriaxone, ampicillin-sulbactam or ceftaroline + azithromycin)', 'or <b>β-lactam + respiratory fluoroquinolone</b>', 'Within <b>1 h</b> if septic shock; cultures first only if that causes no delay'],
        add: { mrsa: 'Prior MRSA in the airway, or recent hospitalization + IV antibiotics: add <b>vancomycin or linezolid</b> and culture; stop if cultures and the MRSA nasal PCR are negative.', pseudo: 'Prior <i>Pseudomonas</i>, or recent hospitalization + IV antibiotics: <b>anti-pseudomonal β-lactam</b> in place of ceftriaxone (+ macrolide or fluoroquinolone) and culture.' } },
      { id: 'hap', label: 'HAP', sub: '≥ 48 h in', sev: 'severe', lobes: ['rll', 'lll'], pattern: 'patchy', lobe: 'lll',
        when: '<b>Hospital-acquired</b>: new pneumonia ≥ 48 h after admission, not on a ventilator.',
        cxr: 'New patchy opacities, often in the lower lobes.',
        bugs: [
          { label: 'S. aureus', tag: 'MSSA / MRSA', text: 'Gram-positive cocci in clusters; MRSA is common where it is endemic.' },
          { label: 'Pseudomonas', text: 'Gram-negative rods on Gram stain; risk: prior isolation, recent IV antibiotics, structural lung disease; needs an anti-pseudomonal β-lactam.' },
          { label: 'Enterobacterales', tag: 'Klebsiella, E. coli', text: 'Gram-negative rods; ESBL in some units: follow the antibiogram.' }
        ],
        rx: ['<b>Anti-pseudomonal β-lactam</b> (piperacillin-tazobactam, cefepime, meropenem)', 'Choice follows <b>your unit\'s antibiogram</b> (IDSA/ATS 2016)'],
        add: { mrsa: 'MRSA risk (IV antibiotics in 90 days, MRSA &gt; 20% of S. aureus locally, unknown rate): add <b>vancomycin or linezolid</b>.', pseudo: 'High mortality risk or IV antibiotics in 90 days: <b>2 anti-pseudomonal drugs</b> of different classes until cultures return.' } },
      { id: 'vap', label: 'VAP', sub: '≥ 48 h tube', sev: 'critical', lobes: ['rll', 'lll', 'lul'], pattern: 'patchy', lobe: 'rll',
        when: '<b>Ventilator-associated</b>: ≥ 48 h after intubation. New infiltrate + fever, purulent secretions, rising FiO₂ / PEEP.',
        cxr: 'New or worse patchy infiltrates (hard to read on a portable film).',
        bugs: [
          { label: 'Pseudomonas', text: 'The classic VAP gram-negative; multidrug resistance rises with time on the vent.' },
          { label: 'S. aureus', tag: 'MRSA', text: 'Common in VAP; MRSA cover is standard where MRSA is endemic or the patient has risk factors.' },
          { label: 'Acinetobacter', text: 'Long ICU stays; often carbapenem-resistant: infectious diseases consult.' },
          { label: 'Enterobacterales', text: 'Klebsiella, Enterobacter, Serratia: ESBL in some ICUs.' }
        ],
        rx: ['<b>Anti-pseudomonal β-lactam</b> ± a second gram-negative drug (by antibiogram and risk)', '<b>+ MRSA cover</b> (vancomycin or linezolid) if risk or MRSA &gt; 10–20% locally', 'Tracheal aspirate culture (non-invasive is fine) <b>before</b> the first dose'],
        add: { mrsa: 'MRSA risk: <b>vancomycin (AUC-guided) or linezolid</b>.', pseudo: 'Septic shock, ARDS before VAP, ≥ 5 days in hospital, dialysis, IV antibiotics in 90 days: <b>2 anti-pseudomonal drugs</b> + MRSA cover.' } },
      { id: 'asp', label: 'Aspiration', sub: 'dependent lobes', sev: 'severe', lobes: ['rll'], lobe: 'rll',
        when: '<b>Aspiration pneumonia</b>: dysphagia (stroke), ↓ LOC, seizure, alcohol, vomiting, tube feeds. Gravity picks the lobe.',
        cxr: 'Upright: right lower lobe. Lying flat: posterior right upper lobe or superior lower lobes.',
        bugs: [
          { label: 'Usual CAP / HAP bugs', text: 'Most aspiration pneumonia is caused by the same organisms as CAP (at home) or HAP (in hospital).' },
          { label: 'Anaerobes', tag: 'only if…', text: 'Add anaerobic cover only for <b>lung abscess or empyema</b> (IDSA/ATS 2019: not routinely).' },
          { label: 'Pneumonitis', tag: 'not a bug', text: 'Chemical burn from gastric acid: sudden hypoxemia within hours of a witnessed aspiration. Suction + support; antibiotics only if it does not settle in ~48 h.' }
        ],
        rx: ['Treat as <b>CAP</b> (onset &lt; 48 h after admission) or <b>HAP</b> (≥ 48 h in hospital)', 'Abscess or empyema: β-lactam/β-lactamase inhibitor (e.g., ampicillin-sulbactam) covers anaerobes'],
        add: { mrsa: 'Same MRSA rule as CAP / HAP.', pseudo: 'Same <i>Pseudomonas</i> rule as CAP / HAP.' } }
    ],
    risks: [
      { id: 'mrsa', label: 'MRSA risk', text: 'prior respiratory isolation of MRSA; hospitalization with IV antibiotics in the last 90 days; locally validated risk factors. (Necrotizing pneumonia after influenza is a clinical clue, not a guideline criterion.)' },
      { id: 'pseudo', label: 'Pseudomonas risk', text: 'prior respiratory isolation of <i>Pseudomonas</i>; hospitalization with IV antibiotics in the last 90 days; locally validated risk factors. (Bronchiectasis is a clinical clue, not a 2019 criterion.)' }
    ],
    lobes: {
      rul: { label: 'Right upper lobe', text: 'Lobar pneumococcal pneumonia; <b>TB</b> reactivation favors the upper lobes (cavities). Aspiration while lying flat hits its posterior segment.' },
      rml: { label: 'Right middle lobe', text: 'Sits against the right heart: consolidation <b>blurs the right heart border</b> (silhouette sign). Listen at the right 4th–5th intercostal space, front.' },
      rll: { label: 'Right lower lobe', text: 'The <b>right main bronchus</b> is wider, shorter and more vertical: upright aspiration lands here. Blurs the right hemidiaphragm. Listen at the back, low.' },
      lul: { label: 'Left upper lobe + lingula', text: 'The lingula sits against the left heart: consolidation <b>blurs the left heart border</b>.' },
      lll: { label: 'Left lower lobe', text: 'Hides behind the heart on a portable film: look for a lost left hemidiaphragm. Common site for HAP and VAP.' }
    },
    note: 'Empiric regimens per IDSA/ATS 2019 (CAP) and IDSA/ATS 2016 (HAP/VAP); local antibiograms and stewardship protocols rule. The X-ray is a front view: the patient\'s right is on your left.'
  };

  /* ---------- 2) bedside: severe CAP + sepsis, aspiration after stroke, VAP day 5 ---------- */
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'ICU · Bed 7',
    bagLabel: 'IV',
    mapTarget: 65,
    teaching: 'Older adults may be <b>hypothermic</b> or just <b>confused</b>. Solid lung: <b>bronchial breath sounds</b>, <b>egophony</b> ("ee" sounds like "ay"), dull percussion.',
    extras: ['temp', 'uo', 'lact'],
    ranges: { uo: { lo: 30, critLo: 20 }, spo2: { lo: 92, critLo: 88 }, temp: { lo: 36, hi: 38, critLo: 35, critHi: 39.5 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'exam', label: 'Exam' }, { key: 'labs', label: 'Labs + imaging' }, { key: 'plan', label: 'Verdict' }],
    stages: [
      { id: 'scap', label: 'Severe CAP + sepsis', short: 'Severe CAP', sub: 'BP 86/48', sev: 'critical', tag: 'ICU',
        vitals: { hr: 118, sbp: 86, dbp: 48, spo2: 87, rr: 32, temp: 39.3, pleth: 0.5, rhythm: 'sinus', st: 0, lead: 'II', uo: 18, lact: 4.1 },
        patient: { pallor: 0.3, mottle: 0.35, sweat: 0.6, cyan: 0.3, mental: 1, neck: -0.2, urine: 0.2, conc: 0.7, edema: 0, crackles: 0.7, rr: 32, flush: 0.4, trachea: 0, airway: 'hfnc' },
        info: { story: 'Age 72, she has 3 days of cough and rigors; today confused', exam: 'Rusty sputum; RUL + RLL crackles, bronchial breath sounds, egophony; mottled knees', labs: 'Lactate 4.1; BUN 32; WBC 3.2; platelets 88; multilobar on CXR', plan: 'Severe CAP + septic shock: cultures, antibiotics &lt; 1 h, fluids, norepinephrine' } },
      { id: 'asp', label: 'Aspiration after a stroke', short: 'Aspiration', sub: 'hospital day 3', sev: 'severe', tag: 'Dysphagia',
        vitals: { hr: 104, sbp: 148, dbp: 82, spo2: 90, rr: 26, temp: 38.4, pleth: 0.8, rhythm: 'sinus', st: 0, lead: 'II', uo: 45, lact: 1.6 },
        patient: { pallor: 0.1, mottle: 0, sweat: 0.3, cyan: 0.15, mental: 1, neck: 0, urine: 0.5, conc: 0.4, edema: 0, crackles: 0.6, rr: 26, flush: 0.2, trachea: 0, airway: 'nc' },
        info: { story: 'Age 68, admitted 3 days ago with a left MCA stroke; wet voice; coughing with pills given before the swallow screen', exam: 'Coarse crackles right base; weak cough; drooling', labs: 'WBC 14.8; CXR: new RLL opacity', plan: 'Aspiration pneumonia ≥ 48 h in hospital: HAP rules (antibiogram; MRSA / <i>Pseudomonas</i> only with risk); no routine anaerobic cover. NPO, HOB up, suction, swallow evaluation' } },
      { id: 'vap', label: 'VAP: ventilator day 5', short: 'VAP', sub: 'FiO₂ ↑', sev: 'severe', tag: 'Vent',
        vitals: { hr: 112, sbp: 118, dbp: 64, spo2: 89, rr: 24, temp: 38.7, pleth: 0.7, rhythm: 'sinus', st: 0, lead: 'II', uo: 35, lact: 2.2 },
        patient: { pallor: 0.15, mottle: 0, sweat: 0.4, cyan: 0.2, mental: 2, neck: 0, urine: 0.4, conc: 0.5, edema: 0.2, crackles: 0.7, rr: 24, flush: 0.3, trachea: 0, airway: 'ett' },
        info: { story: 'Age 54, they were intubated 5 days ago after a car crash', exam: 'Thick yellow-green secretions, suctioning every hour; coarse crackles left base', labs: 'FiO₂ 0.4 → 0.6, PEEP 5 → 10; WBC 16.4; new LLL infiltrate', plan: 'Suspected VAP: tracheal aspirate culture, then broad cover per antibiogram' } }
    ],
    hotspots: [
      { id: 'mental', x: 150, y: 70, ax: 194, ay: 130, icon: 'brain', title: 'Mental status', short: 'Mentation',
        look: ['New confusion may be the ONLY sign in older adults', 'CURB-65 and the severe-CAP minor criteria both count confusion', 'Sedated on the vent: watch for agitation, ventilator dyssynchrony'],
        now: ['Confused, oriented to name only', 'Drowsy, right-sided weakness (stroke)', 'RASS −2 on light sedation'] },
      { id: 'airway', x: 300, y: 64, ax: 206, ay: 152, icon: 'airway', title: 'Sputum + secretions', short: 'Sputum',
        look: ['More, thicker, purulent = worse. Color does not name the bug (rusty fits pneumococcus; foul, putrid = anaerobes / abscess)', 'Wet, gurgly voice and cough with swallowing = aspiration', 'Vent: more suctioning, thicker, purulent = VAP clue'],
        now: ['Rusty sputum', 'Wet voice; drooling; cough with sips', 'Purulent, every hour'] },
      { id: 'temp', x: 96, y: 112, ax: 188, ay: 120, icon: 'thermo', title: 'Temperature + skin', short: 'Temp',
        look: ['Fever or <b>hypothermia (&lt; 36 °C)</b>: hypothermia is a severe-CAP minor criterion', 'Older and immunocompromised adults may stay afebrile', 'Mottled knees, slow cap refill = shock'],
        now: ['39.3 °C, rigors; mottled knees', '38.4 °C', '38.7 °C'] },
      { id: 'lungs', x: 396, y: 124, ax: 286, ay: 200, icon: 'lungs', title: 'Breathing + breath sounds', short: 'Lungs',
        look: ['RR ≥ 30 = CURB-65 point and a severe-CAP minor criterion', 'Consolidation: <b>bronchial breath sounds</b>, <b>egophony</b>, dull percussion, ↑ fremitus', 'Crackles (coarse with secretions); diminished + dull at a base = effusion?'],
        now: ['RR 32; RUL + RLL bronchial sounds, egophony', 'RR 26; coarse crackles right base', 'Coarse crackles left base; peak pressure ↑'] },
      { id: 'spo2', x: 500, y: 52, icon: 'pulse', title: 'SpO₂ + oxygen need', short: 'SpO₂',
        look: ['Rising O₂ need = worsening; P/F ≤ 250 = severe-CAP minor criterion', 'On the vent: FiO₂ or PEEP up for ≥ 2 days = ventilator-associated condition', 'Escalation (HFNC, NIV, intubation): <a href="acute-respiratory-failure.html#fix">Acute respiratory failure</a>'],
        now: ['87% on high-flow 50 L/min, FiO₂ 0.6', '90% on 2 L nasal cannula', '89% on FiO₂ 0.6, PEEP 10'] },
      { id: 'labs', x: 580, y: 52, icon: 'flask', title: 'Labs + cultures', short: 'Labs',
        look: ['Blood cultures ×2 + sputum / tracheal aspirate <b>before</b> antibiotics (no delay)', 'Lactate, CBC (WBC &lt; 4,000 and platelets &lt; 100,000 are minor criteria), BUN', 'Severe CAP: pneumococcal + Legionella urinary antigens; flu / COVID PCR'],
        now: ['Lactate 4.1; WBC 3.2; platelets 88', 'WBC 14.8; lactate 1.6', 'WBC 16.4; aspirate: gram-negative rods'] },
      { id: 'uo', x: 120, y: 330, icon: 'kidney', title: 'Urine + perfusion', short: 'Urine',
        look: ['UO &lt; 0.5 mL/kg/h, lactate ≥ 2 = hypoperfusion: think sepsis', 'BUN ≥ 20 mg/dL (CURB-65: &gt; 19) = dehydration, severity'],
        now: ['18 mL/h', '45 mL/h', '35 mL/h'] }
    ]
  };

  /* hear it: coarse crackles in a quiz question (LungSoundsUI; same recording and credit as the Lung assessment page) */
  D.lsAudio = { base: '../../assets/audio/lung-sounds/' };
  D.lscredits = {
    title: 'Sound credits',
    intro: 'The coarse-crackles recording on this page is the one on the <a href="lung-assessment.html">Lung assessment</a> page (theSimTech Clinical Audio Database; the source does not state how each clip was made). It is not synthesized. ICU Training is free, has no ads and is non-commercial: the recording is used for non-commercial educational use only.',
    items: [{ clip: 'coarse-crackles', name: 'Coarse crackles' }],
    onlyUsed: true
  };

  /* ---------- 3) how sick? (PulmUI score, with the part 5 result / badge extension) ---------- */
  var SEVERE = { sev: 'critical', label: 'Severe CAP: ICU', text: 'Meets the IDSA/ATS definition of severe CAP: admit to the <b>ICU</b> (or high-acuity unit). Cultures + urinary antigens, broader empiric therapy, consider hydrocortisone (not for influenza).' };
  D.score = {
    start: 'curb',
    tabs: [
      { id: 'curb', label: 'CURB-65', sub: 'risk', icon: 'calc',
        title: 'CURB-65: 1 point each',
        use: 'Estimates 30-day mortality (the 2019 guideline prefers the PSI). Not built to choose the ICU.',
        items: [
          { id: 'c', label: 'Confusion', sub: 'new', pts: 1 },
          { id: 'u', label: 'Urea: BUN > 19 mg/dL', sub: '> 7 mmol/L', pts: 1 },
          { id: 'r', label: 'RR ≥ 30/min', pts: 1 },
          { id: 'b', label: 'BP: SBP < 90 or DBP ≤ 60', pts: 1 },
          { id: 'a', label: 'Age ≥ 65', pts: 1 }
        ],
        bands: [
          { max: 2, sev: 'normal', label: '0–1: low risk', text: 'Often outpatient if the bedside picture, oxygen and social situation allow.' },
          { max: 3, sev: 'moderate', label: '2: moderate', text: 'Admit (or a short, supervised stay).' },
          { sev: 'critical', label: '3–5: high risk', text: 'Admit; at <b>4–5</b> think ICU. Then check the IDSA/ATS criteria.' }
        ],
        presets: [{ label: 'Patient 1 (bedside)', on: ['c', 'u', 'r', 'b', 'a'] }, { label: '45, RR 22, alert', on: [] }] },
      { id: 'idsa', label: 'Severe CAP', sub: 'IDSA/ATS', icon: 'warn', unit: 'minor criteria',
        title: 'Severe CAP: 1 major OR ≥ 3 minor',
        items: [
          { id: 'mv', label: 'Needs invasive mechanical ventilation', pts: 0, badge: 'Major' },
          { id: 'ss', label: 'Septic shock needing vasopressors', pts: 0, badge: 'Major' },
          { id: 'rr', label: 'RR ≥ 30/min', pts: 1, badge: 'Minor' },
          { id: 'pf', label: 'P/F ratio ≤ 250', pts: 1, badge: 'Minor' },
          { id: 'ml', label: 'Multilobar infiltrates', pts: 1, badge: 'Minor' },
          { id: 'cf', label: 'Confusion / disorientation', pts: 1, badge: 'Minor' },
          { id: 'bun', label: 'BUN ≥ 20 mg/dL', pts: 1, badge: 'Minor' },
          { id: 'wbc', label: 'WBC < 4,000/mm³', pts: 1, badge: 'Minor' },
          { id: 'plt', label: 'Platelets < 100,000/mm³', pts: 1, badge: 'Minor' },
          { id: 'hypo', label: 'Core temperature < 36 °C', pts: 1, badge: 'Minor' },
          { id: 'hbp', label: 'Hypotension needing aggressive fluids', pts: 1, badge: 'Minor' }
        ],
        totalText: function (on, t) { return (on.mv || on.ss ? (on.mv && on.ss ? '2 major · ' : '1 major · ') : '') + t; },
        result: function (on, t) {
          if (on.mv || on.ss) return SEVERE;
          if (t >= 3) return SEVERE;
          if (t >= 1) return { sev: 'moderate', label: 'Not severe yet: watch', text: t + ' minor criteri' + (t > 1 ? 'a' : 'on') + '. Not severe by definition, but trending matters: reassess RR, O₂ need, BP and mentation often.' };
          return { sev: 'normal', label: 'Not severe', text: 'No criteria. Ward care if CURB-65 / PSI and the bedside picture agree.' };
        },
        presets: [{ label: 'Patient 1 (bedside)', on: ['ss', 'rr', 'pf', 'ml', 'cf', 'bun', 'wbc', 'plt'] }, { label: 'RR 32, confused, BUN 26', on: ['rr', 'cf', 'bun'] }],
        bands: [{ sev: 'normal', label: '', text: '' }] }
    ],
    note: '<b>qSOFA</b> (RR ≥ 22, altered mentation, SBP ≤ 100) is not recommended alone for sepsis screening: screen with NEWS / NEWS2, MEWS or SIRS (Surviving Sepsis 2026). It is not a pneumonia score. Sepsis screening: <a href="../shock/distributive.html#septic">Distributive shock</a>.'
  };

  /* ---------- 4) diagnose (tiles) ---------- */
  D.dx = { items: [
    { icon: 'blood', sev: 'critical', label: 'Cultures first', text: 'Blood ×2 + sputum / tracheal aspirate <b>before</b> antibiotics in severe CAP, HAP / VAP, or MRSA / <i>Pseudomonas</i> risk. Septic shock: antibiotics still within <b>1 h</b>; never wait for a sputum.' },
    { icon: 'flask', sev: 'severe', label: 'Antigens · viral PCR', text: 'Severe CAP: <b>pneumococcal + Legionella</b> urinary antigens (stay positive after antibiotics). Flu / COVID / RSV <b>PCR</b> when they circulate; a positive flu test does not stop CAP antibiotics (IDSA/ATS 2019).' },
    { icon: 'gauge', sev: 'info', label: 'Procalcitonin', text: 'IDSA/ATS 2019: <b>do not</b> use it to decide whether to <b>start</b> antibiotics in CAP. It can help decide when to <b>stop</b>.' },
    { icon: 'xray', sev: 'info', label: 'CXR · CT · ultrasound', text: 'CXR confirms an infiltrate (can lag with dehydration or neutropenia). CT if unclear. <b>Lung ultrasound</b> is acceptable where there is expertise (ATS 2025).' }
  ] };

  /* ---------- 5) special infections (CardioUI classify; pictures: pulm.js vis 'pna') ---------- */
  D.special = {
    sets: [
      { id: 'bugs', label: 'Special infections', sub: 'clues, test, treat, isolate', cols: 3, colsSm: 3, compareLabel: 'Compare all',
        rows: [{ key: 'clue', label: 'Clues' }, { key: 'test', label: 'Test' }, { key: 'treat', label: 'Treat' }, { key: 'iso', label: 'Isolation' }],
        items: [
          { id: 'flu', label: 'Influenza', short: 'Influenza', sub: 'season', sev: 'severe', vis: { type: 'pna', lobes: ['rll', 'lll', 'rul', 'lul'], pattern: 'patchy' },
            text: 'Sudden fever, myalgia, cough. Watch for bacterial superinfection (S. aureus) days later.',
            rows: { clue: 'Abrupt fever, aches, cough in flu season; can trigger MI, myocarditis', test: 'Rapid NAAT / PCR', treat: '<b>Oseltamivir ASAP</b> in every hospitalized patient, even &gt; 48 h after onset; no steroids for flu pneumonia', iso: '<b>Droplet</b> (surgical mask) + standard' } },
          { id: 'covid', label: 'COVID-19', short: 'COVID-19', sub: 'SARS-CoV-2', sev: 'severe', vis: { type: 'pna', lobes: ['rll', 'lll'], pattern: 'ggo' },
            text: 'Bilateral, peripheral ground-glass; silent hypoxemia. Current local protocols for antivirals and immunomodulators.',
            rows: { clue: 'Hypoxemia out of proportion to distress; loss of smell / taste', test: 'PCR / antigen', treat: 'Supplemental O₂ → HFNC / prone positioning per protocol; dexamethasone when on O₂; antivirals / immunomodulators per current guidance', iso: 'CDC: <b>N95</b> + gown, gloves, eye protection; airborne room for aerosol-generating procedures' } },
          { id: 'leg', label: 'Legionella', short: 'Legionella', sub: 'water', sev: 'severe', vis: { type: 'pna', lobes: ['rll', 'rml'], bronch: true },
            text: 'From water systems, not from people.',
            rows: { clue: 'High fever, relative bradycardia, diarrhea, confusion, <b>Na &lt; 130</b>, ↑ LFTs', test: 'Urinary antigen (serogroup 1) + Legionella PCR / culture', treat: '<b>Azithromycin or levofloxacin</b> (β-lactams do not work)', iso: '<b>Standard</b>: not person-to-person' } },
          { id: 'tb', label: 'Tuberculosis', short: 'TB', sub: 'airborne', sev: 'critical', vis: { type: 'pna', lobes: ['rul'], pattern: 'cavity' },
            text: 'Think of it, mask it, isolate it, before the work-up.',
            rows: { clue: 'Weeks of cough, night sweats, weight loss, hemoptysis; HIV, homelessness, prison, endemic country', test: '3 sputum AFB smears + NAAT (8–24 h apart, one early morning)', treat: 'RIPE (rifampin, isoniazid, pyrazinamide, ethambutol) per public health', iso: '<b>Airborne</b>: negative-pressure room (AIIR), door closed, fit-tested <b>N95</b>; patient wears a surgical mask to transport' } },
          { id: 'pjp', label: 'PJP', short: 'PJP', sub: 'immunocompromised', sev: 'severe', vis: { type: 'pna', lobes: [], pattern: 'ggo' },
            text: '<i>Pneumocystis jirovecii</i>: HIV with CD4 &lt; 200, transplant, chemotherapy, long-term steroids.',
            rows: { clue: 'Subacute dyspnea, dry cough, desaturation on walking; bilateral haze; ↑ LDH', test: 'Induced sputum / BAL PCR; β-D-glucan', treat: '<b>TMP-SMX</b>; add prednisone if PaO₂ &lt; 70 (HIV)', iso: '<b>Standard</b> (avoid rooming with other immunocompromised patients)' } },
          { id: 'asp', label: 'Aspiration', short: 'Aspiration', sub: 'pneumonitis vs pneumonia', sev: 'moderate', vis: { type: 'pna', lobes: ['rll'] },
            text: 'Two different problems: a chemical burn vs an infection.',
            rows: { clue: '<b>Pneumonitis</b>: witnessed vomit → hypoxemia within hours. <b>Pneumonia</b>: dysphagia, fever over days', test: 'CXR (dependent lobes); cultures if fever persists', treat: 'Pneumonitis: suction, O₂, <b>no routine antibiotics</b> or steroids. Pneumonia: CAP / HAP regimen; no routine anaerobic cover', iso: '<b>Standard</b>' } }
        ] }
    ],
    note: 'Influenza: IDSA 2018 (Uyeki 2019); flu droplet duration: CDC seasonal-influenza guidance for healthcare settings. Isolation: CDC 2007 guideline (Siegel) and CDC SARS-CoV-2 infection-control guidance for healthcare settings. COVID-19 therapy changes often: follow your current institutional protocol.'
  };

  /* isolation game (pulm.js part 5 sorter) */
  D.sorter = {
    title: 'Isolation sorter',
    prompt: 'Which precautions does each patient need on top of hand hygiene? Tap a bin.',
    sheet: 'Cheat sheet: PPE and room',
    bins: [
      { id: 'std', label: 'Standard', sub: 'everyone', icon: 'hand', sev: 'normal', ppe: 'Hand hygiene; gloves, gown, mask or eye protection if splashes are likely.', room: 'Any room.' },
      { id: 'contact', label: 'Contact', sub: 'gown + gloves', icon: 'shield', sev: 'moderate', ppe: 'Gown + gloves on entry; dedicated equipment (stethoscope, cuff).', room: 'Single room or cohort. C. diff: <b>soap and water</b> (alcohol does not kill spores).' },
      { id: 'droplet', label: 'Droplet', sub: 'surgical mask', icon: 'mask', sev: 'severe', ppe: '<b>Surgical mask</b> on entry (big droplets travel ~3–6 ft).', room: 'Single room; door may stay open. Patient wears a mask to transport.' },
      { id: 'air', label: 'Airborne', sub: 'N95 + AIIR', icon: 'door', sev: 'critical', ppe: 'Fit-tested <b>N95</b> or PAPR.', room: '<b>Negative-pressure</b> airborne infection isolation room (AIIR), door closed. Surgical mask on the patient to transport.' }
    ],
    items: [
      { label: 'Suspected pulmonary TB', sub: 'cough 6 weeks, upper-lobe cavity', bin: 'air', why: 'Droplet nuclei hang in the air: AIIR + N95 until 3 negative AFB smears (or TB is ruled out).' },
      { label: 'Influenza A pneumonia', bin: 'droplet', why: 'Droplet + standard for 7 days after onset or until 24 h after fever and symptoms resolve, whichever is longer (CDC seasonal-influenza guidance for healthcare settings).' },
      { label: 'Pneumococcal pneumonia', bin: 'std', why: 'Not spread by casual contact in adults: standard precautions.' },
      { label: 'Legionella pneumonia', bin: 'std', why: 'Caught from water, not from people: standard precautions.' },
      { label: 'MRSA in the sputum', sub: 'VAP', bin: 'contact', why: 'Contact precautions for multidrug-resistant organisms (per facility policy).' },
      { label: 'C. diff diarrhea on day 6 of antibiotics', bin: 'contact', why: 'Contact (+ soap-and-water hand washing: alcohol gel does not kill the spores). Many hospitals call it "contact plus" or "enteric".' },
      { label: 'Pertussis', sub: 'whooping cough', bin: 'droplet', why: 'Droplet until 5 days of effective antibiotics.' },
      { label: 'Disseminated shingles or chickenpox', bin: ['air'], why: 'Varicella: <b>airborne + contact</b> until all lesions crust (airborne is the stricter bin).' },
      { label: 'PJP pneumonia', sub: 'HIV, CD4 80', bin: 'std', why: 'Standard; do not room with other immunocompromised patients.' },
      { label: 'Measles', bin: 'air', why: 'Airborne: AIIR + N95 (immune staff preferred).' }
    ]
  };

  /* ---------- 6) fix it ---------- */
  D.fix = { steps: [
    { icon: 'clock', title: 'Hour 1: cultures → antibiotics', bullets: ['Blood cultures ×2 + sputum / tracheal aspirate, then the <b>first dose</b>', 'Possible septic shock or probable sepsis: antibiotics <b>within 1 h</b> (Surviving Sepsis 2026)', 'Do not wait for CT, a sputum sample or a procalcitonin'],
      warn: 'A culture that delays the antibiotic in septic shock is the wrong order of priorities.' },
    { icon: 'lungs', title: 'Oxygen and escalation', bullets: ['O₂ to SpO₂ 92–96% (88–92% if CO₂ retainer)', 'Worsening on nasal O₂: <b>high-flow nasal cannula</b>; BiPAP for hypercapnia; intubate when failing', 'Full ladder, ROX, RSI: <a href="acute-respiratory-failure.html#fix">Acute respiratory failure</a>. Bilateral + P/F ≤ 300: <a href="ards.html">ARDS</a>'] },
    { icon: 'drop', title: 'Perfusion: fluids, pressors', bullets: ['Hypoperfusion or septic shock: crystalloid <b>≥ 30 mL/kg</b> in the first 3 h, reassessing often (Surviving Sepsis 2026)', '<b>Norepinephrine</b> for MAP ≥ 65; arterial line', 'Hour-1 bundle and pressors: <a href="../shock/distributive.html#septic">Distributive shock</a>'] },
    { icon: 'syringe', title: 'Steroids in severe CAP', bullets: ['Severe CAP (not influenza): <b>hydrocortisone 200 mg/day IV</b> started within 24 h (SCCM 2024; ATS 2025)', 'CAPE COD: infusion for 4 days; improving → taper to <b>8 days</b> total, otherwise to day 7, then taper to <b>14 days</b> total', '<b>Not</b> in non-severe CAP or influenza; glucose q4–6h'] },
    { icon: 'search', title: 'De-escalate and stop', bullets: ['48–72 h: read the cultures, <b>narrow</b> to the bug; negative MRSA nasal PCR → stop vancomycin', 'IV → oral when stable and eating', 'Non-severe CAP: as short as <b>3 days</b> once clinically stable (ATS 2025; IDSA 2019 said ≥ 5). Severe CAP: <b>≥ 5 days</b> and stable. HAP / VAP: <b>7 days</b>'] },
    { icon: 'bed', title: 'Supportive care', bullets: ['HOB ≥ 30°, cough + deep breathing, incentive spirometry, early mobility', 'Suction as needed (not on a schedule); humidify', 'VTE prophylaxis, glucose control, nutrition; reassess daily'] }
  ] };

  /* steroids: go or no-go? (CardioUI contra) */
  D.steroid = {
    title: 'Hydrocortisone: who should NOT get it?',
    prompt: 'Tap each patient who should NOT get hydrocortisone for pneumonia. Then Check.',
    labels: { abs: 'No steroid', rel: 'Caution', no: 'Steroid fits' },
    items: [
      { text: 'Influenza A pneumonia on high-flow', kind: 'abs', why: 'Influenza was excluded from CAPE COD and the 2025 ATS recommendation; steroids are linked to worse outcomes in flu.' },
      { text: 'Pneumococcal CAP on the ward, RR 22, room air', kind: 'abs', why: 'Non-severe CAP: the 2025 ATS guideline recommends against systemic steroids.' },
      { text: 'Severe CAP, intubated, no vasopressor, day 1 in the ICU', kind: 'no', why: 'Severe CAP, not influenza: hydrocortisone 200 mg/day started within 24 h (CAPE COD population; SCCM 2024; ATS 2025).' },
      { text: 'Septic shock from CAP, norepinephrine rising', kind: 'no', why: 'Corticosteroids are suggested for septic shock (Surviving Sepsis 2026) and recommended for severe CAP (SCCM 2024). SSC 2021 example trigger: norepinephrine ≥ 0.25 mcg/kg/min for ≥ 4 h. CAPE COD itself excluded patients on vasopressors.' }
    ]
  };

  D.meds = {
    labels: { give: 'Give', hold: 'Hold if / report', tap: 'Tap a card to flip', all: 'All' },
    groups: [{ id: 'cap', label: 'CAP' }, { id: 'fq', label: 'FQ · Pseudomonas' }, { id: 'hap', label: 'MRSA' }, { id: 'other', label: 'Flu · steroid' }],
    start: 'cap',
    items: [
      { id: 'ctx', group: 'cap', name: 'Ceftriaxone', icon: 'syringe', tag: 'β-lactam', dose: '1–2 g IV every 24 h (2 g in severe CAP)',
        give: ['Backbone of inpatient CAP; with azithromycin or doxycycline', 'Cultures drawn first (no delay)'],
        hold: ['Anaphylaxis to a cephalosporin; clarify any "penicillin allergy" (most are not true allergy)', 'New watery diarrhea: C. diff test'] },
      { id: 'azi', group: 'cap', name: 'Azithromycin', icon: 'pill', tag: 'macrolide: atypicals', dose: '500 mg IV / PO daily (often 3–5 days)',
        give: ['Covers Mycoplasma, Chlamydia, <b>Legionella</b>', 'Baseline QTc, K, Mg'],
        hold: ['QTc &gt; 500 ms or other QT-prolonging drugs: report', 'Hepatotoxicity; infuse IV over ≥ 1 h (phlebitis)'] },
      { id: 'levo', group: 'fq', name: 'Levofloxacin', icon: 'pill', tag: 'respiratory FQ', dose: '750 mg IV / PO daily',
        give: ['β-lactam allergy, or with a β-lactam in severe CAP', 'Separate oral doses from Mg / Al / Ca / Fe by 2 h'],
        hold: ['<b>QT</b> prolongation; <b>tendon pain</b> (age &gt; 60, steroids, transplant: risk ↑)', '<b>Glucose</b> highs and lows (diabetics, elderly); delirium, seizures', 'Myasthenia gravis (can worsen); aortic aneurysm risk'] },
      { id: 'pt', group: 'fq', name: 'Piperacillin-tazobactam', icon: 'syringe', tag: 'anti-pseudomonal', dose: '4.5 g IV every 6 h (extended infusion per protocol)',
        give: ['HAP / VAP, aspiration with abscess; covers Pseudomonas + anaerobes', 'Penicillin allergy history first'],
        hold: ['Rising creatinine with <b>vancomycin</b> (combination AKI risk): report', 'Rash, anaphylaxis; low K; C. diff'] },
      { id: 'cef', group: 'fq', name: 'Cefepime', icon: 'syringe', tag: 'anti-pseudomonal', dose: '2 g IV every 8 h (renal dosing)',
        give: ['HAP / VAP, Pseudomonas risk'],
        hold: ['<b>Neurotoxicity</b>: confusion, myoclonus, seizures (nonconvulsive status), mostly with kidney failure: report, check the dose'] },
      { id: 'vanc', group: 'hap', name: 'Vancomycin', icon: 'syringe', tag: 'MRSA', dose: 'Load 20–35 mg/kg IV; then <b>AUC-guided</b> (400–600) dosing by pharmacy (troughs alone no longer advised)',
        give: ['MRSA risk; stop if MRSA nasal PCR and cultures are negative', 'Infuse ≥ 60 min (≤ 1 g/h); levels as ordered'],
        hold: ['<b>AKI</b>: creatinine ↑, UO ↓ (worse with pip-tazo, contrast, other nephrotoxins)', 'Flushing / itching of face and neck (vancomycin infusion reaction): slow the rate, antihistamine per order', 'Ototoxicity'] },
      { id: 'lzd', group: 'hap', name: 'Linezolid', icon: 'pill', tag: 'MRSA', dose: '600 mg IV / PO every 12 h',
        give: ['MRSA pneumonia; no kidney dosing; good lung penetration'],
        hold: ['<b>Serotonin syndrome</b> with SSRIs, SNRIs, MAOIs, fentanyl, methylene blue', '<b>Thrombocytopenia</b> (weekly CBC, worse after 2 weeks); lactic acidosis', 'Tyramine-rich foods (MAO inhibition)'] },
      { id: 'osel', group: 'other', name: 'Oseltamivir', icon: 'pill', tag: 'influenza', dose: '75 mg PO / NG twice daily × 5 days (renal dosing)',
        give: ['<b>Every hospitalized patient</b> with suspected or confirmed flu, <b>as soon as possible</b>, even &gt; 48 h after onset', 'Do not wait for the test result'],
        hold: ['Adjust for kidney function; nausea (give with food)', 'Rare delirium or behavior change: report'] },
      { id: 'hc', group: 'other', name: 'Hydrocortisone', icon: 'syringe', tag: 'severe CAP', dose: '200 mg/day IV (CAPE COD: continuous infusion) for 4 days; improving: taper to 8 days total, otherwise to day 7, then taper to 14 days total. Septic shock: 50 mg every 6 h or 200 mg/day per order',
        give: ['Severe CAP within 24 h of ICU admission (not influenza)', 'Glucose every 4–6 h'],
        hold: ['Influenza pneumonia; non-severe CAP', 'Report GI bleeding, hyperglycemia, delirium, new infection'] }
    ]
  };

  /* ---------- 7) prevent: VAP bundle (pulm.js part 5) + aspiration and vaccines ---------- */
  D.bundle = {
    hob: { start: 10, lo: 30, hi: 45, texts: { low: 'Too flat: secretions and refluxed gastric contents run into the airway. Aim for <b>30–45°</b> unless contraindicated.', ok: '<b>30–45°</b>: in target.', high: 'Higher than needed: sacral pressure and sliding. 30–45° is the target.' } },
    cuff: { start: 14, lo: 20, hi: 30, texts: { low: 'Cuff too soft: pooled secretions <b>leak past</b> into the lungs. Aim for <b>20–30 cmH₂O</b>.', ok: 'Cuff <b>20–30 cmH₂O</b>: sealed without crushing the tracheal wall.', high: 'Cuff too hard: <b>tracheal ischemia</b> (mucosal blood flow is cut above ~30 cmH₂O).' } },
    items: [
      { id: 'sat', label: 'Daily sedation interruption + SBT', sub: 'paired, every day', icon: 'brain', ok: true, show: 'sat', why: 'Less sedation and daily awakening + breathing trials get the tube out sooner (SHEA 2022 essential practice).' },
      { id: 'brush', label: 'Toothbrushing oral care', sub: 'without chlorhexidine', icon: 'brush', ok: true, show: 'brush', why: 'Daily toothbrushing is an essential practice; plaque harbors the bugs that cause VAP.' },
      { id: 'mob', label: 'Early mobility', sub: 'sit up, stand, walk', icon: 'user', ok: true, show: 'mob', why: 'Early exercise and mobilization shorten ventilation (essential practice).' },
      { id: 'sss', label: 'Subglottic suction ETT', sub: 'if > 48–72 h expected', icon: 'tube', ok: true, show: 'sss', why: 'A port above the cuff drains pooled secretions (an additional approach in SHEA 2022).' },
      { id: 'circ', label: 'Circuit change only if soiled', sub: 'or malfunctioning', icon: 'refresh', ok: true, why: 'Opening the circuit does not prevent VAP and adds contamination risk.' },
      { id: 'avoid', label: 'Avoid intubation when safe', sub: 'HFNC / NIV first', icon: 'mask', ok: true, why: 'No tube, no VAP: high-flow or NIV when appropriate (essential practice).' },
      { id: 'chx', label: 'Chlorhexidine mouth rinse', sub: 'every 12 h', icon: 'drop', ok: false, why: 'No longer recommended (SHEA 2022): no VAP benefit in non-cardiac-surgery patients and a possible mortality signal.' },
      { id: 'q48', label: 'Change the vent circuit every 48 h', icon: 'clock', ok: false, why: 'Routine changes do not lower VAP; change only if soiled or malfunctioning.' },
      { id: 'prob', label: 'Probiotics', icon: 'pill', ok: false, why: 'Not recommended for VAP prevention (SHEA 2022).' }
    ],
    note: 'Bundle: SHEA/IDSA/APIC 2022. Cuff 20–30 cmH₂O (check every shift) is standard practice, not a SHEA item. The risk bar is a teaching aid.'
  };
  D.prevent = { items: [
    { icon: 'gi', sev: 'severe', label: 'Stroke: swallow first', text: '<b>NPO</b> (pills too) until a bedside <b>swallow screen</b> is passed; a failed screen → speech-language pathology. HOB up for meals and 30 min after.' },
    { icon: 'bed', sev: 'moderate', label: 'Tube feeds · ↓ LOC', text: 'HOB ≥ 30°, check tube position per protocol, hold feeds before lying flat; side-lying if vomiting.' },
    { icon: 'shield', sev: 'normal', label: 'Vaccines', text: 'Yearly <b>influenza</b> vaccine; <b>pneumococcal conjugate</b> vaccine for all adults ≥ 50 and younger adults at risk (ACIP 2024); COVID-19 and RSV per the current CDC schedule.' }
  ] };

  /* ---------- 8) watch for (redflags) ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'lung', label: 'In the chest' }, { id: 'sys', label: 'Whole body' }, { id: 'drug', label: 'From the drugs' }],
    items: [
      { group: 'lung', icon: 'lungs', label: 'Effusion · empyema', when: 'Fever persists day 3–5', sev: 'severe',
        signs: ['Dull, diminished base; pleuritic pain; fever despite antibiotics', 'Ultrasound / CT: fluid, loculations'],
        do: ['Report: diagnostic thoracentesis (pH &lt; 7.2, pus = drain)', 'Chest tube, possibly fibrinolytics or surgery'] },
      { group: 'lung', icon: 'search', label: 'Lung abscess · necrosis', when: 'Aspiration, MRSA', sev: 'severe',
        signs: ['Foul, putrid sputum; cavity with an air-fluid level', 'Hemoptysis'],
        do: ['Report; anaerobic cover (β-lactam/β-lactamase inhibitor)', 'Hemoptysis: bleeding side down, suction, airway'] },
      { group: 'lung', icon: 'warn', label: 'ARDS', when: 'Within 1 week', sev: 'critical',
        signs: ['Bilateral infiltrates, P/F ≤ 300 on PEEP', 'Rising FiO₂, stiff lungs'],
        do: ['6 mL/kg PBW, plateau ≤ 30, PEEP; prone if P/F &lt; 150: <a href="ards.html">ARDS</a>'] },
      { group: 'sys', icon: 'drop', label: 'Septic shock', when: 'Any time', sev: 'critical',
        signs: ['MAP &lt; 65 despite fluids, lactate &gt; 2', 'Mottling, UO ↓, confusion'],
        do: ['Fluids, norepinephrine, antibiotics &lt; 1 h: <a href="../shock/distributive.html#septic">Distributive shock</a>'] },
      { group: 'sys', icon: 'heart', label: 'Heart events', when: 'First 30 days', sev: 'severe',
        signs: ['New AF, troponin rise, HF; chest pain'],
        do: ['12-lead, troponin; report. Pneumonia (and flu) triggers MI'] },
      { group: 'drug', icon: 'gi', label: 'C. diff', when: 'Days to weeks after', sev: 'severe',
        signs: ['≥ 3 watery stools in 24 h, cramping, fever, WBC ↑'],
        do: ['Contact precautions + soap and water', 'Send C. diff test; stop unneeded antibiotics; oral vancomycin or fidaxomicin per order'] },
      { group: 'drug', icon: 'kidney', label: 'Vancomycin AKI', when: 'Day 3–7', sev: 'severe',
        signs: ['Creatinine ↑ ≥ 0.3 mg/dL, UO ↓', 'Worse with pip-tazo, contrast, NSAIDs'],
        do: ['Report; pharmacy re-doses by AUC', 'Stop vanc if MRSA PCR and cultures are negative'] },
      { group: 'drug', icon: 'ecg', label: 'QT · tendons · glucose', when: 'Macrolide, FQ', sev: 'moderate',
        signs: ['QTc &gt; 500 ms, PVCs; Achilles pain; glucose swings'],
        do: ['Hold and report; K and Mg; rest the tendon'] }
    ]
  };

  /* ---------- 9) mini case: severe CAP ---------- */
  D.case = {
    title: 'Ms. R, 66: "She\'s not making sense"',
    intro: 'COPD, diabetes. 4 days of cough and fever. In the ED: confused, rigors, <b>rusty sputum</b>, right-sided bronchial breath sounds and egophony. Temp 39.4 °C. CXR: RUL + RLL consolidation.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'rr', label: 'RR', unit: '/min' }, { key: 'temp', label: 'Temp', unit: '°C' }],
    ranges: { temp: { lo: 36, hi: 38, critLo: 35, critHi: 39 } },
    start: { hr: 124, sbp: 84, dbp: 46, spo2: 88, rr: 32, temp: 39.4 },
    steps: [
      { label: 'Hour 1', cue: 'BP <b>84/46</b> (MAP 59), lactate <b>4.2</b>, WBC 3.1. Two IV lines in. No antibiotics yet.',
        options: [
          { text: 'Blood cultures ×2 + sputum, then ceftriaxone + azithromycin now', ok: true, why: 'Possible septic shock: cultures only if they don\'t delay the drug, then a β-lactam + macrolide within 1 h.' },
          { text: 'CT chest first to confirm the diagnosis', why: 'The X-ray and exam already show pneumonia. A scan must not delay antibiotics in septic shock.' },
          { text: 'Wait for the sputum Gram stain to pick the drug', why: 'Empiric therapy starts now; the stain and cultures guide de-escalation later.' },
          { text: 'Send procalcitonin and treat if it is high', why: 'Procalcitonin should not decide whether to start antibiotics in CAP (IDSA/ATS 2019).' }
        ],
        after: { hr: 122 } },
      { label: 'Perfusion', cue: 'Antibiotics running. MAP still 59, mottled knees, UO 15 mL/h. Lungs: no new crackles.',
        options: [
          { text: '30 mL/kg crystalloid, then norepinephrine if MAP stays < 65', ok: true, why: 'Sepsis-induced hypoperfusion: fluid first, reassess after each bolus, norepinephrine for MAP ≥ 65.' },
          { text: 'No fluid: pneumonia means the lungs are wet', why: 'Consolidation is pus, not overload. She is in shock: give fluid and reassess oxygenation.' },
          { text: 'Dopamine as the first vasopressor', why: 'Norepinephrine is first line: fewer dysrhythmias than dopamine.' },
          { text: 'Hydrocortisone 100 mg IV push now', why: 'Steroids do not replace fluid and a vasopressor; the steroid decision comes once she is in the ICU.' }
        ],
        vitals: { hr: 120 },
        after: { hr: 110, sbp: 96, dbp: 54 } },
      { label: 'Breathing', cue: 'In the ICU on norepinephrine 0.1 mcg/kg/min. SpO₂ <b>86%</b> on a non-rebreather, RR 34, talking in phrases, alert.',
        options: [
          { text: 'High-flow nasal cannula 50–60 L/min, FiO₂ 1.0; recheck in 1 h', ok: true, why: 'Hypoxemic failure in an alert patient: HFNC first, reassess (ROX) at 1–2 h, intubate if failing. See <a href="acute-respiratory-failure.html#fix">Acute respiratory failure</a>.' },
          { text: 'Nasal cannula 10 L/min', why: 'Less support than the non-rebreather she is failing on.' },
          { text: 'Lorazepam for anxiety', why: 'Sedation in hypoxemic failure can stop her breathing. Treat the hypoxemia.' },
          { text: 'Wait for the ABG before any change', why: 'SpO₂ 86% with RR 34 is enough to act now.' }
        ],
        vitals: { spo2: 86, rr: 34 },
        after: { spo2: 92, rr: 28, hr: 104 } },
      { label: 'Steroids?', cue: 'Severe CAP: a vasopressor (major criterion) + at least 5 minor criteria. Flu PCR <b>negative</b>; pneumococcal urinary antigen <b>positive</b>. Glucose 210.',
        options: [
          { text: 'Expect hydrocortisone 200 mg/day + an insulin protocol', ok: true, why: 'Severe CAP with septic shock, not influenza: corticosteroids are recommended for severe CAP (SCCM 2024) and suggested for septic shock (Surviving Sepsis). Hydrocortisone 200 mg/day (e.g., 50 mg every 6 h). CAPE COD itself excluded patients on vasopressors. Watch glucose.' },
          { text: 'No steroid: her glucose is too high', why: 'Hyperglycemia is a side effect to manage with insulin, not a reason to withhold a mortality benefit.' },
          { text: 'Dexamethasone 6 mg daily for 10 days', why: 'That is the COVID-19 regimen. Severe CAP trials used hydrocortisone.' },
          { text: 'Methylprednisolone 1 g IV daily × 3', why: 'Pulse doses are not a pneumonia treatment and add harm.' }
        ],
        after: { sbp: 104, dbp: 58, hr: 100 } },
      { label: 'Day 3', cue: 'Off norepinephrine 24 h, afebrile, HFNC 30 L / FiO₂ 0.35. Blood cultures: <b>S. pneumoniae</b>, penicillin-susceptible. Eating.',
        options: [
          { text: 'Narrow to the bug; plan ≥ 5 days total once stable', ok: true, why: 'De-escalate to targeted therapy (e.g., ceftriaxone alone, then oral amoxicillin), stop the macrolide once Legionella is excluded, and stop after ≥ 5 days with clinical stability (severe CAP).' },
          { text: 'Add vancomycin: bacteremia is serious', why: 'Pneumococcus that is penicillin-susceptible does not need MRSA cover.' },
          { text: 'Keep broad IV antibiotics for 14 days', why: 'Longer than needed: more C. diff, resistance and line days.' },
          { text: 'Stop all antibiotics: she is afebrile', why: 'Day 3 is too short for bacteremic pneumonia; finish a short targeted course.' }
        ],
        vitals: { hr: 92, sbp: 118, dbp: 66, spo2: 94, rr: 20, temp: 37.2 },
        after: { hr: 86, sbp: 122, dbp: 68, spo2: 95, rr: 18, temp: 37 } }
    ],
    summary: 'Severe CAP: cultures (no delay) → β-lactam + macrolide within 1 h → fluids + norepinephrine → HFNC → hydrocortisone (not for flu) → narrow at 48–72 h → stop after ≥ 5 days and stable.'
  };

  /* ---------- 10) test ---------- */
  D.quiz = [
    { tag: 'Isolation', plan: [TP.id, TP.inf],
      q: 'A patient with 6 weeks of cough, night sweats and an upper-lobe cavity is admitted to the ICU. Which precautions should the nurse start?',
      options: ['Negative-pressure room and a fit-tested N95', 'Private room with a surgical mask for staff', 'Gown and gloves, door may stay open', 'Standard precautions until smear results return'], answer: 0,
      why: 'Suspected pulmonary TB = airborne precautions at once: an airborne infection isolation room (negative pressure, door closed) and a fit-tested N95 or PAPR. Surgical masks are for droplet spread; contact precautions stop touch spread. Isolation continues until TB is excluded (e.g., 3 negative AFB smears).' },
    { tag: 'Hour 1', plan: [TP.early, TP.sepsis, TP.inf],
      q: 'A patient with pneumonia has BP 82/44 mmHg and lactate 4.6 mmol/L. The sputum sample has not been collected. What should the nurse do first?',
      options: ['Draw blood cultures, then give the antibiotic now', 'Hold the antibiotic until a sputum sample has been collected', 'Obtain a procalcitonin level to confirm a bacterial cause', 'Transport for a chest CT before the first dose'], answer: 0,
      why: 'Possible septic shock: antimicrobials within 1 h of recognition (Surviving Sepsis 2026). Cultures are drawn first only when they do not delay the dose. Procalcitonin should not decide whether to start antibiotics in CAP, and imaging must not delay them.' },
    { tag: 'Severity', plan: [TP.inf, TP.mVent],
      q: 'Which finding is a MAJOR criterion for severe community-acquired pneumonia?',
      options: ['Septic shock requiring vasopressors', 'Respiratory rate of 34/min', 'Multilobar infiltrates on the chest X-ray', 'Blood urea nitrogen of 28 mg/dL'], answer: 0,
      why: 'IDSA/ATS majors: invasive mechanical ventilation and septic shock needing vasopressors. RR ≥ 30, multilobar infiltrates and BUN ≥ 20 are minor criteria (3 minors also define severe CAP).' },
    { tag: 'Listen', plan: [TP.inf, TP.resp], fig: '<button type="button" class="ls-qplay" data-clip="coarse-crackles"></button>', figCap: 'Recorded over the chest. Play it, then answer.',
      q: 'On day 2 of aspiration pneumonia, the nurse hears this sound over the right lower lobe. Which action fits best?',
      options: ['Coach coughing or suction, then listen again', 'Give IV furosemide for pulmonary edema', 'Prepare for needle decompression', 'Give a bronchodilator for the stridor'], answer: 0,
      why: 'Louder, lower, bubbling pops = coarse crackles: air bubbling through secretions in larger airways. Clear them (cough, deep breathing, suction), reposition, and reassess; if they persist with bronchial breath sounds and egophony, the lobe is consolidated. Diuretics treat edema (fine crackles at both bases), needle decompression treats tension pneumothorax (absent sounds), and stridor is a high-pitched upper-airway sound.' },
    { tag: 'Influenza', plan: [TP.inf, TP.meds],
      q: 'A patient admitted with influenza A pneumonia reports symptoms for 4 days. The provider asks whether oseltamivir is still useful. The nurse anticipates:',
      options: ['Start oseltamivir now', 'Skip it: more than 48 h have passed', 'Wait for a bacterial culture first', 'Give it only if the patient is intubated'], answer: 0,
      why: 'Hospitalized patients with suspected or confirmed influenza should get an antiviral as soon as possible, regardless of how long they have been sick (IDSA 2018). The 48-hour window applies to healthy outpatients.' },
    { tag: 'Fluoroquinolone', plan: [TP.meds, TP.inf],
      q: 'A 78-year-old on prednisone for COPD receives levofloxacin for pneumonia. Which complaint needs the nurse\'s report first?',
      options: ['Heel pain and swelling', 'Mild nausea after each oral dose', 'A metallic taste in the mouth', 'One loose stool yesterday afternoon'], answer: 0,
      why: 'Fluoroquinolones can cause tendinitis and tendon rupture; age over 60 and corticosteroids raise the risk. Hold the drug and report. Also watch QT, glucose and C. diff (≥ 3 watery stools in 24 h).' },
    { tag: 'Vancomycin', plan: [TP.meds, TP.hai],
      q: 'A patient with VAP on vancomycin and piperacillin-tazobactam has a creatinine rise from 0.9 to 1.6 mg/dL. The MRSA nasal PCR was negative. Which action is MOST appropriate?',
      options: ['Report it and ask about stopping vancomycin', 'Give the next vancomycin dose over 15 minutes', 'Encourage oral fluids and recheck creatinine next week', 'Add furosemide to protect the kidneys'], answer: 0,
      why: 'Vancomycin (especially with pip-tazo) can cause AKI. A negative MRSA nasal PCR has a high negative predictive value, so empiric vancomycin can often be stopped; pharmacy doses by AUC when it continues. Faster infusion causes the vancomycin infusion reaction, not protection.' },
    { tag: 'VAP bundle', plan: [TP.mPrev, TP.hacq, TP.ventc],
      q: 'Which nursing order for an intubated patient should the nurse question?',
      options: ['Chlorhexidine 0.12% oral rinse every 12 hours', 'Brush the teeth twice a day', 'Keep the head of the bed at 30 to 45 degrees', 'Pair daily sedation interruption with an SBT'], answer: 0,
      why: 'SHEA/IDSA/APIC 2022 no longer recommend chlorhexidine oral care for VAP prevention (no clear benefit, possible harm). Toothbrushing without chlorhexidine, HOB 30–45° and paired awakening + breathing trials are bundle practices.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Metlay JP, Waterer GW, Long AC, et al. Diagnosis and treatment of adults with community-acquired pneumonia: an official clinical practice guideline of the American Thoracic Society and Infectious Diseases Society of America. Am J Respir Crit Care Med. 2019;200(7):e45-e67.',
      'Jones BE, Ramirez JA, Oren E, et al. Diagnosis and management of community-acquired pneumonia: an official American Thoracic Society clinical practice guideline. Am J Respir Crit Care Med. 2025;212(1):24-44. Published online July 18, 2025. doi:10.1164/rccm.202507-1692ST',
      'Kalil AC, Metersky ML, Klompas M, et al. Management of adults with hospital-acquired and ventilator-associated pneumonia: 2016 clinical practice guidelines by the Infectious Diseases Society of America and the American Thoracic Society. Clin Infect Dis. 2016;63(5):e61-e111.',
      'Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Crit Care Med. Published March 2026. doi:10.1097/CCM.0000000000007075 (also Intensive Care Med. 2026. doi:10.1007/s00134-026-08361-1).',
      'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063-e1143.',
      'Chaudhuri D, Nei AM, Rochwerg B, et al. 2024 focused update: guidelines on use of corticosteroids in sepsis, acute respiratory distress syndrome, and community-acquired pneumonia. Crit Care Med. 2024;52(5):e219-e233.',
      'Dequin PF, Meziani F, Quenot JP, et al. Hydrocortisone in severe community-acquired pneumonia. N Engl J Med. 2023;388(21):1931-1941.',
      'Klompas M, Branson R, Cawcutt K, et al. Strategies to prevent ventilator-associated pneumonia, ventilator-associated events, and nonventilator hospital-acquired pneumonia in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2022;43(6):687-713.',
      'Siegel JD, Rhinehart E, Jackson M, Chiarello L; Healthcare Infection Control Practices Advisory Committee. 2007 Guideline for Isolation Precautions: Preventing Transmission of Infectious Agents in Healthcare Settings. Centers for Disease Control and Prevention; 2007 (last update: July 2023).',
      'Centers for Disease Control and Prevention. Prevention strategies for seasonal influenza in healthcare settings; and Interim guidance for the use of masks to control seasonal influenza virus transmission. CDC; accessed December 2026.',
      'Centers for Disease Control and Prevention. Infection control guidance: SARS-CoV-2 (healthcare settings). CDC; accessed December 2026.',
      'Uyeki TM, Bernstein HH, Bradley JS, et al. Clinical practice guidelines by the Infectious Diseases Society of America: 2018 update on diagnosis, treatment, chemoprophylaxis, and institutional outbreak management of seasonal influenza. Clin Infect Dis. 2019;68(6):e1-e47.',
      'Rybak MJ, Le J, Lodise TP, et al. Therapeutic monitoring of vancomycin for serious methicillin-resistant Staphylococcus aureus infections: a revised consensus guideline and review. Am J Health Syst Pharm. 2020;77(11):835-864.',
      'Kobayashi M, Leidner AJ, Gierke R, et al. Expanded recommendations for use of pneumococcal conjugate vaccines among adults aged ≥50 years: recommendations of the Advisory Committee on Immunization Practices — United States, 2024. MMWR Morb Mortal Wkly Rep. 2025;74(1):1-8. doi:10.15585/mmwr.mm7401a1',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Severe CAP criteria, empiric CAP regimens, MRSA / Pseudomonas rules, cultures, urinary antigens, procalcitonin, antibiotics despite a positive flu test and aspiration (no routine anaerobic cover): IDSA/ATS 2019. Lung ultrasound, CAP duration (non-severe: as short as 3 days once stable; severe: ≥ 5 days) and corticosteroids (severe CAP yes, non-severe and influenza no): ATS 2025, which IDSA did not endorse; its print volume, issue and pages are taken from the journal\'s article page (confirm on PubMed). Hydrocortisone 200 mg/day by infusion for 4 days, then a taper to 8 or 14 days total: CAPE COD (Dequin 2023; septic shock on vasopressors, influenza and aspiration were excluded); SCCM 2024. HAP / VAP empiric therapy and 7 days: IDSA/ATS 2016. Antibiotics within 1 h, ≥ 30 mL/kg, steroids in septic shock and qSOFA (not alone; NEWS / MEWS / SIRS): Surviving Sepsis 2026 (checked in summaries; full text pending); the norepinephrine ≥ 0.25 mcg/kg/min steroid trigger is SSC 2021. Flu droplet duration: CDC seasonal-influenza guidance. VAP bundle: SHEA/IDSA/APIC 2022. Isolation: CDC 2007 (Siegel). Influenza: IDSA 2018 (Uyeki 2019). Vancomycin AUC: Rybak 2020. Pneumococcal vaccine: ACIP 2024 (MMWR 2025); vaccine schedules change: check the current CDC schedule. ETT cuff pressure 20–30 cmH₂O is common practice, not a SHEA recommendation.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values for normal kidney function. Always follow provider orders, your institution\'s protocols, your antibiogram and product labels.'
  };

  window.SHOCK_DATA = D;
})();
