/*
 * Post-intensive care syndrome (PICS) — QUICK-format lesson (Behavioral and Psychosocial, test plan I.D.3f). Page data for ShockUI + RecoverUI (assets/behav/recover.js).
 *
 * SOURCES. [F] = full text read. [S] = abstract or search summary ONLY. [T] = common bedside teaching, no source opened. [L] = same as a live lesson on this site.
 *  [S] One or more PICS problems: 64% at 3 months, 56% at 12 months; two or more 25% / 21%; all three 6% / 4% (406 survivors): Marra 2018.
 *  Time slider, "about", all US survivors of breathing failure or shock (BRAIN-ICU cohort) unless noted:
 *      Body  [S] help needed with daily tasks: basic 32% / IADL 26% at 3 months, 27% / 23% at 12 months: Jackson 2014 -> bars 26-32 and 23-27.
 *      Think [S] scores like moderate head injury 40% / like mild Alzheimer 26% at 3 months, 34% / 24% at 12 months: Pandharipande 2013 -> bars 26-40 and 24-34.
 *      Mood  [S] depression 37% / 33% (Jackson 2014); PTSD signs about 1 in 5 (Righy 2019 pooled 19.83%, range by study 4-44%; Parker 2015 one fifth at 1 year) -> bars 20-37 and 20-33.
 *            The same cohort found only about 7% with PTSD signs at 3 months. Low end is from other studies.
 *      ICU and ward stops: no numbers, sketch only.
 *  [S] Longer delirium = worse thinking later: Pandharipande 2013.
 *  [S] Family (PICS-F): 2.5 to 69% across 51 papers: Putowski review.
 *  [S] SCCM 2020 consensus (Mikkelsen): start repeated checks within 2-4 weeks of hospital discharge; MoCA, HADS, IES-R, 6-minute walk and/or EQ-5D-5L; compare with life before; risks: frailty, delirium days, sepsis, ARDS, early mood signs.
 *  [S] Cut-offs: HADS 8 or more per part (Bjelland 2002); IES-6 mean 1.75 or more (Hosey 2019); MoCA under 26 (used in the 2023 driving study).
 *  [S] A-F bundle, whole bundle given vs not, 15,226 adults, 68 ICUs: less delirium (AOR 0.60), restraints (0.37), next-day ventilator (0.28), ICU readmission (0.54), death in 7 days (HR 0.32). Observational: Pun 2019.
 *  [S] Diary: 657 randomized, 35 French ICUs, no fewer PTSD signs at 3 months (Garrouste-Orgeas 2019); pooled studies: less depression, better quality of life, no change in anxiety or PTSD (Barreto 2019).
 *  [S] Driving: 16 of 126 (13%) drove at 1 month; 8 of those 16 had MoCA under 26 (JAMA Intern Med 2023, one center; all 126 drove before the ICU).
 *  [S] Work (page opened, only the results lines read): back at work 36% (23-49) by 1-3 months, 60% (50-69) by 12 months, 52 studies, 10,015 people who all worked before the ICU: Kamdar 2020, PMC7418481. Some lose the job again.
 *  [S] Open visiting: family anxiety and depression lower (Rosa 2019).   [T] SAT/SBT and mobility wording, sleep, teaching lines, peer groups.
 * PATIENTS (fictional): Ms. W 59 (she) on the page; quiz: Mr. S, Ms. Y, Mr. Z, Ms. V, Mr. U.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', PAD = '../skills/sedation-pain-delirium.html', MOVE = '../musculoskeletal/muscular-deconditioning.html', DEL = 'delirium.html', MOOD = 'mood-disorders.html', NUT = '../gastrointestinal/malnutrition.html';

  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3f. PICS' }],
    end: 'Done with PICS?',
    next: { pre: 'Next', label: 'PTSD', href: 'ptsd.html' },
    endLinks: [{ label: 'Delirium', href: DEL, icon: 'brain' }, { label: 'Muscular deconditioning', href: MOVE, icon: 'rcwalk' }]
  };
  D.page = {
    title: 'Post-intensive care syndrome (PICS)',
    lead: 'She left the ICU alive. Now she can’t climb stairs, find words or sleep.',
    eyebrow: 'CCRN test plan · Behavioral 3f',
    format: { type: 'quick', min: 8 },
    hero: ['#10312c', '#2a6f5e', '#ffd8a8'],
    chips: ['Body, thinking, mood', 'Over half at 3 months', 'Prevention starts on day 1'],
    sections: [
      { id: 'who', nav: 'What it is', title: 'Key picture: home, but not well', components: ['rcpick@after'] },
      { id: 'time', nav: 'Over time', title: 'How long does it last?', components: ['rctime'] },
      { id: 'prevent', nav: 'Prevent', title: 'Build a day that prevents PICS', components: ['rcbuild'] },
      { id: 'home', nav: 'Going home', title: 'Before she goes home', components: ['rcpick@teach'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };
  var TP = { t: 'Post-intensive care syndrome (PICS)', mob: 'early mobility', tool: 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['f. ' + TP.t] }, { label: 'Nursing actions', icon: 'check', items: [TP.mob, TP.tool] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  D.after = {
    art: 'after', cols: 4, start: 'body',
    items: [
      { id: 'body', label: 'Body', sev: 'severe', rows: [['rcwalk', 'See', 'weak legs, short of breath, falls, hard to swallow, no strength to shower.'], ['rcsay', 'She says', '“I need a rest after brushing my teeth.”']] },
      { id: 'think', label: 'Thinking', sev: 'severe', rows: [['brain', 'See', 'forgets pills, loses words, cannot plan or pay bills.'], ['rcsay', 'She says', '“I read a page and it’s gone.”']] },
      { id: 'mood', label: 'Mood', sev: 'severe', rows: [['heart', 'See', 'low mood, fear, nightmares, stays away from hospitals.'], ['rcsay', 'She says', '“I should be grateful. I just cry.”']] },
      { id: 'family', label: 'Family', sev: 'moderate', head: 'Family (PICS-F)', rows: [['rcteam', 'See', 'no sleep, fear, guilt, money stress. Also when the patient dies.'], ['rcsay', 'You ask', '“And how are <b>you</b> sleeping and eating?”', 'do']] }
    ],
    note: 'New, or worse than before the ICU, and still there after it. One area is enough. Higher risk: long delirium, sepsis, ARDS, frail before.'
  };

  D.rctime = {
    start: 2,
    bars: [{ label: 'Body', color: '#e8590c' }, { label: 'Thinking', color: '#6741d9' }, { label: 'Mood', color: '#c92a2a' }],
    stops: [
      { label: 'ICU', sev: 'critical', head: 'It starts here', fig: 0, none: '–', rows: [['bed', 'Now', 'muscle melts, delirium, frightening dreams.'], ['bolt', 'You do', 'the A–F bundle, every day.', 'do']] },
      { label: 'Ward', sev: 'severe', head: 'The gap', fig: 1, none: '–', rows: [['eye', 'Now', 'the crisis is over, the weakness shows.'], ['bolt', 'You do', 'hand over delirium days, walking level, swallow, mood, diary.', 'do']] },
      { label: '3 months', sev: 'severe', head: 'About 6 in 10 have a problem', fig: 2, v: [[26, 32], [26, 40], [20, 37]], rows: [['home', 'Now', 'help with daily tasks, foggy thinking, low mood or flashbacks.'], ['bolt', 'You do', 'tell them it is common, and who to call.', 'do']] },
      { label: '12 months', sev: 'moderate', head: 'Still more than half', fig: 3, v: [[23, 27], [24, 34], [20, 33]], rows: [['home', 'Now', 'better for many, not for all.'], ['bolt', 'You do', '“Slow progress is still progress.” Keep checking.', 'do']] }
    ],
    note: 'Of 100 survivors. The pale part is the range: studies used different tests and cut-offs.'
  };

  D.rcbuild = {
    start: 'She is deep asleep, alone and lying flat. <b>Tap A to F.</b> Watch the bed change.',
    end: '<b>A full day.</b> In 15,226 patients, days with the whole bundle went with less delirium, fewer restraints and more survivors. (It shows a link, not proof.)',
    items: [
      { id: 'a', k: 'A', label: 'Pain', text: 'ask or score pain first, treat it before sedation.' },
      { id: 'b', k: 'B', label: 'Both trials', text: 'daily wake-up trial with breathing trial, if safe. The tube comes out sooner.' },
      { id: 'c', k: 'C', label: 'Light drug', text: 'lightest sedation per order. Avoid benzodiazepines when you can.' },
      { id: 'd', k: 'D', label: 'Delirium', text: 'CAM-ICU each shift. Glasses, hearing aids, clock, date. <a href="' + DEL + '">Delirium</a>' },
      { id: 'e', k: 'E', label: 'Move', text: 'awake enough first. Then edge of the bed, chair, steps, after a safety check. <a href="' + MOVE + '#safe">Safe to move?</a>' },
      { id: 'f', k: 'F', label: 'Family', text: 'invite them to stay, talk, help. They feel less anxious too.' },
      { id: 's', k: '+', label: 'Sleep', text: 'dark, quiet, bundled care at night. Food matters too: <a href="' + NUT + '">Malnutrition</a>' },
      { id: 'y', k: '+', label: 'Diary', text: 'staff and family write a few lines a day in plain words.' }
    ],
    note: 'More on each letter: <a href="' + PAD + '#day">A good ICU day</a>.'
  };

  D.teach = {
    cols: 3, start: 'say',
    items: [
      { id: 'say', label: 'Tell them', icon: 'rcsay', sev: 'info', rows: [['rcsay', 'Say', '“Many people feel weak, foggy or low for months. It is not your fault. It has a name, and there is help.”', 'do'], ['list', 'Give', 'it in writing, to the family too.', 'do']] },
      { id: 'screen', label: 'Screen', icon: 'list', sev: 'info', head: 'First check: 2–4 weeks after hospital', rows: [['brain', 'Thinking', 'MoCA: under 26 of 30 = look closer.'], ['heart', 'Mood', 'HADS: 8 or more. Trauma signs, IES-6: average 1.75 or more. (The longer IES-R has its own line.)'], ['rcwalk', 'Body', '6-minute walk, daily tasks. <b>Then repeat.</b> Compare with life before.']] },
      { id: 'clinic', label: 'Clinic', icon: 'steth', sev: 'info', rows: [['phone', 'Book', 'ICU recovery clinic if there is one, or primary care. Rehab, speech, counseling.', 'do'], ['rcteam', 'Peers', 'survivor groups: “I’m not the only one.”']] },
      { id: 'diary', label: 'Diary', icon: 'book', sev: 'info', rows: [['book', 'Why', 'fills the gaps: what was real, what was a dream.'], ['info', 'Proof?', 'mixed. A trial of 657 patients found no less PTSD. Pooled studies: less depression.'], ['rcban', 'Don’t', 'force it. She reads it when ready, with someone.', 'nv']] },
      { id: 'drive', label: 'Driving', icon: 'car', sev: 'severe', rows: [['info', 'Know', 'in one clinic, 13% of those who drove before were driving at 1 month. Half of them scored low on thinking.'], ['rcban', 'Say', '“Don’t drive until your provider clears you.”', 'nv']] },
      { id: 'work', label: 'Work', icon: 'rcwork', sev: 'moderate', rows: [['clock', 'Know', 'of those who worked before: about 1 in 3 are back by 3 months, 6 in 10 by 1 year. Some stop again.'], ['check', 'Do', 'part-time start, letter for the boss, social work for money.', 'do']] }
    ],
    note: 'Low mood, or thoughts of death? See <a href="' + MOOD + '#low">Mood disorders</a>. In danger now, in the US: call or text 988.'
  };

  D.quiz = [
    { tag: 'Recognize', plan: [TP.t], q: 'Mr. S had ARDS four months ago. His lungs are clear, but he forgets his pills, tires on stairs and avoids friends. What fits best?',
      options: ['Early dementia from his age', 'A normal wish to be alone', 'Post-intensive care syndrome', 'Side effects of old antibiotics'], answer: 2,
      why: 'New trouble with thinking, body and mood after critical illness is PICS. He needs screening and rehab, and to hear that it is common.' },
    { tag: 'Prevent', plan: [TP.t, TP.mob], q: 'Ms. Y is on day 3 with a ventilator, FiO₂ 0.4 and stable BP. Which plan lowers her risk of PICS the most?',
      options: ['Light sedation, daily wake-up, sit at the bedside', 'Deep sedation so that she remembers nothing', 'Bed rest until the breathing tube is out', 'Midazolam at night so that she sleeps well'], answer: 0,
      why: 'Fewer days of delirium and more movement protect thinking and muscle. Deep sedation does not protect against bad memories.' },
    { tag: 'Family', plan: [TP.t], q: 'Mr. Z is improving. His wife has not slept for days, cries and cannot recall what the doctor said. What is the BEST response?',
      options: ['Send her home until he is on the ward', 'Offer rest, short updates and support for her', 'Tell her that he is the one who is sick', 'Ask her not to cry in front of him'], answer: 1,
      why: 'Families get PICS too (PICS-F). Rest, short repeated updates in writing and a support contact help both of them.' },
    { tag: 'Follow-up', plan: [TP.t, TP.tool], q: 'Ms. V goes home after three weeks in the ICU. When should the first check for PICS be planned?',
      options: ['Only if her family calls', 'At her yearly physical', 'After six months at home', 'Within 2 to 4 weeks'], answer: 3,
      why: 'The 2020 critical care consensus advises checks starting 2 to 4 weeks after the hospital, then again over time, for thinking, mood and body.' },
    { tag: 'Diary', plan: [TP.t], q: 'Mr. U’s daughter asks if an ICU diary will stop him from getting PTSD. What is the most honest answer?',
      options: ['“Yes, if we write in it every single day.”', '“It may fill memory gaps, but it is no shield.”', '“No, diaries make the bad memories stronger.”', '“Only if he reads all of it before going home.”'], answer: 1,
      why: 'A large trial found no less PTSD with a diary, while pooled studies saw less depression. Many families value it. He reads it when he is ready.' }
  ];

  D.refs = {
    list: [
      'Marra A, et al. Co-occurrence of post-intensive care syndrome problems among 406 survivors of critical illness. Crit Care Med. 2018. doi:10.1097/CCM.0000000000003218',
      'Pandharipande PP, et al. Long-term cognitive impairment after critical illness. N Engl J Med. 2013. PMID 24088092.',
      'Jackson JC, et al. Depression, post-traumatic stress disorder, and functional disability in survivors of critical illness in the BRAIN-ICU study: a longitudinal cohort study. Lancet Respir Med. 2014. doi:10.1016/S2213-2600(14)70051-7',
      'Mikkelsen ME, et al. Society of Critical Care Medicine’s international consensus conference on prediction and identification of long-term impairments after critical illness. Crit Care Med. 2020;48(11):1670-1679. doi:10.1097/CCM.0000000000004586',
      'Pun BT, et al. Caring for critically ill patients with the ABCDEF bundle: results of the ICU Liberation Collaborative in over 15,000 adults. Crit Care Med. 2019;47(1):3-14. PMCID PMC6298815.',
      'Kamdar BB, et al. Return to work after critical illness: a systematic review and meta-analysis. Thorax. 2020;75(1):17. doi:10.1136/thoraxjnl-2019-213803',
      'Return to driving after critical illness. JAMA Intern Med. 2023. PMID 36976554.',
      'Garrouste-Orgeas M, et al. Effect of an ICU diary on posttraumatic stress disorder symptoms among patients receiving mechanical ventilation. JAMA. 2019. doi:10.1001/jama.2019.9058',
      'Barreto BB, et al. The impact of intensive care unit diaries on patients’ and relatives’ outcomes. Crit Care. 2019. doi:10.1186/s13054-019-2678-0',
      'Righy C, et al. Prevalence of post-traumatic stress disorder symptoms in adult critical care survivors: a systematic review and meta-analysis. Crit Care. 2019. doi:10.1186/s13054-019-2489-3',
      'Hosey MM, et al. Validation of the Impact of Event Scale-6 in ARDS survivors. Crit Care. 2019. doi:10.1186/s13054-019-2553-z',
      'Bjelland I, et al. The validity of the Hospital Anxiety and Depression Scale: an updated literature review. J Psychosom Res. 2002. PMID 11832252.',
      'Rosa RG, et al. Effect of flexible family visitation on delirium among patients in the intensive care unit: the ICU Visits randomized clinical trial. JAMA. 2019;322(3):216-228. doi:10.1001/jama.2019.8766',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts and search summaries; of the return-to-work review, only the results were read on the full page. Nothing was read in full. The range bars join different tests from different studies. PTSD numbers vary a lot, from about 4% to 44% by study. The ICU and ward steps are a sketch. The 2023 book was used as the topic outline.',
    disclaimer: 'For education only. The patient is fictional and the drawings are sketches. Screening, driving and work advice follow the provider and local rules.'
  };
  window.SHOCK_DATA = D;
})();
