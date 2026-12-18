/*
 * Cardiac / vascular catheterization — STANDARD-format lesson. Page data for ShockUI + CardioUI + LessonUI
 * (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js (classify; "part 8": lines; meds) and
 * assets/lesson/lesson.js (flashcards, case, redflags)).
 * Clinical source of truth: 2021 ACC/AHA/SCAI coronary revascularization guideline (Lawton: radial access preferred in ACS
 * and stable disease to cut bleeding and vascular complications), 2025 ACC/AHA/ACEP/NAEMSP/SCAI ACS guideline (Rao: DAPT,
 * citation as in acs-data.js), SCAI expert consensus update on best practices in the cath lab (Naidu 2021) and on
 * transradial angiography / intervention (Shroff 2020: patent hemostasis, radial artery occlusion), ACR Manual on Contrast
 * Media 2024 (premedication, metformin, shellfish myth) and the ACR–NKF consensus on contrast media and kidney disease
 * (Davenport 2020: isotonic volume expansion for eGFR < 30 or AKI; no N-acetylcysteine or bicarbonate), AACN Core
 * Curriculum (Hartjes 2023) and AACN Procedure Manual (Johnson 2023: femoral sheath removal, manual / mechanical compression,
 * radial compression devices). Overlap is linked, not repeated: door-to-device + PCI decision → acs.html; peripheral stents,
 * EVAR, CEA → vascular-interventions.html; IABP / Impella → ../shock/cardiogenic.html#mcs; perforation → tamponade →
 * cardiac-tamponade.html. Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook
 * (Direct Care), Nov 2026. Teaching values only (protocols vary); fictional patients.
 * Hemodynamics: MAP = DBP + (SBP − DBP) / 3 = (SBP + 2·DBP) / 3, rounded.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '7. Cardiac/vascular catheterization' }],
    end: 'Done with cardiac catheterization?',
    next: { pre: 'Next', label: 'Cardiovascular list', href: '../../index.html#cardiovascular' },
    endLinks: [
      { label: 'Related: ACS (door-to-device, PCI)', href: 'acs.html', icon: 'heart' },
      { label: 'Related: Vascular interventions', href: 'vascular-interventions.html', icon: 'vessel' },
      { label: 'Related: Cardiac tamponade', href: 'cardiac-tamponade.html', icon: 'heart' }
    ]
  };

  /* ---------- page shell (STANDARD) ---------- */
  D.page = {
    title: 'Cardiac Catheterization',
    lead: 'Back from the cath lab: the access site, the leg or hand beyond it, the new stent and the kidneys. Know what to check, when, and which complaint is an emergency.',
    eyebrow: 'CCRN test plan · Cardiovascular 7',
    format: { type: 'standard', min: 20 },
    hero: ['#0b1d33', '#4a1d2e', '#ff6b6b'],
    chips: ['Back pain + ↓ BP = RP bleed', 'Radial: fewer bleeds', 'Pull sheath: ACT < 150–180 s', 'Never stop DAPT early'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: access site explorer', sub: 'Tap an access point, then move the clock to see what changes.', components: ['lines'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: four patients after the cath lab', sub: 'One is fine, three are not. Pick a patient and tap the numbered chips.', components: ['bedside'] },
      { id: 'steps', nav: 'Before + after', title: 'In the lab, before and after', sub: 'Flip the cath lab cards. Then pick Before, After or Radial vs femoral and tap a card.', components: ['flashcards', 'classify@prepost'] },
      { id: 'complications', nav: 'Complications', title: 'Complications explorer', sub: 'Filter by where it happens: the access site, the heart, or the whole patient.', components: ['classify'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: arrival back from the cath lab', sub: 'Step through the first hour, then flip the drug cards: Give on the front, Hold if on the back.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags after a cath. Filter, then tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: what\'s next?', sub: 'Five decisions after a femoral PCI. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    cath: 'Cardiac/vascular catheterization',
    acs: 'Acute coronary syndrome',
    tamp: 'Cardiac tamponade',
    dys: 'Dysrhythmias',
    vint: 'Vascular interventions (e.g., stents, fem-pop bypass, carotid endarterectomy)',
    aki: 'Acute kidney injury (AKI), acute tubular necrosis (ATN)',
    coag: 'Coagulopathies (e.g., ITP, DIC, HIT)',
    comp: 'Compartment syndrome',
    stroke: 'Stroke (e.g., hemorrhagic, ischemic)',
    shock: 'Shock states (e.g., distributive, obstructive)',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    early: 'Recognize early signs of decreased cardiac output',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    fluid: 'Manage patient fluid and electrolyte balance',
    mCath: 'cardiac catheterization',
    mEndo: 'endovascular procedures',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    mPeri: 'pericardiocentesis',
    proc: 'procedural care',
    sed: 'sedation',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    access: 'vascular access',
    bleed: 'bleeding and clotting disorders',
    mtp: 'transfusion of blood products, exchange transfusions, massive transfusions',
    nephro: 'Identify nephrotoxic agents',
    periop: 'pre- and post-operative care'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['7. ' + TP.cath, '1. ' + TP.acs, '5. ' + TP.tamp, '10. ' + TP.dys, '16. ' + TP.vint] },
      { label: 'Other systems', icon: 'grid', items: ['Renal 4a. ' + TP.aki, 'Hematology 2c. ' + TP.coag, 'Musculoskeletal 1a. ' + TP.comp, 'Neurological 2d. ' + TP.stroke, 'Multisystem 17. ' + TP.shock] },
      { label: 'Nursing actions (Cardiovascular · General · Renal)', icon: 'check', items: [TP.hemo, TP.early, TP.rhythm, TP.emerg, TP.fluid, TP.nephro] },
      { label: 'Recognize indications for and manage patients with/requiring: (Cardiovascular · General · Hematology)', icon: 'list', items: [TP.mCath, TP.mEndo, TP.mHemo, TP.mPeri, TP.periop, TP.proc, TP.sed, TP.meds, TP.access, TP.bleed, TP.mtp] }
    ],
    source: 'Quoted from the CCRN Exam Handbook (Direct Care), Nov 2026. Last two groups: Testable Nursing Actions (Cardiovascular, General, Renal, Hematology).'
  };

  /* ---------- 1a) key picture: access site explorer (CardioUI part 8 'lines', figure viewBox 300x520) ---------- */
  // catheter paths (dashed) from each access point to the heart; patient's right = viewer's left
  var HEART = '<g transform="translate(14 0)"><path d="M140 150 c-10 -12 -28 -4 -22 12 c4 10 18 18 24 24 c6 -6 20 -14 24 -24 c6 -16 -12 -24 -22 -12z" fill="#ffc9c9" stroke="#e03131" stroke-width="1.5" opacity=".75"/></g>';
  D.lines = {
    intro: 'Where the catheter went in decides what you watch. <b>Arteries</b> (red) for coronary angiography and PCI; <b>veins</b> (blue) for a right heart cath.',
    figLabel: 'Body outline with numbered catheter access points: radial, brachial and femoral arteries, femoral and internal jugular veins',
    extra: HEART,
    start: { item: 'femoral', phase: 0 },
    outMark: 'fade',
    labels: { time: 'Time after the procedure', tap: 'Tap a numbered access point or a chip.', out: 'sheath out / band off by now', opt: 'less common' },
    items: [
      { id: 'radial', label: 'Radial artery (wrist)', short: 'Radial artery', pin: [36, 286], out: 2,
        draw: '<path class="t" d="M62 290 L76 206 L104 116 C124 100 146 110 154 150" stroke="#e03131" stroke-width="2.5" stroke-dasharray="5 4"/><rect x="50" y="280" width="26" height="12" rx="4" fill="#4dabf7" stroke="#1971c2" stroke-width="1.5" transform="rotate(-10 63 286)"/>',
        check: ['<b>Compression band</b>: deflate stepwise per protocol (e.g., a few mL every 10–15 min); re-inflate if it oozes', 'Hand: color, warmth, cap refill, sensation, motion; radial + ulnar pulses', '<b>Patent hemostasis</b>: with the band on, press the ulnar artery: a pleth wave on the thumb = radial still open'],
        normal: ['Sitting up and walking soon after; small bruise at the wrist'],
        flag: ['Hand pain, numbness, pallor or a dusky thumb', 'Tense, swollen, painful forearm: hematoma → <b>forearm compartment syndrome</b>', 'No radial pulse later: <b>radial artery occlusion</b> (often silent: ulnar takes over)'],
        outText: 'Band off: clean dressing; keep checking the hand. No BP cuff, IV or heavy lifting with that arm per protocol.' },
      { id: 'brachial', label: 'Brachial artery (elbow)', short: 'Brachial artery', pin: [52, 200], out: 2, opt: true,
        draw: '<path class="t" d="M76 210 L104 116 C124 100 146 110 154 150" stroke="#e03131" stroke-width="2" stroke-dasharray="2 4"/><circle cx="76" cy="210" r="5" fill="#e03131"/>',
        check: ['Hand perfusion and the median nerve (thumb–index sensation, grip)', 'Arm straight per protocol'],
        normal: ['Used when radial and femoral are unsuitable'],
        flag: ['A small hematoma here can <b>compress the median nerve</b>: numbness, weak grip', 'Cool, pale hand: brachial occlusion (end artery: no backup like the ulnar)'] },
      { id: 'femoral', label: 'Femoral artery (groin)', short: 'Femoral artery', pin: [96, 318], out: 1,
        draw: '<path class="t" d="M128 300 C134 250 152 200 158 128 C154 110 146 118 150 140" stroke="#e03131" stroke-width="2.5" stroke-dasharray="5 4"/><path class="t" d="M128 300 L112 322" stroke="#495057" stroke-width="4"/><rect x="104" y="318" width="12" height="10" rx="2" fill="#495057"/>',
        check: ['Site + dressing: ooze, <b>hematoma (mark the edges)</b>, bruit, pulsatile mass', 'Pedal pulses vs the <b>pre-cath marks</b>; color, warmth, sensation, motion', 'Leg straight, <b>HOB ≤ 30°</b>, bedrest per closure (≈ 2 h device, 4–6 h manual)'],
        normal: ['Soft groin, dry dressing, pulses equal to baseline'],
        flag: ['<b>Back / flank pain + ↓ BP, ↑ HR, ↓ Hgb</b> with a soft groin: <b>retroperitoneal bleed</b>', 'Expanding hematoma; pulsatile mass or new bruit (pseudoaneurysm, AV fistula)', 'Cool, pale, pulseless, numb leg: <b>limb ischemia</b>'],
        outText: 'Sheath out (manual pressure or closure device): bedrest, site and pulse checks continue.' },
      { id: 'fvein', label: 'Femoral vein (right heart cath)', short: 'Femoral vein', pin: [132, 332], out: 1,
        draw: '<path class="t" d="M140 304 C146 250 150 200 150 160" stroke="#1971c2" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="140" cy="304" r="4.5" fill="#1971c2"/>',
        check: ['Site: ooze, hematoma; leg straight while the sheath is in', 'Rhythm during and after (catheter through the RA and RV)'],
        normal: ['Low pressure: hemostasis is quick (often minutes of pressure)'],
        flag: ['Leg swelling, pain: venous thrombosis', 'Often next to an arterial puncture: check both'],
        outText: 'Venous sheath out: short pressure, then routine checks.' },
      { id: 'ij', label: 'Internal jugular vein (neck)', short: 'IJ vein', pin: [94, 70], out: 1,
        draw: '<path class="t" d="M140 82 C142 110 146 130 150 156" stroke="#1971c2" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="140" cy="82" r="4.5" fill="#1971c2"/>',
        check: ['Right heart cath: <b>RA, RV, PA, wedge pressures</b>, cardiac output', 'If a PA catheter stays in: level + zero, waveform, no spontaneous wedge'],
        normal: ['Sheath out: pressure, sit up; site dry'],
        flag: ['Neck hematoma, stridor, ↓ SpO₂ (airway)', 'New dyspnea, ↓ breath sounds: pneumothorax (rare)'],
        outText: 'Sheath out, unless a PA catheter is left for monitoring.' }
    ],
    phases: [
      { id: 'h0', label: '0 h', sub: 'arrival', sev: 'critical', title: 'Back from the lab: sheath or band in place',
        course: ['Handoff: access, closure, stents, heparin / bivalirudin and last <b>ACT</b>, contrast volume', 'VS + site + distal pulses <b>q15 min × 4</b>', '12-lead ECG; ask about chest pain'],
        problems: [{ label: 'Access bleeding', sev: 'critical' }, { label: 'Acute stent thrombosis', sev: 'critical' }, { label: 'Contrast reaction', sev: 'severe' }, { label: 'Dysrhythmia', sev: 'moderate' }] },
      { id: 'h1', label: '1–2 h', sub: 'sheath pull', sev: 'severe', title: 'Femoral sheath out; radial band deflating',
        course: ['Femoral sheath out when <b>ACT &lt; 150–180 s</b> (per protocol): pressure above the puncture', '<b>Atropine + fluids ready</b> for a vasovagal reaction', 'Radial band: stepwise deflation; VS + site <b>q30 min × 2</b>'],
        problems: [{ label: 'Vasovagal', sev: 'severe' }, { label: 'Hematoma', sev: 'moderate' }, { label: 'Retroperitoneal bleed', sev: 'critical' }] },
      { id: 'h4', label: '2–6 h', sub: 'bedrest ends', sev: 'moderate', title: 'Up and walking (per closure type)',
        course: ['Femoral: up after ≈ 2 h (closure device) or 4–6 h (manual pressure)', 'First walk with help; recheck the site after', 'Then VS + site <b>q1h</b>; push oral fluids'],
        problems: [{ label: 'Rebleed on standing', sev: 'severe' }, { label: 'Retroperitoneal bleed', sev: 'critical' }, { label: 'Urinary retention', sev: 'mild' }] },
      { id: 'd1', label: '24–72 h', sub: 'next days', sev: 'normal', title: 'Home: kidneys, site and DAPT',
        course: ['Creatinine if at risk: <b>contrast AKI</b> rises over 24–72 h', 'Metformin back only once kidney function is rechecked (if held)', 'Teach: <b>never stop DAPT early</b>; site care; when to call'],
        problems: [{ label: 'Contrast AKI', sev: 'severe' }, { label: 'Pseudoaneurysm / AV fistula', sev: 'moderate' }, { label: 'Subacute stent thrombosis', sev: 'critical' }, { label: 'Cholesterol emboli', sev: 'moderate' }] }
    ],
    note: 'Teaching picture: closure times, bedrest and check schedules vary by device and unit protocol. Peripheral angiography and stents, EVAR, CEA: <a href="vascular-interventions.html">vascular interventions</a>. Impella / IABP access: <a href="../shock/cardiogenic.html#mcs">cardiogenic shock (MCS)</a>.'
  };

  /* ---------- 1c) what happens in the cath lab (LessonUI flashcards) ---------- */
  var ART = {
    angio: '<svg viewBox="0 0 160 80" role="img" aria-label="Catheter tip in a coronary artery with contrast filling the branches"><path d="M10 74 C40 70 54 50 62 30" fill="none" stroke="#868e96" stroke-width="4"/><path d="M62 30 C80 20 110 22 150 14M88 23 C100 40 118 52 146 60M110 20 C120 30 130 34 150 36" fill="none" stroke="#e03131" stroke-width="5" stroke-linecap="round"/><path d="M62 30 C80 20 110 22 150 14M88 23 C100 40 118 52 146 60M110 20 C120 30 130 34 150 36" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 5" stroke-linecap="round"/><text x="12" y="16" font-size="11" font-weight="700" fill="#1864ab">dye → pictures</text></svg>',
    pci: '<svg viewBox="0 0 160 80" role="img" aria-label="Balloon opening a narrowed artery and a mesh stent left behind"><path d="M6 24 H70 M6 56 H70" stroke="#e03131" stroke-width="4"/><path d="M28 24 q10 10 20 0 M28 56 q10 -10 20 0" fill="#f6c343" stroke="#e8a400" stroke-width="2"/><ellipse cx="38" cy="40" rx="14" ry="7" fill="#74c0fc" stroke="#1971c2" stroke-width="1.5"/><path d="M90 22 H154 M90 58 H154" stroke="#e03131" stroke-width="4"/><path d="M104 24 l8 32 l8 -32 l8 32 l8 -32" fill="none" stroke="#495057" stroke-width="2"/><path d="M104 56 l8 -32 l8 32 l8 -32 l8 32" fill="none" stroke="#495057" stroke-width="2"/><text x="20" y="76" font-size="10" fill="#5b6b7d">balloon</text><text x="104" y="76" font-size="10" fill="#5b6b7d">stent</text></svg>',
    rhc: '<svg viewBox="0 0 160 80" role="img" aria-label="Right heart catheter through the right atrium, right ventricle and pulmonary artery"><rect x="6" y="40" width="36" height="30" rx="8" fill="#d0ebff" stroke="#1971c2"/><rect x="50" y="40" width="44" height="30" rx="8" fill="#d0ebff" stroke="#1971c2"/><path d="M98 40 C108 20 124 14 154 14" fill="none" stroke="#1971c2" stroke-width="8" stroke-linecap="round" opacity=".35"/><path d="M14 62 C30 52 44 64 62 56 C80 48 92 50 100 38 C110 24 128 18 150 16" fill="none" stroke="#343a40" stroke-width="2.5"/><text x="16" y="36" font-size="10" font-weight="700" fill="#1864ab">RA</text><text x="62" y="36" font-size="10" font-weight="700" fill="#1864ab">RV</text><text x="120" y="34" font-size="10" font-weight="700" fill="#1864ab">PA</text></svg>',
    ffr: '<svg viewBox="0 0 160 80" role="img" aria-label="Pressure wire across a narrowing: distal over proximal pressure"><path d="M6 26 H60 q12 8 24 0 H154 M6 54 H60 q12 -8 24 0 H154" fill="none" stroke="#e03131" stroke-width="4"/><path d="M6 40 H140" stroke="#343a40" stroke-width="1.6"/><circle cx="124" cy="40" r="4" fill="#f08c00"/><text x="20" y="18" font-size="10" fill="#5b6b7d">Pa</text><text x="116" y="18" font-size="10" fill="#5b6b7d">Pd</text><text x="40" y="76" font-size="11" font-weight="800" fill="#c92a2a">Pd / Pa ≤ 0.80 → treat</text></svg>',
  };
  D.flashcards = {
    labels: { tap: 'In the lab: tap a card to flip it' },
    items: [
      { id: 'angio', title: 'Coronary angiography', sub: 'diagnostic cath', icon: 'search', tag: 'look', art: ART.angio,
        front: 'Contrast through a catheter shows <b>where and how tight</b> the narrowings are (± LVEDP, ventriculogram).',
        back: { groups: [{ label: 'Nursing care', icon: 'check', items: ['Site + pulses per protocol', 'Contrast: kidneys, allergy history', 'Sedation: moderate (airway, SpO₂, recovery)'] }, { label: 'Result', icon: 'info', sev: 'moderate', items: ['Medical therapy, PCI or CABG (heart team): see <a href="acs.html">ACS</a>'] }] } },
      { id: 'pci', title: 'PCI: balloon + stent', sub: 'percutaneous coronary intervention', icon: 'balloon', tag: 'treat', art: ART.pci,
        front: 'A <b>balloon</b> opens the narrowing; a <b>drug-eluting stent</b> holds it open. Heparin or bivalirudin on board.',
        back: { groups: [{ label: 'Nursing care', icon: 'check', items: ['12-lead after; any chest pain = repeat ECG', '<b>DAPT</b>: aspirin + P2Y12 inhibitor, every dose', 'ACT before a femoral sheath pull'] }, { label: 'Danger', icon: 'warn', sev: 'critical', items: ['Stent thrombosis: chest pain + ST elevation', 'Perforation → <a href="cardiac-tamponade.html">tamponade</a>'] }] } },
      { id: 'rhc', title: 'Right heart cath', sub: 'venous: IJ or femoral', icon: 'gauge', tag: 'measure', art: ART.rhc,
        front: 'Through the RA, RV and PA: <b>filling pressures</b>, wedge, CO and SvO₂ (HF, pulmonary hypertension).',
        back: { groups: [{ label: 'Nursing care', icon: 'check', items: ['Rhythm: ectopy as it crosses the RV', 'Venous site: short pressure', 'If a PA catheter stays: level, zero, waveform'] }, { label: 'Watch', icon: 'warn', sev: 'severe', items: ['Ectopy / VT; new RBBB → complete heart block if LBBB already (pacing ready)', 'Hemoptysis: PA injury (rare)'] }] } },
      { id: 'ffr', title: 'FFR / iFR', sub: 'is it really tight?', icon: 'wire', tag: 'measure', art: ART.ffr,
        front: 'Pressure beyond the narrowing vs aortic pressure. <b>FFR ≤ 0.80</b> (iFR ≤ 0.89) = flow-limiting: stent it.',
        back: { groups: [{ label: 'Nursing care', icon: 'check', items: ['Adenosine (FFR): brief flushing, dyspnea, chest tightness, AV block: expected, short-lived', 'Same site care as angiography'] }] } }
    ]
  };

  /* ---------- 2) bedside: monitor + patient hotspots (4 post-cath patients) ---------- */
  var HGB_T = { key: 'hgb', label: 'Hgb', unit: 'g/dL', dec: 1, calc: function (v) { return v.hgb; } };
  var PAIN_T = { key: 'pain', label: 'Pain', unit: '/10', calc: function (v) { return v.pain; } };
  // Normal 126/74 → MAP 91.  RP bleed 86/52 → MAP 63.  Vasovagal 78/44 → MAP 55.  Stent thrombosis 146/88 → MAP 107.
  var V_OK = { hr: 72, sbp: 126, dbp: 74, spo2: 98, rr: 16, temp: 36.8, pleth: 0.9, rhythm: 'sinus', st: 0, lead: 'II', uo: 80, hgb: 13.4, pain: 1 };
  var V_RP = { hr: 116, sbp: 86, dbp: 52, spo2: 97, rr: 22, temp: 36.5, pleth: 0.4, rhythm: 'sinus', st: 0, lead: 'II', uo: 18, hgb: 10.2, pain: 7 };
  var V_VV = { hr: 42, sbp: 78, dbp: 44, spo2: 96, rr: 18, temp: 36.6, pleth: 0.45, rhythm: 'sinus', rhythmLabel: 'Sinus brady 42', st: 0, lead: 'II', uo: 50, hgb: 13.0, pain: 3 };
  var V_ST = { hr: 102, sbp: 146, dbp: 88, spo2: 95, rr: 24, temp: 36.9, pleth: 0.7, rhythm: 'sinus', rhythmLabel: 'Sinus tach · ST ↑ II, III, aVF', st: 3, lead: 'II', uo: 45, hgb: 13.1, pain: 8 };
  D.bedside = {
    stageTitle: 'Patient',
    infoTitle: 'what gives it away',
    signsTitle: 'Key pearls',
    signsIcon: 'star',
    monitorTitle: 'CVICU · Bed 3',
    bagLabel: 'NS',
    mapTarget: 65,
    teaching: 'After a cath, a low BP has three usual causes: <b>bleeding</b> (fast HR), <b>vasovagal</b> (slow HR) and the <b>heart</b> itself (new ST changes, tamponade).',
    pearls: [
      { icon: 'heart', text: '<b>HR is the tiebreaker</b>: ↓ BP + ↑ HR = bleeding until proven otherwise. ↓ BP + ↓ HR + nausea, sweating = vasovagal.' }
    ],
    extras: [HGB_T, PAIN_T, 'uo'],
    ranges: { hgb: { lo: 11, critLo: 8 }, pain: { hi: 3, critHi: 6 }, uo: { lo: 35, critLo: 20 } },
    infoRows: [{ key: 'exam', label: 'Exam' }, { key: 'num', label: 'Numbers' }, { key: 'clue', label: 'Clue' }, { key: 'plan', label: 'Do' }],
    stages: [
      { id: 'ok', label: 'Expected recovery (radial PCI)', short: 'Expected', sub: 'radial PCI', sev: 'normal', tag: 'Routine',
        vitals: V_OK,
        patient: { pallor: 0, mottle: 0, sweat: 0, cyan: 0, mental: 0, neck: 0, urine: 0.55, conc: 0.3, edema: 0, crackles: 0, rr: 16, trachea: 0 },
        info: { exam: 'Right radial PCI 1 h ago; band on; hand pink, warm, cap refill < 2 s; no pain', num: 'BP 126/74 (MAP 91), HR 72; SpO₂ 98%; Hgb 13.4', clue: 'Thumb pleth wave present with the ulnar pressed (patent hemostasis)', plan: 'Band deflation per protocol; VS + hand q15 min × 4; fluids; teach DAPT' } },
      { id: 'rp', label: 'Retroperitoneal bleed (femoral)', short: 'RP bleed', sub: 'femoral', sev: 'critical', tag: 'Rapid response',
        vitals: V_RP,
        patient: { pallor: 0.7, mottle: 0.15, sweat: 0.5, cyan: 0, mental: 1, neck: -0.6, urine: 0.2, conc: 0.7, edema: 0, crackles: 0, rr: 22, trachea: 0 },
        info: { exam: 'Femoral PCI 3 h ago: new back and flank pain 7/10, restless; groin soft, no hematoma', num: 'BP 86/52 (MAP 63), HR 116; Hgb 13.6 → 10.2; UO 18 mL/h', clue: 'Hypotension + tachycardia + falling Hgb with nothing visible: the blood is behind the peritoneum', plan: 'Flat, pressure above the puncture, rapid response; fluids / blood; hold anticoagulant per order; CT' } },
      { id: 'vv', label: 'Vasovagal during sheath removal', short: 'Vasovagal', sub: 'sheath pull', sev: 'severe', tag: 'Atropine + fluids',
        vitals: V_VV,
        patient: { pallor: 0.8, mottle: 0, sweat: 0.85, cyan: 0, mental: 1, neck: 0, urine: 0.45, conc: 0.4, edema: 0, crackles: 0, rr: 18, trachea: 0 },
        info: { exam: 'Femoral sheath being pulled: nausea, yawning, sweaty, pale, light-headed', num: 'BP 78/44 (MAP 55), HR 42 (was 76); groin soft', clue: '↓ HR with ↓ BP during groin pressure or pain = vagal reflex (not bleeding)', plan: 'Keep holding pressure; flat; atropine + IV fluid bolus per protocol; lighter pressure if too firm' } },
      { id: 'st', label: 'Stent thrombosis (reocclusion)', short: 'Stent clot', sub: 'ST elevation', sev: 'critical', tag: 'STEMI alert',
        vitals: V_ST,
        patient: { pallor: 0.4, mottle: 0, sweat: 0.8, cyan: 0.05, mental: 1, neck: 0, urine: 0.4, conc: 0.5, edema: 0, crackles: 0.15, rr: 24, trachea: 0 },
        info: { exam: 'RCA stent 5 h ago: crushing chest pressure 8/10, same as before the cath; sweaty', num: 'BP 146/88 (MAP 107), HR 102; SpO₂ 95%', clue: 'New ST elevation II, III, aVF; missed the evening P2Y12 dose (vomited)', plan: '12-lead now + right-sided leads (V4R), STEMI alert, back to the lab; aspirin; NTG only if BP allows and no RV infarct' } }
    ],
    hotspots: [
      { id: 'skin', x: 254, y: 96, ax: 216, ay: 140, icon: 'thermo', title: 'Skin + mentation', short: 'Skin',
        look: ['Pale, sweaty, restless = bleeding (or vasovagal, or ischemia)', 'Hives, flushing, lip swelling = contrast reaction', 'New confusion, droop, weak side = stroke: stroke alert'],
        now: ['Pink, warm, calm', 'Pale, clammy, restless', 'Pale, sweaty, yawning, nauseated', 'Sweaty, anxious, gripping the chest'] },
      { id: 'chest', x: 338, y: 168, ax: 258, ay: 200, icon: 'heart', title: 'Chest pain', short: 'Chest',
        look: ['Pain like before the cath = stent thrombosis until proven otherwise: 12-lead now', 'Pain + ↓ BP + JVD + muffled sounds: tamponade (perforation)', 'Some chest discomfort right after PCI is common: still get the ECG'],
        now: ['None', 'None', 'None; nauseated', 'Crushing pressure 8/10'] },
      { id: 'back', x: 120, y: 330, ax: 262, ay: 262, icon: 'user', title: 'Back, flank + belly', short: 'Back / flank',
        look: ['New back, flank or lower-abdominal pain after femoral access = retroperitoneal bleed until proven otherwise', 'Late: flank bruising (Grey Turner sign); don\'t wait for it'],
        now: ['Comfortable', 'Back + flank pain 7/10', 'Groin aches under the pressure', 'None'] },
      { id: 'site', x: 300, y: 336, ax: 300, ay: 254, icon: 'bandage', title: 'Access site', short: 'Site',
        look: ['Dressing, ooze, hematoma (mark its edges and time)', 'Bruit or pulsatile mass: pseudoaneurysm; continuous bruit + thrill: AV fistula', 'Radial: band volume and timing; forearm swelling'],
        now: ['Radial band dry; forearm soft', 'Groin soft, dry, no hematoma', 'Sheath out; pressure being held; dry', 'Radial band off; wrist dry, soft'] },
      { id: 'limb', x: 548, y: 140, ax: 604, ay: 214, icon: 'legs', title: 'Distal pulses + limb', short: 'Pulses',
        look: ['Compare with the pre-cath marks: pulse, color, warmth, cap refill, sensation, motion', '6 P\'s: pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia (cold)'],
        now: ['Hand warm, radial + ulnar pulses', 'Pedal pulses present, feet cool', 'Pedal pulses present (Doppler)', 'Hand warm'] },
      { id: 'ecg', x: 500, y: 52, icon: 'ecg', title: 'ECG', short: 'ECG',
        look: ['ST elevation in the stented territory = reocclusion', 'Inferior ST↑: get V4R before nitrates (RV infarct)', 'Bradycardia: vasovagal or RCA ischemia; VT / VF: reperfusion, ischemia', 'Compare with the post-procedure 12-lead'],
        now: ['Sinus 72; ST baseline', 'Sinus tach 116', 'Sinus brady 42', 'ST ↑ 3 mm II, III, aVF'] },
      { id: 'labs', x: 420, y: 52, icon: 'flask', title: 'Labs', short: 'Labs',
        look: ['Hgb / Hct trend; type + crossmatch if bleeding', 'ACT before a sheath pull; platelets (HIT, GP IIb/IIIa)', 'Creatinine at 24–72 h if at risk; K⁺'],
        now: ['Hgb 13.4; creatinine 0.9', 'Hgb 13.6 → 10.2', 'ACT 148 s before the pull', 'Troponin rising; K⁺ 4.1'] },
      { id: 'uo', x: 580, y: 52, icon: 'kidney', title: 'Urine output', short: 'Urine',
        look: ['Hourly when unstable: < 0.5 mL/kg/h = poor perfusion or early AKI', 'Contrast works as an osmotic diuretic at first; keep up with fluids', 'Can\'t void lying flat? Bladder scan before a catheter'],
        now: ['80 mL/h', '18 mL/h, dark', '50 mL/h', '45 mL/h'] }
    ]
  };

  /* ---------- 3) before and after (CardioUI classify, 2 sets) ---------- */
  var RPP = [{ key: 'do', label: 'Do' }, { key: 'why', label: 'Why' }];
  D.prepost = {
    label: 'Pick',
    note: 'Check timing, bedrest and hold rules are typical teaching values: follow your protocol and the proceduralist\'s orders.',
    sets: [
      { id: 'before', label: 'Before', sub: 'prep', icon: 'list', compareLabel: 'Compare all', rows: RPP, cols: 5, colsSm: 3,
        items: [
          { id: 'consent', label: 'Consent + allergies', short: 'Allergies', sub: 'consent', sev: 'info', text: 'Consent signed; ask about <b>prior contrast reactions</b>.',
            rows: { do: 'Prior contrast reaction → <b>premedicate per protocol</b> · <b>Shellfish / iodine allergy is NOT a reason</b> to withhold or premedicate', why: 'Contrast reactions are not caused by "iodine"' } },
          { id: 'labs', label: 'Labs', short: 'Labs', sub: 'baseline', sev: 'info', text: 'Baselines you will compare against later.',
            rows: { do: '<b>Creatinine / eGFR</b>, K⁺ · INR, aPTT, <b>Hgb, platelets</b> · pregnancy test if applicable', why: 'Kidney, bleeding and HIT baselines; radiation in pregnancy' } },
          { id: 'meds', label: 'Hold or adjust meds', short: 'Meds', sub: 'hold / adjust', sev: 'moderate', text: 'Who decides is the proceduralist; you make sure it happened.',
            rows: { do: '<b>Metformin</b>: hold if eGFR &lt; 30 / AKI, or per lab protocol for arterial studies · <b>Warfarin / DOACs</b>: held per order · <b>Insulin</b> ↓ while NPO', why: 'Lactic acidosis; access bleeding; hypoglycemia' } },
          { id: 'kidney', label: 'Kidney protection', short: 'Kidneys', sub: 'CI-AKI', sev: 'severe', text: 'Contrast-associated AKI: risk is highest with eGFR &lt; 30 or AKI.',
            rows: { do: 'At risk: <b>IV isotonic saline</b> before + after per order · stop NSAIDs · <b>No N-acetylcysteine, no bicarbonate</b>', why: 'IV isotonic volume is the only recommended prophylaxis (ACR–NKF 2020); keep contrast volume low (2021 revascularization guideline)' } },
          { id: 'pulses', label: 'Baseline pulses', short: 'Pulses', sub: 'mark them', sev: 'info', text: 'You can\'t call a pulse "weaker" without a baseline.',
            rows: { do: '<b>Mark pedal pulses</b> (DP, PT) · radial + ulnar · NPO, IV access', why: 'Post-cath limb checks compare with these marks' } }
        ] },
      { id: 'after', label: 'After', sub: 'recovery', icon: 'clock', compareLabel: 'Compare all', rows: RPP, cols: 5, colsSm: 3,
        items: [
          { id: 'checks', label: 'VS + site checks', short: 'Checks', sub: 'q15 → q1h', sev: 'info', text: 'Typical schedule; follow your protocol.',
            rows: { do: '<b>q15 min × 4, q30 min × 2, then q1h</b>: VS, site, distal pulses (6 P\'s) · 12-lead for chest pain', why: 'Most bleeding and ischemia show up in the first hours' } },
          { id: 'sheath', label: 'Femoral sheath removal', short: 'Sheath pull', sub: 'ACT first', sev: 'severe', text: 'Pull when the anticoagulant has worn off.',
            rows: { do: '<b>ACT &lt; 150–180 s</b> (per protocol) · pressure <b>just above the skin puncture</b> for at least <b>15–20 min</b> (longer for larger sheaths or ongoing anticoagulation) until hemostasis · <b>Atropine + fluids ready</b>', why: 'Too early = bleeding; groin pressure triggers vasovagal reactions' } },
          { id: 'band', label: 'Radial band off', short: 'Radial band', sub: 'stepwise', sev: 'moderate', text: 'Shortest compression that stops the bleeding.',
            rows: { do: 'Deflate stepwise (e.g., 2–3 mL q10–15 min); ooze → re-inflate · <b>patent hemostasis</b> (Barbeau-type thumb pleth check)', why: 'Prolonged, occlusive compression → <b>radial artery occlusion</b>' } },
          { id: 'walk', label: 'Position + walking', short: 'Bedrest', sub: 'femoral', sev: 'moderate', text: 'Depends on the closure method.',
            rows: { do: 'Femoral: leg straight, <b>HOB ≤ 30°</b>, bedrest ≈ 2 h (device) – 4–6 h (manual) · Radial: up right away', why: 'Hip flexion and early standing reopen the puncture' } },
          { id: 'dapt', label: 'Kidneys + DAPT', short: 'Kidneys + DAPT', sub: 'next days', sev: 'critical', text: 'The two late killers: AKI and stent thrombosis.',
            rows: { do: 'Creatinine at 24–72 h if at risk · <b>DAPT</b>: never stop early (even for dental work) without the cardiologist', why: 'Stopping DAPT early is the strongest risk factor for stent thrombosis' } }
        ] },
      { id: 'rf', label: 'Radial vs femoral', sub: 'access', icon: 'vessel', compareLabel: 'Side by side', startCompare: true,
        rows: [{ key: 'bleed', label: 'Bleeding risk' }, { key: 'comfort', label: 'Comfort + walking' }, { key: 'check', label: 'Check' }, { key: 'watch', label: 'Watch for' }, { key: 'close', label: 'Closure' }],
        items: [
          { id: 'radial', label: 'Radial (wrist)', short: 'Radial', sub: 'preferred', sev: 'normal', text: 'Small artery, easy to compress, with a <b>backup</b> (the ulnar). Preferred for most coronary procedures (2021 revascularization guideline).',
            rows: { bleed: '<b>Lower</b>: fewer site bleeds + vascular injuries', comfort: 'Sit up and walk right away', check: 'Band deflation, hand, <b>patent hemostasis</b>', watch: 'Occlusion, spasm, forearm hematoma', close: '<b>Compression band</b>' } },
          { id: 'femoral', label: 'Femoral (groin)', short: 'Femoral', sub: 'large-bore', sev: 'severe', text: 'Large artery: needed for big devices (Impella, large-bore sheaths, some complex PCI).',
            rows: { bleed: '<b>Higher</b>: can bleed out of sight (retroperitoneum)', comfort: 'Bedrest, <b>leg straight, HOB ≤ 30°</b>, 2–6 h', check: 'Groin, <b>pedal pulses</b>, back pain, BP + HR', watch: 'RP bleed, hematoma, pseudoaneurysm, AV fistula, ischemia', close: 'Manual pressure or a <b>closure device</b>' } }
        ] }
    ]
  };

  /* ---------- 4) complications explorer (CardioUI classify: site / heart / systemic) ---------- */
  var R4 = [{ key: 'when', label: 'When' }, { key: 'look', label: 'Look for' }, { key: 'do', label: 'Do' }];
  D.classify = {
    label: 'Where',
    note: 'Coronary perforation and tamponade: <a href="cardiac-tamponade.html">tamponade lesson</a>. Peripheral and carotid procedures: <a href="vascular-interventions.html">vascular interventions</a>.',
    sets: [
      { id: 'site', label: 'Site', sub: 'access + limb', icon: 'bandage', compareLabel: 'Compare all', rows: R4, cols: 7, colsSm: 4,
        items: [
          { id: 'hem', label: 'Hematoma', short: 'Hematoma', sub: 'most common', sev: 'moderate', text: 'Blood collecting under the skin at the puncture.',
            rows: { when: 'Hours; on sheath pull or standing', look: 'Swelling, firmness, bruising; ooze', do: 'Firm manual pressure above the site; <b>mark the edges</b> + time; notify if it grows' } },
          { id: 'rp', label: 'Retroperitoneal bleed', short: 'RP bleed', sub: 'hidden', sev: 'critical', text: 'High femoral puncture (above the inguinal ligament) bleeds backward, out of sight.',
            rows: { when: 'Hours (up to ≈ 24 h)', look: '<b>Back, flank or lower-abdominal pain</b>, ↓ BP, ↑ HR, ↓ Hgb, soft groin', do: 'Flat; manual pressure above the puncture (may slow, rarely stops, an RP bleed); rapid response; fluids / blood; hold anticoagulant per order; <b>CT</b> when stable; IR / surgery' } },
          { id: 'psa', label: 'Pseudoaneurysm', short: 'Pseudo-aneurysm', sub: 'pulsatile', sev: 'severe', text: 'The hole stays open: a blood-filled sac that still connects to the artery.',
            rows: { when: '1–3 days', look: '<b>Pulsatile mass + systolic bruit</b>, pain', do: 'Notify; duplex ultrasound; <b>US-guided compression or thrombin injection</b>; surgery if large' } },
          { id: 'avf', label: 'AV fistula', short: 'AV fistula', sub: 'continuous', sev: 'moderate', text: 'The needle went through artery and vein: they now connect.',
            rows: { when: 'Days', look: '<b>Continuous ("machinery") bruit + thrill</b>; usually no mass', do: 'Notify; duplex US; many close on their own; repair if large or symptomatic' } },
          { id: 'isch', label: 'Arterial thrombosis / limb ischemia', short: 'Limb ischemia', sub: '6 P\'s', sev: 'critical', text: 'Clot, dissection or the closure device blocks flow.',
            rows: { when: 'Hours', look: '<b>6 P\'s</b>: pain, pallor, pulselessness, paresthesia, paralysis, cold', do: 'Compare with the marks; Doppler; notify STAT: thrombectomy / surgery. Time = muscle' } },
          { id: 'rao', label: 'Radial artery occlusion', short: 'Radial occlusion', sub: 'often silent', sev: 'moderate', text: 'The radial artery clots after the procedure.',
            rows: { when: 'Hours–days', look: 'No radial pulse; hand usually fine (ulnar supply)', do: 'Prevent: <b>patent hemostasis</b>, short band time, adequate heparin. Treat per provider (ulnar compression, anticoagulation)' } },
          { id: 'cs', label: 'Forearm compartment syndrome', short: 'Forearm', sub: 'compartment', sev: 'critical', text: 'Bleeding into the tight forearm compartments.',
            rows: { when: 'Hours', look: '<b>Pain out of proportion</b>, tense swelling, pain on passive finger stretch, numbness', do: 'Notify STAT; don\'t elevate above the heart; measure; fasciotomy' } }
        ] },
      { id: 'heart', label: 'Heart', sub: 'coronary + rhythm', icon: 'heart', compareLabel: 'Compare all', rows: R4,
        items: [
          { id: 'stent', label: 'Stent thrombosis', short: 'Stent clot', sub: 'reocclusion', sev: 'critical', text: 'A clot inside the new stent: a new STEMI.',
            rows: { when: '<b>Acute</b> &lt; 24 h, <b>subacute</b> ≤ 30 days, late after', look: '<b>Chest pain + ST elevation</b> in that territory; VT / VF', do: '12-lead, STEMI alert, back to the lab; ask about missed DAPT doses' } },
          { id: 'perf', label: 'Coronary dissection / perforation', short: 'Perforation', sub: '→ tamponade', sev: 'critical', text: 'A wire or balloon tears the artery: blood leaks into the pericardium.',
            rows: { when: 'In the lab or hours later', look: 'Chest pain, ↓ BP, ↑ HR, JVD, muffled sounds, pulsus paradoxus', do: 'Notify; echo; <b>pericardiocentesis</b>; reverse heparin per order. <a href="cardiac-tamponade.html">Tamponade</a>' } },
          { id: 'arr', label: 'Dysrhythmias', short: 'Rhythm', sub: 'brady / VT', sev: 'severe', text: 'Catheter irritation, ischemia, reperfusion, vagal tone.',
            rows: { when: 'Lab → first hours', look: 'Bradycardia (vasovagal, RCA); VT / VF; AF', do: 'Treat per ACLS; atropine for vagal brady; K⁺ / Mg²⁺; 12-lead' } },
          { id: 'vaso', label: 'Vasovagal reaction', short: 'Vasovagal', sub: 'sheath pull', sev: 'severe', text: 'Pain and groin pressure trigger a vagal reflex.',
            rows: { when: 'Sheath pull, first standing', look: '↓ HR + ↓ BP, nausea, yawning, sweating, pallor', do: 'Keep the pressure on; flat; <b>atropine + IV fluids</b>; adequate pain control first' } }
        ] },
      { id: 'sys', label: 'Systemic', sub: 'whole patient', icon: 'user', compareLabel: 'Compare all', rows: R4, cols: 5, colsSm: 3,
        items: [
          { id: 'stroke', label: 'Stroke / TIA', short: 'Stroke', sub: 'emboli', sev: 'critical', text: 'Debris or clot knocked loose in the aorta, or air.',
            rows: { when: 'During → 24 h', look: 'Facial droop, weakness, speech, vision change', do: '<b>Stroke alert</b>, last known well, CT; hold anticoagulants until bleed excluded' } },
          { id: 'contrast', label: 'Contrast reaction', short: 'Contrast', sub: 'mild → severe', sev: 'severe', text: 'Allergic-like (anaphylactoid) reaction to iodinated contrast.',
            rows: { when: 'Minutes (delayed rash: hours–days)', look: 'Mild: hives, itch. Severe: wheeze, stridor, ↓ BP', do: 'Stop contrast; ABC; <b>epinephrine IM</b> for severe; fluids, O₂; antihistamine; document for next time' } },
          { id: 'aki', label: 'Contrast-associated AKI', short: 'AKI', sub: 'CI-AKI', sev: 'severe', text: 'Creatinine rise after contrast in a vulnerable kidney.',
            rows: { when: 'Creatinine ↑ at <b>24–72 h</b>, peaks ≈ 3–5 days', look: '↑ creatinine (≥ 0.3 mg/dL), ↓ UO', do: 'Fluids per order; avoid nephrotoxins; hold metformin; I&amp;O, daily creatinine' } },
          { id: 'chol', label: 'Cholesterol emboli', short: 'Chol. emboli', sub: 'blue toes', sev: 'moderate', text: 'Cholesterol crystals showered from aortic plaque.',
            rows: { when: 'Days–weeks', look: '<b>Livedo reticularis, blue toes with pulses</b>, AKI, eosinophilia', do: 'Notify; supportive care; protect the kidneys' } },
          { id: 'hit', label: 'Heparin-induced thrombocytopenia', short: 'HIT', sub: 'platelets ↓', sev: 'severe', text: 'Antibody reaction to heparin: low platelets, new clots.',
            rows: { when: '5–10 days after heparin (sooner if recent exposure)', look: 'Platelets ↓ &gt; 50%, new thrombosis', do: '<b>Stop all heparin</b> (flushes too); non-heparin anticoagulant (argatroban, bivalirudin) per order' } }
        ] }
    ]
  };

  /* ---------- 5) fix it ---------- */
  D.fix = { steps: [
    { icon: 'user', title: 'Handoff + ABCs', bullets: ['Procedure, vessel + stents, <b>access site and closure</b>, sheath in or out', 'Anticoagulant given and <b>last ACT</b>; contrast volume; sedation; complications', 'Airway and SpO₂ after moderate sedation; full set of VS'] },
    { icon: 'bandage', title: 'Site + limb', bullets: ['Site: ooze, <b>hematoma (mark it)</b>, bruit; dressing dry', 'Distal pulses vs <b>pre-cath marks</b>; color, warmth, sensation, motion', 'Checks <b>q15 min × 4, q30 min × 2, then q1h</b> (per protocol)'],
      warn: 'Back or flank pain + falling BP after femoral access = retroperitoneal bleed until proven otherwise. No hematoma is needed.' },
    { icon: 'ecg', title: 'Heart', bullets: ['<b>12-lead on arrival</b> and with any chest pain; compare with the lab\'s', 'Continuous ST monitoring; rhythm', 'Chest pain like before = <b>stent thrombosis</b>: STEMI pathway'] },
    { icon: 'bed', title: 'Position + sheath', bullets: ['Femoral: <b>leg straight, HOB ≤ 30°</b>, bedrest per closure', 'Sheath pull at <b>ACT &lt; 150–180 s</b>; atropine + fluids ready', 'Radial: band deflation protocol; no BP cuff or IV on that arm'] },
    { icon: 'kidney', title: 'Kidneys + meds', bullets: ['IV / oral fluids per order; UO; creatinine at 24–72 h if at risk', 'Metformin stays held if ordered; DAPT given on time', 'Teach: site care, bleeding signs, <b>never stop DAPT early</b>'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    start: 'anti',
    groups: [{ id: 'anti', label: 'Anticoagulants' }, { id: 'plt', label: 'Antiplatelets' }, { id: 'rev', label: 'Reversal + vagal' }, { id: 'kid', label: 'Contrast + kidney' }, { id: 'spasm', label: 'Spasm + chest pain' }],
    items: [
      { id: 'hep', group: 'anti', name: 'Heparin (UFH)', icon: 'syringe', tag: 'during PCI', dose: 'Weight-based IV bolus in the lab, ACT-guided (e.g., 250–300 s during PCI); usually stopped at the end',
        give: ['Anticoagulation during PCI (or ongoing per order)', 'Reversible with protamine'],
        hold: ['Before a <b>femoral sheath pull</b> until <b>ACT &lt; 150–180 s</b>', 'Active bleeding (RP bleed, hematoma)', '<b>HIT</b>: stop all heparin, flushes too'] },
      { id: 'biv', group: 'anti', name: 'Bivalirudin', icon: 'syringe', tag: 'direct thrombin inhibitor', dose: 'IV bolus + infusion in the lab; half-life ≈ 25 min (longer in kidney failure)',
        give: ['PCI anticoagulant, including patients with <b>HIT</b>', 'Short-acting: wears off fast'],
        hold: ['Before sheath removal per protocol (ACT / time since stop)', 'Bleeding: <b>protamine does not reverse it</b>; stop it and support'] },
      { id: 'prot', group: 'rev', name: 'Protamine', icon: 'syringe', tag: 'heparin reversal', dose: '≈ 1 mg per 100 units of recent heparin, <b>slow IV</b> (≤ 5 mg/min, max 50 mg)',
        give: ['Serious bleeding on <b>heparin</b> (RP bleed, perforation) per order', 'Recheck ACT / aPTT after'],
        hold: ['<b>Bivalirudin</b> or other non-heparin anticoagulants: no effect', 'Fast push: hypotension, anaphylaxis; higher risk with fish (finfish) allergy (protamine comes from salmon), prior protamine or NPH insulin, vasectomy'] },
      { id: 'asa', group: 'plt', name: 'Aspirin', icon: 'pill', tag: 'DAPT', dose: '162–325 mg load (chewed) if not on it, then 81 mg daily, indefinitely',
        give: ['Before and after PCI, for life (unless the cardiologist says otherwise)', 'With ticagrelor: keep the aspirin dose ≤ 100 mg'],
        hold: ['True aspirin allergy (desensitize or alternative per cardiology)', 'Never stop on your own for a minor bleed: ask the cardiologist'] },
      { id: 'p2y12', group: 'plt', name: 'P2Y12 inhibitor', icon: 'pill', tag: 'clopidogrel · ticagrelor · prasugrel', dose: 'Ticagrelor 180 → 90 mg BID or prasugrel 60 → 10 mg daily (preferred after ACS PCI); clopidogrel 600 → 75 mg (stable disease or others unsuitable)',
        give: ['With aspirin = <b>DAPT</b>: usually 12 months after ACS, ≈ 6 months for stable disease', 'Every dose on time: a missed or vomited dose matters'],
        hold: ['<b>Prasugrel: never with prior stroke / TIA</b>; usually avoided ≥ 75 y; &lt; 60 kg: 5 mg dose', 'Ticagrelor: dyspnea, bradycardia; strong CYP3A inhibitors', 'Active major bleeding: cardiologist decides, not the nurse'] },
      { id: 'atro', group: 'rev', name: 'Atropine', icon: 'syringe', tag: 'vasovagal', dose: '1 mg IV (repeat q3–5 min, max 3 mg; ACLS)',
        give: ['<b>Vasovagal reaction</b>: ↓ HR + ↓ BP during the sheath pull, with an IV isotonic fluid bolus', 'Symptomatic bradycardia'],
        hold: ['Tachycardia with ↓ BP: that is bleeding, not vagal tone', 'Heart transplant (no effect)'] },
      { id: 'epi', group: 'kid', name: 'Epinephrine', icon: 'syringe', tag: 'contrast anaphylaxis', dose: '0.3–0.5 mg IM (1 mg/mL), anterolateral thigh; repeat q5–15 min. IV only by experienced staff',
        give: ['Severe contrast reaction: wheeze, stridor, ↓ BP, facial or throat swelling', 'First drug: antihistamines and steroids do not replace it'],
        hold: ['No absolute contraindication in anaphylaxis', 'Mild hives alone: observe, antihistamine'] },
      { id: 'met', group: 'kid', name: 'Metformin', icon: 'pill', tag: 'hold', dose: 'Held per order at or before contrast',
        give: ['Resume when kidney function is rechecked and stable (≈ 48 h)', 'eGFR ≥ 30, no AKI: often continued (ACR); some labs hold for arterial caths (renal emboli risk): follow protocol', 'CI-AKI prevention is IV isotonic fluid per order, not a drug'],
        hold: ['<b>eGFR &lt; 30 or AKI</b>: hold at or before contrast', 'Rising creatinine after the cath'] },
      { id: 'ntg', group: 'spasm', name: 'Nitroglycerin · verapamil', icon: 'syringe', tag: 'spasm', dose: 'In the lab: intra-arterial "radial cocktail" (verapamil ± NTG, with heparin); intracoronary NTG. At the bedside: SL / IV NTG for chest pain',
        give: ['Radial and coronary <b>spasm</b> prevention (lab); chest pain after PCI per order, with a 12-lead'],
        hold: ['SBP &lt; 90, PDE-5 inhibitor in the last 24–48 h, RV infarct', 'NTG relieving pain does not rule out stent thrombosis'] }
    ]
  };

  /* ---------- 6) watch for ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'site', label: 'Site' }, { id: 'heart', label: 'Heart' }, { id: 'sys', label: 'Systemic' }],
    items: [
      { group: 'site', icon: 'user', label: 'Back / flank pain after femoral access', when: 'Retroperitoneal bleed', sev: 'critical',
        signs: ['New back, flank or lower-abdominal pain', '↓ BP, ↑ HR, ↓ Hgb; groin may look normal'],
        do: ['Flat; pressure above the puncture; rapid response', 'Fluids / blood; hold anticoagulant per order; CT'] },
      { group: 'site', icon: 'bandage', label: 'Expanding hematoma', when: 'Groin or wrist', sev: 'severe',
        signs: ['Growing swelling past your marks', 'Ooze, pain, ↓ Hgb'],
        do: ['Firm manual pressure above the site', 'Re-mark; notify; check distal pulses'] },
      { group: 'site', icon: 'legs', label: 'Cool, pale, pulseless limb', when: 'Limb ischemia', sev: 'critical',
        signs: ['Pulse weaker than the pre-cath mark', 'Pain, numbness, can\'t move toes or fingers'],
        do: ['Doppler; notify STAT', 'Keep the limb level (not elevated); prepare for imaging / surgery'] },
      { group: 'site', icon: 'hand', label: 'Hand pain or numbness with the band', when: 'Radial access', sev: 'severe',
        signs: ['Dusky or pale fingers, tingling', 'Tense, swollen forearm'],
        do: ['Check band volume and timing per protocol', 'Forearm tense + pain on finger stretch: compartment syndrome → notify STAT'] },
      { group: 'heart', icon: 'heart', label: 'Recurrent chest pain · ST changes', when: 'Stent thrombosis', sev: 'critical',
        signs: ['Pain like before the cath', 'New ST elevation in the stented territory'],
        do: ['12-lead now; STEMI alert; cardiologist', 'Ask about missed DAPT doses'] },
      { group: 'site', icon: 'gauge', label: 'Hypotension + tachycardia', when: 'Bleeding (or tamponade)', sev: 'critical',
        signs: ['SBP falling, HR rising, narrowing pulse pressure', 'JVD + muffled sounds: tamponade'],
        do: ['Look for the bleed (groin, back, belly); Hgb', 'Echo if JVD; fluids; notify'] },
      { group: 'heart', icon: 'pulse', label: 'Bradycardia + hypotension + nausea', when: 'Vasovagal', sev: 'severe',
        signs: ['HR falls with BP during pain or groin pressure', 'Yawning, sweating, pallor'],
        do: ['Keep pressure; flat', 'Atropine + fluid bolus per protocol'] },
      { group: 'sys', icon: 'kidney', label: 'Falling UO · rising creatinine', when: 'Contrast AKI', sev: 'severe',
        signs: ['UO &lt; 0.5 mL/kg/h', 'Creatinine ↑ ≥ 0.3 mg/dL at 24–72 h'],
        do: ['Fluids per order; stop nephrotoxins', 'Keep metformin held; notify'] },
      { group: 'sys', icon: 'brain', label: 'New neuro deficit', when: 'Stroke / TIA', sev: 'critical',
        signs: ['Droop, weakness, speech or vision change'],
        do: ['Stroke alert; last known well; CT'] },
      { group: 'sys', icon: 'lungs', label: 'Hives · wheeze after contrast', when: 'Contrast reaction', sev: 'critical',
        signs: ['Hives, itch, flushing', 'Wheeze, stridor, throat tightness, ↓ BP'],
        do: ['Severe: <b>epinephrine IM</b>, O₂, fluids; call for help', 'Document it for the next procedure'] }
    ]
  };

  /* ---------- 7) mini case ---------- */
  // Start 128/76 → MAP 93. Bleed 88/54 → MAP 65. After fluids + blood 102/62 → MAP 75; 108/66 → MAP 80; 114/70 → MAP 85.
  D.case = {
    title: 'Mr. T, 66: 3 hours after a femoral PCI',
    intro: 'Right femoral access, closure device; heparin infusion continued after the case per cardiology. Stable on arrival: <b>BP 128/76, HR 82</b>, Hgb 13.8. Now he calls you.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'hgb', label: 'Hgb', unit: 'g/dL' }],
    ranges: { hgb: { lo: 11, critLo: 8 } },
    start: { hr: 82, sbp: 128, dbp: 76, spo2: 97, hgb: 13.8 },
    steps: [
      { label: 'Name it', cue: '"My lower back really hurts." BP <b>88/54</b> (MAP 65), HR <b>118</b>, pale and clammy. Groin soft, dressing dry, <b>no hematoma</b>; pedal pulses present.',
        vitals: { hr: 118, sbp: 88, dbp: 54, spo2: 96 },
        options: [
          { text: 'Retroperitoneal bleed', ok: true, why: 'Back or flank pain + hypotension + <b>tachycardia</b> after femoral access = retroperitoneal bleeding until proven otherwise. The blood tracks behind the peritoneum, so the groin can look perfectly normal.' },
          { text: 'Vasovagal reaction: give atropine', why: 'Vasovagal means a <b>slow</b> heart rate. His HR is 118: this is compensation for blood loss, and atropine would only push it higher.' },
          { text: 'Back strain from lying flat', why: 'Bedrest can ache, but not with a BP of 88/54 and an HR of 118. Treating it as musculoskeletal pain misses a bleed.' },
          { text: 'Too early to tell: no hematoma yet', why: 'A retroperitoneal bleed may <b>never</b> show at the groin; flank bruising (Grey Turner) is late. Waiting for a visible sign wastes the window.' }
        ] },
      { label: 'First moves', cue: 'You suspect a retroperitoneal bleed. You are alone at the bedside.',
        options: [
          { text: 'Keep him flat, press above the puncture, call rapid response', ok: true, why: 'Flat (no hip flexion), firm <b>manual pressure just above the puncture site</b> (over the arterial hole), and help now: rapid response and the cardiologist. Stay with him.' },
          { text: 'Raise the head of the bed to 45° to ease his back', why: 'Sitting up flexes the hip and can increase bleeding from a femoral puncture, and it worsens hypotension. Keep him flat.' },
          { text: 'Give IV morphine, then recheck the vital signs in 30 min', why: 'Pain relief is fine later, but morphine drops the BP further and "recheck in 30 min" delays help for a hemorrhage.' },
          { text: 'Take the dressing off to inspect the closure device', why: 'The bleeding is not at the skin. Help, pressure and volume come first; the dressing can stay.' }
        ] },
      { label: 'Volume + labs', cue: 'Rapid response is here. One 20 G IV in the left hand.',
        options: [
          { text: 'Second large-bore IV, fluid bolus, STAT Hgb + crossmatch', ok: true, why: 'Two large-bore IVs, isotonic fluid while blood is prepared, <b>STAT Hgb / Hct, type + crossmatch</b>, coags. Transfuse per order: he is losing blood, not just water.' },
          { text: 'Start norepinephrine first, because fluids may overload his heart', why: 'He has no signs of overload: he is empty. A vasopressor squeezes an empty tank; volume (and blood) first.' },
          { text: 'Wait for the Hgb result before giving any fluid', why: 'A fresh Hgb lags behind acute bleeding. Treat the BP and HR you see now.' },
          { text: 'Give furosemide: his urine output has dropped', why: 'Low UO here means poor perfusion. A diuretic deepens the hypovolemia.' }
        ],
        after: { hr: 106, sbp: 102, dbp: 62, hgb: 9.6 } },
      { label: 'Antithrombotics', cue: 'STAT Hgb <b>9.6</b> (13.8 before). A heparin infusion is still running at 1000 units/h; he took aspirin and ticagrelor today.',
        options: [
          { text: 'Stop the heparin per order; ask about protamine', ok: true, why: 'Hold the anticoagulant per the provider (protamine may be ordered to reverse heparin). <b>Antiplatelets are the cardiologist\'s call</b>: stopping them after a fresh stent risks stent thrombosis.' },
          { text: 'Stop the aspirin and ticagrelor yourself for now', why: 'With a new stent, stopping DAPT without the cardiologist risks stent thrombosis. Report and let the team weigh bleeding vs clotting.' },
          { text: 'Keep the heparin running to protect the new stent', why: 'An active hemorrhage outweighs a heparin infusion that is no longer needed for the stent: notify and hold per order.' },
          { text: 'Give vitamin K 10 mg IV to reverse the bleeding', why: 'Vitamin K reverses warfarin, not heparin or antiplatelets. Protamine reverses heparin.' }
        ],
        after: { hr: 98, sbp: 108, dbp: 66, hgb: 9.4 } },
      { label: 'Confirm + fix', cue: 'After 2 units of PRBCs: BP 108/66, HR 98. Hgb only 9.4 → 9.5: still oozing. Pain still 5/10.',
        options: [
          { text: 'CT of abdomen + pelvis now that he is more stable', ok: true, why: '<b>CT</b> confirms the retroperitoneal hematoma and its size. Most stop with bedrest, transfusion and reversal; ongoing bleeding goes to IR (covered stent, embolization) or surgery. Serial Hgb; stay flat.' },
          { text: 'Get him up to walk and see if the back pain eases', why: 'Walking after a femoral bleed can restart it. Bedrest continues until the team clears him.' },
          { text: 'Groin ultrasound only, since the groin looks normal', why: 'Ultrasound looks at the groin (pseudoaneurysm, hematoma), not well behind the peritoneum. CT is the test for retroperitoneal bleeding.' },
          { text: 'Repeat the Hgb tomorrow morning with routine labs', why: 'A bleeding patient needs <b>serial</b> Hgb checks (e.g., every few hours), not one in the morning.' }
        ],
        after: { hr: 92, sbp: 114, dbp: 70, hgb: 9.5 } }
    ],
    summary: 'After femoral access: <b>back / flank pain + ↓ BP + ↑ HR</b> = retroperitoneal bleed, even with a normal groin. Flat, pressure above the site, call; volume and blood; hold anticoagulant per order (antiplatelets: cardiologist); CT when stable.'
  };

  /* ---------- 8) test ---------- */
  D.quiz = [
    { tag: 'Retroperitoneal bleed', plan: [TP.cath, TP.bleed, TP.emerg],
      q: 'Two hours after a PCI through the right femoral artery, a patient reports new low back pain. BP has fallen from 134/80 to 92/56 mmHg and HR has risen from 78 to 112/min. The groin is soft with no hematoma. The nurse should suspect:',
      options: ['Retroperitoneal hemorrhage', 'A vasovagal reaction to pain and lying flat', 'Muscle strain from several hours of bedrest', 'Contrast-associated AKI'], answer: 0,
      why: 'Back or flank pain with hypotension and tachycardia after femoral access is a retroperitoneal bleed until proven otherwise; the groin often looks normal. Keep the patient flat, apply pressure above the puncture, get help, give volume and blood, hold anticoagulants per order and obtain a CT when stable. Vasovagal reactions slow the heart rate.' },
    { tag: 'Vasovagal', plan: [TP.cath, TP.rhythm, TP.proc],
      q: 'While the nurse holds pressure after pulling a femoral sheath, the patient becomes pale, sweaty and nauseated. HR 44/min (was 76), BP 78/44 mmHg. What is the BEST action?',
      options: ['Keep holding pressure; give atropine and an IV fluid bolus per protocol', 'Release the pressure, sit the patient upright and recheck the BP in 15 minutes', 'Give protamine to reverse the heparin', 'Start a dopamine infusion and call the cardiologist'], answer: 0,
      why: 'Slow HR + low BP + nausea and sweating during groin compression = a vasovagal reaction. Do not let go of the site (it would bleed); lay the patient flat, give atropine and a fluid bolus per protocol, which is why both are kept ready before a sheath pull. Protamine treats heparin bleeding, not vagal tone.' },
    { tag: 'Pseudoaneurysm vs AV fistula', plan: [TP.cath, TP.access, TP.vint],
      q: 'The day after a femoral cath, the nurse finds a tender, pulsatile groin mass with a systolic bruit. Which is MOST likely, and what is usually done first?',
      options: ['Pseudoaneurysm: duplex ultrasound, then compression or thrombin', 'AV fistula: immediate open surgical repair', 'Hematoma: warm compresses and walking', 'Retroperitoneal bleed: CT of the abdomen and pelvis, then transfusion'], answer: 0,
      why: 'A pulsatile mass with a bruit is a pseudoaneurysm: a sac still connected to the artery. Duplex ultrasound confirms it; treatment is ultrasound-guided compression or thrombin injection, surgery if large. An AV fistula gives a continuous ("machinery") bruit and thrill, usually without a mass, and often closes on its own.' },
    { tag: 'Radial vs femoral', plan: [TP.cath, TP.access],
      q: 'Which is the main advantage of radial over femoral access for coronary angiography and PCI?',
      options: ['Fewer access-site bleeding and vascular complications', 'Larger sheaths and bigger support devices can be passed through it', 'No anticoagulation is needed during the case', 'The radial artery cannot become occluded'], answer: 0,
      why: 'Radial access lowers access-site bleeding and vascular complications and lets patients sit up and walk right away; the 2021 revascularization guideline recommends it for most patients. Femoral is still needed for large-bore devices. Heparin is still given, and radial artery occlusion can occur (prevented with patent hemostasis).' },
    { tag: 'Metformin + contrast', plan: [TP.cath, TP.nephro, TP.meds, TP.aki],
      q: 'A patient with type 2 diabetes is scheduled for coronary angiography. eGFR is 24 mL/min/1.73 m². He takes metformin twice daily. Which order should the nurse expect?',
      options: ['Hold metformin at or before the contrast and recheck kidney function first', 'Continue metformin; it does not interact with contrast', 'Stop metformin permanently and switch him to a basal-bolus insulin regimen', 'Give double the dose after the procedure to make up'], answer: 0,
      why: 'Per the ACR, with eGFR < 30 or AKI, metformin is held at or before iodinated contrast and resumed only after kidney function is rechecked and stable (about 48 h), because contrast AKI can cause metformin accumulation and lactic acidosis. With eGFR ≥ 30 and no AKI, it usually does not need to be stopped.' },
    { tag: 'Shellfish allergy', plan: [TP.cath, TP.meds, TP.proc],
      q: 'Before a cardiac cath, a patient says he gets hives from shrimp. He has had contrast before without problems. What should the nurse do?',
      options: ['Document the allergy; it is not a reason to withhold or premedicate', 'Cancel the procedure and request a non-contrast test', 'Give prednisone and diphenhydramine before the procedure to prevent a reaction', 'Ask the lab to use iodine-free gadolinium instead'], answer: 0,
      why: 'Shellfish (or "iodine") allergy does not predict a reaction to iodinated contrast; reactions are not caused by iodine. Premedication is for patients with a prior allergic-like reaction to the same class of contrast, per protocol. Document all allergies; this one changes nothing about the plan.' },
    { tag: 'DAPT + stent thrombosis', plan: [TP.cath, TP.acs, TP.meds],
      q: 'Three weeks after a drug-eluting stent, a patient says he will stop his clopidogrel next week for a tooth extraction. The nurse\'s BEST response is:',
      options: ['Do not stop it unless your cardiologist agrees: stopping early can clot the stent', 'Stop it 7 days before the extraction and restart it whenever the gum has fully healed', 'Stop the aspirin instead and keep the clopidogrel going', 'Switching to an over-the-counter NSAID will protect the stent'], answer: 0,
      why: 'Stopping DAPT early, especially in the first weeks to months, is the strongest risk factor for stent thrombosis, which presents as a STEMI and is often fatal. The dentist and cardiologist decide together; most dental work can be done on DAPT. NSAIDs are not antiplatelet therapy for a stent and raise bleeding risk.' },
    { tag: 'ACT before sheath removal', plan: [TP.cath, TP.bleed, TP.access],
      q: 'A patient arrives from the cath lab with a femoral arterial sheath in place after PCI with heparin. The ACT is 262 seconds. The nurse should:',
      options: ['Leave the sheath in and recheck the ACT per protocol', 'Pull the sheath now and hold pressure for 30 minutes', 'Give protamine so that the sheath can safely come out right away', 'Pull the sheath and apply a sandbag to the groin'], answer: 0,
      why: 'Femoral sheaths are usually removed once the ACT has fallen below about 150–180 s (per protocol). At 262 s the risk of bleeding and hematoma is high: wait and recheck. Protamine is not given routinely just to speed removal, and sandbags do not replace effective manual compression.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Lawton JS, Tamis-Holland JE, Bangalore S, et al. 2021 ACC/AHA/SCAI guideline for coronary artery revascularization: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2022;145(3):e18-e114.',
      'Rao SV, O\'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI guideline for the management of patients with acute coronary syndromes: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2025;151(13):e771-e862. Also published in J Am Coll Cardiol. 2025.',
      'Naidu SS, Abbott JD, Bagai J, et al. SCAI expert consensus update on best practices in the cardiac catheterization laboratory. Catheter Cardiovasc Interv. 2021;98(2):255-276.',
      'Shroff AR, Gulati R, Drachman DE, et al. SCAI expert consensus statement update on best practices for transradial angiography and intervention. Catheter Cardiovasc Interv. 2020;95(2):245-252.',
      'ACR Committee on Drugs and Contrast Media. ACR Manual on Contrast Media. Reston, VA: American College of Radiology; 2024.',
      'Davenport MS, Perazella MA, Yee J, et al. Use of intravenous iodinated contrast media in patients with kidney disease: consensus statements from the American College of Radiology and the National Kidney Foundation. Radiology. 2020;294(3):660-668.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.'
    ],
    note: 'Radial-first access follows the 2021 revascularization guideline; DAPT the 2025 ACS guideline; cath lab practice the SCAI best-practice statements (radial patent hemostasis: Shroff 2020). Contrast premedication, the shellfish myth and metformin follow the ACR Manual on Contrast Media; kidney prophylaxis the ACR–NKF consensus (isotonic volume for eGFR < 30 or AKI; no N-acetylcysteine or bicarbonate). Sheath removal, femoral compression and radial band care follow the AACN Procedure Manual and local protocols, which vary (ACT thresholds, check schedules, bedrest times). Verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses and thresholds are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
