/*
 * Lung assessment (breath sounds, adventitious sounds, percussion) — a supporting SKILL page in Respiratory (not a numbered
 * test-plan item: curriculum.js `skill: true`). Page data for ShockUI + LungSoundsUI (formats: notes at the top of
 * assets/shock/shock.js and assets/pulm/lung-sounds.js). Fields marked "html" there may contain simple inline HTML.
 * Sound first: recordings (tools/lungsounds/prepare_real.py → assets/audio/lung-sounds/) from theSimTech Clinical Audio
 * Database (non-commercial permission; the source does not state how each clip was made; the cystic fibrosis clip is a
 * patient recording contributed by Alda Marques) and SPRSound (children's patient recordings, CC BY 4.0), each credited
 * under its player (cards, map, compare, guide, table, matrix, quiz) and in lscredits. This site generates no audio of its own.
 * No free real recording exists here for bronchial / bronchovesicular sounds or percussion: those are shown, not played.
 * Clinical source of truth: Bohadana, NEJM 2014 (mechanisms of crackles / wheezes); Pasterkamp, ERJ 2016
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
      { label: 'All nursing skills & assessment', href: '../skills/index.html', icon: 'list' },
      { label: 'Related: ARDS (crackles, P/F ratio, proning)', href: 'ards.html', icon: 'lungs' },
      { label: 'Related: Pneumonia (coarse crackles, bronchial breath sounds, egophony)', href: 'acute-respiratory-infection.html', icon: 'lungs' },
      { label: 'Related: Pleural space abnormalities (air vs fluid: hyperresonant vs dull, chest X-ray)', href: 'pleural-space-abnormalities.html', icon: 'lungs' },
      { label: 'Related: Obstructive shock (tension pneumothorax: absent sounds, hyperresonance)', href: '../shock/obstructive.html#ptx', icon: 'lungs' },
      { label: 'Related: Acute pulmonary edema (crackles to the apices, pink frothy sputum)', href: 'acute-pulmonary-edema.html', icon: 'lungs' },
      { label: 'Related: Acute pulmonary embolism (hypoxemia with clear lungs, pleural rub)', href: 'pulmonary-embolus.html', icon: 'clot' },
      { label: 'Related: Acute respiratory failure (silent chest, wheeze, tiring patient)', href: 'acute-respiratory-failure.html', icon: 'lungs' },
      { label: 'Related: COPD and asthma (wheeze, diminished sounds, silent chest)', href: 'chronic-respiratory-conditions.html', icon: 'lungs' },
      { label: 'Related: Heart failure (crackles at the bases, pulmonary edema)', href: '../cardiovascular/heart-failure.html', icon: 'heart' },
      { label: 'Skill: Heart assessment (heart sounds and murmurs)', href: '../cardiovascular/heart-assessment.html', icon: 'steth' }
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
      { id: 'where', nav: 'Where to listen', title: 'Where to listen', sub: 'Tap a numbered dot: it names the normal sound expected there and plays the vesicular recording where that is the sound. Go side to side.', components: ['lsmap'] },
      { id: 'normal', nav: 'Normal first', title: 'Normal first', sub: 'Three normal sounds. Learn these, and anything else stands out.', components: ['lsbar', 'lscards@lsnormal'] },
      { id: 'abnormal', nav: 'Abnormal sounds', title: 'Abnormal (adventitious) sounds', sub: 'Play it, see it, then read what it means.', components: ['lsindex', 'lsbar', 'lscards@lsabn'] },
      { id: 'apart', nav: 'Tell them apart', title: 'Tell them apart', sub: 'Play two sounds back to back, walk the decision guide, then check the table.', components: ['lscompare', 'lsguide', 'lstable'] },
      { id: 'percussion', nav: 'Percussion', title: 'Percussion: what you feel and hear', sub: 'Middle finger flat on the chest; tap its middle joint with the other middle finger. Compare side to side. Best learned on your own body: try it below.', components: ['lsperc'] },
      { id: 'together', nav: 'Put it together', title: 'Put it together', sub: 'Tap a condition: its findings. Tap a chip with ▶ to hear a recording.', components: ['lsmatrix', 'tiles'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions. Most have a sound: play it, then answer.', components: ['exam', 'quiz', 'lscredits'],
        links: [{ label: 'ARDS lesson', href: 'ards.html' }, { label: 'Tension pneumothorax (Obstructive shock)', href: '../shock/obstructive.html#ptx', ghost: true }] }
    ]
  };

  D.lsbar = { text: '<b>Recordings: theSimTech Clinical Audio Database and SPRSound (children’s patient recordings). Use headphones; recordings vary.</b> One sound plays at a time; tap again to pause. Credits under each player and <a href="#sound-credits">below</a>.', loop: 'Loop',
    legend: true };   // "how to read the picture" key: Insp / Exp bands, height = loudness, pitch strip, playhead, tick marks

  /* quick index: "I hear ..." → the card that says what it means */
  D.lsindex = {
    label: 'I hear…',
    items: [
      { label: 'Fine crackles', href: '#ls-fine-crackles' }, { label: 'Coarse crackles', href: '#ls-coarse-crackles' },
      { label: 'Wheeze', href: '#ls-wheeze' }, { label: 'Rhonchi', href: '#ls-rhonchi' }, { label: 'Stridor', href: '#ls-stridor' },
      { label: 'Rub', href: '#ls-friction-rub' }, { label: 'Crackles + wheeze', href: '#ls-crackles-wheeze' }, { label: 'Diminished', href: '#ls-diminished' }, { label: 'Bronchial', href: '#ls-bronchial-periph' },
      { label: 'Dull (tap)', href: '#ls-perc-dull' }, { label: 'Hyperresonant (tap)', href: '#ls-perc-hyperresonant' }, { label: 'Flat (tap)', href: '#ls-perc-flat' }
    ]
  };

  /* ---------- 1) where to listen ---------- */
  D.lsmap = {
    // start: index of the spot selected first (a normal vesicular spot: "normal first"; nothing plays until a tap)
    views: [
      { id: 'front', label: 'Front', start: 5, note: 'Front view: the patient’s right is on your left.', spots: [
        { n: 'T', x: 110, y: 20, type: 'bronchial', sound: 'Tracheal (bronchial; expected here)', note: '<b>No recording.</b> Expected here: loud, hollow, high, with a pause between in and out. Listen over the trachea of a colleague to hear bronchial sound.', where: 'Over the trachea' },
        { n: '1', x: 76, y: 38, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right, above the clavicle', lobe: 'apex, upper lobe' },
        { n: '2', x: 144, y: 38, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Left, above the clavicle', lobe: 'apex, upper lobe' },
        { n: '3', x: 95, y: 62, type: 'bronchovesicular', sound: 'Bronchovesicular (expected here)', where: 'Right 1st–2nd ICS, beside the sternum', lobe: 'over the main bronchus' },
        { n: '4', x: 125, y: 62, type: 'bronchovesicular', sound: 'Bronchovesicular (expected here)', where: 'Left 1st–2nd ICS, beside the sternum', lobe: 'over the main bronchus' },
        { n: '5', x: 60, y: 78, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right 2nd ICS, midclavicular line', lobe: 'right upper lobe' },
        { n: '6', x: 160, y: 78, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Left 2nd ICS, midclavicular line', lobe: 'left upper lobe' },
        { n: '7', x: 74, y: 140, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right 4th–5th ICS, midclavicular line', lobe: 'right middle lobe' },
        { n: '8', x: 150, y: 140, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Left 4th–5th ICS, midclavicular line', lobe: 'lingula (left upper lobe)' },
        { n: '9', x: 44, y: 172, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right 6th ICS, anterior axillary line', lobe: 'right middle / lower lobe' },
        { n: '10', x: 176, y: 168, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Left 6th ICS, anterior axillary line', lobe: 'left lower lobe' }
      ] },
      { id: 'back', label: 'Back', start: 4, note: 'Back view: the patient’s right is on your right. The lower lobes fill most of the back.', spots: [
        { n: '1', x: 156, y: 46, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right, above the scapula (about T1–T3)', lobe: 'apex, upper lobe' },
        { n: '2', x: 64, y: 46, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Left, above the scapula (about T1–T3)', lobe: 'apex, upper lobe' },
        { n: '3', x: 124, y: 72, type: 'bronchovesicular', sound: 'Bronchovesicular (expected here)', where: 'Right, between the scapulae', lobe: 'near the main bronchus' },
        { n: '4', x: 96, y: 72, type: 'bronchovesicular', sound: 'Bronchovesicular (expected here)', where: 'Left, between the scapulae', lobe: 'near the main bronchus' },
        { n: '5', x: 146, y: 134, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right, below the scapula', lobe: 'right lower lobe' },
        { n: '6', x: 74, y: 134, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Left, below the scapula', lobe: 'left lower lobe' },
        { n: '7', x: 152, y: 166, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right, mid-back', lobe: 'right lower lobe' },
        { n: '8', x: 68, y: 166, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Left, mid-back', lobe: 'left lower lobe' },
        { n: '9', x: 146, y: 198, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right base, about T10', lobe: 'right lower lobe' },
        { n: '10', x: 74, y: 198, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Left base, about T10', lobe: 'left lower lobe' }
      ] },
      { id: 'side', label: 'Side', note: 'Right side shown (arm raised out of the way). The left side has no middle lobe: the lingula sits in front.', spots: [
        { n: '1', x: 112, y: 70, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right axilla, high', lobe: 'right upper lobe' },
        { n: '2', x: 92, y: 136, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right anterior axillary line, 4th–5th ICS', lobe: 'right middle lobe' },
        { n: '3', x: 140, y: 160, type: 'vesicular', clip: 'vesicular', sound: 'Vesicular', where: 'Right mid-axillary line, 7th–8th ICS', lobe: 'right lower lobe' }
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
    legend: [['vesicular', 'Vesicular area (tap: recording)'], ['bronchovesicular', 'Bronchovesicular area (no recording)'], ['bronchial', 'Tracheal (bronchial; no recording)']],
    norec: '<b>No recording.</b> Expected here: a little louder and higher than vesicular, in about as long as out. Listen beside the sternum (1st–2nd ICS) or between the scapulae of a colleague to hear it.'
  };

  /* ---------- 2) normal ---------- */
  // clip: a recording (credit line under the player). No clip: norec box (no free real recording exists for it).
  var NOREC_BR = '<b>No recording:</b> listen over the trachea of a colleague to hear bronchial sound. The diagram shows its shape.';
  D.lsnormal = {
    items: [
      { id: 'vesicular', name: 'Vesicular', clip: 'vesicular', tag: 'Normal · most of the lung', sev: 'normal',
        sub: 'Soft, low rustle. The sound of healthy lung tissue.', means: 'Healthy lung, air moving well',
        wvnote: 'Recording from theSimTech. Each breath: a louder breath in (blue band), then the breath out (orange band). The orange band is the whole breath out; you hear only its first part, softly. That is why vesicular sounds are “in longer than out”.',
        chips: ['Low pitch', 'Soft', 'In ≫ out (≈ 3:1)', 'No pause'], diag: { i: 3, e: 1, w: 1, p: 1 },
        rows: [['Where', 'Most of both lungs: the periphery'], ['Sounds like', 'Wind in leaves. The breath out fades early'], ['Changes', 'Quieter: less air moving in, or something blocks the sound']] },
      { id: 'bronchovesicular', name: 'Bronchovesicular', tag: 'Normal · near the big airways', sev: 'normal',
        norec: '<b>No recording:</b> listen beside the sternum (1st–2nd ICS) or between the scapulae of a colleague. Compare it with the trachea (bronchial) and the bases (vesicular).',
        sub: 'In between: a little louder and higher, out about as long as in.', means: 'Normal near the big airways; in the periphery, think early consolidation',
        chips: ['Medium pitch', 'Medium loudness', 'In ≈ out'], diag: { i: 1, e: 1, w: 2, p: 2 },
        rows: [['Where', '1st–2nd ICS beside the sternum; between the scapulae'], ['Sounds like', 'Breathy, both directions equal'], ['Elsewhere', 'In the periphery: think early consolidation']] },
      { id: 'bronchial', name: 'Bronchial (tracheal)', tag: 'Normal only over the trachea', sev: 'mild', norec: NOREC_BR,
        sub: 'Loud, hollow, high. A pause between in and out.', means: 'Normal only over the trachea; anywhere else, solid lung',
        chips: ['High pitch', 'Loud', 'Out ≥ in', 'Pause between'], diag: { i: 1, e: 1.5, gap: 1, w: 3, p: 3 },
        rows: [['Where', 'Over the trachea and manubrium'], ['Sounds like', 'Blowing through a tube'], ['Elsewhere', 'Over the periphery it is <b>abnormal</b>: solid lung (see below)']] }
    ]
  };

  /* ---------- 3) abnormal ---------- */
  // means (html): the one-line answer shown big under the name. rows: shown. more: inside a "More" disclosure
  // (closed by default on phones). adv (diagram glyph): fine | coarse | wheeze | rhonchi | stridor | rub | dim.
  // Recordings: SimTech (adult teaching recordings) unless noted; fine crackles + rhonchi: SPRSound (children).
  D.lsabn = {
    items: [
      { id: 'fine-crackles', name: 'Fine crackles', clip: 'fine-crackles', tag: 'Popping · brief', sev: 'moderate', sub: 'Old term: rales.',
        means: 'Small airways <b>snapping open</b>: fluid or stiff lung (edema, pneumonia, ARDS)',
        wvnote: 'Patient recording from a child (SPRSound). Yellow bars: each breath experts marked as fine crackles. Listen for tiny, sharp clicks in clusters.',
        chips: ['Tiny, high, sharp', 'Late inspiration', 'Do not clear with cough'], diag: { i: 3, e: 1, w: 1, p: 1, adv: 'fine' },
        more: [['Sounds like', 'Velcro pulled apart; hair rolled between fingers by your ear'],
          ['When', 'Mid to late <b>inspiration</b>, same spot every breath'],
          ['Think', 'Pulmonary edema (HF), pneumonia, ARDS, atelectasis, pulmonary fibrosis'],
          ['Nurse action', 'Check SpO₂, RR, work of breathing. Deep breaths, turn, mobilize. Report new or rising crackles']] },
      { id: 'coarse-crackles', name: 'Coarse crackles', clip: 'coarse-crackles', tag: 'Popping · bubbling', sev: 'moderate', sub: 'Bigger, lower, wetter pops.',
        means: 'Air bubbling through <b>fluid or mucus</b> in larger airways',
        wvnote: 'Recording from theSimTech. Listen for louder, lower, bubbling pops with each breath (the spikes in the waveform).',
        chips: ['Lower pitch, longer', 'Early insp + expiration', 'May change with cough'], diag: { i: 3, e: 1.4, w: 1, p: 1, adv: 'coarse' },
        more: [['Sounds like', 'Bubbling, like blowing through a straw into water'],
          ['When', 'Early <b>inspiration</b> and into <b>expiration</b>'],
          ['Think', 'Secretions, pneumonia, bronchiectasis, chronic bronchitis, severe pulmonary edema'],
          ['Nurse action', 'Cough and deep breath or suction, then listen again. Turn, mobilize, humidify']] },
      { id: 'wheeze', name: 'Wheeze', clip: 'wheeze-asthma', tag: 'Continuous · musical', sev: 'severe', sub: 'A whistle or squeak with a clear note.',
        means: '<b>Narrowed airways</b>: asthma, COPD, anaphylaxis',
        chips: ['Musical note', 'Higher than rhonchi', 'Mostly expiration', 'Long breath out'], diag: { i: 1, e: 2.6, w: 1, p: 2, adv: 'wheeze' },
        variants: [{ label: 'Asthma wheeze', clip: 'wheeze-asthma', note: 'theSimTech “Asthma Wheezing”: short, high whistles (about 550 Hz) with each breath, over loud breath noise. Bright lines that hold steady = a musical note; evenly spaced lines above it are overtones of the same note. Polyphonic wheeze = several different notes starting and stopping at different times.' },
          { label: 'Lower-pitched wheeze', clip: 'wheeze', note: 'Lower-pitched wheeze (theSimTech “Wheezing”): one low note (about 150–250 Hz) with its overtones, close to the range the ERS calls a rhonchus (about 200 Hz or less). Evenly spaced lines = overtones of one note, not several wheezes.' }],
        more: [['Sounds like', 'Whistling, musical'],
          ['When', '<b>Expiration</b>; in both phases as it worsens'],
          ['Why', 'Air squeezing through <b>narrowed</b> airways makes the walls vibrate'],
          ['One note', 'A single note always in the same spot (monophonic): think plug, tumor or foreign body'],
          ['Think', 'Asthma, COPD, anaphylaxis, bronchospasm on the vent, “cardiac asthma” in HF'],
          ['Nurse action', 'Sit up, O₂ to goal, bronchodilator per order. Watch RR, SpO₂, speech and fatigue']],
        flag: 'A wheeze that gets <b>quieter</b> is not always better: check for a silent chest (below).' },
      { id: 'rhonchi', name: 'Rhonchi', clip: 'rhonchi', tag: 'Continuous · low-pitched', sev: 'mild', sub: 'Standard term today: low-pitched wheeze.',
        means: '<b>Secretions</b> in the large airways: cough or suction, listen again',
        wvnote: 'Patient recording from a child (SPRSound). Yellow bars: the breaths experts marked as rhonchi. Low, snoring tone with stacked lines low in the pitch strip.',
        chips: ['Low pitch (≈ 100–200 Hz)', 'Snoring, gurgling', 'Often clears with cough'], diag: { i: 3, e: 1.6, w: 2, p: 1, adv: 'rhonchi' },
        more: [['Sounds like', 'Snoring, low moaning or gurgling tone'],
          ['When', 'Mostly <b>expiration</b>, often both'],
          ['After a cough', 'Often less or gone: the secretions moved. Listen again after coughing or suctioning'],
          ['Think', 'Retained secretions, pneumonia, bronchitis, COPD, a vent patient who needs suction'],
          ['Nurse action', 'Cough or suction, then listen again. Turn, mobilize, humidify']] },
      { id: 'stridor', name: 'Stridor', clip: 'stridor', tag: 'Continuous · upper airway', sev: 'critical', sub: 'Loud, harsh, high crowing. Often heard without a stethoscope.',
        means: '<b>Upper-airway obstruction</b>: call for help now',
        wvnote: 'Recording of inspiratory stridor (theSimTech): the loud, harsh part is the breath in (blue band).',
        chips: ['Very loud, high', 'Inspiration', 'Loudest over the neck'], diag: { i: 1.5, e: 1.5, w: 3, p: 3, adv: 'stridor' },
        more: [['Sounds like', 'Crowing, harsh high note'],
          ['When', '<b>Inspiration</b> (narrowing above the chest); both phases if the trachea is narrowed or it is severe'],
          ['Think', 'Post-extubation laryngeal edema, anaphylaxis / angioedema, foreign body, neck hematoma after surgery'],
          ['Nurse action', 'Call for help, stay, sit up, O₂. Airway equipment ready. Nebulized epinephrine / steroids per order']],
        flag: '<b>Emergency.</b> New stridor after extubation = laryngeal edema until proven otherwise.' },
      { id: 'friction-rub', name: 'Pleural friction rub', clip: 'friction-rub', tag: 'Grating · both phases', sev: 'moderate', sub: 'Rough, low creaking, close to your ear. Often painful.',
        means: '<b>Inflamed pleura</b> rubbing: pleurisy, pneumonia, infarction (PE)',
        wvnote: 'Recording from theSimTech. Listen for a rough creak at the same moment of every breath.',
        chips: ['Low, creaking', 'Inspiration + expiration', 'Stops with breath hold'], diag: { i: 3, e: 1.6, w: 1, p: 1, adv: 'rub' },
        more: [['Sounds like', 'Leather rubbing on leather'],
          ['When', 'Both <b>inspiration and expiration</b>, same spot each breath'],
          ['Think', 'Pleurisy, pneumonia next to the pleura, pulmonary infarction (PE)'],
          ['Nurse action', 'Ask for a breath hold: a pleural rub stops; a pericardial rub keeps the heart rhythm. Treat pain so they breathe deeply']] },
      { id: 'crackles-wheeze', name: 'Crackles and wheeze together', clip: 'crackles-wheeze', tag: 'Mixed · bronchiectasis', sev: 'moderate', sub: 'Pops and musical notes in the same breaths.',
        means: '<b>Secretions plus narrowed airways</b>: bronchiectasis, cystic fibrosis, COPD exacerbation',
        wvnote: 'Patient recording: adult, 21 years, cystic fibrosis with bronchiectasis, right lateral chest (theSimTech, contributed by Alda Marques). Spikes = crackles; steady lines low in the pitch strip = wheezes.',
        chips: ['Pops + musical notes', 'Both phases', 'Changes with airway clearance'],
        rows: [['Think', 'Bronchiectasis, cystic fibrosis, COPD with infection, pneumonia with bronchospasm'],
          ['Nurse action', 'Airway clearance per order (cough, chest physiotherapy, suction), bronchodilator per order, then listen again']] },
      { id: 'diminished', name: 'Diminished or absent', clip: 'diminished', tag: 'Less sound', sev: 'severe', sub: 'Normal sound turned way down, or nothing.',
        means: '<b>Less air</b> moving, or air or fluid <b>blocking</b> the sound',
        wvnote: 'Demo: the same normal (vesicular) recording played 12 dB quieter, to show what “diminished” means. Absent = nothing at all: no recording can show that.',
        chips: ['Quiet or silent', 'One spot, one side or both'], diag: { i: 3, e: 1, w: 0, p: 1, adv: 'dim' },
        rows: [['Absent', 'Almost nothing reaches the stethoscope. Always compare with the same spot on the other side'],
          ['COPD', 'Quiet breath sounds with a <b>long breath out</b> (air trapping), often with wheeze']],
        more: [['When', 'Both phases'],
          ['Think', 'Pneumothorax, pleural effusion, atelectasis / mucus plug, emphysema, shallow breathing, obesity'],
          ['Nurse action', 'Compare sides. One silent side on the vent: check the tube depth (right mainstem?) and think pneumothorax']],
        flag: '<b>Silent chest</b> in severe asthma: so little air moves that the wheeze disappears. With exhaustion or confusion = near respiratory arrest: call for help.' },
      { id: 'bronchial-periph', name: 'Bronchial sounds in the wrong place', tag: 'Consolidation', sev: 'severe', sub: 'Tracheal-type sound where you expect soft vesicular.',
        norec: NOREC_BR + ' Then imagine that sound over the lung base: that is consolidation.',
        means: '<b>Solid lung</b> (consolidation) carries the airway sound',
        chips: ['Loud, hollow', 'Out ≥ in', 'Pause between', 'Over the periphery'], diag: { i: 1, e: 1.5, gap: 1, w: 3, p: 3 },
        more: [['When', 'Both phases, with a pause'],
          ['Think', 'Lobar pneumonia, dense areas in ARDS, compressed lung above an effusion'],
          ['Nurse action', 'Confirm: dull percussion, egophony. Report; cultures and chest imaging per order']] }
    ]
  };

  /* ---------- 4) tell them apart ---------- */
  // only recordings can be compared (no bronchial or percussion audio)
  var OPTS = [
    { clip: 'vesicular', label: 'Vesicular (normal)' }, { clip: 'diminished', label: 'Diminished (demo, quieter)' },
    { clip: 'fine-crackles', label: 'Fine crackles (child)' }, { clip: 'coarse-crackles', label: 'Coarse crackles' },
    { clip: 'wheeze-asthma', label: 'Wheeze (asthma)' }, { clip: 'wheeze', label: 'Wheeze, lower-pitched' }, { clip: 'rhonchi', label: 'Rhonchi (child)' },
    { clip: 'stridor', label: 'Stridor' }, { clip: 'friction-rub', label: 'Pleural friction rub' }, { clip: 'crackles-wheeze', label: 'Crackles + wheeze (bronchiectasis)' }
  ];
  D.lscompare = {
    title: 'Compare two sounds',
    options: OPTS, start: 0,
    presets: [
      { a: 'fine-crackles', b: 'coarse-crackles', label: 'Fine vs coarse crackles', diff: '<b>Fine</b>: tiny, sharp, high clicks, many per breath, late in inspiration, like Velcro. <b>Coarse</b>: bigger, lower, bubbling pops, early in inspiration and into expiration. Different patients and stethoscopes (a child and an adult): compare the character, not the loudness.' },
      { a: 'coarse-crackles', b: 'rhonchi', label: 'Coarse crackles vs rhonchi', diff: '<b>Coarse crackles</b>: separate pops, like bubbles. <b>Rhonchi</b>: one continuous low snore (stacked lines low in the pitch strip). Both point to secretions: cough or suction, then listen again.' },
      { a: 'vesicular', b: 'diminished', label: 'Normal vs diminished', diff: 'The <b>same</b> normal recording, played 12 dB quieter. <b>Diminished</b>: less air moving, or air, fluid or tissue between the lung and your stethoscope. Always compare the same spot on the other side.' },
      { a: 'wheeze-asthma', b: 'rhonchi', label: 'Wheeze vs rhonchi', diff: 'Both are <b>continuous</b> tones. <b>Wheeze</b> = whistle, a higher note. <b>Rhonchi</b> = low snore (lines at the very bottom of the pitch strip) that often clears with a cough.' },
      { a: 'wheeze-asthma', b: 'stridor', label: 'Wheeze vs stridor', diff: '<b>Wheeze</b>: chest, mostly <b>expiration</b>, small airways. <b>Stridor</b>: neck, <b>inspiration</b>, much louder and harsher, upper airway: an emergency.' },
      { a: 'coarse-crackles', b: 'friction-rub', label: 'Coarse crackles vs friction rub', diff: '<b>Coarse crackles</b>: bubbling pops, early inspiration and into expiration, may change with cough. <b>Rub</b>: grating, creaking, close to the ear, in <b>both</b> phases at the same moment of every breath; stops with a breath hold.' }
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
      'L-wheeze': { name: 'Wheeze', clip: 'wheeze-asthma', sev: 'severe', means: 'Narrowed small airways: asthma, COPD, anaphylaxis, bronchospasm. Wheeze in both phases = worsening obstruction.', card: 'wheeze' },
      'L-stridor': { name: 'Stridor', clip: 'stridor', sev: 'critical', means: '<b>Upper-airway obstruction: emergency.</b> Post-extubation edema, anaphylaxis, foreign body. Call for help now.', card: 'stridor' },
      'L-rhonchi': { name: 'Rhonchi (low-pitched wheeze)', clip: 'rhonchi', sev: 'mild', means: 'Secretions in the large airways. Keep them moving: cough, suction, turn, mobilize.', card: 'rhonchi' },
      'L-rhonchi-fixed': { name: 'Low-pitched wheeze that stays', clip: 'rhonchi', sev: 'moderate', means: 'Thick secretions or a fixed narrowing of a large airway. Suction, humidify; if it stays in one spot, report it (plug, tumor, foreign body).', card: 'rhonchi' },
      'L-fine': { name: 'Fine crackles', clip: 'fine-crackles', sev: 'moderate', means: 'Small airways closed by fluid or stiff lung snapping open: edema (HF), pneumonia, ARDS, atelectasis, fibrosis. Clear after deep breaths? Atelectasis.', card: 'fine-crackles' },
      'L-coarse': { name: 'Coarse crackles', clip: 'coarse-crackles', sev: 'moderate', means: 'Fluid or mucus in larger airways: secretions, pneumonia, bronchiectasis, severe edema.', card: 'coarse-crackles' },
      'L-rub': { name: 'Pleural friction rub', clip: 'friction-rub', sev: 'moderate', means: 'Inflamed pleura: pleurisy, pneumonia, pulmonary infarction. Often sharp pain on inspiration.', card: 'friction-rub' },
      'L-pericardial': { name: 'Pericardial friction rub', sev: 'severe', means: 'Follows the <b>heartbeat</b>, not the breath: pericarditis (e.g., after MI or cardiac surgery). Get a 12-lead ECG; watch for tamponade.',
        link: { href: '../cardiovascular/cardiac-infection-inflammation.html', label: 'Pericarditis lesson' } },
      'L-dim': { name: 'Diminished or absent breath sounds', clip: 'diminished', sev: 'severe', means: 'Less air in, or air or fluid in the way: pneumothorax, effusion, atelectasis, emphysema. In severe asthma: <b>silent chest</b>.', more: 'The player: the same normal recording played quieter, to show diminished.', card: 'diminished' },
      'L-bronchial': { name: 'Bronchial breath sounds in the periphery', sev: 'severe', means: 'Consolidation: solid lung carries the airway sound. Expect dull percussion and egophony.', more: 'No recording: listen over the trachea of a colleague to hear bronchial sound.', card: 'bronchial-periph' }
    }
  };
  // first cell after the name = "Means" (shown bold; on phones each row becomes a small card). clip: recordings only.
  D.lstable = {
    title: 'Key differences',
    cols: ['Sound', 'Means', 'When', 'Pitch', 'Type', 'Clears with cough?'],
    rows: [
      { clip: 'fine-crackles', name: 'Fine crackles', cells: ['Closed small airways snapping open', 'Late insp', 'High', 'Pops', 'No'] },
      { clip: 'coarse-crackles', name: 'Coarse crackles', cells: ['Fluid or mucus in larger airways', 'Early insp + exp', 'Low', 'Pops, bubbling', 'Sometimes'] },
      { clip: 'wheeze-asthma', name: 'Wheeze', cells: ['Narrowed small airways', 'Mostly exp', 'High', 'Continuous, musical', 'No'] },
      { clip: 'rhonchi', name: 'Rhonchi', cells: ['Secretions in large airways', 'Exp ± insp', 'Low', 'Continuous', '<b>Often</b>'] },
      { clip: 'stridor', name: 'Stridor', cells: ['<b>Upper-airway obstruction</b>', '<b>Insp</b>', 'High, very loud', 'Continuous, musical', 'No'] },
      { clip: 'friction-rub', name: 'Pleural rub', cells: ['Inflamed pleura (stops with breath hold)', 'Insp + exp', 'Low', 'Grating', 'No'] },
      { name: 'Bronchial (periphery)', cells: ['Consolidation', 'Exp ≥ insp, pause', 'High', 'Breath sound', '—'] },
      { clip: 'diminished', name: 'Diminished', cells: ['Less air, or sound blocked', 'Both', '—', 'Breath sound', '—'] },
      { name: 'Dull (tap)', cells: ['Fluid or solid under the finger', '—', 'Medium', 'Percussion', '—'] },
      { name: 'Flat (tap)', cells: ['Only fluid or solid: large effusion', '—', 'High', 'Percussion', '—'] },
      { name: 'Hyperresonant (tap)', cells: ['Too much air: pneumothorax, emphysema', '—', 'Low', 'Percussion', '—'] }
    ],
    note: 'Tap ▶ to hear a row: its credit appears below the table (all credits: Sound credits). Bronchial and percussion rows have no recording.'
  };

  /* ---------- 5) percussion: visual only (no audio). Bates' Guide, percussion notes table. ---------- */
  // m: [text, level 1-4 for the small meter (pitch: 1 = lowest; length: 1 = shortest; loudness: 1 = softest)]
  D.lsperc = {
    items: [
      { id: 'perc-resonant', name: 'Resonant', tag: 'Normal lung', sev: 'normal', means: 'Normal air-filled lung',
        m: { pitch: ['Low', 2], length: ['Long', 3], loud: ['Loud', 3] },
        found: 'Over healthy lung: most of the chest in front and at the back', abn: 'Resonant where you expect dullness (e.g., over the liver) can mean over-inflated lung pushing down' },
      { id: 'perc-hyperresonant', name: 'Hyperresonant', tag: 'Too much air', sev: 'severe', means: '<b>Too much air</b>: pneumothorax, emphysema, severe asthma',
        m: { pitch: ['Lower', 1], length: ['Longer', 4], loud: ['Very loud', 4] },
        found: 'Not over a healthy chest', abn: '<b>One side:</b> pneumothorax. <b>Both sides:</b> emphysema / COPD, severe asthma (air trapping)' },
      { id: 'perc-dull', name: 'Dull', tag: 'Fluid or solid', sev: 'moderate', means: '<b>Fluid or solid</b> instead of air: effusion, consolidation',
        m: { pitch: ['Medium', 3], length: ['Medium', 2], loud: ['Medium', 2] },
        found: 'Over the liver (right lower ribs in front) and the heart', abn: 'Over lung: pleural effusion, consolidation (pneumonia), atelectasis, hemothorax' },
      { id: 'perc-flat', name: 'Flat', tag: 'No air at all', sev: 'severe', means: '<b>Only fluid or solid</b>: large effusion',
        m: { pitch: ['High', 4], length: ['Very short', 1], loud: ['Soft', 1] },
        found: 'Over thick muscle: the thigh', abn: 'Over lung: a large pleural effusion (or hemothorax): no air under your finger' },
      { id: 'perc-tympanic', name: 'Tympanic', tag: 'Air in a hollow organ', sev: 'info', means: 'Air in a hollow organ: stomach bubble, bowel',
        m: { pitch: ['High, musical', 4], length: ['Drum-like', null], loud: ['Loud', 3] },
        found: 'Over the stomach bubble (left upper abdomen, below the left lower ribs) and bowel', abn: 'Over the chest: a large pneumothorax can sound this way; over the abdomen: distended bowel' }
    ],
    tryit: {
      title: 'Try it yourself',
      intro: 'Percussion is learned by feel and ear, on a real body: tap these spots on yourself (or a colleague). Same finger, same force each time.',
      steps: [
        { name: 'Resonant', where: 'Your own upper chest, just below the collarbone (over lung).', hear: 'Loud, low, long, hollow.' },
        { name: 'Flat', where: 'Your thigh (solid muscle).', hear: 'Soft, high, very short: almost no note.' },
        { name: 'Dull', where: 'Over your liver: the right lower ribs in front, in line with the middle of the collarbone.', hear: 'A thud: medium pitch, shorter than your chest.' },
        { name: 'Tympanic', where: 'Over your stomach: the left upper quadrant, just below the left lower ribs.', hear: 'A drum-like, higher, musical note.' }
      ],
      foot: '<b>Hyperresonant</b> you will not find on yourself: it is <b>louder and lower</b> than your own chest, booming. Expect it over a pneumothorax or emphysema. Always compare the same spot left and right.'
    }
  };

  /* ---------- 6) put it together ---------- */
  D.lsmatrix = {
    intro: 'Same exam, different patterns. <b>Solid lung</b> makes sound and vibration <b>louder</b>; <b>air or fluid</b> in the pleural space makes them <b>quieter</b>. Chips with ▶ play a recording (its credit appears below the findings); the others (bronchial, percussion) have none.',
    rows: [{ key: 'breath', label: 'Breath sounds' }, { key: 'adv', label: 'Added sounds' }, { key: 'perc', label: 'Percussion' },
      { key: 'frem', label: 'Tactile fremitus' }, { key: 'voice', label: 'Voice sounds' }, { key: 'trach', label: 'Trachea' }],
    items: [
      { id: 'consol', label: 'Consolidation', sub: 'pneumonia', sev: 'moderate', fig: 'consol', figCap: 'Right lower lobe pneumonia (front view: patient’s right on your left).',
        cells: { breath: [{ t: 'Bronchial over the area' }], adv: [{ t: 'Late inspiratory crackles', clip: 'fine-crackles' }],
          perc: [{ t: 'Dull' }], frem: [{ t: 'Increased', dir: 'up' }], voice: [{ t: 'Egophony, bronchophony, whispered pectoriloquy', dir: 'up' }], trach: [{ t: 'Midline' }] },
        note: 'Solid lung conducts sound: everything you hear and feel gets <b>louder</b>.' },
      { id: 'effusion', label: 'Pleural effusion', sub: 'large', sev: 'moderate', fig: 'effusion', figCap: 'Large left effusion (front view).',
        cells: { breath: [{ t: 'Decreased or absent', clip: 'diminished' }], adv: [{ t: 'None (a rub is possible)' }],
          perc: [{ t: 'Dull' }, { t: 'Flat' }], frem: [{ t: 'Decreased', dir: 'down' }],
          voice: [{ t: 'Decreased (egophony at the upper edge)', dir: 'down' }], trach: [{ t: 'Shifted away if large' }] },
        note: 'Fluid sits at the base when upright: findings stop at a level. Thoracentesis or a chest tube per order.' },
      { id: 'ptx', label: 'Pneumothorax', sub: 'tension = shock', sev: 'critical', fig: 'ptx', figCap: 'Left tension pneumothorax (front view).',
        cells: { breath: [{ t: 'Decreased or absent' }], adv: [{ t: 'None' }], perc: [{ t: 'Hyperresonant' }],
          frem: [{ t: 'Decreased or absent', dir: 'down' }], voice: [{ t: 'Decreased', dir: 'down' }], trach: [{ t: 'Shifted away if tension (late)' }] },
        note: 'Tension: absent sounds + hypotension + JVD (+ rising airway pressures on the vent). Call for help and prepare for immediate needle decompression and a chest tube; do not delay for the x-ray. See <a href="../shock/obstructive.html#ptx">Obstructive shock</a>.' },
      { id: 'atel', label: 'Atelectasis', sub: 'lobar collapse', sev: 'moderate', fig: 'atel', figCap: 'Right lower lobe collapse (front view).',
        cells: { breath: [{ t: 'Decreased or absent', clip: 'diminished' }], adv: [{ t: 'None if the airway is plugged' }, { t: 'Patchy: late crackles that clear with deep breaths', clip: 'fine-crackles' }],
          perc: [{ t: 'Dull' }], frem: [{ t: 'Decreased (airway blocked)', dir: 'down' }], voice: [{ t: 'Decreased', dir: 'down' }], trach: [{ t: 'Toward the collapse if large' }] },
        note: 'A mucus plug can collapse a lobe: turn, deep breaths, cough, suction, mobilize; bronchoscopy if it persists. Airway open (no plug): sounds can be bronchial and fremitus increased, like consolidation.' },
      { id: 'copd', label: 'Emphysema / COPD', sub: 'air trapping', sev: 'severe', fig: 'copd', figCap: 'Both lungs over-inflated, flat diaphragms (front view).',
        cells: { breath: [{ t: 'Decreased, long expiration' }], adv: [{ t: 'Wheeze', clip: 'wheeze-asthma' }, { t: 'Coarse crackles (bronchitis)', clip: 'coarse-crackles' }],
          perc: [{ t: 'Hyperresonant' }], frem: [{ t: 'Decreased', dir: 'down' }], voice: [{ t: 'Decreased', dir: 'down' }], trach: [{ t: 'Midline' }] },
        note: 'Both sides alike. A <b>new</b> silent, hyperresonant side in COPD: think pneumothorax (a bulla can rupture).' },
      { id: 'edema', label: 'Pulmonary edema', sub: 'heart failure', sev: 'moderate', fig: 'edema', figCap: 'Fluid at both bases and around the hila (front view).',
        cells: { breath: [{ t: 'Vesicular (may be decreased)', clip: 'vesicular' }], adv: [{ t: 'Crackles at both bases', clip: 'fine-crackles' }, { t: 'Possible wheeze', clip: 'wheeze-asthma' }],
          perc: [{ t: 'Resonant (dull if effusion)' }], frem: [{ t: 'Normal' }], voice: [{ t: 'Normal' }], trach: [{ t: 'Midline' }] },
        note: 'Crackles start at the bases and climb as it worsens. Sit up, O₂, diuretic per order. See <a href="../cardiovascular/heart-failure.html">Heart failure</a>.' },
      { id: 'ards', label: 'ARDS', sub: 'both lungs', sev: 'critical', fig: 'ards', figCap: 'Patchy disease in both lungs (front view).',
        cells: { breath: [{ t: 'Often decreased; bronchial over dense areas' }], adv: [{ t: 'Crackles on both sides', clip: 'fine-crackles' }],
          perc: [{ t: 'Dull over dense (dependent) areas' }], frem: [{ t: 'Variable' }], voice: [{ t: 'May be increased over dense areas' }], trach: [{ t: 'Midline' }] },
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
    { tag: 'Listen: name it', plan: [TP.ape, TP.hf], fig: QP('fine-crackles'), figCap: 'Recorded over the posterior chest.',
      q: 'Play the sound. What is it?',
      options: ['Fine crackles', 'Coarse crackles', 'Pleural friction rub', 'Rhonchi'], answer: 0,
      why: 'Brief, high, sharp pops in mid to late inspiration, the same in every breath = fine crackles: closed small airways snapping open on inspiration. In heart failure the same sound is heard at both bases: small airways closed by edema. Coarse crackles are lower, longer and early, and run into expiration; a rub grates in both phases; rhonchi are a continuous low tone.' },
    { tag: 'Listen: name it', plan: [TP.asthma, TP.chronic], fig: QP('wheeze-asthma'), figCap: 'Recorded over the chest.',
      q: 'Play the sound heard over both lungs. What is it?',
      options: ['Rhonchi', 'Wheeze', 'Stridor', 'Rub'], answer: 1,
      why: 'A high-pitched, musical, continuous sound = wheeze: air forced through narrowed small airways, as in an asthma attack. Rhonchi are low-pitched; stridor is inspiratory and loudest over the neck; a rub is grating, not musical.' },
    { tag: 'Listen: name it', plan: [TP.airway, TP.emerg], fig: QP('stridor'), figCap: 'Play it, then answer.',
      q: 'A patient is anxious and breathing fast. Play the sound. Which is it?',
      options: ['Wheeze', 'Rhonchi', 'Stridor', 'Bronchial breath sounds'], answer: 2,
      why: 'Loud, harsh, high-pitched sound on inspiration = stridor: upper-airway narrowing. After extubation, think laryngeal edema. Call for help, sit up, give O₂, have airway equipment ready; nebulized epinephrine or steroids per order.' },
    { tag: 'Listen: what it means', plan: [TP.inf, TP.resp], fig: QP('rhonchi'), figCap: 'Recorded over the posterior chest.',
      q: 'Play the sound. What does it MOST likely mean?',
      options: ['Fluid in the alveoli and small airways', 'Secretions in the large airways', 'Swelling of the upper airway', 'Inflamed pleural surfaces'], answer: 1,
      why: 'A low-pitched, snoring continuous sound = rhonchi (low-pitched wheeze): air moving past secretions in large airways. It typically changes after suctioning or coughing: suction, then listen again to evaluate the response.' },
    { tag: 'Listen: name it', plan: [TP.inf, TP.pleural], fig: QP('friction-rub'), figCap: 'Same spot, every breath.',
      q: 'A patient with pneumonia has sharp chest pain on deep breaths. Play the sound. What is it?',
      options: ['Coarse crackles', 'Pericardial friction rub', 'Pleural friction rub', 'Rhonchi'], answer: 2,
      why: 'Rough, creaking, grating bursts at the same moment of inspiration and expiration in every breath = pleural friction rub (inflamed pleura). It follows the breathing, stops when the patient holds their breath, and often comes with sharp pain on deep inspiration. A pericardial rub keeps going with the heartbeat.' },
    { tag: 'Listen: name it', plan: [TP.inf, TP.resp], fig: QP('coarse-crackles'), figCap: 'Play it, then answer.',
      q: 'A patient with pneumonia has a weak cough. Play the sound. What is it?',
      options: ['Fine crackles', 'Coarse crackles', 'Rhonchi', 'Pleural friction rub'], answer: 1,
      why: 'Louder, lower, bubbling pops with each breath = coarse crackles: air bubbling through secretions in larger airways. Help the patient cough and deep-breathe (or suction), then listen again. Fine crackles are tiny, sharp, high clicks; rhonchi are a continuous low tone; a rub grates in both phases and stops with a breath hold.' },
    { tag: 'Percussion', plan: [TP.pleural, TP.assess],
      q: 'Over the right lower posterior chest you tap and get a short thud that is higher than over the left side. What does it MOST likely mean?',
      options: ['Normal lung', 'Fluid or solid under the finger', 'Too much air in the chest', 'A gastric air bubble'], answer: 1,
      why: 'A shorter, higher thud than resonant = dull: fluid or solid under the finger (effusion, consolidation, atelectasis). Normal lung is resonant (long, low); too much air is hyperresonant (louder, lower, booming); a gastric bubble is tympanic (drum-like), under the left lower ribs.' },
    { tag: 'Silent chest', plan: [TP.asthma, TP.emerg],
      q: 'A patient with status asthmaticus had loud wheezes an hour ago. Which new finding is MOST concerning?',
      options: ['Wheezes on both inspiration and expiration', 'A quiet chest with almost no wheeze heard', 'Wheeze louder after the bronchodilator', 'Expiration twice as long as inspiration'], answer: 1,
      why: 'A silent chest means so little air moves that no wheeze is made: impending respiratory failure, especially with fatigue or confusion. A louder wheeze after a bronchodilator can mean more air is moving.' },
    { tag: 'Put it together', plan: [TP.inf, TP.assess],
      q: 'Which set of findings over the right lower lobe BEST fits lobar pneumonia (consolidation)?',
      options: ['Dull percussion, bronchial breath sounds, egophony', 'Hyperresonance, absent sounds, less fremitus', 'Dull percussion, absent breath sounds, less fremitus', 'Resonant percussion, vesicular sounds, no egophony'], answer: 0,
      why: 'Solid lung conducts sound: bronchial breath sounds, egophony, increased fremitus, dull percussion. Absent sounds with less fremitus and dullness fit an effusion; hyperresonance with absent sounds fits a pneumothorax.' }
  ];

  /* ---------- sound credits (rendered after the references, #sound-credits; details come from clips.json) ---------- */
  D.lscredits = {
    title: 'Sound credits',
    intro: 'Every sound on this page comes from one of these two sources: theSimTech Clinical Audio Database (the source does not state how each clip was made; the cystic fibrosis clip is a patient recording contributed by Alda Marques) and SPRSound (children’s patient recordings, CC BY 4.0). None is synthesized. We thank them for sharing their recordings. ICU Training is free, has no ads and is non-commercial: these recordings are used for <b>non-commercial educational use</b> only.',
    items: [
      { clip: 'vesicular', name: 'Vesicular (normal)' }, { clip: 'diminished', name: 'Diminished (demo)' },
      { clip: 'fine-crackles', name: 'Fine crackles' }, { clip: 'coarse-crackles', name: 'Coarse crackles' },
      { clip: 'wheeze-asthma', name: 'Wheeze (asthma)' }, { clip: 'wheeze', name: 'Wheeze, lower-pitched' }, { clip: 'rhonchi', name: 'Rhonchi' },
      { clip: 'stridor', name: 'Stridor' }, { clip: 'friction-rub', name: 'Pleural friction rub' }, { clip: 'crackles-wheeze', name: 'Crackles and wheeze' }
    ],
    norec: '<b>No recordings:</b> bronchovesicular, bronchial (tracheal) and bronchial-in-the-periphery sounds, absent breath sounds and the percussion notes are shown as diagrams and text only.',
    note: 'Processing: trimmed to a few clean breaths, narrow notch filters for mains hum (theSimTech clips that had it), high-pass filtered, faded in and out, loudness-normalized (the crackles-and-wheeze clip also gently peak-limited) and converted to mono MP3 with tools/lungsounds/prepare_real.py. Breathing phases are marked only where they are clear in the recording; the yellow bars are the SPRSound experts’ own event annotations.'
  };

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Bohadana A, Izbicki G, Kraman SS. Fundamentals of lung auscultation. N Engl J Med. 2014;370(8):744-751.',
      'Pasterkamp H, Brand PLP, Everard M, Garcia-Marcos L, Melbye H, Priftis KN. Towards the standardisation of lung sound nomenclature. Eur Respir J. 2016;47(3):724-732.',
      'Sarkar M, Madabhavi I, Niranjan N, Dogra M. Auscultation of the respiratory system. Ann Thorac Med. 2015;10(3):158-168.',
      'Bickley LS, Szilagyi PG, Hoffman RM, Soriano RP. Bates’ Guide to Physical Examination and History Taking. 13th ed. Philadelphia, PA: Wolters Kluwer; 2021. (Edition consulted; a 14th edition, edited by Soriano RP, Szilagyi PG and Hoffman RM, was published in 2025.)',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on or after November 12, 2025.',
      'theSimTech Clinical Audio Database: lung sounds. Healthcare Simulation Institute / Healthcare Simulation Middle East. Accessed December 19, 2026. https://www.thesimtech.org/av-stimuli/audio/',
      'Zhang Q, et al. SPRSound: Open-Source SJTU Paediatric Respiratory Sound Database. IEEE Trans Biomed Circuits Syst. 2022;16(5):867-881. Dataset: https://github.com/SJTU-YONGFU-RESEARCH-GRP/SPRSound (CC BY 4.0). Accessed December 19, 2026.'
    ],
    note: 'Sound names follow the European Respiratory Society task force (Pasterkamp 2016): fine and coarse crackles, wheeze, rhonchus (= low-pitched wheeze), stridor, pleural friction rub. "Rales" and "rhonchi" are still common at the bedside. The sounds on this page come from theSimTech Clinical Audio Database (free for non-commercial use; this site is free and non-commercial; the source does not state how each clip was made, and the cystic fibrosis clip is a patient recording contributed by Alda Marques) and SPRSound (patient recordings of children aged 1 month to 18 years, CC BY 4.0), trimmed, filtered, loudness-normalized and converted to MP3 (see Sound credits). Bronchial and bronchovesicular sounds and percussion notes are described, not played. Recordings vary; real patients vary.',
    disclaimer: 'For education only. Recorded sounds used for teaching; fictional patients. Always follow provider orders, your institution\'s protocols and product labels.'
  };

  window.SHOCK_DATA = D;
})();
