/*
 * Skin and pressure injury staging — a supporting nursing SKILL page (not a numbered test-plan item itself). Page data for ShockUI
 * (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags, case) +
 * SkinUI (assets/skills/skin.js: skmap, sklab, skgame, skbraden, skday, skwound).
 * Audience: bedside ICU nurses. Goal: find it early on every skin tone, name it right, take the pressure off.
 *
 * NUMBERS, DEFINITIONS AND THEIR SOURCE   [F] = full text read   [S] = search summary / abstract only   [T] = common teaching, no source opened
 * No full text could be opened for this page: PMC showed a CAPTCHA, also on one later try (nothing was fetched there) and the guideline sites
 * were not reachable. So nothing below is [F].
 *   STAGING. NPUAP/NPIAP 2016 (Edsberg 2016; NPIAP staging poster, Sept 2016): stage 1 = intact skin, redness that does not blanch; 2 = partial
 *     thickness, dermis exposed; unstageable = covered base; deep tissue = purple / maroon from pressure and shear at bone and muscle;
 *     stable eschar (dry, stuck, intact, no redness, not soft) on heel or poor-flow limb is not softened or removed; mucosal = not staged ... [S]
 *       The page names both places for stable eschar: heel, or foot / leg with poor blood flow (also: Joint Commission Quick Safety 25) ......... [S]
 *     Stage 3 = fat visible, NO fascia, muscle, tendon, ligament, cartilage or bone exposed (NPIAP poster). Stage 4 = one of these is exposed .. [S]
 *     Nose and ear have no fat under the skin, so visible cartilage there = stage 4 ........................................................... [T]
 *     Is 2016 still current in Dec 2026? The 4th edition international guideline (NPIAP/EPUAP/PPPIA, 2026) keeps the same categories; no new
 *     NPIAP staging system found ............................................................................................................ [S]
 *     No reverse staging: stay with the original depth (Wounds Canada 2025, NPIAP position) ................................................. [S]
 *   Deep tissue injury shows about 48 h after the pressure (range 24-72 h): Black 2015 (authors' observation), Wounds UK 2017, AAFP 2021 ...... [S]
 *     Purple skin can also be poor blood flow or other disease: Black 2015; NPIAP handout ..................................................... [S]
 *   DARK SKIN. Blanching may not show, color still differs from nearby skin; good light, slightly moist skin; temperature, firmness, pain:
 *     Black 2023 (WCET Journal) and the 2026 guideline ...................................................................................... [S]
 *   PRESSURE SPOTS by position ...................................... NPIAP tip sheets, OpenStax and hospital guides [S]
 *   DEVICES: look under and around, regularly; dents are an early sign; foam under straps ...... 2019 guideline, NSW CEC [S]
 *     "At least twice a day": common unit policy, no source opened ... [T]: the page says "each shift, or as your policy says"
 *   TURNING. 2026 guideline: every 2 or 3 hours for most people at risk, on the right pressure-redistribution surface (conditional, very low
 *     certainty); do not routinely stretch to 4, 5 or 6 h; more often, with small shifts, in shock / poor perfusion ............................ [S]
 *     (Older teaching: 2 to 4 h by surface. The page follows 2026.)
 *   30-degree side-lying: 2025/2026 guideline via Guideline Central .. [S]   HOB 30 or lower unless a clinical reason such as aspiration risk .. [S]
 *     Hard breathing comes before skin: sit the patient up (basic airway-breathing priority) ................................................. [T]
 *   HOB 30-45 for ventilated patients: same as the live airway skill (SHEA/IDSA/APIC 2022) [S]; 45 vs 30: less pneumonia, more pressure injury
 *     in a meta-analysis (Lian 2024: pressure ulcers OR 1.95, pneumonia OR 0.51; odds ratios not shown on the page)  [S]
 *   Unstable: small angles first (5-10 degrees), slowly, then 5-10 min to settle before calling it "not tolerated": 2026 decision-tree graphic
 *     (Vollman, on anhi.org) based on the 2025 guideline; 0 degrees is shown as no turn; Brindle 2013 consensus on staged turning (abstract) .............................................. [S]
 *   Foam: multilayer soft silicone foam on sacrum and heels for high risk (conditional) ... 2025/2026 guideline [S]
 *   Heels fully off the bed, support along the calf; no massage over bony or red areas; no ring or donut devices ... hospital guides, NPIAP [S]
 *   Nutrition 1.25-1.5 g/kg/day protein, 30-35 kcal/kg/day for adults WITH an injury and poor nutrition: 2019 guideline summary [S].
 *     The page gives no number: ICU goals come from the dietitian and the order.
 *   Prone: pad and check forehead, cheeks, nose, chin; assess at each turn; no rings ... NPIAP PIP tips [S]. Head-turn interval differs (hourly
 *     micro-moves in one protocol, about 2 h elsewhere): page says "on your protocol's schedule".
 *   BRADEN: six parts, 6-23, friction / shear only to 3; adult cut-off 18; bands 15-18, 13-14, 10-12, 9 or less ... [S]. Labels differ: 15-18 is
 *     "mild" or "low", 9 or less "severe" or "very high". 1987 study used 16; one study 17 .................. [S]. Scale is copyrighted: only our own short words
 *     are used here. Blood pressure and pressors are not in the scale ........ [T]
 *   18 with every part at 3 has no low part: the page still gives the basic prevention list, because 18 or less = at risk.
 *   Presets, checked by script: ventilated 2+3+1+1+2+1 = 10; chair 4+3+2+3+3+2 = 17; walking 4+4+3+4+3+3 = 21.
 *   LOOK-ALIKES. IAD vs pressure (RNAO table, NSW CEC): fold / diffuse edges / superficial vs bony spot / distinct edges / any depth ... [S]
 *     Skin tear types 1 no loss, 2 part, 3 all of the flap lost (ISTAP) [S]; lay the flap back, non-stick dressing [T]
 *     Venous: above the ankle, irregular, brown skin; arterial: toes / foot, poor pulses, pain; diabetic: sole, round, numb ... reviews [S];
 *     "punched out" and callus ring .................................... [T]
 *     Compression only after an ankle-brachial index; often 0.8 or more [S]: page says "never before blood flow is checked"
 *   WOUND: length, width at right angle, deepest point with a moist sterile swab, clock with 12 at the head; undermining as a clock range ... [S]
 *     Hydrocolloid = shallow, low fluid, not infected; foam not for dry wounds; alginate not for dry wounds ... StatPearls [S]. Hydrogel for dry,
 *     gelling fiber for wet wounds ..................................... [T]
 *     Example wound 5 x 3 x 1.5 cm, tunnel 2 cm at 5 o'clock, undermining 1 cm from 9 to 12: fictional, drawn to 22 px per cm.
 *   Infection signs: RNAO (NERDS / STONEES idea, own words); probe to bone; swab alone does not diagnose ... [S]
 *   NECROTIZING INFECTION: pain out of proportion; blisters and crackling are late (crackling in only 18% in one series, AAFP 2003); early
 *     surgery is the treatment (CDC, WSES 2014) ....................... [S]; systemic picture (low BP) from CDC / MSD wording ... [S]
 *   Pressors: norepinephrine and vasopressin linked with injuries in 306 ICU patients; MAP < 60 on pressors, vent > 72 h (Cox 2015, abstract) [S]
 *   Full skin check on admission and each shift; wound nurse if not better in about 2 weeks ... common unit practice [T]
 *   Tilt, head-of-bed and load bars = our own simple teaching models, NOT measurements.
 *
 * PATIENT (fictional, case): Mr. D, 63, he / him, deep brown skin, septic shock, ventilated, norepinephrine. MAP 66 at rest, dips to 58 on a fast
 *   turn. Day 3: purple left heel and sacrum. Day 9: sacrum infected.
 * Test-plan wording in D.exam is quoted verbatim from the CCRN Exam Handbook (Direct Care), Nov 2026, as in assets/site/curriculum.js.
 */
(function () {
  'use strict';
  var D = {};

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Skin and pressure injury staging' }],
    end: 'Done with skin and pressure injury?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'More questions: Integumentary test bank', href: '../../testbank/integumentary.html', icon: 'check' },
      { label: 'Related: Suctioning and trach care', href: 'suctioning-trach-care.html', icon: 'lungs' },
      { label: 'Related: ARDS and prone position', href: '../pulmonary/ards.html', icon: 'bed' }
    ]
  };

  D.page = {
    title: 'Skin and Pressure Injury Staging',
    lead: 'Look, feel, name it, and take the pressure off. On every skin tone.',
    eyebrow: 'Integumentary · Skill',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#5a2a4a', '#c0607a'],
    chips: ['Look under every device', 'Braden 18 or less: at risk', 'Never stage backward'],
    sections: [
      { id: 'look', nav: 'Skin check', title: 'Where to look', sub: 'Pick a position. Tap a number.', components: ['skmap'] },
      { id: 'stage', nav: 'Staging lab', title: 'Staging lab', sub: 'How deep is it? Change the stage and the skin tone.', components: ['sklab', 'points@rules'] },
      { id: 'game', nav: 'Stage it', title: 'Stage it, or is it something else?', sub: 'Eight wounds. Not all of them come from pressure.', components: ['skgame'] },
      { id: 'braden', nav: 'Braden', title: 'Braden: score it, then act', sub: 'Tap the numbers. The to-do list changes.', components: ['skbraden'] },
      { id: 'prevent', nav: 'Prevent', title: 'Prevention day', sub: 'Move the sliders. Watch where the load goes.', components: ['skday'] },
      { id: 'wound', nav: 'Wound care', title: 'Measure it, read it, cover it', sub: 'The basics you chart at the bedside.', components: ['skwound', 'points@watch'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', sub: 'Tap a card.', components: ['redflags'] },
      { id: 'case', nav: 'Case', title: 'Mini case: too unstable to turn?', sub: 'Five decisions.', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style questions.', components: ['quiz', 'exam'] }
    ]
  };

  /* ---------- 1) skin check ---------- */
  D.skmap = {
    views: [
      { id: 'supine', label: 'Back', spots: [
        { id: 'occ', label: 'Back of head', text: 'Part the hair and feel. Sores hide here in patients who cannot move.' },
        { id: 'scap', label: 'Shoulder blades', text: 'Look here at each turn. Smooth out sheets and lines.' },
        { id: 'elb', label: 'Elbows', text: 'Bony and thin. Rest the arms on pillows.' },
        { id: 'sac', label: 'Sacrum', hot: true, text: 'Spread the buttocks and look. Peel back the foam, look, press it down again.' },
        { id: 'heel', label: 'Heels', hot: true, text: 'Lift the leg and look at the <b>back</b> of the heel. Use a mirror or your phone light. Off with boots and socks.' }] },
      { id: 'side', label: 'Side', spots: [
        { id: 'ear', label: 'Ear', text: 'Not folded? No tubing under it?' },
        { id: 'sho', label: 'Shoulder', text: 'Pull it slightly forward so he does not lie on the point.' },
        { id: 'tro', label: 'Hip bone', hot: true, text: 'The trochanter. Flat on the side puts the body weight on it. <b>Tilt 30°, not 90°.</b>' },
        { id: 'knee', label: 'Knees', text: 'Pillow between the knees.' },
        { id: 'ank', label: 'Ankle bones', hot: true, text: 'Pillow along the lower legs. Ankles and heels hang free.' }] },
      { id: 'prone', label: 'Prone', spots: [
        { id: 'face', label: 'Face', hot: true, text: 'Forehead, cheeks, nose, chin and lips. Eyes closed. The breathing tube must not press on the lip.' },
        { id: 'chest', label: 'Chest', text: 'Breasts and collarbones. No ECG stickers or lines under the patient.' },
        { id: 'ili', label: 'Hips, groin', text: 'Front hip bones, penis and scrotum. Lift the urinary catheter free.' },
        { id: 'knee', label: 'Knees', text: 'Pillow under the shins, foam on the knees if ordered.' },
        { id: 'toe', label: 'Toes', text: 'Toes hang free over a pillow.' }] },
      { id: 'sit', label: 'Chair', spots: [
        { id: 'scap', label: 'Shoulder blades', text: 'Check against a hard chair back.' },
        { id: 'sac', label: 'Tailbone', text: 'Loaded when he slides down. Sit him back up.' },
        { id: 'isch', label: 'Sit bones', hot: true, text: 'Most of the body weight is here. Use a pressure cushion, <b>never a ring or donut</b>. Keep it short, help him shift.' },
        { id: 'kneeb', label: 'Behind knees', text: 'Leave space between the chair and the knee.' },
        { id: 'heel', label: 'Heels', text: 'Feet flat, shoes on. No heel resting on a hard edge.' }] }
    ],
    devLabel: 'Devices',
    devices: [
      { id: 'niv', label: 'NIV mask', hot: true, text: '<b>Bridge of the nose</b> and cheeks. Thin foam first, straps snug but not tight. Swap mask types when the team agrees.' },
      { id: 'ett', label: 'ETT holder', text: '<b>Lips</b>, corners of the mouth, cheeks. Move the tube side to side per policy. Two people.' },
      { id: 'trach', label: 'Trach plate', text: 'Under the <b>plate</b>, the stitches and the ties. Keep it dry.' },
      { id: 'collar', label: 'Collar', text: '<b>Chin, jaw, back of the head.</b> One holds the neck still, one looks. Only per order or protocol.' },
      { id: 'ng', label: 'NG tube', text: '<b>Edge of the nostril.</b> Tape so the tube hangs free and does not pull up.' },
      { id: 'ox', label: 'Oximeter', text: '<b>Fingertip or ear.</b> Move the probe on a schedule. More often on pressors: the fingers get little blood.' },
      { id: 'foley', label: 'Foley', text: '<b>Inner thigh</b> and the opening. Tube goes over the leg, never under it. Secure it.' },
      { id: 'scd', label: 'SCD sleeve', text: 'Calf, shin and ankle. Take the sleeve <b>off</b> to look. No tubing under the leg.' }
    ],
    foot: '<b>Head to toe on admission and each shift, or as your policy says.</b> Peek at every turn. A dent under a device is an early sign. Move it or pad it.'
  };

  /* ---------- 2) staging lab ---------- */
  D.sklab = {
    stages: [
      { id: 'blanch', label: 'Fades', name: 'Red, but it fades: not an injury yet', look: 'Skin is closed. Blood vessels opened after pressure.', dark: 'you may not see red, and you may not see it fade. Compare with the skin next to it.', key: 'A warning. Take the pressure off now and look again soon.',
        press: ['It turns pale, then red again. The small vessels still work.', 'It turns a little lighter. Easy to miss.', 'Hardly any change to see. <b>Feel it instead.</b>'] },
      { id: 's1', label: 'Stage 1', name: 'Stage 1', look: 'Skin is <b>closed</b>. Red area that does <b>not</b> fade when you press.', dark: 'look for a patch darker than the skin around it. <b>Feel:</b> warmer or cooler, firmer or softer. <b>Ask:</b> does it hurt?', key: 'Purple or maroon is not stage 1. That is deep tissue injury.',
        press: ['It stays red. Skin is already hurt.', 'It stays dark red. Hard to see: feel it too.', 'You cannot judge by color here. <b>Warm, firm and painful = treat it as stage 1.</b>'] },
      { id: 's2', label: 'Stage 2', name: 'Stage 2', look: 'Top layer is gone. Shallow, <b>pink or red, moist</b>. Or a blister with clear fluid.', dark: 'the open bed is still pink. The rim may look darker, not red.', key: 'No fat, no slough, no black. In the folds and wet? Think moisture.' },
      { id: 's3', label: 'Stage 3', name: 'Stage 3', look: 'Full skin loss. You see <b>fat</b>. Edges often roll under. There may be a pocket or tunnel.', dark: 'the wound bed looks the same. Check the rim for heat and hardness.', key: 'No muscle, tendon, cartilage or bone in view. Nose and ear have no fat: if you see cartilage, it is stage 4.' },
      { id: 's4', label: 'Stage 4', name: 'Stage 4', look: 'All the way down: you see or feel <b>fascia, muscle, tendon, ligament, cartilage or bone</b>.', dark: 'the wound bed looks the same. Check the rim for heat and hardness.', key: 'Bone in view or felt with the probe: tell the provider. Bone infection is possible.' },
      { id: 'un', label: 'Covered ?', name: 'Unstageable', look: 'Full skin loss, but yellow slough or black eschar <b>hides the bottom</b>.', dark: 'black eschar can look like dark skin. Feel: it is hard or leathery, not skin.', key: 'Once cleaned it will be a 3 or a 4. Can you see muscle or bone already? Then it is a 4.' },
      { id: 'dt', label: 'Deep tissue', name: 'Deep tissue pressure injury', look: '<b>Purple or maroon</b>, or a blood blister. Skin may be closed. The harm starts at the bone and moves up.', dark: 'purple can look almost black, or just darker. Pain, heat, cold or a mushy feel often come <b>first</b>.', key: 'It shows about <b>2 days late</b> (24 to 72 hours). It can open fast, even with good care.' }
    ]
  };
  D.rules = {
    items: [
      { icon: 'skback', label: 'Never go backward', sev: 'info', text: 'A stage 4 that fills in is a <b>“healing stage 4”</b>, not a stage 2. The lost muscle and fat do not grow back. It fills with scar.' },
      { icon: 'skmouth', label: 'Mouth and nose', sev: 'moderate', text: 'A sore on a wet lining (lip, inside the nose) is a <b>mucosal pressure injury. Do not give it a number.</b> Chart it with the device that caused it.' },
      { icon: 'skheel', label: 'Dry black heel or toe', sev: 'severe', text: 'Dry, stuck, no redness, not soft? On a heel, or a foot with poor blood flow: <b>leave it alone.</b> It works like a natural cover. Keep it dry and take the pressure off. Red, wet, soft or smelly: call.' },
      { icon: 'search', label: 'Pressure first', sev: 'info', text: 'Stages are only for <b>pressure</b> injuries. Do not use them for moisture, skin tears, or leg and foot ulcers.' }
    ]
  };

  /* ---------- 3) game ---------- */
  D.skgame = {
    cases: [
      { pic: 's1', tone: 'dark', clue: 'Sacrum. Skin is closed. The patch is a bit darker, <b>warm and firm</b>. She pulls away when you touch it.', opts: [
        { t: 'Stage 1', ok: true, why: '<b>Closed, warm, firm, painful.</b> On dark skin you feel stage 1 more than you see it.' },
        { t: 'Normal skin color', why: 'The other side is cool, soft and does not hurt. This side is different.' },
        { t: 'Stage 2', why: 'Stage 2 is open or a clear blister. This skin is closed.' },
        { t: 'Moisture damage', why: 'Dry patient, one spot, right over the bone.' }] },
      { pic: 'iad', tone: 'light', clue: 'Loose stool for 3 days. Red and wet in the fold and on both sides. <b>Soft edges, many tiny shallow spots.</b> It burns.', opts: [
        { t: 'Stage 2', why: 'Tempting. But this sits in the fold, on both sides, with blurry edges.' },
        { t: 'Moisture damage', ok: true, why: '<b>Incontinence-associated dermatitis.</b> Clean gently, barrier cream, find the cause. He can have a pressure injury too, so keep turning.' },
        { t: 'Deep tissue injury', why: 'No purple. The harm is on top, not deep.' },
        { t: 'Skin tear', why: 'No flap and no pull or bump.' }] },
      { pic: 's3', tone: 'medium', clue: 'Over the sit bone. An open crater with <b>yellow, shiny fat</b>. The edge rolls under. No muscle or bone.', opts: [
        { t: 'Stage 2', why: 'Stage 2 never shows fat.' },
        { t: 'Stage 4', why: 'You would see or feel muscle, tendon or bone.' },
        { t: 'Unstageable', why: 'Fat is not slough. You can see the bottom.' },
        { t: 'Stage 3', ok: true, why: '<b>Fat in view, nothing deeper.</b> Rolled edges are common in stage 3.' }] },
      { pic: 'tear', tone: 'light', clue: 'Forearm, age 84. It happened when <b>tape was pulled off</b>. A thin flap covers part of the wound.', opts: [
        { t: 'Skin tear', ok: true, why: '<b>Pull or bump, with a flap.</b> Stop the bleeding, clean, lay the flap back gently, non-stick dressing. No tape on this skin.' },
        { t: 'Stage 2', why: 'Shallow, yes. But the cause is a pull, not pressure.' },
        { t: 'Stage 3', why: 'It is shallow, and it is not from pressure.' },
        { t: 'Venous ulcer', why: 'Those are on the lower leg and build up slowly.' }] },
      { pic: 'dt', tone: 'medium', clue: 'Heel, two days after a long surgery. Skin is closed, <b>purple and mushy</b>.', opts: [
        { t: 'Stage 1', why: 'Stage 1 is not purple. This started deep, near the bone.' },
        { t: 'Bruise, no action', why: 'Heel, long pressure, 2 days ago: think deep tissue injury first.' },
        { t: 'Deep tissue injury', ok: true, why: '<b>Purple, closed, over bone, about 2 days later.</b> Float the heel fully. Tell the provider and the wound nurse.' },
        { t: 'Arterial ulcer', why: 'No open wound, and it is on a pressure spot. Still check the pulses.' }] },
      { pic: 'art', tone: 'light', clue: 'Tip of the toe. <b>Small, round, pale bed.</b> Foot is cool and shiny, pulses weak. It hurts more with the leg up.', opts: [
        { t: 'Venous ulcer', why: 'Venous sits above the ankle, is wet, and feels better with the leg up.' },
        { t: 'Arterial ulcer', ok: true, why: '<b>Not enough blood gets in.</b> Tell the provider. Protect the foot. <b>No compression</b> before blood flow is checked.' },
        { t: 'Diabetic foot ulcer', why: 'Those are mostly under the foot, with thick skin around, and often painless.' },
        { t: 'Stage 3', why: 'Pulses are weak and the foot is cold. The cause is blood flow.' }] },
      { pic: 'ven', tone: 'medium', clue: 'Just above the inner ankle. <b>Large, shallow, wet, uneven edge.</b> Skin around it is brown and swollen. Pulses are good.', opts: [
        { t: 'Arterial ulcer', why: 'Good pulses, wet and large. The blood gets in, but does not get out.' },
        { t: 'Stage 2', why: 'No bone pressing here, and the brown skin tells of old vein trouble.' },
        { t: 'Moisture damage', why: 'It is wet because the leg leaks. The cause is the veins.' },
        { t: 'Venous ulcer', ok: true, why: '<b>Blood pools in the leg.</b> Leg up. Compression helps, but only by order, after an ankle-brachial index.' }] },
      { pic: 'dia', tone: 'medium', clue: 'Under the big toe joint. <b>Round, with a thick callus ring.</b> He has diabetes and did not feel it.', opts: [
        { t: 'Diabetic foot ulcer', ok: true, why: '<b>Numb foot, repeated pressure from walking.</b> No weight on it. Check pulses, glucose and signs of bone infection.' },
        { t: 'Stage 3', why: 'Foot ulcers from diabetes have their own grading. Do not give a pressure stage.' },
        { t: 'Arterial ulcer', why: 'Mostly on toes and edges, painful, with weak pulses. He may have both, so check.' },
        { t: 'Skin tear', why: 'No flap. This built up over weeks.' }] }
    ],
    table: [
      ['Pressure', 'Over bone, under a device', 'One spot, clear edge, any depth'],
      ['Moisture', 'Folds, both sides', 'Blurry edge, shallow, wet'],
      ['Skin tear', 'Arms, shins, under tape', 'Flap, sudden'],
      ['Arterial', 'Toes, foot', 'Round, pale, dry, cold, painful'],
      ['Venous', 'Above the ankle', 'Large, wet, uneven, brown skin'],
      ['Diabetic', 'Under the foot', 'Round, callus ring, numb']
    ],
    end: '<b>Ask first: what caused it?</b> Pressure gets a stage. The others get their own name. Not sure? Describe what you see and ask the wound nurse.'
  };

  /* ---------- 4) Braden ---------- */
  D.skbraden = {
    parts: [
      { id: 'sen', label: 'Feels pressure', max: 4, levels: ['No reaction', 'Only to pain', 'A little less', 'Normal'], do: 'cannot tell you it hurts. You move them, on schedule. Look under devices.' },
      { id: 'moi', label: 'Moisture', max: 4, levels: ['Always wet', 'Often wet', 'Sometimes wet', 'Mostly dry'], do: 'clean soon, barrier cream, pads that pull water away. Find the cause.' },
      { id: 'act', label: 'Activity', max: 4, levels: ['Bed only', 'Chair', 'Short walks', 'Walks often'], do: 'the right mattress. Chair cushion, short sits. Mobility plan per order.' },
      { id: 'mob', label: 'Moves in bed', max: 4, levels: ['Not at all', 'Tiny moves', 'Small moves', 'Freely'], do: 'turning plan with times. Heels off the bed.' },
      { id: 'nut', label: 'Nutrition', max: 4, levels: ['Very poor', 'Likely too little', 'Enough', 'Very good'], do: 'call the dietitian. Count what really goes in, tube feeding too.' },
      { id: 'fri', label: 'Friction, shear', max: 3, levels: ['Slides, full lift', 'Some help', 'No sliding'], do: 'slide sheet and two people. Lift, do not drag. Foam on the sacrum.' }
    ],
    presets: [{ label: 'On the vent', v: [2, 3, 1, 1, 2, 1] }, { label: 'Weak, in chair', v: [4, 3, 2, 3, 3, 2] }, { label: 'Walking', v: [4, 4, 3, 4, 3, 3] }],
    bands: [{ lo: 6, hi: 9, label: 'Very high risk', sev: 'critical' }, { lo: 10, hi: 12, label: 'High risk', sev: 'severe' }, { lo: 13, hi: 14, label: 'Moderate risk', sev: 'moderate' }, { lo: 15, hi: 18, label: 'Mild risk', sev: 'mild' }, { lo: 19, hi: 23, label: 'Not at risk by score', sev: 'normal' }],
    foot: '<b>18 or less = at risk</b> (some hospitals use another cut-off). The score does not count shock or pressors. <b>Fix each low part, not only the total.</b> Our short words are not the official scale: use your chart’s form (Braden and Bergstrom, copyrighted).'
  };

  /* ---------- 5) prevention day ---------- */
  D.skday = {
    tabs: ['Turn', 'Head up', 'Each shift', 'Prone'],
    turn: {
      zero: '<b>Flat: all the load is on the tailbone.</b> This is not a turn. If he is unstable, start with 5 to 10° and wait.',
      lo: '<b>The tailbone still carries the load.</b> A good first step if he is unstable, but not a full turn yet.',
      ok: '<b>About 30°: the sweet spot.</b> He rests on soft buttock. Tailbone and hip bone are both free. Slide your hand under to check.',
      hi: '<b>Now the hip bone takes more and more of the weight.</b> Come back toward 30°.',
      foot: '<b>How often?</b> Every <b>2 or 3 hours</b> for most patients on the right mattress (2026 guideline). More often in shock. Going to 4 hours or more is not routine. Follow the patient’s own plan.'
    },
    hob: {
      pts: [
        { label: 'Vent + tube feeding', sub: 'high aspiration risk', zones: [
          { from: 0, c: 'no', text: '<b>Good for skin, risky for lungs.</b> Under 30° only with an order or for a short task.' },
          { from: 30, c: 'ok', text: '<b>30°: the usual meeting point.</b> Lungs protected, less sliding. Follow the order: many say 30 to 45°.' },
          { from: 35, c: 'wa', text: '<b>Fine if ordered. The sacrum pays.</b> Knees up a little first, then the head. Foam on, check for sliding, pull up with a slide sheet.' },
          { from: 50, c: 'no', text: '<b>More than the usual order.</b> A lot of sliding. Short times only, for a reason.' }] },
        { label: 'No aspiration risk', sub: 'eats, awake, no tube', zones: [
          { from: 0, c: 'ok', text: '<b>30° or lower is best for skin.</b> As flat as comfort and breathing allow.' },
          { from: 35, c: 'wa', text: '<b>For meals or hard breathing.</b> Then bring it back down to 30° or less.' },
          { from: 50, c: 'wa', text: '<b>For a meal or hard breathing.</b> If he fights for air, sit him up and call: breathing comes before skin. When he is better, come back down, or use a chair with a cushion.' }] }
      ]
    },
    care: [
      { icon: 'skheel', label: 'Heels', text: '<b>Float them.</b> Pillow the long way under the calf, or a heel boot. Heel in the air: your hand slides under. Boot off each shift to look.' },
      { icon: 'skfoam', label: 'Foam', text: 'High risk: soft silicone foam on <b>sacrum and heels</b>, per policy. Lift the edge each shift and look. It does not replace turning.' },
      { icon: 'skdev', label: 'Devices', text: 'Loosen, look under, move or pad. Take off what is not needed.' },
      { icon: 'droplets', label: 'Moisture', text: 'Clean soon with a gentle cleanser. Pat dry. Barrier cream. No thick stack of pads under the patient.' },
      { icon: 'skfood', label: 'Food', text: 'Dietitian early. Ask about protein and calorie goals. Tube feeding on hold for hours? Speak up.' },
      { icon: 'warn', label: 'Unstable', text: '<b>Turn less, not never.</b> Slowly, 5 to 10° at a time. Give 5 to 10 minutes to settle, unless he is in danger. Between turns: shift head, arms, heels. Not tolerated? Ask for a team plan and a special bed.' },
      { icon: 'skmat', label: 'Mattress', text: 'Right surface for the risk. Few layers on top: one sheet, one pad. Check that air beds are on and set.' },
      { icon: 'hand', label: 'Never', text: 'No <b>massage</b> over red or bony spots. No <b>rings or donuts</b>. No <b>dragging</b>. No lying on an injury if you can avoid it.' }
    ],
    prone: {
      items: [
        { label: 'Before: look.', text: 'Chart the front of the body, face first.' },
        { label: 'Before: pad.', text: 'Foam on forehead, cheeks, chin, chest, hips, knees, per policy.' },
        { label: 'Eyes and mouth.', text: 'Eyes lubricated and closed. Tongue inside. Bite block not pressing.' },
        { label: 'Clear the front.', text: 'ECG stickers to the back. Lines, clamps and catheter free.' },
        { label: 'Tube and lips.', text: 'Breathing tube off the lip. Holder not cutting in.' },
        { label: 'Head and arms.', text: 'Turn the head and switch the arms on your protocol’s schedule. Airway person at the head.' },
        { label: 'Private parts, breasts.', text: 'Nothing trapped or folded.' },
        { label: 'After each turn: look.', text: 'Face, chest, hips, knees, toes. Chart it.' }
      ],
      foot: 'Face swelling is common. <b>No ring or donut under the head.</b> Prone saves lives in severe ARDS: protect the skin, do not skip the turn.'
    }
  };

  /* ---------- 6) wound ---------- */
  D.skwound = {
    tabs: ['Measure', 'Color', 'Dressing'],
    measure: [
      { id: 'len', label: 'Length', val: '5', text: '<b>Head to toe.</b> Think of a clock: 12 is at the head, 6 at the feet. (Some policies use the longest line. Do it the same way each time.)' },
      { id: 'wid', label: 'Width', val: '× 3', text: '<b>Side to side</b>, widest part, straight across the length.' },
      { id: 'dep', label: 'Depth', val: '× 1.5 cm.', text: 'Wet, sterile swab into the <b>deepest</b> spot. Mark it at skin level, then hold it to the ruler.' },
      { id: 'tun', label: 'Tunnel', val: 'Tunnel 2 cm at 5 o’clock.', text: 'A <b>narrow path</b> going one way. Go gently, stop when it stops. Chart depth and the clock hour.' },
      { id: 'und', label: 'Pocket', val: 'Undermining 1 cm, 9 to 12 o’clock.', text: '<b>Undermining:</b> the edge is loose over a wide area. Chart the deepest point and from hour to hour.' }
    ],
    bed: [
      { id: 'red', label: 'Red', text: '<b>Red and bumpy = healing.</b> New tissue. Protect it, keep it moist. Dark, dusky or bleeds easily? Report it.' },
      { id: 'pink', label: 'Pink rim', text: '<b>Pink edge = new skin</b> growing in. Do not rip it off with the dressing.' },
      { id: 'yel', label: 'Yellow', text: '<b>Slough:</b> dead, soft, stringy tissue. Usually needs to come off, by order. Fat is shiny and round, slough is stringy.' },
      { id: 'blk', label: 'Black', text: '<b>Eschar:</b> dead and dry. On most places it must come off, by the team. <b>Dry and stable on a heel, or on a foot or leg with poor blood flow: leave it.</b>' }
    ],
    bedFoot: 'Chart it in parts of 100, for example: 70% red, 30% yellow. Add fluid, smell, edges, skin around, and pain.',
    dress: [
      { label: 'Dry', drops: 0, head: 'Add water', text: '<b>Hydrogel</b>, then a cover. <b>Not</b> on dry black tissue on a heel, or on a foot or leg with poor blood flow.' },
      { label: 'Moist', drops: 1, head: 'Keep it moist', text: 'Shallow, little fluid: <b>hydrocolloid</b> or thin <b>foam</b>. No hydrocolloid if infected: it seals the wound.' },
      { label: 'Wet', drops: 3, head: 'Soak it up', text: '<b>Foam</b>. Protect the skin around it with a barrier film.' },
      { label: 'Very wet', drops: 4, c: 'wa', head: 'Soak up a lot', text: '<b>Alginate or gelling fiber</b>, then a cover. Never on a dry wound: it sticks. Suddenly more fluid? Think infection.' }
    ],
    dressFoot: '<b>Not too dry, not too wet.</b> Fill deep spaces loosely, do not pack tight. No one dressing is best: follow the order and the wound nurse’s plan.'
  };
  D.watch = {
    items: [
      { icon: 'virus', label: 'Infected?', sev: 'severe', text: 'Bigger, warmer, more fluid, bad smell <b>after cleaning</b>, new pain, new sore spots nearby, bone felt. Fever or confusion too. A swab alone does not prove it.' },
      { icon: 'phone', label: 'Call wound nurse', sev: 'info', text: 'Stage 3, 4, covered or purple. Any injury from a device. Not better in about 2 weeks, or worse any day. Not sure what it is.' },
      { icon: 'skcam', label: 'Photo', sev: 'info', text: 'Per policy only: hospital device, consent, ruler and date in the picture. <b>Never on your own phone.</b>' },
      { icon: 'list', label: 'Chart', sev: 'info', text: 'Place, stage or cause, size, bed, fluid, edges, pain, what you did, who you told. <b>Was it there on arrival?</b> Look and chart early.' }
    ]
  };

  /* ---------- 7) red flags ---------- */
  D.redflags = {
    labels: { signs: 'You see', do: 'You do' },
    items: [
      { icon: 'flame', label: 'Necrotizing infection', when: '“Flesh-eating.” Hours matter', sev: 'critical', signs: ['<b>Pain much worse than the skin looks</b>', 'Redness or swelling that spreads by the hour', 'Late: blisters, dusky skin, crackling under the fingers, numb', 'Fast heart, low BP, confusion'], do: ['Call the provider and rapid response <b>now</b>. Ask for surgery.', 'Mark the edge and the time.', 'Cultures, antibiotics, fluids per order. Do not wait for crackling: it is often absent.', 'Surgery is the treatment.'] },
      { icon: 'skheel', label: 'New purple skin', when: 'Heel, sacrum, under a device', sev: 'severe', signs: ['Purple, maroon or a blood blister', 'Mushy, hot or cold, painful'], do: ['Pressure off fully, right now.', 'Tell provider and wound nurse. Outline it, chart time and size.', 'Purple in many places, or with no pressure? Think poor blood flow or clotting. Call.'] },
      { icon: 'warn', label: 'Black heel turns wet', when: 'Was dry and stable', sev: 'severe', signs: ['Red rim, soft, draining, smell'], do: ['It is no longer safe to leave. Call today.', 'Check pulses. The team decides on opening it.'] },
      { icon: 'thermo', label: 'Sepsis from a wound', when: 'Any open injury', sev: 'critical', signs: ['Fever or low temperature, fast heart, low BP', 'New confusion'], do: ['Start your sepsis protocol and call.', 'Bone felt in the wound? Say so.'] }
    ]
  };

  /* ---------- 8) case ---------- */
  D.case = {
    title: 'Mr. D, 63: septic shock, on the ventilator',
    intro: 'Deep brown skin. Norepinephrine running, MAP goal 65. Tube feeding. Braden 9.',
    tiles: [{ key: 'mapv', label: 'MAP', unit: 'mmHg' }, { key: 'hr', label: 'HR', unit: '/min' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    ranges: { mapv: { lo: 65, critLo: 60 } },
    start: { mapv: 66, hr: 108, spo2: 95 },
    steps: [
      { label: 'Turn?', vitals: { mapv: 66, hr: 108, spo2: 95 }, ask: 'What do you do?',
        cue: '<b>Day 1, 14:00.</b> Last turn was at 08:00. A fast turn then dropped his MAP to 58. The note says “too unstable to turn.”',
        options: [
          { text: 'Tilt slowly, 10° at first, with help, and wait', ok: true, why: 'MAP dips to 61 and is back at 66 in 6 minutes. Small and slow works. Then a bit more, and heels up.' },
          { text: 'Leave him flat on his back until pressors are off', why: 'That can take days. His sacrum and heels do not have days.' },
          { text: 'Give a fluid bolus, then turn him fast to 90°', why: 'No order, and 90° puts him on the hip bone. A fast turn was the problem.' }
        ], after: { mapv: 66, hr: 106, spo2: 95 } },
      { label: 'Name it', vitals: { mapv: 67, hr: 100, spo2: 96 }, ask: 'What is it?',
        cue: '<b>Day 3.</b> Left heel and sacrum: closed skin, patches <b>darker than the rest, with a purple tone</b>. Cool and mushy. He grimaces when you touch.',
        options: [
          { text: 'Stage 1, since the skin is still closed', why: 'Closed, yes. But purple and mushy means the harm is deep.' },
          { text: 'Normal color for his skin tone, recheck later', why: 'It differs from the skin around it, in color, heat and feel. It hurts.' },
          { text: 'Deep tissue pressure injury, both places', ok: true, why: 'It fits the 6 hours on his back 2 days ago. Shock and pressors add to it.' }
        ] },
      { label: 'First moves', vitals: { mapv: 67, hr: 98, spo2: 96 }, ask: 'What comes first?',
        cue: '<b>Same hour.</b> You outlined both areas. Pulses in the foot are weak but there.',
        options: [
          { text: 'Rub both areas gently to bring the blood back', why: 'Rubbing hurts weak tissue even more.' },
          { text: 'Float heels, off the sacrum, tell the team', ok: true, why: 'Heel boots, side to side at 30°, foam, special mattress. Provider and wound nurse know. Family is told too.' },
          { text: 'Open the purple skin to see how deep it goes', why: 'Never. Closed skin protects him.' }
        ] },
      { label: 'Head of bed', vitals: { mapv: 70, hr: 92, spo2: 96 }, ask: 'What is your plan?',
        cue: '<b>Day 4.</b> Head of bed is at 45° for tube feeding. He slides down again and again. The order says 30 to 45°.',
        options: [
          { text: '30°, knees up a little, slide sheet, foam on', ok: true, why: 'Inside the order. Lungs still protected, less pull on the sacrum.' },
          { text: 'Flat, because his sacrum is now the priority', why: 'On a vent with tube feeding, flat raises the aspiration risk. The order says 30 or more.' },
          { text: 'Stay at 45° and pull him up by the arms', why: 'More sliding and dragging. That tears deep tissue and can hurt his shoulders.' }
        ] },
      { label: 'New pain', vitals: { mapv: 58, hr: 132, spo2: 93 }, ask: 'What do you do?',
        cue: '<b>Day 9, off sedation. The sacrum has opened.</b> The redness grew a hand’s width since noon. He screams at a light touch. The skin <b>crackles</b>. Temp 102.6 °F (39.2 °C).',
        options: [
          { text: 'Wound swab and new foam, wound nurse tomorrow', why: 'This spreads by the hour. Tomorrow is too late.' },
          { text: 'Pain medicine, then check again in 2 hours', why: 'Treat pain, but the pain is the alarm. Call first.' },
          { text: 'Rapid response and surgery to the bedside now', ok: true, why: 'Necrotizing infection until proven otherwise. In the OR within the hour. Antibiotics and fluids per order.' }
        ], after: { mapv: 66, hr: 116, spo2: 95 } }
    ],
    summary: '<b>Small slow turns beat no turns. Purple = deep. Pressure off first. 30° is the meeting point. Pain that does not fit the skin = call surgery.</b> His heel dried to a hard black cover: left alone, dry and floated.'
  };

  /* ---------- 9) exam + quiz ---------- */
  var TP = {
    pi: 'Pressure injury', sf: 'Skin failure (e.g., perfusion injuries)', wo: 'Wounds', nf: 'Necrotizing fasciitis',
    prev: 'pressure injury prevention', dev: 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Supports these topics', icon: 'user', items: [TP.pi, TP.sf, TP.wo, TP.nf] },
      { label: 'Nursing actions', icon: 'check', items: [TP.prev, TP.dev] }
    ],
    source: 'This is a supporting skill, not a numbered test-plan item: it shows up inside questions on the topics above. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on or after November 12, 2025) and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Staging', plan: [TP.pi],
      q: 'Over the sacrum the nurse finds a shallow open area. The bed is pink and moist. No fat, slough or eschar is seen. How is it staged?',
      options: ['Stage 1', 'Stage 2', 'Stage 3', 'Unstageable'], answer: 1,
      why: 'Part of the skin is lost and the dermis shows: stage 2. Stage 1 is closed. Stage 3 shows fat. Unstageable is covered by slough or eschar.' },
    { tag: 'Dark skin', plan: [TP.pi, TP.prev],
      q: 'A patient with dark skin has lain on her back for 5 hours. Her skin is closed. Which check best finds an early injury over the sacrum?',
      options: ['Look only for bright red skin', 'Press the area and wait for it to turn pale', 'Look for open areas, fluid and drainage', 'Feel for heat and firmness, and ask about pain'], answer: 3,
      why: 'On dark skin redness and blanching may not show. A change in temperature, firmness or pain compared with nearby skin is the better clue. Drainage is a late finding.' },
    { tag: 'Healing', plan: [TP.pi, TP.wo],
      q: 'A stage 4 injury has filled in and is now shallow and red. How should the nurse chart it?',
      options: ['Healing stage 4', 'Stage 3, improving', 'Stage 2', 'Unstageable'], answer: 0,
      why: 'Pressure injuries are not staged backward. Lost muscle and fat are replaced by scar, so it stays a stage 4 that is healing.' },
    { tag: 'Heel', plan: [TP.pi, TP.wo],
      q: 'A heel is covered with dry, hard, black eschar. It is firmly attached, with no redness, drainage or softness. What is the best plan?',
      options: ['Soften it with a hydrogel', 'Soak the foot twice a day', 'Keep it dry and float the heel', 'Ask for removal at the bedside today'], answer: 2,
      why: 'Stable, dry heel eschar acts as a cover and is left in place. Keep pressure off and check daily. Call if it becomes red, soft, wet or smelly.' },
    { tag: 'Device', plan: [TP.pi, TP.prev],
      q: 'A patient with an oral breathing tube has a small open sore on the inner lip, under the tube. How is it charted?',
      options: ['Mucosal pressure injury, with no stage', 'Stage 2 pressure injury from a device', 'Stage 1 pressure injury from a device', 'Moisture damage from saliva'], answer: 0,
      why: 'Mucosa does not have the same layers as skin, so it is not staged. Chart the site and the device. Then move the tube and its holder per policy.' },
    { tag: 'Unstable patient', plan: [TP.prev, TP.sf],
      q: 'A patient on two vasopressors drops from MAP 68 to 60 during a quick turn, then recovers in 4 minutes. What should the nurse plan next?',
      options: ['Stop turning until the pressors are off', 'Turn in small, slow steps and reassess', 'Turn quickly to 90° to shorten the stress', 'Raise the pressor without an order first'], answer: 1,
      why: 'He recovered, so he may tolerate slow, small turns with time to settle. Add small shifts between turns. Changing a pressor needs an order or protocol.' },
    { tag: 'Prevention', type: 'sata', plan: [TP.prev, TP.dev],
      q: 'Which actions belong in the skin plan of a ventilated patient with a Braden score of 10?',
      options: ['A pillow under the calves so the heels hang free', 'Massage over red bony spots', 'A 30° side tilt at turns', 'A donut cushion under the sacrum', 'Lifting the foam edge to look at the skin'], answer: [0, 2, 4],
      why: 'Floating heels, a 30° tilt and looking under the foam all protect skin. Massage can harm weak tissue. A ring puts high pressure around its edge.' },
    { tag: 'Look-alike', plan: [TP.wo, TP.pi],
      q: 'A patient with frequent liquid stool has red, wet skin between the buttocks and on both sides. Edges are blurry and the spots are shallow. What fits best?',
      options: ['Stage 2 pressure injury', 'Deep tissue pressure injury', 'Skin tear', 'Incontinence-associated dermatitis'], answer: 3,
      why: 'Folds, both sides, blurry edges and stool point to moisture. Clean gently, use a barrier and treat the cause. Keep turning, because he is also at risk for pressure injury.' },
    { tag: 'Head of bed', plan: [TP.prev],
      q: 'A ventilated, tube-fed patient has an early sacral injury. The order is head of bed 30 to 45°. Which position is best now?',
      options: ['Flat, turned 30° to the side', '45°, on the back', '30°, tilted off the sacrum', '20°, tilted off the sacrum'], answer: 2,
      why: '30° stays inside the order and protects the lungs. It causes less sliding than 45°. The tilt takes the weight off the sacrum.' },
    { tag: 'Emergency', plan: [TP.nf],
      q: 'A leg wound looks only mildly red, but the patient has severe pain, HR 128 and BP 88/50. The redness has doubled in 2 hours. What is the priority?',
      options: ['Get a wound swab and wait for the result', 'Call for urgent surgical review', 'Raise the leg and apply cool packs', 'Wait for crackling before calling'], answer: 1,
      why: 'Pain out of proportion, fast spread and shock point to a necrotizing infection. Early surgery is the treatment. Crackling is late and often absent.' }
  ];

  /* ---------- references ---------- */
  D.refs = {
    list: [
      'Edsberg LE, Black JM, Goldberg M, McNichol L, Moore L, Sieggreen M. Revised National Pressure Ulcer Advisory Panel pressure injury staging system. J Wound Ostomy Continence Nurs. 2016;43(6):585-597. doi:10.1097/WON.0000000000000281',
      'National Pressure Injury Advisory Panel, European Pressure Ulcer Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Quick Reference Guide. The International Guideline. 4th ed. 2026. https://www.internationalguideline.com',
      'Black J, Cox J, Capasso V, et al. Current perspectives on pressure injuries in persons with dark skin tones from the National Pressure Injury Advisory Panel. WCET J. 2023;43(3):18-29. doi:10.33235/wcet.43.3.18-29',
      'Black JM, Brindle CT, Honaker JS. Differential diagnosis of suspected deep tissue injury. Int Wound J. 2016;13(4):531-539. doi:10.1111/iwj.12471',
      'Brindle CT, et al. Turning and repositioning the critically ill patient with hemodynamic instability: a literature review and consensus recommendations. J Wound Ostomy Continence Nurs. 2013;40(3):254-267.',
      'Abbott Nutrition Health Institute. Skin Integrity in Action (infographic with a decision tree by K. Vollman for turning unstable patients). 2026. https://www.anhi.org/resources/printable-materials/infographic/skin-integrity-in-action',
      'Cox J, Roche S. Vasopressors and development of pressure ulcers in adult critical care patients. Am J Crit Care. 2015;24(6):501-510. doi:10.4037/ajcc2015123',
      'Lian C, Zhang J, Wang P, Mao W. Impact of head-of-bed elevation angle on the development of pressure ulcers and pneumonia in patients on mechanical ventilation: a systematic review and meta-analysis. BMC Pulm Med. 2024;24(1):462. doi:10.1186/s12890-024-03270-9. PMID 39300424.',
      'Bergstrom N, Braden BJ, Laguzza A, Holman V. The Braden Scale for predicting pressure sore risk. Nurs Res. 1987;36(4):205-210. PMID 3299278.',
      'Sartelli M, et al. World Society of Emergency Surgery (WSES) guidelines for management of skin and soft tissue infections. World J Emerg Surg. 2014;9:57. doi:10.1186/1749-7922-9-57',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'Checked for this page: all sources only through abstracts and search extracts. No full text could be opened, and the Core Curriculum was not reopened. Staging: the 2016 definitions, in our own words; the 2026 international guideline keeps the same stages. Sources differ: turning every 2 or 3 hours (2026) or 2 to 4 hours (older teaching); head of bed 30° or lower for skin, 30 to 45° for the lungs; Braden cut-offs from 16 to 18. Turning in small steps with a 5 to 10 minute wait comes from one decision tree, not from trials. Dressing choices and look-alike features are common teaching. The Braden Scale is copyrighted: we show only its idea in our own words. The tilt and head-of-bed drawings are simple teaching models, not measurements.',
    disclaimer: 'For education only. Patients are fictional and the wounds are drawings. Always follow provider orders, your skin and wound policies, your wound nurse’s plan, your scope of practice and the product labels.'
  };

  window.SHOCK_DATA = D;
})();
