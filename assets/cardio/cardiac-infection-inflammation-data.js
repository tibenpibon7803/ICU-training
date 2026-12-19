/*
 * Cardiac infection and inflammatory diseases (infective endocarditis, acute pericarditis, myocarditis) — QUICK-format lesson.
 * Page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js
 * (classify, meds) and assets/lesson/lesson.js (flashcards, redflags)). No new components: the key picture is a flip deck whose
 * cards each light up one layer of the heart wall; the ECG compare is a 2-item `startCompare` classify set with small inline ECGs.
 * Clinical source of truth: 2023 Duke-ISCVID criteria (Fowler 2023), 2023 ESC endocarditis guideline (Delgado), AHA scientific
 * statement on IE in adults (Baddour 2015), 2015 ESC pericardial disease guideline (Adler: aspirin 750–1,000 mg q8h or ibuprofen
 * 600 mg q8h + colchicine 0.5–0.6 mg twice daily (once if < 70 kg) for 3 months; steroids second line), 2025 ESC myocarditis and
 * pericarditis guideline (Schulz-Menger), 2024 ACC expert consensus decision pathway on myocarditis (Drazner), 2025 ACC/AHA ACS
 * guideline (Rao: ACS context; post-MI aspirin per Adler 2015), 2026 AHA/ASA acute ischemic stroke guideline (Prabhakaran: no IV
 * thrombolysis when IE is suspected) and the AACN Core Curriculum (Hartjes 2023). Overlap is linked, not repeated: tamponade → cardiac-tamponade.html;
 * acute valve leaks, IE prophylaxis → structural-heart-defects.html; post-MI pericarditis / Dressler → acs.html#complications;
 * fulminant myocarditis, MCS → ../shock/cardiogenic.html. Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim
 * from the CCRN Exam Handbook (Direct Care), Nov 2026. Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '3. Cardiac infection and inflammatory diseases' }],
    end: 'Done with cardiac infection and inflammation?',
    endLinks: [
      { label: 'Related: Cardiac tamponade (when the effusion squeezes)', href: 'cardiac-tamponade.html', icon: 'heart' },
      { label: 'Related: Structural heart defects (acute valve leaks, IE prophylaxis)', href: 'structural-heart-defects.html', icon: 'heart' },
      { label: 'Related: Acute coronary syndrome (post-MI pericarditis, Dressler)', href: 'acs.html#complications', icon: 'heart' },
      { label: 'Related: Cardiomyopathy (when myocarditis leaves a weak LV)', href: 'cardiomyopathy.html', icon: 'heart' },
      { label: 'Related: Cardiogenic shock (fulminant myocarditis, MCS)', href: '../shock/cardiogenic.html', icon: 'pump' }
    ]
  };

  /* ---------- page shell (QUICK format: key picture → compare → drugs → red flags → test) ---------- */
  D.page = {
    title: 'Cardiac Infection and Inflammation',
    lead: 'Three layers, three diseases: the lining (endocarditis), the sac (pericarditis) and the muscle (myocarditis).',
    eyebrow: 'CCRN test plan · Cardiovascular 3',
    format: { type: 'quick', min: 5 },
    hero: ['#2b0f0a', '#6e2a12', '#ff922b'],
    chips: ['Cultures × 3 before antibiotics', 'IE stroke: no lytics', 'Leans forward = pericarditis', 'Young + troponin + virus = myocarditis'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: which layer?', sub: 'Each card lights up one layer. Flip it for what to check, do and call.', components: ['flashcards'] },
      { id: 'ecg', nav: 'Pericarditis vs STEMI', title: 'Pericarditis or STEMI?', sub: 'Same ST elevation, opposite plan. Tap a column to read it alone.', components: ['classify'] },
      { id: 'drugs', nav: 'Drugs', title: 'Drug cards', sub: 'Endocarditis and pericarditis drugs at a glance.', components: ['meds'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Call now. Tap for signs and the first action.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    infl: 'Cardiac infection and inflammatory diseases',
    tamp: 'Cardiac tamponade',
    acs: 'Acute coronary syndrome',
    hf: 'Heart failure',
    shd: 'Structural heart defects (acquired and congenital, including valvular disease)',
    dys: 'Dysrhythmias',
    stroke: 'Stroke (e.g., hemorrhagic, ischemic)',
    sepsis: 'Sepsis',
    rhythm: 'Identify, interpret and respond to cardiac rhythms',
    early: 'Recognize early signs of decreased cardiac output',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    mPeri: 'pericardiocentesis',
    mPace: 'temporary pacing',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    access: 'vascular access'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['3. ' + TP.infl, '5. ' + TP.tamp, '14. ' + TP.shd, '1. ' + TP.acs, '11. ' + TP.hf, '10. ' + TP.dys] },
      { label: 'Neurological · Multisystem', icon: 'brain', items: ['2d. ' + TP.stroke, '16. ' + TP.sepsis] },
      { label: 'Nursing actions', icon: 'check', items: [TP.early, TP.rhythm, TP.emerg] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.mPeri, TP.mPace, TP.meds, TP.access] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Last group: pericardiocentesis and temporary pacing are listed under Cardiovascular; medications under General. Cardiovascular is 13% of the exam.'
  };

  /* ---------- key-picture art: one heart, three layers (viewBox 200x110) ---------- */
  var HI = '#e8590c';
  function txt(x, y, t, on) { return '<text x="' + x + '" y="' + y + '" font-size="10.5" font-weight="' + (on ? 800 : 600) + '" fill="' + (on ? HI : '#8593a6') + '">' + t + '</text>'; }
  function layers(on, label) {
    var p = on === 'peri', m = on === 'myo', e = on === 'endo';
    var s = '<g transform="translate(8 2) scale(0.86)"><ellipse cx="64" cy="56" rx="54" ry="49" fill="' + (p ? '#fff4e6' : '#f8f9fa') + '" stroke="' + (p ? HI : '#ced4da') + '" stroke-width="' + (p ? 4 : 2) + '"' + (p ? ' stroke-dasharray="7 3"' : '') + '/>' +
      '<ellipse cx="64" cy="56" rx="43" ry="39" fill="' + (m ? '#ff8787' : '#f4c7c7') + '" stroke="' + (m ? '#c92a2a' : '#e3a5a5') + '" stroke-width="1.5"/>' +
      (m ? '<g fill="#fff" opacity=".75"><circle cx="34" cy="44" r="3"/><circle cx="44" cy="80" r="2.6"/><circle cx="90" cy="38" r="2.4"/><circle cx="96" cy="70" r="3"/><circle cx="62" cy="24" r="2.2"/><circle cx="70" cy="88" r="2.6"/></g>' : '') +
      '<ellipse cx="64" cy="58" rx="24" ry="21" fill="#fff5f5" stroke="' + (e ? HI : '#e3a5a5') + '" stroke-width="' + (e ? 3.5 : 1.5) + '"/>' +
      '<path d="M48 44 L62 52 M80 44 L66 52" stroke="' + (e ? '#862e9c' : '#d0a2a2') + '" stroke-width="2.6" stroke-linecap="round"/>' +
      (e ? '<g fill="#94d82d" stroke="#5c940d" stroke-width="1"><circle cx="61" cy="53" r="4"/><circle cx="66" cy="56" r="3.2"/><circle cx="58" cy="57" r="2.6"/></g><circle cx="74" cy="72" r="2" fill="#5c940d"/><path d="M76 74 l10 10" stroke="#5c940d" stroke-width="1.4" stroke-dasharray="2 2"/>' : '') +
      (p ? '<g stroke="' + HI + '" stroke-width="1.6" stroke-linecap="round"><path d="M12 30 l-5 -4 M10 56 h-7 M14 82 l-5 4 M116 30 l5 -4 M118 56 h7"/></g>' : '') + '</g>' +
      '<g stroke="#adb5bd" stroke-width="1"><path d="M112 22 H124"/><path d="M101 46 H124"/><path d="M84 64 H124"/></g>' +
      txt(128, 26, 'Pericardium', p) + txt(128, 50, 'Myocardium', m) + txt(128, 68, 'Endocardium', e) + txt(128, 80, '+ valves', e) +
      (e ? txt(28, 106, 'vegetation → emboli', true) : m ? txt(30, 106, 'inflamed muscle', true) : txt(22, 106, 'inflamed sac (rub)', true));
    return '<svg viewBox="0 0 200 110" role="img" aria-label="' + label + '">' + s + '</svg>';
  }

  /* ---------- 1) key picture: one card per layer ---------- */
  D.flashcards = {
    labels: { tap: 'Tap a card to flip it', flipAll: 'Flip all', flipBack: 'Flip back' },
    items: [
      { id: 'ie', title: 'Infective endocarditis', sub: 'lining + valves', icon: 'virus', tag: 'endo', art: layers('endo', 'Heart wall with the endocardium and a valve highlighted; a vegetation sits on the valve'),
        front: 'Bacteria (often <b>Staph aureus</b>) grow on a valve as a <b>vegetation</b>. Risk: <b>IV drug use</b>, prosthetic valve, pacer / ICD leads, prior IE, long-term lines, dialysis.',
        back: { groups: [
          { label: 'Look', icon: 'eye', sev: 'info', items: ['<b>Fever + new murmur</b>', 'Emboli: <b>Janeway</b> (painless palms / soles), stroke', 'Immune: <b>Osler</b> (painful pads), <b>Roth</b> spots'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['<b>3 culture sets</b> (separate sites) <b>before</b> antibiotics', '<b>TEE</b>; IV antibiotics 4–6 wk'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['New HF or <b>heart block</b> (abscess)'] }
        ] } },
      { id: 'peri', title: 'Acute pericarditis', sub: 'the sac', icon: 'flame', tag: 'peri', art: layers('peri', 'Heart wall with the pericardium highlighted and inflamed'),
        front: '<b>Sharp, pleuritic</b> chest pain, worse lying flat, <b>better sitting up and leaning forward</b>. Usually viral or idiopathic; also after MI or heart surgery (post-pericardiotomy), uremia, autoimmune.',
        back: { groups: [
          { label: 'Look', icon: 'steth', sev: 'info', items: ['<b>Friction rub</b> (scratchy)', '<b>Diffuse concave ST ↑ + PR ↓</b>; CRP ↑; small effusion on echo'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['NSAID or high-dose aspirin + <b>colchicine</b>; no strenuous activity until well', 'After MI: <b>aspirin</b>; early (days 1–3) vs <b>Dressler</b> (weeks)'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['JVD, ↓ BP, muffled heart sounds, pulsus &gt; 10 mmHg = <b>tamponade</b>'] }
        ] } },
      { id: 'myo', title: 'Myocarditis', sub: 'the muscle', icon: 'heart', tag: 'myo', art: layers('myo', 'Heart wall with the myocardium highlighted and inflamed'),
        front: 'Often <b>young</b>, days to weeks <b>after a viral illness</b> (also immune checkpoint inhibitors; rarely mRNA vaccines). Chest pain + <b>troponin ↑</b> with <b>normal coronaries</b>.',
        back: { groups: [
          { label: 'Look', icon: 'pulse', sev: 'info', items: ['New HF (dyspnea, S3, ↓ EF), palpitations, <b>VT</b>, syncope', 'Cardiac MRI; biopsy if severe'] },
          { label: 'Do', icon: 'check', sev: 'normal', items: ['Telemetry; HF care; <b>avoid NSAIDs when the LV is weak</b>', 'No competitive sports or strenuous exercise for <b>3–6 months</b>'] },
          { label: 'Call', icon: 'warn', sev: 'critical', items: ['<b>Fulminant</b>: shock, VT / VF → inotropes, MCS (ECMO), transfer'] }
        ] } }
    ]
  };

  /* ---------- 2) pericarditis vs STEMI: small ECGs (one beat per lead, two leads stacked; 1 mm = 2.2 units) ---------- */
  function G(t, mu, s) { return Math.exp(-0.5 * Math.pow((t - mu) / s, 2)); }
  function sig(x) { return 1 / (1 + Math.exp(-x)); }
  function mv(t, o) {
    var y = (o.p == null ? 1.1 : o.p) * G(t, 0.08, 0.02);
    y += (o.pr || 0) * sig((t - 0.125) / 0.006) * (1 - sig((t - 0.18) / 0.006));
    y -= (o.q || 0) * G(t, 0.19, 0.007);
    y += (o.r || 0) * G(t, 0.207, 0.009);
    y -= (o.s || 0) * G(t, 0.228, 0.009);
    var on = sig((t - 0.245) / 0.006), off = 1 - sig((t - 0.5) / 0.03), u = Math.min(1, Math.max(0, (t - 0.245) / 0.22));
    if (o.shape === 'convex') y += (o.st || 0) * on * off * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.1)), 0.45);
    else y += (o.st || 0) * on * off * (0.55 + 0.45 * u);
    y += (o.t || 0) * G(t, 0.41, 0.045);
    return y;
  }
  function leadPath(o, x0, y0) {
    var d = '', w = 94;
    for (var i = 0; i <= w; i++) { var t = 0.02 + i / w * 0.6; d += (i ? 'L' : 'M') + (x0 + i) + ' ' + (y0 - mv(t, o) * 2.2).toFixed(1); }
    return d;
  }
  function ecg(a, b, label) {
    function one(L, y) {
      var base = y + 38;
      return '<rect x="0" y="' + y + '" width="100" height="64" rx="6" fill="#0b2545"/><path d="M3 ' + base + ' H97" stroke="#33507a" stroke-dasharray="3 3"/>' +
        '<path d="' + leadPath(L, 3, base) + '" fill="none" stroke="' + (L.hi ? '#ffd43b' : '#8ce99a') + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<text x="6" y="' + (y + 13) + '" font-size="10.5" font-weight="800" fill="#d0ebff">' + L.name + '</text>' +
        (L.note ? '<text x="96" y="' + (y + 60) + '" font-size="9.5" font-weight="800" fill="#ffc9c9" text-anchor="end">' + L.note + '</text>' : '');
    }
    return '<svg viewBox="0 0 100 132" role="img" aria-label="' + label + '" style="width:100%;max-width:180px;display:block">' + one(a, 0) + one(b, 68) + '</svg>';
  }
  var ECG_PERI = ecg({ name: 'II', pr: -1.3, r: 8, s: 1.2, st: 1.8, t: 2.2, hi: true, note: 'PR ↓ · ST ↑' }, { name: 'aVR', p: -1.1, pr: 1.3, r: 1.2, s: 6, st: -1.4, t: -1.6, note: 'PR ↑ · ST ↓' },
    'Pericarditis ECG: lead II with concave ST elevation and PR depression; aVR with PR elevation and ST depression');
  var ECG_STEMI = ecg({ name: 'III', q: 1.6, r: 6, s: 0.4, st: 4, t: 2.6, shape: 'convex', hi: true, note: 'convex ST ↑' }, { name: 'aVL', r: 4, s: 1, st: -2, t: -1.4, note: 'reciprocal ST ↓' },
    'Inferior STEMI ECG: lead III with convex ST elevation and a Q wave; aVL with reciprocal ST depression');

  D.classify = {
    sets: [{
      id: 'pvs', label: 'Pericarditis vs STEMI', startCompare: true, compareLabel: 'Side by side',
      rows: [{ key: 'ecg', label: 'ECG' }, { key: 'pain', label: 'Pain' }, { key: 'st', label: 'ST · PR · Q' }, { key: 'labs', label: 'Exam · labs' }, { key: 'tx', label: 'Plan' }],
      items: [
        { id: 'peri', label: 'Acute pericarditis', short: 'Pericarditis', sub: 'the sac', sev: 'moderate', text: 'Inflammation of the whole sac, so the ST change is everywhere.',
          rows: { ecg: ECG_PERI, pain: 'Sharp, pleuritic; <b>better leaning forward</b>, worse lying flat', st: '<b>Diffuse</b>, <b>concave</b> ST ↑; only aVR (± V1) is depressed. <b>PR depression</b> (PR ↑ in aVR); no Q waves', labs: '<b>Friction rub</b>, fever, CRP ↑; troponin normal or mildly ↑; echo: no regional wall-motion loss', tx: 'NSAID or aspirin + colchicine. <b>No lytics</b>; avoid anticoagulants if possible (bleeding into the sac)' } },
        { id: 'stemi', label: 'STEMI', short: 'STEMI', sub: 'one artery', sev: 'critical', text: 'One blocked artery, so the ST change maps to one territory with a mirror image.',
          rows: { ecg: ECG_STEMI, pain: 'Pressure or squeezing; may spread to arm or jaw; <b>not positional</b>', st: '<b>Regional</b>, often <b>convex</b> ST ↑ with <b>reciprocal ST ↓</b>. No PR change; <b>Q waves</b> as it evolves', labs: 'Troponin rises steeply; echo: <b>regional</b> wall-motion loss', tx: '<b>Reperfusion now</b>: cath lab (PCI) or lytic; aspirin, anticoagulant' } }
      ]
    }],
    note: 'Post-MI pericarditis and Dressler syndrome: <a href="acs.html#complications">ACS complications</a>. When the effusion squeezes: <a href="cardiac-tamponade.html">cardiac tamponade</a>.'
  };

  /* ---------- 3) drug cards ---------- */
  D.meds = {
    labels: { give: 'Give', hold: 'Avoid / watch', tap: 'Tap a card to flip' },
    items: [
      { id: 'abx', name: 'IV antibiotics', icon: 'syringe', tag: 'endocarditis', dose: 'Empiric (often vancomycin-based) <b>after the cultures</b>, then by organism; <b>4–6 weeks</b> IV',
        give: ['Draw <b>3 sets of blood cultures</b> (separate sites) first; septic or unstable: draw fast, do not delay the first dose', 'Repeat cultures until clear; drug levels, creatinine'],
        hold: ['Cultures from the existing line only', 'Persistent fever or positive cultures on therapy: abscess? report', 'Missed or late doses (PICC / home infusion teaching)'] },
      { id: 'nsaid', name: 'Aspirin or ibuprofen', icon: 'pill', tag: 'pericarditis', dose: 'Aspirin <b>750–1,000 mg q8h</b> or ibuprofen <b>600 mg q8h</b> for 1–2 weeks, then taper; PPI for the stomach',
        give: ['First line for acute pericarditis', 'After MI: <b>aspirin</b> is the choice'],
        hold: ['Early after MI: <b>other NSAIDs</b> (impair scar healing)', 'Myocarditis with a weak LV; AKI, GI bleed'] },
      { id: 'colch', name: 'Colchicine', icon: 'pill', tag: 'pericarditis', dose: '<b>0.5–0.6 mg twice daily</b> (once daily if &lt; 70 kg) for <b>3 months</b>, with the NSAID or aspirin',
        give: ['Added to the first episode: cuts recurrences about in half'],
        hold: ['Diarrhea (most common), severe kidney or liver disease', 'Strong CYP3A4 / P-gp inhibitors (clarithromycin, some azoles)'] },
      { id: 'steroid', name: 'Corticosteroids', icon: 'pill', tag: 'second line', dose: 'Low-dose prednisone (0.2–0.5 mg/kg/day) only if NSAIDs fail or cannot be used; slow taper',
        give: ['Autoimmune pericarditis; specific myocarditis types (giant cell, eosinophilic, checkpoint inhibitor) per cardiology'],
        hold: ['Routine first-line pericarditis: <b>more recurrences</b>', 'Infection not excluded (bacterial, TB)'] }
    ]
  };

  /* ---------- 4) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'heart', label: 'Tamponade', when: 'Pericarditis with an effusion', sev: 'critical',
        signs: ['↓ BP, JVD, muffled heart sounds (Beck triad)', 'Pulsus paradoxus &gt; 10 mmHg, ↑ HR'],
        do: ['Call for help; stat echo', 'Fluid bolus per order; prepare for <b>pericardiocentesis</b>; hold anticoagulants'] },
      { icon: 'lungs', label: 'Acute valve leak · HF', when: 'Endocarditis', sev: 'critical',
        signs: ['New or louder murmur', 'Flash pulmonary edema, ↓ SpO₂, shock'],
        do: ['Notify now; echo (TEE)', 'O₂ / NIPPV, diuretic per order; <b>urgent surgery</b>'] },
      { icon: 'brain', label: 'Embolic stroke', when: 'Endocarditis', sev: 'critical',
        signs: ['New weakness, aphasia, facial droop, confusion'],
        do: ['Stroke alert, CT', '<b>No IV thrombolytic</b> when IE is suspected; thrombectomy may be considered'] },
      { icon: 'ecg', label: 'New heart block', when: 'Aortic valve IE', sev: 'severe',
        signs: ['PR getting longer, 2nd- or 3rd-degree AV block'],
        do: ['Report: <b>abscess</b> near the conduction system', 'Pacing pads on; surgery consult'] },
      { icon: 'pump', label: 'Fulminant myocarditis', when: 'Young, after a virus', sev: 'critical',
        signs: ['Hypotension, cold skin, ↑ lactate', 'VT / VF, high-grade block'],
        do: ['Inotrope / pressor per order; ACLS', 'Early transfer for <b>MCS</b> (ECMO, Impella)'] },
      { icon: 'legs', label: 'Other emboli', when: 'Endocarditis', sev: 'severe',
        signs: ['Cold, pulseless limb', 'Flank pain + hematuria (kidney), LUQ pain (spleen)'],
        do: ['Notify; pulse and neuro checks', 'Imaging; vascular surgery for a limb'] }
    ]
  };

  /* ---------- 5) test ---------- */
  D.quiz = [
    { tag: 'Pericarditis', plan: [TP.infl, TP.acs],
      q: 'A 27-year-old had a cold last week. Now he has sharp chest pain that is worse lying down and eases when he leans forward. ECG: concave ST elevation in I, II, aVL, aVF and V2–V6 with PR depression; aVR shows ST depression. Troponin is normal. Which order should the nurse anticipate?',
      options: ['Ibuprofen with colchicine for 3 months', 'Emergent cardiac catheterization for PCI', 'Alteplase IV now', 'Heparin infusion per protocol'], answer: 0,
      why: 'Positional pleuritic pain, diffuse concave ST elevation with PR depression and no reciprocal changes (except aVR) is acute pericarditis. NSAID + colchicine is first line. Lytics and anticoagulants can cause bleeding into the sac.' },
    { tag: 'Endocarditis', plan: [TP.infl, TP.sepsis, TP.access],
      q: 'A patient who injects drugs has a temperature of 39.2 °C and a new holosystolic murmur at the left lower sternal border. Blood cultures and IV vancomycin are ordered. Which nursing action is BEST?',
      options: ['Draw cultures from separate sites, then start vancomycin', 'Start vancomycin now and draw the cultures after the first dose', 'Draw all culture sets from the existing peripheral IV', 'Hold the antibiotic until the TEE shows a vegetation'], answer: 0,
      why: 'Three sets of blood cultures from separate venipunctures before antibiotics find the organism (a major Duke criterion, with IE on imaging: echo, CT or PET). Drawing them takes minutes, so the first dose is not really delayed. Do not wait for the echo.' },
    { tag: 'IE + stroke', plan: [TP.infl, TP.stroke],
      q: 'A patient on day 3 of IV antibiotics for mitral valve endocarditis has sudden right arm weakness and aphasia. Last known well was 40 minutes ago. Which order should the nurse question?',
      options: ['Alteplase IV per protocol', 'Noncontrast head CT', 'Neuro checks every 15 minutes', 'Continue the IV antibiotics'], answer: 0,
      why: 'Septic emboli from a vegetation cause the stroke. IV thrombolysis is not given when endocarditis is suspected (high risk of brain bleeding). The team may still consider thrombectomy.' },
    { tag: 'After MI', plan: [TP.infl, TP.acs, TP.meds],
      q: 'Three weeks after an anterior STEMI, a patient has fever, pleuritic chest pain and a friction rub. Echo shows a small pericardial effusion. Which drug is preferred?',
      options: ['High-dose aspirin, then a taper', 'Indomethacin every 8 hours', 'Prednisone with a slow taper', 'Enoxaparin subcutaneously twice daily'], answer: 0,
      why: 'This is Dressler (post-MI) pericarditis. Aspirin is preferred after an MI; other NSAIDs and steroids can impair scar healing. Anticoagulants raise the risk of bleeding into the sac and tamponade.' },
    { type: 'sata', tag: 'Myocarditis', plan: [TP.infl, TP.hf, TP.dys],
      q: 'A 22-year-old has viral myocarditis with an EF of 35% and a rising troponin. Which actions are appropriate? Select all that apply.',
      options: ['Continuous ECG monitoring', 'Ibuprofen for chest pain', 'Teach: no competitive sports for 3–6 months', 'Report new orthopnea or weight gain', 'Start a daily running program once pain resolves'], answer: [0, 2, 3],
      why: 'Myocarditis can cause VT and heart failure, so monitor and watch for congestion. NSAIDs are avoided when the LV is weak. Strenuous exercise is restricted for 3–6 months because it raises the risk of arrhythmias and sudden death.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Fowler VG Jr, Durack DT, Selton-Suty C, et al. The 2023 Duke-International Society for Cardiovascular Infectious Diseases criteria for infective endocarditis: updating the modified Duke criteria. Clin Infect Dis. 2023;77(4):518-526.',
      'Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948-4042.',
      'Baddour LM, Wilson WR, Bayer AS, et al. Infective endocarditis in adults: diagnosis, antimicrobial therapy, and management of complications: a scientific statement for healthcare professionals from the American Heart Association. Circulation. 2015;132(15):1435-1486.',
      'Adler Y, Charron P, Imazio M, et al. 2015 ESC guidelines for the diagnosis and management of pericardial diseases. Eur Heart J. 2015;36(42):2921-2964.',
      'Schulz-Menger J, Collini V, Gröschel J, et al. 2025 ESC guidelines for the management of myocarditis and pericarditis. Eur Heart J. 2025;46(40):3952-4041.',
      'Drazner MH, Bozkurt B, Cooper LT, et al. 2024 ACC expert consensus decision pathway on strategies and criteria for the diagnosis and management of myocarditis: a report of the American College of Cardiology Solution Set Oversight Committee. J Am Coll Cardiol. 2025;85(4):391-431.',
      'Rao SV, O\'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI guideline for the management of patients with acute coronary syndromes: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2025;151(13):e771-e862.',
      'Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 guideline for the early management of patients with acute ischemic stroke: a guideline from the American Heart Association/American Stroke Association. Stroke. Published online January 26, 2026. doi:10.1161/STR.0000000000000513',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Endocarditis diagnosis follows the 2023 Duke-ISCVID criteria (major: microbiology, imaging by echo, CT or PET, surgical findings); pericarditis doses and post-MI aspirin follow the 2015 ESC pericardial guideline (US colchicine tablets are 0.6 mg); the 3–6 month exercise restriction after myocarditis follows the 2024 ACC pathway; no IV thrombolysis in suspected IE follows the 2026 AHA/ASA stroke guideline. Antibiotic choice and length depend on the organism and the valve. Verify against current editions and local protocols.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
