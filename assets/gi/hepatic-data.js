/*
 * Hepatic failure and coma — STANDARD-format lesson (Gastrointestinal 3f). Page data for ShockUI + CardioUI (meds) + LessonUI (points, redflags, case)
 * + LiverUI (lvjobs, lvtwo, lvhe, lvstool, lvnac, lvportal, lvalb; formats at the top of assets/gi/liver.js).
 *
 * SOURCES. [F] = full text read. [S] = abstract, excerpt or search summary ONLY. [T] = common teaching, no source opened. NO full text could be opened for this page: every number is [S] or [T].
 *  ENCEPHALOPATHY
 *  [S] AASLD/EASL 2014 (Vilstrup): grade with West Haven; lactulose 25 mL every 1-2 h until at least 2 soft stools a day, then titrate to 2-3 (the EASL copy prints "every 12 h": sources differ);
 *      too much lactulose: aspiration, dehydration, high sodium, sore skin; more lactulose is not the answer when it does not work.
 *  [S] ACG 2026 (Bajaj, Am J Gastroenterol 121:588-618): no routine ammonia to guide treatment; rifaximin added to lactulose in acute overt HE suggested (low certainty); protein 1.2-1.5 g/kg/day, no restriction; GCS for high grades.
 *      EASL differs: ammonia should be measured, and a normal value makes HE doubtful. 2024 hospital study: ammonia did not match grade or time to recovery.
 *  [S] Rifaximin 550 mg twice a day (reviews). Triggers: GI bleed, infection, constipation, dehydration, kidney injury, low K / low Na, diuretics, opioids, benzodiazepines, missed lactulose (reviews, PMC5717881). HE after TIPS 20-50% (reviews).
 *  [S] EASL 2017 (acute liver failure): intubate in grade 3-4. In cirrhosis: by GCS and airway protection (AMBOSS).   [T] low K makes the kidney produce more ammonia; the drawn signs are a simplified reading of West Haven in our own words.
 *  ACUTE LIVER FAILURE
 *  [S] Definition: INR 1.5 or more + any encephalopathy, no cirrhosis before, under 26 weeks (StatPearls NBK482374, Merck). Commonest US cause acetaminophen (AASLD fellow network).
 *  [S] ACG 2023 (Shingina, Am J Gastroenterol 118:1128-1153): NAC early for acetaminophen, IV NAC suggested for other causes; no routine correction of INR without bleeding or a high-risk procedure; 3% saline bolus or drip,
 *      sodium kept UNDER 160; early CRRT suggested for high ammonia with grade 2 or higher (Healio summary); norepinephrine, then vasopressin.
 *  [S] Sodium range: 145-150 (reviews), 145-155 (SCCM 2023 summary, Semin Liver Dis table), EASL 140-145 with high ICP: SOURCES DIFFER, 145-150 was NOT found in the ACG text.
 *  [S] Head up 30 degrees, no fever, no low or high glucose (EASL 2017). Ammonia > 150 micromol/L: higher risk of brain swelling (AMBOSS, SCCM). Glucose EVERY HOUR: [T] (sources only say "frequent").
 *  [S] NAC label (DailyMed): 150 mg/kg over 1 h, 50 mg/kg over 4 h, 100 mg/kg over 16 h = 300 mg/kg over 21 h; flushing 30-60 min after the start, often settles by itself; anything more = treat as a reaction.
 *      Over 100 kg: capped at 15 g, 5 g, 10 g (PDR Acetadote summary, GlobalRPh; the review also reports this row in current DailyMed labels, not opened here). Two-bag plan 200 mg/kg over 4 h + 100 mg/kg over 16 h exists (Epocrates, label excerpt): protocols differ.
 *      Ontario Poison Centre: skin signs: antihistamine, go on; airway or low BP: stop, treat, restart after 1 h. Reactions 8.2% of 6,455 courses.   [T] in liver failure NAC often runs longer than 21 h.
 *  [S] King's College (PMC2933761, PMC4057534): acetaminophen: arterial pH < 7.3 after fluids, OR all three INR > 6.5 + creatinine > 3.4 + grade 3-4. Other causes: INR > 6.5 alone, or 3 of 5. Misses some patients.
 *  PORTAL HYPERTENSION
 *  [S] SBP: PMN 250 or more; ceftriaxone or cefotaxime; albumin 1.5 g/kg day 1, 1 g/kg day 3 (Merck Manual; Vanderbilt caps a dose at 100 g); repeat tap about 48 h (Vanderbilt).
 *  [S] Albumin 6-8 g per liter, tap over 5 L (AASLD 2021, Biggins, CCJM review).   INR and platelets need no correction before a tap (AASLD, AGA, EASL, SIR, ISTH via a review).
 *  [S] Terlivaz label: 0.85 mg slow IV over 2 min every 6 h days 1-3; day 4: creatinine at or above the start = stop, down less than 30% = 1.7 mg; boxed warning: serious or fatal respiratory failure (14% vs 5%);
 *      do not start with SpO2 < 90%, continuous pulse oximetry, stop below 90%; more risk with fluid overload or ACLF grade 3; unlikely to help with creatinine > 5.   [T] belly pain, cold fingers = squeezed vessels.
 *  [S] Norepinephrine for HRS: 0.5 mg/h, steps of 0.5, up to 3 mg/h (drug reference) = 8 to 50 mcg/min; MAP 10 above the start (study). Off-label.
 *  [S] HRS is a diagnosis of exclusion: rule out a blocked outlet, shock, nephrotoxins (AMBOSS, AASLD criteria in reviews).   [T] catheter and bladder check at the bedside.
 *  [S] HRS: 48 h of albumin is no longer required for the diagnosis (ADQI/ICA 2024). Hydrothorax: avoid chest tubes (reviews, AASLD fellow network). Hepatopulmonary: worse sitting up, oxygen, transplant (Merck, reviews).
 *  [S] Carvedilol preferred beta-blocker (Baveno VII).   [T] hold for low BP or kidney injury.   Variceal bleeding numbers: live page gi-hemorrhage.html (octreotide 50 mcg then 50 mcg/h; ceftriaxone 1 g; scope within 12 h; Hgb 7-8).
 *  SAFETY
 *  [S] Acetaminophen 2 g a day in cirrhosis (VA, PMC6385960; others allow 2-3 g); no NSAIDs. High INR does not protect from clots; clot prevention for inpatients (AGA).   Sodium: high-risk limit 8 mEq/L in 24 h: live page siadh.html.
 *  [S] Biliary atresia adults with their own liver: cirrhosis 49-79%, portal hypertension 46-97%, cholangitis 21-37% (review).
 * PATIENTS (fictional). MAP = (SBP + 2 x DBP) / 3.
 *   Bedside: Ms. L, 26, she, 94/50 (65). Mr. G, 58, he, 102/58 (73). Mrs. D, 63, she, 86/46 (59).
 *   Mini case: Mr. P, 61, he, 80 kg: 104/58 (73) -> 96/54 (68), albumin 120 g day 1, 80 g day 3 -> Na 149 -> 84/48 (60) -> 106/62 (77). Creatinine 1.1 -> 1.4 (day 3) -> 2.8 (day 6) -> 2.1 (two nights later).
 *   Lactulose held on day 3 and never restarted: that explains the restless night in step 5. Bladder is empty in step 4, so hepatorenal fits.
 */
(function () {
  'use strict';
  var D = {}, GIB = 'gi-hemorrhage.html', LIV = 'liver-disease.html', SIA = '../endocrine/siadh.html', LIST = '../../index.html#endo-heme-gi-renal-integ';

  D.backnav = {
    back: { label: 'Gastrointestinal', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Gastrointestinal', href: LIST }, { label: '3f. Hepatic failure/coma' }],
    end: 'Done with hepatic failure?',
    next: { pre: 'Next', label: 'Liver disease', href: LIV },
    endLinks: [
      { label: 'Related: GI hemorrhage', href: GIB, icon: 'blood' }
    ]
  };

  D.page = {
    title: 'Hepatic Failure and Coma',
    lead: 'When the liver stops, the brain, the blood and the kidneys follow.',
    eyebrow: 'CCRN test plan · Gastrointestinal 3f',
    format: { type: 'standard', min: 22 },
    hero: ['#2b160b', '#7a3b1e', '#e0a21b'],
    chips: ['Treat the patient, not the ammonia', '2–3 soft stools', 'NAC now'],
    sections: [
      { id: 'jobs', nav: '6 jobs', title: 'Key picture: the liver’s 6 jobs', sub: 'Tap a job to switch it off.', components: ['lvjobs'] },
      { id: 'brain', nav: 'Confused', title: 'Encephalopathy lab', components: ['lvhe', 'points@trig', 'lvstool'] },
      { id: 'acute', nav: 'Acute', title: 'Acute failure or cirrhosis?', components: ['lvtwo', 'points@alf', 'lvnac'] },
      { id: 'portal', nav: 'Pressure', title: 'Portal hypertension', components: ['lvportal', 'lvalb'] },
      { id: 'meds', nav: 'Meds', title: 'Medication cards', sub: 'Adult doses, per order and protocol.', components: ['meds'] },
      { id: 'safe', nav: 'Drug safety', title: 'Careful with…', components: ['points@safe'] },
      { id: 'bedside', nav: 'Bedside', title: 'At the bedside: three patients', components: ['bedside'] },
      { id: 'watch', nav: 'Red flags', title: 'Red flags', components: ['redflags'] },
      { id: 'case', nav: 'Mini case', title: 'Mini case: he sleeps all day', components: ['case'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', sub: '{quizCount} exam-style practice questions.', components: ['exam', 'quiz'] }
    ]
  };

  /* ---------- test-plan items (verbatim, assets/site/curriculum.js) ---------- */
  var TP = {
    hep: 'Hepatic failure/coma (e.g., portal hypertension, cirrhosis, esophageal varices, fulminant hepatitis, biliary atresia)',
    lytes: 'Manage patient fluid and electrolyte balance', emerg: 'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed'
  };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [
      { label: 'Gastrointestinal', icon: 'gi', items: ['f. ' + TP.hep] },
      { label: 'Nursing actions', icon: 'check', items: [TP.lytes, TP.emerg] }
    ],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  /* ---------- 1) six jobs ---------- */
  D.lvjobs = {
    start: 'amm',
    off: 'clear mind, normal glucose, normal clotting. Tap a job to see what its loss looks like.',
    items: [
      { id: 'amm', label: 'Clears ammonia', icon: 'brain', off: 'ammonia rises', see: '<b>sleepy, confused, hands flap.</b> Later coma.', do: 'airway first. Lactulose, and hunt for the trigger.' },
      { id: 'clot', label: 'Makes clotting factors', icon: 'clot', off: 'INR rises', see: 'oozing, bruises, <b>INR up</b>.', do: 'fewer needle sticks, soft toothbrush. No plasma just to fix a number.' },
      { id: 'alb', label: 'Makes albumin', icon: 'lvegg', off: 'albumin falls', see: '<b>big belly, swollen legs</b>, low BP.', do: 'daily weight, skin care, belly checks, low-salt diet per order.' },
      { id: 'glu', label: 'Makes glucose', icon: 'bolt', off: 'glucose falls', see: '<b>low glucose</b>: sweaty, confused, seizure. Looks like encephalopathy!', do: 'check glucose <b>first</b> in any new confusion. Dextrose per protocol.' },
      { id: 'bil', label: 'Clears bilirubin, drugs', icon: 'pill', off: 'drugs pile up', see: 'yellow eyes, dark urine, itching. <b>One dose of a sedative can last much longer.</b>', do: 'ask pharmacy for lower doses. Avoid benzodiazepines.' },
      { id: 'germ', label: 'Filters germs', icon: 'lvfilter', off: 'germs get past', see: '<b>infection without fever</b>: only more confused, or a rising creatinine.', do: 'think infection early: cultures, belly tap, antibiotics per order.' }
    ]
  };

  /* ---------- 2) encephalopathy ---------- */
  D.lvhe = {
    start: 2,
    grades: [
      { tag: 'Clear', sev: 'normal', say: '“It’s Tuesday.”', body: 'awake by day, sleeps at night, knows the date.', do: 'ask the same questions every shift: date, place, count back from 20.', air: 'safe', airSev: 'normal' },
      { tag: 'A bit off', sev: 'mild', say: '“Can’t sleep…”', body: '<b>day and night flip.</b> Slow, moody, short attention. Hands may flap a little.', do: 'tell the team now: it is easiest to turn around here.', air: 'watch', airSev: 'mild' },
      { tag: 'Drowsy', sev: 'moderate', say: '“Is it… 1990?”', body: '<b>wrong day, odd behavior, clear flap</b> when the hands are held up like “stop”.', do: 'glucose, find the trigger, lactulose. Swallow check before anything by mouth.', air: 'aspiration risk, head up', airSev: 'moderate' },
      { tag: 'Stupor', sev: 'severe', say: '“…mmh?”', body: '<b>sleeps, but opens the eyes to a loud voice.</b> Very confused. Too sleepy to test the flap.', do: 'call now, ICU, nothing by mouth. Ask: “Who secures the airway, and when?”', air: 'not safe: plan the tube', airSev: 'severe' },
      { tag: 'Coma', sev: 'critical', say: '(no answer)', body: '<b>does not wake up.</b> May react to pain, or not at all.', do: 'secure the airway. Pupils every hour. Lactulose by tube or enema, per order.', air: 'intubate', airSev: 'critical' }
    ],
    note: '<b>Ammonia does not tell you the grade.</b> It can fall while the patient gets worse. Watch the patient.'
  };
  D.trig = { items: [
    { icon: 'blood', label: 'GI bleed', sev: 'critical', text: '<b>Blood in the gut is a protein meal:</b> it turns into ammonia. Black stool? Hgb, and see <a href="' + GIB + '">GI hemorrhage</a>.' },
    { icon: 'virus', label: 'Infection', sev: 'critical', text: '<b>Belly fluid, urine, lungs, lines.</b> Often no fever. Ask for a belly tap and cultures.' },
    { icon: 'lvstool', label: 'Constipation', sev: 'moderate', text: 'Stool sits, ammonia is absorbed. <b>When was the last stool? Was a lactulose dose missed?</b>' },
    { icon: 'bolt', label: 'Low K⁺', sev: 'severe', text: 'Low K⁺ makes the kidneys release more ammonia. Replace per protocol.' },
    { icon: 'droplets', label: 'Diuretics', sev: 'moderate', text: 'Too dry, low Na⁺, kidneys hurt. Confused on diuretics? <b>Ask if they should be held.</b>' },
    { icon: 'pill', label: 'Sedatives', sev: 'severe', text: '<b>Benzodiazepines, opioids, sleeping pills.</b> Also some nausea and allergy drugs. Ask to stop or lower them.' },
    { icon: 'pipes', label: 'TIPS', sev: 'moderate', text: 'The stent lets blood skip the liver, ammonia included. <b>About 2 to 5 in 10</b> get confused after it. Check the mind every shift.' }
  ] };
  D.lvstool = {
    start: 3, max: 8,
    zones: [
      { min: 0, sev: 'severe', tag: 'Too few.', text: 'Ammonia stays in the gut. Give the next dose as ordered, ask about more, or an enema.' },
      { min: 2, sev: 'normal', tag: 'Goal: 2 to 3 soft stools.', text: 'Keep going. Don’t skip the dose because “he already had one”.' },
      { min: 4, sev: 'moderate', tag: 'Too many.', text: 'Ask for a lower dose. Check Na⁺, K⁺ and the skin.' },
      { min: 6, sev: 'critical', tag: 'Danger: he dries out.', text: '<b>High Na⁺, low BP, kidney injury</b>, and more confusion. Call about holding it.' }
    ]
  };

  /* ---------- 3) acute ---------- */
  D.lvtwo = {
    a: { pic: 'acute', name: 'Acute liver failure', sub: 'days to weeks' }, b: { pic: 'chronic', name: 'Unstable cirrhosis', sub: 'years, then a trigger' },
    rows: [
      { label: 'WHAT IT IS', a: '<b>INR 1.5 or more + confusion</b>, no cirrhosis before', b: 'Bleeding, belly fluid, confusion or jaundice' },
      { label: 'USUAL CAUSE', a: '<b>Acetaminophen</b>, viruses, other drugs', b: 'Alcohol, fatty liver, hepatitis B or C' },
      { label: 'WHAT KILLS', a: '<b>Brain swelling</b>, infection', b: '<b>Varices, infection, kidneys</b>' }
    ]
  };
  D.alf = { items: [
    { icon: 'brain', label: 'Calm the brain', sev: 'critical', text: 'Head up <b>30°</b>, head straight, quiet room, group your care, no fever. Pupils and mind every hour. <b>One pupil big, or BP up with a slow heart: call now.</b>' },
    { icon: 'droplets', label: 'Na⁺ a bit high', sev: 'severe', text: 'Often <b>145–150</b> with 3% saline, per order: it pulls water out of the brain. Some units use up to 155. The 2023 ACG guideline says <b>stay under 160</b>. Never let it be low.' },
    { icon: 'kidney', label: 'Ammonia: CRRT', sev: 'severe', text: 'Here a high ammonia <b>does</b> matter: over about 150 µmol/L, more brain swelling. Early CRRT lowers it, <b>even if the kidneys still work</b>.' },
    { icon: 'drop', label: 'Glucose hourly', sev: 'critical', text: 'The sugar store is empty. Check <b>every hour</b> or per protocol, keep a dextrose drip running. A sudden drop looks just like coma.' },
    { icon: 'clot', label: 'Leave the INR', sev: 'moderate', text: '<b>The INR shows if the liver recovers. Plasma hides it.</b> Give plasma only for bleeding or a high-risk procedure, per order.' },
    { icon: 'phone', label: 'Transplant early', sev: 'critical', text: 'Call the center on <b>day 1</b>. King’s College warning signs for acetaminophen: <b>pH under 7.3 after fluids</b>, or all three: <b>INR over 6.5, creatinine over 3.4, grade 3–4</b>. Not met does not mean safe.' }
  ] };
  D.lvnac = {
    title: 'Acetaminophen? N-acetylcysteine now',
    bags: [
      { mgkg: 150, h: 1, text: 'loading dose' },
      { mgkg: 50, h: 4, text: 'second bag' },
      { mgkg: 100, h: 16, text: 'third bag' }
    ],
    reacts: [
      { label: 'Red face', sev: 'mild', text: '<b>Only flushing: common, mostly 30 to 60 minutes in.</b> Stay, check BP and lungs, tell the team. It often settles while the drip runs.' },
      { label: 'Hives, itch', sev: 'moderate', text: '<b>Call. Antihistamine per order.</b> Many protocols keep the drip going or pause it briefly.' },
      { label: 'Wheeze, low BP', sev: 'critical', text: '<b>Stop the drip. Treat like anaphylaxis, call now.</b> Once settled, it is usually restarted slower: the liver still needs it.' }
    ],
    note: '<b>Don’t wait for the level.</b> US label doses, three-bag plan. <b>Over 100 kg the dose is usually capped:</b> 15 g, 5 g, 10 g. Some hospitals use two bags. Follow your protocol. In liver failure it often runs past 21 h.'
  };

  /* ---------- 4) portal hypertension ---------- */
  D.lvportal = {
    start: 'varices',
    items: [
      { id: 'varices', label: 'Varices', sub: 'veins bulge', why: 'blood finds a way around the liver, through thin veins.', see: 'red vomit or black stool, fast heart.', do: 'airway, two large IVs, octreotide and ceftriaxone per order. See <a href="' + GIB + '">GI hemorrhage</a>.' },
      { id: 'spleen', label: 'Spleen', sub: 'traps platelets', why: 'the spleen swells and holds on to platelets.', see: '<b>low platelets</b>, full left side.', do: 'gentle belly exam, bleeding and fall precautions.' },
      { id: 'ascites', label: 'Belly', sub: 'fluid', why: 'high pressure + low albumin push water out.', see: 'tight belly, short of breath, weight up.', do: 'head up, daily weight. <b>New pain, fever or confusion: ask for a tap.</b>' },
      { id: 'kidney', label: 'Kidneys', sub: 'hepatorenal', why: 'the gut vessels are wide open, so the kidneys clamp down. They starve.', see: '<b>creatinine up, urine down</b>, no other cause.', do: '<b>check the catheter and bladder first.</b> Stop diuretics and NSAIDs. Albumin, then terlipressin or norepinephrine, per order.' },
      { id: 'chest', label: 'Right chest', sub: 'hydrothorax', why: 'belly fluid leaks up through the diaphragm.', see: 'quiet right lung base, low SpO₂.', do: 'sit up, needle drain per order. <b>Avoid a chest tube:</b> it keeps draining.' },
      { id: 'lung', label: 'Lung vessels', sub: 'hepatopulmonary', why: 'lung vessels are too wide, blood rushes past the oxygen.', see: '<b>worse sitting up, better flat.</b>', do: 'oxygen, chart SpO₂ in both positions. Only a transplant cures it.' }
    ]
  };
  D.lvalb = {
    sbp: { pmn: 480, kg: 80, cut: 250,
      low: '<b class="bw-sevt">Under 250: the count does not show infection.</b> Still sick or in pain? Tell the team and follow the culture.',
      high: '<b class="bw-sevt">250 or more = infected (SBP). Treat now.</b> Don’t wait for the culture. Ceftriaxone + albumin per order: albumin protects the kidneys.' },
    tap: { liters: 8, cut: 5,
      low: '<b class="bw-sevt">5 L or less:</b> albumin is often not needed. Follow the order.',
      high: '<b class="bw-sevt">Over 5 L: give albumin,</b> or the BP and the kidneys crash hours later. BP during and after the tap.' },
    note: 'Some hospitals cap a dose at 100 g. A high INR usually doesn’t delay a tap.'
  };

  /* ---------- 5) meds ---------- */
  D.meds = {
    labels: { give: 'Do', hold: 'Watch / hold', tap: 'Tap a card to flip', all: 'All' }, start: 'he',
    groups: [{ id: 'he', label: 'Lactulose' }, { id: 'r', label: 'Rifaximin' }, { id: 'k', label: 'Kidneys' }, { id: 'a', label: '3% saline' }],
    items: [
      { id: 'lac', group: 'he', name: 'Lactulose', icon: 'lvstool', tag: 'first choice', dose: 'Acute: often 25 mL every 1–2 h until stools start. Then to 2–3 soft stools a day',
        give: ['By mouth only if the swallow is safe. Else tube or enema', 'Chart every stool'], hold: ['<b>Over 3 loose stools: ask to lower it</b>', 'Na⁺ up, belly blown up, no stool at all: call'] },
      { id: 'rif', group: 'r', name: 'Rifaximin', icon: 'pill', tag: 'add-on', dose: '550 mg by mouth twice a day',
        give: ['Added to lactulose, not instead of it', 'Stays in the gut, few side effects'], hold: ['Ask about cost before discharge: a gap brings confusion back'] },
      { id: 'ter', group: 'k', name: 'Terlipressin', icon: 'syringe', tag: 'boxed warning', dose: '0.85 mg slow IV every 6 h. Day 4: dose by creatinine',
        give: ['<b>SpO₂ before the first dose, then nonstop</b>', 'Given with albumin: listen to the lungs'], hold: ['<b>SpO₂ under 90%: don’t start, or stop and call.</b> Can cause deadly breathing failure', 'Belly pain, cold blue fingers, chest pain'] },
      { id: 'nor', group: 'k', name: 'Norepinephrine', icon: 'pump', tag: 'ICU, high alert', dose: 'For the kidneys: often 0.5–3 mg/h (about 8–50 mcg/min)',
        give: ['MAP goal: often 10 above where the patient started', 'With albumin, central line preferred'], hold: ['<b>mg/h or mcg/min? Check the pump unit twice</b>', 'Skin at the IV, fingers, rhythm'] },
      { id: 'hts', group: 'a', name: '3% saline', icon: 'droplets', tag: 'high alert', dose: 'Bolus or drip to the ordered Na⁺ goal',
        give: ['For brain swelling in <b>acute</b> failure', 'Na⁺ every few hours, per protocol'], hold: ['<b>Not for low Na⁺ in cirrhosis by habit:</b> rise limit is 8 in 24 h. See <a href="' + SIA + '">SIADH</a>', 'Lungs, IV site'] }
    ]
  };

  /* ---------- 6) safety ---------- */
  D.safe = { items: [
    { icon: 'pill', label: 'Pain pills', sev: 'moderate', text: '<b>Acetaminophen</b> in cirrhosis: usually still the safest pain pill, but <b>2 g a day at most</b> (some allow up to 3 g). Count the hidden doses in combo pills. In acute failure: none.' },
    { icon: 'block', label: 'NSAIDs: no', sev: 'critical', text: '<b>Ibuprofen, naproxen, ketorolac:</b> kidneys fail, stomach bleeds, fluid builds up.' },
    { icon: 'syringe', label: 'Benzos: avoid', sev: 'severe', text: 'They can tip a sleepy patient into coma. Restless? <b>Glucose, SpO₂, bladder, pain first.</b> Alcohol withdrawal is the exception: per protocol, low dose, watched closely.' },
    { icon: 'clot', label: 'INR misleads', sev: 'severe', text: 'The liver also makes the natural clot <b>stoppers</b>. <b>INR 2 does not protect from a DVT.</b> Swollen leg? Report it. Ask about clot prevention.' },
    { icon: 'gi', label: 'Feed them', sev: 'normal', text: 'Don’t cut protein: <b>1.2–1.5 g/kg a day</b>, plus a late snack. Muscle helps clear ammonia.' },
    { icon: 'lvbaby', label: 'Biliary atresia', sev: 'info', text: '<b>Born without open bile ducts, now an adult.</b> As a baby: Kasai surgery, bowel sewn to the liver. Fever + yellow + pain = <b>cholangitis</b>: cultures and antibiotics fast. Many get cirrhosis or need a transplant.' }
  ] };

  /* ---------- 7) bedside ---------- */
  D.bedside = {
    stageTitle: 'Patient', infoTitle: 'what you find', signsTitle: 'Key pearl', signsIcon: 'star', monitorTitle: 'ICU', bagLabel: 'D10', mapTarget: 65,
    teaching: 'Ms. L was healthy last week. <b>Confused + high INR = call a transplant center today</b>, even if she still talks.',
    extras: [{ key: 'glu', label: 'Glucose', unit: 'mg/dL', dec: 0 }, { key: 'uo', label: 'Urine', unit: 'mL/h', dec: 0 }],
    ranges: { hr: { lo: 60, hi: 100, critHi: 125 }, map: { lo: 65, hi: 110, critLo: 60, critHi: 120 }, spo2: { lo: 94, critLo: 88 }, rr: { lo: 12, hi: 22, critHi: 29 }, glu: { lo: 70, hi: 180, critLo: 60, critHi: 300 }, uo: { lo: 30, hi: 300, critLo: 15 } },
    infoRows: [{ key: 'story', label: 'Story' }, { key: 'plan', label: 'Priority' }],
    infoNote: 'Fictional patients.',
    stages: [
      { id: 'l', label: 'Ms. L: acute failure', short: 'Ms. L', sub: 'Acute', sev: 'critical', tag: 'Acute',
        vitals: { hr: 116, sbp: 94, dbp: 50, spo2: 97, rr: 24, pleth: 0.6, rhythm: 'sinus', glu: 56, uo: 28 },
        patient: { pallor: 0.2, mental: 2, rr: 24, neck: -0.4, urine: 0.3, conc: 0.8, sweat: 0.6 },
        info: { story: '26, many acetaminophen tablets over 3 days for a toothache. INR 4.2, AST 6,800. Grade 2.', plan: 'Dextrose, NAC, transplant center' } },
      { id: 'g', label: 'Mr. G: confused', short: 'Mr. G', sub: 'Brain', sev: 'severe', tag: 'Grade 3',
        vitals: { hr: 94, sbp: 102, dbp: 58, spo2: 94, rr: 18, pleth: 0.7, rhythm: 'sinus', glu: 108, uo: 40 },
        patient: { pallor: 0.2, mental: 3, rr: 18, neck: 0.1, urine: 0.5, conc: 0.7, edema: 0.6 },
        info: { story: '58, cirrhosis. Slept all day, up all night. No stool for 3 days. K⁺ 3.0.', plan: 'Airway, belly tap, lactulose, K⁺' } },
      { id: 'd', label: 'Mrs. D: no urine', short: 'Mrs. D', sub: 'Kidneys', sev: 'critical', tag: 'Hepatorenal',
        vitals: { hr: 88, sbp: 86, dbp: 46, spo2: 93, rr: 22, pleth: 0.5, rhythm: 'sinus', glu: 92, uo: 8 },
        patient: { pallor: 0.4, mental: 1, rr: 22, neck: 0.2, urine: 0.06, conc: 0.8, edema: 0.9, airway: 'nc' },
        info: { story: '63, cirrhosis, tight belly. Creatinine 1.0 → 3.2 in five days, although albumin was given. Na⁺ 126.', plan: 'Raise MAP, protect the lungs' } }
    ],
    hotspots: [
      { id: 'face', x: 150, y: 60, ax: 196, ay: 122, icon: 'brain', title: 'Mind and eyes', short: 'Mind', look: ['Same questions every time'], now: ['Wrong month, sweaty. Glucose 56!', 'Opens his eyes only when you speak loudly', 'Awake, tired, yellow eyes'] },
      { id: 'hands', x: 470, y: 110, ax: 384, ay: 212, icon: 'hand', title: 'Hands', short: 'Hands', look: ['“Hold up your hands like stop”'], now: ['Both hands flap', 'Too sleepy to hold them up', 'No flap. Red palms'] },
      { id: 'belly', x: 500, y: 200, ax: 310, ay: 206, icon: 'gi', title: 'Belly', short: 'Belly', look: ['Fluid? Pain?'], now: ['Flat, sore under the right ribs', 'Big and tender: infected fluid?', 'Tight as a drum, navel sticks out'] },
      { id: 'skin', x: 330, y: 60, ax: 250, ay: 170, icon: 'blood', title: 'Skin and lines', short: 'Skin', look: ['Bruises, oozing, spider veins'], now: ['Oozing at the IV. No spider veins: it is new', 'Spider veins on the chest, thin arms', 'Bruises, swollen legs, skin tears'] },
      { id: 'urine', x: 470, y: 300, ax: 380, ay: 262, icon: 'droplets', title: 'Urine', short: 'Urine', look: ['Dark = bilirubin or dry'], now: ['28 mL, cola color', '40 mL, dark', '8 mL in the last hour. Catheter not blocked, bladder empty'] }
    ]
  };

  /* ---------- 8) red flags ---------- */
  D.redflags = {
    labels: { signs: 'Signs', do: 'Do now' },
    items: [
      { icon: 'brain', label: 'Harder to wake', when: 'any liver patient', sev: 'critical', signs: ['No longer answers, snores, coughs on spit'], do: ['Head up, side, suction, glucose. Call', '<b>Say:</b> “He was grade 2, now grade 3. I worry about his airway.”'] },
      { icon: 'eye', label: 'Big pupil, slow heart, BP up', when: 'acute liver failure', sev: 'critical', signs: ['Brain swelling, pushing down'], do: ['Head up 30°, call now', '3% saline or mannitol per order'] },
      { icon: 'virus', label: 'Belly pain, or just “not himself”', when: 'fluid in the belly', sev: 'severe', signs: ['Fever may be missing'], do: ['Ask for a tap <b>before</b> antibiotics, if it causes no delay'] },
      { icon: 'lungs', label: 'SpO₂ falls on terlipressin', when: 'kidney treatment', sev: 'critical', signs: ['Under 90%, crackles, fast breathing'], do: ['Hold the dose, sit up, oxygen, call', 'Ask about the albumin too'] }
    ]
  };

  /* ---------- 9) mini case ---------- */
  D.case = {
    title: 'Mr. P, 61, 80 kg',
    intro: 'Cirrhosis. His wife says: “He sleeps all day and calls me by the wrong name.” Last stool 4 days ago. His hands flap. Glucose 112.',
    tiles: [{ key: 'hr', label: 'HR', unit: '/min' }, { key: 'bp', label: 'BP', unit: 'mmHg' }, { key: 'spo2', label: 'SpO₂', unit: '%' }, { key: 'na', label: 'Na⁺', unit: 'mEq/L' }, { key: 'cr', label: 'Creatinine', unit: 'mg/dL' }, { key: 'map', label: 'MAP', unit: 'mmHg' }],
    ranges: { na: { lo: 135, hi: 145, critLo: 125, critHi: 155 }, cr: { lo: 0.5, hi: 1.3, critHi: 2.5 }, hr: { lo: 60, hi: 100, critHi: 130 } },
    start: { hr: 98, sbp: 104, dbp: 58, spo2: 95, na: 138, cr: 1.1 },
    steps: [
      { label: 'Lactulose', cue: 'Lactulose is ordered by mouth. He coughs on his first sip of water. What now?', options: [
        { text: 'Thicken the lactulose and feed it by spoon', why: 'He is drowsy and coughs. It would end up in his lungs.' },
        { text: 'Keep him NPO and ask for a tube or enema', ok: true, why: 'Same drug, safer way in. Varices are not an automatic no for a tube, but ask first.' },
        { text: 'Skip lactulose until he is fully awake again', why: 'He won’t wake up without it.' },
        { text: 'Send an ammonia level and wait for the result', why: 'The level won’t change what he needs.' }] },
      { label: 'Belly tap', cue: 'He has a big, sore belly, 99.0 °F. The tap shows PMN 480. Which orders do you expect?', vitals: { hr: 108, sbp: 96, dbp: 54 }, options: [
        { text: 'Wait for the culture, since he has no fever', why: 'PMN 250 or more is enough. Many have no fever.' },
        { text: 'Furosemide IV to dry out the infected fluid', why: 'Drying him out now hurts his kidneys.' },
        { text: 'Ceftriaxone alone, as his albumin is only 2.4', why: 'Albumin is part of the treatment: it protects the kidneys.' },
        { text: 'Ceftriaxone now, plus albumin 120 g today', ok: true, why: 'SBP. 1.5 g × 80 kg = 120 g today, 1 g × 80 kg = 80 g on day 3. Some hospitals stop at 100 g.' }], after: { hr: 94, sbp: 104, dbp: 58 } },
      { label: 'Stools', cue: 'Day 3. He is awake, but had 9 watery stools since yesterday. Dry lips. Na⁺ 149. The next lactulose is due. What do you do?', vitals: { hr: 112, sbp: 98, dbp: 56, na: 149, cr: 1.4 }, options: [
        { text: 'Hold the dose and call: he is drying out', ok: true, why: 'The goal is 2 to 3 soft stools. Too much brings high Na⁺, kidney injury and new confusion. He needs water back and a lower dose.' },
        { text: 'Give it: more stools clear more ammonia', why: 'More is not better. It dries him out.' },
        { text: 'Give loperamide and keep the same dose', why: 'That works against the treatment. Lower the dose instead.' },
        { text: 'Stop lactulose and rifaximin for good', why: 'Then the confusion comes back. Adjust, don’t quit.' }], after: { hr: 96, na: 144 } },
      { label: 'Kidneys', cue: 'Day 6. Creatinine 2.8, urine 12 mL/h, in spite of albumin. The catheter drains well, the bladder is empty. Hepatorenal syndrome. Terlipressin is due. You hear crackles, SpO₂ 87% on 2 L. What next?', vitals: { hr: 104, sbp: 84, dbp: 48, spo2: 87, na: 136, cr: 2.8 }, options: [
        { text: 'Give it slowly: his kidneys can’t wait', why: 'The boxed warning: it can cause deadly breathing failure. Not under 90%.' },
        { text: 'Give it with one more dose of albumin', why: 'He is already full. More albumin fills the lungs.' },
        { text: 'Hold it, sit him up, give oxygen and call', ok: true, why: 'Team plan: lungs first, albumin stopped, norepinephrine in the ICU instead. Transplant team called.' },
        { text: 'Hold it and recheck the SpO₂ in one hour', why: 'Holding is right. Waiting alone is not.' }], after: { hr: 90, sbp: 106, dbp: 62, spo2: 95 } },
      { label: 'Restless', vitals: { cr: 2.1 }, cue: 'Two nights later he pulls at his lines. A new doctor orders lorazepam 2 mg IV. Glucose and SpO₂ are fine. Your best answer?', options: [
        { text: 'Give half the dose and watch him closely', why: 'Half of a wrong drug is still risky. Ask first.' },
        { text: '“He has encephalopathy. Can we look for the cause?”', ok: true, why: 'No stool for two days: his lactulose was never restarted. After an enema he is calm and clear by morning, without a sedative.' },
        { text: 'Tie both wrists so that the lines stay in', why: 'Restraints come last, with an order. Find the cause first.' },
        { text: 'Give it, since an order must be carried out', why: 'You may question any order. This one can put him in a coma.' }] }
    ],
    summary: '<b>Take-home:</b> protect the airway, find the trigger, <b>aim for 2 to 3 stools</b>, tap the belly early, and check SpO₂ before every terlipressin dose.'
  };

  /* ---------- 10) quiz ---------- */
  D.quiz = [
    { tag: 'First check', plan: [TP.hep, TP.emerg],
      q: 'A patient with acute liver failure was talking an hour ago. Now she is sweaty and does not answer. What should the nurse check FIRST after airway and breathing?',
      options: ['The ammonia level', 'The INR', 'The blood glucose', 'The bilirubin'], answer: 2,
      why: 'A failing liver can’t make glucose, and low glucose looks just like coma. It is found in a minute and fixed in a minute.' },
    { tag: 'NAC reaction', plan: [TP.hep, TP.emerg],
      q: 'Twenty minutes into the first bag of IV acetylcysteine, the patient wheezes and BP falls to 82/44. What is the BEST action?',
      options: ['Stop the infusion and call for help', 'Slow the infusion to half the rate', 'Give an antihistamine, keep it running', 'Finish this bag, then call the provider'], answer: 0,
      why: 'Wheezing and low BP are a severe reaction. Stop and treat like anaphylaxis. An antihistamine alone does not fix airway or BP. Later the drug is usually restarted slower.' },
    { tag: 'Ammonia', plan: [TP.hep],
      q: 'A patient with cirrhosis had an ammonia of 142 yesterday and 88 µmol/L today. Now he only opens his eyes to a loud voice. How should the nurse read this?',
      options: ['He is getting better, as the ammonia fell', 'The lab result must be a mistake', 'He needs no change until it is below 50', 'He is getting worse: assess his airway now'], answer: 3,
      why: 'Ammonia does not track the grade. Opening the eyes only to a loud voice is about grade 3: the airway is at risk.' },
    { tag: 'Lactulose', plan: [TP.hep, TP.lytes],
      q: 'A patient on lactulose had 8 watery stools in 24 hours. Na⁺ rose from 139 to 151 mEq/L. Which action is BEST?',
      options: ['Give the next dose with a full glass of water', 'Ask to hold or lower the lactulose', 'Restrict fluids until the stools slow down', 'Switch the patient to a high-salt diet'], answer: 1,
      why: 'The goal is 2 to 3 soft stools a day. He is losing water, so sodium climbs. Reduce the dose and replace water per order.' },
    { tag: 'Question it', plan: [TP.hep, TP.lytes],
      q: 'A patient has acute liver failure, grade 3 encephalopathy, INR 4.4 and no bleeding. Which order should the nurse question?',
      options: ['Head of the bed at 30 degrees', 'Blood glucose check every hour', 'Plasma every 6 hours until INR is 1.5', '3% saline to a sodium goal of 145–150'], answer: 2,
      why: 'Without bleeding or a high-risk procedure, plasma only hides the INR, the best sign of recovery, and adds volume. The other three protect the brain.' },
    { tag: 'Infected fluid', plan: [TP.hep, TP.emerg],
      q: 'Ascites fluid shows PMN 410/mm³. The patient weighs 70 kg and has no fever. Which plan fits BEST?',
      options: ['Wait for the culture before any drug', 'Ceftriaxone, plus albumin 105 g on day 1', 'Ceftriaxone, plus furosemide twice a day', 'Drain 8 L today and give no albumin'], answer: 1,
      why: 'PMN 250 or more is treated as SBP at once. Albumin 1.5 g/kg on day 1 = 105 g for 70 kg, then 1 g/kg on day 3. It protects the kidneys. Some hospitals stop at 100 g.' },
    { tag: 'Terlipressin', plan: [TP.hep, TP.emerg],
      q: 'Terlipressin is due for hepatorenal syndrome. Which finding should make the nurse hold it and call?',
      options: ['SpO₂ of 87%', 'Creatinine of 2.9 mg/dL', 'MAP of 62 mmHg', 'Bilirubin of 14 mg/dL'], answer: 0,
      why: 'Terlipressin has a boxed warning for serious or fatal respiratory failure. It must not be started, and is stopped, with SpO₂ below 90%. High creatinine and low MAP are why it was ordered.' },
    { tag: 'Biliary atresia', plan: [TP.hep],
      q: 'A 24-year-old had a Kasai operation as a baby for biliary atresia. Now: chills, 102.6 °F, new yellow eyes, pain under the right ribs. What should the nurse suspect FIRST?',
      options: ['Rejection of a new liver', 'Acetaminophen overdose', 'Bleeding varices', 'Infected bile ducts'], answer: 3,
      why: 'Fever, jaundice and right-sided pain = cholangitis, the classic infection after a Kasai. Bowel germs climb into the liver. Cultures and antibiotics can’t wait. She still has her own liver, so rejection does not fit.' }
  ];

  D.refs = {
    list: [
      'Shingina A, Mukhtar N, Wakim-Fleming J, et al. Acute liver failure guidelines. Am J Gastroenterol. 2023;118(7):1128-1153. doi:10.14309/ajg.0000000000002340',
      'Bajaj JS, Jakab SS, Jesudian AB, et al. ACG clinical guideline: hepatic encephalopathy. Am J Gastroenterol. 2026;121(3):588-618. doi:10.14309/ajg.0000000000003899',
      'Vilstrup H, et al. Hepatic encephalopathy in chronic liver disease: 2014 practice guideline by AASLD and EASL. Hepatology. 2014. doi:10.1002/hep.27210',
      'Biggins SW, et al. Diagnosis, evaluation, and management of ascites, spontaneous bacterial peritonitis and hepatorenal syndrome: 2021 practice guidance by AASLD. Hepatology. 2021;74(2):1014-1048. doi:10.1002/hep.31884',
      'European Association for the Study of the Liver. Clinical practical guidelines on the management of acute (fulminant) liver failure. J Hepatol. 2017.',
      'Society of Critical Care Medicine. Guidelines for the management of adult acute and acute-on-chronic liver failure in the ICU. Part I: Crit Care Med. 2020;48(3):e173-e191. doi:10.1097/CCM.0000000000004192. Part II: 2023.',
      'Acute kidney injury in patients with cirrhosis: ADQI and International Club of Ascites joint consensus meeting. J Hepatol. 2024;81(1):163-183. doi:10.1016/j.jhep.2024.03.031',
      'TERLIVAZ (terlipressin) for injection. Prescribing information. DailyMed, US National Library of Medicine.',
      'Acetylcysteine injection. Prescribing information. DailyMed, US National Library of Medicine.',
      'Prescribers’ Digital Reference. Acetadote (acetylcysteine) drug summary.',
      'AMBOSS. Hepatorenal syndrome.',
      'Ontario Poison Centre. Management of non-allergic reactions to N-acetylcysteine.',
      'Merck Manual Professional. Spontaneous bacterial peritonitis; Acute liver failure; Hepatopulmonary syndrome.',
      'StatPearls. Acute liver failure (NBK482374); Hepatic encephalopathy (NBK430869).',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: only search summaries, excerpts and abstracts of these sources, not the full texts. Sources differ on: the sodium goal in acute liver failure (140–145, 145–150 or 145–155), ammonia testing in cirrhosis (US: not routine; Europe: measure it), the acetaminophen limit (2 to 3 g) and how often to repeat lactulose. Common teaching without a source opened: glucose every hour, low K⁺ raising ammonia, longer NAC in liver failure. The acetylcysteine cap over 100 kg comes from drug references; labels and protocols vary. Encephalopathy grades are described in our own words. The 2023 book was used as the topic outline, not for numbers.',
    disclaimer: 'For education only. Patients are fictional; doses are typical adult teaching values. Always follow provider orders, pharmacy and your institution\'s protocols.'
  };

  window.SHOCK_DATA = D;
})();
