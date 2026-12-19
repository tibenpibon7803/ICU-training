/*
 * Lung assessment (breath sounds, adventitious sounds, percussion) — a supporting SKILL page in Respiratory (not a numbered
 * test-plan item: curriculum.js `skill: true`). Page data for ShockUI + LungSoundsUI (formats: notes at the top of
 * assets/shock/shock.js and assets/pulm/lung-sounds.js). Fields marked "html" there may contain simple inline HTML.
 * Sound first: every sound is an ORIGINAL synthesized teaching clip (tools/lungsounds/gen.py → assets/audio/lung-sounds/),
 * not a recording. Clinical source of truth: Bohadana, NEJM 2014 (mechanisms of crackles / wheezes); Pasterkamp, ERJ 2016
 * (ERS nomenclature: fine / coarse crackle, wheeze, rhonchus = low-pitched wheeze, stridor, pleural friction rub);
 * Sarkar, Ann Thorac Med 2015; Bates' Guide, 13th ed. (breath-sound characteristics, percussion notes, findings by condition); the
 * AACN Core Curriculum (Hartjes 2023). Test-plan wording in D.exam and quiz `plan` tags is quoted verbatim from the CCRN Exam
 * Handbook (Direct Care), Nov 2026. Fictional patients only.
 */
(function () {
  'use strict';
  var D = {};
  D.lsAudio = { base: '../../assets/audio/lung-sounds/' };

  /* ---------- navigation ---------- */
  D.backnav = {
    back: { label: 'Respiratory', href: '../../index.html#respiratory' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Respiratory', href: '../../index.html#respiratory' }, { label: 'Skill: Lung assessment' }],
    end: 'Done with lung assessment?',
    endLinks: [
      { label: 'Related: ARDS (crackles, P/F ratio, proning)', href: 'ards.html', icon: 'lungs' },
      { label: 'Related: Obstructive shock (tension pneumothorax: absent sounds, hyperresonance)', href: '../shock/obstructive.html#ptx', icon: 'lungs' },
      { label: 'Related: Heart failure (crackles at the bases, pulmonary edema)', href: '../cardiovascular/heart-failure.html', icon: 'heart' }
    ]
  };

  /* ---------- page shell ---------- */
  D.page = {
    title: 'Lung Assessment: Breath Sounds and Percussion',
    lead: 'Hear normal first. Then every abnormal sound: what it sounds like, what it looks like, what it means, and how to tell them apart.',
    eyebrow: 'Respiratory · Skill',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#0d3c75', '#1565c0'],
    chips: ['Diaphragm on bare skin', 'Deep breaths, mouth open', '1 full breath per spot', 'Side to side, like a ladder'],
    sections: [
      { id: 'where', nav: 'Where to listen', title: 'Where to listen', sub: 'Tap a numbered dot: it plays the normal sound expected there. Go side to side.', components: ['lsmap'] },
      { id: 'normal', nav: 'Normal first', title: 'Normal first', sub: 'Three normal sounds. Learn these, and anything else stands out.', components: ['lsbar', 'lscards@lsnormal'] },
      { id: 'abnormal', nav: 'Abnormal sounds', title: 'Abnormal (adventitious) sounds', sub: 'Play it, see it, then read what it means.', components: ['lsindex', 'lsbar', 'lscards@lsabn'] },
      { id: 'apart', nav: 'Tell them apart', title: 'Tell them apart', sub: 'Play two sounds back to back, walk the decision guide, then check the table.', components: ['lscompare', 'lsguide', 'lstable'] },
      { id: 'percussion', nav: 'Percussion', title: 'Percussion: resonant vs dull', sub: 'Middle finger flat on the chest; tap its middle joint with the other middle finger. Compare side to side.', components: ['lscards@lsperc'] },
      { id: 'together', nav: 'Put it together', title: 'Put it together', sub: 'Tap a condition: its findings. Tap a chip to hear it.', components: ['lsmatrix', 'tiles'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions. Most have a sound: play it, then answer.', components: ['exam', 'quiz'],
        links: [{ label: 'ARDS lesson', href: 'ards.html' }, { label: 'Tension pneumothorax (Obstructive shock)', href: '../shock/obstructive.html#ptx', ghost: true }] }
    ]
  };

  D.lsbar = { text: '<b>Simulated teaching sounds — real patients vary; use headphones.</b> One sound plays at a time; tap again to pause.', loop: 'Loop',
    legend: true };   // "how to read the picture" key: Insp / Exp bands, height = loudness, pitch strip, playhead, tick marks

  /* quick index: "I hear ..." → the card that says what it means */
  D.lsindex = {
    label: 'I hear…',
    items: [
      { label: 'Fine crackles', href: '#ls-fine-crackles' }, { label: 'Coarse crackles', href: '#ls-coarse-crackles' },
      { label: 'Wheeze', href: '#ls-wheeze' }, { label: 'Rhonchi', href: '#ls-rhonchi' }, { label: 'Stridor', href: '#ls-stridor' },
      { label: 'Rub', href: '#ls-friction-rub' }, { label: 'Diminished', href: '#ls-diminished' }, { label: 'Bronchial', href: '#ls-bronchial-periph' },
      { label: 'Dull (tap)', href: '#ls-perc-dull' }, { label: 'Hyperresonant (tap)', href: '#ls-perc-hyperresonant' }, { label: 'Flat (tap)', href: '#ls-perc-flat' }
    ]
  };

  /* ---------- 1) where to listen ---------- */
  D.lsmap = {
    // start: index of the spot selected first (a normal vesicular spot: "normal first"; nothing plays until a tap)
    views: [
      { id: 'front', label: 'Front', start: 5, note: 'Front view: the patient’s right is on your left.', spots: [
        { n: 'T', x: 110, y: 20, clip: 'bronchial', sound: 'Tracheal (bronchial)', where: 'Over the trachea' },
        { n: '1', x: 76, y: 38, clip: 'vesicular', sound: 'Vesicular', where: 'Right, above the clavicle', lobe: 'apex, upper lobe' },
        { n: '2', x: 144, y: 38, clip: 'vesicular', sound: 'Vesicular', where: 'Left, above the clavicle', lobe: 'apex, upper lobe' },
        { n: '3', x: 95, y: 62, clip: 'bronchovesicular', sound: 'Bronchovesicular', where: 'Right 1st–2nd ICS, beside the sternum', lobe: 'over the main bronchus' },
        { n: '4', x: 125, y: 62, clip: 'bronchovesicular', sound: 'Bronchovesicular', where: 'Left 1st–2nd ICS, beside the sternum', lobe: 'over the main bronchus' },
        { n: '5', x: 60, y: 78, clip: 'vesicular', sound: 'Vesicular', where: 'Right 2nd ICS, midclavicular line', lobe: 'right upper lobe' },
        { n: '6', x: 160, y: 78, clip: 'vesicular', sound: 'Vesicular', where: 'Left 2nd ICS, midclavicular line', lobe: 'left upper lobe' },
        { n: '7', x: 74, y: 140, clip: 'vesicular', sound: 'Vesicular', where: 'Right 4th–5th ICS, midclavicular line', lobe: 'right middle lobe' },
        { n: '8', x: 150, y: 140, clip: 'vesicular', sound: 'Vesicular', where: 'Left 4th–5th ICS, midclavicular line', lobe: 'lingula (left upper lobe)' },
        { n: '9', x: 44, y: 172, clip: 'vesicular', sound: 'Vesicular', where: 'Right 6th ICS, anterior axillary line', lobe: 'right middle / lower lobe' },
        { n: '10', x: 176, y: 168, clip: 'vesicular', sound: 'Vesicular', where: 'Left 6th ICS, anterior axillary line', lobe: 'left lower lobe' }
      ] },
      { id: 'back', label: 'Back', start: 4, note: 'Back view: the patient’s right is on your right. The lower lobes fill most of the back.', spots: [
        { n: '1', x: 156, y: 46, clip: 'vesicular', sound: 'Vesicular', where: 'Right, above the scapula (about T1–T3)', lobe: 'apex, upper lobe' },
        { n: '2', x: 64, y: 46, clip: 'vesicular', sound: 'Vesicular', where: 'Left, above the scapula (about T1–T3)', lobe: 'apex, upper lobe' },
        { n: '3', x: 124, y: 72, clip: 'bronchovesicular', sound: 'Bronchovesicular', where: 'Right, between the scapulae', lobe: 'near the main bronchus' },
        { n: '4', x: 96, y: 72, clip: 'bronchovesicular', sound: 'Bronchovesicular', where: 'Left, between the scapulae', lobe: 'near the main bronchus' },
        { n: '5', x: 146, y: 134, clip: 'vesicular', sound: 'Vesicular', where: 'Right, below the scapula', lobe: 'right lower lobe' },
        { n: '6', x: 74, y: 134, clip: 'vesicular', sound: 'Vesicular', where: 'Left, below the scapula', lobe: 'left lower lobe' },
        { n: '7', x: 152, y: 166, clip: 'vesicular', sound: 'Vesicular', where: 'Right, mid-back', lobe: 'right lower lobe' },
        { n: '8', x: 68, y: 166, clip: 'vesicular', sound: 'Vesicular', where: 'Left, mid-back', lobe: 'left lower lobe' },
        { n: '9', x: 146, y: 198, clip: 'vesicular', sound: 'Vesicular', where: 'Right base, about T10', lobe: 'right lower lobe' },
        { n: '10', x: 74, y: 198, clip: 'vesicular', sound: 'Vesicular', where: 'Left base, about T10', lobe: 'left lower lobe' }
      ] },
      { id: 'side', label: 'Side', note: 'Right side shown (arm raised out of the way). The left side has no middle lobe: the lingula sits in front.', spots: [
        { n: '1', x: 112, y: 70, clip: 'vesicular', sound: 'Vesicular', where: 'Right axilla, high', lobe: 'right upper lobe' },
        { n: '2', x: 92, y: 136, clip: 'vesicular', sound: 'Vesicular', where: 'Right anterior axillary line, 4th–5th ICS', lobe: 'right middle lobe' },
        { n: '3', x: 140, y: 160, clip: 'vesicular', sound: 'Vesicular', where: 'Right mid-axillary line, 7th–8th ICS', lobe: 'right lower lobe' }
      ] }
    ],
    ladder: '<b>Ladder:</b> side to side, top to bottom. One full breath per spot.',
    notesLabel: 'Lobe landmarks',
    notes: [
      '<b>Right upper lobe:</b> in front, above about the 4th rib. <b>Left upper lobe</b> (with the lingula): in front, down to about the 6th rib.',
      '<b>Right middle lobe:</b> heard only from the front and the right side.',
      '<b>Lower lobes:</b> mostly from the back, down to about T10.',
      '<b>Apices:</b> above the clavicles in front, above the scapulae at the back.'
    ],
    legend: [['vesicular', 'Vesicular area'], ['bronchovesicular', 'Bronchovesicular area'], ['bronchial', 'Tracheal (bronchial)']]
  };

  /* ---------- 2) normal ---------- */
  D.lsnormal = {
    items: [
      { id: 'vesicular', name: 'Vesicular', clip: 'vesicular', tag: 'Normal · most of the lung', sev: 'normal',
        sub: 'Soft, low rustle. The sound of healthy lung tissue.', means: 'Healthy lung, air moving well',
        wvnote: 'The orange band is the whole breath out, but you hear only its start: the out-breath fades early.',
        chips: ['Low pitch', 'Soft', 'In ≫ out (≈ 3:1)', 'No pause'], diag: { i: 3, e: 1, w: 1, p: 1 },
        rows: [['Where', 'Most of both lungs: the periphery'], ['Sounds like', 'Wind in leaves. The breath out fades early'], ['Changes', 'Quieter: less air moving in, or something blocks the sound']] },
      { id: 'bronchovesicular', name: 'Bronchovesicular', clip: 'bronchovesicular', tag: 'Normal · near the big airways', sev: 'normal',
        sub: 'In between: a little louder and higher, out about as long as in.', means: 'Normal near the big airways; in the periphery, think early consolidation',
        chips: ['Medium pitch', 'Medium loudness', 'In ≈ out'], diag: { i: 1, e: 1, w: 2, p: 2 },
        rows: [['Where', '1st–2nd ICS beside the sternum; between the scapulae'], ['Sounds like', 'Breathy, both directions equal'], ['Elsewhere', 'In the periphery: think early consolidation']] },
      { id: 'bronchial', name: 'Bronchial (tracheal)', clip: 'bronchial', tag: 'Normal only over the trachea', sev: 'mild',
        sub: 'Loud, hollow, high. A pause between in and out.', means: 'Normal only over the trachea; anywhere else, solid lung',
        chips: ['High pitch', 'Loud', 'Out ≥ in', 'Pause between'], diag: { i: 1, e: 1.5, gap: 1, w: 3, p: 3 },
        rows: [['Where', 'Over the trachea and manubrium'], ['Sounds like', 'Blowing through a tube'], ['Elsewhere', 'Over the periphery it is <b>abnormal</b>: solid lung (see below)']] }
    ]
  };

  /* ---------- 3) abnormal ---------- */
  // means (html): the one-line answer shown big under the name. rows: shown. more: inside a "More" disclosure
  // (closed by default on phones). adv (diagram glyph): fine | coarse | wheeze | rhonchi | stridor | rub | dim.
  D.lsabn = {
    items: [
      { id: 'fine-crackles', name: 'Fine crackles', clip: 'fine-crackles', tag: 'Popping · brief', sev: 'moderate', sub: 'Old term: rales.',
        means: 'Small airways <b>snapping open</b>: fluid or stiff lung (edema, pneumonia, ARDS)',
        chips: ['Tiny, high, sharp', 'Late inspiration', 'Do not clear with cough'], diag: { i: 3, e: 1, w: 1, p: 1, adv: 'fine' },
        more: [['Sounds like', 'Velcro pulled apart; hair rolled between fingers by your ear'],
          ['When', 'Mid to late <b>inspiration</b>, same spot every breath'],
          ['Think', 'Pulmonary edema (HF), pneumonia, ARDS, atelectasis, pulmonary fibrosis'],
          ['Nurse action', 'Check SpO₂, RR, work of breathing. Deep breaths, turn, mobilize. Report new or rising crackles']] },
      { id: 'coarse-crackles', name: 'Coarse crackles', clip: 'coarse-crackles', tag: 'Popping · bubbling', sev: 'moderate', sub: 'Bigger, lower, wetter pops.',
        means: 'Air bubbling through <b>fluid or mucus</b> in larger airways',
        chips: ['Lower pitch, longer', 'Early insp + expiration', 'May change with cough'], diag: { i: 3, e: 1.4, w: 1, p: 1, adv: 'coarse' },
        more: [['Sounds like', 'Bubbling, like blowing through a straw into water'],
          ['When', 'Early <b>inspiration</b> and into <b>expiration</b>'],
          ['Think', 'Secretions, pneumonia, bronchiectasis, chronic bronchitis, severe pulmonary edema'],
          ['Nurse action', 'Cough and deep breath or suction, then listen again. Turn, mobilize, humidify']] },
      { id: 'wheeze', name: 'Wheeze', clip: 'wheeze', tag: 'Continuous · musical', sev: 'severe', sub: 'A whistle or squeak with a clear note.',
        means: '<b>Narrowed airways</b>: asthma, COPD, anaphylaxis',
        chips: ['High pitch (≥ 400 Hz)', 'Mostly expiration', 'Long breath out'], diag: { i: 1, e: 2.6, w: 1, p: 2, adv: 'wheeze' },
        variants: [{ label: 'Polyphonic', clip: 'wheeze', note: 'Several notes at once: many narrowed airways (asthma, COPD).' },
          { label: 'Monophonic', clip: 'wheeze-mono', note: 'One note: one narrowed airway. Always in the same spot? Think plug, tumor or foreign body.' }],
        more: [['Sounds like', 'Whistling, musical'],
          ['When', '<b>Expiration</b>; in both phases as it worsens'],
          ['Why', 'Air squeezing through <b>narrowed</b> airways makes the walls vibrate'],
          ['Think', 'Asthma, COPD, anaphylaxis, bronchospasm on the vent, “cardiac asthma” in HF'],
          ['Nurse action', 'Sit up, O₂ to goal, bronchodilator per order. Watch RR, SpO₂, speech and fatigue']],
        flag: 'A wheeze that gets <b>quieter</b> is not always better: check for a silent chest (below).' },
      { id: 'rhonchi', name: 'Rhonchi', clip: 'rhonchi', tag: 'Continuous · low-pitched', sev: 'mild', sub: 'Standard term today: low-pitched wheeze.',
        means: '<b>Secretions</b> in the large airways: cough or suction, listen again',
        chips: ['Low pitch (~150 Hz)', 'Snoring, gurgling', 'Often clears with cough'], diag: { i: 3, e: 1.6, w: 2, p: 1, adv: 'rhonchi' },
        variants: [{ label: 'Before cough', clip: 'rhonchi' }, { label: 'After cough', clip: 'rhonchi-cleared', note: 'After a good cough or suctioning most of it is gone: the secretions moved.' }],
        more: [['Sounds like', 'Snoring, low moaning or gurgling tone'],
          ['When', 'Mostly <b>expiration</b>, often both'],
          ['Think', 'Retained secretions, pneumonia, bronchitis, COPD, a vent patient who needs suction'],
          ['Nurse action', 'Cough or suction, then listen again. Turn, mobilize, humidify']] },
      { id: 'stridor', name: 'Stridor', clip: 'stridor', tag: 'Continuous · upper airway', sev: 'critical', sub: 'Loud, harsh, high crowing. Often heard without a stethoscope.',
        means: '<b>Upper-airway obstruction</b>: call for help now',
        chips: ['Very loud, high', 'Inspiration', 'Loudest over the neck'], diag: { i: 1.5, e: 1.5, w: 3, p: 3, adv: 'stridor' },
        more: [['Sounds like', 'Crowing, harsh high note'],
          ['When', '<b>Inspiration</b> (narrowing above the chest); both phases if the trachea is narrowed or it is severe'],
          ['Think', 'Post-extubation laryngeal edema, anaphylaxis / angioedema, foreign body, neck hematoma after surgery'],
          ['Nurse action', 'Call for help, stay, sit up, O₂. Airway equipment ready. Nebulized epinephrine / steroids per order']],
        flag: '<b>Emergency.</b> New stridor after extubation = laryngeal edema until proven otherwise.' },
      { id: 'friction-rub', name: 'Pleural friction rub', clip: 'friction-rub', tag: 'Grating · both phases', sev: 'moderate', sub: 'Rough, low creaking, close to your ear. Often painful.',
        means: '<b>Inflamed pleura</b> rubbing: pleurisy, pneumonia, infarction (PE)',
        chips: ['Low, creaking', 'Inspiration + expiration', 'Stops with breath hold'], diag: { i: 3, e: 1.6, w: 1, p: 1, adv: 'rub' },
        more: [['Sounds like', 'Leather rubbing on leather'],
          ['When', 'Both <b>inspiration and expiration</b>, same spot each breath'],
          ['Think', 'Pleurisy, pneumonia next to the pleura, pulmonary infarction (PE)'],
          ['Nurse action', 'Ask for a breath hold: a pleural rub stops; a pericardial rub keeps the heart rhythm. Treat pain so they breathe deeply']] },
      { id: 'diminished', name: 'Diminished or absent', clip: 'diminished', tag: 'Less sound', sev: 'severe', sub: 'Normal sound turned way down, or nothing.',
        means: '<b>Less air</b> moving, or air or fluid <b>blocking</b> the sound',
        chips: ['Quiet or silent', 'One spot, one side or both'], diag: { i: 3, e: 1, w: 0, p: 1, adv: 'dim' },
        variants: [{ label: 'Diminished', clip: 'diminished' }, { label: 'Absent', clip: 'absent', note: 'Absent: almost nothing reaches the stethoscope. Always compare with the other side.' },
          { label: 'COPD', clip: 'copd', note: 'Air trapping: quiet breath sounds with a <b>long breath out</b> (no musical note).' }],
        more: [['When', 'Both phases'],
          ['Think', 'Pneumothorax, pleural effusion, atelectasis / mucus plug, emphysema, shallow breathing, obesity'],
          ['Nurse action', 'Compare sides. One silent side on the vent: check the tube depth (right mainstem?) and think pneumothorax']],
        flag: '<b>Silent chest</b> in severe asthma: so little air moves that the wheeze disappears. With exhaustion or confusion = near respiratory arrest: call for help.' },
      { id: 'bronchial-periph', name: 'Bronchial sounds in the wrong place', clip: 'bronchial-periph', tag: 'Consolidation', sev: 'severe', sub: 'Tracheal-type sound where you expect soft vesicular.',
        means: '<b>Solid lung</b> (consolidation) carries the airway sound',
        chips: ['Loud, hollow', 'Out ≥ in', 'Pause between', 'Over the periphery'], diag: { i: 1, e: 1.5, gap: 1, w: 3, p: 3 },
        more: [['When', 'Both phases, with a pause'],
          ['Think', 'Lobar pneumonia, dense areas in ARDS, compressed lung above an effusion'],
          ['Nurse action', 'Confirm: dull percussion, egophony. Report; cultures and chest imaging per order']] }
    ]
  };

  /* ---------- 4) tell them apart ---------- */
  var OPTS = [
    { clip: 'vesicular', label: 'Vesicular (normal)' }, { clip: 'bronchovesicular', label: 'Bronchovesicular (normal)' }, { clip: 'bronchial', label: 'Bronchial / tracheal' },
    { clip: 'fine-crackles', label: 'Fine crackles' }, { clip: 'coarse-crackles', label: 'Coarse crackles' }, { clip: 'wheeze', label: 'Wheeze (polyphonic)' },
    { clip: 'wheeze-mono', label: 'Wheeze (monophonic)' }, { clip: 'rhonchi', label: 'Rhonchi' }, { clip: 'rhonchi-cleared', label: 'Rhonchi after cough' },
    { clip: 'stridor', label: 'Stridor' }, { clip: 'friction-rub', label: 'Pleural friction rub' }, { clip: 'diminished', label: 'Diminished' },
    { clip: 'copd', label: 'Diminished, long breath out (COPD)' },
    { clip: 'bronchial-periph', label: 'Bronchial in the periphery' }, { clip: 'perc-resonant', label: 'Percussion: resonant' },
    { clip: 'perc-hyperresonant', label: 'Percussion: hyperresonant' }, { clip: 'perc-dull', label: 'Percussion: dull' }, { clip: 'perc-flat', label: 'Percussion: flat' },
    { clip: 'perc-tympanic', label: 'Percussion: tympanic' }
  ];
  D.lscompare = {
    title: 'Compare two sounds',
    options: OPTS, start: 0,
    presets: [
      { a: 'fine-crackles', b: 'coarse-crackles', label: 'Fine vs coarse crackles', diff: '<b>Fine</b>: tiny, sharp, high clicks <b>late</b> in inspiration (many thin white ticks at the end of the blue band). <b>Coarse</b>: bigger, lower, bubbling pops <b>early</b> in inspiration and in expiration (fewer, wider ticks, spread into the orange band).' },
      { a: 'coarse-crackles', b: 'rhonchi', label: 'Coarse crackles vs rhonchi', diff: '<b>Coarse crackles</b>: separate pops, like bubbles. <b>Rhonchi</b>: one continuous low snore. Both point to secretions: cough or suction, then listen again.' },
      { a: 'vesicular', b: 'diminished', label: 'Normal vs diminished', diff: 'Same soft rustle, turned way down. <b>Diminished</b>: less air moving, or air, fluid or tissue between the lung and your stethoscope. Always compare the same spot on the other side.' },
      { a: 'wheeze', b: 'rhonchi', label: 'Wheeze vs rhonchi', diff: 'Both are <b>continuous</b> tones. <b>Wheeze</b> = high whistle (bands high on the pitch map). <b>Rhonchi</b> = low snore (bands at the bottom) that often clears with a cough.' },
      { a: 'wheeze', b: 'stridor', label: 'Wheeze vs stridor', diff: '<b>Wheeze</b>: chest, mostly <b>expiration</b>, small airways. <b>Stridor</b>: neck, <b>inspiration</b>, much louder, upper airway: an emergency.' },
      { a: 'fine-crackles', b: 'friction-rub', label: 'Crackles vs friction rub', diff: '<b>Crackles</b>: pops, mainly in inspiration. <b>Rub</b>: grating, creaking, close to the ear, in <b>both</b> phases at the same moment of every breath; stops with a breath hold.' },
      { a: 'vesicular', b: 'bronchial', label: 'Vesicular vs bronchial', diff: '<b>Vesicular</b>: soft, low, long in, short out, no pause. <b>Bronchial</b>: loud, high, hollow, out as long or longer than in, <b>with a pause</b>. Bronchial over the periphery = consolidation.' },
      { a: 'perc-resonant', b: 'perc-dull', label: 'Resonant vs dull', diff: '<b>Resonant</b>: long, low, hollow (air). <b>Dull</b>: shorter, higher thud than resonant: fluid or solid under your finger.' }
    ]
  };
  D.lsguide = {
    title: 'Decision guide', start: 'q1',
    nodes: {
      q1: { q: 'What do you hear on top of the breath sound?', opts: [
        { label: 'A note: continuous, musical', sub: 'whistle, squeak, snore', to: 'qpitch' },
        { label: 'Pops or clicks', sub: 'short, discontinuous', to: 'qcrk' },
        { label: 'Grating or creaking', sub: 'like leather', to: 'qhold' },
        { label: 'Nothing added: the breath sound itself is off', sub: 'too quiet, or too loud and hollow', to: 'qbreath' }] },
      qpitch: { q: 'High or low pitch?', opts: [
        { label: 'High: whistle, squeak', to: 'qphase' },
        { label: 'Low: snore, gurgle', to: 'qcough' }] },
      qphase: { q: 'When, and where is it loudest?', opts: [
        { label: 'Expiration, over the chest', to: 'L-wheeze' },
        { label: 'Both phases (or inspiration), over the chest', to: 'L-wheeze' },
        { label: 'Inspiration, loudest over the neck', to: 'L-stridor' }] },
      qcough: { q: 'Ask for a cough (or suction). Does it change?', opts: [
        { label: 'Clears or changes', to: 'L-rhonchi' },
        { label: 'Stays the same', to: 'L-rhonchi-fixed' }] },
      qcrk: { q: 'What are the pops like?', hint: 'Then check: do they clear with a cough?', opts: [
        { label: 'Tiny, high, sharp; late inspiration', sub: 'like Velcro; do not clear with cough', to: 'L-fine' },
        { label: 'Bigger, low, bubbling; early inspiration and expiration', sub: 'may change with cough', to: 'L-coarse' }] },
      qhold: { q: 'Ask the patient to hold their breath. Does the sound stop?', opts: [
        { label: 'Stops', to: 'L-rub' },
        { label: 'Keeps going with the heartbeat', to: 'L-pericardial' }] },
      qbreath: { q: 'How is the breath sound different?', opts: [
        { label: 'Quiet or absent', to: 'L-dim' },
        { label: 'Loud, hollow, with a pause: over the periphery', to: 'L-bronchial' }] }
    },
    leaves: {
      'L-wheeze': { name: 'Wheeze', clip: 'wheeze', sev: 'severe', means: 'Narrowed small airways: asthma, COPD, anaphylaxis, bronchospasm. Wheeze in both phases = worsening obstruction.', card: 'wheeze' },
      'L-stridor': { name: 'Stridor', clip: 'stridor', sev: 'critical', means: '<b>Upper-airway obstruction: emergency.</b> Post-extubation edema, anaphylaxis, foreign body. Call for help now.', card: 'stridor' },
      'L-rhonchi': { name: 'Rhonchi (low-pitched wheeze)', clip: 'rhonchi', sev: 'mild', means: 'Secretions in the large airways. Keep them moving: cough, suction, turn, mobilize.', card: 'rhonchi' },
      'L-rhonchi-fixed': { name: 'Low-pitched wheeze that stays', clip: 'rhonchi', sev: 'moderate', means: 'Thick secretions or a fixed narrowing of a large airway. Suction, humidify; if it stays in one spot, report it (plug, tumor, foreign body).', card: 'rhonchi' },
      'L-fine': { name: 'Fine crackles', clip: 'fine-crackles', sev: 'moderate', means: 'Small airways closed by fluid or stiff lung snapping open: edema (HF), pneumonia, ARDS, atelectasis, fibrosis. Clear after deep breaths? Atelectasis.', card: 'fine-crackles' },
      'L-coarse': { name: 'Coarse crackles', clip: 'coarse-crackles', sev: 'moderate', means: 'Fluid or mucus in larger airways: secretions, pneumonia, bronchiectasis, severe edema.', card: 'coarse-crackles' },
      'L-rub': { name: 'Pleural friction rub', clip: 'friction-rub', sev: 'moderate', means: 'Inflamed pleura: pleurisy, pneumonia, pulmonary infarction. Often sharp pain on inspiration.', card: 'friction-rub' },
      'L-pericardial': { name: 'Pericardial friction rub', sev: 'severe', means: 'Follows the <b>heartbeat</b>, not the breath: pericarditis (e.g., after MI or cardiac surgery). Get a 12-lead ECG; watch for tamponade.',
        link: { href: '../cardiovascular/cardiac-infection-inflammation.html', label: 'Pericarditis lesson' } },
      'L-dim': { name: 'Diminished or absent breath sounds', clip: 'diminished', sev: 'severe', means: 'Less air in, or air or fluid in the way: pneumothorax, effusion, atelectasis, emphysema. In severe asthma: <b>silent chest</b>.', card: 'diminished' },
      'L-bronchial': { name: 'Bronchial breath sounds in the periphery', clip: 'bronchial-periph', sev: 'severe', means: 'Consolidation: solid lung carries the airway sound. Expect dull percussion and egophony.', card: 'bronchial-periph' }
    }
  };
  // first cell after the name = "Means" (shown bold; on phones each row becomes a small card)
  D.lstable = {
    title: 'Key differences',
    cols: ['Sound', 'Means', 'When', 'Pitch', 'Type', 'Clears with cough?'],
    rows: [
      { clip: 'fine-crackles', name: 'Fine crackles', cells: ['Closed small airways snapping open', 'Late insp', 'High', 'Pops', 'No'] },
      { clip: 'coarse-crackles', name: 'Coarse crackles', cells: ['Fluid or mucus in larger airways', 'Early insp + exp', 'Low', 'Pops, bubbling', 'Sometimes'] },
      { clip: 'wheeze', name: 'Wheeze', cells: ['Narrowed small airways', 'Mostly exp', 'High', 'Continuous, musical', 'No'] },
      { clip: 'rhonchi', name: 'Rhonchi', cells: ['Secretions in large airways', 'Exp ± insp', 'Low', 'Continuous', '<b>Often</b>'] },
      { clip: 'stridor', name: 'Stridor', cells: ['<b>Upper-airway obstruction</b>', '<b>Insp</b>', 'High, very loud', 'Continuous, musical', 'No'] },
      { clip: 'friction-rub', name: 'Pleural rub', cells: ['Inflamed pleura (stops with breath hold)', 'Insp + exp', 'Low', 'Grating', 'No'] },
      { clip: 'bronchial-periph', name: 'Bronchial (periphery)', cells: ['Consolidation', 'Exp ≥ insp, pause', 'High', 'Breath sound', '—'] },
      { clip: 'diminished', name: 'Diminished', cells: ['Less air, or sound blocked', 'Both', '—', 'Breath sound', '—'] },
      { clip: 'perc-dull', name: 'Dull (tap)', cells: ['Fluid or solid under the finger', '—', 'Medium', 'Percussion', '—'] },
      { clip: 'perc-flat', name: 'Flat (tap)', cells: ['Only fluid or solid: large effusion', '—', 'High', 'Percussion', '—'] },
      { clip: 'perc-hyperresonant', name: 'Hyperresonant (tap)', cells: ['Too much air: pneumothorax, emphysema', '—', 'Low', 'Percussion', '—'] }
    ],
    note: 'Tap ▶ to hear a row.'
  };

  /* ---------- 5) percussion ---------- */
  // plot: the 5 notes on one small chart (pitch ↑, length →); values match the synthesized clips (gen.py PERC)
  D.lsperc = {
    kind: 'perc',
    plot: { 'perc-hyperresonant': { hz: 78, ms: 190, n: 'Hyper' }, 'perc-resonant': { hz: 115, ms: 85, n: 'Resonant' }, 'perc-dull': { hz: 280, ms: 30, n: 'Dull' },
      'perc-tympanic': { hz: 330, ms: 130, n: 'Tympanic' }, 'perc-flat': { hz: 420, ms: 8, n: 'Flat' } },
    items: [
      { id: 'perc-resonant', name: 'Resonant', clip: 'perc-resonant', tag: 'Normal lung', sev: 'normal', chips: ['Loud', 'Low', 'Long'],
        means: 'Normal air-filled lung', rows: [['Sounds like', 'Hollow, low']] },
      { id: 'perc-hyperresonant', name: 'Hyperresonant', clip: 'perc-hyperresonant', tag: 'Too much air', sev: 'severe', chips: ['Very loud', 'Lower', 'Longer'],
        means: '<b>Too much air</b>: pneumothorax, emphysema, severe asthma',
        rows: [['Sounds like', 'Booming']], more: [['Think', 'Pneumothorax (one side), emphysema / COPD, severe asthma (both sides)']] },
      { id: 'perc-dull', name: 'Dull', clip: 'perc-dull', tag: 'Fluid or solid', sev: 'moderate', chips: ['Medium loudness', 'Medium pitch', 'Medium length'],
        means: '<b>Fluid or solid</b> instead of air: effusion, consolidation',
        rows: [['Sounds like', 'Thud']], more: [['Think', 'Pleural effusion, consolidation, atelectasis, hemothorax (normal over the liver)']] },
      { id: 'perc-flat', name: 'Flat', clip: 'perc-flat', tag: 'No air at all', sev: 'severe', chips: ['Soft', 'High', 'Very short'],
        means: '<b>Only fluid or solid</b>: large effusion',
        rows: [['Sounds like', 'Tapping your thigh']], more: [['Think', 'Large pleural effusion (normal over thick muscle)']] },
      { id: 'perc-tympanic', name: 'Tympanic', clip: 'perc-tympanic', tag: 'Air in a hollow organ', sev: 'info', chips: ['Loud', 'High, musical', 'Drum-like'],
        means: 'Air in a hollow organ: stomach bubble, bowel',
        rows: [['Sounds like', 'A drum']], more: [['Think', 'Gastric air bubble (left upper abdomen), distended bowel; a large pneumothorax can sound this way']] }
    ]
  };

  /* ---------- 6) put it together ---------- */
  D.lsmatrix = {
    intro: 'Same exam, different patterns. <b>Solid lung</b> makes sound and vibration <b>louder</b>; <b>air or fluid</b> in the pleural space makes them <b>quieter</b>.',
    rows: [{ key: 'breath', label: 'Breath sounds' }, { key: 'adv', label: 'Added sounds' }, { key: 'perc', label: 'Percussion' },
      { key: 'frem', label: 'Tactile fremitus' }, { key: 'voice', label: 'Voice sounds' }, { key: 'trach', label: 'Trachea' }],
    items: [
      { id: 'consol', label: 'Consolidation', sub: 'pneumonia', sev: 'moderate', fig: 'consol', figCap: 'Right lower lobe pneumonia (front view: patient’s right on your left).',
        cells: { breath: [{ t: 'Bronchial over the area', clip: 'bronchial-periph' }], adv: [{ t: 'Late inspiratory crackles', clip: 'fine-crackles' }],
          perc: [{ t: 'Dull', clip: 'perc-dull' }], frem: [{ t: 'Increased', dir: 'up' }], voice: [{ t: 'Egophony, bronchophony, whispered pectoriloquy', dir: 'up' }], trach: [{ t: 'Midline' }] },
        note: 'Solid lung conducts sound: everything you hear and feel gets <b>louder</b>.' },
      { id: 'effusion', label: 'Pleural effusion', sub: 'large', sev: 'moderate', fig: 'effusion', figCap: 'Large left effusion (front view).',
        cells: { breath: [{ t: 'Decreased or absent', clip: 'diminished' }], adv: [{ t: 'None (a rub is possible)' }],
          perc: [{ t: 'Dull', clip: 'perc-dull' }, { t: 'Flat', clip: 'perc-flat' }], frem: [{ t: 'Decreased', dir: 'down' }],
          voice: [{ t: 'Decreased (egophony at the upper edge)', dir: 'down' }], trach: [{ t: 'Shifted away if large' }] },
        note: 'Fluid sits at the base when upright: findings stop at a level. Thoracentesis or a chest tube per order.' },
      { id: 'ptx', label: 'Pneumothorax', sub: 'tension = shock', sev: 'critical', fig: 'ptx', figCap: 'Left tension pneumothorax (front view).',
        cells: { breath: [{ t: 'Decreased or absent', clip: 'absent' }], adv: [{ t: 'None' }], perc: [{ t: 'Hyperresonant', clip: 'perc-hyperresonant' }],
          frem: [{ t: 'Decreased or absent', dir: 'down' }], voice: [{ t: 'Decreased', dir: 'down' }], trach: [{ t: 'Shifted away if tension (late)' }] },
        note: 'Tension: absent sounds + hypotension + JVD (+ rising airway pressures on the vent). Call for help and prepare for immediate needle decompression and a chest tube; do not delay for the x-ray. See <a href="../shock/obstructive.html#ptx">Obstructive shock</a>.' },
      { id: 'atel', label: 'Atelectasis', sub: 'lobar collapse', sev: 'moderate', fig: 'atel', figCap: 'Right lower lobe collapse (front view).',
        cells: { breath: [{ t: 'Decreased or absent', clip: 'diminished' }], adv: [{ t: 'None if the airway is plugged (patchy atelectasis: late crackles that clear with deep breaths)', clip: 'fine-crackles' }],
          perc: [{ t: 'Dull', clip: 'perc-dull' }], frem: [{ t: 'Decreased (airway blocked)', dir: 'down' }], voice: [{ t: 'Decreased', dir: 'down' }], trach: [{ t: 'Toward the collapse if large' }] },
        note: 'A mucus plug can collapse a lobe: turn, deep breaths, cough, suction, mobilize; bronchoscopy if it persists. Airway open (no plug): sounds can be bronchial and fremitus increased, like consolidation.' },
      { id: 'copd', label: 'Emphysema / COPD', sub: 'air trapping', sev: 'severe', fig: 'copd', figCap: 'Both lungs over-inflated, flat diaphragms (front view).',
        cells: { breath: [{ t: 'Decreased, long expiration', clip: 'copd' }], adv: [{ t: 'Wheeze', clip: 'wheeze' }, { t: 'Coarse crackles (bronchitis)', clip: 'coarse-crackles' }],
          perc: [{ t: 'Hyperresonant', clip: 'perc-hyperresonant' }], frem: [{ t: 'Decreased', dir: 'down' }], voice: [{ t: 'Decreased', dir: 'down' }], trach: [{ t: 'Midline' }] },
        note: 'Both sides alike. A <b>new</b> silent, hyperresonant side in COPD: think pneumothorax (a bulla can rupture).' },
      { id: 'edema', label: 'Pulmonary edema', sub: 'heart failure', sev: 'moderate', fig: 'edema', figCap: 'Fluid at both bases and around the hila (front view).',
        cells: { breath: [{ t: 'Vesicular (may be decreased)', clip: 'vesicular' }], adv: [{ t: 'Crackles at both bases', clip: 'fine-crackles' }, { t: 'Possible wheeze', clip: 'wheeze' }],
          perc: [{ t: 'Resonant (dull if effusion)', clip: 'perc-resonant' }], frem: [{ t: 'Normal' }], voice: [{ t: 'Normal' }], trach: [{ t: 'Midline' }] },
        note: 'Crackles start at the bases and climb as it worsens. Sit up, O₂, diuretic per order. See <a href="../cardiovascular/heart-failure.html">Heart failure</a>.' },
      { id: 'ards', label: 'ARDS', sub: 'both lungs', sev: 'critical', fig: 'ards', figCap: 'Patchy disease in both lungs (front view).',
        cells: { breath: [{ t: 'Often decreased; bronchial over dense areas', clip: 'bronchial-periph' }], adv: [{ t: 'Crackles on both sides', clip: 'fine-crackles' }],
          perc: [{ t: 'Dull over dense (dependent) areas', clip: 'perc-dull' }], frem: [{ t: 'Variable' }], voice: [{ t: 'May be increased over dense areas' }], trach: [{ t: 'Midline' }] },
        note: 'Findings are patchy and not specific: the diagnosis rests on the P/F ratio and imaging. See <a href="ards.html">ARDS</a>.' }
    ]
  };
  // voice sounds + fremitus: shown as tiles (no audio: simple synthesized voices did not sound convincing)
  D.tiles = [
    { icon: 'steth', sev: 'info', title: 'Egophony', big: '“ee” → “ay”', text: 'Patient says “ee”. Over consolidation you hear a nasal “ay”. Normal: a muffled “ee”.' },
    { icon: 'steth', sev: 'info', title: 'Bronchophony', big: '“99” loud + clear', text: 'Spoken words sound louder and clearer over solid lung. Normal: muffled.' },
    { icon: 'steth', sev: 'info', title: 'Whispered pectoriloquy', big: 'Whisper heard clearly', text: 'A whispered “1-2-3” comes through clearly over consolidation. Normal: faint or nothing.' },
    { icon: 'lungs', sev: 'info', title: 'Tactile fremitus', big: '▲ solid · ▼ air or fluid', text: 'Hands on the chest, patient says “99”. <b>More</b> buzz over consolidation; <b>less</b> over effusion, pneumothorax, emphysema.' }
  ];

  /* ---------- 7) exam + quiz ---------- */
  var TP = {
    ape: 'Acute pulmonary edema',
    ards: 'Acute respiratory distress syndrome (ARDS)',
    arf: 'Acute respiratory failure',
    inf: 'Acute respiratory infection (e.g., pneumonia)',
    chronic: 'Chronic conditions (e.g., COPD, asthma, bronchitis, emphysema)',
    pleural: 'Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions)',
    asthma: 'Status asthmaticus',
    hf: 'Heart failure',
    airway: 'airway management',
    assess: 'Assess, evaluate & prioritize data collections based on patient characteristics related to the immediate condition and anticipated needs',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
    resp: 'Evaluate patient’s response to interventions'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports Respiratory topics', icon: 'lungs', items: ['1. ' + TP.ape, '3. ' + TP.ards, '4. ' + TP.arf, '5. ' + TP.inf, '6. ' + TP.chronic, '8. ' + TP.pleural, '11. ' + TP.asthma] },
      { label: 'Cardiovascular', icon: 'heart', items: ['11. ' + TP.hf] },
      { label: 'Nursing actions', icon: 'check', items: [TP.assess, TP.emerg, TP.resp, 'Respiratory: ' + TP.airway] }
    ],
    source: 'Lung assessment is a supporting skill, not a numbered test-plan item: the sounds show up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions.'
  };
  function QP(clip) { return '<button type="button" class="ls-qplay" data-clip="' + clip + '"></button>'; }
  // Listening items: most stems are neutral (play, then answer); the deciding clinical clue sits in the rationale.
  D.quiz = [
    { tag: 'Listen: name it', plan: [TP.ape, TP.hf], fig: QP('fine-crackles'), figCap: 'Heard at both lung bases.',
      q: 'A patient with heart failure has new dyspnea. Play the sound heard at both bases. What is it?',
      options: ['Fine crackles', 'Coarse crackles', 'Pleural friction rub', 'Wheeze'], answer: 0,
      why: 'Brief, high, sharp pops in mid to late inspiration, the same in every breath = fine crackles: small airways closed by edema snapping open on inspiration. Coarse crackles are lower, longer and early, and run into expiration; a rub grates in both phases; a wheeze is a continuous note.' },
    { tag: 'Listen: name it', plan: [TP.asthma, TP.chronic], fig: QP('wheeze'), figCap: 'Anterior chest, both sides.',
      q: 'Play the sound heard over both lungs. What is it?',
      options: ['Rhonchi', 'Wheeze', 'Stridor', 'Rub'], answer: 1,
      why: 'A high-pitched, musical, continuous sound in a long expiration = (polyphonic) wheeze: air forced through narrowed small airways, as in an asthma attack. Rhonchi are low-pitched; stridor is inspiratory and loudest over the neck; a rub is grating, not musical.' },
    { tag: 'Listen: name it', plan: [TP.airway, TP.emerg], fig: QP('stridor'), figCap: 'Heard over the anterior chest and neck.',
      q: 'A patient is anxious and breathing fast. Play the sound. Which is it?',
      options: ['Wheeze', 'Rhonchi', 'Stridor', 'Bronchial breath sounds'], answer: 2,
      why: 'Loud, harsh, high-pitched sound on inspiration = stridor: upper-airway narrowing. Thirty minutes after extubation, think laryngeal edema. Call for help, sit up, give O₂, have airway equipment ready; nebulized epinephrine or steroids per order.' },
    { tag: 'Listen: what it means', plan: [TP.inf, TP.resp], fig: QP('rhonchi'), figCap: 'Heard over the large airways of an intubated patient.',
      q: 'Play the sound. What does it MOST likely mean?',
      options: ['Fluid in the alveoli and small airways', 'Secretions in the large airways', 'Swelling of the upper airway', 'Inflamed pleural surfaces'], answer: 1,
      why: 'A low-pitched, snoring continuous sound = rhonchi (low-pitched wheeze): air moving past secretions in large airways. It typically changes after suctioning or coughing: suction, then listen again to evaluate the response.' },
    { tag: 'Listen: name it', plan: [TP.inf, TP.pleural], fig: QP('friction-rub'), figCap: 'Right lower lateral chest.',
      q: 'Play the sound heard over the right lower lateral chest. What is it?',
      options: ['Coarse crackles', 'Pericardial friction rub', 'Pleural friction rub', 'Rhonchi'], answer: 2,
      why: 'Low, creaking bursts at the same moment of inspiration and expiration in every breath = pleural friction rub (inflamed pleura). It follows the breathing, stops when the patient holds their breath, and often comes with sharp pain on deep inspiration. A pericardial rub keeps going with the heartbeat.' },
    { tag: 'Listen: percussion', plan: [TP.pleural, TP.assess], fig: QP('perc-dull'), figCap: 'Three taps over the right lower posterior chest.',
      q: 'Play the percussion note. Which note is it?',
      options: ['Resonant', 'Hyperresonant', 'Dull', 'Flat'], answer: 2,
      why: 'A shorter, higher thud than resonant = dull: fluid or solid under the finger (effusion, consolidation, atelectasis). Resonant is long and low; hyperresonant booms; flat is softer, higher and even shorter.' },
    { tag: 'Silent chest', plan: [TP.asthma, TP.emerg],
      q: 'A patient with status asthmaticus had loud wheezes an hour ago. Which new finding is MOST concerning?',
      options: ['Wheezes on both inspiration and expiration', 'A quiet chest with almost no wheeze heard', 'Wheeze louder after the bronchodilator', 'Expiration twice as long as inspiration'], answer: 1,
      why: 'A silent chest means so little air moves that no wheeze is made: impending respiratory failure, especially with fatigue or confusion. A louder wheeze after a bronchodilator can mean more air is moving.' },
    { tag: 'Put it together', plan: [TP.inf, TP.assess],
      q: 'Which set of findings over the right lower lobe BEST fits lobar pneumonia (consolidation)?',
      options: ['Dull percussion, bronchial breath sounds, egophony', 'Hyperresonance, absent sounds, less fremitus', 'Dull percussion, absent breath sounds, less fremitus', 'Resonant percussion, vesicular sounds, no egophony'], answer: 0,
      why: 'Solid lung conducts sound: bronchial breath sounds, egophony, increased fremitus, dull percussion. Absent sounds with less fremitus and dullness fit an effusion; hyperresonance with absent sounds fits a pneumothorax.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Bohadana A, Izbicki G, Kraman SS. Fundamentals of lung auscultation. N Engl J Med. 2014;370(8):744-751.',
      'Pasterkamp H, Brand PLP, Everard M, Garcia-Marcos L, Melbye H, Priftis KN. Towards the standardisation of lung sound nomenclature. Eur Respir J. 2016;47(3):724-732.',
      'Sarkar M, Madabhavi I, Niranjan N, Dogra M. Auscultation of the respiratory system. Ann Thorac Med. 2015;10(3):158-168.',
      'Bickley LS, Szilagyi PG, Hoffman RM, Soriano RP. Bates’ Guide to Physical Examination and History Taking. 13th ed. Philadelphia, PA: Wolters Kluwer; 2021. (Edition consulted; a 14th edition, edited by Soriano RP, Szilagyi PG and Hoffman RM, was published in 2025.)',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.'
    ],
    note: 'Sound names follow the European Respiratory Society task force (Pasterkamp 2016): fine and coarse crackles, wheeze, rhonchus (= low-pitched wheeze), stridor, pleural friction rub. "Rales" and "rhonchi" are still common at the bedside. Every sound on this page is an original synthesized teaching sound made for ICU Training (no recordings): it shows the typical timing, pitch and loudness; real patients vary.',
    disclaimer: 'For education only. Simulated sounds and fictional patients. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
