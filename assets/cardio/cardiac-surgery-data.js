/*
 * Cardiac surgery (CABG / valve) — STANDARD-format lesson. Page data for ShockUI + CardioUI + LessonUI
 * (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js (incl. "part 5" acls and its add-on block
 * "part 8": lines) and assets/lesson/lesson.js (case, redflags)).
 * Clinical source of truth: STS expert consensus for the resuscitation of patients who arrest after cardiac surgery (2017;
 * CALS: up to 3 stacked shocks before CPR, pace before CPR in asystole / severe bradycardia, resternotomy within 5 min,
 * no routine epinephrine), ERAS Cardiac Surgery Society recommendations (Engelman 2019: extubation within ~6 h, glucose
 * < 180 mg/dL, multimodal analgesia), 2021 ACC/AHA/SCAI coronary revascularization guideline (Lawton: aspirin within 6 h
 * after CABG, POAF prevention), 2020 ACC/AHA valvular heart disease guideline (Otto: mechanical valve INR goals, no DOACs),
 * 2023 ACC/AHA/ACCP/HRS AF guideline (Joglar: POAF), AACN Core Curriculum (Hartjes 2023) and AACN Procedure Manual (Johnson
 * 2023: chest / mediastinal tube care, epicardial pacing wires). Post-op tamponade facts match the tamponade lesson
 * (modules/cardiovascular/cardiac-tamponade.html): no routine stripping, never clamp, a tube that suddenly stops = think
 * tamponade, bedrest + VS after epicardial wire removal. Pacing / AF: link to dysrhythmias.html; IABP / MCS: link to
 * ../shock/cardiogenic.html#mcs. Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam
 * Handbook (Direct Care), Nov 2026. Teaching values only; fictional patients.
 * Hemodynamics: MAP = DBP + (SBP − DBP) / 3 (rounded), CO = CI × BSA (2.0 m²), SVR = (MAP − CVP) × 80 / CO (rounded).
 */
(function () {
  'use strict';
  var D = {};
  var BSA = 2.0;
  function map(v) { return Math.round(v.dbp + (v.sbp - v.dbp) / 3); }
  function svr(v) { return Math.round((map(v) - v.cvp) * 80 / (v.ci * BSA)); }
  function hemo(v) { v.svr = svr(v); return v; }

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '4. Cardiac surgery' }],
    end: 'Done with cardiac surgery?',
    next: { pre: 'Next', label: 'Cardiovascular list', href: '../../index.html#cardiovascular' },
    endLinks: [
      { label: 'Related: Cardiac tamponade', href: 'cardiac-tamponade.html', icon: 'heart' },
      { label: 'Related: Dysrhythmias (pacing lab)', href: 'dysrhythmias.html#pacing', icon: 'ecg' },
      { label: 'Related: Cardiogenic shock (MCS)', href: '../shock/cardiogenic.html#mcs', icon: 'pump' },
      { label: 'Related: Structural heart defects (valve disease, TAVR, warfarin)', href: 'structural-heart-defects.html', icon: 'heart' }
    ]
  };

  /* ---------- page shell (STANDARD: key picture → bedside → problems → arrest → fix → watch for → mini case → test) ---------- */
  D.page = {
    title: 'Cardiac Surgery',
    lead: 'CABG and valve surgery: the first 24 hours decide a lot. Know every tube, read the numbers, catch the bleed, and know the arrest rules that are different here.',
    eyebrow: 'CCRN test plan · Cardiovascular 4',
    format: { type: 'standard', min: 20 },
    hero: ['#1a0b2e', '#5a1d4a', '#f06595'],
    chips: ['Bleed > 200 mL/h × 2 h', 'Tube stops = tamponade', 'Arrest: 3 shocks before CPR', 'Mech valve: warfarin, no DOAC'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: the first 24 hours', sub: 'Tap a numbered line or tube: what to check, what is expected, what is a red flag. Then move the clock.', components: ['lines'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: why is the BP low?', sub: 'Three post-op patients, three different problems. Pick one and read the PA numbers.', components: ['bedside'] },
      { id: 'problems', nav: 'Post-op problems', title: 'Post-op problems', sub: 'Pick a group, tap a problem. "Compare all" puts them side by side.', components: ['classify'] },
      { id: 'arrest', nav: 'Arrest', title: 'Arrest after cardiac surgery (CALS)', sub: 'Cardiac-surgery-specific rules (STS 2017), not standard ACLS. Tap your way through.', components: ['acls'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: arrival in the CVICU', sub: 'Step through the first hours, then flip the drug cards: Give on the front, Hold if on the back.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags in the first 24 hours and in the days after. Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: what\'s next?', sub: 'Five decisions in a bleeding CABG patient. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    csurg: 'Cardiac surgery',
    tamp: 'Cardiac tamponade',
    cshock: 'Cardiogenic shock',
    dys: 'Dysrhythmias',
    struct: 'Structural heart defects (acquired and congenital, including valvular disease)',
    coag: 'Coagulopathies (e.g., ITP, DIC, HIT)',
    hyperg: 'Hyperglycemia',
    aki: 'Acute kidney injury (AKI), acute tubular necrosis (ATN)',
    stroke: 'Stroke (e.g., hemorrhagic, ischemic)',
    delirium: 'Delirium',
    lytes: 'Fluid and electrolyte imbalances',
    fluid: 'Manage patient fluid and electrolyte balance',
    hai: 'Healthcare-associated infections',
    shock: 'Shock states (e.g., distributive, obstructive)',
    thermo: 'Thermoregulation',
    wounds: 'Wounds',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    mMcs: 'mechanical circulatory support devices',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    mPace: 'temporary pacing',
    mCt: 'chest tubes',
    mVent: 'mechanical ventilation',
    periop: 'pre- and post-operative care',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    access: 'vascular access',
    bleed: 'bleeding and clotting disorders',
    mtp: 'transfusion of blood products, exchange transfusions, massive transfusions'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['4. ' + TP.csurg, '5. ' + TP.tamp, '8. ' + TP.cshock, '10. ' + TP.dys, '14. ' + TP.struct] },
      { label: 'Other systems', icon: 'grid', items: ['Endocrine 1e. ' + TP.hyperg, 'Hematology 2c. ' + TP.coag, 'Renal 4a. ' + TP.aki, 'Neurological 2d. ' + TP.stroke, 'Behavioral 3c. ' + TP.delirium, 'Integumentary 5f. ' + TP.wounds, 'Multisystem 9. ' + TP.hai] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.early, TP.rhythm, TP.emerg, TP.fluid] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mMcs, TP.mHemo, TP.mPace, TP.mCt, TP.mVent, TP.periop, TP.meds, TP.access, TP.bleed, TP.mtp] }
    ],
    source: 'Quoted from the CCRN Exam Handbook (Direct Care), Nov 2026. Last group: Testable Nursing Actions (Cardiovascular, Respiratory, General, Hematology).'
  };

  /* ---------- 1) key picture: lines, tubes, devices + time course (CardioUI part 8 'lines', figure viewBox 300x520) ---------- */
  function stitches(x1, y1, x2, y2, n) {   // short cross-marks along an incision
    var s = '';
    for (var i = 1; i < n; i++) { var t = i / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; s += 'M' + (x - 5).toFixed(1) + ' ' + y.toFixed(1) + 'h10'; }
    return s;
  }
  D.lines = {
    intro: 'Arrival from the OR: <b>sedated, ventilated, cold</b>, with up to a dozen lines and tubes. Each one is a monitor and a risk.',
    start: { item: 'medi', phase: 0 },
    items: [
      { id: 'ett', label: 'Endotracheal tube + ventilator', short: 'ETT · vent', pin: [228, 34], out: 1,
        draw: '<path class="t" d="M150 64 C170 66 188 56 200 40 L212 22" stroke="#1c7ed6" stroke-width="6"/><rect x="206" y="8" width="16" height="16" rx="3" fill="#1c7ed6"/>',
        check: ['Tube position on CXR and cm at the lip; breath sounds both sides', 'ABG, SpO₂, ETCO₂; vent settings from the handoff'],
        normal: ['<b>Extubated within ~6 h</b> (fast track) once awake, warm, stable and not bleeding'],
        flag: ['↓ SpO₂, ↑ peak pressure: pneumothorax, hemothorax, mainstem tube, atelectasis', 'Can\'t wean, raised hemidiaphragm: phrenic nerve injury'],
        outText: 'Most fast-track patients are extubated: incentive spirometry, cough while hugging a pillow.' },
      { id: 'pa', label: 'Pulmonary artery catheter (right IJ)', short: 'PA catheter', pin: [70, 70], out: 3,
        draw: '<path class="t" d="M141 92 C124 90 106 82 92 72 L78 60" stroke="#7048e8" stroke-width="5"/><path class="t" d="M140 96 C138 124 146 156 162 176" stroke="#7048e8" stroke-width="2.5" stroke-dasharray="3 3"/><path class="t" d="M78 60 l-10 -6 M78 60 l-12 2" stroke="#7048e8" stroke-width="3"/>',
        check: ['Level and zero at the phlebostatic axis; PA (not wedge) waveform', 'CVP, PAD, PAWP, CO / CI, SVR, SvO₂: trend the <b>pattern</b>'],
        normal: ['CI ≥ 2.2; filling pressures in the surgeon\'s target range (often a little higher after surgery)'],
        flag: ['CI &lt; 2.2 with high filling pressures: low output (or tamponade if CVP ≈ PAD ≈ PAWP)', 'Spontaneous wedge tracing: pull back to PA per protocol'],
        outText: 'Usually out on POD 1–2, once off drips.' },
      { id: 'art', label: 'Arterial line (right radial)', short: 'Art line', pin: [22, 282], out: 3,
        draw: '<path class="t" d="M60 294 C44 300 32 316 26 336" stroke="#e03131" stroke-width="4.5"/><rect x="14" y="334" width="22" height="12" rx="3" fill="#e03131"/>',
        check: ['Crisp waveform; level + zero; MAP goal per protocol (often <b>65–90</b>)', 'Upper SBP limit too: high pressure strains suture lines'],
        normal: ['MAP in range; ABGs and labs drawn from it'],
        flag: ['Damped trace under-reads SBP: flush and check before treating', 'Cool, pale hand beyond the line'],
        outText: 'Usually out on POD 1–2, once off drips.' },
      { id: 'sternum', label: 'Sternotomy incision', short: 'Sternum', pin: [126, 128],
        draw: '<path class="t" d="M150 108 V216" stroke="#a61e4d" stroke-width="3.5"/><path class="t" d="' + stitches(150, 108, 150, 216, 9) + '" stroke="#a61e4d" stroke-width="1.8"/>',
        check: ['Dressing dry, edges together; pain score', 'Sternal precautions: hug a pillow to cough, no pushing up with the arms'],
        normal: ['Small serosanguineous ooze on day 1; stable sternum'],
        flag: ['<b>Temp &gt; 38.5 °C after POD 3</b>, purulent drainage, redness, sternal <b>click / instability</b>: mediastinitis?'] },
      { id: 'medi', label: 'Mediastinal chest tubes', short: 'Mediastinal tubes', pin: [176, 262], out: 3,
        draw: '<path class="t" d="M144 230 C140 290 200 330 248 444" stroke="#868e96" stroke-width="6"/><path class="t" d="M144 230 C140 290 200 330 248 444" stroke="#c92a2a" stroke-width="2.5"/>' +
          '<path class="t" d="M156 230 C160 280 214 320 262 444" stroke="#868e96" stroke-width="6"/><path class="t" d="M156 230 C160 280 214 320 262 444" stroke="#c92a2a" stroke-width="2.5"/>' +
          '<rect x="232" y="440" width="60" height="66" rx="6" fill="#fff" stroke="#495057" stroke-width="2"/><rect x="238" y="470" width="14" height="30" fill="#e03131" opacity=".8"/><rect x="256" y="478" width="14" height="22" fill="#e03131" opacity=".6"/><rect x="274" y="452" width="12" height="48" fill="#74c0fc" opacity=".7"/>',
        check: ['Output <b>q15 min × 1 h</b>, then hourly: amount, color, clots', 'Patent: no kinks or dependent loops; suction per order', 'Gentle clot clearance per protocol: <b>no routine stripping, never clamp</b>'],
        normal: ['Bloody at first, tapering to &lt; 100 mL/h, serosanguineous by POD 1'],
        flag: ['<b>&gt; 200 mL/h × 2 h or &gt; 400 mL in 1 h</b> (or per protocol): call the surgeon', 'Heavy drainage that <b>suddenly stops</b> + CVP ↑, BP ↓: <b>tamponade</b>'],
        outText: 'Out when drainage is low (e.g., under 100–200 mL over 8 h, per protocol).' },
      { id: 'pleural', label: 'Pleural chest tube (left)', short: 'Pleural tube', pin: [214, 186], out: 3,
        draw: '<path class="t" d="M204 210 C224 260 250 320 280 444" stroke="#868e96" stroke-width="6"/><path class="t" d="M204 210 C224 260 250 320 280 444" stroke="#f08c00" stroke-width="2.5"/>',
        check: ['Placed when the pleura is opened (e.g., internal mammary harvest): output, <b>tidaling</b>, air leak'],
        normal: ['Fluid level rises and falls with breaths; no bubbling in the air-leak chamber'],
        flag: ['New continuous bubbling: air leak (connection or lung)', '↓ breath sounds, ↑ airway pressure, subcutaneous emphysema'] },
      { id: 'wires', label: 'Epicardial pacing wires', short: 'Pacing wires', pin: [92, 226],
        draw: '<path class="t" d="M136 226 C126 232 118 240 112 250" stroke="#1971c2" stroke-width="2.5"/><path class="t" d="M164 226 C150 246 132 250 120 256" stroke="#c2255c" stroke-width="2.5"/><rect x="96" y="248" width="26" height="36" rx="4" fill="#343a40"/><rect x="100" y="253" width="18" height="9" rx="1.5" fill="#69db7c"/><circle cx="104" cy="272" r="3" fill="#ced4da"/><circle cx="114" cy="272" r="3" fill="#ced4da"/>',
        check: ['Atrial wires usually exit right of the sternum, ventricular left (check the label)', 'Mode, rate, mA, sensitivity; <b>capture</b> on the ECG; connections tight', 'Unused tips insulated (cap / glove); handle with <b>dry gloves</b>'],
        normal: ['Backup (e.g., VVI 50–60), or AAI / DDD 80–100 to raise a low output'],
        flag: ['Failure to capture or sense; new heart block (especially after AVR)', 'After wire removal: ↓ BP, ↑ HR = bleeding / tamponade: <b>bedrest + VS ~1 h</b>'] },
      { id: 'foley', label: 'Urinary catheter', short: 'Foley', pin: [76, 434], out: 3,
        draw: '<path class="t" d="M150 296 C150 350 104 380 54 440" stroke="#f59f00" stroke-width="3"/><rect x="24" y="438" width="46" height="62" rx="8" fill="#ffe066" stroke="#e8a400" stroke-width="2"/>',
        check: ['Urine output <b>hourly</b> (goal ≥ 0.5 mL/kg/h)', 'Color: pink right after bypass can be hemolysis (hemoglobinuria)'],
        normal: ['Brisk early diuresis of bypass fluid'],
        flag: ['&lt; 0.5 mL/kg/h × 2 h: AKI, low output, tamponade, hypovolemia'],
        outText: 'Out early to cut the risk of a catheter-associated UTI.' },
      { id: 'warm', label: 'Forced-air warming blanket', short: 'Warming', pin: [96, 360], out: 1,
        draw: '<rect x="98" y="336" width="104" height="146" rx="16" fill="#ffa94d" opacity=".32"/><path class="t" d="M104 360 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0M104 400 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0M104 440 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke="#e8590c" stroke-width="1.5"/><path class="t" d="M150 482 V514" stroke="#e8590c" stroke-width="8"/>',
        check: ['Core temp (PA catheter or bladder) every 15–30 min while rewarming'],
        normal: ['≥ 36 °C within a few hours, then off (avoid &gt; 37.5 °C)'],
        flag: ['<b>Shivering</b>: O₂ demand and CO₂ rise', 'Rewarming dilates vessels: BP falls, more volume needed', 'Cold = worse bleeding (platelets, clotting) and dysrhythmias'],
        outText: 'Normothermic: blanket off.' },
      { id: 'svg', label: 'Saphenous vein harvest site (leg)', short: 'Leg vein site', pin: [204, 410],
        draw: '<path class="t" d="M174 322 C178 362 184 404 178 466" stroke="#a61e4d" stroke-width="3"/><path class="t" d="' + stitches(174, 322, 178, 466, 8) + '" stroke="#a61e4d" stroke-width="1.6"/>',
        check: ['Dressing, hematoma, pedal pulses, swelling; elevate the leg'],
        normal: ['Bruising and mild swelling'],
        flag: ['Expanding hematoma, redness, drainage: wound infection'] },
      { id: 'radial', label: 'Radial artery harvest site (left arm)', short: 'Arm (radial) site', opt: true, pin: [266, 246],
        draw: '<path class="t" d="M228 220 L240 290" stroke="#a61e4d" stroke-width="3"/><path class="t" d="' + stitches(228, 220, 240, 290, 6) + '" stroke="#a61e4d" stroke-width="1.6"/>',
        check: ['Hand perfusion (now via the ulnar artery): color, cap refill, warmth, sensation, motion', '<b>No BP cuff, IV or blood draws</b> in that arm'],
        normal: ['Warm, pink hand; some numbness at the thumb'],
        flag: ['Cool, pale hand; worsening numbness; hematoma', 'Graft <b>spasm</b> (new ST changes): nitrate or calcium channel blocker per protocol'] },
      { id: 'iabp', label: 'Intra-aortic balloon pump (right femoral)', short: 'IABP', opt: true, pin: [98, 312], out: 3,
        draw: '<path class="t" d="M128 302 C134 260 142 196 146 126" stroke="#495057" stroke-width="2.5"/><ellipse cx="145" cy="170" rx="4.5" ry="30" fill="#adb5bd" opacity=".85"/><path class="t" d="M128 302 C112 314 96 318 84 322" stroke="#495057" stroke-width="3"/>',
        check: ['Timing, trigger, augmentation; insertion site', 'That leg: pulses, color, warmth; leg straight, HOB ≤ 30°'],
        normal: ['Weaned within ~24–48 h as the heart recovers'],
        flag: ['Cold, pulseless leg; ↓ left radial pulse or ↓ UO (balloon position)', 'Blood in the gas tubing: balloon rupture: stop pumping, call'],
        outText: 'Usually weaned and out within 24–48 h. More: <a href="../shock/cardiogenic.html#mcs">cardiogenic shock (MCS)</a>.' }
    ],
    phases: [
      { id: 'h0', label: '0 h', sub: 'arrival', sev: 'critical', title: 'Arrives from the OR: sedated, ventilated, cold',
        course: ['Structured <b>OR → ICU handoff</b> (surgeon + anesthesia) before routine tasks', 'Connect monitor, ART, PA, pacer; CXR, ABG, labs', 'Often 35–36 °C: <b>rewarm</b> to ≥ 36 °C', 'Chest tube output <b>every 15 min</b> in the first hour'],
        problems: [{ label: 'Bleeding', sev: 'critical' }, { label: 'Hypothermia', sev: 'severe' }, { label: 'Vasoplegia', sev: 'severe' }, { label: 'Low output (stunning)', sev: 'severe' }, { label: 'K⁺ / Mg²⁺ shifts', sev: 'moderate' }, { label: 'Hyperglycemia', sev: 'moderate' }] },
      { id: 'h6', label: '6 h', sub: 'fast track', sev: 'severe', title: 'Warm, awake, stable: off the ventilator',
        course: ['<b>Extubate within ~6 h</b> (ERAS): awake, warm, stable, not bleeding', '<b>Aspirin within 6 h</b> after CABG (if not bleeding)', 'Chest tube output <b>tapering</b>', 'Glucose <b>&lt; 180 mg/dL</b> on an insulin infusion', 'Pain, shivering, anxiety on waking: treat them'],
        problems: [{ label: 'Tamponade (clot)', sev: 'critical' }, { label: 'Post-op hypertension', sev: 'severe' }, { label: 'Shivering', sev: 'moderate' }, { label: 'Delirium on waking', sev: 'moderate' }] },
      { id: 'h24', label: '24 h', sub: 'POD 1', sev: 'moderate', title: 'Weaning drips, sitting up',
        course: ['<b>β-blocker</b> unless contraindicated (post-op AF prevention)', 'Wean pressors / inotropes; diuresis begins', 'Chair; incentive spirometry; multimodal, opioid-sparing pain control'],
        problems: [{ label: 'AKI', sev: 'severe' }, { label: 'Stroke / delirium', sev: 'severe' }, { label: 'Atelectasis', sev: 'moderate' }, { label: 'Ongoing low output', sev: 'moderate' }] },
      { id: 'pod2', label: 'POD 1–2', sub: 'step-down', sev: 'normal', title: 'Lines out, walking',
        course: ['Lines, chest tubes (low output) and Foley out per protocol', 'Walking several times a day; sternal precautions', '<b>Post-op AF peaks POD 2–3</b>: telemetry continues', 'Pacing wires stay until near discharge'],
        problems: [{ label: 'Post-op AF', sev: 'severe' }, { label: 'Delirium', sev: 'moderate' }, { label: 'Pleural effusion', sev: 'mild' }, { label: 'Wound infection (later)', sev: 'moderate' }, { label: 'Postpericardiotomy (days–weeks)', sev: 'mild' }] }
    ],
    note: 'Teaching picture: lines and timing vary by surgeon and unit (many patients have no IABP or radial graft). Patient\'s right = your left. Extubation within 6 h: ERAS Cardiac Surgery (Engelman 2019). IABP and other devices: <a href="../shock/cardiogenic.html#mcs">cardiogenic shock lesson (MCS)</a>.'
  };

  /* ---------- 2) bedside: monitor + patient hotspots (3 hypotensive post-op patients) ---------- */
  var CT_T = { key: 'ct', label: 'Chest tube', unit: 'mL/h', calc: function (v) { return v.ct; } };
  var HGB_T = { key: 'hgb', label: 'Hgb', unit: 'g/dL', dec: 1, calc: function (v) { return v.hgb; } };
  // Bleeding:  86/50 → MAP 62; CVP 4, CI 1.7 (CO 3.4) → SVR (62 − 4) × 80 / 3.4 = 1365 (high: vasoconstricted, empty).
  // Low CO:    86/62 → MAP 70; CVP 16, CI 1.6 (CO 3.2) → SVR (70 − 16) × 80 / 3.2 = 1350 (high: cold, weak pump).
  // Vasoplegia: 80/42 → MAP 55; CVP 8, CI 3.6 (CO 7.2) → SVR (55 − 8) × 80 / 7.2 = 522 (low: warm, dilated).
  var V_BLEED = hemo({ hr: 118, sbp: 86, dbp: 50, spo2: 98, rr: 14, temp: 35.4, pleth: 0.4, rhythm: 'sinus', st: 0, lead: 'II', uo: 25, lact: 3.2, ct: 350, hgb: 8.4, cvp: 4, pawp: 6, ci: 1.7, svo2: 55 });
  var V_LOWCO = hemo({ hr: 90, sbp: 86, dbp: 62, spo2: 95, rr: 14, temp: 36.4, pleth: 0.35, rhythm: 'dpace', rhythmLabel: 'AV paced 90 (DDD)', st: 0, lead: 'II', uo: 15, lact: 4.2, ct: 60, hgb: 9.8, cvp: 16, pawp: 22, ci: 1.6, svo2: 48 });
  var V_VASO = hemo({ hr: 108, sbp: 80, dbp: 42, spo2: 98, rr: 14, temp: 36.8, pleth: 0.8, rhythm: 'sinus', st: 0, lead: 'II', uo: 30, lact: 3.0, ct: 60, hgb: 10.2, cvp: 8, pawp: 10, ci: 3.6, svo2: 78 });
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'CVICU · Bed 2',
    bagLabel: 'UO',
    mapTarget: 65,
    teaching: 'Same low BP, three causes. Read the <b>pattern</b>: filling pressures (CVP, PAWP), pump (CI) and squeeze (SVR).',
    pearls: [
      { icon: 'gauge', text: '<b>Empty</b>: CVP ↓ CI ↓ SVR ↑ · <b>Weak</b>: PAWP ↑ CI ↓ SVR ↑ · <b>Dilated</b>: CI ↑ SVR ↓. Tamponade: CVP ≈ PAD ≈ PAWP, all high.' }
    ],
    extras: [CT_T, HGB_T, 'uo', 'lact'],
    hemo: { title: 'PA catheter', keys: ['cvp', 'pawp', 'ci', 'svr', 'svo2'] },
    ranges: { ct: { hi: 100, critHi: 200 }, hgb: { lo: 9, critLo: 7 }, cvp: { lo: 5, hi: 12 }, pawp: { lo: 8, hi: 15, critHi: 20 }, uo: { lo: 35, critLo: 20 } },
    infoRows: [{ key: 'exam', label: 'Exam' }, { key: 'num', label: 'Numbers' }, { key: 'labs', label: 'Labs' }, { key: 'plan', label: 'Fix' }],
    stages: [
      { id: 'bleed', label: 'Bleeding', short: 'Bleeding', sub: 'empty tank', sev: 'critical', tag: 'Call the surgeon',
        vitals: V_BLEED,
        patient: { pallor: 0.7, mottle: 0.2, sweat: 0.3, cyan: 0, mental: 1, neck: -0.6, urine: 0.25, conc: 0.6, edema: 0, crackles: 0, rr: 14, trachea: 0 },
        info: { exam: 'CABG ×3, 2 h post-op: cool, pale, 35.4 °C; flat neck veins; 350 mL bright red in the chest tube in 1 h', num: 'BP 86/50 (MAP 62), HR 118; CVP 4, PAWP 6, CI 1.7, SVR 1365', labs: 'Hgb 10.9 → 8.4; ACT 168 (baseline 120); platelets 92 K; fibrinogen 160', plan: 'Surgeon now; volume as blood; protamine, products by labs; rewarm; tubes patent' } },
      { id: 'lowco', label: 'Low cardiac output (stunned heart)', short: 'Low CO', sub: 'weak pump', sev: 'severe', tag: 'Inotrope',
        vitals: V_LOWCO,
        patient: { pallor: 0.6, mottle: 0.45, sweat: 0.5, cyan: 0.15, mental: 1, neck: 0.5, urine: 0.15, conc: 0.8, edema: 0.2, crackles: 0.5, rr: 14, trachea: 0 },
        info: { exam: 'Valve + CABG, long bypass: cool, mottled knees, cap refill 4 s; crackles at the bases', num: 'BP 86/62 (MAP 70), AV paced 90; CVP 16, PAWP 22, CI 1.6, SVR 1350, SvO₂ 48%', labs: 'Lactate 4.2 ↑; K⁺ 4.4, Mg²⁺ 2.1; echo: global hypokinesis, no effusion', plan: 'Pace 80–100 (AV sync), inotrope (epinephrine / dobutamine / milrinone); IABP if not enough' } },
      { id: 'vaso', label: 'Vasoplegia', short: 'Vasoplegia', sub: 'wide open', sev: 'severe', tag: 'Vasopressor',
        vitals: V_VASO,
        patient: { pallor: 0, mottle: 0, sweat: 0.1, cyan: 0, mental: 1, neck: 0, urine: 0.4, conc: 0.4, edema: 0.1, crackles: 0, rr: 14, flush: 0.7, trachea: 0 },
        info: { exam: 'On an ACE inhibitor before surgery; 3 h bypass: warm, flushed, bounding pulses; MAP low after 2 L of fluid', num: 'BP 80/42 (MAP 55), HR 108; CVP 8, PAWP 10, CI 3.6, SVR 522, SvO₂ 78%', labs: 'Lactate 3.0; Hgb 10.2 (stable); chest tube 60 mL/h', plan: 'Norepinephrine, add vasopressin; refractory: methylene blue or hydroxocobalamin per provider' } }
    ],
    hotspots: [
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin, temp + mentation', short: 'Skin',
        look: ['Cool, pale, mottled, slow cap refill = low output or bleeding', 'Warm, flushed with a low BP = vasodilated (vasoplegia)', 'As sedation lifts: pupils, moves all four limbs (stroke?)'],
        now: ['Cool, pale; 35.4 °C', 'Cool, mottled knees; cap refill 4 s', 'Warm, flushed; brisk refill'] },
      { id: 'tube', x: 120, y: 330, ax: 252, ay: 214, icon: 'tube', title: 'Chest tubes', short: 'Chest tubes',
        look: ['Output q15 min in the first hour: > 200 mL/h × 2 h or > 400 mL in 1 h (or per protocol) → surgeon', 'Patent, no dependent loops; never clamp; no routine stripping', 'A sudden stop after heavy drainage = tamponade until proven otherwise'],
        now: ['350 mL in 1 h, bright red, warm', '60 mL/h, dark, tapering', '60 mL/h, tapering'] },
      { id: 'pac', x: 420, y: 52, icon: 'gauge', title: 'PA catheter', short: 'PA cath',
        look: ['Low filling + low CI + high SVR = empty (bleeding, hypovolemia)', 'High filling + low CI + high SVR = weak pump (or tamponade if CVP ≈ PAD ≈ PAWP)', 'Low SVR + normal or high CI = vasoplegia'],
        now: ['CVP 4, PAWP 6, CI 1.7, SVR 1365', 'CVP 16, PAWP 22, CI 1.6, SVR 1350', 'CVP 8, PAWP 10, CI 3.6, SVR 522'] },
      { id: 'pulse', x: 330, y: 254, ax: 342, ay: 216, icon: 'pulse', title: 'Arterial line', short: 'Art line',
        look: ['MAP goal per protocol (often 65–90); an upper SBP limit protects suture lines', 'Narrow pulse pressure + ↑ HR = small stroke volume', 'Check the trace (level, zero, damping) before a big change'],
        now: ['86/50 (MAP 62); HR 118', '86/62 (MAP 70); PP 24', '80/42 (MAP 55); wide PP, NE rising'] },
      { id: 'ecg', x: 500, y: 52, icon: 'ecg', title: 'ECG + pacing', short: 'ECG',
        look: ['Rate, rhythm, pacer capture; new AF (POD 2–3)', 'New ST elevation, VT / VF = graft occlusion or spasm: 12-lead', 'Pacing at 80–100 (AAI / DDD) keeps AV synchrony and raises CO'],
        now: ['Sinus tach 118', 'AV paced 90 (DDD) via epicardial wires, capturing', 'Sinus tach 108'] },
      { id: 'lungs', x: 338, y: 168, ax: 268, ay: 186, icon: 'lungs', title: 'Vent + CXR', short: 'Vent + CXR',
        look: ['CXR: ETT, lines, tubes, widened mediastinum, pneumothorax, edema', 'Wean toward extubation within ~6 h when criteria are met'],
        now: ['Ventilated; mediastinum wider than on the OR film', 'Ventilated; basal crackles, edema on CXR', 'Ventilated; clear'] },
      { id: 'labs', x: 236, y: 300, icon: 'flask', title: 'Labs', short: 'Labs',
        look: ['Hgb, platelets, INR / PTT, fibrinogen, ACT (residual heparin)', 'K⁺ 4–5, Mg²⁺ > 2, glucose < 180, lactate trend, SvO₂'],
        now: ['Hgb 8.4 (was 10.9); ACT 168; platelets 92 K', 'Lactate 4.2; SvO₂ 48%; K⁺ 4.4', 'Lactate 3.0; SvO₂ 78%; Hgb 10.2'] },
      { id: 'uo', x: 580, y: 52, icon: 'kidney', title: 'Urine output', short: 'Urine',
        look: ['Hourly: < 0.5 mL/kg/h = poor perfusion or early AKI', 'Fix the cause (volume, pump, squeeze), not the number with a diuretic'],
        now: ['25 mL/h', '15 mL/h', '30 mL/h'] }
    ]
  };

  /* ---------- 3) post-op problems (CardioUI classify) ---------- */
  var R3 = [{ key: 'when', label: 'When' }, { key: 'look', label: 'Look for' }, { key: 'do', label: 'Do' }];
  D.classify = {
    label: 'Problem groups',
    note: 'Thresholds and targets are typical teaching values; follow your surgeon\'s and unit\'s protocols. Post-op tamponade: <a href="cardiac-tamponade.html">tamponade lesson</a>; AF and pacing: <a href="dysrhythmias.html#pacing">dysrhythmias lesson</a>.',
    sets: [
      { id: 'hypo', label: 'Low BP: why?', icon: 'gauge', compareLabel: 'Compare all', cols: 5, colsSm: 3,
        rows: [{ key: 'pat', label: 'CVP · PAWP · CI · SVR' }, { key: 'clue', label: 'Clue' }, { key: 'fix', label: 'Fix' }],
        items: [
          { id: 'bleed', label: 'Bleeding / hypovolemia', short: 'Bleeding', sub: 'empty', sev: 'critical', text: 'Not enough volume coming back to the heart.',
            rows: { pat: '<span class="nw">CVP <b>↓</b></span> · <span class="nw">PAWP <b>↓</b></span> · <span class="nw">CI <b>↓</b></span> · <span class="nw">SVR <b>↑</b></span>', clue: 'High chest tube output (or hidden), ↓ Hgb, ↑ HR, flat neck veins', fix: 'Volume as blood, fix clotting, warm, call the surgeon' } },
          { id: 'tamp', label: 'Tamponade', short: 'Tamponade', sub: 'squeezed', sev: 'critical', text: 'Blood or clot around the heart stops it filling.',
            rows: { pat: '<span class="nw">CVP <b>↑</b></span> · <span class="nw">PAWP <b>↑</b> (≈ CVP ≈ PAD)</span> · <span class="nw">CI <b>↓</b></span> · <span class="nw">SVR <b>↑</b></span>', clue: 'Chest tube <b>stops</b>, pressures equalize, widening mediastinum, ↑ pressor need', fix: 'Surgeon STAT, volume, echo; re-exploration' } },
          { id: 'lv', label: 'LV failure / stunned myocardium', short: 'Low CO', sub: 'weak pump', sev: 'severe', text: 'Stunning after cardioplegia and bypass (or a failing graft).',
            rows: { pat: '<span class="nw">CVP <b>↑</b> or normal</span> · <span class="nw">PAWP <b>↑</b></span> · <span class="nw">CI <b>↓</b> (&lt; 2.2)</span> · <span class="nw">SVR <b>↑</b></span>', clue: 'Cool, ↓ UO, ↑ lactate, ↓ SvO₂, crackles; new ST changes?', fix: 'Preload, rate (pace 80–100), rhythm, inotrope; IABP / MCS' } },
          { id: 'vaso', label: 'Vasoplegia', short: 'Vasoplegia', sub: 'dilated', sev: 'severe', text: 'Inflammatory vasodilation after bypass (5–25%).',
            rows: { pat: '<span class="nw">CVP <b>↓</b> or normal</span> · <span class="nw">PAWP <b>↓</b> or normal</span> · <span class="nw">CI <b>↑</b> or normal</span> · <span class="nw">SVR <b>↓↓</b> (&lt; 800)</span>', clue: 'Warm, flushed, low MAP despite fluid; pre-op ACE inhibitor / ARB, long bypass', fix: 'Norepinephrine + vasopressin; refractory: methylene blue or hydroxocobalamin' } },
          { id: 'rhythm', label: 'Dysrhythmia', short: 'Rhythm', sub: 'rate / AV sync', sev: 'moderate', text: 'Too slow, too fast, or no atrial kick.',
            rows: { pat: '<span class="nw">CVP often <b>↑</b></span> · <span class="nw">PAWP Varies</span> · <span class="nw">CI <b>↓</b></span> · <span class="nw">SVR Varies</span>', clue: 'AF, junctional rhythm (lost atrial kick), heart block, VT', fix: 'Pace via wires (AAI / DDD), cardiovert, amiodarone; K⁺ / Mg²⁺' } }
        ] },
      { id: 'first', label: 'First hours', icon: 'drop', compareLabel: 'Compare all', rows: R3,
        items: [
          { id: 'bleeding', label: 'Bleeding', short: 'Bleeding', sub: 'first 24 h', sev: 'critical', text: '<b>Surgical</b> (a vessel or suture line) or <b>medical</b> (clotting). Both fill the same tube.',
            rows: { when: 'First hours. Call: <b>&gt; 200 mL/h × 2 h or &gt; 400 mL in 1 h</b> (or per protocol)', look: 'Residual heparin (↑ ACT), platelet dysfunction (bypass, antiplatelets), low fibrinogen, cold', do: '<b>Protamine</b> if ↑ ACT; platelets, cryo (fibrinogen), FFP, TXA per order; warm; avoid high SBP (suture lines); tubes patent; re-exploration if surgical' } },
          { id: 'cold', label: 'Hypothermia + rewarming', short: 'Cold', sub: 'under 36 °C', sev: 'severe', text: 'Most arrive at 35–36 °C.',
            rows: { when: 'Arrival → first few hours', look: '<b>Shivering</b> ↑ O₂ demand and CO₂; cold → bleeding, dysrhythmias. <b>Rewarming dilates vessels</b> → BP falls', do: 'Forced-air warming, warmed fluids / blood; treat shivering per order; give volume as vessels open; stop at ~37 °C' } },
          { id: 'glucose', label: 'Glucose control', short: 'Glucose', sub: 'under 180', sev: 'moderate', text: 'Stress and bypass push glucose up, diabetic or not.',
            rows: { when: 'First 24–48 h', look: 'Hyperglycemia → sternal infection, AKI, worse outcomes', do: '<b>Insulin infusion</b> to <b>&lt; 180 mg/dL</b>; hourly checks; avoid hypoglycemia; insulin drives K⁺ down' } },
          { id: 'lungs', label: 'Lungs + extubation', short: 'Lungs', sub: 'extubate early', sev: 'moderate', text: 'Off the ventilator early, then keep the lungs open.',
            rows: { when: 'Extubation within ~6 h; problems 0–72 h', look: '<b>Atelectasis</b> (most common), effusion, pneumothorax, <b>phrenic nerve injury</b> (raised hemidiaphragm)', do: 'Extubate when awake, following commands, warm, stable, not bleeding, ABG acceptable; then incentive spirometry, splinted cough, early walking' } }
        ] },
      { id: 'rhythm', label: 'Rhythm + pacing', icon: 'ecg', compareLabel: 'Compare all', rows: R3,
        items: [
          { id: 'poaf', label: 'Post-op atrial fibrillation', short: 'Post-op AF', sub: 'POD 2–3', sev: 'severe', text: '<b>20–40%</b> after cardiac surgery; peaks on <b>POD 2–3</b>.',
            rows: { when: 'Peaks POD 2–3', look: 'Irregular rhythm, ↓ BP, palpitations; risk: age, valve surgery, low K⁺ / Mg²⁺', do: 'Prevent: <b>β-blocker</b> early (amiodarone if high risk), K⁺ 4–5, Mg²⁺ &gt; 2. Treat: rate or rhythm (amiodarone); cardiovert if unstable; anticoagulation decision if it persists (stroke vs bleeding)' } },
          { id: 'wires', label: 'Epicardial pacing wires', short: 'Pacing wires', sub: 'temporary', sev: 'info', text: 'Sewn to the atria and ventricles in the OR; out before discharge.',
            rows: { when: 'OR → about POD 3–5', look: '<b>AAI</b>: slow sinus, AV conduction intact. <b>VVI</b>: ventricular backup. <b>DDD</b>: heart block with atrial activity (keeps AV synchrony)', do: 'Check settings, capture, sensing; insulate unused tips; <b>dry gloves</b> (microshock). Removal: <b>bedrest + VS ~1 h</b> (tamponade). <a href="dysrhythmias.html#pacing">Pacing lab</a>' } },
          { id: 'block', label: 'Heart block after AVR', short: 'Block after AVR', sub: 'annulus', sev: 'severe', text: 'The conduction system (AV node, His bundle) runs right next to the <b>aortic annulus</b>.',
            rows: { when: 'Hours to days after AVR (also MVR, TAVR)', look: 'New LBBB, 2nd- or 3rd-degree block from edema or sutures', do: '<b>Pace</b> via the ventricular wires (VVI / DDD); usually transient; permanent pacemaker if it persists (often 5–7 days)' } }
        ] },
      { id: 'organs', label: 'Brain · kidney · wound', icon: 'brain', compareLabel: 'Compare all', rows: R3,
        items: [
          { id: 'neuro', label: 'Stroke + delirium', short: 'Brain', sub: 'stroke, delirium', sev: 'critical', text: 'Emboli (aorta, AF), low flow; delirium is common.',
            rows: { when: 'Waking up → days', look: 'Stroke: unequal pupils, focal weakness, not waking. Delirium: inattention, fluctuating (CAM-ICU)', do: 'Neuro checks as sedation lifts; stroke alert + CT; delirium bundle (sleep, early mobility, fewer benzodiazepines)' } },
          { id: 'aki', label: 'Acute kidney injury', short: 'Kidney', sub: 'AKI', sev: 'severe', text: 'Common after bypass; even small creatinine rises matter.',
            rows: { when: 'Creatinine rises over 24–72 h', look: '↓ UO, ↑ creatinine; risk: CKD, long bypass, low output, contrast, nephrotoxins', do: 'Keep MAP and CI up; avoid NSAIDs, contrast and other nephrotoxins; renal dosing; RRT if needed' } },
          { id: 'sternal', label: 'Sternal wound infection · mediastinitis', short: 'Sternum', sub: 'mediastinitis', sev: 'critical', text: 'Deep sternal wound infection: rare but deadly.',
            rows: { when: 'Usually 1–2 weeks (within 30 days)', look: 'Fever after POD 3, drainage, redness, <b>sternal click / instability</b>, ↑ WBC. Risk: <b>diabetes, obesity, bilateral IMA</b>, COPD, smoking, re-exploration, long ventilation', do: 'Prevent: glucose &lt; 180, timely antibiotics, <b>sternal precautions</b>. Suspect: notify; cultures, CT, antibiotics, débridement' } }
        ] },
      { id: 'valve', label: 'Valves + grafts', icon: 'heart', compareLabel: 'Compare all', rows: R3,
        items: [
          { id: 'mech', label: 'Mechanical valve', short: 'Mechanical valve', sub: 'warfarin for life', sev: 'severe', text: 'Lasts for life, clots for life.',
            rows: { when: 'Lifelong anticoagulation', look: '<b>Warfarin</b>. INR goal (2020 ACC/AHA): mechanical <b>AVR without risk factors 2.5</b>; AVR with risk factors (AF, prior embolism, LV dysfunction, hypercoagulable) or <b>mechanical MVR 3.0</b>', do: '<b>No DOACs</b> (apixaban, dabigatran...): contraindicated with mechanical valves. Teach INR checks, bleeding and stroke signs' } },
          { id: 'grafts', label: 'CABG grafts', short: 'CABG grafts', sub: 'keep them open', sev: 'moderate', text: 'Internal mammary, saphenous vein, radial artery.',
            rows: { when: 'First hours → lifelong', look: 'Graft occlusion or spasm: new ST changes, VT / VF, ↓ CI', do: '<b>Aspirin within 6 h</b> after CABG (if not bleeding); 12-lead for chest pain or rhythm change; cath or OR' } },
          { id: 'radial', label: 'Radial artery graft', short: 'Radial graft', sub: 'spasm-prone', sev: 'moderate', text: 'A muscular artery: it can spasm.',
            rows: { when: 'Whole stay', look: 'Graft spasm → ischemia (ST changes). Harvested arm: hand now depends on the ulnar artery', do: '<b>No BP cuff, IV or blood draws</b> in that arm (sign at the bed); nitrate or CCB per protocol; hand checks' } }
        ] }
    ]
  };

  /* ---------- 4) arrest after cardiac surgery (CardioUI acls flowchart; STS 2017 / CALS) ---------- */
  D.acls = {
    tabs: [
      { id: 'cals', label: 'Arrest after cardiac surgery', sub: 'CALS · STS 2017', icon: 'zap', sev: 'critical', start: 'c0', nodes: {
        c0: { title: 'Arrest in the CVICU', sev: 'critical', text: 'Witnessed and monitored. Call for help and the <b>resternotomy team</b>. First look at the rhythm:',
          opts: [{ label: 'VF / pulseless VT', to: 'v1', sev: 'critical' }, { label: 'Asystole / severe brady', to: 'a1', sev: 'severe' }, { label: 'PEA', to: 'p1', sev: 'severe' }] },
        v1: { title: 'Shock first: up to 3 stacked shocks', sev: 'critical', do: ['Defibrillate at once, recheck, shock again: <b>up to 3 shocks within ~1 min, BEFORE CPR</b>', 'External CPR only if a shock can\'t be given within 1 min'],
          note: 'Cardiac-surgery-specific: early shocks work best, and compressions can damage grafts and the sternum.',
          opts: [{ label: 'ROSC', to: 'r', sev: 'normal' }, { label: 'Still VF / pVT', to: 'v2', sev: 'critical' }] },
        v2: { title: '3 shocks failed', sev: 'critical', do: ['Start <b>CPR</b>', '<b>Amiodarone 300 mg IV</b> (or lidocaine)', 'Prepare <b>emergency resternotomy</b>'],
          drugs: [{ name: 'Amiodarone', dose: '300 mg IV after 3 failed shocks' }],
          note: '<b>No routine epinephrine</b> (1 mg): the rebound hypertension at ROSC can tear grafts and suture lines. Only if a senior clinician orders it, often a small dose.',
          opts: [{ label: 'Then', to: 'rs', sev: 'critical' }] },
        a1: { title: 'Pace before CPR', sev: 'severe', do: ['Epicardial wires: <b>DDD 80–100/min at maximum output</b> (atrial + ventricular mA)', 'No wires or no capture: transcutaneous pacing (atropine for brady)', 'CPR if pacing gives no output within ~1 min'],
          opts: [{ label: 'Capture + pulse', to: 'r', sev: 'normal' }, { label: 'No output', to: 'cpr', sev: 'critical' }] },
        p1: { title: 'PEA: rule out VF, then look for the cause', sev: 'severe', do: ['<b>Pause the pacer</b> briefly: underlying VF hidden by paced beats? → shock', 'Think <b>tamponade</b> and <b>bleeding</b> (also tension pneumothorax)', 'Ventilator: 100% O₂, check the tube, PEEP off'],
          opts: [{ label: 'Hidden VF', to: 'v1', sev: 'critical' }, { label: 'Still PEA', to: 'cpr', sev: 'severe' }] },
        cpr: { title: 'CPR + get ready to reopen', sev: 'critical', do: ['External compressions while the team sets up', '<b>IABP</b>: switch to <b>pressure or internal (asynchronous) trigger</b>', 'Stop drugs that may have caused it; volume if bleeding'],
          opts: [{ label: 'ROSC', to: 'r', sev: 'normal' }, { label: 'No ROSC', to: 'rs', sev: 'critical' }] },
        rs: { title: 'Emergency resternotomy within 5 min', sev: 'critical', do: ['Chest open <b>within 5 minutes</b> of arrest: kit at the bedside', 'Internal massage, internal paddles; relieves tamponade, finds the bleeding', 'Clear roles: compressions, airway, defib, drugs, coordinator, scrubbed surgeon'],
          opts: [{ label: 'ROSC', to: 'r', sev: 'normal' }] },
        r: { title: 'ROSC: protect the repair', sev: 'normal', do: ['Avoid hypertension (grafts, suture lines)', 'Find the cause: 12-lead (graft), echo (tamponade), bleeding, K⁺ / Mg²⁺', 'Back to the OR if needed'] } } }
    ]
  };

  /* ---------- 5) fix it ---------- */
  D.fix = { steps: [
    { icon: 'user', title: 'Arrive + hand off', bullets: ['<b>Structured handoff</b> (surgeon + anesthesia): surgery, grafts or valve, bypass time, bleeding, drips, pacing', 'Connect monitor, arterial line, PA catheter, pacer: check settings and <b>capture</b>', 'ABCs: tube position, breath sounds, ventilator'] },
    { icon: 'search', title: 'Baseline: CXR + labs', bullets: ['<b>CXR</b>: ETT, lines, chest tubes, <b>widened mediastinum</b>, pneumothorax', 'ABG, <b>Hgb</b>, platelets, <b>K⁺, Mg²⁺, glucose, ACT / coags</b>, fibrinogen, lactate', '12-lead ECG (ischemia, block)'] },
    { icon: 'drop', title: 'Bleeding + warmth', bullets: ['<b>Rewarm</b> to ≥ 36 °C; treat shivering', 'Call: <b>&gt; 200 mL/h × 2 h or &gt; 400 mL in 1 h</b> (or per protocol), or any instability'],
      warn: 'Never clamp a mediastinal tube; no routine stripping. A tube that suddenly stops is a red flag (tamponade), not good news.' },
    { icon: 'target', title: 'Hit the targets', bullets: ['<b>MAP</b> per protocol (often <b>65–90</b>); upper SBP limit for suture lines', '<b>K⁺ 4–5, Mg²⁺ &gt; 2</b>; <b>glucose &lt; 180 mg/dL</b> (insulin infusion)', 'Low CI: fix preload, rate (pace 80–100), rhythm, afterload, then contractility'] },
    { icon: 'bed', title: 'Fast track', bullets: ['<b>Extubate within ~6 h</b>: awake, warm, stable, not bleeding', 'Aspirin within 6 h after CABG; chair POD 1, walk POD 1–2; sternal precautions'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    start: 'bleed',
    groups: [{ id: 'bleed', label: 'Bleeding + grafts' }, { id: 'bp', label: 'BP + output' }, { id: 'rhythm', label: 'Rhythm' }, { id: 'meta', label: 'Glucose + lytes' }],
    items: [
      { id: 'protamine', group: 'bleed', name: 'Protamine', icon: 'syringe', tag: 'heparin reversal', dose: '~1 mg per 100 units of residual heparin (ACT-guided); <b>slow IV</b> (≤ 5 mg/min, max 50 mg per dose)',
        give: ['Bleeding with an <b>↑ ACT</b> (residual or rebound heparin)', 'Recheck the ACT afterwards'],
        hold: ['Given fast: <b>hypotension</b>, bradycardia, <b>anaphylaxis</b>, <b>pulmonary hypertension</b>', 'Higher risk: <b>fish allergy</b>, <b>NPH / protamine insulin</b>, <b>vasectomy</b>, prior protamine', 'Too much protamine is itself an anticoagulant'] },
      { id: 'aspirin', group: 'bleed', name: 'Aspirin', icon: 'pill', tag: 'graft patency', dose: '100–325 mg PO / NG / PR within 6 h, then daily (per protocol)',
        give: ['<b>Within 6 h after CABG</b> (no later than 24 h) to keep grafts open'],
        hold: ['<b>Active bleeding</b> (high chest tube output)', 'Very low platelets; true aspirin allergy'] },
      { id: 'ne', group: 'bp', name: 'Norepinephrine', icon: 'syringe', tag: 'vasopressor', dose: '0.02–0.5 mcg/kg/min to the MAP goal; central line',
        give: ['<b>Vasoplegia</b> once volume is adequate', 'First pressor for low SVR'],
        hold: ['Bleeding not yet replaced (an empty tank needs volume)', 'Low CO with high SVR: needs an inotrope, not more squeeze'] },
      { id: 'vaso', group: 'bp', name: 'Vasopressin', icon: 'syringe', tag: 'vasoplegia', dose: '0.03–0.04 units/min (fixed dose)',
        give: ['<b>Vasoplegia</b>: add when norepinephrine climbs', 'Catecholamine-sparing'],
        hold: ['Low output: no inotropy, raises afterload', 'Digital or gut ischemia'] },
      { id: 'ino', group: 'bp', name: 'Epinephrine · dobutamine · milrinone', icon: 'heart', tag: 'inotropes', dose: 'Epi 0.02–0.1 mcg/kg/min; dobutamine 2.5–10 mcg/kg/min; milrinone 0.125–0.75 mcg/kg/min (renal dosing; bolus usually skipped)',
        give: ['<b>Low CO / stunning</b>: CI &lt; 2.2 with adequate filling', 'Milrinone also lowers PVR (RV failure)'],
        hold: ['Tachydysrhythmias (AF, VT)', 'Hypotension: dobutamine / milrinone vasodilate (milrinone lasts hours)', 'Tamponade not yet ruled out'] },
      { id: 'ntg', group: 'bp', name: 'Nitroglycerin · nicardipine', icon: 'syringe', tag: 'post-op HTN', dose: 'NTG 5–200 mcg/min; nicardipine 5 mg/h, ↑ 2.5 mg/h q5–15 min, max 15 mg/h',
        give: ['<b>Post-op hypertension</b>: protects suture lines', '<b>Radial artery graft</b>: spasm prevention per protocol (NTG or a calcium channel blocker)'],
        hold: ['Hypotension, hypovolemia, bleeding', 'NTG: a PDE-5 inhibitor in the last 24–48 h'] },
      { id: 'amio', group: 'rhythm', name: 'Amiodarone', icon: 'ecg', tag: 'POAF', dose: '150 mg IV over 10 min, then 1 mg/min × 6 h, 0.5 mg/min × 18 h; arrest: 300 mg',
        give: ['<b>Post-op AF</b>: rhythm (or rate) control; prophylaxis in high-risk patients', 'VF / pVT after 3 failed shocks (CALS)'],
        hold: ['Bradycardia, heart block', 'Long QT', 'Hypotension with fast IV loading'] },
      { id: 'bb', group: 'rhythm', name: 'β-blocker (metoprolol)', icon: 'heart', tag: 'POAF prophylaxis', dose: 'e.g., metoprolol 12.5–25 mg PO twice daily, started early after surgery',
        give: ['<b>Prevents post-op AF</b>: start or restart early if no contraindication', 'Rate control if AF occurs'],
        hold: ['<b>Low CO</b>, on inotropes, hypotension', '<b>Bradycardia, heart block</b>, pacing-dependent', 'Bronchospasm'] },
      { id: 'insulin', group: 'meta', name: 'Insulin infusion', icon: 'syringe', tag: 'glucose', dose: 'IV infusion per protocol; glucose hourly',
        give: ['Glucose <b>&lt; 180 mg/dL</b>, diabetic or not', 'Lower sternal infection risk'],
        hold: ['Glucose &lt; 70 (hypoglycemia is hard to spot when sedated)', 'Watch K⁺: insulin drives it into cells'] },
      { id: 'kmg', group: 'meta', name: 'Potassium · magnesium', icon: 'flask', tag: 'replacement', dose: 'KCl 10–20 mEq/h IV via a central line; magnesium sulfate 2 g IV (per protocol)',
        give: ['Keep <b>K⁺ 4–5</b> and <b>Mg²⁺ &gt; 2</b>: fewer AF and VT', 'Early diuresis washes K⁺ out'],
        hold: ['UO &lt; 0.5 mL/kg/h or AKI', 'K⁺ ≥ 5'] }
    ]
  };

  /* ---------- 6) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'early', label: 'First 24 h' }, { id: 'later', label: 'Days after' }],
    items: [
      { group: 'early', icon: 'drop', label: 'High chest tube output', when: 'First hours', sev: 'critical',
        signs: ['&gt; 200 mL/h × 2 h or &gt; 400 mL in 1 h (or per protocol)', 'Bright red, warm; ↓ BP, ↑ HR, ↓ CVP, ↓ Hgb'],
        do: ['Notify the surgeon; ACT, coags, CBC, fibrinogen', 'Warm; protamine and products per order; SBP not too high', 'Keep tubes patent; prepare for re-exploration'] },
      { group: 'early', icon: 'tube', label: 'Chest tube suddenly stops', when: 'After heavy drainage', sev: 'critical',
        signs: ['Heavy drainage, then little or none; clots', 'CVP ↑, BP ↓, HR ↑, pressors ↑; widening mediastinum'],
        do: ['Think <b>tamponade</b>: surgeon STAT, echo, volume', 'Check for kinks and clots; <b>never clamp</b>', 'See the <a href="cardiac-tamponade.html">tamponade lesson</a>'] },
      { group: 'early', icon: 'gauge', label: 'CVP rising + BP falling', when: 'Any time', sev: 'critical',
        signs: ['CVP ≈ PAD ≈ PAWP, all high; CI ↓', 'Narrow pulse pressure, ↓ UO'],
        do: ['Tamponade until proven otherwise; notify', 'No diuretic for the "high CVP"'] },
      { group: 'early', icon: 'ecg', label: 'New ST changes · VT / VF', when: 'Graft occlusion or spasm', sev: 'critical',
        signs: ['New ST elevation, new Q waves', 'VT / VF, ↓ CI'],
        do: ['12-lead; notify the surgeon', 'Spasm (radial graft): nitrate / CCB; cath or OR'] },
      { group: 'early', icon: 'heart', label: 'Heart block after valve surgery', when: 'AVR, MVR', sev: 'severe',
        signs: ['New LBBB, 2nd- or 3rd-degree block', '↓ BP with a slow rate'],
        do: ['Pace via epicardial wires; check capture', 'Usually transient; permanent pacer if it persists'] },
      { group: 'early', icon: 'brain', label: 'Unequal pupils · focal weakness', when: 'As sedation lifts', sev: 'critical',
        signs: ['Not waking, unequal pupils', 'Weakness or no movement of one side'],
        do: ['Stroke alert; CT', 'Keep the MAP up; neuro checks hourly'] },
      { group: 'early', icon: 'kidney', label: 'Oliguria · rising lactate', when: 'Low output or AKI', sev: 'severe',
        signs: ['UO &lt; 0.5 mL/kg/h × 2 h', 'Lactate ↑, SvO₂ ↓, cool skin'],
        do: ['Find the cause: bleeding, tamponade, low CO', 'Avoid nephrotoxins; MAP target'] },
      { group: 'early', icon: 'lungs', label: 'New chest tube air leak', when: 'Pleural tube', sev: 'moderate',
        signs: ['Continuous bubbling in the air-leak chamber', '↓ breath sounds, subcutaneous emphysema'],
        do: ['Check every connection from chest to unit', 'Notify; CXR (pneumothorax)'] },
      { group: 'later', icon: 'thermo', label: 'Fever after POD 3 · sternal drainage', when: 'Mediastinitis?', sev: 'critical',
        signs: ['Temp &gt; 38.5 °C after POD 3', 'Purulent drainage, redness, sternal <b>click / instability</b>'],
        do: ['Notify; cultures, CT', 'Antibiotics; surgical débridement'] },
      { group: 'later', icon: 'pulse', label: 'New atrial fibrillation', when: 'Peaks POD 2–3', sev: 'severe',
        signs: ['Irregularly irregular, palpitations', '↓ BP, dizziness'],
        do: ['Unstable: synchronized cardioversion', 'Rate or rhythm control; K⁺ / Mg²⁺', 'Anticoagulation decision if it persists'] },
      { group: 'later', icon: 'heart', label: 'Pleuritic pain, rub, fever', when: 'Days–weeks', sev: 'moderate',
        signs: ['Postpericardiotomy syndrome: fever, pleuritic pain, friction rub', 'Effusion on echo'],
        do: ['NSAID or colchicine per order', 'Watch for tamponade'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  // Start 86/50 → MAP 62. After products + warming 104/60 → MAP 75. Tamponade 78/60 → MAP 66.
  D.case = {
    title: 'Mr. K, 67: CABG ×3, 2 hours post-op',
    intro: 'Arrived 2 h ago, ventilated. Chest tube <b>350 mL in the last hour</b>, bright red. Hgb 10.9 → 8.4. Temp 35.4 °C. Flat CVP.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'cvp', label: 'CVP', unit: 'mmHg' }, { key: 'ct', label: 'Chest tube', unit: 'mL/h' }, { key: 'temp', label: 'Temp', unit: '°C' }],
    ranges: { cvp: { lo: 5, hi: 12, critHi: 15 }, ct: { hi: 100, critHi: 200 }, temp: { lo: 36, critLo: 35.5 } },
    start: { hr: 118, sbp: 86, dbp: 50, cvp: 4, ct: 350, temp: 35.4 },
    steps: [
      { label: 'Call it', cue: '<b>350 mL in 1 h</b>, BP 86/50 (MAP 62), HR 118, CVP 4, Hgb falling.',
        options: [
          { text: 'Call the surgeon now; send ACT, coags, CBC, fibrinogen', ok: true, why: 'Thresholds (&gt; 200 mL/h × 2 h, &gt; 400 mL in 1 h, or your protocol) are guides: <b>heavy bleeding with hypotension, tachycardia and a falling Hgb = call now</b>. Labs find the medical part: residual heparin (ACT), platelets, fibrinogen, INR.' },
          { text: 'Recheck in an hour; call only if 2 hours are over 200 mL/h', why: 'He is already unstable. Waiting another hour lets him keep bleeding: instability means call now, whatever the number.' },
          { text: 'Clamp the chest tube to slow the bleeding', why: '<b>Never clamp</b> a mediastinal tube: the blood collects around the heart → tamponade.' },
          { text: 'Strip the tubes every 15 minutes to keep them flowing', why: '<b>No routine stripping</b>: it creates very high negative pressure (tissue and graft injury) without proven benefit. Keep tubes patent: no kinks or dependent loops; clear clots gently per protocol.' }
        ] },
      { label: 'Stop the ooze', cue: 'ACT 168 s (baseline 120), platelets 92 K, fibrinogen 160 mg/dL. Surgeon: "Correct it and update me in 30 minutes."',
        options: [
          { text: 'Protamine per order, rewarm, blood products by labs', ok: true, why: 'Protamine reverses residual heparin (slow IV; watch BP). Warm to ≥ 36 °C: cold platelets and clotting factors don\'t work. Replace by labs: PRBCs, platelets, cryo (fibrinogen), FFP; TXA per order. Keep SBP from overshooting (suture lines).' },
          { text: 'Increase PEEP to 10 cm H₂O as routine bleeding control', why: 'Routine high PEEP to "tamponade" mediastinal bleeding is not supported, and it cuts venous return in an empty patient.' },
          { text: 'Furosemide 40 mg IV to protect the kidneys', why: 'He is bleeding and hypovolemic (CVP 4). A diuretic drops preload further: his low UO is from low volume.' },
          { text: 'Liter crystalloid boluses until the CVP reaches 12', why: 'Crystalloid alone dilutes clotting factors and Hgb and cools him further. Replace what he is losing: blood products.' }
        ],
        after: { hr: 106, sbp: 104, dbp: 60, cvp: 7, ct: 160, temp: 36.1 } },
      { label: 'Keep it open', cue: 'Hour 3: 160 mL/h, darker. Small clots are forming in the tubing near the chest.',
        options: [
          { text: 'Gentle clot clearance per protocol; no dependent loops', ok: true, why: 'Patent tubes keep blood from collecting around the heart. Straighten loops, keep the drain below the chest, clear clots gently as your protocol allows.' },
          { text: 'Disconnect the tube and flush it with saline', why: 'Opening the system lets air in (pneumothorax) and contaminates it. Never irrigate a chest tube unless the surgeon does it.' },
          { text: 'Leave the clots: they show the bleeding has stopped', why: 'Clots that block the tube trap blood around the heart. Output that falls because the tube is blocked is not a stop in bleeding.' },
          { text: 'Raise the drainage unit onto the bed to see the clots better', why: 'Keep the unit <b>below the chest</b>: raising it lets fluid flow back and stops drainage.' }
        ],
        after: { hr: 100, sbp: 112, dbp: 64, cvp: 8, ct: 120, temp: 36.5 } },
      { label: 'Sudden stop', cue: 'Hour 4: output <b>120 → 10 mL/h</b>. CVP 8 → 17, BP 78/60, HR 128. Norepinephrine started and now climbing. CXR: wider mediastinum.',
        vitals: { hr: 128, sbp: 78, dbp: 60, cvp: 17, ct: 10 },
        options: [
          { text: 'Think tamponade: call the surgeon STAT, echo, volume', ok: true, why: 'A tube that <b>suddenly stops</b> after heavy drainage, with ↑ CVP, ↓ BP, ↑ HR and ↑ pressor need = <b>tamponade</b> (often a localized clot) until proven otherwise. Volume while you wait; no clamping, no diuretics. See the <a href="cardiac-tamponade.html">tamponade lesson</a>.' },
          { text: 'Good news: the bleeding has stopped; space out checks', why: 'A sudden stop after heavy drainage is a red flag, not good news: the blood is now collecting around the heart.' },
          { text: 'Give furosemide 40 mg IV for the high CVP and low output', why: 'The high CVP is compression, not overload: a diuretic drops preload and BP collapses.' },
          { text: 'Start dobutamine: the low output is a stunned heart', why: 'The heart is squeezed, not weak: an inotrope adds little and dobutamine\'s vasodilation can drop BP further.' }
        ],
        after: { hr: 124, sbp: 82, dbp: 62, cvp: 17, ct: 10 } },
      { label: 'Get ready', cue: 'Bedside echo: a clot behind the right atrium. Surgeon: "We are re-exploring."',
        options: [
          { text: 'Prepare for re-exploration: blood, sternotomy kit, team', ok: true, why: 'Re-exploration in the OR, or at the bedside if he arrests (chest open within 5 min). Crossmatched blood ready, volume and pressor running, resternotomy kit and team at hand.' },
          { text: 'Pericardiocentesis needle at the bedside first', why: 'A clot can\'t be drawn up through a needle: post-op tamponade is fixed surgically.' },
          { text: 'Give metoprolol IV to slow the heart rate', why: 'The tachycardia is his compensation (CO = HR × a tiny SV): slowing it can cause arrest.' },
          { text: 'Hold everything until a CT scan confirms the clot location', why: 'An unstable patient doesn\'t go to the scanner, and the echo has answered the question.' }
        ],
        after: { hr: 96, sbp: 118, dbp: 68, cvp: 9, ct: 40, temp: 36.7 } }
    ],
    summary: 'Bleeding: call early, check ACT / coags, protamine + products by labs, rewarm, keep tubes patent (no clamping, no routine stripping). A tube that suddenly stops with CVP ↑ and BP ↓ = <b>tamponade</b> → re-exploration.'
  };

  /* ---------- 8) test ---------- */
  D.quiz = [
    { tag: 'Arrest (CALS)', plan: [TP.csurg, TP.rhythm, TP.emerg],
      q: 'Four hours after CABG, a monitored patient suddenly goes into ventricular fibrillation. The defibrillator is at the bedside. What should the nurse do FIRST?',
      options: ['Deliver up to three rapid, sequential shocks', 'Start chest compressions for 2 minutes before any shock', 'Give epinephrine 1 mg IV, then defibrillate', 'Prepare for emergency resternotomy at the bedside'], answer: 0,
      why: 'STS 2017 (CALS): in a witnessed, monitored VF / pulseless VT arrest after cardiac surgery, give up to 3 stacked shocks within about 1 minute BEFORE external CPR. If they fail: CPR, amiodarone 300 mg and resternotomy within 5 minutes. Epinephrine is not given routinely (rebound hypertension can disrupt grafts and suture lines).' },
    { tag: 'Vasoplegia', plan: [TP.csurg, TP.shock, TP.hemo, TP.mHemo],
      q: '90 minutes after valve surgery: BP 80/42 mmHg (MAP 55), HR 108/min, CVP 8 mmHg, PAWP 10 mmHg, CI 3.6 L/min/m², SVR 522 dyn·s/cm⁵. Skin is warm and flushed; the MAP stayed low after 2 L of fluid. The nurse anticipates:',
      options: ['Norepinephrine, then vasopressin if needed', 'A milrinone infusion for low cardiac output', 'Packed red cells and FFP for hemorrhage', 'Emergency re-exploration for tamponade'], answer: 0,
      why: 'Low SVR with a normal-to-high CI and low-normal filling pressures despite fluid = vasoplegia (5–25% after bypass; pre-op ACE inhibitor / ARB and long bypass raise the risk). Treat with norepinephrine, then add vasopressin; refractory: methylene blue or hydroxocobalamin per provider. Milrinone dilates further; bleeding gives low filling pressures with a HIGH SVR; tamponade gives high, equalized pressures and a low CI.' },
    { tag: 'Bleeding', plan: [TP.csurg, TP.bleed, TP.mCt, TP.mtp],
      q: 'After CABG, chest tube output was 260 mL and then 240 mL over the last 2 hours. Temp 36.6 °C, BP 102/60 mmHg, ACT 182 s (baseline 118). After notifying the surgeon, which order should the nurse anticipate?',
      options: ['Protamine sulfate IV, given slowly per order', 'Clamp the chest tubes to stop the bleeding', 'Increase PEEP to 15 cm H₂O to compress the mediastinum', 'Furosemide 40 mg IV to remove the extra fluid'], answer: 0,
      why: 'More than 200 mL/h for 2 hours meets the usual call threshold, and a raised ACT points to residual (or rebound) heparin: protamine, about 1 mg per 100 units, slowly (watch for hypotension, anaphylaxis, pulmonary hypertension). Clamping risks tamponade; routine high PEEP for bleeding is not supported; a diuretic worsens hypovolemia. Warm the patient and give products by labs.' },
    { tag: 'Post-op AF', plan: [TP.csurg, TP.dys, TP.rhythm],
      q: 'A patient is recovering after CABG. When is new-onset atrial fibrillation MOST likely to appear?',
      options: ['On postoperative days 2 to 3', 'In the first 6 hours, while still sedated', 'During rewarming in the operating room', 'After discharge, weeks 3–6'], answer: 0,
      why: 'Post-op AF affects about 20–40% of cardiac surgery patients and peaks on POD 2–3 (inflammation, catecholamines, K⁺ / Mg²⁺ shifts). Prevention: a β-blocker early unless contraindicated (amiodarone in high-risk patients), K⁺ 4–5, Mg²⁺ > 2. Treat with rate or rhythm control; anticoagulation is weighed against bleeding risk.' },
    { tag: 'Mechanical valve', plan: [TP.struct, TP.csurg, TP.meds],
      q: 'A patient with a new mechanical mitral valve asks to go home on apixaban "because INR checks are a hassle." The nurse\'s BEST response is that:',
      options: ['Warfarin is required; DOACs are not safe with mechanical valves', 'Apixaban is acceptable once the INR has been stable for 3 months', 'Aspirin alone is enough after the first 3 months', 'Apixaban is preferred because it causes less bleeding'], answer: 0,
      why: 'DOACs are contraindicated with mechanical heart valves (more valve thrombosis and bleeding with dabigatran in the RE-ALIGN trial; apixaban also failed: PROACT Xa, stopped early for more valve thrombosis and embolism). Warfarin is lifelong: 2020 ACC/AHA INR goal 3.0 for a mechanical mitral valve (2.5 for a mechanical aortic valve without risk factors; 3.0 with risk factors).' },
    { tag: 'Heart block after AVR', plan: [TP.csurg, TP.rhythm, TP.mPace],
      q: 'On POD 1 after aortic valve replacement, the monitor shows complete heart block at 36/min; BP 82/48 mmHg. Atrial and ventricular epicardial wires are capped. Which action is FIRST?',
      options: ['Connect the wires and pace (DDD or VVI)', 'Give atropine 1 mg IV and recheck in 5 minutes', 'Start a dopamine infusion at 5 mcg/kg/min', 'Request an urgent permanent pacemaker'], answer: 0,
      why: 'The AV node and His bundle sit next to the aortic annulus: edema or sutures after AVR can cause new LBBB or complete heart block. Unstable: pace now through the epicardial wires (DDD keeps AV synchrony; VVI if the atrial wires fail) and confirm capture. Atropine rarely works for block below the node. Most blocks recover; a permanent pacemaker is considered if it persists.' },
    { tag: 'Radial artery graft', plan: [TP.csurg, TP.periop, TP.access],
      q: 'After CABG using the left radial artery as a graft, which nursing action is MOST appropriate?',
      options: ['No BP cuff, IV or lab draws in the left arm', 'Place the arterial line in the left radial artery', 'Keep the left arm lower than the heart', 'Stop the nitroglycerin infusion to prevent hypotension'], answer: 0,
      why: 'Protect the harvested arm (the hand now depends on the ulnar artery): no cuffs, IVs or punctures in that arm; check color, warmth, cap refill and sensation. Arterial grafts can spasm, so a nitrate or calcium channel blocker is given per protocol, not stopped without an order.' },
    { tag: 'Mediastinitis', plan: [TP.csurg, TP.hai, TP.wounds],
      q: 'On POD 8 after CABG with bilateral internal mammary grafts, a patient with diabetes and a BMI of 38 has a temperature of 38.9 °C, cloudy sternal drainage and a clicking feeling when coughing. The nurse suspects:',
      options: ['Deep sternal wound infection (mediastinitis)', 'Postpericardiotomy syndrome needing an NSAID', 'Normal sternal healing with a loose skin suture', 'Atelectasis from splinting and shallow breaths'], answer: 0,
      why: 'Fever after POD 3 with purulent drainage and sternal instability (a click) = mediastinitis until proven otherwise. Risks: diabetes, obesity, bilateral IMA harvest (less blood flow to the sternum), COPD, prolonged ventilation, re-exploration. Notify: cultures, CT, antibiotics, surgical débridement. Postpericardiotomy syndrome brings pleuritic pain and a rub, not purulent drainage.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Society of Thoracic Surgeons Task Force on Resuscitation After Cardiac Surgery. The Society of Thoracic Surgeons expert consensus for the resuscitation of patients who arrest after cardiac surgery. Ann Thorac Surg. 2017;103(3):1005-1020.',
      'Engelman DT, Ben Ali W, Williams JB, et al. Guidelines for perioperative care in cardiac surgery: Enhanced Recovery After Surgery Society recommendations. JAMA Surg. 2019;154(8):755-766.',
      'Lawton JS, Tamis-Holland JE, Bangalore S, et al. 2021 ACC/AHA/SCAI guideline for coronary artery revascularization: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2022;145(3):e18-e114.',
      'Otto CM, Nishimura RA, Bonow RO, et al. 2020 ACC/AHA guideline for the management of patients with valvular heart disease: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2021;143(5):e72-e227.',
      'Joglar JA, Chung MK, Armbruster AL, et al. 2023 ACC/AHA/ACCP/HRS guideline for the diagnosis and management of atrial fibrillation: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(1):e1-e156.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.'
    ],
    note: 'Arrest management follows the STS 2017 expert consensus (CALS); fast-track extubation, glucose and analgesia targets the ERAS Cardiac Surgery recommendations; aspirin timing the 2021 revascularization guideline; mechanical valve anticoagulation the 2020 valvular guideline; post-op AF the 2023 AF guideline. Chest tube care (patency, no routine stripping), epicardial wire care and removal follow the AACN Procedure Manual and local protocols, which vary. Bleeding call thresholds, MAP / SBP targets and pacing settings are surgeon- and unit-specific. Verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses and thresholds are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
