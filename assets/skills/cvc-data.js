/*
 * Central line care — a supporting SKILL page in Nursing skills (not a numbered test-plan item). Page data for ShockUI
 * (assets/shock/shock.js: page shell, tiles, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags, case)
 * + LinesUI apcheck (assets/skills/lines.js) + CvcUI (assets/skills/cvc.js). Audience: bedside nurses.
 *
 * SOURCES, number by number.  [F] = full text read, [S] = abstract, search summary or secondary copy only.
 * SHEA/IDSA/APIC 2022 was opened in full text (PMC9096710) and its recommendation wording checked; every other source is [S].
 *  - Tip near the lower third of the superior vena cava / cavoatrial junction, checked before use (X-ray most common, ECG systems too):
 *    reviews in PubMed Central [S]. Femoral tip in the inferior vena cava: standard anatomy, not a cited number.
 *  - Subclavian preferred site in the ICU for infection; chlorhexidine dressing and daily chlorhexidine bath; checklist at insertion; remove
 *    lines not needed; sets not used for blood or lipids up to every 7 days; antiseptic caps are an extra: SHEA/IDSA/APIC 2022 [F].
 *  - Subclavian avoided on or likely to need hemodialysis (vein narrowing): SHEA/IDSA/APIC 2022 [F].
 *  - Assistant stops the insertion when a critical step is broken: AHRQ central line insertion checklist [S].
 *  - Clear dressing at least every 7 days, gauze every 2 days, sooner if damp, loose or soiled: SHEA/IDSA/APIC 2022 [F], CDC 2011 [S].
 *    Gauze under a clear film counts as gauze (2 days): hospital guide and patient leaflet [S]. Chlorhexidine dressing for
 *    short-term lines in adults: CDC 2017 update [S].
 *  - Chlorhexidine-alcohol skin prep: dry site 30 s back and forth, moist site (groin, armpit) 2 min; air dry about 30 s dry site and 1 min
 *    moist site for small applicators, about 3 min, dry or moist, for the large one (26 mL): ChloraPrep labels, BD in-service sheet [S]. Near ignition sources: 3 min minimum [S]. The page tells the learner to read the package.
 *  - Hub scrub at least 5 s: SHEA/IDSA/APIC 2022 [F]; 15 s: hospital bundles [S] (same as lines-data.js); alcohol dry time 5 s or more: summaries and a connector disinfection
 *    study (PMC9929708) [S]. Sources differ, chlorhexidine-alcohol wipes have their own times.
 *  - Tubing: blood each unit or about every 4 h (nursing references; CDC outer limit 24 h) [S]; propofol 12 h with the vial (label; same as drips-data.js
 *    and pad-data.js) [S]; lipids within 24 h (CDC), lipid hung alone 12 h maximum (ASPEN via INS shortage guidance) [S]; intermittent 24 h (INS)
 *    [S], but SHEA 2022 calls the best interval unresolved [F], so the page says "usually, per policy"; continuous not more often than 96 h, at least every 7 days (CDC 2011 [S], SHEA 2022 [F]); connector not more often than 96 h, or
 *    with the set, sooner if blood or debris inside, removed, or before a culture (INS summaries, Mass General checklist) [S];
 *    transducer set 96 h (same as lines-data.js) [S].
 *  - 10 mL syringe to flush, stop at resistance; clamp order: negative = clamp then disconnect, positive = disconnect then clamp, neutral =
 *    either: Nebraska Medicine and INS 2021 table [S].
 *  - Alteplase 2 mg in 2 mL (30 kg or more), check at 30 min and at 120 min, second 2 mg once, then withdraw 4-5 mL and flush; no force:
 *    Cathflo Activase label and maker letter [S]. No studies of more than 4 mg in total [S].
 *  - Dialysis catheter: order needed; lock withdrawn before use, 3-5 mL in one protocol; locks 1,000 to 5,000 units/mL heparin or citrate: hospital
 *    policies, Yevzlin 2007 abstract [S]. The page gives no withdrawal volume: "per policy".
 *  - Paired cultures (catheter + vein) before antibiotics, labeled: IDSA 2009 [S]. Line bottle positive 2 h (120 min) or more earlier points to the
 *    line: IDSA 2009, DTP studies [S]. Antibiotics within 1 h in septic shock: same as distributive-data.js.
 *  - Line DVT: a working, needed catheter usually stays, with anticoagulation: guideline summaries, Blood Advances 2021 [S].
 *  - Blood draw: infusions stopped 1-5 min (sources 3-5), discard about 5 mL (range 3-9), flush 10-20 mL: LHSC protocol, OpenRN, reviews [S].
 *  - Lumen exits and use, sizes 16/18/18 gauge: OpenRN Nursing Advanced Skills [S]. Port needle and dressing every 7 days: FACS, Queensland [S].
 *  - Migrated line: secure where it is, never push back, confirm the tip: hospital policies, INS expert comment [S]. No agreed cm cut-off [S].
 *  - Cracked line: clamp on the patient side: Queensland Children's Hospital procedure [S].
 *  - Pressor in a leaking, cracked or suspect line: move it to another good access. Moving it after a leak: LHSC peripheral protocol [S]. Keeping it
 *    running in a suspect line until then: clinical reasoning, no source found that states it. Drawing drug back: CCJM 2024 extract [S].
 *  - Suspected air embolism: close the hole, left side + head down, 100% oxygen: same as lines-data.js (McCarthy 2016) [S].
 *  - Ceftriaxone + calcium: not together, flush between: UK Drug Safety Update [S].
 *  - Case arithmetic: MAP = (SBP + 2 x DBP) / 3; 12.5 h - 9 h = 3.5 h. Checked by script.
 * Test-plan wording in D.exam is quoted verbatim from assets/site/curriculum.js. Fictional patients. Teaching values only.
 */
(function () {
  'use strict';
  var D = {}, ART = 'arterial-line-cvp.html';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Central line care' }],
    end: 'Done with the line?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Next step: Arterial line and CVP', href: ART, icon: 'pulse' },
      { label: 'Related: Septic shock', href: '../shock/distributive.html#septic', icon: 'thermo' }
    ]
  };

  D.page = {
    title: 'Central Line Care',
    lead: 'Know the line, keep germs out, fix it when it fails. And ask every day: can it come out?',
    eyebrow: 'Nursing skills · Lines and infection prevention',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#14507a', '#2b8a3e'],
    chips: ['Scrub 5–15 seconds', 'Clear dressing: 7 days', 'Gauze: 2 days', '10 mL syringe'],
    sections: [
      { id: 'know', nav: 'Know the line', title: 'Know your line', sub: 'Tap a number. The yellow dot is the tip.', components: ['clmap', 'cllumen'] },
      { id: 'germs', nav: 'Germ doors', title: 'Four doors for germs', components: ['clgerm'] },
      { id: 'dress', nav: 'Dressing', title: 'Dressing change lab', sub: 'Pick the next move. Watch for breaks in sterility.', components: ['cldress', 'cldue'] },
      { id: 'hub', nav: 'Hub + tubing', title: 'Hub and tubing', components: ['clscrub', 'cltube'] },
      { id: 'flush', nav: 'Flush', title: 'Flush it right', components: ['clflush', 'points@flushPts'] },
      { id: 'trouble', nav: 'Fix it', title: 'Troubleshooting lab', sub: 'Eight problems. What comes first?', components: ['cltrouble', 'tiles@block', 'apcheck@hands'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags: what to say', components: ['redflags', 'tiles@more'] },
      { id: 'case', nav: 'Mini case', title: 'Chills after a flush', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) know the line ---------- */
  D.clmap = { lines: [
    { id: 'ij', label: 'Jugular (IJ)', tag: 'days', use: 'Neck vein. The common ICU line for pressors, many drips and CVP.', watch: 'Beard, sweat and mucus lift the dressing. Keep trach ties off it.' },
    { id: 'sub', label: 'Subclavian', tag: 'days', use: 'Under the collarbone. Flat, dry skin: <b>lowest infection risk</b> of the three short-term sites.', watch: 'Lung is close: after placement, watch for sudden breathlessness (pneumothorax). On dialysis, or may need it? This site is usually avoided: the vein can narrow.' },
    { id: 'fem', label: 'Femoral', tag: 'days', use: 'Groin, often in an emergency. The tip sits <b>below</b> the heart, in the inferior vena cava.', watch: 'Damp skin, near stool and urine, clot risk. Ask early: can we move it?' },
    { id: 'picc', label: 'PICC', tag: 'weeks to months', use: 'Upper arm vein, long thin line to the chest. Good for long antibiotics or TPN.', watch: 'No BP cuff or needle sticks in that arm, per policy. Chart the length outside.' },
    { id: 'tun', label: 'Tunneled', tag: 'months', use: 'Runs under the skin, comes out on the chest. A cuff under the skin helps hold it and slow germs.', watch: 'Never remove this one at the bedside like a short-term line.' },
    { id: 'port', label: 'Port', tag: 'months to years', use: 'A small chamber under the skin. Nothing hangs outside.', watch: '<b>Non-coring needle only.</b> New needle and dressing every 7 days while in use.' },
    { id: 'hd', label: 'Dialysis', tag: 'dialysis only', use: 'Two big lumens, red and blue, for dialysis.', watch: '<b>Not for routine drips or labs.</b> It is often locked with <b>strong heparin</b>: a flush would push that into the patient. Use it only with an order; draw the lock out first, per policy.' }
  ], note: '<b>New line? Don’t use it until the tip is confirmed</b> (X-ray or ECG tip system) and you have an order. Neck, chest and arm lines: the tip belongs low in the superior vena cava, where it meets the heart. Life-threatening emergency: the team decides.' };
  D.cllumen = { title: 'Three lumens, three jobs', lumens: [
    { label: 'Distal', text: '<b>Opens at the very tip, usually the widest.</b> Blood, fast fluids, CVP, blood draws.' },
    { label: 'Middle', text: '<b>Often kept for TPN.</b> Once TPN runs here, nothing else goes in this lumen.' },
    { label: 'Proximal', text: '<b>Opens furthest back.</b> Drugs, or the pressor on its own labeled lumen.' }
  ], note: '<b>The pressor lumen: never flush it, never push a drug in it.</b> Colors and sizes differ: read the hub.' };

  /* ---------- 2) germ doors ---------- */
  D.clgerm = { doors: [
    { id: 'fluid', label: 'Bag and tubing:', open: 'dirty fluid runs in.', shut: 'shut.' },
    { id: 'hub', label: 'Hub:', open: 'every connection carries germs in.', shut: 'shut.' },
    { id: 'skin', label: 'Skin:', open: 'germs crawl down the catheter.', shut: 'shut.' },
    { id: 'blood', label: 'Blood:', open: 'germs from elsewhere stick to it.', shut: 'no line, nothing to stick to.' }
  ], steps: [
    { id: 'hands', label: 'Clean hands', icon: 'hand', text: 'before and after, every time' },
    { id: 'scrub', label: 'Scrub the hub', icon: 'scrub', text: 'every access, then dry' },
    { id: 'dress', label: 'Sealed CHG dressing', icon: 'bandage', text: 'clean, dry, stuck down' },
    { id: 'bath', label: 'Daily CHG bath', icon: 'droplets', text: 'not on face or open wounds' },
    { id: 'tube', label: 'Fresh tubing', icon: 'tubing', text: 'on time, few disconnects' },
    { id: 'outq', label: 'Out today?', icon: 'out', text: 'ask on rounds, every day' }
  ], need: { fluid: ['hands', 'tube'], hub: ['hands', 'scrub'], skin: ['hands', 'dress', 'bath'], blood: ['outq'] },
    done: '<b>All four doors shut.</b> Clean hands helped with three of them. The risk is never zero: keep asking if the line can go.',
    note: '<b>At insertion:</b> clean hands, CHG skin prep, full sterile barrier, full-body drape. Sterility broken? <b>You can stop it. Say: “Stop. The glove touched the rail. New gloves, please.”</b> <br>CHG = chlorhexidine. Check for CHG allergy.' };

  /* ---------- 3) dressing lab ---------- */
  D.cldress = {
    kit: ['Dressing kit, 2 masks, clean + sterile gloves', 'CHG-alcohol applicator', 'CHG gel dressing or CHG patch', 'Securement device, label, tape measure', 'CHG and tape allergy checked, patient told'],
    steps: [
      { ask: 'The old dressing is lifting and bloody. First move?', options: [
        { text: 'Masks on both of you, his face turned away', ok: true, why: 'Mouth germs fall on an open site. Can’t wear a mask? Turn the face away and shield the site per policy.' },
        { text: 'Peel off the old dressing to see the site', why: 'The site would be open with no masks and unwashed hands.' },
        { text: 'Put sterile gloves on straight away', why: 'The old dressing is dirty. Those gloves would be wasted.' }], show: { mask: true } },
      { ask: 'Masks on, hands clean. Now?', options: [
        { text: 'Sterile gloves on, then peel away from the hole', why: 'Save the sterile pair. The old dressing would soil them.' },
        { text: 'Clean gloves, hold the line, peel toward the hole', ok: true, why: 'Low and slow, <b>toward</b> the insertion site, one hand on the line. Pulling away from it can drag the line out.' },
        { text: 'Scrub over the old dressing with CHG to loosen it', why: 'CHG must touch the skin.' }], show: { old: false, stain: false, glove: 'clean' } },
      { ask: 'The site is open. Before you clean?', options: [
        { text: 'Rub antibiotic ointment on and around the hole', why: 'Not routine. It can loosen the dressing.' },
        { text: 'Cover it quickly and take a good look tomorrow', why: 'This is your one clear look this week.' },
        { text: 'Look at the hole, stitches and length outside', ok: true, why: 'Red, pus, swelling, loose stitch, longer than charted? <b>Stop and call.</b>' }], show: { look: true } },
      { ask: 'Site looks good. What goes on your hands?', options: [
        { text: 'Gloves off, clean hands, sterile gloves', ok: true, why: 'Dirty job done. Clean hands <b>between</b> glove changes.' },
        { text: 'Sterile gloves over the clean ones', why: 'The hands under them were never cleaned.' },
        { text: 'The same gloves, wiped with alcohol', why: 'They touched the old dressing. They stay dirty.' }], show: { glove: 'sterile', look: false } },
      { ask: 'Your sterile glove brushes the bed rail.', oops: true, options: [
        { text: 'Carry on, it was only a second', why: 'One touch is enough. Sterile touches only sterile.' },
        { text: 'Change to a new sterile pair', ok: true, why: 'Say it out loud and change. Nobody is annoyed by safe.' },
        { text: 'Dip the fingers in the CHG and go on', why: 'CHG cleans skin. It does not make a glove sterile again.' }] },
      { ask: 'New gloves on. Clean the skin how?', options: [
        { text: 'One gentle wipe from outside to inside', why: 'That drags germs toward the hole, and there is no friction.' },
        { text: 'Pat the skin with CHG for 5 seconds', why: 'Too short, and patting does not reach into the skin folds.' },
        { text: 'Scrub back and forth, 30 seconds', ok: true, why: 'Friction does the work. Groin or armpit (damp skin): <b>2 minutes</b>. Clean the catheter too, where it lies on the skin.' }], show: { wet: true } },
      { ask: 'The skin is shiny and wet. The dressing is ready.', oops: true, options: [
        { text: 'Leave it to air dry completely', ok: true, why: 'Small applicator: at least <b>30 seconds</b> on dry skin, about 1 minute if damp. Large one: about <b>3 minutes</b>. Read the package. It must look dry. Drying finishes the kill and saves the skin.' },
        { text: 'Dab it dry with sterile gauze', why: 'You would wipe off the CHG.' },
        { text: 'Fan it with the empty wrapper', why: 'Moving air drops new germs on the site.' }], show: { wet: false, dry: true } },
      { ask: 'Dry. How do you stop the line from moving?', options: [
        { text: 'Loop the line around the bed rail with tape', why: 'The next turn would pull it out.' },
        { text: 'New securement device on the wings', ok: true, why: 'A line that slides carries germs in. Stitches loose or gone? Hold the line and call.' },
        { text: 'Put a strip of tape right across the hole', why: 'Tape hides the site and is not sterile.' }], show: { secure: true } },
      { ask: 'He coughs and his hand lands on the site.', oops: true, options: [
        { text: 'Dressing on fast, before he does it again', why: 'You would seal the germs in.' },
        { text: 'Start over with the old applicator', why: 'It is used and dry. Open a new one.' },
        { text: 'Ask for help, scrub and dry again', ok: true, why: 'New applicator, new sterile gloves if touched. A second person can hold his hand.' }] },
      { ask: 'Clean and dry again. Put the dressing on.', options: [
        { text: 'CHG gel over the hole, edges pressed flat', ok: true, why: 'The gel (or patch) must <b>touch the hole</b>. No stretch, no wrinkles, sealed all around.' },
        { text: 'CHG gel over the hubs, film over the rest', why: 'The hole is where germs go in. The gel belongs there.' },
        { text: 'Stretch the film tight for a good seal', why: 'Stretched film tears skin and curls up.' }], show: { dry: false, gel: true, film: true } },
      { ask: 'Last thing?', options: [
        { text: 'Write the change date on the calendar at the desk', why: 'The next nurse looks at the dressing, not the desk.' },
        { text: 'Date, time and initials on the label; chart it', ok: true, why: 'Chart the site, the length outside and how he did. Not over the hole: you need to see it.' },
        { text: 'Flush all lumens hard to test the line', why: 'Not hard, and never the pressor lumen.' }], show: { label: true } }
    ],
    recap: ['Masks, clean hands, clean gloves', 'Peel toward the hole', 'Look and measure', 'Clean hands, sterile gloves', 'Scrub 30 s, air dry', 'Secure, gel on the hole, seal', 'Date it, chart it'],
    done: '<b>Three traps:</b> touched the rail, wet skin, hand on the site. Each time: stop, say it, fix it.'
  };
  D.cldue = { title: 'Change it now, or leave it?', types: [{ label: 'Clear film', days: 7 }, { label: 'Gauze (also under film)', days: 2 }] };

  /* ---------- 4) hub + tubing ---------- */
  D.clscrub = { min: 5, goal: 15, dry: 5, max: 30, texts: {
    short: '<b>Too short.</b> Germs stay on the hub, and your syringe pushes them in.',
    min: '<b>Past the 5-second minimum.</b> Many units want 15.',
    good: '<b>15 or more: good on any unit.</b>',
    wet: '<b>Still wet.</b> The alcohol works while it dries. Wait at least 5 seconds.',
    ready: '<b>Dry. Connect.</b>' },
    note: 'Sources say 5 to 15 seconds: follow your policy and the wipe’s package. <b>Scrub again before every new syringe.</b>' };
  D.cltube = { cols: ['4 h', '12 h', '24 h', '96 h', '7 d'], rows: [
    { label: 'Blood', icon: 'blood', from: 0, text: 'each unit or about every <b>4 hours</b>, per policy. Filter set, 0.9% saline only.' },
    { label: 'Propofol', icon: 'drop', from: 1, text: 'tubing <b>and</b> vial every <b>12 hours</b>. It is fat: germs love it.' },
    { label: 'Lipids, TPN with fat', icon: 'droplets', from: 1, to: 2, text: 'new set with each new bag, <b>within 24 hours</b>. Lipids hung alone: 12 hours at most.' },
    { label: 'On and off drugs', icon: 'clock', from: 2, text: 'usually <b>every 24 hours</b>, per policy. Each disconnect is a risk. Sterile cap on the end between doses.' },
    { label: 'Non-stop drips', icon: 'pump', from: 3, to: 4, text: '<b>not sooner than 96 hours</b>, at least every 7 days, per policy. More changes = more openings.' },
    { label: 'Connector', icon: 'shield', from: 3, to: 4, text: 'with the tubing, <b>not sooner than 96 hours</b>. <b>Now</b> if blood is stuck inside, it came off, or before a culture from the line.' },
    { label: 'CVP transducer', icon: 'gauge', from: 3, text: 'transducer, tubing and flush bag together, <b>every 96 hours</b>.' }
  ], note: 'Your policy and the drug’s label win. Date every set.' };

  /* ---------- 5) flush ---------- */
  D.clflush = { types: [
    { label: 'Negative', order: 'clamp', right: '<b>Clamp, then syringe off.</b> Keep your thumb on the plunger while you clamp. This type sucks blood back when you disconnect.', wrong: '<b>Blood backs up into the tip</b> and clots. Negative: clamp <b>while</b> you flush, then take the syringe off.' },
    { label: 'Positive', order: 'off', right: '<b>Syringe off, then clamp.</b> This type gives a small push forward as you disconnect. Let it.', wrong: '<b>The clamp blocks the little push.</b> Positive: syringe off first, then clamp.' },
    { label: 'Neutral', order: 'any', right: '<b>Either order works.</b> Neutral type: little or no blood moves.', wrong: '' }
  ], note: 'The maker’s instructions decide. Not sure which type you have? Ask.' };
  D.flushPts = { items: [
    { icon: 'blood', label: 'Blood back?', sev: 'info', text: 'Pull back gently before each drug. You want brisk, dark blood. <b>None? Don’t run a drug that burns tissue.</b> Troubleshoot first.' },
    { icon: 'syringe', label: '10 mL syringe', sev: 'moderate', text: 'A small syringe makes <b>more</b> pressure and can split the line. Use a 10 mL size, or a prefilled flush.' },
    { icon: 'waves', label: 'Push, pause', sev: 'info', text: 'About 1 mL, stop, 1 mL, stop. The swirl cleans the wall. Before and after every drug. Usual flush 10 mL; <b>20 after blood</b>, per policy.' },
    { icon: 'block', label: 'Never here', sev: 'critical', text: '<b>Pressor lumen:</b> a flush is a bolus of pressor. <b>Dialysis lumen:</b> it may be full of strong heparin. Hands off both.' },
    { icon: 'hand', label: 'It resists', sev: 'severe', text: '<b>Stop.</b> Force can split the line or shoot a clot into the lung.' },
    { icon: 'flask', label: 'Mix = rock', sev: 'severe', text: 'Two drugs that don’t mix can turn solid in the line. Check compatibility, flush with saline between them.' }
  ] };

  /* ---------- 6) troubleshooting ---------- */
  D.cltrouble = { items: [
    { label: 'No blood back', icon: 'blood', sev: 'moderate', cue: 'The lumen flushes easily. No blood comes back. <b>Vancomycin</b> is due.', options: [
      { text: 'Hang it now, since the lumen flushes so well', why: 'A line can flush and still leak or sit in the wrong place. Vancomycin burns tissue.' },
      { text: 'Hold it, have him turn, cough, lift the arm', ok: true, why: 'The tip may be against the wall. Moving often frees it.' },
      { text: 'Pull back as hard as you can on the syringe', why: 'Hard suction pulls the wall over the tip.' }],
      then: ['Check clamps, kinks and the length outside. Push-pause flush, try again', 'Still none? Use another lumen or IV, call. Expect <b>alteplase</b> or an X-ray'] },
    { label: 'Can’t flush', icon: 'block', sev: 'severe', cue: 'The plunger will not move at all.', options: [
      { text: 'Switch to a 3 mL syringe for more force', why: 'More force can burst the line or free a clot.' },
      { text: 'Ask for alteplase right away to clear the lumen', why: 'Maybe later. A closed clamp needs no drug.' },
      { text: 'Stop. Check clamp, kinks, connector, position', ok: true, why: 'Go from the outside in. Many blocks are a clamp, a kink or a stuck connector.' }],
      then: ['Change the connector, try again gently', 'What ran last? Drug or lipids = maybe a solid. Slow for days = maybe a clot', '<b>Label it: do not use.</b> Call'] },
    { label: 'Pain, swelling', icon: 'bolt', sev: 'critical', cue: 'A drip runs into his chest port. It burns and the skin is puffy.', options: [
      { text: 'Stop the drip, leave the needle in', ok: true, why: 'The needle may be out of the port. You may need it to draw drug back out.' },
      { text: 'Flush with saline to dilute the drug', why: 'That pushes more drug into the tissue.' },
      { text: 'Slow it down and put on a warm pack', why: 'Slower still leaks. Warm or cold depends on the drug.' }],
      then: ['Take the tubing off, draw back what you can, per policy', 'Call provider and pharmacy: is there an antidote? Mark the edge', '<b>Was it a pressor?</b> Restart it in another good access right away'] },
    { label: 'Line slid out', icon: 'out', sev: 'severe', cue: 'His PICC showed 2 cm yesterday, <b>7 cm</b> today. An antibiotic is running.', options: [
      { text: 'Push it back in to 2 cm and tape it', why: 'The outside part is dirty. You would push germs in.' },
      { text: 'Let the dose finish, then tell someone', why: 'The tip may now sit in a small vein, where drugs burn.' },
      { text: 'Stop the drug and secure it where it is', ok: true, why: 'Never push it back. The tip has moved 5 cm.' }],
      then: ['Call, get the tip checked (X-ray)', 'Don’t use it until cleared', '<b>Pressor in it?</b> Don’t just stop: call for help, move it to another good line now'] },
    { label: 'Cracked line', icon: 'crack', sev: 'critical', cue: 'Saline drips from a crack in the outside part of the line.', options: [
      { text: 'Clamp between the crack and the patient', ok: true, why: 'Air can go in, blood can come out. Close the patient side first. No clamp? Fold and pinch it.' },
      { text: 'Wrap the crack tightly in tape and keep going', why: 'Tape does not stop air or germs.' },
      { text: 'Pull the whole line out right now', why: 'It needs an order, the right position and a plan.' }],
      then: ['Stop the infusion, cover the crack with sterile gauze, call. <b>Pressor in it?</b> Move it to another good line now', 'Watch breathing and bleeding. Repair or replace is the team’s call'] },
    { label: 'Air went in', icon: 'lungs', sev: 'critical', cue: 'A cap fell off as he sat up. He gasps. SpO₂ 84%.', options: [
      { text: 'Run to get the crash cart', why: 'Air is still going in. Close it first, shout for help.' },
      { text: 'Clamp the line', ok: true, why: 'Two seconds, and no more air gets in.' },
      { text: 'Sit him up higher to breathe', why: 'Sitting up pulls more air into the vein.' }],
      then: ['<b>Left side, head down, 100% O₂</b>, rapid response', '<a href="' + ART + '#hands">Why this position, and safe removal</a>'] },
    { label: 'Fever', icon: 'thermo', sev: 'severe', cue: '101.8 °F, day 6 of the line. Lungs and urine look clean. BP 118/64.', options: [
      { text: 'Give the first antibiotic dose, then draw cultures', why: 'After the drug, the culture may miss the germ.' },
      { text: 'Pull the line now and send its tip for a culture', why: 'A tip alone cannot prove a bloodstream infection. The team decides on removal.' },
      { text: 'Two cultures: one from the line, one from a vein', ok: true, why: 'Per order. Same time, same amount, each labeled with its site. <b>New connector</b> before the line sample.' }],
      then: ['Then antibiotics. BP falling? Don’t let cultures delay them', 'Look at the site. Ask: can the line come out?', '<b>Line bottle positive 2 hours or more before the vein bottle</b> points to the line'] },
    { label: 'Swollen arm', icon: 'clot', sev: 'severe', cue: 'The PICC arm is bigger and aches. The line works.', options: [
      { text: 'Pull the PICC before the clot grows', why: 'If it works and is needed, it often stays in.' },
      { text: 'Measure both arms and call today', ok: true, why: 'Think clot (DVT). Expect an ultrasound order.' },
      { text: 'Raise it and look again tomorrow', why: 'Raising helps comfort. A clot should not wait.' }],
      then: ['Compare with the first measurement', 'Clot found: often blood thinner per order, line stays if it works and is needed', 'Sudden breathlessness or chest pain = think lung clot, rapid response'] }
  ] };
  D.block = [
    { icon: 'search', sev: 'info', title: 'Something outside', big: 'Look first', text: 'Clamp, kink, tight stitch, connector, tip on the wall. <b>Fix by hand.</b>' },
    { icon: 'clot', sev: 'severe', title: 'Clot', big: 'Slow, day by day', text: 'No blood back, then hard to flush. <b>Alteplase per order.</b>' },
    { icon: 'flask', sev: 'moderate', title: 'Drug turned solid', big: 'Sudden', text: 'Right after two drugs or lipids. <b>Call pharmacy.</b> Alteplase won’t melt it.' }
  ];
  D.hands = { sets: [
    { label: 'Alteplase dwell', icon: 'clot', steps: [
      { t: 'Outside checked, order in hand', d: 'tell the team about bleeding, recent surgery or low platelets' },
      { t: '2 mg in 2 mL, in gently', d: 'adult dose, one lumen, 10 mL syringe, <b>no force</b>' },
      { t: 'Clamp and label it', d: '“Do not use: alteplase”, and the time' },
      { t: 'Try to draw back at 30, then 120 min', d: 'still blocked at 120? A second 2 mg may be ordered, once' },
      { t: 'Works? Pull 4–5 mL, discard it', d: 'then flush with saline, new syringe' }],
      warn: 'This dose stays <b>in the line</b>. It is not the stroke dose. Check the vial.' },
    { label: 'Draw blood', icon: 'flask', steps: [
      { t: 'Do we need it? Group the labs', d: 'fewer line openings, less blood lost' },
      { t: 'Pause the other drips, per policy', d: 'often 1–5 minutes. <b>Pressor running? Don’t pause it:</b> use the arterial line or a vein' },
      { t: 'Scrub, dry, draw the discard', d: 'about 5 mL; policies differ' },
      { t: 'Fill the tubes in order' },
      { t: 'Flush push-pause, 10–20 mL' },
      { t: 'Restart every drip', d: 'look at each pump and each clamp' }],
      warn: 'Strange result? Don’t draw <b>aPTT</b> from a lumen that had heparin, or <b>glucose and K⁺</b> from the TPN lumen. Repeat from a vein.' }
  ] };

  /* ---------- 7) red flags ---------- */
  D.redflags = { labels: { signs: 'You see', do: 'Do and say' }, items: [
    { icon: 'lungs', label: 'Sudden gasp, line open', when: 'air in the vein', sev: 'critical', signs: ['Cap off, crack or line just removed', 'SpO₂ and BP drop, chest pain, confusion'], do: ['<b>Clamp or cover, left side, head down, 100% O₂</b>', '<b>Say:</b> “Rapid response. I think he has an air embolism. The line was open. It is clamped now.”'] },
    { icon: 'thermo', label: 'Chills after a flush', when: 'line infection until proven otherwise', sev: 'critical', signs: ['Shaking chills, fever within an hour of using the line', 'BP falling. The skin often looks normal'], do: ['<b>Stop using that line</b>, vital signs, cultures per order. <b>Pressor in it? Keep it running</b> until you have another good access', '<b>Say:</b> “Chills 20 minutes after I flushed the line. BP is 92 over 50. I need you here, cultures and antibiotics.”'] },
    { icon: 'out', label: 'Line pulled out', when: 'confused patient, turn, transport', sev: 'critical', signs: ['Bleeding, or a hole that sucks air', 'Pressor no longer running'], do: ['<b>Press on the hole, lay flat</b>, airtight dressing, check the tip is whole', '<b>Say:</b> “Central line is out. Norepinephrine is off. I need another access now.”'] },
    { icon: 'bolt', label: 'Burning or swelling', when: 'while a drug runs', sev: 'severe', signs: ['Pain in chest, neck, shoulder or arm', 'Puffy, cool or red skin, fluid under the dressing'], do: ['<b>Stop, leave the needle or line in</b>. No flush. Draw back what you can, per policy. <b>Pressor? Restart it in another good access right away</b>', '<b>Say:</b> “The line may be leaking into the tissue. The drug is ___. Is there an antidote?”'] },
    { icon: 'pulse', label: 'New irregular beats', when: 'after placement or arm movement', sev: 'severe', signs: ['PVCs or runs of VT, no other reason', 'Tip may be too deep, touching the heart'], do: ['Treat the patient first. <b>Don’t pull it back yourself</b> without an order', '<b>Say:</b> “New ectopy since the line went in. Can we check where the tip is?”'] }
  ] };
  D.more = [{ icon: 'gauge', sev: 'info', title: 'CVP and taking the line out', text: 'CVP: level at the heart, read at the end of a breath out. Removal: flat, breath held, airtight dressing.<span class="cvl-lk"><a class="btn btn-ghost" href="' + ART + '#cvp">Read the CVP</a><a class="btn btn-ghost" href="' + ART + '#hands">Remove the line</a></span>' }];

  /* ---------- 8) mini case ---------- */
  D.case = {
    title: 'Mr. T, 64, pancreatitis',
    intro: 'Day 8 of a jugular triple-lumen line. Pressors have been off for 3 days. He has a good IV in each forearm. The tube feeds are going well.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'temp', label: 'Temp', unit: '°F' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    start: { hr: 88, sbp: 122, dbp: 70, temp: '98.8', spo2: 96 },
    steps: [
      { label: 'Stop', cue: 'You flush the unused lumen. Twenty minutes later he shakes with chills. The site looks clean.', vitals: { hr: 118, sbp: 92, dbp: 50, temp: '102.4', spo2: 94 }, options: [
        { text: 'Give acetaminophen and a warm blanket, recheck in 1 hour', why: 'You would hide the fever while the BP falls.' },
        { text: 'The site is clean, so look for another cause first', why: 'A clean site does not clear the line. Germs inside the lumen leave no mark on the skin.' },
        { text: 'Stop using the line, stay with him, call now', ok: true, why: 'Chills right after a flush: germs may have been pushed into the blood. MAP is 64.' },
        { text: 'Flush the other lumens to keep them open', why: 'That could push in more germs.' }] },
      { label: 'Culture', cue: 'The provider orders blood cultures, lactate, fluids and an antibiotic. How do you draw the cultures?', options: [
        { text: 'One from the line, one from a vein, same time', ok: true, why: 'Clean hands, new connector, same amount in each, labeled with site and time.' },
        { text: 'Two from the line, to save him a needle stick', why: 'The line alone cannot tell blood from a dirty hub.' },
        { text: 'One from the line now, one from a vein tomorrow', why: 'They must be drawn together to compare.' },
        { text: 'Only from the vein, because the line is dirty', why: 'Then you can’t show the line is the source.' }] },
      { label: 'Treat', cue: 'Cultures took 5 minutes. BP is still 92/50. The antibiotic is here.', options: [
        { text: 'Wait for the Gram stain before the first dose', why: 'That takes hours. With low BP, each hour matters.' },
        { text: 'Give it through his forearm IV now', ok: true, why: 'Within the hour, and not through the suspect line. The fluid goes in the other arm.' },
        { text: 'Give it through the jugular line to clean it', why: 'You would push more germs in. Only the team can decide to treat through a line.' },
        { text: 'Give it after the chest X-ray and the bath', why: 'Neither comes before the antibiotic.' }], after: { hr: 104, sbp: 106, dbp: 58, temp: '101.2', spo2: 96 } },
      { label: 'Line', cue: 'MAP is 74. The team is at the bedside. What do you say about the line?', options: [
        { text: '“Can we leave it in, in case he gets worse?”', why: '“Just in case” is how lines get infected.' },
        { text: '“Can we swap it over a wire in the same hole?”', why: 'A new line in an infected track can get infected too.' },
        { text: '“I’ll cap it and keep it dry until Monday.”', why: 'An unused line is still a door.' },
        { text: '“He has two good IVs. Can it come out today?”', ok: true, why: 'Suspected source, no job left. They order removal and you take it out per policy, flat and airtight.' }] },
      { label: 'Results', cue: 'The line bottle turned positive at <b>9 hours</b>, the vein bottle at <b>12.5 hours</b>. Same germ. What does it mean?', options: [
        { text: 'The line was the likely source', ok: true, why: 'The line bottle was 3.5 hours ahead. Two hours or more points to the line.' },
        { text: 'The samples were contaminated', why: 'The same germ in both, with fever and low BP, is real.' },
        { text: 'The source is his pancreas', why: 'Then both bottles would turn at about the same time.' },
        { text: 'Nothing, because the times differ', why: 'The difference is the clue.' }], after: { hr: 86, sbp: 124, dbp: 70, temp: '99.0', spo2: 97 } }
    ],
    summary: '<b>Chills after a flush = suspect the line.</b> Stop, call, paired cultures, antibiotic by another IV, line out. The better question was three days ago: pressors off, two good IVs. <b>“Can it come out today?”</b>'
  };

  /* ---------- 9) exam panel + questions ---------- */
  var TP = {
    haiT: 'Healthcare-associated infections',
    hai: 'Monitor and implement strategies to prevent hospital acquired infections',
    hemo: 'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
    emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Multisystem', icon: 'virus', items: [TP.haiT] },
      { label: 'Nursing actions', icon: 'check', items: [TP.hai, TP.emerg, TP.hemo] }
    ],
    source: 'A supporting skill, not a numbered test-plan item: line care shows up inside questions on infection, sepsis and shock. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Dressing', plan: [TP.hai], q: 'Ms. R’s clear jugular dressing was changed 3 days ago. This morning one edge is lifted and damp. What should the nurse do?',
      options: ['Tape the loose edge down and check it at noon', 'Leave it, because it is not due for 4 more days', 'Change the dressing now with sterile technique', 'Cover it with gauze until the 7 days are up'], answer: 2,
      why: 'Seven days is the limit for a dressing that is clean, dry and sealed. Damp or loose means the seal is broken: change it now.' },
    { tag: 'CLABSI', plan: [TP.haiT, TP.hai], q: 'Mr. K is on day 9 of a femoral line. Pressors stopped 2 days ago and he has two working peripheral IVs. Which action today lowers his CLABSI risk the most?',
      options: ['Ask the team on rounds if the line can be removed', 'Change all of his IV tubing every day from now on', 'Ask for a preventive antibiotic while the line is in', 'Culture the line today in case germs are growing'], answer: 0,
      why: 'No line, no line infection. Changing tubing more often adds openings. Routine antibiotics or cultures without signs of infection do not help.' },
    { tag: 'Dialysis catheter', plan: [TP.emerg], q: 'Mr. V has a dialysis catheter in his neck and one IV that just failed. His antibiotic is due. A coworker says, “Just flush the dialysis line and use it.” What is the best response?',
      options: ['Flush it with 10 mL of saline, then give the drug', 'Use the blue side only, since that side returns blood', 'Give the drug slowly without flushing it first', 'Get another IV, and call the team about access'], answer: 3,
      why: 'The lumens may hold strong heparin. Flushing, or running a drug, pushes it into him. This line is for dialysis unless there is an order, and the lock comes out first.' },
    { tag: 'Speak up', plan: [TP.hai], q: 'During a central line insertion, the provider’s sterile glove touches the bed rail. She reaches for the needle. What should the nurse do?',
      options: ['Write it down and report it after the procedure', 'Say “stop” and hand her new sterile gloves', 'Wipe the glove with a chlorhexidine applicator', 'Say nothing now, but watch for a fever later'], answer: 1,
      why: 'The person assisting stops the procedure when sterility breaks. It costs a minute. A report later does not protect this patient.' },
    { tag: 'Occlusion', plan: [TP.emerg], q: 'Ceftriaxone was given right after calcium gluconate, with no flush between them. The lumen, which worked well a minute ago, is now fully blocked. Clamps and tubing are fine. What is the best next step?',
      options: ['Push saline firmly with a 3 mL syringe', 'Ask for alteplase to dissolve the clot', 'Leave it alone and recheck in 2 hours', 'Stop, label the lumen and call pharmacy'], answer: 3,
      why: 'Sudden block after two drugs that don’t mix = solid drug, not clot. Alteplase works on clots. Force can split the line or push the solid into the lungs.' },
    { tag: 'Fever', plan: [TP.haiT, TP.emerg], q: 'Ms. J, day 7 of a subclavian line, has a temperature of 102 °F and a clean-looking site. A line infection is suspected. How should the ordered cultures be drawn?',
      options: ['From the line and a vein, before the antibiotic', 'From two lumens, 30 minutes after the antibiotic', 'From a vein only, because the line is suspect', 'From the catheter tip, after pulling the line'], answer: 0,
      why: 'A pair drawn together lets the lab compare. If the line bottle turns positive 2 hours or more before the vein bottle, the line is the likely source.' },
    { tag: 'Damage', plan: [TP.emerg], q: 'The nurse finds blood dripping from a crack in Mr. O’s tunneled catheter, a few inches from his chest. What comes first?',
      options: ['Tape over the crack and lower the infusion rate', 'Flush the lumen so that it does not clot', 'Clamp between the crack and his chest', 'Pull the catheter out and press on the site'], answer: 2,
      why: 'Close the patient side first: it stops bleeding and keeps air out. Then cover it and call. Tunneled lines are not pulled at the bedside like short-term lines.' },
    { tag: 'Migration', plan: [TP.hemo, TP.emerg], q: 'After a turn, Ms. L’s jugular line is 6 cm further out. Norepinephrine is running through it and her MAP is 66. What should the nurse do?',
      options: ['Slide the line back in and tape it in place', 'Hold the line there, call for help and move the drip', 'Stop the norepinephrine until the X-ray is read', 'Finish the bag, then ask for an X-ray in the morning'], answer: 1,
      why: 'Never push a line back in. Stopping the pressor drops her pressure; leaving it in a line of unknown position can burn tissue. Get help and another good access now.' },
    { type: 'sata', tag: 'Select all', plan: [TP.hai], q: 'The nurse checks Mr. B’s lines at the start of the shift. Which need to be changed now? Select all that apply.',
      options: ['Saline drip tubing, running non-stop for 50 hours', 'Propofol tubing and vial, up for 13 hours', 'A dry, sealed clear dressing, on for 5 days', 'A gauze dressing over the site, on for 3 days', 'A connector with dried blood inside, on for 1 day'], answer: [1, 3, 4],
      why: 'Propofol: 12 hours. Gauze: 2 days. Blood in the connector: now. The saline tubing is fine until at least 96 hours, and the sealed clear dressing until day 7.' }
  ];

  D.refs = {
    list: [
      'Buetti N, Marschall J, Drees M, et al. Strategies to prevent central line-associated bloodstream infections in acute-care hospitals: 2022 update. Infect Control Hosp Epidemiol. 2022;43(5):553-569. doi:10.1017/ice.2022.87',
      'O’Grady NP, Alexander M, Burns LA, et al. Guidelines for the prevention of intravascular catheter-related infections. Clin Infect Dis. 2011;52(9):e162-e193.',
      'Centers for Disease Control and Prevention. Updated recommendations on the use of chlorhexidine-impregnated dressings for prevention of intravascular catheter-related infections. 2017.',
      'Nickel B, Gorski L, Kleidon T, et al. Infusion therapy standards of practice, 9th edition. J Infus Nurs. 2024;47(1S suppl 1):S1-S285.',
      'Mermel LA, Allon M, Bouza E, et al. Clinical practice guidelines for the diagnosis and management of intravascular catheter-related infection: 2009 update by the Infectious Diseases Society of America. Clin Infect Dis. 2009;49(1):1-45.',
      'Agency for Healthcare Research and Quality. Central line insertion care team checklist. ahrq.gov.',
      'Cathflo Activase (alteplase). Prescribing information. Genentech, Inc.',
      'ChloraPrep One-Step (chlorhexidine gluconate and isopropyl alcohol). Drug facts and directions. BD.',
      'Diprivan and generic propofol injectable emulsion. Prescribing information (12-hour limit for tubing and vial).',
      'Medicines and Healthcare products Regulatory Agency (UK). Ceftriaxone (Rocephin): incompatible with solutions containing calcium. Drug Safety Update.',
      'McCarthy CJ, Behravesh S, Naidu SG, Oklu R. Air embolism: practical tips for prevention and treatment. J Clin Med. 2016;5(11):93.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: numbers were compared with search extracts and summaries of these guidelines and labels, plus hospital policies. SHEA 2022 was checked in its full text for dressing changes, hub scrub (5 seconds minimum) and tubing up to 7 days. The others were not read in full. Many units ask for a 15-second scrub. Sources differ on blood tubing, discard volume, connector changes and tubing for on and off drugs. Your policy, the drug label and the device maker’s instructions come first.',
    disclaimer: 'For education only. Patients are fictional and pictures are simplified. Follow provider orders, your unit’s policy and the device instructions, and get checked off before you do these skills on a patient.'
  };

  window.SHOCK_DATA = D;
})();
