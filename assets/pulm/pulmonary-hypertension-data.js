/*
 * Pulmonary hypertension (PH, PAH, RV failure) — QUICK-format lesson (Respiratory 10).
 * Page data for ShockUI + CardioUI + LessonUI (formats: notes at the top of assets/shock/shock.js (steps, quiz, exam),
 * assets/cardio/cardio.js (classify, cycle, meds) and assets/lesson/lesson.js (points, redflags)).
 * No new components: the key picture is a `classify` deck (the 5 WHO groups) whose drawing is a picture type ('phgrp')
 * registered below through the public hook CardioUI.addVis (only this page uses it): one lungs-and-heart circuit where
 * each group lights up its own culprit (arterioles, left heart, lungs, old clot, "other"). The crashing RV is the existing
 * `cycle` component (vicious cycle + "tap a fix to see where it cuts the loop").
 * Clinical source of truth (verified by web search, Dec 2026): Humbert M et al. 2022 ESC/ERS PH guidelines (Eur Heart J
 * 2022;43:3618-3731): PH = mPAP > 20 mmHg at rest; precapillary = PAWP ≤ 15 mmHg + PVR > 2 WU; 5 clinical groups;
 * initial combination therapy in PAH; multimodal CTEPH therapy (surgery, BPA, drugs). Kovacs G et al. 7th World Symposium
 * (Eur Respir J 2024;64:2401324): same thresholds, 5 groups kept. Hoeper MM et al. STELLAR (N Engl J Med
 * 2023;388:1478-1490): sotatercept added to background therapy improved 6-min walk; US label (Winrevair, approved March
 * 2024): erythrocytosis (Hgb before each of the first 5 doses), thrombocytopenia, serious bleeding, embryo-fetal toxicity.
 * Konstam MA et al. AHA right-sided heart failure statement (Circulation 2018;137:e578-e622): volume management is
 * central (loading conditions, ventricular interdependence). Epoprostenol line care (never interrupt; dedicated lumen; no
 * flush or bolus; backup pump and access; half-life ≤ 6 min; rebound PH): institutional nursing guidelines and the
 * "Pause at your own peril" case series (PMC9249055). AACN Core Curriculum (Hartjes 2023).
 * General teaching values (not quoted from one source here): treprostinil half-life ~4 h, the drug-class cautions
 * (PDE5 inhibitors / riociguat + nitrates, ERA teratogenicity and liver tests), ICU support choices.
 * Overlap is linked, not repeated: acute PE and its RV spiral lab → pulmonary-embolus.html; COPD (group 3) →
 * chronic-respiratory-conditions.html; left heart failure (group 2) → heart-failure.html; RSI → acute-respiratory-failure.html.
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from assets/site/curriculum.js (CCRN Exam Handbook,
 * Direct Care, Nov 2026). Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: '10. Pulmonary hypertension' }],
    end: 'Done with pulmonary hypertension?',
    endLinks: [
      { label: 'Related: Acute pulmonary embolism (the RV failure spiral lab, a cause of CTEPH)', href: 'pulmonary-embolus.html', icon: 'clot' },
      { label: 'Related: COPD and asthma (group 3: lung disease, cor pulmonale)', href: 'chronic-respiratory-conditions.html', icon: 'lungs' },
      { label: 'Related: Heart failure (group 2: the left heart, diuretics)', href: '../cardiovascular/heart-failure.html', icon: 'heart' },
      { label: 'Related: Acute respiratory failure (intubation, RSI, oxygen devices)', href: 'acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Skill: Heart assessment (loud P2, right-sided sounds)', href: '../cardiovascular/heart-assessment.html', icon: 'steth' }
    ]
  };

  /* ---------- page shell (QUICK: key picture → crashing RV → see / do → drug cards → red flags → test) ---------- */
  D.page = {
    title: 'Pulmonary Hypertension',
    lead: 'High pressure in the lung arteries. The thin right ventricle was built for low pressure: when it fails, everything fails.',
    eyebrow: 'CCRN test plan · Respiratory 10',
    format: { type: 'quick', min: 5 },
    hero: ['#10213f', '#1d3f73', '#7048e8'],
    chips: ['mPAP > 20 mmHg', '5 WHO groups', 'The RV hates afterload', 'Keep MAP above PA pressure', 'Never stop the prostacyclin'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: 5 WHO groups', sub: 'Tap a group: where the problem sits, and what treats it.', components: ['classify'] },
      { id: 'rv', nav: 'Crashing RV', title: 'The crashing RV', sub: 'The RV can’t handle afterload. Tap a fix to see where it cuts the spiral.', components: ['cycle'] },
      { id: 'seedo', nav: 'See · Do', title: 'What you see, what you do', sub: 'Tap a sign. Then the ICU steps, with the don’ts.', components: ['points@see', 'steps@fix'] },
      { id: 'drugs', nav: 'Drugs', title: 'Drug cards', sub: 'Give / Hold if. Tap a card.', components: ['meds'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Call now. Tap for signs and the first action.', components: ['redflags'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions with rationale.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim, from assets/site/curriculum.js) ---------- */
  var TP = {
    ph: 'Pulmonary hypertension',
    hf: 'Heart failure',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    lowco: 'Recognize early signs of decreased cardiac output',
    gases: 'therapeutic gases (e.g., oxygen, nitric oxide, heliox, CO2)',
    rsi: 'rapid sequence intubation (RSI)',
    ecmo: 'extracorporeal membrane oxygenation (ECMO)',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    access: 'vascular access',
    invasive: 'non-invasive and invasive hemodynamic monitoring'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Respiratory', icon: 'lungs', items: ['10. ' + TP.ph] },
      { label: 'Cardiovascular', icon: 'heart', items: ['11. ' + TP.hf] },
      { label: 'Nursing actions', icon: 'check', items: [TP.emerg, TP.hemo, TP.lowco] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.gases, TP.rsi, TP.invasive, TP.ecmo, TP.meds, TP.access] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Last group: the first two are Respiratory actions, hemodynamic monitoring is Cardiovascular, ECMO is Multisystem, and the last two are General actions. Respiratory is 12% of the exam.'
  };

  /* ---------- key picture: picture type 'phgrp' (classify vis) ----------
   * One schematic circuit: RV (bottom left) → pulmonary artery → lung vessels (top) → pulmonary veins → LA / LV (bottom
   * right). kind 1–5 lights up the culprit of that WHO group. The RV is always drawn strained (thick, big): every group
   * ends in the same place, the right ventricle. */
  function phSVG(v) {
    var k = +v.kind, s = '';
    function t(x, y, txt, col, a, w, fs) { return '<text x="' + x + '" y="' + y + '" font-size="' + (fs || 12) + '" font-weight="' + (w || 750) + '" fill="' + (col || '#3b4a5e') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + txt + '</text>'; }
    var RED = '#c92a2a', BLUE = '#1c7ed6', ACC = ['', '#c2255c', '#d9480f', '#495057', '#862e9c', '#0b7285'][k] || RED;
    var lf = k === 3 ? '#dee2e6' : '#ffe3ea', le = k === 3 ? '#868e96' : '#e64980';
    var TOP = ['', 'Narrow, thick-walled small arteries', 'Left heart pressure backs up', 'Low O₂ → lung vessels clamp down', 'Old clots turned into scar', 'Blood · systemic · metabolic causes'][k] || '';
    s += t(150, 16, TOP, ACC, 'middle', 800, 12.5);
    // lungs
    s += '<path d="M120 30 C92 24 44 40 32 88 C26 112 40 120 62 118 C92 116 118 112 124 100 Z" fill="' + lf + '" stroke="' + le + '" stroke-width="1.6"/>' +
      '<path d="M180 30 C208 24 256 40 268 88 C274 112 260 120 238 118 C208 116 182 112 176 100 Z" fill="' + lf + '" stroke="' + le + '" stroke-width="1.6"/>';
    if (k === 3) s += '<g fill="#fff" stroke="#adb5bd" stroke-width="1.2"><circle cx="104" cy="44" r="6"/><circle cx="40" cy="80" r="6"/><circle cx="224" cy="42" r="6"/><circle cx="254" cy="96" r="6"/></g>';
    // capillary links (dashed) between artery tips and vein tips
    s += '<path d="M50 66 C56 80 44 92 46 98 M86 60 C98 70 104 84 108 94 M196 58 C190 72 194 80 200 86 M234 66 C240 76 240 84 238 92" fill="none" stroke="#9775fa" stroke-width="1.4" stroke-dasharray="3 3"/>';
    // pulmonary veins (red) → LA
    var vc = k === 2 ? '#e8590c' : RED;
    s += '<g fill="none" stroke-linecap="round" stroke="' + vc + '" stroke-width="3.4"><path d="M46 98 C70 104 96 104 118 102 C160 106 200 112 212 138"/><path d="M108 94 C112 98 116 100 118 102"/><path d="M238 92 C232 108 228 120 226 138"/><path d="M200 86 C214 96 224 110 226 124"/></g>';
    // pulmonary arteries (blue) from the RV
    var ac = k === 1 ? '#c2255c' : BLUE, aw = k === 1 ? 6 : 4;
    s += '<g fill="none" stroke-linecap="round" stroke="' + ac + '" stroke-width="' + aw + '"><path d="M84 152 V124 C84 112 72 100 64 86"/><path d="M64 86 L50 66 M64 86 L86 60"/><path d="M84 124 C120 122 176 112 208 82"/><path d="M208 82 L196 58 M208 82 L234 66"/></g>';
    if (k === 1) s += '<g fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"><path d="M64 86 L50 66 M64 86 L86 60 M208 82 L196 58 M208 82 L234 66"/></g>';
    if (k === 4) s += '<g fill="#5c2b29" stroke="#2b0f0e" stroke-width="1"><ellipse cx="57" cy="76" rx="6" ry="4.5"/><ellipse cx="76" cy="72" rx="6" ry="4.5"/><ellipse cx="202" cy="70" rx="6" ry="4.5"/><ellipse cx="160" cy="112" rx="7" ry="5"/></g>' +
      '<path d="M52 72 L62 80 M71 68 L81 76 M197 66 L207 74 M154 108 L166 116" stroke="#ced4da" stroke-width="1.2"/>';
    if (k === 5) s += '<circle cx="150" cy="62" r="17" fill="#e3fafc" stroke="' + ACC + '" stroke-width="2" stroke-dasharray="4 3"/>' + t(150, 70, '?', ACC, 'middle', 800, 20);
    if (k === 2) s += '<g fill="none" stroke="#e8590c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M248 132 L252 104 M246 110 l6 -6 5 7"/></g>' + t(256, 124, 'back-', ACC, null, 800, 10) + t(256, 135, 'up', ACC, null, 800, 10);
    // PA label
    s += t(92, 142, 'PA · mPAP > 20', '#1864ab', null, 750, 10.5);
    // heart: RV strained (big, thick wall); LA + LV
    s += '<path d="M28 182 C28 162 52 154 84 156 C116 156 136 164 136 184 C136 206 112 216 82 216 C48 216 28 202 28 182 Z" fill="#a5d8ff" stroke="' + RED + '" stroke-width="5"/>' +
      t(82, 186, 'RV', '#0b2545', 'middle', 800, 14) + t(82, 202, 'strains', RED, 'middle', 700, 11);
    var hf = k === 2 ? '#ffa8a8' : '#ffc9c9', he = k === 2 ? '#e8590c' : RED, hw = k === 2 ? 3 : 1.6;
    s += '<rect x="196" y="138" width="44" height="20" rx="9" fill="' + hf + '" stroke="' + he + '" stroke-width="' + hw + '"/>' + t(218, 152, 'LA', '#0b2545', 'middle', 800, 11) +
      '<path d="M172 176 C172 166 186 162 220 162 C254 162 272 168 272 184 C272 204 250 216 222 216 C192 216 172 202 172 186 Z" fill="' + hf + '" stroke="' + he + '" stroke-width="' + hw + '"/>' + t(222, 194, 'LV', '#0b2545', 'middle', 800, 14);
    var lab = ['', 'WHO group 1, pulmonary arterial hypertension: the small pulmonary arteries are thick-walled and narrow, so the right ventricle strains',
      'WHO group 2, left heart disease: high pressure in the left atrium and ventricle backs up through the pulmonary veins into the lungs, so the right ventricle strains',
      'WHO group 3, lung disease or hypoxia: damaged lungs and low oxygen make the lung vessels constrict and disappear, so the right ventricle strains',
      'WHO group 4, chronic thromboembolic pulmonary hypertension: old clots that never dissolved have turned into scar inside the pulmonary arteries, so the right ventricle strains',
      'WHO group 5, unclear or multiple mechanisms: blood, systemic and metabolic diseases raise the pulmonary pressure in several ways, so the right ventricle strains'][k] || 'Pulmonary circulation';
    return '<svg class="cl-svg cl-wide" viewBox="0 0 300 222" role="img" aria-label="' + lab + '" style="max-width:380px">' + s + '</svg>';
  }
  if (window.CardioUI && window.CardioUI.addVis) window.CardioUI.addVis('phgrp', phSVG);

  /* ---------- 1) key picture (classify: the 5 WHO groups) ---------- */
  D.classify = {
    label: 'Group',
    sets: [
      { id: 'who', label: 'WHO groups', sub: 'cause → treatment', icon: 'lungs', compareLabel: 'Compare all', cols: 5, colsSm: 3,
        rows: [{ key: 'cause', label: 'Causes' }, { key: 'how', label: 'Mechanism' }, { key: 'tx', label: 'Treatment focus' }, { key: 'icu', label: 'ICU tip' }],
        items: [
          { id: 'g1', label: 'Group 1: pulmonary arterial hypertension (PAH)', short: '1 · PAH', sub: 'the arteries', sev: 'critical', vis: { type: 'phgrp', kind: 1 },
            text: 'The disease is in the <b>small pulmonary arteries</b> themselves: thick walls, narrow lumen. Rare, but the group the PAH drugs are made for.',
            rows: { cause: 'Idiopathic, heritable, drugs (e.g., methamphetamine), connective tissue disease (scleroderma), HIV, portal hypertension, congenital shunts',
              how: 'Precapillary: <b>PAWP ≤ 15</b>, <b>PVR &gt; 2 WU</b>',
              tx: '<b>PAH drugs</b>, often 2 at once: ERA + PDE5 inhibitor; prostacyclins; sotatercept added on',
              icu: '<b>Never stop</b> an IV or SC prostacyclin. Continue home PAH drugs.' } },
          { id: 'g2', label: 'Group 2: left heart disease', short: '2 · Left heart', sub: 'most common', sev: 'severe', vis: { type: 'phgrp', kind: 2 },
            text: 'The <b>most common</b> cause. A stiff or weak left heart, or a bad mitral or aortic valve, pushes pressure back into the lungs.',
            rows: { cause: 'HFrEF, HFpEF, mitral or aortic valve disease',
              how: 'Postcapillary: <b>PAWP &gt; 15</b>',
              tx: '<b>Treat the left heart</b>: diuretics, GDMT, fix the valve',
              icu: 'PAH drugs are <b>not</b> used routinely here: dilating the lung arteries can flood a congested lung.' } },
          { id: 'g3', label: 'Group 3: lung disease or hypoxia', short: '3 · Lungs', sub: 'hypoxia', sev: 'severe', vis: { type: 'phgrp', kind: 3 },
            text: 'Low oxygen makes lung vessels <b>constrict</b>; damaged lungs lose vessels. "Cor pulmonale" = the RV failing from lung disease.',
            rows: { cause: 'COPD, interstitial lung disease, sleep apnea and hypoventilation, high altitude',
              how: 'Hypoxic vasoconstriction + loss of lung vessels',
              tx: '<b>Oxygen</b> and treat the lung disease (inhaled treprostinil in some interstitial lung disease)',
              icu: 'Avoid hypoxia and hypercapnia: both squeeze the lung vessels.' } },
          { id: 'g4', label: 'Group 4: chronic thromboembolic PH (CTEPH)', short: '4 · CTEPH', sub: 'old clots', sev: 'severe', vis: { type: 'phgrp', kind: 4 },
            text: 'After a PE, some clots never dissolve: they turn into <b>scar and webs</b> in the arteries. Suspect it if dyspnea persists months after a PE.',
            rows: { cause: 'Previous PE (not always known)',
              how: 'Fixed obstruction of the pulmonary arteries',
              tx: '<b>Lifelong anticoagulation</b>. Surgery (pulmonary endarterectomy) can cure; balloon angioplasty; riociguat',
              icu: 'Screening test: <b>V/Q scan</b>. No gaps in anticoagulation without a plan.' } },
          { id: 'g5', label: 'Group 5: unclear or multiple mechanisms', short: '5 · Other', sub: 'mixed', sev: 'moderate', vis: { type: 'phgrp', kind: 5 },
            text: 'Several mechanisms at once, or not well understood.',
            rows: { cause: 'Blood disorders (e.g., sickle cell disease, myeloproliferative), sarcoidosis, kidney failure on dialysis, metabolic disorders',
              how: 'Mixed',
              tx: '<b>Treat the underlying disease</b>',
              icu: 'Look for the trigger (e.g., a sickle cell crisis).' } }
        ] }
    ],
    note: 'Teaching drawing. Every group ends in the same place: a <b>right ventricle pushing against high pressure</b>. Definition (2022 ESC/ERS): <b>mPAP &gt; 20 mmHg</b> at rest on right heart catheterization; precapillary PH adds PAWP ≤ 15 mmHg and PVR &gt; 2 Wood units.'
  };

  /* ---------- 2) crashing RV (cardio.js cycle) ---------- */
  D.cycle = {
    label: 'The RV failure spiral in pulmonary hypertension',
    intro: 'The RV is thin and built for low pressure. Raise its afterload and it <b>dilates</b>, pushes the septum into the LV (<b>RV–LV interdependence</b>), the LV under-fills, BP falls, and the RV’s own blood supply falls with it.',
    center: { title: 'Crashing|RV', sub: 'afterload|mismatch' },
    nodes: [
      { id: 'pvr', label: 'Afterload ↑', sub: 'PVR ↑' },
      { id: 'rv', label: 'RV dilates', sub: 'wall stress, TR ↑' },
      { id: 'sep', label: 'Septum shifts', sub: 'LV squeezed ("D")' },
      { id: 'co', label: 'BP ↓', sub: 'CO ↓, cool' },
      { id: 'isch', label: 'RV ischemia', sub: 'RV perfusion ↓' },
      { id: 'fail', label: 'RV weaker', sub: 'pumps even less' }
    ],
    breakLabel: 'Cut the spiral: tap a fix',
    hint: 'Each fix shows where it cuts the loop. Most crashing RVs need several at once.',
    breakers: [
      { id: 'gas', label: 'O₂, CO₂ and pH', at: ['pvr'], tag: 'Don’t', short: 'avoid hypoxia, hypercapnia, acidosis',
        text: '<b>Hypoxia, hypercapnia and acidosis all constrict the lung arteries</b>: avoid all three. O₂ to target, treat the acidosis, avoid sedation that drops the breathing, treat pain and fever.' },
      { id: 'inh', label: 'iNO / inhaled epoprostenol', at: ['pvr'], tag: 'Selective', short: 'dilate the lung vessels only',
        text: 'Inhaled pulmonary vasodilators reach only <b>ventilated</b> alveoli: PVR ↓ and V/Q better, with little drop in systemic BP. iNO: watch methemoglobin; <b>wean slowly</b> (rebound PH if stopped suddenly).' },
      { id: 'vol', label: 'Careful fluids', at: ['rv', 'sep'], tag: 'Often: diurese', short: 'shrink the RV',
        text: 'A dilated, overloaded RV usually needs <b>less</b> volume: IV diuretics (or ultrafiltration) shrink it and let the septum move back. A <b>small bolus only if clearly preload-dependent</b>, then reassess. Big boluses make it worse.' },
      { id: 'press', label: 'Norepinephrine / vasopressin', at: ['co', 'isch'], tag: 'MAP > PA pressure', short: 'protect RV perfusion',
        text: '<b>Avoid hypotension.</b> The RV is perfused by the gap between aortic and RV pressure: keep the <b>MAP above the PA pressure</b>. Norepinephrine first; vasopressin raises SVR with little effect on PVR.' },
      { id: 'ino', label: 'Dobutamine / milrinone', at: ['fail', 'co'], tag: 'Inotrope', short: 'stronger RV squeeze',
        text: 'Inotropes help the RV contract. Milrinone also lowers PVR but can drop the BP: usually paired with a pressor.' },
      { id: 'ecmo', label: 'ECMO', at: ['center'], tag: 'Last line', short: 'bypass the RV',
        text: 'VA-ECMO takes over the RV’s work as a <b>bridge</b> to recovery or transplant. Call early: decide before the arrest, not after.' }
    ]
  };

  /* ---------- 3a) what you see (points) ---------- */
  D.see = {
    items: [
      { icon: 'neck', label: 'JVD', sev: 'severe', text: 'Distended neck veins, high CVP, often a big <b>v wave</b> (tricuspid regurgitation).' },
      { icon: 'steth', label: 'Heave + loud P2', sev: 'moderate', text: '<b>RV heave</b> at the left sternal border; <b>loud P2</b>; TR murmur; right-sided S3.' },
      { icon: 'drop', label: 'Edema, liver, ascites', sev: 'severe', text: 'Leg edema, <b>hepatomegaly</b>, ascites: venous congestion. Bilirubin and creatinine rise.' },
      { icon: 'warn', label: 'Exertional syncope', sev: 'critical', text: '<b>Fainting with exertion</b>: the RV can’t raise its output. An ominous sign.' },
      { icon: 'search', label: 'Echo, ECG, labs', sev: 'info', text: 'Echo: big RV, <b>D-shaped LV</b>, TR jet. ECG: right axis, RV strain, RBBB. BNP and troponin ↑.' }
    ]
  };

  /* ---------- 3b) what you do: the crashing PH patient (shock.js steps) ---------- */
  D.fix = { steps: [
    { icon: 'search', title: 'Find the trigger', bullets: ['Infection, <b>missed PAH doses or an infusion gap</b>, PE, fluid or salt load, anemia', 'New <b>atrial fibrillation or flutter</b>: poorly tolerated; sinus rhythm matters'] },
    { icon: 'lungs', title: 'Gases: the don’ts', bullets: ['No <b>hypoxia</b>, no <b>hypercapnia</b>, no <b>acidosis</b>', 'Inhaled pulmonary vasodilator per order (iNO, inhaled epoprostenol)'] },
    { icon: 'gauge', title: 'Pressure', bullets: ['No <b>hypotension</b>: norepinephrine / vasopressin early', 'Inotrope (dobutamine, milrinone) for low output'] },
    { icon: 'drop', title: 'Volume', bullets: ['Usually <b>diuresis</b> (IV loop diuretic); strict I&amp;O, daily weight; K⁺ and Mg²⁺', 'Small bolus only if preload-dependent; CVP trend'] },
    { icon: 'airway', title: 'Intubation = danger', bullets: ['Induction drugs drop the BP; positive pressure raises RV afterload', 'Most experienced operator, <b>pressor running</b>, iNO ready, low PEEP and VT, no apnea time'], warn: 'Many arrest at intubation. Avoid it if possible; if not, prepare first and call the ECMO team early.' }
  ] };

  /* ---------- 4) drug cards (cardio.js meds) ---------- */
  D.meds = {
    labels: { give: 'Give / do', hold: 'Hold / call if' },
    items: [
      { id: 'prost', name: 'IV epoprostenol · treprostinil', icon: 'syringe', tag: 'NEVER interrupt', dose: 'Continuous infusion. Epoprostenol (Flolan, Veletri): half-life <b>≤ 6 minutes</b>. Treprostinil (Remodulin): IV or SC, half-life about 4 h.',
        give: ['<b>Dedicated line or lumen</b>: no other drugs, <b>no flush, no bolus</b>', 'Backup pump or cassette and drug at the bedside; a second IV access'],
        hold: ['Never stop it, even for a scan or a line change: <b>rebound crisis</b> within minutes', 'Line occluded or pump fails: restart via any IV per protocol, call STAT', 'Headache, flushing, jaw pain, diarrhea: expected side effects; treat symptoms, don’t stop it', 'BP ↓ or new symptoms after a rate change: call (dose may be too high); never pause the infusion'] },
      { id: 'pde5', name: 'Sildenafil · tadalafil', icon: 'pill', tag: 'PDE5 inhibitor', dose: 'Oral (IV sildenafil if NPO). Keeps cGMP high: the lung arteries relax.',
        give: ['Continue the home dose in the ICU', 'BP, headache, flushing'],
        hold: ['<b>No nitrates</b> (nitroglycerin, isosorbide): severe hypotension', 'Not with riociguat', 'Sudden vision or hearing loss'] },
      { id: 'era', name: 'Bosentan · ambrisentan · macitentan', icon: 'pill', tag: 'ERA', dose: 'Oral endothelin receptor antagonists: block a strong vasoconstrictor.',
        give: ['<b>Teratogenic</b>: pregnancy test, reliable contraception', '<b>LFTs</b> (bosentan especially); Hgb'],
        hold: ['Jaundice, LFTs ↑: call', 'Edema, anemia', 'Bosentan makes hormonal contraception less reliable'] },
      { id: 'rio', name: 'Riociguat', icon: 'pill', tag: 'sGC stimulator', dose: 'Oral. For <b>CTEPH</b> (inoperable or after surgery) and PAH.',
        give: ['BP checks while it is titrated', 'Teratogenic: contraception'],
        hold: ['<b>Never with nitrates or PDE5 inhibitors</b>', 'Hypotension, hemoptysis'] },
      { id: 'sota', name: 'Sotatercept', icon: 'syringe', tag: 'New · 2024', dose: 'SC injection every 3 weeks, <b>added on</b> to other PAH drugs (activin signaling inhibitor; STELLAR trial).',
        give: ['<b>Hgb and platelets</b> before each of the first 5 doses (longer if unstable)', 'Teratogenic: contraception'],
        hold: ['Platelets &lt; 50,000 before the first dose: don’t start', '<b>Hgb ↑</b> (erythrocytosis), <b>platelets ↓</b>', '<b>Bleeding</b> (serious bleeding: don’t give)'] },
      { id: 'ac', name: 'Anticoagulation', icon: 'clot', tag: 'CTEPH: lifelong', dose: 'DOAC or warfarin for <b>CTEPH</b>, for life. Not routine in other groups.',
        give: ['Bridging plan before procedures', 'Bleeding signs; Hgb'],
        hold: ['Active bleeding: call, reversal per order'] }
    ]
  };

  /* ---------- 5) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'syringe', label: 'Prostacyclin infusion stopped', when: 'Occluded line, pump alarm, pulled catheter', sev: 'critical',
        signs: ['Dyspnea, chest pain, SpO₂ ↓, BP ↓ within minutes'],
        do: ['Restart at once via any IV (per protocol); backup pump', 'Call the provider / PH team STAT'] },
      { icon: 'gauge', label: 'Hypotension', when: 'MAP falling toward the PA pressure', sev: 'critical',
        signs: ['MAP ↓, HR ↑, lactate ↑, cool skin, urine ↓'],
        do: ['Norepinephrine / vasopressin per order', 'No large fluid boluses'] },
      { icon: 'warn', label: 'Syncope', when: 'With exertion or straining', sev: 'critical',
        signs: ['Fainting, near-fainting, chest pain on effort'],
        do: ['Lay flat, monitor, notify', 'Echo, labs; look for a trigger'] },
      { icon: 'pulse', label: 'New AF or flutter', when: 'Any PH patient', sev: 'severe',
        signs: ['Irregular HR ↑, BP ↓, worse dyspnea'],
        do: ['Notify; rate or rhythm control per order', 'Prepare for cardioversion'] },
      { icon: 'airway', label: 'Intubation planned', when: 'Worsening hypoxemia; high risk of arrest at induction', sev: 'critical',
        signs: ['SpO₂ falling despite high O₂, RR ↑, work of breathing ↑, CO₂ rising'],
        do: ['Experienced team, pressor running, iNO ready', 'Code cart; ECMO team aware'] },
      { icon: 'kidney', label: 'Cardiorenal / liver congestion', when: 'RV failure worsening', sev: 'severe',
        signs: ['Creatinine ↑, bilirubin ↑, urine ↓, ascites'],
        do: ['Notify; diuretic plan, inotrope', 'Daily weight, I&amp;O'] }
    ]
  };

  /* ---------- 6) test ---------- */
  D.quiz = [
    { tag: 'WHO group', plan: [TP.ph],
      q: 'A 66-year-old man with severe COPD has chronic hypoxemia. Right heart catheterization shows mPAP 31 mmHg, PAWP 10 mmHg and PVR 4 Wood units. Which WHO group best fits his pulmonary hypertension?',
      options: ['Group 3: lung disease or hypoxia', 'Group 1: pulmonary arterial hypertension', 'Group 2: left heart disease', 'Group 4: CTEPH'], answer: 0,
      why: 'Lung disease with chronic hypoxemia causes hypoxic vasoconstriction and loss of lung vessels: group 3. The low PAWP rules out left heart disease (group 2, PAWP > 15). The core treatment is oxygen and treating the COPD, not PAH drugs.' },
    { tag: 'Prostacyclin', plan: [TP.ph, TP.meds, TP.access],
      q: 'A woman with idiopathic PAH receives continuous IV epoprostenol through a tunneled central catheter. Her pump alarms "occlusion" and the infusion has stopped. What is the nurse’s priority?',
      options: ['Restart the infusion through another IV at once, per protocol', 'Flush the catheter with saline to clear the occlusion, then resume the drug', 'Wait for pharmacy to prepare a new cassette', 'Hold the drug until the provider can assess her'], answer: 0,
      why: 'Epoprostenol’s half-life is a few minutes: an interruption can cause rebound pulmonary hypertension and collapse. Restart it right away (peripheral IV if needed, per protocol) and call. Never flush the line: that boluses drug and can drop the BP.' },
    { tag: 'Crashing RV', plan: [TP.ph, TP.hemo, TP.lowco],
      q: 'A man with known PAH has BP 80/48 mmHg (MAP 59), HR 116, CVP 19 mmHg and distended neck veins. Echo shows a dilated RV and a D-shaped LV. Which order should the nurse expect first?',
      options: ['Norepinephrine infusion to raise the MAP', '2 L normal saline bolus, wide open, to fill the RV', 'Nitroglycerin infusion to lower the preload', 'Furosemide 80 mg IV push to unload the RV'], answer: 0,
      why: 'The RV is perfused by the gap between aortic and RV pressure: hypotension starves it and the spiral speeds up. A pressor restores the MAP. With a high CVP and a dilated RV, large boluses push the septum further into the LV and lower output; nitroglycerin drops the BP. Diuresis is often right for an overloaded RV, but later: not while the MAP is 59 and the RV is underperfused.' },
    { type: 'sata', tag: 'Intubation', plan: [TP.ph, TP.rsi, TP.gases],
      q: 'A patient with severe pulmonary hypertension and RV failure needs intubation for worsening hypoxemia. What should the nurse prepare? Select all that apply.',
      options: ['A vasopressor infusion running or ready before induction', 'Inhaled nitric oxide ready for the circuit', 'The most experienced airway operator available', 'Permissive hypercapnia orders to protect the lungs', 'High tidal volumes and PEEP to recruit the lungs'], answer: [0, 1, 2],
      why: 'Induction drugs drop the SVR and BP, and positive pressure raises RV afterload: many of these patients arrest at intubation. Have the pressor running, iNO ready and the best operator. Hypercapnia and high pressures both raise PVR, so they make the RV worse.' },
    { tag: 'Drug safety', plan: [TP.ph, TP.meds],
      q: 'A patient who takes sildenafil for PAH reports chest pressure. Which order should the nurse question?',
      options: ['Sublingual nitroglycerin', '12-lead ECG now', 'High-sensitivity troponin', 'Oxygen to keep SpO₂ ≥ 92%'], answer: 0,
      why: 'PDE5 inhibitors (sildenafil, tadalafil) with nitrates cause severe, prolonged hypotension, which a failing RV cannot tolerate. The same applies to riociguat. Clarify with the provider before any nitrate. Nitrates are avoided within 24 h of sildenafil (48 h of tadalafil); for chest pain, other causes and treatments are used per the provider.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Heart J. 2022;43(38):3618-3731. doi:10.1093/eurheartj/ehac237',
      'Kovacs G, Bartolome S, Denton CP, et al. Definition, classification and diagnosis of pulmonary hypertension. Eur Respir J. 2024;64(4):2401324. doi:10.1183/13993003.01324-2024 (7th World Symposium on Pulmonary Hypertension)',
      'Hoeper MM, Badesch DB, Ghofrani HA, et al. Phase 3 trial of sotatercept for treatment of pulmonary arterial hypertension (STELLAR). N Engl J Med. 2023;388(16):1478-1490. doi:10.1056/NEJMoa2213558',
      'Konstam MA, Kiernan MS, Bernstein D, et al. Evaluation and management of right-sided heart failure: a scientific statement from the American Heart Association. Circulation. 2018;137(20):e578-e622. doi:10.1161/CIR.0000000000000560',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.'
    ],
    note: 'Definition (mPAP > 20 mmHg; precapillary PAWP ≤ 15 mmHg and PVR > 2 WU) and the 5 clinical groups: 2022 ESC/ERS guidelines and the 7th World Symposium (2024). Sotatercept: STELLAR and the US product label (don’t start if platelets &lt; 50,000/mm³; Hgb and platelets before each of the first 5 doses, longer if unstable; bleeding; embryo-fetal toxicity). PDE5 inhibitor + nitrate timing (24 h sildenafil, 48 h tadalafil): product labels, general teaching value. RV failure physiology and volume management: AHA 2018 statement. Prostacyclin line care (never interrupt, dedicated lumen, no flush or bolus, backup pump) follows product labels and institutional protocols. Drug half-lives and ICU support choices are general teaching values.',
    disclaimer: 'For education only. Patients are fictional. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
