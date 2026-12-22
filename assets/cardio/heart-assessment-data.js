/*
 * Heart assessment (heart sounds, extra sounds, murmurs) — a supporting SKILL page in Cardiovascular (not a numbered
 * test-plan item: curriculum.js `skill: true`). Page data for ShockUI + LungSoundsUI (the shared sound engine,
 * assets/pulm/lung-sounds.js) + HeartSoundsUI (assets/cardio/heart-sounds.js: timing glyphs, chest + heart map, heartbeat
 * timeline, split S2). Formats: notes at the top of those files. Fields marked "html" there may contain simple inline HTML.
 * Sound first: recordings (tools/heartsounds/prepare_real.py → assets/audio/heart-sounds/) from theSimTech Clinical Audio
 * Database (non-commercial permission; the source does not state how the heart clips were made) and the CirCor DigiScope
 * Phonocardiogram Dataset (patient recordings of children and young people, ODC-By 1.0; the dataset gives murmur
 * annotations, not diagnoses), each credited under its player (cards, map, timeline, compare, guide, tables, quiz) and in
 * lscredits. ICU Training synthesized no sound (theSimTech does not state how its heart clips were made; each repeats one
 * identical beat). No licensed recording was found for aortic regurgitation or a pericardial friction rub:
 * those are shown as timing diagrams with "No recording".
 * Clinical source of truth: Bates' Guide, 13th ed. (Bickley 2021: auscultation areas, S1 / S2 / split S2, S3, S4, clicks,
 * snaps, murmur timing / shape / grading, positions); the 2020 ACC/AHA valvular heart disease guideline (Otto 2021: murmur
 * meanings); the AACN Core Curriculum (Hartjes 2023: post-MI mechanical complications, pericarditis, ICU priorities).
 * Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026.
 * Fictional patients only.
 */
(function () {
  'use strict';
  var D = {};
  var HS = window.HeartSounds || { glyph: function () { return ''; }, chestSVG: function () { return ''; } };
  var G = HS.glyph;
  D.lsAudio = { base: '../../assets/audio/heart-sounds/' };

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Cardiovascular', href: '../../index.html#cardiovascular' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Cardiovascular', href: '../../index.html#cardiovascular' }, { label: 'Skill: Heart assessment' }],
    end: 'Done with heart sounds?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: '../skills/index.html', icon: 'list' },
      { label: 'Related: Structural heart defects (valves, maneuvers, TAVR)', href: 'structural-heart-defects.html', icon: 'heart' },
      { label: 'Related: Acute coronary syndrome (papillary muscle rupture, VSR)', href: 'acs.html#complications', icon: 'heart' },
      { label: 'Related: Heart failure (S3, volume overload)', href: 'heart-failure.html', icon: 'heart' },
      { label: 'Related: Lung assessment (breath sounds)', href: '../pulmonary/lung-assessment.html', icon: 'lungs' },
      { label: 'Skill: EKG for nurses (read the strip, act fast)', href: 'ekg.html', icon: 'ecg' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Heart Assessment: Heart Sounds and Murmurs',
    lead: 'Where to put the stethoscope, what normal sounds like, and every extra sound and murmur: hear it, see when it happens, know what it means.',
    eyebrow: 'Cardiovascular · Skill',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#2b0b0b', '#6b1414', '#e03131'],
    chips: ['Use headphones', 'Play it, see when it falls, name it'],
    sections: [
      { id: 'how', nav: 'How to listen', title: 'How to listen', sub: 'Four habits that make heart sounds easy to hear.', components: ['tiles'] },
      { id: 'where', nav: 'Where to listen', title: 'Where to listen', sub: 'Tap a dot (or its button): what you hear there and which side of the stethoscope to use. Inch from the base to the apex: A, P, E, T, M.', components: ['lsmap'] },
      { id: 'timeline', nav: 'Timeline', title: 'The heartbeat timeline', sub: 'One heartbeat, three views lined up: ECG, carotid pulse, heart sounds. Tap a sound to see where it falls.', components: ['hstimeline'] },
      { id: 'normal', nav: 'Normal', title: 'Normal first: S1 and S2', sub: 'Lub (S1) starts systole, dub (S2) ends it. Learn these first.', components: ['lsbar', 'lscards@hsnormal', 'hssplit'] },
      { id: 'extra', nav: 'Extra sounds', title: 'Extra sounds: S3, S4, click, snap', sub: 'Short sounds added to lub-dub. Play it, see when it falls, then read what it means.', components: ['lscards@hsextra'] },
      { id: 'murmurs', nav: 'Murmurs', title: 'Murmurs', sub: 'Longer sounds from turbulent flow. Name the timing first (systolic or diastolic), then the shape and where it is loudest.', components: ['lsindex', 'lscards@hsmurmur', 'lstable@hsgrade'],
        links: [{ label: 'Maneuvers and valve disease: Structural heart defects', href: 'structural-heart-defects.html#picture' }] },
      { id: 'apart', nav: 'Tell them apart', title: 'Tell them apart', sub: 'Play two sounds back to back, walk the decision guide, then check the table.', components: ['lscompare', 'lsguide', 'lstable'] },
      { id: 'exam', nav: 'On the exam', title: 'On the CCRN exam', sub: 'A supporting skill: heart sounds show up inside questions on these topics. Tap a topic to open its lesson.', components: ['exam'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions. Most have a sound: play it, then answer.', components: ['quiz', 'lscredits'] }
    ]
  };

  /* ---------- 1) how to listen ---------- */
  D.tiles = [
    { icon: 'steth', sev: 'info', title: 'Diaphragm', big: 'High pitch · press firmly', text: 'S1, S2, splits, clicks, snaps, rubs and <b>most murmurs</b> (AS, MR, AR).' },
    { icon: 'steth', sev: 'info', title: 'Bell', big: 'Low pitch · touch lightly', text: '<b>S3, S4</b> and the <b>mitral stenosis rumble</b>. Pressing hard turns the bell into a diaphragm.' },
    { icon: 'user', sev: 'info', title: 'Position', big: 'Turn · lean · breathe out', text: '<b>Left side</b> (left lateral decubitus): apex for S3, S4, MS rumble. <b>Sit up, lean forward, breathe out and hold</b>: AR murmur, pericardial rub.' },
    { icon: 'pulse', sev: 'info', title: 'Time it', big: 'Pulse up = systole', text: 'Feel the carotid while you listen: <b>S1</b> comes just before the pulse, <b>S2</b> after it. Quiet room; inch the stethoscope, do not jump.' }
  ];

  /* ---------- 2) where to listen ---------- */
  D.lsmap = {
    dotR: 7, hitFit: true, buttons: true, ariaFull: true,
    views: [
      { id: 'front', label: 'Front', start: 4, svg: HS.chestSVG(), vb: '0 0 220 170', note: 'Patient’s right is on your left. ICS = intercostal space; MCL = midclavicular line.', spots: [
        { n: 'A', x: 98, y: 68, type: 'hs', clip: 'normal-base', sound: 'Aortic area', short: 'Aortic', where: '2nd ICS, right sternal border',
          more: '<p><b>Normal:</b> S2 louder than S1 (the base). Recording made here.</p><p><b>Best for:</b> aortic stenosis (harsh, to the neck), aortic ejection click.</p><p><b>Use:</b> diaphragm.</p>' },
        { n: 'P', x: 122, y: 68, type: 'hs', clip: 'split-s2', sound: 'Pulmonic area', short: 'Pulmonic', where: '2nd ICS, left sternal border',
          more: '<p><b>Normal:</b> S2 louder than S1. The <b>split S2</b> is heard best here: it widens when the patient breathes in.</p><p><b>Best for:</b> split S2, pulmonic murmurs and click.</p><p><b>Use:</b> diaphragm.</p>' },
        { n: 'E', x: 122, y: 86, type: 'hs', sound: 'Erb’s point', short: 'Erb’s', where: '3rd ICS, left sternal border',
          note: '<b>No separate recording.</b> Expected here: S1 and S2 about equally loud.',
          more: '<p><b>Best for:</b> aortic regurgitation (sitting up, leaning forward, breath out) and a pericardial friction rub.</p><p><b>Use:</b> diaphragm.</p>' },
        { n: 'T', x: 120, y: 110, type: 'hs', clip: 'split-s1', sound: 'Tricuspid area', short: 'Tricuspid', where: '4th–5th ICS, left lower sternal border',
          more: '<p><b>Normal:</b> S1 louder than S2. A <b>split S1</b> is heard best here.</p><p><b>Best for:</b> TR and VSD (holosystolic; TR louder on inspiration), right-sided S3 / S4.</p><p><b>Use:</b> diaphragm; bell for S3 / S4.</p>' },
        { n: 'M', x: 158, y: 124, type: 'hs', clip: 'normal-apex', sound: 'Mitral area (apex, PMI)', short: 'Mitral', where: '5th ICS, midclavicular line',
          more: '<p><b>Expected:</b> S1 louder than S2. In this recording (made here) S1 is only a little louder; compare A, where S2 is clearly louder.</p><p><b>Best for:</b> MR (holosystolic, to the left axilla), MS rumble, S3, S4. Turn the patient onto their left side.</p><p><b>Use:</b> diaphragm, then the bell lightly.</p>' }
      ] }
    ],
    ladder: '<b>Inch, do not jump:</b> A → P → E → T → M (“<b>A</b>ll <b>P</b>hysicians <b>E</b>at <b>T</b>oo <b>M</b>uch”). Diaphragm first, then the bell at T and M.',
    notesLabel: 'Landmarks',
    notes: [
      '<b>Find the 2nd ICS:</b> slide down from the sternal notch to the bump of the sternal angle (angle of Louis); the 2nd rib joins there, the 2nd ICS is just below.',
      '<b>Base vs apex:</b> the base (A, P) is the top of the heart at the 2nd ICS; the apex (M) points down and to the left.',
      '<b>PMI:</b> the apex beat, normally a small tap at the 5th ICS, midclavicular line. Displaced down and out: big left ventricle.'
    ],
    norec: '<b>No recording for this spot.</b>'
  };

  /* ---------- the heartbeat timeline ---------- */
  D.hstimeline = {
    start: 'normal',
    items: [
      { key: 'normal', group: 'Normal', label: 'S1 + S2', clip: 'normal-apex', card: 'normal',
        when: '<b>S1</b> (AV valves close) starts systole, just after the QRS. <b>S2</b> (semilunar valves close) ends it, at the end of the T wave.',
        means: 'Normal: systole (S1 → S2) shorter than diastole' },
      { key: 'split-s1', group: 'Normal', label: 'Split S1', clip: 'split-s1', card: 'split-s1', when: 'S1 in two parts very close together: mitral (M1), then tricuspid (T1).', means: 'Normal' },
      { key: 'split-s2', group: 'Normal', label: 'Split S2', clip: 'split-s2', card: 'split-s2', when: 'S2 in two parts: aortic (A2), then pulmonic (P2). The gap widens on inspiration.', means: 'Normal when it widens on inspiration' },
      { key: 's3', group: 'Extra sounds', label: 'S3', clip: 's3', card: 's3', when: '<b>Early diastole</b>, a short beat after S2: the ventricle fills fast and is stretched.', means: 'Volume overload, heart failure (normal when young)' },
      { key: 's4', group: 'Extra sounds', label: 'S4', clip: 's4', card: 's4', when: '<b>Late diastole</b>, just before S1: the atrium kicks blood (after the P wave) into a stiff ventricle.', means: 'Stiff ventricle: HTN, LVH, ischemia / MI, AS (never in AF)' },
      { key: 'click', group: 'Extra sounds', label: 'Ejection click', clip: 'ejection-click', card: 'ejection-click', when: '<b>Early systole</b>, just after S1: a stiff (often bicuspid) aortic or pulmonic valve snaps open.', means: 'Bicuspid aortic valve, pulmonic stenosis' },
      { key: 'snap', group: 'Extra sounds', label: 'Opening snap', clip: 'opening-snap', card: 'opening-snap', when: '<b>Early diastole</b>, just after S2: a stiff mitral valve snaps open.', means: 'Mitral stenosis' },
      { key: 'early', group: 'Murmurs', label: 'Early systolic', clip: 'early-systolic', card: 'early-systolic', when: 'Starts with S1, fades before S2.', means: 'Small muscular VSD; acute severe MR (short, soft); acute TR' },
      { key: 'late', group: 'Murmurs', label: 'Late systolic', clip: 'late-systolic', card: 'late-systolic', when: 'Starts in mid-systole (often after a click), runs up to S2.', means: 'Mitral valve prolapse, papillary muscle dysfunction' },
      { key: 'pan', group: 'Murmurs', label: 'Pansystolic', clip: 'pansystolic', card: 'pansystolic', when: 'Fills <b>all of systole</b>, S1 to S2, same loudness.', means: 'MR, TR or VSD. <b>New after MI: emergency</b>' },
      { key: 'diamond', group: 'Murmurs', label: 'Crescendo-decrescendo (AS)', clip: 'diamond-systolic', card: 'as', when: 'Starts after S1, rises then falls (diamond), ends before S2.', means: 'Aortic stenosis pattern (also HOCM, innocent flow murmurs)' },
      { key: 'ar', group: 'Murmurs', label: 'Early diastolic (AR)', card: 'ar', when: 'Starts right at S2 and fades (decrescendo).', means: 'Aortic regurgitation',
        norec: '<b>No recording.</b> No licensed recording was available. Expected: a soft, high, blowing sound right after S2.' },
      { key: 'rumble', group: 'Murmurs', label: 'Diastolic rumble (MS)', clip: 'diastolic-rumble', card: 'diastolic-rumble', when: 'Mid-diastole, after the opening snap; in sinus rhythm often louder again just before S1 (atrial kick).', means: 'Mitral stenosis' },
      { key: 'rub', group: 'Rub (not a murmur)', label: 'Pericardial rub', card: 'rub', when: 'Scratchy sounds in up to three parts of each beat: atrial kick, systole, early diastole.', means: 'Pericarditis (after MI, after cardiac surgery)',
        norec: '<b>No recording.</b> No licensed recording was available. Expected: a scratchy, leathery sound close to the ear, with the heartbeat.' }
    ]
  };

  /* ---------- sound bar (recordings note + Loop) ---------- */
  D.lsbar = {
    text: '<b>Recordings: theSimTech Clinical Audio Database and CirCor DigiScope (patient recordings of children and young people). We did not synthesize any sound. Use headphones.</b> theSimTech does not state how its heart clips were made (each repeats one identical beat). One sound plays at a time; tap again to pause. Credits under each player and <a href="#sound-credits">below</a>.',
    loop: 'Loop',
    legend: '<b>Reading the picture:</b> height = loudness · bottom strip = pitch (↑ high) · white line = now playing · <span class="ls-k hs-k-s">red band</span> = systole (S1 → S2) · <span class="ls-k hs-k-d">blue band</span> = diastole · white marks = S1, S2 · <span class="ls-k hs-k-x">yellow</span> mark + outline = the extra sound (S3, S4, click, snap)'
  };

  /* ---------- 4) normal ---------- */
  D.hsnormal = {
    items: [
      { id: 'normal', name: 'S1 and S2 (lub-dub)', clip: 'normal-apex', tag: 'Normal', sev: 'normal', fig: G('normal', 'S1 and S2'),
        sub: 'Two short sounds per beat: valves closing.', means: 'Normal heart sounds: valves closing, regular rhythm',
        variants: [
          { label: 'Apex (mitral)', clip: 'normal-apex', note: 'Patient recording (CirCor), mitral area. Expected at the apex: <b>S1 louder than S2</b>; here S1 is only a little louder in each beat. Rate varies a little with breathing (normal in the young).' },
          { label: 'Base (aortic)', clip: 'normal-base', note: 'Same young person, aortic area: <b>S2 louder than S1</b>. Real recordings have some background noise.' }],
        chips: ['Diaphragm'],
        rows: [['S1', 'Mitral + tricuspid close. Loudest at the <b>apex</b>. With the carotid upstroke'], ['S2', 'Aortic + pulmonic close. Loudest at the <b>base</b>. After the pulse']],
        more: [['Fast rate', 'Diastole shortens: S1 and S2 get hard to tell apart. Feel the carotid'],
          ['Muffled', 'Distant sounds + hypotension + JVD after cardiac surgery: think <b>tamponade</b>']] },
      { id: 'split-s1', name: 'Split S1', clip: 'split-s1', tag: 'Normal', sev: 'normal', fig: G('split-s1', 'Split S1'),
        sub: 'S1 heard as two very close sounds.', means: 'Normal: mitral closes just before tricuspid',
        chips: ['Very narrow', 'Breathing changes it little'],
        rows: [['Best heard', 'Tricuspid area (left lower sternal border)'], ['Use', 'Diaphragm'],
          ['Do not confuse', 'An <b>ejection click</b> is sharper, a little later and loudest at the base; an <b>S4</b> is low and dull, before S1']] },
      { id: 'split-s2', name: 'Split S2', clip: 'split-s2', tag: 'Normal on inspiration', sev: 'normal', fig: G('split-s2', 'Split S2'),
        sub: 'S2 heard as two sounds: A2, then P2.', means: 'Normal when the split <b>widens on inspiration</b>',
        wvnote: 'theSimTech “Normal Split Second Sound”: S2 (the louder sound) in two parts. In the recording the gap stays the same; in a patient it widens on inspiration (see below).',
        chips: ['Wider breathing in', 'Pulmonic area'],
        rows: [['Best heard', 'Pulmonic area (2nd ICS, left sternal border)'], ['Use', 'Diaphragm'], ['Why', 'Breathing in fills the right heart more: the pulmonic valve closes later']],
        more: [['Wide, fixed split', 'Does not change with breathing: think <b>ASD</b>'], ['Paradoxical split', 'Wider on expiration: LBBB, severe AS']] }
    ]
  };
  D.hssplit = {
    title: 'Split S2 and breathing',
    text: 'Tap “Breathe in” and watch P2.',
    exp: '<b>Breathing out:</b> A2 and P2 close almost together. You hear one S2 (or a tiny split).',
    insp: '<b>Breathing in:</b> more blood returns to the right heart, so the pulmonic valve closes later. P2 moves away from A2: a clear split.'
  };

  /* ---------- 5) extra sounds ---------- */
  D.hsextra = {
    items: [
      { id: 's3', name: 'S3 (ventricular gallop)', clip: 's3', tag: 'Early diastole', sev: 'severe', fig: G('s3', 'S3'),
        sub: 'Rhythm: “Ken-TUCK-y” = S1-S2-S3.', means: 'Ventricle <b>overfilled</b>: heart failure, volume overload',
        wvnote: 'theSimTech “S3” (marked S3 in yellow): louder than in most patients.',
        chips: ['Low, dull thud', 'Bell, apex, left side'],
        rows: [['Best heard', 'Apex, patient turned to the left; bell, light touch'], ['Think', 'HF with reduced EF, fluid overload, MR. <b>Normal</b> in children, young adults, athletes, pregnancy']],
        more: [['Nurse action', 'Look for the rest of overload: crackles, JVD, edema, weight gain, SpO₂. Report a new S3; diuretic per order, then listen again']],
        flag: 'A <b>new S3</b> in an older adult or a patient with HF = decompensation until proven otherwise.' },
      { id: 's4', name: 'S4 (atrial gallop)', clip: 's4', tag: 'Late diastole', sev: 'moderate', fig: G('s4', 'S4'),
        sub: 'Rhythm: “TEN-nes-see” = S4-S1-S2. The atrium pushes hard to fill a stiff ventricle.', means: '<b>Stiff ventricle</b>: HTN, LVH, ischemia / MI, AS (never in AF)',
        chips: ['Low, soft', 'Bell, apex, left side'],
        rows: [['Best heard', 'Apex, patient turned to the left; bell, light touch'], ['Think', 'In the ICU: acute MI / ischemia, hypertensive emergency. Also HCM']],
        more: [['Rule', '<b>Never with atrial fibrillation:</b> no organized atrial kick, no S4'],
          ['Nurse action', 'Check BP and chest pain; 12-lead ECG if new with chest pain; BP control per order']] },
      { id: 'ejection-click', name: 'Ejection click', clip: 'ejection-click', tag: 'Early systole', sev: 'mild', fig: G('click', 'Ejection click'),
        sub: 'A sharp click right after S1.', means: 'A stiff aortic or pulmonic valve <b>snapping open</b>: bicuspid aortic valve, pulmonic stenosis',
        chips: ['High, sharp', 'Base, diaphragm'],
        rows: [['Best heard', 'Base: aortic area (also apex) or pulmonic area'], ['Think', 'Bicuspid aortic valve, early aortic stenosis, pulmonic stenosis, dilated aorta']],
        more: [['vs split S1', 'Split S1: two similar soft parts at the left lower sternal border. Click: sharper, higher, a little later, at the base'],
          ['Nurse action', 'Note it and compare with the last exam; report if new']] },
      { id: 'opening-snap', name: 'Opening snap', clip: 'opening-snap', tag: 'Early diastole', sev: 'moderate', fig: G('snap', 'Opening snap'),
        sub: 'A sharp snap right after S2.', means: 'A stiff mitral valve <b>snapping open</b>: mitral stenosis',
        chips: ['High, sharp', 'Apex / LLSB, diaphragm'],
        rows: [['Best heard', 'Between the left lower sternal border and the apex'], ['Think', 'Mitral stenosis (often rheumatic). Followed by a low diastolic rumble']],
        more: [['vs split S2', 'Split S2: at the pulmonic area, closer together, widens on inspiration. Snap: later, sharper, toward the apex, no change with breathing'],
          ['vs S3', 'S3 is low and dull (bell) and a little later'],
          ['Nurse action', 'Watch for AF and pulmonary edema; keep the rate controlled per order']] }
    ]
  };

  /* ---------- 6) murmurs ---------- */
  D.lsindex = {
    label: 'I hear…',
    items: [
      { label: 'Early systolic', href: '#ls-early-systolic' }, { label: 'Late systolic', href: '#ls-late-systolic' }, { label: 'Pansystolic', href: '#ls-pansystolic' },
      { label: 'Diamond (AS)', href: '#ls-as' }, { label: 'After S2 (AR)', href: '#ls-ar' }, { label: 'Rumble (MS)', href: '#ls-diastolic-rumble' }, { label: 'Rub (not a murmur)', href: '#ls-rub' }
    ]
  };
  var NOREC = '<b>No recording.</b> No recording with a clear license allowing reuse was available. The timing diagram shows when it happens.';
  D.hsmurmur = {
    items: [
      { id: 'early-systolic', name: 'Early systolic murmur', clip: 'early-systolic', tag: 'Systolic', sev: 'mild', fig: G('early', 'Early systolic murmur'),
        sub: 'Starts with S1, gone before S2.', means: 'Small muscular VSD; in the ICU, think <b>acute severe MR</b>',
        chips: ['Diaphragm'],
        rows: [['Best heard', 'Depends on the cause: left lower sternal border (VSD), apex (MR)'], ['Think', 'Small muscular VSD; acute TR. <b>Acute severe MR</b>: the left atrium fills fast, so the murmur is short and soft']],
        more: [['Nurse action', 'A soft, short murmur does not mean a small problem: check BP, perfusion, lungs. New murmur + pulmonary edema after MI: call now']] },
      { id: 'late-systolic', name: 'Late systolic murmur', clip: 'late-systolic', tag: 'Systolic', sev: 'mild', fig: G('late', 'Late systolic murmur'),
        sub: 'Starts mid-systole, runs up to S2.', means: '<b>Mitral valve prolapse</b> or papillary muscle dysfunction',
        wvnote: 'No click in this recording.',
        chips: ['Often after a click', 'Apex, diaphragm'],
        rows: [['Best heard', 'Apex; patient on their left side'], ['Think', 'Mitral valve prolapse (mid-systolic click, then the murmur); papillary muscle dysfunction from ischemia']],
        more: [['Maneuvers', 'Standing / Valsalva: earlier and longer. Squatting: shorter. See <a href="structural-heart-defects.html#picture">Structural heart defects</a>'],
          ['Nurse action', 'With chest pain or ECG changes: treat as ischemia (12-lead, report)']] },
      { id: 'pansystolic', name: 'Pansystolic (holosystolic) murmur', clip: 'pansystolic', tag: 'Systolic · whole systole', sev: 'severe', fig: G('pan', 'Pansystolic murmur'),
        sub: 'Same loudness from S1 all the way to S2.', means: 'Backward leak all through systole: <b>MR, TR or VSD</b>',
        chips: ['Blowing or harsh', 'Diaphragm'],
        rows: [['Where', '<b>MR:</b> apex, to the left axilla; turn the patient onto their left side. <b>TR:</b> left lower sternal border, louder on inspiration. <b>VSD:</b> left lower sternal border, harsh, often a thrill'],
          ['Use', 'Diaphragm']],
        more: [['Think', 'Chronic: MR (dilated LV, prolapse), TR (pulmonary hypertension, RV failure). Acute: papillary muscle rupture, ventricular septal rupture'],
          ['Nurse action', 'Compare with the last exam. New + hypotension or pulmonary edema: call the provider and rapid response now; prepare for echo']],
        flag: '<b>New holosystolic murmur after an MI</b> (often days 2–7) = papillary muscle rupture (acute MR) or ventricular septal rupture: <b>surgical emergency</b>. See <a href="acs.html#complications">ACS complications</a>.' },
      { id: 'as', name: 'Crescendo-decrescendo (ejection) murmur', clip: 'diamond-systolic', tag: 'Systolic · aortic stenosis pattern', sev: 'severe', fig: G('diamond', 'Crescendo-decrescendo murmur'),
        sub: 'Rises, then falls: a diamond between S1 and S2.', means: 'Blood forced through a <b>narrow aortic valve</b>: aortic stenosis pattern',
        wvnote: 'Patient recording (CirCor), child, aortic area: annotated mid-systolic, diamond-shaped, grade III/VI, harsh. The dataset gives no diagnosis: it shows the shape and timing, not an adult with AS.',
        chips: ['Harsh', 'Base → carotids'],
        rows: [['Best heard', 'Aortic area (2nd ICS, right sternal border), radiating to the carotids'], ['Use', 'Diaphragm; patient sitting, leaning forward']],
        more: [['Severe AS', 'Peaks <b>later</b>; soft or absent A2; slow, weak carotid upstroke. Loudness does not equal severity'],
          ['Think', 'Aortic stenosis (calcific, bicuspid). Similar shape: HOCM (louder with Valsalva), pulmonic stenosis, innocent flow murmurs (soft, short, early peak; fever, anemia, pregnancy)'],
          ['Nurse action', 'Avoid sudden drops in preload and BP (nitrates, dehydration, vasodilators); report syncope, angina, dyspnea']] },
      { id: 'ar', name: 'Early diastolic murmur (aortic regurgitation)', tag: 'Diastolic', sev: 'severe', fig: G('ar', 'Early diastolic murmur'), norec: NOREC,
        sub: 'Soft, high, blowing; starts right at S2 and fades.', means: 'Aortic valve <b>leaks back</b> in diastole: aortic regurgitation',
        chips: ['High, blowing', 'Diaphragm'],
        rows: [['Best heard', 'Erb’s point / left sternal border; patient sitting up, leaning forward, breath out and hold'], ['Use', 'Diaphragm, pressed firmly']],
        more: [['Think', 'Chronic: wide pulse pressure, bounding pulses. <b>Acute</b> (aortic dissection, endocarditis): sudden pulmonary edema and shock, murmur may be short or soft'],
          ['Nurse action', 'New AR with tearing chest or back pain: think dissection, call now. No IABP in significant AR']],
        flag: '<b>Acute AR</b> (dissection, endocarditis) is a surgical emergency.' },
      { id: 'diastolic-rumble', name: 'Diastolic rumble (mitral stenosis)', clip: 'diastolic-rumble', tag: 'Diastolic', sev: 'moderate', fig: G('rumble', 'Diastolic rumble'),
        sub: 'Low rumble in mid-diastole, after the opening snap.', means: 'Blood squeezing through a <b>narrow mitral valve</b>: mitral stenosis',
        wvnote: 'A low, rough rumble in mid-diastole that fades before the next S1. This recording has no opening snap or presystolic rise.',
        chips: ['Low pitch', 'Bell, apex, left side'],
        rows: [['Best heard', 'Apex, patient turned to the left; <b>bell</b>, light touch. Easy to miss'], ['Think', 'Mitral stenosis (rheumatic). Textbook: loud S1, opening snap, rumble louder again just before S1 in sinus rhythm']],
        more: [['Nurse action', 'Rate control matters: fast rates (AF with RVR) shorten diastole and back up into the lungs. Watch for AF, pulmonary edema, emboli']] },
      { id: 'rub', name: 'Pericardial friction rub', tag: 'Not a murmur · scratchy', sev: 'severe', fig: G('rub', 'Pericardial friction rub'), norec: NOREC,
        sub: 'Scratchy, leathery, close to the ear; up to three parts per beat.', means: 'Inflamed pericardium: <b>pericarditis</b>',
        chips: ['Keeps going on breath hold', 'Diaphragm'],
        rows: [['Best heard', 'Left sternal border; patient sitting up, leaning forward, breath out and hold'], ['Use', 'Diaphragm, pressed firmly']],
        more: [['vs pleural rub', 'Breath hold: a <b>pleural</b> rub stops, a <b>pericardial</b> rub keeps the heartbeat rhythm'],
          ['Think', 'Pericarditis after MI (early, or weeks later: Dressler), after cardiac surgery, uremia, infection'],
          ['Nurse action', '12-lead ECG (diffuse ST elevation, PR depression); watch for tamponade: hypotension, JVD, muffled sounds, pulsus paradoxus']],
        flag: '<b>New rub after MI or cardiac surgery:</b> report it and watch for tamponade. See <a href="cardiac-tamponade.html">Cardiac tamponade</a>.' }
    ]
  };
  // murmur grading: first cell after the name is shown bold
  D.hsgrade = {
    title: 'Murmur loudness (grade I–VI)',
    cols: ['Grade', 'How loud', 'Thrill'],
    rows: [
      { name: 'I / VI', cells: ['Very faint; you have to tune in', 'No'] },
      { name: 'II / VI', cells: ['Quiet, but heard right away', 'No'] },
      { name: 'III / VI', cells: ['Moderately loud', 'No'] },
      { name: 'IV / VI', cells: ['Loud', '<b>Yes</b>'] },
      { name: 'V / VI', cells: ['Very loud; heard with the stethoscope partly off the chest', '<b>Yes</b>'] },
      { name: 'VI / VI', cells: ['Heard with the stethoscope just off the chest', '<b>Yes</b>'] }
    ],
    note: 'Thrill = a buzz you feel with your palm. Loudness is not severity: critical AS with a failing heart can be soft. Write it as grade/6, timing, shape, where loudest, where it radiates, pitch and quality.'
  };

  /* ---------- 7) tell them apart ---------- */
  D.lscompare = {
    title: 'A/B compare',
    options: [
      { clip: 'normal-apex', label: 'Normal S1 S2 (apex)' }, { clip: 'normal-base', label: 'Normal S1 S2 (base)' },
      { clip: 'split-s1', label: 'Split S1' }, { clip: 'split-s2', label: 'Split S2' }, { clip: 's3', label: 'S3' }, { clip: 's4', label: 'S4' },
      { clip: 'ejection-click', label: 'Ejection click' }, { clip: 'opening-snap', label: 'Opening snap' },
      { clip: 'early-systolic', label: 'Early systolic murmur' }, { clip: 'late-systolic', label: 'Late systolic murmur' },
      { clip: 'pansystolic', label: 'Pansystolic murmur' }, { clip: 'diamond-systolic', label: 'Crescendo-decrescendo (AS pattern)' },
      { clip: 'diastolic-rumble', label: 'Diastolic rumble (MS)' }
    ],
    presets: [
      { a: 's3', b: 's4', label: 'S3 vs S4', diff: '<b>S3</b> comes <b>after S2</b> (Ken-TUCK-y): overfilled ventricle. <b>S4</b> comes <b>before S1</b> (TEN-nes-see): stiff ventricle. Find S1 with the carotid pulse first.' },
      { a: 'early-systolic', b: 'late-systolic', label: 'Early vs late systolic', diff: '<b>Early:</b> starts at S1, gone before S2. <b>Late:</b> quiet after S1, then noise that runs into S2 (mitral valve prolapse).' },
      { a: 'late-systolic', b: 'pansystolic', label: 'Late vs pansystolic', diff: '<b>Pansystolic</b> fills the whole gap S1 → S2 (MR, TR, VSD). <b>Late</b> leaves a quiet gap after S1.' },
      { a: 'diamond-systolic', b: 'pansystolic', label: 'Diamond (AS) vs pansystolic', diff: '<b>AS pattern:</b> rises then falls, harsh, at the base. <b>Pansystolic:</b> flat all through systole, at the apex or lower sternal border.' },
      { a: 'opening-snap', b: 'split-s2', label: 'Opening snap vs split S2', diff: '<b>Opening snap:</b> later after S2, sharper, toward the apex, same with breathing. <b>Split S2:</b> two close parts at the pulmonic area, wider on inspiration.' },
      { a: 'ejection-click', b: 'split-s1', label: 'Ejection click vs split S1', diff: '<b>Click:</b> sharp, high, a little after S1, at the base. <b>Split S1:</b> two soft, similar parts close together, at the left lower sternal border.' },
      { a: 'diastolic-rumble', b: 's3', label: 'Rumble vs S3', diff: '<b>Rumble:</b> a longer, rough, low noise through mid-diastole (MS). <b>S3:</b> one short low thud just after S2.' }
    ],
    hint: 'Listen for: <b>short sound or longer noise?</b> · <b>between S1 and S2 (systole) or after S2 (diastole)?</b> · <b>whole systole or part?</b>'
  };
  D.lsguide = {
    title: 'Decision guide',
    start: 'q1',
    nodes: {
      q1: { q: 'What do you hear besides lub-dub?', hint: 'Find S1 first: it comes just before the carotid pulse.', opts: [
        { label: 'A short extra sound', sub: 'a thud, click or snap', to: 'qx' },
        { label: 'A longer noise', sub: 'blowing, harsh or rumbling', to: 'qm' },
        { label: 'A scratchy sound', sub: 'with the heartbeat, in parts', to: 'L-rub' },
        { label: 'S1 or S2 in two parts', sub: 'a doubled sound', to: 'qs' }] },
      qx: { q: 'When is the extra sound?', opts: [
        { label: 'Just before S1', sub: 'late diastole', to: 'L-s4' },
        { label: 'Just after S1', sub: 'early systole', to: 'L-click' },
        { label: 'Just after S2', sub: 'early diastole', to: 'qx2' }] },
      qx2: { q: 'Low and dull, or high and sharp?', opts: [
        { label: 'Low, dull thud', sub: 'bell, apex, a beat after S2', to: 'L-s3' },
        { label: 'High, sharp snap', sub: 'diaphragm, apex / LLSB', to: 'L-snap' }] },
      qm: { q: 'Systolic or diastolic?', hint: 'Systole = between S1 and S2, while the pulse is up.', opts: [
        { label: 'Systolic', sub: 'between S1 and S2', to: 'qsys' },
        { label: 'Diastolic', sub: 'between S2 and the next S1', to: 'qdia' }] },
      qsys: { q: 'Whole systole or part of it?', opts: [
        { label: 'All of systole, even', sub: 'S1 to S2, flat', to: 'qpan' },
        { label: 'Rises, then falls', sub: 'harsh, diamond', to: 'L-as' },
        { label: 'Early only', sub: 'fades before S2', to: 'L-early' },
        { label: 'Late only', sub: 'runs into S2', to: 'L-late' }] },
      qpan: { q: 'Where is it loudest?', opts: [
        { label: 'Apex', sub: 'spreads to the left axilla', to: 'L-mr' },
        { label: 'LLSB, louder breathing in', sub: 'left lower sternal border', to: 'L-tr' },
        { label: 'LLSB, harsh + thrill', sub: 'left lower sternal border', to: 'L-vsd' }] },
      qdia: { q: 'Where in diastole?', opts: [
        { label: 'Starts right at S2', sub: 'high, blowing, fades', to: 'L-ar' },
        { label: 'Mid-diastole', sub: 'low rumble after a snap', to: 'L-ms' }] },
      qs: { q: 'Which sound is doubled?', opts: [
        { label: 'S1', sub: 'left lower sternal border', to: 'L-split-s1' },
        { label: 'S2', sub: 'pulmonic area', to: 'L-split-s2' }] }
    },
    leaves: {
      'L-s3': { name: 'S3', clip: 's3', sev: 'severe', means: 'Overfilled ventricle: heart failure, volume overload. Normal in the young, athletes and pregnancy.', card: 's3' },
      'L-s4': { name: 'S4', clip: 's4', sev: 'moderate', means: 'Stiff ventricle: hypertension, LVH, ischemia / MI, aortic stenosis. Never with AF.', card: 's4' },
      'L-click': { name: 'Ejection click', clip: 'ejection-click', sev: 'mild', means: 'Stiff aortic or pulmonic valve opening: bicuspid aortic valve, pulmonic stenosis.', card: 'ejection-click' },
      'L-snap': { name: 'Opening snap', clip: 'opening-snap', sev: 'moderate', means: 'Stiff mitral valve opening: mitral stenosis. Listen for the rumble after it.', card: 'opening-snap' },
      'L-as': { name: 'Crescendo-decrescendo murmur', clip: 'diamond-systolic', sev: 'severe', means: 'Aortic stenosis pattern when loudest at the right 2nd ICS and spreading to the neck. Avoid sudden drops in preload.', card: 'as' },
      'L-early': { name: 'Early systolic murmur', clip: 'early-systolic', sev: 'mild', means: 'Small muscular VSD. After an MI, acute severe MR can be short and soft: check the patient, not just the murmur.', card: 'early-systolic' },
      'L-late': { name: 'Late systolic murmur', clip: 'late-systolic', sev: 'mild', means: 'Mitral valve prolapse or papillary muscle dysfunction (ischemia).', card: 'late-systolic' },
      'L-mr': { name: 'Mitral regurgitation', clip: 'pansystolic', sev: 'critical', means: 'Holosystolic at the apex. <b>New after MI with pulmonary edema: papillary muscle rupture, emergency.</b>', card: 'pansystolic' },
      'L-tr': { name: 'Tricuspid regurgitation', clip: 'pansystolic', sev: 'moderate', means: 'Holosystolic at the left lower sternal border, louder on inspiration: RV failure, pulmonary hypertension.', card: 'pansystolic' },
      'L-vsd': { name: 'Ventricular septal defect', clip: 'pansystolic', sev: 'critical', means: 'Harsh holosystolic murmur with a thrill. <b>New after MI: ventricular septal rupture, emergency.</b>', card: 'pansystolic' },
      'L-ar': { name: 'Aortic regurgitation', sev: 'severe', means: 'Early diastolic, blowing, decrescendo; sit up, lean forward, breathe out. Acute AR (dissection, endocarditis) is an emergency.', more: 'No recording.', card: 'ar' },
      'L-ms': { name: 'Mitral stenosis', clip: 'diastolic-rumble', sev: 'moderate', means: 'Low diastolic rumble at the apex with the bell, patient on the left side. Keep the rate slow.', card: 'diastolic-rumble' },
      'L-rub': { name: 'Pericardial friction rub', sev: 'severe', means: 'Pericarditis. Keeps going when the patient holds their breath (a pleural rub stops). Watch for tamponade.', more: 'No recording.', card: 'rub' },
      'L-split-s1': { name: 'Split S1', clip: 'split-s1', sev: 'normal', means: 'Normal: mitral then tricuspid closure.', card: 'split-s1' },
      'L-split-s2': { name: 'Split S2', clip: 'split-s2', sev: 'normal', means: 'Normal if it widens on inspiration. Fixed: think ASD.', card: 'split-s2' }
    }
  };
  D.lstable = {
    title: 'Key differences',
    cols: ['Sound', 'Means', 'When', 'Pitch', 'Best heard', 'Use'],
    rows: [
      { clip: 's3', name: 'S3', cells: ['Overfilled ventricle (HF)', 'Just after S2', 'Low', 'Apex, left side', 'Bell'] },
      { clip: 's4', name: 'S4', cells: ['Stiff ventricle (HTN, LVH, ischemia, AS)', 'Just before S1', 'Low', 'Apex, left side', 'Bell'] },
      { clip: 'ejection-click', name: 'Ejection click', cells: ['Stiff aortic / pulmonic valve', 'Just after S1', 'High', 'Base', 'Diaphragm'] },
      { clip: 'opening-snap', name: 'Opening snap', cells: ['Mitral stenosis', 'Just after S2', 'High', 'Apex / LLSB', 'Diaphragm'] },
      { clip: 'split-s2', name: 'Split S2', cells: ['Normal (wider on inspiration)', 'S2 in two', 'High', 'Pulmonic area', 'Diaphragm'] },
      { clip: 'early-systolic', name: 'Early systolic', cells: ['Small muscular VSD; acute MR', 'Early systole', 'Medium', 'Varies', 'Diaphragm'] },
      { clip: 'late-systolic', name: 'Late systolic', cells: ['Mitral valve prolapse', 'Late systole', 'Medium–high', 'Apex', 'Diaphragm'] },
      { clip: 'pansystolic', name: 'Pansystolic', cells: ['<b>MR, TR, VSD</b>', 'All of systole', 'High', 'Apex (MR), LLSB (TR, VSD)', 'Diaphragm'] },
      { clip: 'diamond-systolic', name: 'Diamond (crescendo-decrescendo)', cells: ['Aortic stenosis pattern', 'Mid-systole', 'Medium, harsh', 'Right 2nd ICS → neck', 'Diaphragm'] },
      { name: 'Early diastolic', cells: ['Aortic regurgitation', 'From S2, fading', 'High, blowing', 'Erb’s point, leaning forward', 'Diaphragm'] },
      { clip: 'diastolic-rumble', name: 'Diastolic rumble', cells: ['Mitral stenosis', 'Mid-diastole', 'Low', 'Apex, left side', 'Bell'] },
      { name: 'Pericardial rub', cells: ['Pericarditis', 'Up to 3 parts per beat', 'High, scratchy', 'Left sternal border, leaning forward', 'Diaphragm'] }
    ],
    note: 'Tap ▶ to hear a row: its credit appears below the table (all credits: Sound credits). Early diastolic (AR) and pericardial rub have no recording. LLSB = left lower sternal border.'
  };

  /* ---------- 8) exam ---------- */
  var TP = {
    acs: 'Acute coronary syndrome', inf: 'Cardiac infection and inflammatory diseases', csurg: 'Cardiac surgery', tamp: 'Cardiac tamponade',
    cm: 'Cardiomyopathy', hf: 'Heart failure', struct: 'Structural heart defects (acquired and congenital, including valvular disease)',
    early: 'Recognize early signs of decreased cardiac output',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    assess: 'Assess, evaluate & prioritize data collections based on patient characteristics related to the immediate condition and anticipated needs',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports Cardiovascular topics', icon: 'heart', items: [{ text: '1. ' + TP.acs, href: 'acs.html#complications' },
        { text: '3. ' + TP.inf, href: 'cardiac-infection-inflammation.html' }, { text: '4. ' + TP.csurg, href: 'cardiac-surgery.html' },
        { text: '5. ' + TP.tamp, href: 'cardiac-tamponade.html' }, { text: '9. ' + TP.cm, href: 'cardiomyopathy.html#hocm' },
        { text: '11. ' + TP.hf, href: 'heart-failure.html' }, { text: '14. ' + TP.struct, href: 'structural-heart-defects.html' }] },
      { label: 'Nursing actions', icon: 'check', items: [TP.early, TP.hemo, TP.assess, TP.emerg] }
    ],
    source: 'Heart assessment is a supporting skill, not a numbered test-plan item: the sounds show up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 9) quiz ---------- */
  function QP(clip) { return '<button type="button" class="ls-qplay" data-clip="' + clip + '"></button>'; }
  D.quiz = [
    { tag: 'Listen: name it', plan: [TP.hf, TP.assess], fig: QP('s3'), figCap: 'Heard at the apex with the bell, patient on their left side.',
      q: 'Play the sound. What is the extra sound?',
      options: ['S4', 'S3', 'Opening snap', 'Split S2'], answer: 1,
      why: 'A low, dull extra sound a short beat after S2 (Ken-TUCK-y) = S3: rapid filling into an overfilled ventricle. In a patient with heart failure, look for crackles, JVD, edema and weight gain. An S4 comes before S1; an opening snap is high and sharp; a split S2 is two close parts of S2.' },
    { tag: 'Listen: name it', plan: [TP.acs, TP.assess], fig: QP('s4'), figCap: 'Heard at the apex with the bell.',
      q: 'A patient with chest pain and long-standing hypertension. Play the sound. What is the extra sound?',
      options: ['S4', 'S3', 'Ejection click', 'Split S1'], answer: 0,
      why: 'A soft, low sound just before S1 (TEN-nes-see) = S4: the atrium pushing blood into a stiff ventricle (hypertension, LVH, ischemia). A split S1 is two close, similar parts of S1 heard at the lower left sternal border; an ejection click comes after S1.' },
    { tag: 'Listen: what it means', plan: [TP.acs, TP.emerg], fig: QP('pansystolic'), figCap: 'New murmur at the apex. Play it, then answer.',
      q: 'Day 3 after an inferior MI, a patient is suddenly short of breath with crackles and a BP of 82/50. A new murmur is heard. Play it. What is the MOST likely cause?',
      options: ['Pericardial friction rub', 'Papillary muscle rupture', 'Aortic valve stenosis', 'Mitral valve stenosis'], answer: 1,
      why: 'A murmur that fills all of systole (pansystolic) that is new after an MI, with pulmonary edema and hypotension = acute mitral regurgitation from papillary muscle rupture (or ventricular septal rupture): a surgical emergency. Call for help, support BP and oxygenation, prepare for an echo.' },
    { tag: 'Listen: name it', plan: [TP.struct, TP.assess], fig: QP('diastolic-rumble'), figCap: 'Heard at the apex with the bell, patient on their left side.',
      q: 'Play the sound. Which problem does it fit?',
      options: ['Ventricular septal defect', 'Aortic regurgitation', 'Pericarditis', 'Mitral stenosis'], answer: 3,
      why: 'A low-pitched rumble in mid-diastole, heard at the apex with the bell = mitral stenosis. Aortic regurgitation is high-pitched and blowing, starting right at S2; a VSD is holosystolic; a pericardial rub is scratchy.' },
    { tag: 'Listen: name it', plan: [TP.struct], fig: QP('opening-snap'), figCap: 'Play it, then answer.',
      q: 'Play the sound. What is the extra sound after S2?',
      options: ['Split S2', 'S3', 'Opening snap', 'Ejection click'], answer: 2,
      why: 'A high, sharp sound shortly after S2 = opening snap: a stiff mitral valve snapping open (mitral stenosis). A split S2 is closer to S2 and widens on inspiration; an S3 is low and dull; an ejection click comes after S1.' },
    { tag: 'Listen: what it fits', plan: [TP.struct, TP.early], fig: QP('diamond-systolic'), figCap: 'Example recording of the murmur shape. Play it, then answer.',
      q: 'An older adult had a syncopal episode while climbing stairs. A harsh murmur like this one is loudest at the right 2nd intercostal space and spreads to the neck. Which problem fits?',
      options: ['Mitral regurgitation', 'Aortic regurgitation', 'Mitral stenosis', 'Aortic stenosis'], answer: 3,
      why: 'A harsh systolic murmur that rises and falls (crescendo-decrescendo), loudest at the aortic area and spreading to the carotids, with exertional syncope = aortic stenosis. Avoid sudden drops in preload and BP (nitrates, dehydration). MR is holosystolic at the apex; AR and MS are diastolic.' },
    { tag: 'Listen: name it', plan: [TP.struct], fig: QP('late-systolic'), figCap: 'Heard at the apex.',
      q: 'Play the sound. Which murmur is it?',
      options: ['Early systolic murmur', 'Late systolic murmur', 'Pansystolic murmur', 'Diastolic rumble'], answer: 1,
      why: 'A quiet gap after S1, then a murmur that runs up to S2 = late systolic murmur, as in mitral valve prolapse (often after a mid-systolic click) or papillary muscle dysfunction. An early systolic murmur fades before S2; a pansystolic murmur fills all of systole.' },
    { tag: 'S4 rule', plan: [TP.hf, TP.assess],
      q: 'In which patient can an S4 NOT be heard?',
      options: ['Long-standing hypertension with LVH', 'Acute anterior MI with chest pain', 'Atrial fibrillation', 'Severe aortic stenosis'], answer: 2,
      why: 'An S4 is made by the atrial kick into a stiff ventricle. In atrial fibrillation there is no organized atrial contraction, so there is no S4. Hypertension with LVH, acute ischemia and aortic stenosis all stiffen the ventricle and commonly cause one.' },
    { tag: 'Rub after surgery', plan: [TP.csurg, TP.tamp, TP.emerg],
      q: 'On day 2 after CABG, a scratchy sound at the left sternal border keeps going while the patient holds their breath. What is it, and what matters most?',
      options: ['Pericardial rub: watch for tamponade signs', 'Pleural rub: encourage deep breathing and the IS', 'Normal post-op finding: no action needed', 'Mediastinal air: prepare for a chest tube'], answer: 0,
      why: 'A rub that continues during a breath hold follows the heartbeat: pericardial friction rub (post-op pericarditis). Report it and watch for tamponade: hypotension, JVD, muffled heart sounds, pulsus paradoxus, falling or suddenly stopped chest tube output. A pleural rub stops when breathing stops.' }
  ];

  /* ---------- sound credits ---------- */
  D.lscredits = {
    title: 'Sound credits',
    intro: 'Every sound on this page comes from one of two sources: theSimTech Clinical Audio Database and the CirCor DigiScope Phonocardiogram Dataset (patient recordings of children and young people, ODC-By 1.0). We did not synthesize any sound or change it beyond trimming, filtering and levelling. theSimTech does not state how its heart clips were made (each repeats one identical beat). We thank them for sharing their recordings. ICU Training is free, has no ads and is non-commercial.',
    items: [
      { clip: 'normal-apex', name: 'S1 and S2, apex' }, { clip: 'normal-base', name: 'S1 and S2, base' },
      { clip: 'split-s1', name: 'Split S1' }, { clip: 'split-s2', name: 'Split S2' }, { clip: 's3', name: 'S3' }, { clip: 's4', name: 'S4' },
      { clip: 'ejection-click', name: 'Ejection click' }, { clip: 'opening-snap', name: 'Opening snap' },
      { clip: 'early-systolic', name: 'Early systolic murmur' }, { clip: 'late-systolic', name: 'Late systolic murmur' }, { clip: 'pansystolic', name: 'Pansystolic murmur' },
      { clip: 'diamond-systolic', name: 'Crescendo-decrescendo murmur' }, { clip: 'diastolic-rumble', name: 'Diastolic rumble' }
    ],
    norec: '<b>No recordings:</b> aortic regurgitation (early diastolic murmur) and a pericardial friction rub are shown as timing diagrams and text only; no recording with a clear license allowing reuse was found.',
    note: 'Processing: trimmed to whole heartbeats (so Loop plays on without a jump), high-pass filtered, faded in and out, loudness-normalized (one CirCor clip also gently peak-limited) and converted to mono MP3 with tools/heartsounds/prepare_real.py. S1, S2 and extra-sound marks on the waveforms come from the regular timing of the theSimTech clips (measured) and from the CirCor dataset’s own S1 / S2 segmentation (a few marks moved to within 40 ms of their sound). This page contains information from the CirCor DigiScope Phonocardiogram Dataset, which is made available under the Open Data Commons Attribution License (ODC-By 1.0). These uses do not imply endorsement by either source. Full list: <a href="../../legal.html#credits-heart">Legal &amp; credits</a> and <a href="../../assets/audio/CREDITS.txt">CREDITS.txt</a>.'
  };

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Bickley LS, Szilagyi PG, Hoffman RM, Soriano RP. Bates’ Guide to Physical Examination and History Taking. 13th ed. Philadelphia, PA: Wolters Kluwer; 2021. (Edition consulted; a 14th edition, edited by Soriano RP, Szilagyi PG and Hoffman RM, was published in 2025.)',
      'Otto CM, Nishimura RA, Bonow RO, et al. 2020 ACC/AHA guideline for the management of patients with valvular heart disease: a report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2021;143(5):e72-e227.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'theSimTech Clinical Audio Database: heart sounds. Healthcare Simulation Institute / Healthcare Simulation Middle East. Accessed December 19, 2026. https://www.thesimtech.org/av-stimuli/audio/',
      'Oliveira J, Renna F, Costa PD, et al. The CirCor DigiScope dataset: from murmur detection to murmur classification. IEEE J Biomed Health Inform. 2022;26(6):2524-2535. doi:10.1109/JBHI.2021.3137048',
      'Oliveira J, Renna F, Costa P, et al. The CirCor DigiScope Phonocardiogram Dataset (version 1.0.3). PhysioNet; 2022. doi:10.13026/tshs-mw03. ODC-By 1.0. Accessed December 19, 2026 (via its Hugging Face mirror, dronefreak/CirCor-DigiScope-PCG, which carries the unchanged PhysioNet package).',
      'Goldberger AL, Amaral LAN, Glass L, et al. PhysioBank, PhysioToolkit, and PhysioNet: components of a new research resource for complex physiologic signals. Circulation. 2000;101(23):e215-e220.'
    ],
    note: 'Auscultation areas, sound timing, murmur grading and positions follow Bates’ Guide; murmur meanings follow the 2020 ACC/AHA valvular heart disease guideline. The sounds come from theSimTech Clinical Audio Database (free for non-commercial use; this site is free and non-commercial; the source does not state how the clips were made) and the CirCor DigiScope dataset (ODC-By 1.0; children and young people; the dataset gives murmur annotations, not diagnoses). Murmur names on the theSimTech clips are theirs; the causes listed are the usual ones, not a diagnosis of that clip.',
    disclaimer: 'For education only. Recorded sounds used for teaching; fictional patients. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
