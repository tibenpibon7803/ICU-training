/*
 * Medical non-adherence — QUICK-format lesson (Behavioral and Psychosocial, test plan I.D.3d). Page data for ShockUI + RecoverUI (assets/behav/recover.js).
 *
 * SOURCES. [S] = abstract, label excerpt or search summary ONLY. [T] = common bedside teaching, no source opened. [L] = same as a live lesson on this site. NO source was read in full.
 *  [S] About half of people with a long-term illness take medicine as prescribed (richer countries, "averages only 50%"): WHO 2003 report, WHO news page.
 *  [S] Teach-back, small pieces ("chunk and check"), explain again another way: AHRQ Health Literacy Universal Precautions Toolkit; AHRQ TeamSTEPPS teach-back.
 *  [S] Motivational interviewing: open questions, affirm, reflect, sum up. A 2017 meta-analysis is reported to help adherence; other reviewers call the evidence still open.
 *  [S] Capacity, four abilities (understand, appreciate, reason, state a choice); the bar rises with the risk: Appelbaum 2007 (summary; the word "reason" from Appelbaum and Grisso framework).
 *  [S] Leaving against advice: treat pain and withdrawal, no judgment, capacity, risks understood, less-harm discharge plan: AAFP 2023, Chest 2024 abstract. Readmission 2 to 4 times higher: search summary only.
 *      Insurance: 526 patients left, 453 insured, 18 denials, all billing errors, none because the patient left: Schaefer 2012 (one center).
 *  [S] Clonidine: taper over 2-4 days, rebound worse with a beta-blocker or higher dose: label (DailyMed, PDR). [L] rebound surge, never stop suddenly: hypertensive-crisis-data.js.
 *  [S] Stopping any oral anticoagulant early raises clot risk, boxed warning: rivaroxaban label 2026; apixaban monograph.
 *  [S] Transplant: median 36% of kidney graft losses followed missed medicine (10 cohort studies): Butler 2004.
 *  [S] Seizure drugs: longer gaps matter; one missed dose is debated (2025-2026 studies). Page says "missed for days".
 *  [L] Missed insulin and DKA; missed dialysis and high potassium.
 *  [T] The nine blocks and their fixes; NPO patients still need tacrolimus by an ordered route; draw the level before the dose; do not crush extended-release pills; patch check for clonidine.
 * PATIENTS (fictional): Ms. J 63 (she), Mr. B 58 (he), Ms. R 71 (she), Mr. T 45 (he); quiz: Mr. D, Ms. L, Mr. K, Ms. P.
 */
(function () {
  'use strict';
  var D = {}, LIST = '../../index.html#msk-neuro-behavioral', DKA = '../endocrine/dka.html', CKD = '../renal/ckd.html', HTN = '../cardiovascular/hypertensive-crisis.html', SZ = '../neurological/seizure-disorders.html', PE = '../pulmonary/pulmonary-embolus.html';

  D.backnav = {
    back: { label: 'Behavioral', href: LIST },
    links: [{ label: 'Home', href: '../../index.html', icon: 'home' }],
    crumbs: [{ label: 'Home', href: '../../index.html' }, { label: 'Behavioral', href: LIST }, { label: '3d. Medical non-adherence' }],
    end: 'Done with medical non-adherence?',
    next: { pre: 'Next', label: 'Mood disorders', href: 'mood-disorders.html' }
  };
  D.page = {
    title: 'Medical non-adherence',
    lead: 'Not “noncompliant”. Something blocked the pill. Find the block, fix the block.',
    eyebrow: 'CCRN test plan · Behavioral 3d',
    format: { type: 'quick', min: 9 },
    hero: ['#123047', '#1f6b75', '#ffd27a'],
    chips: ['About half miss doses', 'Ask, don’t blame', 'Saying no is a right'],
    sections: [
      { id: 'road', nav: 'The road', title: 'Key picture: what blocks the pill?', components: ['rcfix'] },
      { id: 'talk', nav: 'Ask', title: 'Ask without blame', components: ['rctalk'] },
      { id: 'icu', nav: 'Back in ICU', title: 'The missed dose that brings them back', components: ['rcpick@back'] },
      { id: 'no', nav: 'Saying no', title: 'The right to say no', components: ['rctabs'] },
      { id: 'match', nav: 'Fix-it board', title: 'Fix-it board', components: ['rcmatch'] },
      { id: 'quiz', nav: 'Test', title: 'Test yourself', components: ['exam', 'quiz'] }
    ]
  };
  var TP = { t: 'Medical non-adherence', b: 'conduct behavioral therapeutic interventions' };
  D.exam = {
    title: 'On the CCRN exam',
    groups: [{ label: 'Behavioral and Psychosocial', icon: 'brain', items: ['d. ' + TP.t] }, { label: 'Nursing actions', icon: 'check', items: [TP.b] }],
    source: 'Item names quoted from the CCRN Exam Handbook (Direct Care), November 2026 edition: Adult CCRN Test Plan (exams on and after November 12, 2025) and Testable Nursing Actions.'
  };

  D.rcfix = {
    art: 'road', count: 'blocks cleared',
    items: [
      { id: 'cost', label: 'Cost', rows: [['rcsay', 'Ask', '“Do you ever skip doses to make them last?”']], btn: 'Get help with cost', done: 'Social work, generic drug, copay help. Before discharge.' },
      { id: 'ride', label: 'No ride', rows: [['rcsay', 'Ask', '“How do you get to the pharmacy, or to dialysis?”']], btn: 'Bring it to the patient', done: 'Meds to bed, mail delivery, 90-day supply, ride program.' },
      { id: 'open', label: 'Can’t open', rows: [['rcsay', 'Ask', '“Show me how you open it and read the label.”']], btn: 'Change the bottle', done: 'Easy caps, blister packs, large print, glasses on.' },
      { id: 'clear', label: 'Not clear', rows: [['rcsay', 'Ask', '“What is this pill for?” Use an interpreter, not the family.']], btn: 'Say it simply', done: 'Three points, plain words, a picture. Then teach-back.' },
      { id: 'forget', label: 'Forgets', rows: [['rcsay', 'Ask', '“Which dose is easiest to miss?” New memory trouble? Report it.']], btn: 'Tie it to a habit', done: 'Pill box, phone alarm, next to the toothbrush. Ask about once-daily.' },
      { id: 'side', label: 'Side effects', rows: [['rcsay', 'Ask', '“How do you feel after you take it?” Dizzy, cough, sex, toilet trips.']], btn: 'Tell the prescriber', done: 'Another time, dose or drug. The patient is not “difficult”.' },
      { id: 'fear', label: 'Fear', rows: [['rcsay', 'Ask', '“What worries you most about it?”']], btn: 'Answer that fear', done: 'Name the fear first. Then one honest fact, not ten.' },
      { id: 'belief', label: 'Beliefs', rows: [['rcsay', 'Ask', '“What do you use at home that helps?” Herbs, faith, fasting.']], btn: 'Plan around it', done: 'Respect it, check herbs with pharmacy, plan fasting days.' },
      { id: 'mood', label: 'Low mood', rows: [['rcsay', 'Ask', '“Have you lost interest in things lately?”']], btn: 'Screen and refer', done: 'Two-question screen. See <a href="mood-disorders.html#low">Mood disorders</a>.' }
    ],
    end: '<b>The road is open.</b> Most people have more than one block. Keep asking: “What else gets in the way?”'
  };

  D.rctalk = {
    meter: 'Trust',
    scenes: [{
      who: 'Ms. J, 63.', look: 'Heart failure, back in the ICU with wet lungs. She stopped her water pill.', trust: 25, skin: '#a9714b', hair: '#5c5f66',
      turns: [
        { say: 'I know. I messed up. Everyone will yell at me.', opts: [
          { t: '“Many people miss pills. What gets in the way?”', ok: 1, tag: 'Open question', why: 'Normal, no blame, and she can tell the real story.' },
          { t: '“Why did you stop? Your heart is very weak.”', why: '“Why” sounds like blame. She closes up.' },
          { t: '“Don’t worry about that now. Just rest.”', why: 'Kind, but the block stays hidden.' }] },
        { say: 'I clean offices. Two buses. I can’t stop to pee.', opts: [
          { t: '“You could drink less on work days.”', why: 'Quick advice before you understand.' },
          { t: '“The pill gets in the way of your job.”', ok: 1, tag: 'Reflect', why: 'Say back what you heard. She feels understood.' },
          { t: '“Your health has to come before a job.”', why: 'Her job pays the rent. That is a lecture.' }] },
        { say: 'Yes. And I need this job.', opts: [
          { t: '“If you stop again, you could die.”', why: 'Fear alone rarely changes a habit.' },
          { t: '“Here is a leaflet. It explains the drug.”', why: 'Paper does not solve two buses.' },
          { t: '“What do you want to stay well for?”', ok: 1, tag: 'Her reason', why: 'People follow their own reasons, not ours.' }] },
        { say: 'My grandson. I walk him to school.', opts: [
          { t: '“May I share an idea? We could ask about the timing.”', ok: 1, tag: 'Ask permission', why: 'You offer, she decides, the prescriber changes the order.' },
          { t: '“Then skip it on work days and take two at night.”', why: 'Unsafe. A nurse does not change the dose.' },
          { t: '“Lovely! So you will take it every morning.”', why: 'That is your plan. Her problem is still there.' }] },
        { cue: 'The provider moves the pill to after her shift.', say: 'OK.', opts: [
          { t: '“Do you understand? Any questions?”', why: 'Almost everyone says yes to that.' },
          { t: '“Did I explain it well? Tell me your plan at home.”', ok: 1, tag: 'Teach-back', why: 'You test your teaching, not her.' },
          { t: '“Good. Sign here and you are all set.”', why: 'A signature is not understanding.' }] }
      ],
      end: '“I take it at 4, when I get home. I weigh myself every morning.” <b>Her words, her plan.</b>'
    }]
  };

  D.back = {
    cols: 3, start: 'ins',
    items: [
      { id: 'ins', label: 'Insulin', icon: 'syringe', sev: 'critical', head: 'No insulin → DKA', rows: [['flask', 'Check', 'glucose, ketones, K⁺, gap. <a href="' + DKA + '">DKA</a>'], ['rcsay', 'Ask', 'cost? sick and not eating? pump stopped?', 'do']] },
      { id: 'dial', label: 'Dialysis', icon: 'kidney', sev: 'critical', head: 'Missed dialysis → high K⁺, wet lungs', rows: [['pulse', 'Check', 'EKG and K⁺ now, weight, oxygen. <a href="' + CKD + '">CKD</a>'], ['rcsay', 'Ask', 'a ride? pain? work hours?', 'do']] },
      { id: 'thin', label: 'Blood thinner', icon: 'clot', sev: 'critical', head: 'No blood thinner → clot', rows: [['eye', 'Check', 'stroke signs, breathing, legs, valve patients. <a href="' + PE + '">PE</a>'], ['rcsay', 'Ask', '“When was the last dose?” The answer changes treatment.', 'do']] },
      { id: 'sz', label: 'Seizure drug', icon: 'bolt', sev: 'critical', head: 'Missed for days → seizures', rows: [['brain', 'Check', 'drug level if ordered, glucose, airway. <a href="' + SZ + '">Seizures</a>'], ['pill', 'Do', 'home drug on time. Cannot swallow? Ask for IV.', 'do']] },
      { id: 'tx', label: 'Transplant', icon: 'heart', sev: 'severe', head: 'No anti-rejection drug → rejection', rows: [['flask', 'Check', 'organ labs, fever, drug level <b>before</b> the dose.'], ['pill', 'Do', 'NPO is not a reason to skip. Ask for another route.', 'do']] },
      { id: 'bp', label: 'Clonidine', icon: 'gauge', sev: 'severe', head: 'Clonidine stopped → BP rebounds', rows: [['gauge', 'Check', 'BP shoots up, fast heart. Look for a patch. <a href="' + HTN + '">Hypertensive crisis</a>'], ['rcban', 'Never', 'stop it suddenly. It is stepped down over days, per order.', 'nv']] }
    ]
  };

  D.rccap = {
    parts: [{ id: 'u', label: 'Understand', ask: 'What is wrong?' }, { id: 'a', label: 'Appreciate', ask: 'What could happen to you?' }, { id: 'r', label: 'Reason', ask: 'How did you decide?' }, { id: 'c', label: 'Choose', ask: 'What is your choice?' }],
    cases: [
      { who: '<b>Mr. B, 58,</b> says no to dialysis.', said: ['My kidneys stopped. The machine cleans my blood.', 'Without it I will die, maybe in days.', 'I saw my brother on it. I want time at home.', 'No dialysis. Same as yesterday.'], a: -1, why: '<b>All four are there.</b> A choice we dislike is still his choice. Tell the provider, offer comfort care.' },
      { who: '<b>Ms. R, 71,</b> says no to surgery on her foot.', said: ['They say it is infected and must come off.', 'Not my foot. That is another patient’s.', 'So I do not need surgery.', 'No surgery. I said it twice.'], a: 1, why: '<b>Appreciate is missing.</b> She knows the facts but not that they are about her. Check for delirium, call the provider.' },
      { who: '<b>Mr. T, 45,</b> has a blocked bowel.', said: ['My bowel is blocked. Surgery opens it.', 'I could die without it.', 'I want to live, but I fear the pain.', 'Yes... no, no... wait, yes. No.'], a: 3, why: '<b>No steady choice.</b> Treat pain, check drugs and oxygen, ask again soon.' }
    ],
    end: '<b>You check and report. The provider decides on capacity.</b> It is about this decision, today. It can come back when delirium clears.',
    note: 'No capacity? The legal decision-maker speaks for the patient. Emergencies: follow law and policy.'
  };
  D.rctabs = [{ label: 'Able to decide?', icon: 'brain', comp: 'rccap' }, { label: 'Wants to leave', icon: 'rcdoor', comp: 'rcpick', key: 'leave' }];
  D.leave = {
    cols: 4, start: 'why',
    items: [
      { id: 'why', label: 'Wants to go', icon: 'rcdoor', sev: 'severe', head: '“I’m leaving.”', rows: [['rcsay', 'Ask first', '“What do you need right now?” Often pain, withdrawal, a pet, a child, money.'], ['check', 'Fix', 'what you can, then call the provider.', 'do']] },
      { id: 'safe', label: 'Safe exit', icon: 'check', sev: 'normal', head: 'Still leaving, with capacity', rows: [['check', 'Give', 'risks in plain words, medicines, a visit date, when to come back.', 'do'], ['bandage', 'Before the door', 'IV and lines out, ride home, belongings.', 'do']] },
      { id: 'form', label: 'The form', icon: 'list', sev: 'info', head: 'A signature is not the goal', rows: [['list', 'Chart', 'his words, what you told him, who you called. Will not sign? Chart that.']] },
      { id: 'dont', label: 'Don’t say', icon: 'rcban', sev: 'critical', head: '“Insurance won’t pay.”', rows: [['x', 'Not shown', 'in one study of 453 insured patients who left, none was denied for leaving.', 'nv'], ['rcsay', 'Say', '“Come back any time. We will take care of you.”', 'do']] }
    ],
    note: 'No capacity, or danger to self or others? Do not just let the patient walk out. Call the provider and follow policy.'
  };

  D.rcmatch = {
    left: 'Problem', right: 'Best fix',
    pairs: [
      ['Splits pills to save money', 'Social work, generic, copay help', 'Cutting doses to save money is common. Ask every patient.'],
      ['Dizzy after each dose', 'Ask about timing, dose or drug', 'A side effect needs the prescriber, not a lecture.'],
      ['Weak hands, stiff bottle', 'Easy caps or blister packs', 'Pharmacy can change the package.'],
      ['Speaks another language', 'Trained interpreter, pictures', 'Family may leave things out.'],
      ['Forgets the evening pill', 'Phone alarm, once-daily option', 'Fewer doses, fewer misses.'],
      ['Misses dialysis on Mondays', 'Ride program, new time slot', 'Often a ride or work problem.']
    ],
    end: '<b>Six problems, six different fixes.</b> “Teach again” solves only one kind of problem.'
  };

  D.quiz = [
    { tag: 'First words', plan: [TP.t, TP.b], q: 'Mr. D is back with DKA. He says he ran out of insulin. What should the nurse say first?',
      options: ['“You know how dangerous that is, right?”', '“Tell me what happened when it ran out.”', '“I will ask for a diabetes class for you.”', '“Next time, call us before it gets bad.”'], answer: 1,
      why: 'An open question without blame finds the block: cost, a lost job, a pharmacy delay. The class may not fix any of those.' },
    { tag: 'Teach-back', plan: [TP.t, TP.b], q: 'The nurse has taught Ms. L about her new blood thinner. Which check works best?',
      options: ['Ask if she has any questions left', 'Have her sign the teaching sheet', 'Leave the booklet at the bedside', 'Ask her to say how she will take it'], answer: 3,
      why: 'Teach-back shows what was understood. Yes-or-no questions, signatures and booklets do not.' },
    { tag: 'Right to refuse', plan: [TP.t], q: 'Mr. K, awake and clear, refuses a transfusion. He states the risk, his reason and the same choice twice. What should the nurse do?',
      options: ['Tell the provider and respect his choice', 'Ask his wife to sign the consent for him', 'Give it now, because the bleeding is severe', 'Chart that he lacks capacity to refuse'], answer: 0,
      why: 'Understand, appreciate, reason, choose: all four are present. His wife cannot overrule him. The provider discusses other options.' },
    { tag: 'Rebound', plan: [TP.t], q: 'Ms. P lost her clonidine three days ago. BP is 224/118, HR 116. Which plan fits best?',
      options: ['Teach her about salt before any drug', 'Wait for the BP to settle by itself', 'Report the missed drug to the provider now', 'Double her next clonidine dose at the bedside'], answer: 2,
      why: 'Stopping clonidine suddenly can make BP rebound. The provider needs to know today and orders how to restart. Look for organ damage too.' },
    { tag: 'Leaving', plan: [TP.t], q: 'A patient with capacity still wants to leave after pain, worries and risks were addressed. What is the BEST action?',
      options: ['Hold his clothes until the team comes', 'Send him with medicines and a visit date', 'Warn him that insurance will not pay now', 'Let him go quickly, without discharge papers'], answer: 1,
      why: 'Leaving against advice is still a discharge. Medicines, a visit and “come back any time” lower the harm. Holding him or scaring him is not right.' }
  ];

  D.refs = {
    list: [
      'World Health Organization. Adherence to Long-Term Therapies: Evidence for Action. Geneva: WHO; 2003.',
      'Agency for Healthcare Research and Quality. AHRQ Health Literacy Universal Precautions Toolkit. 3rd ed. AHRQ Publication No. 23-0075.',
      'Appelbaum PS. Assessment of patients’ competence to consent to treatment. N Engl J Med. 2007;357(18):1834-1840.',
      'Schaefer GR, et al. Financial responsibility of hospitalized patients who left against medical advice: medical urban legend? J Gen Intern Med. 2012. PMCID PMC3378751.',
      'The challenges of discharge against medical advice: conflict and consequences. Am Fam Physician. August 2023.',
      '“Against medical advice” discharges after respiratory-related hospitalizations: strategies for respectful care. Chest. 2024. PMID 38906461.',
      'Butler JA, et al. Frequency and impact of nonadherence to immunosuppressants after renal transplantation: a systematic review. Transplantation. 2004;77(5):769-776.',
      'Clonidine hydrochloride tablets: prescribing information. DailyMed.',
      'Xarelto (rivaroxaban): prescribing information. US Food and Drug Administration; revised 2026.',
      'Hartjes TM, ed. Core Curriculum for High Acuity, Progressive, and Critical Care Nursing. 8th ed. St. Louis, MO: Elsevier; 2023.',
      'AACN Certification Corporation. CCRN Exam Handbook (Direct Care). Aliso Viejo, CA: AACN Certification Corporation; November 2026 edition. Includes the Adult CCRN Test Plan in effect for exams on and after November 12, 2025.'
    ],
    note: 'What was checked: abstracts, label excerpts and search summaries only; nothing was read in full. The nine blocks and their fixes are common bedside teaching. The insurance study is from one center. Reviewers disagree on how well motivational interviewing works for pills. The 2023 book was used as the topic outline.',
    disclaimer: 'For education only. Patients are fictional. Capacity, refusal and leaving against advice follow your state law, your policy and the provider’s decision.'
  };
  window.SHOCK_DATA = D;
})();
