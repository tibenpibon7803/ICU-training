/*
 * Wound and drain care — a supporting SKILL page in Nursing skills (not a numbered test-plan item of its own; it supports I.C.5f "Wounds").
 * Page data for ShockUI (assets/shock/shock.js: page shell, quiz, exam, refs) + LessonUI (assets/lesson/lesson.js: points, redflags,
 * case) + NgtUI ngtabs, ngdecide (assets/skills/ngt.js) + FoleyUI foorder (assets/skills/foley.js) + WoundUI (assets/skills/wound.js).
 * Audience: bedside nurses.
 *
 * SOURCES, number by number.  [F] = full text read, [S] = search extract or summary only, [T] = usual teaching, no source text found.
 * Only ONE item below is [F]: the wound vac contraindication table. PMC then asked for a CAPTCHA and other sites were not open to us.
 *  - Vac contraindications: cancer in the wound, untreated osteomyelitis, non-enteric or unexplored fistula, dead tissue with eschar still there, silver allergy
 *    (silver foam); foam never straight on exposed vessels, organs, nerves or bowel joins: table 2 of PMC7950903 [F]. Blood thinners = more bleeding risk: FDA, trial protocol [S].
 *  - Vac: 125 mmHg standard: StatPearls [S]. A 2026 Lippincott card gives a range of 50 to 175 [S]. Off no more than 2 h in 24 h, then old dressing out, rinse; change every
 *    48-72 h and at least 3 times a week, infected wounds more often: 3M/KCI guides [S]. A moist dressing while waiting [T].
 *    Sudden or heavy bleeding or bright red blood in tubing or canister: stop therapy, leave the dressing, stop the bleeding, get help: 3M dressing instructions [S].
 *    Pump is MR unsafe and a fire hazard in a hyperbaric chamber, stays outside: KCI V.A.C.Via instructions p. 9 [S]. That page says do NOT clamp the tubing for hyperbaric
 *    treatment, so the page says "unhook by the device guide". Keep the pump away from water [T].
 *    Bleeding was seen in all 6 deaths reported to the FDA by 2009 [S].
 *  - Infection steps (contamination, colonization, local, spreading, systemic); local sign zone under 2 cm; early signs: bleeds easily, pockets, more smell, new pain, slow healing:
 *    IWII 2022 and Wounds International papers [S]. "2 cm" is a guide, not a proof. Example vital signs in the pictures are made up.
 *  - Swab (Levine): rinse first, 1 cm2 of clean living tissue, roll 5 seconds with pressure so fluid comes out, not pus, slough or eschar; before antibiotics; no routine swabs [S].
 *  - Dark skin: redness is unreliable, compare with nearby skin, use touch: Wounds UK 2021, Wounds International [S]. Darker, purple or gray tone [T].
 *  - Necrotizing infection: pain out of proportion; no test may delay surgery: StatPearls, Merck Manual [S]. Crepitus: 18% in one series (AAFP), "almost always" in StatPearls [S]:
 *    the page says "often missing". Pain can be small with diabetic nerve damage: Merck [S].
 *  - Dressings: hydrogel for dry; no film or foam on dry wounds; hydrocolloid for low fluid; alginate, gelling fiber or foam for heavy fluid, alginate sticks when dry and needs a cover;
 *    silver or iodine for germ load: StatPearls "Wound dressings" [S]. Hydrocolloid not on infected wounds: same as the live skin page [S]. Alginate helps small oozing stop [T].
 *  - Skin tear: stop bleeding, clean, ease the flap back, silicone or other non-stick layer, arrow = direction of removal; no strips, film, hydrocolloid, tape: ISTAP summaries,
 *    PMC8684852 abstract, UK pathways [S].
 *  - Packing: moist not wet, loosely, not too much or too little, count and chart pieces in and out, one piece if possible: Open RN, BCcampus, BC provincial procedure [S].
 *  - Clean or sterile: WOCN/APIC 2011 found no agreement for chronic wounds; sterile usually in acute care hospitals [S]. Fresh surgical incision sterile 24-48 h: Lippincott card 2025 [S].
 *  - Incision: held by sutures only for about 4 days: review [S]. Splits typically day 5-8 (StatPearls), others 3-7 or 3-10 [S]. Final strength about 80% [S]. Firm ridge about day 5-9 [T].
 *    Staples or sutures of the trunk 7-14 days, every second one first, strips on: nursing guides [S]. Pink watery gush as a warning [T].
 *  - Evisceration: stay, call, wet sterile saline cover, head only a little up (low Fowler's) with bent knees, nothing by mouth, vital signs, never push back: American Nurse, study guides [S]; moist sterile cover:
 *    PubMed 34969144 [S], same as acute-abdominal-trauma.html.
 *  - Drains: JP 25-50 mL in use, Hemovac up to 500 mL; empty, flatten, then close: Open RN [S]; bulb steps: MSKCC, Penn [S]. Out at under 30 mL in 24 h for 2 days in a row: MSKCC, Penn [S];
 *    20 mL for some implants [S]. Stripping: not enough evidence for or against, very low pressures were measured in chest tubes: review PubMed 18641011 [S].
 *    T-tube: up to 500 mL in the first 24 h, under 200 mL by day 2-3: Lecturio [S]; over 500 mL a day or a sudden stop = call: University of Utah [S]. Bag below the hole, no clamp or flush
 *    without an order, pale stool and yellow skin as signs of a block [T]. Penrose: open drain into gauze, pin or clip against slipping [T].
 *  - Glucose 140-180 mg/dL: same as gi-surgeries.html. CDC 2017: under 200 around surgery; SHEA 2022: 110-150 after surgery [S].
 *  - Burns: 2 mL/kg per % burned as the start for 24 h, adults with 20% or more: ABA summary (AAFP 2025), StatPearls [S]. Half in the
 *    first 8 h counted from the burn, half over the next 16 h: StatPearls and other summaries of the Parkland formula [S]. Children more (3 mL, StatPearls) [S]; electric burns
 *    more (3-4 mL, hospital protocols, from the review) [S]. Other lines of the burn card [T].
 *  - Spreading infection: call now, swab must not delay antibiotics; cold foot without pulse = call now (Merck: acute limb ischemia is an emergency [S]); no heat pack on it [T].
 *  - Colors of belly drains: same as assets/gi/gi-surgery-data.js. Stages, eschar on the heel: same as assets/skills/skin-data.js.
 *
 * PATIENT NUMBERS: case Mr. R, 61: 96, 128/74 (MAP 92) → 112, 104/62 (76) → 92, 122/70 (87) → 128, 88/48 (61) → 102, 108/60 (76).
 * Test-plan wording in D.exam is quoted verbatim, as in assets/site/curriculum.js.
 */
(function () {
  'use strict';
  var D = {};
  var SKIN = 'skin-pressure-injury.html', GIS = '../gastrointestinal/gi-surgeries.html', CT = '../pulmonary/pleural-space-abnormalities.html#tube';

  D.backnav = {
    back: { label: 'Nursing skills', href: 'index.html' },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Nursing skills', href: 'index.html' }, { label: 'Skill: Wounds and drains' }],
    end: 'Done with wounds and drains?',
    endLinks: [
      { label: 'All nursing skills & assessment', href: 'index.html', icon: 'list' },
      { label: 'Related: Skin and pressure injury', href: SKIN, icon: 'skin' },
      { label: 'Related: GI surgeries', href: GIS, icon: 'gi' }
    ]
  };
  D.page = {
    title: 'Wound and Drain Care',
    lead: 'Read it. Measure it. Cover it right. Know when to call.',
    eyebrow: 'Nursing skills · Lines and skin',
    format: { type: 'skill', label: 'Skill', min: 20 },
    hero: ['#0b2545', '#7a2334', '#f2a65a'],
    chips: ['Clean, then look', 'Wet: soak. Dry: add water', 'Count what goes in', 'Bowel out? Never push'],
    sections: [
      { id: 'read', nav: 'Read it', title: 'Read the wound', components: ['ngtabs@readTabs', 'wdread', 'wdmeasure'] },
      { id: 'inf', nav: 'Infected?', title: 'Is it infected?', components: ['ngtabs@infTabs', 'wdinf', 'foorder@swab'] },
      { id: 'dress', nav: 'Dressing', title: 'Pick the dressing', components: ['ngtabs@dressTabs', 'wdcab', 'wdmatch'] },
      { id: 'change', nav: 'Change it', title: 'Change it', components: ['ngtabs@changeTabs', 'foorder@change', 'ngdecide@clean', 'wdpack'] },
      { id: 'cut', nav: 'Incision', title: 'The surgical incision', components: ['ngtabs@cutTabs', 'wddays', 'wdevis'] },
      { id: 'vac', nav: 'Wound vac', title: 'Wound vac', components: ['ngtabs@vacTabs', 'wdvac', 'points@vacPts', 'ngdecide@vacOk'] },
      { id: 'drains', nav: 'Drains', title: 'Drains', components: ['ngtabs@drainTabs', 'wddrain', 'foorder@empty', 'wdtrend', 'points@trouble'] },
      { id: 'block', nav: 'Blockers', title: 'Why won’t it heal?', components: ['ngtabs@blockTabs', 'wdblock', 'wdcard'] },
      { id: 'flags', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: '“Something popped”', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- 1) read it ---------- */
  D.readTabs = { tabs: [{ label: 'Look, smell, ask', icon: 'eye', show: ['wdread'] }, { label: 'Measure it', icon: 'wdruler', show: ['wdmeasure'] }] };
  D.wdread = {
    layers: [
      { id: 'bed', label: 'Bed', icon: 'wdbed', items: [
        { id: 'gran', label: 'Granulation', sev: 'normal', text: '<b>Red, wet, bumpy: healing.</b> New tissue. Keep it moist and leave it in peace.' },
        { id: 'slough', label: 'Slough', sev: 'moderate', text: '<b>Yellow, soft, stringy: dead.</b> It feeds germs. Usually has to come off, by order.' },
        { id: 'eschar', label: 'Eschar', sev: 'severe', text: '<b>Black, dry, leathery: dead.</b> Usually comes off, by the team. <b>Dry and stuck on a heel, or on a foot with poor blood flow: leave it dry.</b>' },
        { id: 'epi', label: 'New skin', sev: 'normal', text: '<b>Pink rim creeping in: closing.</b> Do not tear it off with the dressing.' },
        { id: 'bone', label: 'Bone', sev: 'critical', text: '<b>White, hard, or it taps.</b> Bone or tendon showing: call. Bone infection is possible. Keep it moist.' }] },
      { id: 'edge', label: 'Edge', icon: 'wdedge', items: [
        { id: 'flat', label: 'Attached', sev: 'normal', text: '<b>Edge joins the bed.</b> New skin can walk across.' },
        { id: 'rolled', label: 'Rolled', sev: 'moderate', text: '<b>Edge curls under and is hard.</b> Skin thinks the job is done. The wound is stuck: tell the wound nurse.' },
        { id: 'under', label: 'Undermined', sev: 'severe', text: '<b>A wide pocket under the edge.</b> It is bigger than it looks. Often from pressure or sliding.' },
        { id: 'tunnel', label: 'Tunnel', sev: 'severe', text: '<b>A narrow path, one way.</b> Feel gently with a wet swab. Stop when it stops. No end found? Call.' }] },
      { id: 'fluid', label: 'Fluid', icon: 'droplets', items: [
        { id: 'serous', label: 'Clear', sev: 'normal', text: '<b>Thin, straw color (serous):</b> normal.' },
        { id: 'pink', label: 'Pink', sev: 'normal', text: '<b>Thin, pink (serosanguineous):</b> normal early. <b>A sudden gush from a belly incision: it may be opening.</b>' },
        { id: 'red', label: 'Red', sev: 'severe', text: '<b>Blood.</b> A little after a change is common. Keeps coming? Press and call.' },
        { id: 'pus', label: 'Pus', sev: 'severe', text: '<b>Thick, yellow, green, tan:</b> think infection. (Slough and alginate can look like pus. Rinse, then look.)' }] },
      { id: 'skin', label: 'Skin', icon: 'wdhalo', items: [
        { id: 'ok', label: 'Healthy', sev: 'normal', text: 'Same color, warmth and firmness as the skin farther away.' },
        { id: 'hot', label: 'Hot', sev: 'severe', text: '<b>Redder or darker, warm, swollen.</b> On dark skin red can hide: look for purple or gray, and <b>use the back of your hand</b>.' },
        { id: 'soggy', label: 'Soggy', sev: 'moderate', text: '<b>Pale, wrinkled, wet (macerated).</b> Too much fluid. More soak, change sooner, barrier film.' },
        { id: 'dusky', label: 'Dusky', sev: 'critical', text: '<b>Purple, gray, cool: no blood flow, or a deadly infection.</b> Call now.' },
        { id: 'hard', label: 'Hard', sev: 'severe', text: '<b>Firm like wood.</b> Fluid, pus or infection below. Mark the edge.' }] },
      { id: 'feel', label: 'Smell', icon: 'flask', items: [
        { id: 'smell', label: 'Smell', sev: 'moderate', text: '<b>Rinse first, then smell.</b> Old dressings stink. Still foul after cleaning, or a new smell? Think germs or dead tissue.' },
        { id: 'pain', label: 'Pain 0–10', sev: 'severe', text: '<b>New or growing pain = early warning.</b> Cannot talk? Use a behavior scale. <b>Pain far worse than it looks: surgeon now.</b>' }] }
    ],
    amounts: ['Scant', 'Small', 'Moderate', 'Large'],
    amount: ['', 'Small amount.', 'Moderate: a dressing that soaks.', '<b>Large, or suddenly more? Find out why.</b>'],
    note: 'Drawings are simplified. Is it a pressure injury? Stage it with <a href="' + SKIN + '#stage">Skin and pressure injury</a>.'
  };
  D.wdmeasure = {
    title: 'Drag to the biggest number', steps: [
      { id: 'len', label: 'Length', ask: 'Head to feet. Slide the ruler to the <b>longest</b> line.', slider: 'Length', no: 'Not the longest line yet. Keep sliding.', yes: '<b>6 cm.</b> Length always runs <b>12 to 6 o’clock</b>. 12 is the head.', chart: '6' },
      { id: 'wid', label: 'Width', ask: 'Side to side. Find the <b>widest</b> line.', slider: 'Width', no: 'It gets wider somewhere else.', yes: '<b>4 cm</b>, straight across the length.', chart: '× 4' },
      { id: 'dep', label: 'Depth', ask: 'Wet sterile swab, straight down. Find the <b>deepest</b> spot.', slider: 'Depth', no: 'There is a deeper spot.', yes: '<b>2 cm.</b> Pinch the swab at skin level, then hold it to the ruler.', chart: '× 2 cm.' },
      { id: 'poc', label: 'Pocket', ask: 'Sweep under the edge like a clock hand. Where is the pocket <b>deepest</b>?', slider: 'Under the edge', no: 'Deeper at another hour. Sweep all 12.', yes: '<b>2 cm at 3 o’clock.</b> The pocket starts at 2 and ends at 5.', chart: 'Undermining 2 to 5 o’clock, deepest 2 cm at 3.' }
    ],
    done: '<b>Same way every time.</b> Same position, same clock, after cleaning. Then add bed, fluid, smell, skin and pain.',
    note: 'Some policies use the longest line in any direction. Follow yours. Drawing scale, not a real ruler.'
  };

  /* ---------- 2) infected? ---------- */
  D.infTabs = { tabs: [{ label: 'How far?', icon: 'virus', show: ['wdinf'] }, { label: 'Swab it right', icon: 'wdswab', show: ['foorder@swab'] }] };
  D.wdinf = {
    title: 'How far has it gone?', stages: [
      { id: 'col', label: 'Germs only', sev: 'normal', see: '<b>Colonized.</b> Germs live there. The wound still heals.', act: '<b>Not infected.</b> Clean, cover. No swab, no antibiotic.' },
      { id: 'loc', label: 'Local', sev: 'moderate', see: 'Warm, red, swollen <b>close to the edge (about 2 cm)</b>. Pus, smell, new pain. Early: it bleeds easily and stops shrinking.', act: 'Tell the provider. Clean well, dead tissue off by order, <b>germ-killing dressing</b> for a limited time.' },
      { id: 'spr', label: 'Spreading', sev: 'severe', see: '<b>Past the edge zone.</b> Red streaks, hard skin, wound breaks open.', act: '<b>Mark the border, write the time. Call now.</b> Swab, then antibiotics by mouth or IV, per order. The swab must not delay them. <b>Check for sepsis.</b>' },
      { id: 'sys', label: 'Whole body', sev: 'critical', see: 'Fever or cold, fast heart, confused, BP falling. <b>Sepsis.</b>', act: '<b>Rapid response, sepsis protocol.</b> Lactate, blood cultures, antibiotics, fluids per order.' },
      { id: 'nec', label: 'Flesh-eating: ALARM', sev: 'critical', see: '<b>Pain far worse than it looks.</b> Dusky skin, blisters, crackling under your fingers, spreads by the hour.', act: '<b>Surgeon NOW.</b> Only surgery stops it. No scan or swab may delay it. No crackling? It is often missing.' }
    ],
    dark: '<b>Red may not show.</b> Look for a darker, purple or gray tone and shiny skin. Compare with skin nearby. Feel for heat and hardness.',
    note: 'Older, diabetic or on steroids: signs can be weak. With nerve damage, pain can be missing.'
  };
  D.swab = { title: 'Swab living tissue, not pus', prompt: 'Only if it looks infected and it is ordered. Tap what comes <b>next</b>.', items: [
    { t: 'Rinse the wound with saline', d: 'wash off pus and old dressing', no: 'Rinse first. Pus on top grows the wrong germs.' },
    { t: 'Change gloves, open the sterile swab', d: 'bed looks dry? Wet the tip with sterile saline', no: 'Clean the wound first, then handle the swab with fresh gloves.' },
    { t: 'Pick a clean, red spot of 1 cm', d: 'no slough, no eschar, no pus', no: 'You need the clean bed and an open swab before you choose the spot.' },
    { t: 'Press and roll for 5 seconds', d: 'fluid must come out of the tissue', no: 'Choose the living spot first.' },
    { t: 'Into the tube, label at the bedside', d: 'exact place, time, antibiotics so far', no: 'There is no sample to label yet.' },
    { t: 'Start the ordered antibiotic', d: 'in sepsis, never wait long for a swab', no: 'Culture first, if it causes no delay.' }
  ], done: '<b>Clean, living, press, roll.</b> A swab shows <i>which</i> germ. <b>Your eyes and hands decide if it is infected.</b>' };

  /* ---------- 3) dressings ---------- */
  D.dressTabs = { tabs: [{ label: 'The cabinet', icon: 'wdpad', show: ['wdcab'] }, { label: 'Match game', icon: 'target', show: ['wdmatch'] }] };
  D.wdcab = { title: 'Tap a dressing', items: [
    { id: 'gel', label: 'Hydrogel', wet: [0, 0], use: '<b>Dry wound:</b> adds water, softens dead tissue.', not: 'Wet wounds. <b>Dry black heel, or foot with poor flow.</b>', know: 'Thin layer, only on the bed. Needs a cover.' },
    { id: 'film', label: 'Film', wet: [0, 1], use: '<b>Shallow, almost closed</b>, or as the top cover.', not: 'Wet, infected or <b>fragile skin</b>.', know: 'See-through. Holds no fluid.' },
    { id: 'colloid', label: 'Hydro-colloid', wet: [1, 1], use: '<b>Shallow, clean, little fluid.</b> Stays on for days.', not: '<b>Infected</b>, very wet, deep, fragile skin.', know: 'Makes a yellow gel that smells. Rinse, then judge.' },
    { id: 'foam', label: 'Foam', wet: [2, 3], use: '<b>Wet wounds.</b> Soft, bends over joints, pads.', not: 'Dry wounds: it dries them more.', know: 'A silicone border peels off gently.' },
    { id: 'alginate', label: 'Alginate, fiber', wet: [3, 4], use: '<b>Very wet or deep.</b> Turns to gel. Alginate helps a small ooze stop.', not: '<b>Dry wounds:</b> it sticks. Not for heavy bleeding.', know: 'Needs a cover. The gel can look like pus.' },
    { id: 'silver', label: 'Silver', wet: [1, 4], use: '<b>Infected</b>, or high risk, by order.', not: 'Silver allergy. Not for every clean wound, not for weeks on end.', know: 'It is an add-on: comes in foam, fiber, gel. Does not replace IV antibiotics.' },
    { id: 'non', label: 'Non-stick', wet: [0, 4], use: '<b>Skin tears, grafts, painful wounds.</b> Fluid passes through.', not: 'As the only layer.', know: 'Pad on top. Draw an arrow: which way to peel.' },
    { id: 'gauze', label: 'Moist gauze', wet: [1, 3], use: '<b>Fills deep space.</b> Damp with saline, fluffed.', not: '<b>Dry on a healthy bed:</b> it rips off new tissue.', know: 'Dries out: change more often. Count every piece.' }
  ] };
  D.wdmatch = { title: 'Nine wounds. What goes on?', items: [
    { pic: 'dry', name: 'Dry wound', cue: '<b>Dry</b> shin wound, dull red. Good pulses.', opts: [{ t: 'Alginate + pad', why: 'It sticks to a dry bed.' }, { t: 'Hydrogel + cover', ok: true, why: 'Dry needs water.' }, { t: 'Thick foam', why: 'It pulls out the last water.' }, { t: 'Dry gauze + tape', why: 'It dries, sticks and rips.' }] },
    { pic: 'wet', name: 'Wet wound', cue: '<b>Shallow but soaking.</b> Skin around it is soggy.', opts: [{ t: 'Film + tape', why: 'It holds no fluid. The skin drowns.' }, { t: 'Hydrogel + film', why: 'More water on a wet wound.' }, { t: 'Hydrocolloid', why: 'Too much fluid. It slides off.' }, { t: 'Foam + skin barrier', ok: true, why: 'Soak it up and shield the skin.' }] },
    { pic: 'deep', name: 'Deep wound', cue: '<b>Deep and very wet</b>, clean red bed.', opts: [{ t: 'Fiber rope + cover', ok: true, why: 'Lay it in loosely, down to the bottom. It soaks and comes out whole. Moist gauze also works.' }, { t: 'Film over the hole', why: 'Empty space fills with fluid and pus.' }, { t: 'Hydrocolloid + tape', why: 'Seals an empty, wet cave.' }, { t: 'Gauze, packed tight', why: 'Tight packing cuts off blood flow.' }] },
    { pic: 'slough', name: 'Wound with slough', cue: '<b>Yellow slough, a bit dry.</b> Not a foot. Blood flow is good.', opts: [{ t: 'Scrub until it bleeds', why: 'That tears living tissue too.' }, { t: 'Thick foam + tape', why: 'It pulls out water. This slough needs some.' }, { t: 'Hydrogel + cover', ok: true, why: 'It softens the slough so it can let go. The team may also cut it away.' }, { t: 'Dry gauze + tape', why: 'It hurts and dries.' }] },
    { pic: 'bleed', name: 'Oozing wound', cue: '<b>Small ooze</b> after dead tissue was cut off. 10 minutes of pressure helped.', opts: [{ t: 'Hydrogel + film', why: 'It does nothing for blood.' }, { t: 'Alginate + pad', ok: true, why: 'It soaks and helps clotting. Pulsing or heavy blood: press and call.' }, { t: 'Wound vac at once', why: 'Suction on a bleeding wound can kill.' }, { t: 'Film', why: 'Blood pools under it.' }] },
    { pic: 'inf', name: 'Infected wound', cue: '<b>Pus, heat, smell.</b> Provider has seen it. Dressing?', opts: [{ t: 'Hydrocolloid + tape', why: 'It seals the germs in.' }, { t: 'Hydrogel + film', why: 'Closed and wet: germs love it.' }, { t: 'Leave it 7 days', why: 'Infected wounds need eyes on them often.' }, { t: 'Silver fiber + cover', ok: true, why: 'Kills germs and soaks. Change and check often, per order.' }] },
    { pic: 'tear', name: 'Skin tear', cue: 'Age 84. <b>Skin tear</b> with a flap. Bleeding has stopped.', opts: [{ t: 'Closure strips', why: 'Strong glue tears more skin.' }, { t: 'Silicone non-stick', ok: true, why: 'Ease the flap back, cover, draw the <b>arrow</b>: peel with the flap, not against it.' }, { t: 'Film', why: 'Taking it off makes the next tear.' }, { t: 'Cut the flap off', why: 'A living flap is the best cover.' }] },
    { pic: 'joint', name: 'Elbow wound', cue: '<b>Elbow</b>, shallow, some fluid. She bends it all day.', opts: [{ t: 'Soft bordered foam', ok: true, why: 'It stretches and stays. Put it on with the elbow bent.' }, { t: 'Tight tape ring', why: 'It cuts off blood flow.' }, { t: 'Loose gauze pad', why: 'It is on the floor in an hour.' }, { t: 'Splint for a week', why: 'A stiff joint for a small wound.' }] },
    { pic: 'heel', name: 'Black heel', cue: '<b>Heel: black, dry, stuck.</b> No redness, not soft.', opts: [{ t: 'Hydrogel', why: 'It turns a dry shield into wet, dead tissue.' }, { t: 'Ask to cut it off', why: 'Stable eschar on a heel stays.' }, { t: 'Keep dry, float it', ok: true, why: 'Nature’s cover. Check daily. <b>Red, soft, wet, smelly: call.</b>' }, { t: 'Wet gauze', why: 'Never soak it.' }] }
  ], done: '<b>Dry: add water. Wet: soak. Deep: fill loosely. Infected: open eyes, no seal. Fragile: no glue.</b> The order and the wound nurse’s plan come first.' };

  /* ---------- 4) change it ---------- */
  D.changeTabs = { tabs: [{ label: 'In order', icon: 'list', show: ['foorder@change'] }, { label: 'Clean or sterile?', icon: 'wdglove', show: ['ngdecide@clean'] }, { label: 'Pack and count', icon: 'wdgauze', show: ['wdpack'] }] };
  D.change = { title: 'Eight steps', prompt: 'Tap what comes <b>next</b>.', items: [
    { t: 'Read the order and the last note', d: 'how many pieces went in?', no: 'First know the plan and the number of pieces.' },
    { t: 'Pain medicine, wait until it works', d: 'IV: minutes. By mouth: 30 to 60 minutes', no: 'Not before you know the plan. Then treat pain before you touch.' },
    { t: 'Hands, clean gloves, old dressing off', d: 'stuck? Wet it with saline', no: 'Is the pain medicine working?' },
    { t: 'Packing out: count the pieces', d: 'number out = number charted', no: 'The old cover comes off first.' },
    { t: 'New gloves, clean from the center out', d: 'hands again in between', no: 'Dirty things come out before you clean.' },
    { t: 'Measure, look, smell', d: 'a clean wound tells the truth', no: 'Clean first. Pus and gel hide the bed.' },
    { t: 'Barrier on skin, fill loosely, count in', d: 'leave a tail outside', no: 'Look before you cover.' },
    { t: 'Cover, date it, chart it', d: 'pieces in, size, fluid, skin, pain', no: 'There is no new dressing to chart yet.' }
  ], done: '<b>Pain first. Count out. Clean. Look. Count in.</b>' };
  D.clean = { title: 'Clean or sterile?', a: { label: 'Sterile', icon: 'wdglove' }, b: { label: 'Clean', icon: 'hand' }, items: [
    { cue: 'Belly incision, <b>closed 12 hours ago</b>. The dressing is soaked. You have an order to change it.', ans: 'a', why: 'The skin has not sealed yet. Sterile for the first 24 to 48 hours.' },
    { cue: 'Old leg ulcer, <b>8 months</b>. The plan says no-touch technique.', ans: 'b', why: 'Clean gloves, clean field, <b>sterile dressing and tools</b>. No proof that full sterile heals better here.' },
    { cue: 'Open belly wound in the ICU. A drain and <b>deep packing near the fascia</b>.', ans: 'a', why: 'Fresh, deep, very sick patient. Hospitals usually choose sterile here.' },
    { cue: 'Taking <b>off</b> the old, dirty dressing.', ans: 'b', why: 'Clean gloves off with the dirty dressing. Then hands, then new gloves.' }
  ], done: '<b>Fresh, deep or in the OR yesterday: sterile. Old and chronic: often clean.</b> Experts do not agree on every wound. Your policy decides.' };
  D.wdpack = {
    title: 'Fluff, don’t stuff', amounts: [
      { label: 'Too little', sev: 'severe', text: '<b>The pocket stays empty.</b> Fluid collects, the top closes first, pus stays inside.' },
      { label: 'Just right', sev: 'normal', text: '<b>Damp, fluffed, touching every wall.</b> Pocket filled too. Level with the skin. One long piece beats many small ones.' },
      { label: 'Too much', sev: 'critical', text: '<b>Hard as a cork.</b> It presses on the walls: pain, less blood, dead tissue. Wet gauze on the skin makes it soggy.' }],
    count: { title: 'Now take it out', chart: 'Last note: <b>3 pieces of gauze in.</b> Undermining at 3 o’clock.', n: 3, pull: 'Pull a piece', look: 'Look in the pocket', done: 'That’s all',
      early: '<b>Stop. {n} still inside.</b> A lost piece rots: smell, fever, infection. The count must match.', found: '2 out. The wound looks empty. <b>But the note says 3.</b>', good: '<b>3 in, 3 out.</b> It was hiding under the edge. Not found? Call the provider. Do not repack.' }
  };

  /* ---------- 5) incision ---------- */
  D.cutTabs = { tabs: [{ label: 'Day by day', icon: 'clock', show: ['wddays'] }, { label: 'It opened!', icon: 'warn', show: ['wdevis'] }] };
  D.wddays = {
    title: 'Slide through the days', modes: ['On track', 'Trouble'], bands: [
      { to: 1, label: 'Day 0–1: leave it alone', ok: 'OR dressing stays <b>24 to 48 hours</b>, per order. A little pink on it is fine. <b>Pillow on the belly to cough, sit, stand.</b>', bad: '<b>The dressing fills with blood.</b> Outline it, write the time, press, call the surgeon. Check HR and BP. Do not peel off the OR dressing without an order.' },
      { to: 4, label: 'Day 2–4: only stitches hold it', ok: 'Slight redness and swelling at the edges. Pain gets less each day. <b>The wound has almost no strength yet.</b>', bad: '<b>Redness grows, heat, pus, more pain.</b> It should shrink, not grow. Mark the edge and call. Very fast, awful pain: necrotizing infection, surgeon now.' },
      { to: 9, label: 'Day 5–9: the risky days', ok: 'Redness fades. You can feel a <b>firm ridge</b> under the line. No lifting. Keep splinting.', bad: '<b>Sudden pink, watery gush. “Something popped.”</b> It is opening. Lie down, knees bent, look, call. Bowel out? Next tab.' },
      { to: 21, label: 'Day 10+: staples out', ok: 'By order, belly often <b>day 7 to 14</b>. <b>Every second one first.</b> Edges hold? Take the rest, add strips. Count them.', bad: '<b>A gap opens as you remove.</b> Stop. Leave the rest in. Strips or moist dressing, call the surgeon.' }
    ],
    note: 'Usual pattern, not a promise. Steroids, diabetes, obesity, poor food and coughing slow it down. A scar reaches only about 80% of the old strength.'
  };
  D.wdevis = {
    title: 'Evisceration: what do you do?', who: 'Mr. T, day 7 after bowel surgery. He sneezes. <b>The incision opens and a loop of bowel lies on his belly.</b>',
    acts: [
      { id: 'call', label: 'Stay. Shout for help, surgeon now', icon: 'phone' }, { id: 'pos', label: 'Head only a little up, knees bent', icon: 'bed' }, { id: 'cover', label: 'Cover: sterile, soaked in saline', icon: 'droplets' },
      { id: 'npo', label: 'Nothing by mouth', icon: 'x' }, { id: 'vit', label: 'Vital signs, IV, look for shock', icon: 'pulse' }, { id: 'or', label: 'Get him ready for the OR', icon: 'scalpel' },
      { id: 'push', label: 'Push the bowel back in', icon: 'hand' }, { id: 'dry', label: 'Cover with dry gauze', icon: 'wdgauze' }, { id: 'sit', label: 'Sit him up to breathe', icon: 'user' }, { id: 'leave', label: 'Run to get supplies', icon: 'wdrun' }, { id: 'sip', label: 'Water and a pain pill', icon: 'glass' }],
    first: '<b>Call first.</b> One shout, and others bring supplies while you work.',
    ok: {
      call: '<b>You stay.</b> Others bring sterile towels and warm saline. Tell him what you are doing. Keep him still.',
      pos: '<b>Head only a little up, knees bent.</b> The belly goes slack, less bowel comes out. No coughing or straining.',
      cover: '<b>Sterile towels wet with saline.</b> Keep them wet. Note the color: pink is good, <b>dusky or black: tell the surgeon right away</b>.',
      npo: '<b>He is going to the OR.</b> Ask when he last ate. Pain medicine goes IV, per order.',
      vit: '<b>HR 112, BP 104/62.</b> Repeat every few minutes. IV access, fluids per order.',
      or: 'Consent by the surgeon, blood type, antibiotics per order. Stay with him until handoff.' },
    no: {
      push: '<b>Never push it back.</b> You can twist it, tear it, and carry germs in.',
      dry: '<b>Dry gauze sticks</b> and dries out the bowel.',
      sit: '<b>Sitting up squeezes more bowel out.</b>',
      leave: '<b>Never leave him.</b> Send someone.',
      sip: '<b>Nothing by mouth.</b> Full stomach + anesthesia = danger.' },
    done: '<b>Stay, call, wet cover, knees bent, nothing by mouth.</b> Edges open but no bowel (dehiscence)? Same position, moist sterile cover, surgeon now.'
  };

  /* ---------- 6) wound vac ---------- */
  D.vacTabs = { tabs: [{ label: 'Works, leaks', icon: 'wdvac', show: ['wdvac'] }, { label: 'Must-know', icon: 'star', show: ['points@vacPts'] }, { label: 'Vac or no vac?', icon: 'warn', show: ['ngdecide@vacOk'] }] };
  D.wdvac = {
    title: 'How it works', how: ['<b>Foam</b> fills the wound', '<b>Film</b> seals it', '<b>Pump</b> sucks, edges pull in', '<b>Canister</b> catches fluid'],
    seal: 'Leak alarm! It should read −125. Tap where air gets in.', leaks: [
      { id: 'fold', label: 'Skin fold', leak: true, text: '<b>Leak: skin fold.</b> Dry the skin, press the film flat, add a strip.' },
      { id: 'smooth', label: 'Film on dry, flat skin', leak: false, text: '<b>Tight here.</b> Flat, dry skin holds film best.' },
      { id: 'tube', label: 'Tube pad', leak: true, text: '<b>Leak: around the tube pad.</b> Press it down, patch it. Check for kinks and clamps too.' },
      { id: 'hair', label: 'Hair under the film', leak: true, text: '<b>Leak: hair under the film.</b> Patch now. Next change: clip the hair, no razor.' }],
    done: '<b>−125 mmHg. Foam flat and hard like a raisin.</b> Puffy foam = no suction, whatever the screen says.',
    off: { title: 'How long can it be off?', texts: { zero: '<b>Best: never off.</b> CT, X-ray, travel? Take it along on battery. <b>MRI or hyperbaric chamber: the pump stays outside.</b> Unhook by the device guide, note the time. Keep the pump away from water.', ok: '<b>Up to 2 hours a day, all together.</b> Turn it back on and check the seal.', late: '<b>Over 2 hours: take it out.</b> Wet foam without suction grows germs. Foam out, count, rinse, moist dressing, call the wound team.' } },
    note: '−125 mmHg is the usual setting. Some wounds need less. Follow the order and the device guide.'
  };
  D.vacPts = { items: [
    { icon: 'drop', label: 'Bright red blood', sev: 'critical', text: '<b>Stop the pump. Leave the dressing. Press. Call for help now.</b> A vessel may be open.' },
    { icon: 'list', label: 'Count foam', sev: 'severe', text: '<b>Write the number on the film and in the chart.</b> Same number out. Lost foam = infection.' },
    { icon: 'clock', label: 'Change time', sev: 'info', text: 'Usually every <b>48 to 72 hours</b>, 3 times a week. Infected: more often. <b>Pain medicine first.</b> Foam stuck? Pump off, soak with saline, wait.' },
    { icon: 'wdhalo', label: 'Skin first', sev: 'moderate', text: 'Foam only <b>inside</b> the wound, never on good skin. Film under the tube path, or it makes a pressure injury.' },
    { icon: 'eye', label: 'Each shift', sev: 'info', text: 'Pressure right? Foam flat? Canister: how much, what color? Skin around? No kinks, not lying on the tube?' },
    { icon: 'pill', label: 'Blood thinners', sev: 'severe', text: '<b>More bleeding risk.</b> Also after fresh surgery or near a graft. Check more often. Ask for the plan.' }
  ] };
  D.vacOk = { title: 'Start the vac?', a: { label: 'Can go on', icon: 'check' }, b: { label: 'Stop, ask first', icon: 'warn' }, items: [
    { cue: 'Open belly wound, <b>fascia closed</b>, red clean bed. No bleeding.', ans: 'a', why: 'A classic vac wound, with an order.' },
    { cue: 'Pressure injury, <b>covered by black eschar</b>.', ans: 'b', why: 'Dead tissue must come out first.' },
    { cue: 'Groin wound. You can see the <b>artery graft</b>.', ans: 'b', why: 'Foam on a vessel can tear it open. <b>Never on bare vessels, organs, nerves or bowel joins.</b>' },
    { cue: 'Heel wound with <b>bone infection, not treated yet</b>.', ans: 'b', why: 'Untreated osteomyelitis: treat first.' },
    { cue: 'Deep diabetic foot wound, <b>dead tissue removed</b>, blood flow checked.', ans: 'a', why: 'Clean bed, good flow. With an order.' },
    { cue: 'Breast wound with <b>cancer in it</b>.', ans: 'b', why: 'Growth signals could feed it. Comfort care can be an exception: the team decides.' },
    { cue: 'Green fluid from a hole <b>nobody has looked into</b>.', ans: 'b', why: 'It may be a tunnel to an organ (fistula). Explore first.' }
  ], done: '<b>No vac on: cancer, black eschar, untreated bone infection, unknown holes, bare vessels or organs.</b> Active bleeding: never.' };

  /* ---------- 7) drains ---------- */
  D.drainTabs = { tabs: [{ label: 'Which one?', icon: 'wdbulb', show: ['wddrain'] }, { label: 'Empty it', icon: 'list', show: ['foorder@empty'] }, { label: 'Read the trend', icon: 'wdchart', show: ['wdtrend'] }, { label: 'Trouble', icon: 'warn', show: ['points@trouble'] }] };
  D.wddrain = { items: [
    { id: 'jp', label: 'JP, Blake', pull: '<b>Squeezed bulb.</b> Gentle suction. Blake: same bulb, softer tube.', empty: 'At <b>half full</b>, and each shift. A full bulb does not pull.', watch: '<b>Bulb round again = no suction.</b> Full? Open plug? Hole in the seal?' },
    { id: 'hemo', label: 'Hemovac', pull: '<b>Flat spring can.</b> Stronger, bigger: up to about 500 mL.', empty: 'Half full or each shift. Open, pour, <b>press flat on a table</b>, close.', watch: 'Common after joint and spine surgery. <b>Popped up = no suction.</b>' },
    { id: 'pen', label: 'Penrose', pull: '<b>No suction.</b> A soft, flat tube. Fluid runs along it into gauze.', empty: 'Nothing to empty. <b>Change the gauze, count or weigh it.</b>', watch: 'It is open: germs can walk in. A pin or clip stops it from slipping inside.' },
    { id: 'chest', label: 'Chest tube', pull: 'Air and blood from around the lung.', empty: '<b>Never emptied.</b> Mark the level. Keep it low and upright.', watch: 'Its own rules: see <a href="' + CT + '">Chest tubes</a>.' },
    { id: 'ttube', label: 'T-tube', pull: '<b>Gravity only.</b> Drains bile from the bile duct.', empty: 'Up to 500 mL on day 1, under 200 by day 2–3. <b>Green-gold is normal here.</b> Bag below the hole.', watch: '<b>No clamp, no flush without an order.</b> Yellow skin, pale stool, fever, sudden stop, or over 500 mL a day: call.' }
  ] };
  D.empty = { title: 'Empty the bulb', prompt: 'Tap what comes <b>next</b>.', items: [
    { t: 'Hands, gloves, cup ready', d: 'two drains? Two cups, labeled 1 and 2', no: 'Get ready first.' },
    { t: 'Open the plug, away from your face', d: 'the bulb fills with air: normal', no: 'Gloves and cup first.' },
    { t: 'Tip it and pour all fluid into the cup', d: 'don’t let the plug touch the cup', no: 'The plug is still closed.' },
    { t: 'Wipe the plug with alcohol', d: 'keep the port clean', no: 'Empty it first.' },
    { t: 'Squeeze the bulb flat', d: 'this makes the suction', no: 'Clean the plug before you squeeze.' },
    { t: 'Plug it while you still squeeze', d: 'let go first = no suction', no: 'Close it now and you trap the air. Squeeze first.' },
    { t: 'Let go. Does it stay flat?', d: 'round again? Leak or open plug', no: 'It is not closed yet.' },
    { t: 'Pin it below the wound, measure, chart', d: 'pin to the gown, not the sheet. Amount, color, smell', no: 'Is the suction back?' }
  ], done: '<b>Open, pour, wipe, squeeze, plug.</b> No squeeze, no suction.' };
  D.wdtrend = { title: 'What is this drain telling you?', unit: 'mL', items: [
    { label: 'Drying up', bars: [140, 80, 45, 25, 20], names: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'], color: ['#d94f55', '#e58a80', '#f0ab9c', '#f5cfa8', '#f5e3a8'], line: 30, sev: 'normal', text: '<b>Less, paler, slowly: healing.</b> Under about 30 mL a day, 2 days in a row: ask if it can come out. The surgeon decides.' },
    { label: 'Sudden zero', bars: [60, 55, 50, 0, 0], names: ['8 am', '10 am', 'noon', '2 pm', '4 pm'], color: ['#e58a80', '#e58a80', '#e58a80', '#e58a80', '#e58a80'], sev: 'severe', text: '<b>From 50 to 0 is not healing. It is blocked.</b> Kink? Lying on it? Bulb round, so no suction? Clot? Swelling or fluid around the tube? <b>Call.</b> Strip or milk only if ordered.' },
    { label: 'Sudden red', bars: [25, 20, 25, 110, 160], names: ['8 am', '9 am', '10 am', '11 am', 'noon'], color: ['#f0ab9c', '#f0ab9c', '#f0ab9c', '#c1121f', '#c1121f'], sev: 'critical', text: '<b>Bright red and fast: bleeding.</b> Surgeon now. HR, BP, belly, Hgb, two IVs, blood ready. <b>Do not clamp it.</b>' },
    { label: 'Color change', bars: [90, 70, 60, 85, 120], names: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'], color: ['#d94f55', '#e58a80', '#f0ab9c', '#a98d3a', '#7b5426'], sev: 'critical', text: '<b>Brown, like stool, on day 5: the bowel join leaks.</b> Call now, nothing by mouth. More colors: <a href="' + GIS + '#drain">GI surgeries</a>.' }
  ] };
  D.trouble = { items: [
    { icon: 'droplets', label: 'Green, gold', sev: 'critical', text: '<b>Bile: normal only in a T-tube or bile drain.</b> In any other drain it is a leak. Call now.' },
    { icon: 'virus', label: 'Cloudy, smelly', sev: 'severe', text: '<b>Think infection or a leak.</b> Fever? Fast heart? Call. Ask about a culture.' },
    { icon: 'refresh', label: 'Strip it?', sev: 'moderate', text: '<b>Only if ordered.</b> It makes strong suction inside. First: undo kinks, move the patient, check the bulb.' },
    { icon: 'drop', label: 'Leaks at the skin', sev: 'moderate', text: 'Often the tube is <b>blocked</b> or has slipped. Side holes showing? Dry gauze, protect the skin, call.' },
    { icon: 'warn', label: 'It fell out', sev: 'severe', text: '<b>Never push it back.</b> Sterile dressing, check that the tip is whole, call the surgeon.' },
    { icon: 'check', label: 'Ready to come out', sev: 'normal', text: '<b>Little, clear, two days in a row. Order in hand.</b> Pain medicine, suction off, one smooth pull. <b>Stuck? Stop and call.</b> Tip whole? Dressing on.' }
  ] };

  /* ---------- 8) blockers + burns ---------- */
  D.blockTabs = { tabs: [{ label: 'Healing blockers', icon: 'x', show: ['wdblock'] }, { label: 'Burns in one card', icon: 'flame', show: ['wdcard'] }] };
  D.wdblock = { title: 'Remove what blocks it', start: '<b>The best dressing fails if the body cannot heal.</b> Tap each blocker.', items: [
    { id: 'pre', label: 'Pressure', icon: 'wdpress', why: 'Squeezed skin gets no blood.', act: 'Off the wound, all the time. Turn, float heels.' },
    { id: 'flow', label: 'Poor flow', icon: 'vessel', why: 'No blood, no oxygen, no healing.', act: 'Feel pulses. <b>Cold, no pulse? Call now.</b> Keep the whole patient warm, <b>no heat pack on the foot</b>. Fluids and MAP goal per order. <b>No tight wraps</b> before flow is checked.' },
    { id: 'sug', label: 'Sugar', icon: 'drop', why: 'High sugar feeds germs and slows white cells.', act: 'ICU range usually <b>140 to 180 mg/dL</b>, per protocol.' },
    { id: 'pro', label: 'Protein', icon: 'wdfood', why: 'Skin is built from protein. Big wounds leak it.', act: 'Dietitian early. Feed early. <b>Don’t let feeds sit on hold.</b>' },
    { id: 'inf', label: 'Infection', icon: 'virus', why: 'Germs eat the new tissue.', act: 'Hands. Clean. Dead tissue off. Tell early.' },
    { id: 'ste', label: 'Steroids', icon: 'pill', why: 'They slow repair and <b>hide redness and fever</b>.', act: '<b>Never stop them on your own.</b> Ask for the lowest dose. Watch closer.' },
    { id: 'smo', label: 'Smoking', icon: 'wdsmoke', why: 'Tight vessels, less oxygen.', act: 'Offer help today. Even a few weeks help.' },
    { id: 'wet', label: 'Too wet, dry', icon: 'droplets', why: 'Cells need moist, not soup, not crust.', act: 'Match the dressing. Recheck at each change.' }
  ], done: 'Not all can be fixed. Each one helps. No smaller after 2 weeks of good care? Ask for a new plan.' };
  D.wdcard = { icon: 'flame', title: 'Burn: the first minutes', rows: [
    ['First', 'Stop the heat. Clothes, rings, watch off. <b>Dry, clean sheet. Keep warm.</b> No ice.'],
    ['Airway', '<b>Soot, hoarse, burned face, fire in a closed room:</b> intubation may be needed early. 100% oxygen: think carbon monoxide.'],
    ['Fluid', '<b>Adult, 20% of the body or more:</b> lactated Ringer’s by formula, per order. Many start at <b>2 mL × kg × % burned</b> for the first 24 hours: <b>half in the first 8 hours after the burn</b>, half in the next 16. Urine output steers it. Children and electric burns often need more.'],
    ['Watch', 'A burn <b>all the way around</b> an arm, leg or chest can choke it. Check pulses and breathing. Surgeon.'],
    ['Send', 'Ask a <b>burn center</b>: big or deep burns, face, hands, feet, genitals, joints, electric, chemical, breathed smoke.']
  ], foot: 'Red-only skin does not count in the %. Tetanus shot and pain medicine IV, per order.' };

  /* ---------- 9) red flags ---------- */
  D.redflags = { labels: { all: 'All' }, items: [
    { icon: 'warn', label: 'Bowel is out', when: 'Often day 5–8', sev: 'critical', signs: ['“Something popped”', 'Pink, watery gush'], do: ['Stay, call. Wet sterile cover, knees bent, nothing by mouth', '<b>Never push back</b>'] },
    { icon: 'flame', label: 'Pain far worse than it looks', when: 'Any wound', sev: 'critical', signs: ['Dusky, blisters, crackling', 'Border moves within hours'], do: ['Surgeon now, sepsis protocol', 'Mark the edge, write the time'] },
    { icon: 'wdvac', label: 'Bright red in the vac', when: 'Any time', sev: 'critical', signs: ['Red tubing, canister fills', 'HR up, BP down'], do: ['Pump off, <b>leave the dressing</b>, press', 'Rapid response, blood ready'] },
    { icon: 'wdbulb', label: 'Drain stops at once', when: 'It was running', sev: 'severe', signs: ['50 mL, then 0', 'Swelling, leaks at the skin'], do: ['Kinks, bulb, position. Then call', 'Bleeding can hide behind a clot'] },
    { icon: 'gi', label: 'Stool or bile in the drain', when: 'Belly surgery', sev: 'critical', signs: ['Brown, green, foul', 'Fast heart, hard belly'], do: ['Surgeon now, nothing by mouth', 'Expect a scan or the OR'] },
    { icon: 'list', label: 'Count does not match', when: 'Packing, foam', sev: 'severe', signs: ['3 in, 2 out'], do: ['Look under the edge. Call', 'Do not repack until found'] }
  ] };

  /* ---------- 10) case ---------- */
  D.case = {
    title: 'Mr. R, 61, day 6 after colon surgery',
    intro: 'Emergency surgery through a long belly cut. COPD with a bad cough. Prednisone for years.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'map', label: 'MAP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }],
    start: { hr: 96, sbp: 128, dbp: 74, spo2: 93 },
    steps: [
      { label: 'Look', cue: 'He coughs hard. “Something popped.” The dry dressing is suddenly <b>soaked with pink, watery fluid</b>.', options: [
        { text: 'Add a thick pad and look again in 2 hours', why: 'You cover the warning. The wound may be opening right now.' },
        { text: 'Lay him back, knees bent, look under it', ok: true, why: 'Pink gush + pop + day 6 = opening until proven otherwise. Less pull first, then look.' },
        { text: 'Help him to the chair so he coughs better', why: 'Upright and coughing pushes the belly out.' },
        { text: 'Send a swab of the fluid to the lab', why: 'This is not about germs. It is about the wall.' }] },
      { label: 'Act', cue: 'The incision is open 3 inches. <b>A pink loop of bowel is showing.</b> You called for help.', vitals: { hr: 112, sbp: 104, dbp: 62, spo2: 93 }, options: [
        { text: 'Ease it back in with sterile gloves', why: 'It can twist or tear. Germs go in with it.' },
        { text: 'Dry sterile gauze and a tight binder', why: 'Dry sticks. Tight cuts off the bowel’s blood.' },
        { text: 'Leave it open so the surgeon can see', why: 'Bowel dries out within minutes.' },
        { text: 'Sterile towels wet with saline, keep wet', ok: true, why: 'Moist and clean. You check its color. Someone gets IV access and vital signs.' }] },
      { label: 'Prepare', cue: 'The surgeon is coming. Pain 8 of 10. His wife holds a cup of water and his pain pill.', options: [
        { text: 'Pain medicine IV per order, no water', ok: true, why: 'He goes to the OR. Nothing by mouth. <b>Tell the team about the prednisone:</b> he may need stress-dose steroids.' },
        { text: 'The pill with only one small sip', why: 'Anesthesia is minutes away. And he hurts now.' },
        { text: 'No pain medicine until he signs consent', why: 'Do not leave him in pain. The surgeon gets the consent and judges if he can decide.' },
        { text: 'Ice chips, because they are not a drink', why: 'They melt. Nothing means nothing.' }] },
      { label: 'Vac alarm', cue: '<b>Four days later.</b> Fascia repaired, skin left open, wound vac at −125. Back from a long day of tests: <b>the pump was off for 3 hours.</b> Foam is puffy.', vitals: { hr: 92, sbp: 122, dbp: 70, spo2: 94 }, options: [
        { text: 'Turn it on again, then raise the suction', why: 'Three hours of warm, wet foam. More suction does not clean it. And it is not your setting to change.' },
        { text: 'Leave it off until the next planned change', why: 'Then it sits even longer.' },
        { text: 'Foam out, count it, moist dressing, call', ok: true, why: 'Over 2 hours: take it out. The chart says 2 pieces. You take out 2. The wound nurse puts a new one on.' },
        { text: 'Patch the film and send the alarm to silent', why: 'A good seal over old foam is still old foam.' }] },
      { label: 'Red', cue: '<b>That night.</b> New vac is on. The tubing turns <b>bright red</b>. 200 mL in the canister in minutes.', vitals: { hr: 128, sbp: 88, dbp: 48, spo2: 93 }, options: [
        { text: 'Pull out the foam to find the vessel', why: 'You could rip off the only plug. The surgeon opens it, ready to repair.' },
        { text: 'Pump off, leave dressing, press, call', ok: true, why: 'Suction off first. Firm pressure over the dressing. Rapid response, surgeon, blood.' },
        { text: 'Change the full canister and chart it', why: 'That helps the pump drain him faster.' },
        { text: 'Lower the suction to −75 and watch', why: 'Any suction on an open vessel is too much.' }], after: { hr: 102, sbp: 108, dbp: 60, spo2: 95 } }
    ],
    summary: '<b>Pop + pink gush = look and call. Bowel: wet cover, knees bent, never push. Vac off over 2 hours: out. Vac red: off, press, call.</b> A small vessel was tied in the OR. He went home with a closing wound.'
  };

  /* ---------- 11) exam panel + questions ---------- */
  var TP = {
    wo: 'Wounds', nf: 'Necrotizing fasciitis', cel: 'Cellulitis', pi: 'Pressure injury', gis: 'GI surgeries (e.g., Whipple, esophagectomy, resections)',
    dev: 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)', drains: 'gastrointestinal drains'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Integumentary (Wounds = I.C.5f)', icon: 'hand', items: [TP.wo, TP.nf, TP.cel, { text: TP.pi, href: SKIN }] },
      { label: 'Gastrointestinal', icon: 'gi', items: [{ text: TP.gis, href: GIS }] },
      { label: 'Nursing actions', icon: 'check', items: [TP.dev, TP.drains] }
    ],
    source: 'A supporting skill, not a numbered test-plan item of its own. It supports item I.C.5f, Wounds. Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan and Testable Nursing Actions.'
  };
  D.quiz = [
    { tag: 'Evisceration', plan: [TP.wo, TP.gis], q: 'Day 7 after a bowel resection, Ms. L coughs and a loop of bowel comes through her incision. The nurse has called for help. What comes next?',
      options: ['Slide the bowel back in with sterile gloves', 'Cover it with sterile dressings wet with saline', 'Cover it with dry sterile gauze and a binder', 'Raise the head of the bed to help her breathe'], answer: 1,
      why: 'Bowel dries out and dies. A wet sterile cover protects it. Head only a little up, knees bent, nothing by mouth. Pushing it back can twist or tear it. Sitting up pushes more out.' },
    { tag: 'Vac bleeding', plan: [TP.dev, TP.wo], q: 'Mr. D has a wound vac on his groin. The tubing turns bright red and the canister is filling fast. What should the nurse do first?',
      options: ['Take out the foam and look for the vessel', 'Change the canister and measure the blood', 'Lower the suction and check again soon', 'Turn off the pump and press over the dressing'], answer: 3,
      why: 'Suction keeps the vessel bleeding. Stop it, leave the dressing in place, press, and call for emergency help. Pulling the foam can open the vessel more.' },
    { tag: 'Vac off', plan: [TP.dev], q: 'After a long MRI and a delay, a wound vac has been off for 3 hours. What is the best action?',
      options: ['Remove the foam, count it, place a moist dressing', 'Turn it on again and note the time in the chart', 'Turn it on at a higher setting for 3 hours', 'Keep the foam in until the planned change'], answer: 0,
      why: 'More than 2 hours off in a day lets germs grow in the wet foam. Take it out, rinse, cover the wound with a moist dressing, and arrange a new vac dressing.' },
    { tag: 'Necrotizing infection', plan: [TP.nf], q: 'Mr. P has a small leg wound with mild redness. He screams when the skin next to it is touched. An hour later the edge is dusky and has moved 2 inches. What is the priority?',
      options: ['Mark the border and check it again in 4 hours', 'Swab the wound and wait for the result', 'Call the surgeon for an emergency evaluation', 'Raise the leg and put on a silver dressing'], answer: 2,
      why: 'Pain far worse than the skin looks, dusky color and fast spread mean necrotizing infection. Surgery is the treatment. Marking the edge is right, but waiting is not. Swabs and scans must not delay it.' },
    { tag: 'Dressing choice', plan: [TP.wo], q: 'A deep sacral wound is clean and red, with a large amount of clear fluid. The skin around it is pale and wrinkled. Which plan fits best?',
      options: ['Hydrogel in the wound, changed twice a day', 'Transparent film over the wound, left for a week', 'Fiber or alginate laid in loosely, plus a skin barrier', 'Dry gauze packed firmly to stop the fluid'], answer: 2,
      why: 'Deep and wet: fill loosely with something that soaks. The soggy skin needs a barrier. Hydrogel adds water, film traps it, and firm packing cuts blood flow.' },
    { tag: 'Black heel', plan: [TP.pi, TP.wo], q: 'Mrs. W has weak foot pulses. Her heel has a dry, black, firmly stuck cover. The skin around it is not red or soft. Which order should the nurse question?',
      options: ['Hydrogel to the heel twice a day', 'Heel off the bed at all times', 'Heel check every shift', 'Blood flow test of the leg'], answer: 0,
      why: 'Dry, stable eschar on a heel or a foot with poor flow protects like a lid. Wetting it invites infection. Keep it dry, float it, and call if it gets red, soft, wet or smelly.' },
    { tag: 'JP drain', plan: [TP.drains], q: 'The nurse empties a JP drain. When is the plug put back?',
      options: ['After the bulb has filled with air by itself', 'After the bulb is hung below the bed', 'Before the bulb is squeezed', 'While the bulb is squeezed flat'], answer: 3,
      why: 'The squeezed bulb wants to open, and that pulls fluid out. If you plug a round bulb, there is no suction.' },
    { tag: 'Drain trend', plan: [TP.drains, TP.gis], q: 'A belly drain gave 50 to 60 mL every 2 hours. In the last 4 hours it gave nothing. The gauze around it is wet and HR has gone from 84 to 108. What does this most likely mean?',
      options: ['The wound has healed and the drain can come out', 'The drain is blocked and fluid is building up', 'The patient needs more IV fluid to restart the drain', 'The suction is too strong for the wound'], answer: 1,
      why: 'Healing slows a drain little by little. A sudden stop, a leak around the tube and a rising heart rate mean it is blocked. Check for kinks and bulb suction, and call the surgeon. Blood or a leak can hide inside.' },
    { tag: 'Swab', plan: [TP.wo, TP.cel], q: 'A wound swab is ordered. Which technique gives the most useful result?',
      options: ['Rinse, then press and roll on clean red tissue', 'Collect the thick pus before any cleaning', 'Rinse, then roll the swab over yellow slough', 'Wipe lightly across the skin edges all around'], answer: 0,
      why: 'Germs that matter are in the living tissue. Rinse, pick a clean 1 cm spot, press and roll for 5 seconds so that fluid comes out. Pus, slough and skin grow germs that may not be the cause.' },
    { type: 'sata', tag: 'Dressing change', plan: [TP.wo], q: 'The nurse will change deep packing. The last note says “2 pieces in.” Which actions are correct? Select all that apply.',
      options: ['Give pain medicine and let it work first', 'Fill the pocket firmly so that nothing moves', 'Count the pieces that come out', 'Judge the smell before rinsing', 'Chart the number of new pieces'], answer: [0, 2, 4],
      why: 'Pain first, count out, count in. Packing is loose, because pressure harms tissue. Old dressings smell, so rinse before you judge.' }
  ];

  D.refs = {
    list: [
      'International Wound Infection Institute. Wound Infection in Clinical Practice: consensus document, 2022 update. Wounds International. 2022. Journal version: PubMed 36475844.',
      'Orgill DP, Bayer LR. Negative pressure wound therapy: past, present and future. Int Wound J. 2013;10(Suppl 1):15-19. PMC7950903, table 2 (contraindications).',
      '3M (KCI). V.A.C. Therapy patient guides, V.A.C.Via instructions for use (MRI and hyperbaric warnings, page 9), and V.A.C. GranuFoam dressing instructions for use.',
      'US Food and Drug Administration. Safety notices on negative pressure wound therapy systems. 2009 and 2011 (archived).',
      'StatPearls: Wound dressings; Negative pressure wound therapy; Wound dehiscence; Burn fluid resuscitation. NCBI Bookshelf and statpearls.com.',
      'Merck Manual Professional Version. Necrotizing soft-tissue infection. merckmanuals.com.',
      'Necrotizing soft tissue infections: a primary care review. Am Fam Physician. 2003;68(2):323.',
      'International Skin Tear Advisory Panel. Best practice recommendations for skin tears. Wounds International. 2018; update 2025.',
      'Wounds UK. Addressing skin tone bias in wound care: assessing signs and symptoms in people with dark skin tones. Best practice statement. 2021.',
      'Sample procurement for cultures of infected wounds: a systematic review. PubMed 27068349.',
      'Open RN. Nursing Skills, chapters 20.12 and 20.13: wound packing and drain management checklists. wtcs.pressbooks.pub/nursingskills.',
      'BCcampus. Clinical Procedures for Safer Patient Care, chapter 4: Wound care. opentextbc.ca/clinicalskills.',
      'Memorial Sloan Kettering Cancer Center. Caring for your Jackson-Pratt drain. mskcc.org.',
      'Is manipulation of mediastinal chest drains useful or harmful after cardiac surgery? PubMed 18641011.',
      'American Nurse. Wound dehiscence. myamericannurse.com.',
      'Lippincott NursingCenter. Pocket cards: Surgical site infection prevention (February 2025); Negative pressure wound therapy (January 2026).',
      'Guo S, DiPietro LA. Factors affecting wound healing. J Dent Res. 2010. PMC2903966.',
      'Resuscitation of patients with burns: guidelines from the American Burn Association. Am Fam Physician. August 2025. (Half in the first 8 hours: StatPearls, Burn fluid resuscitation.)',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: only the wound vac contraindication table was read in full. Everything else comes from search extracts and summaries. Usual teaching without a source text: the firm ridge on day 5–9, the pink gush, emptying at half full, waiting times for pain medicine, T-tube bag height, clamping and signs of a block, the 2-week check, Penrose care, no heat pack on a cold foot, vac pump away from water, most lines of the burn card. Sources differ on: when an incision splits (day 3 to 10), how often crackling is felt, clean or sterile for old wounds, glucose after surgery (under 200, 140–180, or 110–150 mg/dL), burn fluid (2 or 4 mL per kg per %), stripping drains. Your order, policy, wound nurse and the device guide come first.',
    disclaimer: 'For education only. Patients are fictional and pictures are simplified. Follow provider orders, your unit’s policy and the device instructions, and get checked off before you do these skills on a patient.'
  };

  window.SHOCK_DATA = D;
})();
