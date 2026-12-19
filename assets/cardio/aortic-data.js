/*
 * Aortic aneurysm, dissection, rupture — STANDARD-format lesson. Page data for ShockUI + CardioUI + LessonUI
 * (formats: notes at the top of assets/shock/shock.js, assets/cardio/cardio.js and assets/lesson/lesson.js).
 * Clinical source of truth: 2022 ACC/AHA guideline for the diagnosis and management of aortic disease (Isselbacher EM,
 * et al.), 2018 SVS AAA practice guideline (Chaikof EL, et al.) for ruptured-AAA resuscitation, and the CCRN Exam Handbook
 * bibliography (Hartjes 2023; Perpetua & Keegan 2021; Johnson 2023 AACN Procedure Manual; Hardin & Kaplow 2025).
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026.
 * Teaching values only; fictional patients.
 */
(function () {
  'use strict';
  var D = {};

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: '2. Aortic aneurysm, dissection, rupture' }],
    end: 'Done with aortic disease?',
    endLinks: [{ label: 'Related: Hypertensive crisis', href: 'hypertensive-crisis.html', icon: 'gauge' }, { label: 'Related: Structural heart defects (acute AR, new diastolic murmur)', href: 'structural-heart-defects.html', icon: 'heart' }, { label: 'Related: Cardiac trauma (blunt aortic injury)', href: 'cardiac-trauma.html', icon: 'heart' }, { label: 'Related: Vascular disorders (PAD, acute limb ischemia)', href: 'vascular-disorders.html', icon: 'vessel' }]
  };

  /* ---------- page shell (STANDARD format: key picture → bedside → topic → fix → watch for → mini case → test) ---------- */
  D.page = {
    title: 'Aortic Aneurysm, Dissection, Rupture',
    lead: 'Bulge, tear or burst. Find where it is, slow the heart before the pressure, and never thin the blood.',
    eyebrow: 'CCRN test plan · Cardiovascular 2',
    format: { type: 'standard', min: 25 },
    hero: ['#3b0a14', '#7a1528', '#e03131'],
    chips: ['Type A = OR now', 'β-blocker first: HR ≤ 60 → SBP 100–120', 'Arms differ > 20 mmHg', 'No anticoagulants'],
    sections: [
      { id: 'picture', nav: 'Key picture', title: 'The key picture: where is it?', sub: 'Pick aneurysm, dissection or rupture. Tap a type, or tap the aorta itself.', components: ['aorta'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside', sub: 'Eight findings to spot. Then check both arms (and the legs).', components: ['tiles', 'armbp'] },
      { id: 'impulse', nav: 'Anti-impulse', title: 'Anti-impulse therapy: heart rate first', sub: 'Get both numbers into the green. Order matters: try the vasodilator first and watch the HR.', components: ['titrate'] },
      { id: 'repair', nav: 'Repair', title: 'Repair: open vs endovascular', sub: 'Tap a repair. "Compare all" puts them side by side.', components: ['repair'] },
      { id: 'fix', nav: 'Fix it', title: 'Fix it: priorities and meds', sub: 'Step through the first hour, then flip the drug cards.', components: ['steps', 'meds'] },
      { id: 'watch', nav: 'Watch for', title: 'Watch for', sub: 'Red flags before and after repair. Tap a card for signs and what to do.', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: what\'s next?', sub: 'Five decisions. A wrong choice is not applied: read why and try again.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions. Single best answer unless marked.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- CCRN test-plan items (verbatim) ---------- */
  var TP = {
    aortic: 'Aortic aneurysm, dissection, rupture (i.e. thoracic, abdominal)',
    vi: 'Vascular interventions (e.g., stents, fem-pop bypass, carotid endarterectomy)',
    tamp: 'Cardiac tamponade',
    shock: 'Shock states (e.g., distributive, obstructive)',
    pain: 'Pain',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    painA: 'Conduct pain assessments',
    endo: 'endovascular procedures',
    mHemo: 'non-invasive and invasive hemodynamic monitoring',
    meds: 'medications (e.g., safe administration, monitoring, polypharmacy)',
    periop: 'pre- and post-operative care',
    bleed: 'bleeding and clotting disorders',
    mtp: 'transfusion of blood products, exchange transfusions, massive transfusions',
    neuroDrain: 'neurologic surgical monitoring devices and drains (e.g., ICP, ventricular drain)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Cardiovascular', icon: 'heart', items: ['2. ' + TP.aortic, '5. ' + TP.tamp, '16. ' + TP.vi] },
      { label: 'Multisystem', icon: 'brain', items: ['14. ' + TP.pain, '17. ' + TP.shock] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hemo, TP.emerg, TP.painA] },
      { label: 'Recognize indications for and manage patients with/requiring:', icon: 'list', items: [TP.endo, TP.mHemo, TP.meds, TP.periop, TP.bleed, TP.mtp, TP.neuroDrain] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions. Cardiovascular is 13% of the exam.'
  };

  /* ---------- 1) key picture: interactive aorta ---------- */
  D.aorta = {
    aorta3d: true,   // interactive 3D aorta (assets/cardio/aorta3d.js) when WebGL works; the flat drawing otherwise
    rows: [{ key: 'where', label: 'Where' }, { key: 'signs', label: 'Looks like' }, { key: 'mgmt', label: 'Management' }, { key: 'pearl', label: 'Exam pearl' }],
    key: 'mgmt',
    modes: [
      { id: 'aneurysm', label: 'Aneurysm', sub: 'bulge', icon: 'target', sev: 'moderate', hint: 'Aneurysm = all 3 wall layers dilate. Tap the aorta in the chest or the belly.',
        items: [
          { id: 'taa-asc', label: 'Thoracic aneurysm: ascending', short: 'TAA: ascending', sub: 'chest', sev: 'moderate', segs: ['root', 'asc'], bulge: ['asc'], hit: ['root', 'asc', 'arch'],
            text: 'Often silent; found on imaging. Risk: <b>bicuspid valve, Marfan</b> / genetic disease, HTN.',
            rows: { where: 'Aortic root / ascending aorta', signs: 'Usually none. Big ones: chest pain, <b>aortic regurgitation</b> murmur, hoarseness, dysphagia', mgmt: 'BP + HR control (β-blocker / ARB), no smoking. <b>Elective repair ~5.5 cm</b> (5.0 cm or less in genetic disease / fast growth)', pearl: 'New severe chest or back pain in a known aneurysm = dissection or rupture until proven otherwise' } },
          { id: 'taa-desc', label: 'Thoracic aneurysm: descending', short: 'TAA: descending', sub: 'chest', sev: 'moderate', segs: ['desc'], bulge: ['desc'], hit: ['desc'],
            text: 'Atherosclerosis + HTN in older smokers.',
            rows: { where: 'Below the left subclavian, above the diaphragm', signs: 'Back pain between the shoulder blades, hoarseness (recurrent laryngeal nerve), dysphagia', mgmt: 'BP control; repair at ~5.5 cm, usually <b>TEVAR</b>', pearl: 'After TEVAR: watch the <b>legs</b> (spinal cord ischemia)' } },
          { id: 'aaa', label: 'Abdominal aortic aneurysm (AAA)', short: 'AAA', sub: 'infrarenal', sev: 'severe', segs: ['infra'], bulge: ['infra'], hit: ['supra', 'infra', 'iliac'],
            text: 'Most aneurysms. <b>Men &gt; 65 who smoke</b>, HTN, family history.',
            rows: { where: '<b>Below the renal arteries</b> (most)', signs: '<b>Pulsatile abdominal mass</b>, abdominal / back pain; often silent', mgmt: 'Stop smoking, BP control, surveillance. <b>Repair ≥ 5.5 cm (men), ≥ 5.0 cm (women)</b> or growth ≥ 0.5 cm/yr or symptoms: EVAR or open', pearl: 'Don\'t palpate deeply; symptomatic AAA = urgent repair' } }
        ] },
      { id: 'dissection', label: 'Dissection', sub: 'tear', icon: 'bolt', sev: 'critical', hint: 'Dissection = an intimal tear; blood splits the wall into a false lumen (purple). Tap a segment.',
        groups: [{ label: 'Stanford (decides treatment)', items: ['a', 'b'] }, { label: 'DeBakey (where it starts / spreads)', items: ['d1', 'd2', 'd3'] }],
        items: [
          { id: 'a', label: 'Stanford type A', short: 'Type A', sub: 'ascending involved', sev: 'critical', segs: ['root', 'asc', 'arch', 'desc', 'supra', 'infra'], look: 'flap', tear: 'asc', hit: ['root', 'asc', 'arch'],
            text: '<b>Any</b> involvement of the ascending aorta, wherever the tear starts. Mortality rises every hour untreated.',
            rows: { where: 'Ascending ± arch ± descending (= DeBakey I or II)', signs: 'Tearing chest pain, <b>AR murmur</b>, pulse / BP differential, stroke, syncope, <b>tamponade</b>, inferior STEMI (RCA)', mgmt: '<b>Emergency open surgery</b>. Anti-impulse therapy and pain control while the OR gets ready', pearl: 'Type A → OR. Hypotension = tamponade, rupture or severe AR' } },
          { id: 'b', label: 'Stanford type B', short: 'Type B', sub: 'descending only', sev: 'severe', segs: ['desc', 'supra', 'infra'], look: 'flap', tear: 'desc', hit: ['desc', 'supra', 'infra', 'iliac'],
            text: 'Starts after the left subclavian; the ascending aorta is spared. Most are hypertensive.',
            rows: { where: 'Distal to the left subclavian (= DeBakey III)', signs: 'Tearing <b>back</b> pain, HTN, malperfusion: gut, kidneys, legs, spinal cord', mgmt: '<b>Uncomplicated: medical</b> (IV β-blocker + vasodilator, pain control, ICU, serial imaging). <b>Complicated</b> (malperfusion, rupture, refractory pain / HTN, rapid growth): <b>TEVAR</b>', pearl: 'Type B → BP and HR control. "Complicated" = repair' } },
          { id: 'd1', label: 'DeBakey I', short: 'I', sub: 'asc → beyond', sev: 'critical', segs: ['root', 'asc', 'arch', 'desc', 'supra', 'infra'], look: 'flap', tear: 'asc',
            text: 'Starts in the ascending aorta and extends to the arch and beyond.',
            rows: { where: 'Ascending + arch + descending (± abdominal)', signs: 'As type A, plus malperfusion anywhere', mgmt: '= <b>Stanford A</b>: emergency surgery', pearl: 'DeBakey I and II = Stanford A' } },
          { id: 'd2', label: 'DeBakey II', short: 'II', sub: 'ascending only', sev: 'critical', segs: ['root', 'asc'], look: 'flap', tear: 'asc',
            text: 'Confined to the ascending aorta.',
            rows: { where: 'Ascending aorta only', signs: 'Chest pain, AR murmur, tamponade', mgmt: '= <b>Stanford A</b>: emergency surgery', pearl: 'Small extent, same emergency' } },
          { id: 'd3', label: 'DeBakey III', short: 'III', sub: 'descending', sev: 'severe', segs: ['desc', 'supra'], look: 'flap', tear: 'desc',
            text: 'Starts in the descending aorta: IIIa stays above the diaphragm, IIIb extends below it.',
            rows: { where: 'Descending thoracic (IIIa) ± abdominal (IIIb)', signs: 'Back pain, HTN, malperfusion', mgmt: '= <b>Stanford B</b>: medical ± TEVAR', pearl: 'DeBakey III = Stanford B' } }
        ] },
      { id: 'rupture', label: 'Rupture', sub: 'burst', icon: 'blood', sev: 'critical', hint: 'Rupture = blood leaves the aorta. Tap the aorta: in the belly, next to the heart or in the chest.',
        items: [
          { id: 'raaa', label: 'Ruptured AAA', short: 'AAA rupture', sub: 'retroperitoneum', sev: 'critical', segs: ['infra'], bulge: ['infra'], bleed: 'abd', hit: ['supra', 'infra', 'iliac'],
            text: 'Classic triad: <b>hypotension + back / flank / abdominal pain + pulsatile mass</b>. A contained retroperitoneal bleed may buy time.',
            rows: { where: 'Retroperitoneum (contained) or free into the abdomen', signs: 'Sudden severe back / flank pain, syncope, shock; flank ecchymosis late (Grey Turner)', mgmt: '<b>Permissive hypotension</b> (SBP ~70–90, awake), blood not crystalloid (MTP), 2 large-bore IVs, straight to OR / EVAR', pearl: 'Don\'t push BP to normal: you blow the clot off' } },
          { id: 'rtamp', label: 'Type A rupture into the pericardium', short: 'Into pericardium', sub: 'tamponade', sev: 'critical', segs: ['root', 'asc'], look: 'flap', tear: 'asc', bleed: 'peri', hit: ['root', 'asc', 'arch'],
            text: 'The commonest killer in type A: blood fills the pericardial sac.',
            rows: { where: 'Ascending aorta → pericardium', signs: '<b>Beck triad</b>: hypotension, JVD, muffled heart sounds; pulsus paradoxus; PEA', mgmt: '<b>Stop antihypertensives</b>, volume / blood, emergency surgery. Pericardiocentesis only as controlled, small-volume drainage if the OR is not available', pearl: 'Sudden hypotension in type A = tamponade until proven otherwise' } },
          { id: 'rthor', label: 'Thoracic rupture', short: 'Thoracic', sub: 'hemothorax', sev: 'critical', segs: ['desc'], bulge: ['desc'], bleed: 'chest', hit: ['desc'],
            text: 'Bleeds into the left chest (or mediastinum).',
            rows: { where: 'Left pleural space / mediastinum', signs: 'Shock, ↓ breath sounds left, dyspnea, hemoptysis; wide mediastinum', mgmt: 'Blood products, permissive hypotension, emergency <b>TEVAR</b> / surgery; chest tube per surgeon', pearl: 'Massive left hemothorax + shock in a known TAA' } }
        ] }
    ],
    note: 'Classification and thresholds: 2022 ACC/AHA aortic disease guideline. The newer TEM / SVS classification adds arch entry ("non-A non-B"); the exam uses Stanford and DeBakey.'
  };

  /* ---------- 2) bedside ---------- */
  D.tiles = [
    { icon: 'bolt', sev: 'critical', title: 'Pain: abrupt, worst at onset', big: '"Tearing"', text: 'Sharp, ripping chest or back pain that may <b>migrate</b>. ~5–10% are painless (older, diabetic, neuro symptoms).' },
    { icon: 'pulse', sev: 'critical', title: 'Pulse / BP differential', big: '> 20 mmHg', text: 'SBP difference between arms, weak or absent radial / carotid / femoral pulse. <b>A normal check does not rule it out.</b>' },
    { icon: 'steth', sev: 'severe', title: 'New diastolic murmur', big: 'AR', text: 'Aortic regurgitation in type A: decrescendo diastolic murmur, wide pulse pressure, acute HF.' },
    { icon: 'brain', sev: 'severe', title: 'Neuro deficit', big: 'Stroke · syncope', text: 'Carotid involvement → stroke; spinal arteries → <b>paraplegia</b>; hoarseness, Horner syndrome.' },
    { icon: 'gi', sev: 'severe', title: 'Malperfusion', big: 'Gut · kidney · leg', text: 'Abdominal pain + ↑ lactate, oliguria / ↑ creatinine, cold pulseless leg, <b>inferior STEMI</b> (RCA).' },
    { icon: 'gauge', sev: 'moderate', title: 'BP: high or low?', big: '↑ in B · ↓ in A', text: 'Most type B are hypertensive. <b>Hypotension</b> = tamponade, rupture, severe AR, or a false low arm.' },
    { icon: 'target', sev: 'moderate', title: 'AAA: pulsatile mass', big: 'Belly + back', text: 'Pulsatile mass ± bruit. Rupture: pain + hypotension + mass. Grey Turner sign is late.' },
    { icon: 'search', sev: 'info', title: 'Imaging + labs', big: 'CTA', text: '<b>CT angiography</b> (TEE if unstable). Wide mediastinum on CXR. Low D-dimer helps only in low-risk patients.' }
  ];
  D.armbp = {
    title: 'Check both arms (and the legs)',
    cut: 20,
    tip: 'Use the <b>higher-reading arm</b> for BP and the arterial line: the low arm under-reads ("pseudohypotension").',
    presets: [
      { id: 'well', label: 'Well', sub: 'no dissection', sev: 'normal', r: [136, 82], l: [130, 80], pulses: { rr: 1, lr: 1, rf: 1, lf: 1 },
        text: 'Small differences (&lt; 10–20 mmHg) are common and normal.' },
      { id: 'diss', label: 'Type A', sub: 'arch involved', sev: 'critical', r: [184, 102], l: [142, 84], pulses: { rr: 1, lr: 0.5, rf: 1, lf: 1 },
        text: 'The flap narrows the left subclavian: <b>42 mmHg difference</b> and a weak left radial. Treat the <b>right</b> (higher) arm\'s number.' },
      { id: 'mal', label: 'Type B', sub: 'leg malperfusion', sev: 'severe', r: [172, 98], l: [166, 94], pulses: { rr: 1, lr: 1, rf: 1, lf: 0 },
        text: 'Arms match, but the <b>left femoral pulse is gone</b>: limb malperfusion = complicated type B → TEVAR. Always check the legs.' }
    ]
  };

  /* ---------- 3) anti-impulse therapy (titrate) ---------- */
  function guard(st, txt, sev) {
    if (st.hr < 50) return { text: txt + ' <b>HR &lt; 50:</b> too slow; hold the β-blocker and recheck.', sev: 'severe' };
    if (st.sbp < 95) return { text: txt + ' <b>SBP &lt; 95:</b> too low; watch for malperfusion (UO, mentation) and look for tamponade / rupture.', sev: 'severe' };
    return { text: txt, sev: sev || 'normal' };
  }
  function bbOn(st) { return (st.given.esmolol || 0) + (st.given.labetalol || 0) > 0; }
  D.titrate = {
    intro: 'Goal: lower the <b>force of each beat (dP/dt)</b> on the torn wall. Slow the heart <b>first</b>, then lower the pressure. A vasodilator alone causes reflex tachycardia and more shear.',
    gauges: [
      { key: 'hr', label: 'Heart rate', unit: '/min', min: 30, max: 140, lo: 50, hi: 60, target: '≤ 60', start: 108 },
      { key: 'sbp', label: 'Systolic BP', unit: 'mmHg', min: 60, max: 220, lo: 100, hi: 120, start: 186 }
    ],
    meter: { label: 'Shear on the aortic wall (dP/dt)', lo: 'low', hi: 'high', calc: function (st) { var m = ((st.hr - 40) / 60) * 0.55 + ((st.sbp - 80) / 80) * 0.45; return (st.hr <= 60 && st.sbp <= 120) ? Math.min(m, 0.38) : Math.max(m, 0.42); } },
    actions: [
      { id: 'esmolol', label: 'Esmolol IV', sub: 'β-blocker · minutes', icon: 'heart', apply: function (st) {
        var dh = Math.max(4, Math.round((st.hr - 45) * 0.3)); st.hr -= dh; st.sbp -= 8;
        return guard(st, 'HR ↓ ' + dh + '. Short-acting: easy to titrate or stop.'); } },
      { id: 'labetalol', label: 'Labetalol IV', sub: 'α + β-blocker', icon: 'heart', apply: function (st) {
        var dh = Math.max(3, Math.round((st.hr - 45) * 0.22)); st.hr -= dh; st.sbp -= 14;
        return guard(st, 'HR ↓ ' + dh + ', SBP ↓ 14 (α effect too).'); } },
      { id: 'nicardipine', label: 'Nicardipine IV', sub: 'vasodilator (CCB)', icon: 'syringe', apply: function (st) {
        st.sbp -= 18;
        if (!bbOn(st)) { st.hr += 12; return { text: 'SBP ↓ 18 but <b>reflex tachycardia: HR ↑ 12</b>. Shear goes up. Give the β-blocker first!', sev: 'critical' }; }
        return guard(st, 'SBP ↓ 18. β-blockade blunts the reflex tachycardia.'); } },
      { id: 'snp', label: 'Nitroprusside IV', sub: 'vasodilator', icon: 'syringe', apply: function (st) {
        st.sbp -= 24;
        if (!bbOn(st)) { st.hr += 14; return { text: 'SBP ↓ 24, <b>HR ↑ 14 (reflex)</b>. Never alone in dissection: β-blocker first.', sev: 'critical' }; }
        return guard(st, 'SBP ↓ 24. Arterial line; watch for cyanide / thiocyanate toxicity.'); } },
      { id: 'hydralazine', label: 'Hydralazine IV', sub: 'direct vasodilator', icon: 'block', apply: function (st) {
        st.sbp -= 14; st.hr += 10;
        return { text: 'SBP ↓ 14, <b>HR ↑ 10</b>. Avoid in dissection: reflex tachycardia, slow and unpredictable.', sev: 'severe' }; } },
      { id: 'opioid', label: 'Fentanyl IV', sub: 'pain control', icon: 'hand', apply: function (st) {
        st.hr -= 5; st.sbp -= 6;
        return guard(st, 'Pain drives the sympathetic surge: HR ↓ 5, SBP ↓ 6. Reassess pain.'); } }
    ],
    goal: { test: function (st) { return st.hr >= 45 && st.hr <= 60 && st.sbp >= 100 && st.sbp <= 120; },
      text: 'In the green: HR ≤ 60 and SBP 100–120 (or the lowest that keeps the brain, kidneys and gut perfused). Now keep it there: arterial line, UO, neuro checks.' },
    labels: { log: 'What happened (latest first)' }
  };

  /* ---------- 4) repair: open vs endovascular (CardioUI classify format) ---------- */
  D.repair = {
    label: 'Repair types',
    sets: [
      { id: 'repair', label: 'Repair', icon: 'scalpel', compareLabel: 'Compare all',
        rows: [{ key: 'what', label: 'What' }, { key: 'for', label: 'Used for' }, { key: 'watch', label: 'Watch after' }, { key: 'pearl', label: 'Nursing pearl' }],
        items: [
          { id: 'open', label: 'Open surgical repair', short: 'Open', sub: 'graft sewn in', sev: 'critical',
            text: 'Sternotomy (ascending / arch) or laparotomy / thoracotomy; the diseased aorta is replaced with a <b>fabric graft</b>. Aortic cross-clamp, often bypass.',
            rows: { what: 'Replace the segment with a graft', for: '<b>Type A dissection</b>, arch / root disease, AAA unsuitable for EVAR', watch: 'Bleeding / coagulopathy, MI, AKI (clamp), <b>bowel ischemia</b> (bloody stool after AAA), resp failure, ileus, stroke', pearl: 'Avoid HTN (suture lines) and hypotension (graft, cord, kidneys): keep BP in the ordered range' } },
          { id: 'tevar', label: 'TEVAR: thoracic endovascular repair', short: 'TEVAR', sub: 'chest stent-graft', sev: 'severe',
            text: 'A covered <b>stent-graft</b> placed through the femoral artery seals the tear or aneurysm in the descending aorta.',
            rows: { what: 'Stent-graft via groin', for: '<b>Complicated type B</b>, descending TAA, thoracic rupture', watch: '<b>Spinal cord ischemia</b> (legs!), stroke, access-site bleeding / limb ischemia, AKI (contrast), endoleak', pearl: 'Hourly leg strength + sensation; <b>MAP goal (often ≥ 80–90)</b>; lumbar (CSF) drain if placed' } },
          { id: 'evar', label: 'EVAR: endovascular aneurysm repair', short: 'EVAR', sub: 'belly stent-graft', sev: 'moderate',
            text: 'A bifurcated stent-graft through both femoral arteries excludes an <b>AAA</b> from the circulation.',
            rows: { what: 'Stent-graft via both groins', for: 'AAA with suitable anatomy (incl. many ruptures)', watch: 'Groin hematoma, <b>retroperitoneal bleed</b>, limb ischemia, AKI, <b>endoleak</b>, post-implant fever', pearl: 'Lifelong imaging surveillance for endoleak; teach to report back pain or a pulsing belly' } }
        ] }
    ],
    note: 'Endoleak = blood still flowing into the aneurysm sac outside the graft. Type II (from branch vessels) is the most common and often watched; types I and III need repair.'
  };

  /* ---------- 5) fix it ---------- */
  D.fix = { steps: [
    { icon: 'warn', title: 'Suspect it, call it', bullets: ['Tearing chest / back pain, pulse deficit, neuro signs, shock: <b>call the provider / rapid response now</b>', 'Continuous ECG, SpO₂; 12-lead (rule out STEMI; <b>RCA involvement</b> can mimic inferior MI)', 'Hold aspirin, heparin, fibrinolytics until dissection is excluded'] },
    { icon: 'pulse', title: 'Two arms, two lines', bullets: ['BP in <b>both arms</b>; check radial and femoral pulses', '<b>Arterial line</b> in the arm with the higher BP', '<b>2 large-bore IVs</b>, type and crossmatch, CBC, BMP, lactate, coags, troponin', 'STAT <b>CT angiography</b> (TEE in the OR if unstable)'] },
    { icon: 'heart', title: 'β-blocker first', bullets: ['<b>IV esmolol or labetalol</b> to <b>HR ≤ 60</b> (about 60 or less)', 'β-blocker not tolerated (e.g., asthma / bronchospasm)? <b>Diltiazem or verapamil</b> for rate control. Avoid both classes in AV block, bradycardia or HFrEF / shock', 'Severe AR: β-blockade blunts compensatory tachycardia: use caution'] },
    { icon: 'syringe', title: 'Then the BP', bullets: ['If SBP still high: add <b>nicardipine, clevidipine or nitroprusside</b>', 'Target <b>SBP 100–120</b> (&lt; 120, lowest that perfuses)', 'Watch UO, mentation, lactate: too low = malperfusion'] },
    { icon: 'hand', title: 'Treat pain', bullets: ['<b>IV opioid</b> (fentanyl, morphine): pain → catecholamines → shear', 'Reassess pain often: <b>new or worse pain = extension or rupture</b>', 'Calm, quiet room; bed rest; avoid straining (stool softener)'] },
    { icon: 'scalpel', title: 'Send to repair', bullets: ['<b>Type A</b> → emergency surgery', '<b>Type B complicated</b> → TEVAR; uncomplicated → ICU medical therapy', 'Sudden hypotension: stop antihypertensives; think <b>tamponade / rupture</b>; blood, OR'], warn: 'No anticoagulants, antiplatelets or fibrinolytics in suspected dissection: they turn a tear into a rupture.' },
    { icon: 'blood', title: 'Ruptured AAA', bullets: ['<b>Permissive hypotension</b>: SBP ~70–90 if awake and talking', 'Blood products (MTP), not liters of crystalloid; warm everything', 'Straight to OR / EVAR; consent and family'] }
  ] };
  D.meds = {
    labels: { give: 'Give', hold: 'Hold if', tap: 'Tap a card to flip', all: 'All' },
    items: [
      { id: 'esmolol', name: 'Esmolol', icon: 'heart', tag: '1st', dose: 'IV bolus ~500 mcg/kg, then 50–300 mcg/kg/min (half-life ~9 min)',
        give: ['First-line anti-impulse: HR ≤ 60', 'Easy to titrate and to stop', 'Continuous ECG + arterial BP'],
        hold: ['HR &lt; 50–60, AV block', 'Hypotension, tamponade, cardiogenic shock', 'Severe bronchospasm', 'Severe AR: caution (needs HR)'] },
      { id: 'labetalol', name: 'Labetalol', icon: 'heart', tag: '1st', dose: 'IV 20 mg, then 20–80 mg q10 min or 0.5–2 mg/min infusion',
        give: ['α + β block: HR and BP both fall', 'Good single agent if both are high'],
        hold: ['Bradycardia, heart block', 'Asthma / COPD with bronchospasm', 'Decompensated HF', 'Hypotension'] },
      { id: 'nicardipine', name: 'Nicardipine / clevidipine', icon: 'syringe', tag: '2nd', dose: 'Nicardipine 5 mg/h, ↑ 2.5 mg/h q5–15 min (max 15); clevidipine 1–2 mg/h',
        give: ['<b>After</b> β-blockade if SBP still &gt; 120', 'Titrate to SBP 100–120', 'Clevidipine: lipid emulsion (watch triglycerides)'],
        hold: ['<b>No β-blocker on board</b> (reflex tachycardia)', 'Hypotension / malperfusion', 'Clevidipine: soy / egg allergy, lipid disorders'] },
      { id: 'snp', name: 'Nitroprusside', icon: 'syringe', tag: '2nd', dose: '0.3–0.5 mcg/kg/min, titrate (arterial line); protect from light',
        give: ['Fast, potent arterial + venous dilator', 'Only with a β-blocker running'],
        hold: ['No β-blocker (reflex tachycardia ↑ shear)', '<b>Cyanide</b> toxicity: metabolic acidosis, ↑ lactate, ↑ SvO₂', 'Renal / hepatic failure (thiocyanate)', 'Hypotension'] },
      { id: 'opioid', name: 'Fentanyl / morphine', icon: 'hand', tag: 'pain', dose: 'Fentanyl 25–50 mcg IV, morphine 2–4 mg IV, titrate',
        give: ['Pain control lowers HR and BP', 'Reassess pain and sedation'],
        hold: ['Respiratory depression, RR &lt; 10', 'Hypotension (shock: small doses)', 'Masking new pain: document and report changes'] },
      { id: 'ccb', name: 'Diltiazem / verapamil', icon: 'heart', tag: 'alt', dose: 'Diltiazem 0.25 mg/kg IV, then 5–15 mg/h',
        give: ['Rate control when β-blockers are contraindicated'],
        hold: ['HFrEF / cardiogenic shock', 'AV block, WPW with AF', 'Hypotension'] },
      { id: 'anticoag', name: 'Heparin · aspirin · fibrinolytics', icon: 'block', tag: 'avoid', dose: 'Not in suspected or confirmed acute dissection or rupture',
        give: ['Only once dissection is excluded (e.g., true ACS, PE)', 'After repair: per surgeon (e.g., DVT prophylaxis timing with a lumbar drain)'],
        hold: ['<b>Suspected dissection</b>: rupture, tamponade, bleeding', 'Lumbar drain placement / removal window', 'Question the order if CT shows dissection'] }
    ]
  };

  /* ---------- 6) watch for (redflags) ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    filters: [{ id: 'acute', label: 'Before repair' }, { id: 'post', label: 'After repair' }],
    items: [
      { group: 'acute', icon: 'gi', label: 'Malperfusion', when: 'Branch vessels cut off', sev: 'critical',
        signs: ['Abdominal pain out of proportion, ↑ lactate (gut)', 'Oliguria, ↑ creatinine (kidneys)', 'Cold, pale, pulseless leg; inferior ST elevation'],
        do: ['Notify now: "complicated" = urgent repair', 'Hourly pulses, UO, abdominal checks', 'Don\'t drive BP so low that organs starve'] },
      { group: 'acute', icon: 'brain', label: 'Stroke · paraplegia', when: 'Carotid or spinal arteries', sev: 'critical',
        signs: ['Hemiparesis, aphasia, syncope', 'Sudden leg weakness / numbness', 'Hoarseness, Horner syndrome'],
        do: ['Neuro checks; stroke alert per protocol', 'No fibrinolytics: this is not a typical stroke', 'Notify surgeon'] },
      { group: 'acute', icon: 'heart', label: 'Tamponade · rupture', when: 'Sudden hypotension', sev: 'critical',
        signs: ['Hypotension, JVD, muffled heart sounds, pulsus paradoxus', 'New / worse pain, falling Hgb, ↓ breath sounds left', 'PEA'],
        do: ['Stop antihypertensives; call surgeon + rapid response', 'Blood products, large-bore access, MTP', 'Emergency OR (pericardiocentesis only controlled, if OR unavailable)'] },
      { group: 'post', icon: 'legs', label: 'Spinal cord ischemia', when: 'After TEVAR / open TAAA repair (can be delayed)', sev: 'critical',
        signs: ['New leg weakness, numbness, ↓ sensation', 'Loss of bowel / bladder control'],
        do: ['<b>Raise MAP</b> to the ordered goal (often ≥ 80–90; fluids / vasopressor)', 'Open the <b>lumbar drain</b> to keep CSF pressure ≤ ~10 mmHg per protocol', 'Notify surgeon STAT; hourly leg checks'] },
      { group: 'post', icon: 'drop', label: 'Lumbar (CSF) drain problems', when: 'Drain in place', sev: 'severe',
        signs: ['Bloody CSF, headache, new confusion (over-drainage → subdural)', 'Clear fluid from the site, fever'],
        do: ['Clamp and notify for bloody CSF, new headache or ↓ LOC / confusion (over-drainage, possible subdural)', '<b>New leg weakness is NOT a reason to clamp</b>: drain per protocol, raise MAP, notify surgeon STAT', 'Level transducer at the phlebostatic / ear level per order; limit drainage (often ≤ 10–15 mL/h)', 'Coags checked before removal; anticoagulant timing per protocol'] },
      { group: 'post', icon: 'pulse', label: 'Limb ischemia · access bleed', when: 'Groin access (EVAR / TEVAR)', sev: 'severe',
        signs: ['6 Ps: pain, pallor, pulselessness, paresthesia, paralysis, poikilothermia', 'Groin hematoma, bleeding'],
        do: ['Pulses / Doppler q15 min → hourly', 'Direct pressure above the puncture; leg straight', 'Notify for lost pulse or expanding hematoma'] },
      { group: 'post', icon: 'blood', label: 'Retroperitoneal bleed', when: 'Hours after femoral access', sev: 'critical',
        signs: ['Back / flank pain, hypotension, tachycardia', 'Falling Hgb; no visible bleeding'],
        do: ['Notify now; fluids / blood; CT', 'Flat, keep the leg straight', 'Hold anticoagulants per order'] },
      { group: 'post', icon: 'kidney', label: 'Kidney injury', when: 'Contrast, clamp, renal coverage', sev: 'moderate',
        signs: ['UO &lt; 0.5 mL/kg/h, ↑ creatinine, ↑ K⁺'],
        do: ['Strict I&amp;O, hydrate per order', 'Avoid nephrotoxins; keep MAP up', 'Daily BMP'] },
      { group: 'post', icon: 'gi', label: 'Bowel ischemia · endoleak', when: 'Open AAA (IMA) · EVAR follow-up', sev: 'severe',
        signs: ['Bloody diarrhea, abdominal pain, ↑ lactate in the first days after open AAA', 'Endoleak: sac still growing on imaging; new back pain'],
        do: ['Notify early (possible colon ischemia → surgery)', 'Teach: <b>lifelong imaging</b> after EVAR / TEVAR'] }
    ]
  };

  /* ---------- 7) mini guided case ---------- */
  D.case = {
    title: 'Mr. K, 64: "Something ripped in my chest"',
    intro: 'Smoker with poorly controlled HTN. Sudden severe pain that started between the shoulder blades and now is in the chest. Pale and sweaty.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP (R arm)', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'pain', label: 'Pain', unit: '/10' }],
    ranges: { pain: { hi: 3, critHi: 6 } },
    start: { hr: 108, sbp: 188, dbp: 104, spo2: 96, pain: 9 },
    steps: [
      { label: 'Check both arms', cue: 'The 12-lead shows sinus tachycardia, <b>no ST elevation</b>. The ED protocol says "chest pain: aspirin + heparin".',
        options: [
          { text: 'Check BP in both arms and all pulses', ok: true, why: 'Right arm 188/104, <b>left 146/86</b> (42 mmHg difference), weak left radial: dissection until proven otherwise. CTA ordered.' },
          { text: 'Give aspirin 325 mg and start heparin', why: 'Antithrombotics before dissection is excluded can cause rupture or tamponade. Assess first.' },
          { text: 'Give sublingual nitroglycerin', why: 'Nitrate alone vasodilates → reflex tachycardia (more shear). Dissection must be considered first.' },
          { text: 'Prepare alteplase', why: 'Fibrinolytics in dissection are lethal, and there is no STEMI.' }
        ] },
      { label: 'Slow the heart', cue: 'CTA pending. HR 108, SBP 188 in the right arm. Pain 9/10.',
        options: [
          { text: 'Start IV esmolol (bolus + infusion)', ok: true, why: 'β-blocker first: lower HR to ≤ 60 to cut dP/dt. Labetalol would also work.' },
          { text: 'Start a nicardipine infusion', why: 'Vasodilator first → reflex tachycardia → more force on the tear. It comes <b>after</b> β-blockade.' },
          { text: 'Give hydralazine 10 mg IV', why: 'Reflex tachycardia and unpredictable effect: avoid in dissection.' },
          { text: 'Give a 1 L crystalloid bolus', why: 'He is hypertensive; fluid raises pressure on the wall.' }
        ],
        after: { hr: 58, sbp: 164, dbp: 92, pain: 8 } },
      { label: 'Then the BP', cue: 'HR now 58. SBP still 164. Pain 8/10.',
        options: [
          { text: 'Add nicardipine; titrate SBP to 100–120; give IV fentanyl', ok: true, why: 'With β-blockade on board, a vasodilator lowers SBP without reflex tachycardia. Pain control blunts the catecholamine surge.' },
          { text: 'Double the esmolol until SBP < 120', why: 'HR is at goal: pushing the β-blocker causes bradycardia / block. Add a vasodilator instead.' },
          { text: 'Stop the esmolol: HR is controlled', why: 'Stopping it brings the tachycardia back. Keep the β-blocker running.' },
          { text: 'Wait for the CT result before more treatment', why: 'Anti-impulse therapy starts on suspicion; every hour counts.' }
        ],
        after: { hr: 58, sbp: 116, dbp: 70, pain: 4 } },
      { label: 'Type A: what now?', cue: 'CTA: dissection flap from the <b>ascending aorta</b> to the iliacs.',
        options: [
          { text: 'Notify cardiothoracic surgery: emergency surgery', ok: true, why: 'Any ascending involvement = Stanford A (DeBakey I) = emergency open repair. Keep the anti-impulse therapy going.' },
          { text: 'Admit to ICU for medical therapy only', why: 'That is uncomplicated type B. Type A without surgery has a high, hour-by-hour mortality.' },
          { text: 'Plan TEVAR in the morning', why: 'TEVAR treats descending (type B) disease; type A needs open surgery now.' },
          { text: 'Start heparin for the iliac flap', why: 'No anticoagulation in acute dissection.' }
        ] },
      { label: 'Sudden shock', cue: 'Waiting for the OR: BP falls to <b>78/56</b>, HR 118, neck veins distended, heart sounds muffled.',
        vitals: { hr: 118, sbp: 78, dbp: 56, spo2: 93, pain: 9 },
        options: [
          { text: 'Stop esmolol + nicardipine, call the surgeon, blood products, straight to OR', ok: true, why: 'Beck triad = <b>tamponade</b> from rupture into the pericardium. Remove the antihypertensives, support volume, emergent surgery.' },
          { text: 'Increase the nicardipine', why: 'He is in shock: the vasodilator must stop.' },
          { text: 'Bedside pericardiocentesis, drain as much as possible', why: 'Large-volume drainage can restore pressure and re-bleed. Only controlled small-volume drainage if surgery is not available.' },
          { text: 'Start heparin for a suspected PE', why: 'JVD + muffled sounds + hypotension in type A = tamponade; heparin worsens bleeding.' }
        ],
        after: { hr: 104, sbp: 96, dbp: 60, pain: 7 } }
    ],
    summary: 'Suspect → both arms → β-blocker first → then vasodilator + pain control → type A to the OR. Hypotension in type A = tamponade or rupture: stop the antihypertensives.'
  };

  /* ---------- 8) test ---------- */
  D.quiz = [
    { tag: 'First drug', plan: [TP.aortic, TP.meds],
      q: 'A patient with a CT-confirmed type B aortic dissection has HR 112 and BP 192/106. Which medication should the nurse anticipate FIRST?',
      options: ['Esmolol infusion', 'Nicardipine infusion', 'Hydralazine IV push', 'Nitroglycerin infusion'], answer: 0,
      why: 'Anti-impulse therapy starts with an IV β-blocker to lower HR and the force of ejection (dP/dt). Vasodilators given first cause reflex tachycardia and more shear on the wall.' },
    { tag: 'Targets', plan: [TP.aortic, TP.hemo],
      q: 'Which goals are MOST appropriate in the first hour of acute aortic dissection?',
      options: ['HR ≤ 60/min and SBP 100–120 mmHg', 'HR 80–100/min and MAP ≥ 65 mmHg', 'HR ≤ 60/min and SBP 140–160 mmHg', 'HR 100–110/min and SBP < 90 mmHg'], answer: 0,
      why: 'Slow the heart (about 60 or less) and keep SBP below 120 (often 100–120) or the lowest level that still perfuses the brain, kidneys and gut.' },
    { tag: 'Question the order', plan: [TP.aortic, TP.meds, TP.bleed],
      q: 'A patient with tearing chest pain has a 30 mmHg arm BP difference; CTA is pending. Which order should the nurse question?',
      options: ['Heparin bolus and infusion', 'Esmolol infusion', 'Fentanyl 50 mcg IV', 'Arterial line in the right radial'], answer: 0,
      why: 'Anticoagulants, antiplatelets and fibrinolytics are avoided while dissection is suspected: they can turn a tear into a rupture or tamponade.' },
    { tag: 'Type A', plan: [TP.aortic],
      q: 'CTA shows a dissection that begins in the ascending aorta and ends at the left subclavian artery. The nurse anticipates:',
      options: ['Emergency open surgical repair', 'Medical therapy and repeat CT in 48 hours', 'Elective TEVAR', 'Catheter-directed thrombolysis'], answer: 0,
      why: 'Any ascending involvement = Stanford type A (here DeBakey I, because it extends into the arch): emergency surgery. TEVAR is for complicated type B disease.' },
    { type: 'sata', tag: 'Recognize it', plan: [TP.aortic, TP.emerg],
      q: 'Which findings support acute aortic dissection? Select all that apply.',
      options: ['SBP 28 mmHg higher in the right arm', 'New diastolic decrescendo murmur', 'Sudden "ripping" back pain worst at onset', 'Pain relieved by sitting up and leaning forward', 'New left leg weakness and absent left femoral pulse'], answer: [0, 1, 2, 4],
      why: 'Arm BP difference > 20 mmHg, new aortic regurgitation murmur, abrupt tearing pain and malperfusion (limb, spinal cord) point to dissection. Pain relieved by leaning forward suggests pericarditis.' },
    { tag: 'After TEVAR', plan: [TP.aortic, TP.endo, TP.neuroDrain],
      q: 'Eight hours after TEVAR with a lumbar drain, the patient cannot lift either leg. MAP is 68 mmHg. What is the PRIORITY action?',
      options: ['Raise MAP to the ordered goal and drain CSF per protocol; notify the surgeon now', 'Clamp the lumbar drain and lay the patient flat', 'Reassess in 1 hour after the sedation wears off', 'Give the scheduled enoxaparin'], answer: 0,
      why: 'New leg weakness = spinal cord ischemia. Spinal cord perfusion pressure = MAP − CSF pressure: raise MAP (often ≥ 80–90) and lower CSF pressure by draining per protocol. It is time-critical and can be reversible.' },
    { tag: 'Ruptured AAA', plan: [TP.aortic, TP.shock, TP.mtp],
      q: 'A patient with a ruptured AAA is awake and talking. BP 82/50, HR 124. The vascular team is on the way. Which order should the nurse anticipate?',
      options: ['Uncrossmatched blood, targeting SBP about 70–90 mmHg', '0.9% sodium chloride 3 L to a SBP of 120 mmHg', 'Norepinephrine to a MAP of 85 mmHg', 'Nitroprusside to reduce wall stress'], answer: 0,
      why: 'Permissive (hypotensive) resuscitation with blood products keeps the retroperitoneal clot in place until the aorta is controlled. Large crystalloid volumes raise pressure, dilute clotting factors and worsen bleeding.' },
    { tag: 'Post-EVAR', plan: [TP.vi, TP.endo, TP.bleed],
      q: 'Six hours after percutaneous EVAR, the patient reports new right flank and back pain. HR 116, BP 94/58, Hgb fell from 12.1 to 9.4 g/dL. The groin site is dry. The nurse suspects:',
      options: ['Retroperitoneal hemorrhage', 'Type II endoleak', 'Post-implant syndrome', 'Renal colic from contrast'], answer: 0,
      why: 'Back / flank pain + tachycardia + hypotension + falling Hgb with a dry groin = bleeding into the retroperitoneum. Notify, give volume / blood, prepare for CT. Endoleaks are found on surveillance imaging, not as acute shock.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Isselbacher EM, Preventza O, Hamilton Black J III, et al. 2022 ACC/AHA guideline for the diagnosis and management of aortic disease: a report of the American Heart Association/American College of Cardiology Joint Committee on Clinical Practice Guidelines. Circulation. 2022;146(24):e334-e482. Also published in J Am Coll Cardiol. 2022;80(24):e223-e393.',
      'Chaikof EL, Dalman RL, Eskandari MK, et al. The Society for Vascular Surgery practice guidelines on the care of patients with an abdominal aortic aneurysm. J Vasc Surg. 2018;67(1):2-77.e2.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Perpetua EM, Keegan P. Cardiac Nursing. 7th ed. Philadelphia, PA: Lippincott Williams & Wilkins; 2021.',
      'Johnson KL, ed. AACN Procedure Manual for Progressive and Critical Care. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'Hardin SR, Kaplow R. Cardiac Surgery Essentials for Critical Care Nursing. 4th ed. Burlington, MA: Jones & Bartlett Learning; 2025.'
    ],
    note: 'Classification, imaging, anti-impulse therapy, repair thresholds and TEVAR spinal-cord protection follow the 2022 ACC/AHA aortic disease guideline; permissive resuscitation of ruptured AAA follows the 2018 SVS guideline. Heart-rate targets differ between sources (≤ 60/min in many nursing texts; 60–80/min or lower if tolerated in the 2022 guideline); MAP and CSF-drain goals vary by protocol. Verify against current editions, product labels and local protocols.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
