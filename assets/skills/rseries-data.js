/*
 * ZOLL R Series practice model: words, rhythms and six scenarios for RSeriesUI (assets/skills/rseries.js). Load after defib-data.js.
 * The idea of a touchable panel comes from the author's own MERT Quick Study page. Panel, wording and patients were made new for this site.
 *
 * SOURCES  (read through a text reader Dec 25, 2026; facts only, in our words)
 *  [YA]  R Series ALS Operator's Guide 9650-0912-01 Rev. YA, May 2023 (zoll.com), chapters 1-2: panel parts, softkeys under the screen, 60 or 120 s auto-disarm (hospital setting),
 *        disarm by DISARM softkey, by changing energy or by leaving DEFIB, 200 J top, Code Readiness sign, stopping pacing abruptly can cause standstill.
 *  [05R] R Series ALS Operator's Guide 9650-0912-05 Rev. R, Sept 2023, chapter 3: 120 / 150 / 200 J, ENERGY INCREMENTED after shocks 1 and 2, a manual change stops that, Report Data becomes DISARM,
 *        press and hold SHOCK, DEFIB XXXJ SEL. / READY / DELIVERED, CHECK PADS and POOR PAD CONTACT block the shock, energy change drops the charge.
 *  [N]   9650-0912-01 Rev. N, chapter 5 (sync: marker over each R wave, LEAD and SIZE if not consistent, leaves sync after each shock unless configured, an energy change does NOT leave sync,
 *        after the time-out it stays in sync, REMOVE SYNC) and chapter 8 (pacing: output 0 mA at start, 2 mA and 2 ppm steps, rate 10-20 above own, wide QRS and big T = capture,
 *        femoral or right brachial / radial pulse only, about 10% above threshold, usual threshold 40-80 mA, 4:1, lead II or P3 chosen in PACER).
 *  [Q]   Quick Reference Guide 9650-1001-01 Rev. G, 2016: order of steps. [S] spec sheet: energy steps 1-10, 15, 20, 30, 50, 75, 100, 120, 150, 200 J; 30-180 ppm; 0-140 mA; charge under 7 s.
 *  Advisory chapter: the unit does not drop a charge by itself when the rhythm turns non-shockable; ANALYZE needs the pads as lead and does not warn of asystole.
 *  Energies for each patient: AHA 2025 (AF at least 200 J, regular narrow 100 J, monomorphic VT 100 J; VF = maker's dose). See defib-data.js.
 *  NOT in the guides, so made up and said so on the page: what pressing Sync does to a charge that is already loaded, capture at 62 mA, the hospital's softkey order, the short charge and analysis times.
 */
(function () {
  'use strict';
  var D = window.SHOCK_DATA; if (!D) return;
  function pulse(bp, hr, x) { return [['Pulse', hr + '', 1], ['BP', bp, 1]].concat(x || []); }
  var NONE = [['Pulse', 'none', 1], ['Breathing', 'none', 1], ['BP', 'none', 1]];
  function good(hr, bp) { return [['Pulse', hr + ' strong'], ['BP', bp], ['Mind', 'waking up']]; }
  function touch(e, api) { if (e.t === 'touch') { api.miss('clear'); return true; } }
  var G = {
    clear: { id: 'clear', text: 'Called “Clear” and looked before each shock', why: 'One hand on the bed rail is enough to get hurt.' },
    back: { id: 'back', text: 'Straight back on the chest after the shock', why: 'A freshly shocked heart pumps badly, even when the screen looks nice.' }
  };

  D.rsunit = {
    intro: 'A practice model you can touch. It <b>answers the way ZOLL’s guides describe</b>: the same controls, the same steps, the same screen words. Play first, then take a patient.',
    credit: '<b>Credit:</b> the ZOLL R Series is made by ZOLL Medical Corporation. ZOLL and R Series are its trademarks. This practice model was drawn for ICU Training. <b>It is not made, reviewed or endorsed by ZOLL.</b> How it behaves comes from ZOLL’s guides, listed under References.',
    limits: 'Simplified: your unit’s layout, softkeys and settings may differ, and your hospital sets many of them. Charging and analysis are sped up. The guides don’t say what happens to a loaded charge when you press Sync, so this model drops it and asks you to charge again. The pacing currents are made up. <b>Practice here, then find each control on your own unit.</b>',
    info: {
      OFF: ['Mode Selector: OFF', 'Off. Pacing and shocks stop.', 'after the event.'],
      MONITOR: ['Mode Selector: MONITOR', 'Shows the rhythm. It can’t shock or pace here.', 'watching, and trips with pads on.'],
      DEFIB: ['Mode Selector: DEFIB (step 1)', 'Shock, sync and ANALYZE live here. It starts at <b>120 J</b>, unless your hospital set another first dose.', 'any shock, timed or not.'],
      PACER: ['Mode Selector: PACER', 'Wakes up OUTPUT and RATE. Output starts at <b>0 mA</b>, so nothing happens yet.', 'too slow, crashing, atropine did not help.'],
      e: ['ENERGY SELECT', 'Up or down one step, 1 to <b>200 J</b>. Change it after charging and the charge drops. Change it by hand and it stops stepping up by itself.', 'a sync shock, or a dose the doctor names.'],
      charge: ['CHARGE (step 2)', 'Loads the shock. The top line goes from <b>SEL.</b> to <b>READY</b>, a tone sounds and SHOCK lights up.', 'while the hands are still on the chest.'],
      analyze: ['ANALYZE', 'Reads the rhythm through the pads in 6 to 12 seconds. Hands off meanwhile. It does <b>not</b> warn of a flat line.', 'you are not sure the rhythm needs a shock.'],
      lead: ['LEAD', 'Changes where the picture comes from: PADS, I, II, III and more.', 'sync markers are missing, or ANALYZE needs PADS.'],
      size: ['SIZE', 'Makes the picture bigger, x0.5 to x3. The heart does not change.', 'a flat line that may be fine VF.'],
      alarm: ['ALARM SUSPEND', 'Turns alarms off and on.', 'a loud code. Turn them back on once there is a pulse.'],
      rec: ['RECORDER', 'Starts and stops the paper strip.', 'before and after a shock, and when pacing catches.'],
      m: ['PACER OUTPUT', 'How hard each spike pushes, <b>2 mA</b> a step. Keep your finger on it to go faster. Most hearts catch at 40 to 80.', 'after the rate is set.'],
      r: ['PACER RATE', 'Beats a minute, <b>2</b> a step. The guide starts 10 to 20 above the patient’s own rate. Order or protocol wins.', 'first, before the current.'],
      four1: ['4:1', 'Hold it: only one spike in four comes through, so you see <b>the heart’s own rhythm</b>. Let go and pacing is back.', 'someone asks what is underneath.'],
      Options: ['Options softkey', 'Screen and trace settings.', 'setting up, not in a code.'],
      Param: ['Param softkey', 'Settings for SpO₂, BP cuff and CO₂.', 'the patient has a pulse and you have a minute.'],
      'Code Marker': ['Code Marker softkey', 'Shows a list such as CPR or epinephrine. One press stamps it with the time.', 'you want the record to match the code sheet.'],
      'Report Data': ['Report Data softkey', 'The event record, for print or transfer. Once you charge, <b>this same key becomes DISARM</b>.', 'after the event.'],
      Alarms: ['Alarms softkey', 'Sets alarm limits.', 'after the pulse is back.'],
      'Sync On/Off': ['Sync On/Off softkey', 'Times the shock to the R wave. The top line says <b>SYNC</b> and a marker sits above every beat.', 'there is a pulse and the beats look alike. Off for VF.'],
      'Async Pacing': ['Async Pacing softkey', 'Paces without looking at the patient’s own beats.', 'only in an emergency when no ECG signal is possible.'],
      cpr: ['Back on the chest', 'Compressions for 2 minutes.'], groin: ['Groin pulse', 'The guide’s choice while pacing. The right arm is fine too.'], neck: ['Neck pulse', 'Fine in an arrest. While pacing, the neck muscles jump and fool you.'],
      pads: ['Check the pads', 'Flat, dry skin, no air, no lifted edge.'], cable: ['Check the cable', 'Pads to cable, cable to unit. Push until it clicks.']
    },
    rhythms: [
      { id: 'nsr', label: 'Normal', rate: 78, pulse: 1, text: '<b>Normal rhythm, pulse.</b> A good one to look around with.' },
      { id: 'vfib', label: 'VF', rate: null, pulse: 0, text: '<b>VF, no pulse.</b> Follow the numbers on the panel: 1, 2, 3.' },
      { id: 'afib', label: 'Fast AF', rate: 160, pulse: 1, text: '<b>Fast AF with a pulse.</b> Try Sync On/Off and watch the top line.' },
      { id: 'vtm', label: 'VT with a pulse', rate: 170, pulse: 1, text: '<b>Steady wide VT with a pulse.</b> SYNC first. See what happens to SYNC after the shock.' },
      { id: 'chb3', label: 'Heart block, 34', rate: 34, pulse: 1, own: 1, text: '<b>Too slow.</b> Turn to PACER, set the rate, then raise the output until every spike makes a wide beat.' },
      { id: 'asystole', label: 'Flat line', rate: null, pulse: 0, text: '<b>Flat line.</b> Try ANALYZE (set LEAD to PADS) and see what it does not tell you.' }
    ],

    scenarios: [
      /* 1 */
      { id: 'vf', label: 'The second shock', sub: 'VF arrest', who: '<b>Mr. V, 58.</b> One hour after a stent he goes silent. No pulse. A colleague is compressing. Pads are on.', order: '“You have the machine. Shock as soon as you can.”',
        start: { mode: 'OFF', r: 'vfib', hr: null, arrest: true, cpr: true, free60: true, lead: 0 }, vit: NONE,
        goals: [
          { id: 'chest', text: 'Kept the hands on the chest while it charged', why: 'Charging takes seconds. Those are seconds of blood flow.' },
          { id: 'nosync', text: 'Left SYNC off', why: 'VF has no R wave. In SYNC the unit would wait and never fire.' }, G.clear, G.back,
          { id: 'pulse', text: 'Felt for a pulse when the rhythm changed', why: 'Regular beats on the screen can still be PEA. Only your fingers know.' },
          { id: 'drop', text: 'Dropped the charge instead of shocking', why: 'The unit <b>does not</b> drop it by itself when the rhythm gets better. Press DISARM, the key that was Report Data.' }],
        fact: 'After the first shock it stepped up to <b>150 J by itself</b> and said ENERGY INCREMENTED. If you change the energy by hand, it stops doing that.',
        can: function (a, s, api) { if (s.ph === 3 && a === 'charge') return 'Look at the screen. Is this still VF?'; if (s.ph === 1 && a !== 'cpr' && a !== 'rec') { api.miss('back'); return '<b>Hands first.</b> Every second off the chest counts, whatever the screen shows.'; } },
        on: function (e, s, api) {
          if (touch(e, api)) return;
          if (e.t === 'early') { api.miss('chest'); return; }
          if (e.t === 'mode' && e.a === 'DEFIB') api.say('normal', '<b>DEFIB 120J SEL.</b> SEL. means chosen, not charged.');
          else if (e.t === 'mode') api.say('info', 'That mode can’t shock.');
          else if (e.t === 'sync' && s.sync) { api.miss('nosync'); api.say('severe', 'SYNC needs an R wave. <b>VF has none.</b> Turn it off again.'); }
          else if (e.t === 'charge') { if (s.cpr) { api.ok('chest'); api.say('normal', '<b>“Charging. Stay on the chest.”</b>'); } else api.miss('chest'); }
          else if (e.t === 'ready' && s.ph === 2) { api.say('normal', '<b>150 J ready</b>, and the 2 minutes are up.'); api.wait('Pause for the rhythm check', function () { s.ph = 3; s.cpr = false; s.r = 'nsr'; s.hr = 88; s.vit = [['Pulse', '?', 1], ['ETCO₂', '41'], ['BP', '?', 1]]; api.log('Rhythm check: regular beats'); api.say('info', 'The screen changed. The unit still says <b>READY</b>, and SHOCK is still lit. Everyone looks at you.'); }); }
          else if (e.t === 'ready') api.say('normal', '<b>READY.</b> SHOCK is lit. What comes before you press?');
          else if (e.t === 'hand' && e.a === 'clear') { if (s.ph === 3) api.say('info', 'Everyone steps back. But is this a rhythm to shock?'); else { api.say('normal', '<b>“Clear!”</b> Head to toe, oxygen away. Now press and hold.'); } }
          else if (e.t === 'shock' && s.ph === 3) { api.miss('drop'); api.harm('<b>That was a beating heart.</b> The shock hit a good rhythm and threw it back into VF.'); }
          else if (e.t === 'shock') { api.ok('clear'); if (e.J < 120) { s.r = 'vfib'; api.say('severe', 'Too little for VF. The first dose on this unit is <b>120 J</b>.'); } else api.say('info', '<b>Shock 1 is in. Still VF</b> on the screen. What now?'); api.ok('nosync'); s.ph = 1; }
          else if (e.t === 'silent') { if (e.a === 'vf') api.miss('nosync'); }
          else if (e.t === 'hand' && e.a === 'cpr' && s.ph === 1) { api.ok('back'); s.ph = 1.5; api.say('normal', '<b>Hands back at once.</b> Epinephrine is being drawn up.'); api.wait('Almost 2 minutes later', function () { s.ph = 2; s.energy = 150; s.msg = ''; api.log('Almost 2 minutes of compressions'); api.say('info', 'Ten seconds to the rhythm check. <b>Get ready so the pause stays short.</b>'); }); }
          else if (e.t === 'dropped' && s.ph === 3) { api.ok('drop'); api.say('normal', '<b>“Disarmed.”</b> The top line says SEL. again.'); }
          else if (e.t === 'hand' && s.ph === 3 && (e.a === 'groin' || e.a === 'neck')) { api.ok('pulse'); s.arrest = false; s.vit = good(88, '102/60'); api.say('normal', '<b>Strong pulse, 88.</b>' + (s.charged ? ' And the unit is still loaded.' : '')); }
          else if (e.t === 'hand' && s.ph === 3 && e.a === 'cpr') { api.miss('pulse'); api.say('info', 'Fair, if you had checked. Feel for a pulse first: ETCO₂ jumped to 41.'); s.cpr = false; }
          else if (e.t === 'hand') api.say('info', e.a === 'pads' ? 'Flat and dry.' : e.a === 'cable' ? 'Clicked in.' : 'No pulse. Don’t stop compressions to look for one.');
          if (s.ph === 3 && !s.charged && !s.arrest) { api.ok('drop'); api.end(); }
        },
        hint: function (s) { return s.ph === 3 ? s.arrest ? ['Regular beats. Is there a pulse?', ['groin']] : ['No shock needed. Drop the charge with DISARM, the fourth key under the screen.', ['k3']] : s.ph === 1 ? ['Compressions, at once.', ['cpr']] : s.mode !== 'DEFIB' ? ['Step 1: turn to DEFIB.', ['DEFIB']] : s.sync ? ['SYNC off.', ['k5']] : !s.charged ? ['Step 2: CHARGE, hands stay on.', ['charge']] : !s.clear ? ['Your voice first.', ['clear']] : ['Step 3: press and hold SHOCK.', ['shock']]; } },

      /* 2 */
      { id: 'af', label: 'Missing markers', sub: 'fast AF, sync', who: '<b>Ms. W, 70.</b> Fast AF three days after heart surgery. Gray and confused. Pads and ECG stickers are on. Lightly sedated.', order: '“Synchronized, 200 joules.”',
        start: { mode: 'DEFIB', r: 'afib', hr: 160, lead: 0, poor: [0] }, vit: pulse('74/46', '162 weak', [['Mind', 'confused', 1]]),
        goals: [
          { id: 'dose', text: 'Set 200 J', why: 'AF starts at 200 J in the 2025 AHA guidelines. On this unit that is also <b>the top</b>.' },
          { id: 'marks', text: 'Saw the missing markers and fixed them before charging', why: 'No marker on a beat means the unit did not see that R wave. Change LEAD or SIZE until <b>every</b> beat has one.' }, G.clear,
          { id: 'path', text: 'Checked the pads after the failed shock', why: 'You can’t go above 200 J. What you can improve is <b>the path</b>: flat pads, right spots.' },
          { id: 'resync', text: 'Turned SYNC back on for the second shock', why: 'It leaves SYNC after every shock, unless your hospital set it to stay.' }],
        fact: 'Changing the energy does <b>not</b> switch SYNC off. A shock does, and so does turning the Mode Selector.',
        can: function (a, s, api) {
          if (a === 'charge' && s.energy !== 200) { api.miss('dose'); return 'The order was <b>200 J</b>. The top line says ' + s.energy + '.'; }
          if (a === 'charge' && s.sync && s.lead === 0) { api.miss('marks'); return '<b>Look at the strip again.</b> Is there a marker above every beat?'; }
        },
        on: function (e, s, api) {
          if (touch(e, api)) return;
          if (e.t === 'energy' && e.top) { api.say('info', '<b>200 J is the top.</b> More energy is not an option here. What else can you make better?'); }
          else if (e.t === 'energy') { if (s.energy === 200) { api.ok('dose'); api.say('normal', '<b>200 J.</b> Straight to the top of this unit.'); } else api.say('info', s.energy + ' J. The order is 200.'); }
          else if (e.t === 'sync') { if (!s.sync) api.say('severe', 'SYNC is off now. She has a pulse.'); else { if (s.ph) api.ok('resync'); if (s.lead === 0) api.say('info', '<b>SYNC is on.</b> Now read the markers, beat by beat.'); else api.say('normal', '<b>SYNC is on</b>, with a marker on every beat.'); } }
          else if (e.t === 'lead') { if (s.lead === 0) api.say('info', 'PADS: small beats, some without a marker.'); else { if (s.sync) api.ok('marks'); api.say('normal', '<b>Tall, clean R waves.</b>' + (s.sync ? ' Every beat has its marker.' : ' SYNC will find these.')); } }
          else if (e.t === 'size') api.say('info', 'Bigger helps a little. A cleaner <b>lead</b> helps more.');
          else if (e.t === 'ready') api.say(s.sync ? 'normal' : 'info', s.sync ? '<b>SYNC 200J READY.</b>' : 'Ready. <b>Read the first word</b> on the top line.');
          else if (e.t === 'hand' && e.a === 'clear') api.say('normal', '<b>“Clear!”</b> Read the top line once more, then press and hold.');
          else if (e.t === 'shock' && !e.sync) { api.miss(s.ph ? 'resync' : 'marks'); api.harm('<b>SYNC was off.</b> The shock landed on a T wave and she is in VF.'); }
          else if (e.t === 'shock') {
            api.ok('clear'); api.ok('marks'); if (s.path) { api.ok('resync'); s.r = 'nsr'; s.hr = 86; s.vit = good(86, '108/62'); api.end(); return; }
            if (s.ph) api.miss('path'); s.ph++; api.say('info', s.ph > 1 ? 'Still AF. Same energy, same pads, same result. <b>What have you not checked?</b>' : '<b>Still in AF, 160.</b> The team lead says: “Again, and higher.”');
          }
          else if (e.t === 'hand' && e.a === 'pads') { if (s.ph) { s.path = 1; api.ok('path'); api.say('normal', '<b>The side pad sits too far forward and one edge has lifted.</b> You place a new one below the armpit, rolled flat.'); } else api.say('info', 'They look fine from here. Keep them in mind if the shock fails.'); }
          else if (e.t === 'hand') api.say('info', e.a === 'cable' ? 'Clicked in.' : 'Fast, weak and uneven.');
          else if (e.t === 'analyze' && e.a !== 'sync') api.say('info', 'ANALYZE looks for arrest rhythms. It is no help in AF.');
          else if (e.t === 'mode' && e.a !== 'DEFIB') api.say('info', 'You need DEFIB for this, also for a timed shock.');
          else if (e.t === 'dropped') api.say('info', 'The charge is gone. Look at the top line before you go on.');
        },
        hint: function (s) { return s.mode !== 'DEFIB' ? ['Sync shocks live in DEFIB.', ['DEFIB']] : s.ph && !s.path ? ['It failed at the top energy. Look at the path.', ['pads']] : s.energy !== 200 ? ['Energy up to 200.', ['eup']] : !s.sync ? ['SYNC on: the last key under the screen.', ['k5']] : s.lead === 0 ? ['Some beats have no marker. Change the lead.', ['lead']] : !s.charged ? ['Charge.', ['charge']] : !s.clear ? ['Voice and eyes.', ['clear']] : ['Press and hold.', ['shock']]; } },

      /* 3 */
      { id: 'svt', label: 'The long pause', sub: 'SVT, sync', who: '<b>Mr. D, 44.</b> Narrow and regular at 190, chest pain, gray. Two doses of adenosine did nothing. Sedation is in.', order: '“Synchronized, 100 joules.”',
        start: { mode: 'DEFIB', r: 'svt', hr: 190, lead: 2, free60: true }, vit: pulse('78/50', '190 weak', [['Chest pain', '8 of 10', 1]]),
        goals: [
          { id: 'dose', text: 'Set 100 J', why: 'Regular and narrow starts at 100 J in the 2025 AHA guidelines. On this unit that is one step down from 120.' },
          { id: 'sync', text: 'SYNC on before charging', why: 'He has a pulse. The shock must land on the R wave.' },
          { id: 'wait', text: 'Waited for the hands on his face', why: 'A charged unit does not make anyone safe. People do.' },
          { id: 'read', text: 'Noticed that the charge was gone', why: 'After 60 seconds (120 in some hospitals) it drops by itself. The top line goes back from READY to <b>SEL.</b>' },
          { id: 'stay', text: 'Left SYNC alone after the time-out', why: 'A time-out does <b>not</b> switch SYNC off. A shock does. Press the key out of habit now and you turn it <b>off</b>.' }, G.clear],
        fact: 'The last 10 seconds before the charge drops, the ready tone turns into beeps. If you hear beeping, <b>look at the top line</b>.',
        can: function (a, s, api) {
          if (a === 'charge' && s.energy !== 100) { api.miss('dose'); return 'The order was <b>100 J</b>. The top line says ' + s.energy + '.'; }
          if (a === 'charge' && !s.sync) { api.miss(s.ph ? 'stay' : 'sync'); return '<b>Read the first word</b> on the top line. He has a pulse.'; }
        },
        on: function (e, s, api) {
          if (e.t === 'silent' && s.ph === 2) { api.miss('read'); return; }
          if (touch(e, api)) return;
          if (e.t === 'energy') { if (s.energy === 100) { api.ok('dose'); api.say('normal', '<b>100 J.</b>'); } else api.say('info', s.energy + ' J. The order is 100.'); }
          else if (e.t === 'sync') { if (s.sync) { if (!s.ph) api.ok('sync'); api.say('normal', '<b>SYNC is on.</b> A marker on every beat.'); } else { if (s.ph === 2) api.miss('stay'); api.say('severe', s.ph === 2 ? '<b>You just switched SYNC off.</b> It was still on: a time-out does not end it.' : 'SYNC is off now.'); } }
          else if (e.t === 'ready' && !s.ph) { s.ph = 1; api.say('info', '<b>SYNC 100J READY.</b> The anesthetist: “Wait! He stopped breathing well. Give me a minute.” Both hands are on his face.'); api.wait('Wait until the airway is safe', function () { api.ok('wait'); s.ph = 2; s.charged = false; s.clear = false; s.msg = ''; api.log('70 seconds later: charge dropped by itself'); api.say('info', '70 seconds later: <b>“Airway is good. Go!”</b> Everyone looks at you.'); }); }
          else if (e.t === 'charge' && s.ph === 2) { api.ok('read'); api.ok('stay'); }
          else if (e.t === 'ready') api.say('normal', '<b>SYNC 100J READY</b>, again.');
          else if (e.t === 'hand' && e.a === 'clear') { if (s.ph === 2 && !s.charged) { api.miss('read'); api.say('info', 'Everyone steps back. <b>Read the top line</b> before you press.'); } else api.say('normal', '<b>“Clear!”</b> The anesthetist too. Press and hold.'); }
          else if (e.t === 'shock' && !e.sync) { api.miss('stay'); api.harm('<b>SYNC was off.</b> The shock landed on a T wave and he is in VF.'); }
          else if (e.t === 'shock') { api.ok('clear'); s.r = 'nsr'; s.hr = 92; s.vit = good(92, '116/70'); api.end(); }
          else if (e.t === 'hand') api.say('info', e.a === 'pads' ? 'Flat and dry.' : e.a === 'cable' ? 'Clicked in.' : 'Very fast and thin.');
          else if (e.t === 'dropped') api.say('info', 'The charge is gone. Read the top line.');
          else if (e.t === 'analyze' && e.a !== 'sync') api.say('info', 'ANALYZE looks for arrest rhythms. It is no help here.');
          else if (e.t === 'mode' && e.a !== 'DEFIB') api.say('info', 'You need DEFIB, also for a timed shock.');
        },
        hint: function (s) { return s.mode !== 'DEFIB' ? ['Back to DEFIB.', ['DEFIB']] : s.energy !== 100 ? ['One step down.', ['edn']] : !s.sync ? ['SYNC on: the last key under the screen.', ['k5']] : !s.charged ? [s.ph === 2 ? 'It says SEL., not READY. SYNC is still on.' : 'Charge.', ['charge']] : !s.clear ? ['Voice and eyes.', ['clear']] : ['Press and hold.', ['shock']]; } },

      /* 4 */
      { id: 'vt', label: 'She loses her pulse', sub: 'VT, then what?', who: '<b>Mrs. F, 63.</b> Steady wide VT at 176. Awake and sweating. Sedation is going in.', order: '“Synchronized, 100 joules.” The colleague before you has set <b>SYNC and 100 J</b>.',
        start: { mode: 'DEFIB', r: 'vtm', hr: 176, energy: 100, manual: true, sync: true, lead: 2, free60: true }, vit: pulse('82/50', '176 weak', [['Mind', 'awake']]),
        goals: [
          { id: 'nosync', text: 'Turned SYNC off when she lost her pulse', why: 'VF has no R wave. You can hold SHOCK as long as you like and nothing comes.' },
          { id: 'dose', text: 'At least 120 J for VF', why: 'It still stood at 100 J from the timed shock. ZOLL’s first adult dose for VF is <b>120 J</b>. After a change by hand, the unit does not fix that for you.' },
          { id: 'chest', text: 'Compressions while it charged again', why: 'New energy, new charge. Fill those seconds with blood flow.' }, G.clear, G.back],
        fact: 'One patient, two different shocks. <b>Pulse gone? Read the whole top line again</b>: SYNC or DEFIB, how many joules, SEL. or READY.',
        can: function (a, s, api) { if (s.ph && s.ph < 3 && a === 'charge' && !s.cpr) { api.miss('chest'); return 'Nobody is on the chest. <b>Compressions first</b>, then charge.'; } },
        on: function (e, s, api) {
          if (touch(e, api)) return;
          if (e.t === 'early') { api.miss('chest'); return; }
          if (!s.ph) {
            if (e.t === 'ready') { s.ph = 1; s.r = 'vfib'; s.hr = null; s.arrest = true; s.vit = NONE; api.log('She goes limp. The rhythm changes.'); api.say('severe', '<b>She goes limp.</b> Look at the screen. The unit is charged and the button is lit.'); }
            else if (e.t === 'charge') api.say('normal', 'Charging: SYNC, 100 J, a marker on every beat.');
            else if (e.t === 'sync' || e.t === 'energy') api.say('info', 'It was set as ordered: <b>SYNC 100J</b>. Set it back, then charge.');
            else if (e.t === 'hand') api.say('info', e.a === 'clear' ? 'Good habit. Charge first.' : 'Fine so far. She still has a weak pulse.');
            return;
          }
          if (e.t === 'silent' && e.a === 'vf') { api.miss('nosync'); return; }
          if (e.t === 'hand' && e.a === 'cpr') { if (s.ph === 3) { api.ok('back'); api.end(); } else api.say('normal', '<b>Compressions are running.</b> Now make the machine right for VF.'); }
          else if (e.t === 'sync') { if (s.sync) api.say('severe', 'SYNC is on. VF has nothing to mark.'); else api.say('normal', '<b>DEFIB, not SYNC.</b> And how many joules?'); }
          else if (e.t === 'energy' && !e.top) api.say('info', '<b>' + s.energy + ' J.</b>' + (e.was ? ' The old charge is gone.' : '') + (s.sync ? ' The first word still says SYNC.' : ''));
          else if (e.t === 'charge') { if (s.cpr) api.ok('chest'); }
          else if (e.t === 'ready') api.say(s.sync || s.energy < 120 ? 'info' : 'normal', s.sync || s.energy < 120 ? 'Ready. Read the <b>whole</b> top line before you go on.' : '<b>DEFIB ' + s.energy + 'J READY.</b>');
          else if (e.t === 'hand' && e.a === 'clear') api.say('normal', '<b>“Clear!”</b> Press and hold.');
          else if (e.t === 'hand') api.say('info', e.a === 'pads' || e.a === 'cable' ? 'Fine. That is not it.' : 'No pulse. Get someone on the chest.');
          else if (e.t === 'shock') {
            api.ok('clear'); api.ok('nosync');
            if (e.J < 120) { api.miss('dose'); s.ph = 2; api.say('severe', '<b>Still VF.</b> That was only ' + e.J + ' J. Compressions, then a proper dose.'); }
            else { api.ok('dose'); s.ph = 3; s.r = 'nsr'; s.hr = 96; api.say('info', '<b>The screen looks good.</b> What do your hands do?'); }
          }
          if (s.ph === 3 && e.t !== 'shock' && e.a !== 'cpr') { api.miss('back'); api.say('severe', '<b>Hands first.</b> Two minutes on the chest, then look.'); }
        },
        hint: function (s) { return !s.ph ? ['It is set. Charge.', ['charge']] : s.ph === 3 ? ['Back on the chest.', ['cpr']] : !s.cpr && !s.charged ? ['Compressions first.', ['cpr']] : s.sync ? ['VF: SYNC off.', ['k5']] : s.energy < 120 ? ['120 J or more.', ['eup']] : !s.charged ? ['Charge again.', ['charge']] : !s.clear ? ['Your voice.', ['clear']] : ['Press and hold.', ['shock']]; } },

      /* 5 */
      { id: 'pads', label: 'No shock comes out', sub: 'VF, wet skin', who: '<b>Mr. L, 66.</b> VF in the dialysis chair, soaked in sweat. Compressions are running. ECG stickers and pads are on.', order: '“Shock him! Why does it not go?”',
        start: { mode: 'DEFIB', r: 'vfib', hr: null, arrest: true, cpr: true, contact: false, lead: 2, free60: true }, vit: NONE,
        goals: [
          { id: 'read', text: 'Read the message before trying to shock', why: '<b>CHECK PADS / POOR PAD CONTACT</b> means no shock will come out, however often you press.' },
          { id: 'cause', text: 'Fixed the contact instead of adding joules', why: 'More energy can’t get through a pad that does not touch.' },
          { id: 'chest', text: 'Kept compressions going during the repair', why: 'A side pad can be changed while someone compresses.' }, G.clear, G.back],
        fact: 'The screen shows VF because it reads the <b>ECG stickers</b> (lead II). A clean picture does not prove that the pads touch.',
        can: function (a, s, api) {
          if (a === 'clear' && !s.contact) { api.miss('chest'); return 'Hands off now would only cost time: <b>the message says no shock can come out.</b>'; }
          if (a === 'eup' && !s.contact) { api.miss('cause'); return 'It is not the energy. <b>Read the yellow and red line</b> on the screen.'; }
        },
        on: function (e, s, api) {
          if (touch(e, api)) return;
          if (e.t === 'early') { api.miss('chest'); return; }
          if (e.t === 'charge' && !s.contact) { api.miss('read'); api.say('info', 'It charges. But look at the message in the middle.'); }
          else if (e.t === 'ready') api.say(s.contact ? 'normal' : 'info', s.contact ? '<b>READY</b>, and no pads message.' : 'READY, and still the pads message. It will not come out.');
          else if (e.t === 'blocked') api.miss('read');
          else if (e.t === 'hand' && e.a === 'cable') api.say('info', '<b>Clicked in at both ends.</b> Ten seconds well spent. It is something else.');
          else if (e.t === 'hand' && e.a === 'pads') {
            if (s.contact) { api.say('info', 'Flat and dry now.'); return; }
            s.contact = true; api.ok('read'); api.ok('cause'); if (s.cpr) api.ok('chest'); api.say('normal', '<b>The side pad has slid off wet skin.</b> You dry him and roll on a new pad while your colleague compresses. The message is gone.');
          }
          else if (e.t === 'hand' && e.a === 'clear') api.say('normal', '<b>“Clear!”</b> Press and hold.');
          else if (e.t === 'hand' && e.a === 'cpr') { if (s.ph) { api.ok('back'); api.end(); } }
          else if (e.t === 'sync' && s.sync) api.say('severe', 'No SYNC in VF. Turn it off.');
          else if (e.t === 'lead') api.say('info', s.lead === 0 && !s.contact ? 'PADS: <b>a flat line.</b> The pads see nothing. That is a clue.' : 'VF.');
          else if (e.t === 'shock') { api.ok('clear'); s.ph = 1; s.r = 'nsr'; s.hr = 90; api.say('info', '<b>It came out, and the rhythm changed.</b> Your hands?'); return; }
          else if (e.t === 'hand') api.say('info', 'No pulse. Leave the compressions running.');
          if (s.ph && e.a !== 'cpr') { api.miss('back'); api.say('severe', '<b>Hands first.</b> Two minutes on the chest, then look.'); }
        },
        hint: function (s) { return s.ph ? ['Back on the chest.', ['cpr']] : s.sync ? ['SYNC off.', ['k5']] : !s.contact ? ['The message names the part.', ['pads', 'cable']] : !s.charged ? ['Charge.', ['charge']] : !s.clear ? ['Your voice.', ['clear']] : ['Press and hold.', ['shock']]; } },

      /* 6 */
      { id: 'pace', label: 'Is it really pacing?', sub: 'heart block', who: '<b>Mrs. S, 79.</b> Complete heart block after a heart attack. Cold and drowsy. Atropine twice, no change. Pads front and back, ECG stickers on.', order: '“Pace her at 80.” Pain medicine is on its way.',
        start: { mode: 'MONITOR', r: 'chb3', hr: 34, own: true, lead: 2, thr: 62 }, vit: pulse('70/38', '34', [['Skin', 'cold', 1]]),
        goals: [
          { id: 'rate', text: 'Rate first, then current', why: 'Turn the current up at the wrong rate and every painful spike is a wasted one.' },
          { id: 'cap', text: 'Went on until every spike made a wide beat, plus about 10%', why: 'She caught at 62 mA. The margin keeps her from losing it when something small changes.' },
          { id: 'groin', text: 'Proved it with a pulse in the groin', why: 'The guide allows the groin or the <b>right</b> arm. The neck muscles jump with each spike, pulse or not.' },
          { id: 'peek', text: 'Used 4:1 to look underneath', why: 'Turning the pacer off to look can leave her with <b>no beat at all</b>.' },
          { id: 'lost', text: 'Caught the lost beats after the turn, and proved it again', why: 'Moving a patient moves the pads. Look and feel again after every turn.' }],
        fact: 'The guide’s own starting rate is 10 to 20 above the patient’s own. <b>Your order or protocol wins</b>, here 80.',
        can: function (a, s, api) {
          if (/^m(up|dn)$/.test(a) && s.mode === 'PACER' && s.rate !== 80 && !s.ph) { api.miss('rate'); return '<b>Rate first.</b> The order is 80. It says ' + s.rate + '.'; }
          if (s.ma > 0 && (a === 'OFF' || a === 'MONITOR' || a === 'DEFIB')) { api.miss('peek'); return '<b>Stop.</b> Leave PACER and her pacing stops with it. She may have no beat of her own left.'; }
        },
        on: function (e, s, api) {
          var cap = s.ma >= s.thr, safe = s.ma >= Math.round(s.thr * 1.08);
          if (e.t === 'mode') api.say(e.a === 'PACER' ? 'normal' : 'info', e.a === 'PACER' ? '<b>PACE 0 mA.</b> Nothing happens yet. The rate stands at ' + s.rate + '.' : 'That mode can’t pace.');
          else if (e.t === 'pace') {
            if (e.a[0] === 'r') { if (s.rate === 80) { api.ok('rate'); api.say('normal', '<b>80 a minute.</b> Now the current. Keep your finger on the button.'); } else if (s.ph) api.say('info', 'The order is 80.'); return; }
            if (s.ph === 2) api.say('info', cap ? safe ? '<b>Wide beats again, with a margin.</b> Are you sure?' : 'It caught again. A little more.' : 'Spikes, but nothing behind most of them.');
            else if (!cap) api.say('info', e.was ? '<b>Lost it.</b> A little more.' : 'Spikes, but <b>no wide beat after them</b>. Go on.');
            else if (!safe) api.say('normal', '<b>A wide beat after every spike.</b> You have caught it at ' + s.thr + '. Leave a small margin.');
            else if (s.ma > s.thr * 1.35) api.say('info', 'That is more than she needs. It hurts. About 10% above ' + s.thr + ' is enough.');
            else { api.ok('cap'); api.say('normal', '<b>' + s.ma + ' mA: caught, with a margin.</b> The screen is happy. Is her heart?'); }
          }
          else if (e.t === 'hand' && e.a === 'neck') { api.miss(s.ph === 2 ? 'lost' : 'groin'); api.say('severe', '<b>It jumps 80 times a minute.</b> That is muscle. It would do that without any pulse.'); }
          else if (e.t === 'hand' && e.a === 'groin') {
            if (!cap) { api.say('info', s.ma ? '<b>34, weak.</b> That is her own slow beat. You are not pacing her.' : '34, weak.'); if (s.ph === 2) s.seen = 1; return; }
            if (!safe) { api.miss('cap'); api.say('info', 'You feel 80, but it comes and goes. Add the margin.'); return; }
            if (s.ph === 2) { api.ok('lost'); s.vit = good(80, '106/60'); api.end(); return; }
            api.ok('groin'); s.ph = 1; s.vit = good(80, '104/58'); api.say('normal', '<b>80, strong. BP 104/58.</b> The cardiologist calls: “What is her own rhythm underneath?”');
          }
          else if (e.t === 'four1') {
            if (s.ph === 1) { api.ok('peek'); api.say('normal', '<b>Still complete block, about 34.</b> She needs every spike. Let go, and pacing is back.'); api.wait('Turn her for the X-ray plate', function () { s.ph = 2; s.thr = 82; s.four1 = false; s.vit = [['Pulse', '?', 1], ['Mind', 'drowsy again', 1]]; api.log('Turned for the X-ray. Drowsy again.'); api.say('info', '<b>She is back on her back, and drowsy again.</b> Nobody touched the pacer. Look, then feel.'); }); }
            else api.say('info', s.ma ? 'You see her own slow beats between the spikes.' : 'Nothing to hold back yet: the current is zero.');
          }
          else if (e.t === 'hand') api.say('info', e.a === 'pads' ? s.ph === 2 ? 'One edge had lifted. You press it flat, but the beats are still not back.' : 'Front and back, flat. Good.' : e.a === 'cable' ? 'Clicked in.' : 'No shock today. She needs beats.');
        },
        hint: function (s) { var cap = s.ma >= s.thr, safe = s.ma >= Math.round(s.thr * 1.08); return s.mode !== 'PACER' ? ['Turn to PACER.', ['PACER']] : s.rate !== 80 ? ['Rate to 80.', [s.rate < 80 ? 'rup' : 'rdn']] : !cap ? ['More current, until every spike has a wide beat.', ['mup']] : !safe ? ['About 10% more.', ['mup']] : s.ph === 1 ? ['Hold 4:1.', ['four1']] : ['Prove it, away from the twitching muscles.', ['groin']]; } }
    ]
  };
})();
