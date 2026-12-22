/* ICU Training — curriculum map.
 * Source: AACN Certification Corporation, CCRN Exam Handbook (Direct Care), November 2026,
 * "Adult CCRN Test Plan" (applies to exams taken on and after November 12, 2025) and
 * "Testable Nursing Actions". Topic titles, numbers and letters are copied verbatim.
 *
 * Shape: window.CURRICULUM = { source, exam, areas: [ {
 *   id (home anchor), code ('I.A'), title, short, weight (% of exam), domain ('cj'|'pcep'),
 *   groups: [ { num|null, title|null, topics: [ {
 *     num ('17' or 'a'), title (verbatim), slug (anchor = '#t-'+slug), href (from site root) | null,
 *     tier, status: 'live'|'soon', aliases: [search terms], lessons?: [ {title, href, status, aliases} ],
 *     skill?: true   // supplementary SKILL page (e.g. lung assessment), NOT a numbered test-plan item: num is null,
 *                    // the outline shows "Skill" instead of a number, search shows "<area code> · Skill", and it is
 *                    // left out of every topic count. List skills after the numbered topics of their area.
 *   } ] } ],
 *   actions: [ { label, items: [ string | {text, sub:[string]} ] } ]   // Testable Nursing Actions
 * } ] }
 *
 * TIER RULE (lesson length follows exam yield):
 *   'full'     = high-yield cornerstone of an area worth >=12% (core hemodynamics/ABCs, the conditions
 *                that drive many items and many other topics): long interactive lesson like Shock.
 *   'standard' = commonly tested condition: medium lesson (key visual + priorities + 3-5 Q quiz).
 *                Also the scenario-heavy Professional Caring items (Advocacy, Caring Practices, Collaboration).
 *   'quick'    = lower-yield / narrower topic (and the smaller Professional Caring subcategories): 1-screen recap
 *                + a few questions.
 * Status 'live' only when a lesson page exists. hrefs are relative to the site root
 * (pages in subfolders must prefix '../' as needed — see assets/site/site.js ICU.href()).
 */
(function () {
  function T(num, title, tier, slug, aliases, extra) {
    var t = { num: num, title: title, slug: slug || auto(title), href: null, tier: tier, status: 'soon', aliases: aliases || [] };
    if (extra) for (var k in extra) t[k] = extra[k];
    return t;
  }
  function auto(title) {
    return title.replace(/\(.*?\)/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  var SHOCK = 'modules/shock/index.html';
  var live = function (href) { return { href: href, status: 'live' }; };

  var areas = [
    {
      id: 'cardiovascular', code: 'I.A', title: 'Cardiovascular', short: 'Cardio', weight: 13, domain: 'cj', icon: 'heart',
      groups: [{ num: null, title: null, topics: [
        T('1', 'Acute coronary syndrome', 'full', 'acs', ['ACS', 'STEMI', 'NSTEMI', 'UA', 'NSTE-ACS', 'MI', 'myocardial infarction', 'unstable angina', 'chest pain', 'heart attack', 'troponin', '12-lead', 'ST elevation'],
          { href: 'modules/cardiovascular/acs.html', status: 'live', lessons: [
            { title: 'Acute coronary syndrome', href: 'modules/cardiovascular/acs.html', status: 'live', aliases: ['ACS', 'STEMI', 'NSTEMI', 'UA', 'MI', 'heart attack', 'chest pain', '12-lead ECG', 'ST elevation', 'door-to-balloon', 'fibrinolytic', 'thrombolytic', 'troponin', 'RV infarct', 'posterior MI', 'nitroglycerin', 'DAPT'] },
            { title: 'Acute coronary syndrome: 3D journey', href: 'modules/cardiovascular/journey-acs.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'ACS', 'STEMI', 'MI', 'heart attack', 'plaque rupture'] }
          ] }),
        T('2', 'Aortic aneurysm, dissection, rupture (i.e. thoracic, abdominal)', 'standard', 'aortic-aneurysm-dissection', ['AAA', 'TAA', 'aortic aneurysm', 'aortic dissection', 'dissection', 'aortic rupture', 'ruptured AAA', 'Stanford', 'DeBakey', 'TEVAR', 'EVAR', 'anti-impulse', 'lumbar drain', 'spinal cord ischemia', 'endoleak'],
          live('modules/cardiovascular/aortic.html')),
        T('3', 'Cardiac infection and inflammatory diseases', 'quick', 'cardiac-infection-inflammation', ['endocarditis', 'pericarditis', 'myocarditis', 'infective endocarditis', 'IE', 'Duke criteria', 'vegetation', 'blood cultures', 'TEE', 'IV drug use', 'Janeway lesions', 'Osler nodes', 'splinter hemorrhages', 'Roth spots', 'septic emboli', 'friction rub', 'pericardial rub', 'pericarditis vs STEMI', 'diffuse ST elevation', 'PR depression', 'colchicine', 'Dressler syndrome', 'post-MI pericarditis', 'postpericardiotomy syndrome', 'fulminant myocarditis', 'myopericarditis', 'viral myocarditis'],
          live('modules/cardiovascular/cardiac-infection-inflammation.html')),
        T('4', 'Cardiac surgery', 'standard', 'cardiac-surgery', ['CABG', 'valve replacement', 'open heart', 'post-op cardiac', 'cardiac surgery', 'post-op CABG', 'CVICU', 'chest tube output', 'mediastinal bleeding', 'protamine', 'vasoplegia', 'low cardiac output syndrome', 'epicardial pacing wires', 'epicardial wires', 'post-op AF', 'POAF', 'CALS', 'resternotomy', 'mechanical valve', 'warfarin INR valve', 'radial artery graft', 'mediastinitis', 'sternal precautions', 'postpericardiotomy syndrome', 'fast-track extubation'],
          live('modules/cardiovascular/cardiac-surgery.html')),
        T('5', 'Cardiac tamponade', 'standard', 'cardiac-tamponade', ['tamponade', 'Beck triad', 'pulsus paradoxus', 'pericardial effusion', 'obstructive shock', 'pericardiocentesis', 'electrical alternans', 'equalization of pressures', 'chest tube', 'mediastinal tube', 'epicardial wires', 'post-op tamponade', 'chest tube stopped', 'pericardial drain', 'malignant effusion'],
          { href: 'modules/cardiovascular/cardiac-tamponade.html', status: 'live', lessons: [
            { title: 'Cardiac tamponade', href: 'modules/cardiovascular/cardiac-tamponade.html', status: 'live', aliases: ['tamponade', 'Beck triad', 'pulsus paradoxus', 'pericardiocentesis', 'pericardial effusion', 'post-op tamponade', 'chest tube', 'chest tube stopped', 'epicardial wire removal', 'equalization of pressures', 'electrical alternans', 'pericardial drain', 'malignant effusion'] },
            { title: 'Related: tamponade in Obstructive shock', href: 'modules/shock/obstructive.html#tamponade', status: 'live', aliases: ['tamponade', 'cardiac tamponade', 'Beck triad', 'pulsus paradoxus', 'pericardiocentesis', 'electrical alternans', 'equalization of pressures'] }] }),
        T('6', 'Cardiac trauma', 'quick', 'cardiac-trauma', ['blunt cardiac injury', 'BCI', 'myocardial contusion', 'cardiac contusion', 'chest trauma', 'blunt chest trauma', 'steering wheel injury', 'penetrating cardiac injury', 'stab wound', 'gunshot wound', 'cardiac box', 'impaled object', 'hemopericardium', 'traumatic tamponade', 'Beck triad', 'FAST exam', 'ED thoracotomy', 'resuscitative thoracotomy', 'commotio cordis', 'traumatic aortic injury', 'blunt aortic injury', 'BTAI', 'aortic transection', 'widened mediastinum', 'deceleration injury', 'sternal fracture', 'pseudocoarctation'],
          live('modules/cardiovascular/cardiac-trauma.html')),
        T('7', 'Cardiac/vascular catheterization', 'standard', 'cardiac-catheterization', ['cardiac cath', 'cath lab', 'catheterization', 'PCI', 'angiogram', 'angiography', 'sheath', 'sheath removal', 'femoral access', 'radial access', 'TR band', 'radial band', 'ACT', 'retroperitoneal bleed', 'RP bleed', 'pseudoaneurysm', 'AV fistula', 'contrast nephropathy', 'contrast AKI', 'CI-AKI', 'metformin contrast', 'shellfish allergy', 'DAPT', 'stent thrombosis', 'vasovagal', 'patent hemostasis', 'right heart cath', 'FFR'],
          live('modules/cardiovascular/cardiac-catheterization.html')),
        T('8', 'Cardiogenic shock', 'full', 'cardiogenic-shock', ['cardiogenic', 'pump failure', 'IABP', 'Impella', 'ECMO', 'VA-ECMO', 'SCAI', 'cardiac power output', 'CPO', 'PAPi', 'RV infarct', 'mechanical circulatory support', 'MCS'],
          { href: 'modules/shock/cardiogenic.html', status: 'live', lessons: [
            { title: 'Cardiogenic shock', href: 'modules/shock/cardiogenic.html', status: 'live', aliases: [] },
            { title: 'Cardiogenic shock: 3D journey', href: 'modules/shock/journey-cardiogenic.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'cardiogenic', 'pump failure'] }
          ] }),
        T('9', 'Cardiomyopathy', 'standard', 'cardiomyopathy', ['dilated', 'hypertrophic', 'HOCM', 'HCM', 'restrictive', 'takotsubo', 'stress cardiomyopathy', 'broken heart syndrome', 'dilated cardiomyopathy', 'DCM', 'hypertrophic cardiomyopathy', 'obstructive HCM', 'LVOT obstruction', 'SAM', 'systolic anterior motion', 'Valsalva murmur', 'squatting murmur', 'cardiac amyloidosis', 'amyloid', 'ATTR', 'peripartum cardiomyopathy', 'PPCM', 'ARVC', 'mavacamten', 'septal myectomy', 'alcohol septal ablation', 'disopyramide', 'phenylephrine HOCM'],
          live('modules/cardiovascular/cardiomyopathy.html')),
        T('10', 'Dysrhythmias', 'full', 'dysrhythmias', ['arrhythmia', 'dysrhythmia', 'AFib', 'A-fib', 'atrial fibrillation', 'atrial flutter', 'SVT', 'VT', 'VF', 'heart block', 'bradycardia', 'tachycardia', 'ACLS', 'ECG', 'EKG', 'rhythm strip', 'Wenckebach', 'Mobitz', 'complete heart block', 'torsades', 'cardioversion', 'defibrillation', 'pacemaker', 'temporary pacing', 'transcutaneous pacing', 'TCP', 'transvenous pacing', 'adenosine', 'amiodarone', 'QTc', "H's and T's"],
          { href: 'modules/cardiovascular/dysrhythmias.html', status: 'live', lessons: [
            { title: 'Dysrhythmias', href: 'modules/cardiovascular/dysrhythmias.html', status: 'live', aliases: ['arrhythmia', 'AFib', 'atrial fibrillation', 'atrial flutter', 'SVT', 'VT', 'VF', 'rhythm strip', 'Wenckebach', 'Mobitz', 'complete heart block', 'torsades', 'cardioversion', 'defibrillation', 'pacemaker', 'TCP', 'transcutaneous pacing', 'transvenous pacing', 'adenosine', 'amiodarone', 'QTc', "H's and T's", 'ACLS', 'ICD', 'ablation'] },
            { title: 'Dysrhythmias: 3D journey', href: 'modules/cardiovascular/journey-dysrhythmias.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'conduction system', 'SA node', 'AV node', 'AFib', 'heart block', 'pacing', 'VF', 'defibrillation'] }
          ] }),
        T('11', 'Heart failure', 'full', 'heart-failure', ['HF', 'CHF', 'HFrEF', 'HFpEF', 'HFmrEF', 'ADHF', 'systolic', 'diastolic', 'pulmonary edema', 'BNP', 'NT-proBNP', 'GDMT', 'warm and wet', 'cold and wet', 'diuretic', 'LVAD', 'ICD', 'CRT', 'daily weight', 'ARNI', 'SGLT2'],
          { href: 'modules/cardiovascular/heart-failure.html', status: 'live', lessons: [
            { title: 'Heart failure', href: 'modules/cardiovascular/heart-failure.html', status: 'live', aliases: ['HF', 'CHF', 'HFrEF', 'HFpEF', 'ADHF', 'GDMT', 'BNP', 'NT-proBNP', 'pulmonary edema', 'warm and wet', 'cold and wet', 'diuretic', 'furosemide', 'LVAD', 'ICD', 'CRT', 'daily weight', 'ARNI', 'SGLT2'] },
            { title: 'Heart failure: 3D journey', href: 'modules/cardiovascular/journey-hf.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'HF', 'CHF', 'pulmonary edema', 'alveoli'] }
          ] }),
        T('12', 'Hypertensive crisis', 'standard', 'hypertensive-crisis', ['hypertensive emergency', 'hypertensive urgency', 'HTN crisis', 'malignant hypertension', 'hypertensive encephalopathy', 'autoregulation', '25% rule', 'nicardipine', 'clevidipine', 'labetalol', 'nitroprusside', 'cyanide toxicity', 'pheochromocytoma', 'phentolamine', 'severe preeclampsia', 'preeclampsia BP', 'cocaine hypertension'],
          live('modules/cardiovascular/hypertensive-crisis.html')),
        T('13', 'Myocardial conduction system defects (e.g., prolonged QT interval, Wolff-Parkinson-White)', 'standard', 'conduction-defects', ['long QT', 'QT prolongation', 'QTc', 'Bazett', 'WPW', 'Wolff-Parkinson-White', 'pre-excitation', 'delta wave', 'pre-excited AF', 'accessory pathway', 'AVRT', 'torsades', 'torsade de pointes', 'bundle branch block', 'RBBB', 'LBBB', 'fascicular block', 'hemiblock', 'LAFB', 'bifascicular', 'bifascicular block', 'conduction defects', 'Brugada', 'congenital long QT', 'LQTS', 'procainamide', 'magnesium'],
          live('modules/cardiovascular/conduction-defects.html')),
        T('14', 'Structural heart defects (acquired and congenital, including valvular disease)', 'standard', 'structural-heart-defects', ['valve', 'aortic stenosis', 'mitral regurgitation', 'VSD', 'papillary muscle rupture', 'murmur', 'valvular heart disease', 'AS', 'aortic regurgitation', 'aortic insufficiency', 'mitral stenosis', 'tricuspid regurgitation', 'TAVR', 'TAVI', 'SAVR', 'MitraClip', 'TEER', 'mitral clip', 'valve replacement', 'mechanical valve', 'bioprosthetic valve', 'INR goal', 'heart murmur', 'giant v waves', 'ASD', 'atrial septal defect', 'ventricular septal defect', 'PDA', 'PFO', 'coarctation', 'tetralogy of Fallot', 'Eisenmenger', 'bicuspid aortic valve', 'endocarditis prophylaxis', 'congenital heart disease', 'ACHD'],
          live('modules/cardiovascular/structural-heart-defects.html')),
        T('15', 'Vascular disorders (e.g., arterial/venous stenosis)', 'quick', 'vascular-disorders', ['PAD', 'DVT', 'peripheral arterial disease', 'peripheral artery disease', 'carotid stenosis', 'arterial stenosis', 'venous stenosis', 'arterial vs venous', 'arterial ulcer', 'venous ulcer', 'venous insufficiency', 'chronic venous disease', 'claudication', 'intermittent claudication', 'rest pain', 'ABI', 'ankle-brachial index', 'acute limb ischemia', 'ALI', '6 Ps', 'deep vein thrombosis', 'Virchow triad', 'Wells score', 'phlegmasia', 'phlegmasia cerulea dolens', 'TIA', 'amaurosis fugax', 'carotid bruit', 'renal artery stenosis', 'RAS', 'renovascular hypertension'],
          live('modules/cardiovascular/vascular-disorders.html')),
        T('16', 'Vascular interventions (e.g., stents, fem-pop bypass, carotid endarterectomy)', 'quick', 'vascular-interventions', ['stent', 'fem-pop', 'fem-pop bypass', 'CEA', 'carotid endarterectomy', 'CAS', 'carotid stent', 'PTA', 'angioplasty', 'EVAR', 'bypass graft', 'compartment syndrome'],
          live('modules/cardiovascular/vascular-interventions.html')),
        // supplementary skill (not a numbered test-plan item): supports the Cardiovascular topics above
        T(null, 'Heart assessment: heart sounds and murmurs', 'standard', 'heart-assessment', ['heart sounds', 'S1', 'S2', 'S3', 'S4', 'gallop', 'ventricular gallop', 'atrial gallop', 'murmur', 'heart murmur', 'holosystolic', 'pansystolic', 'systolic murmur', 'diastolic murmur', 'diastolic rumble', 'opening snap', 'ejection click', 'split S2', 'split S1', 'auscultation', "Erb's point", 'Erbs point', 'apex', 'PMI', 'point of maximal impulse', 'aortic area', 'pulmonic area', 'tricuspid area', 'mitral area', 'pericardial friction rub', 'murmur grade', 'bell', 'diaphragm', 'stethoscope', 'cardiac exam', 'Kentucky', 'Tennessee'],
          { skill: true, href: 'modules/cardiovascular/heart-assessment.html', status: 'live' }),
        T(null, 'EKG for nurses: read the strip, act fast', 'standard', 'ekg', ['EKG', 'ECG', 'rhythm strip', 'telemetry', 'read EKG', 'read ECG', 'how to read an EKG', 'arrhythmia', 'dysrhythmia', 'VF', 'ventricular fibrillation', 'VT', 'ventricular tachycardia', 'torsades', 'torsades de pointes', 'asystole', 'PEA', 'heart block', 'complete heart block', 'Mobitz', 'Wenckebach', 'AFib', 'atrial fibrillation', 'flutter', 'atrial flutter', 'SVT', 'PVC', 'peaked T waves', 'U wave', 'hyperkalemia EKG', 'hypokalemia EKG', 'hypocalcemia EKG', 'hypercalcemia EKG', 'hypomagnesemia', 'sine wave', 'QT', 'QTc', 'long QT', 'ST elevation', 'lead placement', 'electrode placement', 'artifact', 'calipers', '6-second strip', 'alarm fatigue', 'digoxin toxicity'],
          { skill: true, href: 'modules/cardiovascular/ekg.html', status: 'live' }),
        T(null, 'Arterial line and CVP: level, zero, read', 'standard', 'arterial-line-cvp', ['arterial line', 'art line', 'a-line', 'aline', 'radial line', 'femoral line', 'CVP', 'central venous pressure', 'transducer', 'leveling', 'level and zero', 'zeroing', 'phlebostatic axis', 'square wave test', 'fast flush', 'overdamped', 'underdamped', 'damping', 'dicrotic notch', 'MAP', 'pressure bag', 'pulse pressure variation', 'PPV', 'pulsus paradoxus', 'a wave', 'c wave', 'v wave', 'cannon a wave', 'giant v wave', 'end-expiration', 'central line removal', 'air embolism', 'CLABSI', 'blood draw', 'hemodynamic monitoring'],
          { skill: true, href: 'modules/skills/arterial-line-cvp.html', status: 'live' }),
        T(null, 'Drip calculations and titration', 'standard', 'drip-calculations', ['drip calculations', 'drip math', 'drip rate', 'IV drip', 'drip', 'infusion rate', 'pump rate', 'mL/h', 'mcg/kg/min', 'mcg/min', 'units/kg/h', 'units/h', 'mg/h', 'dose calculation', 'dosage calculation', 'med math', 'titration', 'titrate', 'titration order', 'vasopressor', 'pressor', 'norepinephrine', 'norepinephrine drip', 'Levophed', 'dopamine', 'dobutamine', 'vasopressin', 'propofol', 'fentanyl drip', 'nitroglycerin drip', 'diltiazem drip', 'amiodarone drip', 'heparin drip', 'insulin drip', 'lb to kg', 'pounds to kilograms', 'concentration', 'gtt/min', 'drops per minute', 'drop factor', 'extravasation', 'phentolamine', 'smart pump', 'drug library', 'high-alert drugs', 'independent double check', 'dead space', 'carrier fluid', 'bag change'],
          { skill: true, href: 'modules/skills/drip-calculations.html', status: 'live' }),
        T(null, 'IV compatibility and line planning', 'standard', 'iv-compatibility', ['iv compatibility', 'y-site', 'y site', 'compatible drugs', 'incompatible', 'precipitate', 'crystals in line', 'cloudy line', 'line planning', 'triple lumen', 'carrier fluid', 'dead space', 'double pumping', 'quick change', 'in-line filter', 'ceftriaxone calcium', 'phenytoin dextrose', 'bicarbonate norepinephrine', 'furosemide midazolam', 'pantoprazole', 'amiodarone heparin', 'TPN lumen', 'line tracing', 'push port'],
          { skill: true, href: 'modules/skills/iv-compatibility.html', status: 'live' }),
        T(null, 'Code blue: roles and first minutes', 'standard', 'code-blue', ['code blue', 'cardiac arrest', 'CPR', 'resuscitation', 'ACLS', 'BLS', 'code team roles', 'recorder', 'compressor', 'crash cart', 'code cart', 'defibrillation', 'defibrillator pads', 'first shock', 'epinephrine every 3 to 5 minutes', 'amiodarone 300', 'VF arrest', 'PEA', 'asystole', 'H’s and T’s', 'reversible causes', 'ROSC', 'post-arrest care', 'ETCO2 during CPR', 'compression fraction', 'closed-loop communication', 'rapid response', 'family presence', 'debrief', 'DNR', 'LVAD arrest', 'pregnancy arrest'],
          { skill: true, href: 'modules/skills/code-blue.html', status: 'live' })
      ] }],
      actions: [{ label: 'Cardiovascular', items: [
        'Identify, interpret and respond to cardiac rhythms',
        'Monitor hemodynamic status and recognize signs and symptoms of hemodynamic instability',
        'Recognize early signs of decreased cardiac output',
        { text: 'Recognize indications for and manage patients with/requiring:', sub: ['cardiac catheterization', 'endovascular procedures', 'mechanical circulatory support devices', 'non-invasive and invasive hemodynamic monitoring', 'pericardiocentesis', 'temporary pacing'] }
      ] }]
    },
    {
      id: 'respiratory', code: 'I.B', title: 'Respiratory', short: 'Resp', weight: 12, domain: 'cj', icon: 'lungs',
      groups: [{ num: null, title: null, topics: [
        T('1', 'Acute pulmonary edema', 'standard', 'acute-pulmonary-edema', ['pulmonary edema', 'flash pulmonary edema', 'cardiogenic pulmonary edema', 'APE', 'SCAPE', 'sympathetic crashing acute pulmonary edema', 'pink frothy sputum', 'TACO', 'TRALI', 'TACO vs TRALI', 'Kerley B', 'Kerley B lines', 'bat wing', 'cephalization', 'B-lines', 'CPAP', 'BiPAP', 'NIV', 'noninvasive ventilation', 'cardiogenic vs noncardiogenic', 'noncardiogenic pulmonary edema', 'non-cardiogenic pulmonary edema', 'negative pressure pulmonary edema', 'post-obstructive pulmonary edema', 'neurogenic pulmonary edema', 're-expansion pulmonary edema', 'Starling forces', 'high-dose nitroglycerin'],
          live('modules/pulmonary/acute-pulmonary-edema.html')),
        T('2', 'Acute pulmonary embolus', 'full', 'pulmonary-embolus', ['PE', 'pulmonary embolism', 'pulmonary embolus', 'VTE', 'venous thromboembolism', 'DVT', 'deep vein thrombosis', 'Wells', 'Wells score', 'PERC', 'D-dimer', 'age-adjusted D-dimer', 'CTPA', 'CT pulmonary angiogram', 'V/Q scan', 'S1Q3T3', 'McConnell', 'McConnell sign', 'RV strain', 'alteplase', 'tPA', 'thrombolysis', 'saddle embolus', 'saddle PE', 'PERT', 'IVC filter', 'Virchow', 'Virchow triad', 'fat embolism', 'air embolism', 'submassive', 'submassive PE', 'massive PE', 'high-risk PE', 'sPESI', 'heparin', 'enoxaparin', 'apixaban', 'rivaroxaban', 'VTE prophylaxis', 'SCDs', 'obstructive shock'],
          { href: 'modules/pulmonary/pulmonary-embolus.html', status: 'live', lessons: [
            { title: 'Acute pulmonary embolism', href: 'modules/pulmonary/pulmonary-embolus.html', status: 'live', aliases: ['PE', 'pulmonary embolism', 'pulmonary embolus', 'VTE', 'venous thromboembolism', 'DVT', 'deep vein thrombosis', 'Wells', 'Wells score', 'PERC', 'D-dimer', 'age-adjusted D-dimer', 'CTPA', 'CT pulmonary angiogram', 'V/Q scan', 'S1Q3T3', 'McConnell', 'McConnell sign', 'RV strain', 'alteplase', 'tPA', 'thrombolysis', 'saddle embolus', 'saddle PE', 'PERT', 'IVC filter', 'Virchow', 'Virchow triad', 'fat embolism', 'air embolism', 'submassive', 'submassive PE', 'massive PE', 'high-risk PE', 'sPESI', 'heparin', 'enoxaparin', 'apixaban', 'rivaroxaban', 'VTE prophylaxis', 'SCDs', 'obstructive shock'] },
            { title: 'Acute pulmonary embolism: 3D journey', href: 'modules/pulmonary/journey-pe.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'PE', 'follow the clot', 'DVT', 'saddle embolus', 'RV strain', 'alteplase'] },
            { title: 'Related: massive PE in Obstructive shock', href: 'modules/shock/obstructive.html#pe', status: 'live', aliases: ['massive PE', 'massive pulmonary embolism', 'high-risk PE', 'obstructive shock', 'RV failure'] }
          ] }),
        T('3', 'Acute respiratory distress syndrome (ARDS)', 'full', 'ards', ['ARDS', 'P/F ratio', 'PaO2/FiO2', 'Berlin', 'global definition', 'proning', 'prone positioning', 'low tidal volume', 'lung-protective ventilation', 'plateau pressure', 'driving pressure', 'PEEP', 'PEEP/FiO2 table', 'ARDSNet', 'PBW', 'IBW', 'predicted body weight', 'permissive hypercapnia', 'refractory hypoxemia', 'shunt', 'baby lung', 'neuromuscular blockade', 'cisatracurium', 'train-of-four', 'nitric oxide', 'ECMO', 'ventilator', 'ventilator simulator', 'vent alarms', 'high-pressure alarm'],
          { href: 'modules/pulmonary/ards.html', status: 'live', lessons: [
            { title: 'ARDS', href: 'modules/pulmonary/ards.html', status: 'live', aliases: ['ARDS', 'P/F ratio', 'PaO2/FiO2', 'SpO2/FiO2', 'Berlin', 'global definition', 'proning', 'prone positioning', 'low tidal volume', 'lung-protective ventilation', 'plateau pressure', 'peak pressure', 'driving pressure', 'compliance', 'PEEP', 'PEEP/FiO2 table', 'ARDSNet', 'PBW', 'IBW', 'predicted body weight', 'ideal body weight', 'tidal volume', 'permissive hypercapnia', 'refractory hypoxemia', 'shunt', 'baby lung', 'neuromuscular blockade', 'NMBA', 'cisatracurium', 'train-of-four', 'TOF', 'nitric oxide', 'iNO', 'ECMO', 'recruitment maneuver', 'conservative fluids', 'barotrauma', 'high-pressure alarm', 'mechanical ventilation'] },
            { title: 'Acute respiratory distress syndrome: 3D journey', href: 'modules/pulmonary/journey-ards.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'ARDS', 'alveoli', 'proning', 'baby lung'] }
          ] }),
        T('4', 'Acute respiratory failure', 'full', 'acute-respiratory-failure', ['ARF', 'acute respiratory failure', 'respiratory failure', 'hypoxemic', 'hypoxemic respiratory failure', 'hypercapnic', 'hypercapnic respiratory failure', 'ABG', 'arterial blood gas', 'ABG interpretation', 'type 1', 'type 2', 'type 1 respiratory failure', 'type 2 respiratory failure', 'respiratory acidosis', 'respiratory alkalosis', 'acid-base', 'compensation', 'A-a gradient', 'alveolar gas equation', 'P/F ratio', 'V/Q mismatch', 'shunt', 'dead space', 'hypoventilation', 'HFNC', 'high-flow', 'high-flow nasal cannula', 'ROX', 'ROX index', 'BiPAP', 'NIV', 'NIPPV', 'noninvasive ventilation', 'IPAP', 'EPAP', 'intubation', 'RSI', 'rapid sequence intubation', 'preoxygenation', 'ETCO2', 'capnography', 'succinylcholine', 'rocuronium', 'ketamine', 'etomidate', 'DOPE', 'ventilator alarms', 'high-pressure alarm', 'low-pressure alarm', 'CO2 narcosis', 'CO2 retainer', 'CO₂ retainer', 'retains CO2', 'COPD exacerbation', 'oxygen-induced hypercapnia', 'hypoxic drive', 'Haldane effect', 'oxyhemoglobin curve', 'oxyhemoglobin dissociation curve', 'venturi', 'Venturi mask', 'non-rebreather', 'nasal cannula', 'oxygen therapy'],
          { href: 'modules/pulmonary/acute-respiratory-failure.html', status: 'live', lessons: [
            { title: 'Acute respiratory failure', href: 'modules/pulmonary/acute-respiratory-failure.html', status: 'live', aliases: ['ARF', 'acute respiratory failure', 'respiratory failure', 'hypoxemic', 'hypoxemic respiratory failure', 'hypercapnic', 'hypercapnic respiratory failure', 'ABG', 'arterial blood gas', 'ABG interpretation', 'type 1', 'type 2', 'type 1 respiratory failure', 'type 2 respiratory failure', 'respiratory acidosis', 'respiratory alkalosis', 'acid-base', 'compensation', 'A-a gradient', 'alveolar gas equation', 'P/F ratio', 'V/Q mismatch', 'shunt', 'dead space', 'hypoventilation', 'HFNC', 'high-flow', 'high-flow nasal cannula', 'ROX', 'ROX index', 'BiPAP', 'NIV', 'NIPPV', 'noninvasive ventilation', 'IPAP', 'EPAP', 'intubation', 'RSI', 'rapid sequence intubation', 'preoxygenation', 'ETCO2', 'capnography', 'succinylcholine', 'rocuronium', 'ketamine', 'etomidate', 'DOPE', 'ventilator alarms', 'high-pressure alarm', 'low-pressure alarm', 'CO2 narcosis', 'CO2 retainer', 'CO₂ retainer', 'retains CO2', 'COPD exacerbation', 'oxygen-induced hypercapnia', 'hypoxic drive', 'Haldane effect', 'oxyhemoglobin curve', 'oxyhemoglobin dissociation curve', 'venturi', 'Venturi mask', 'non-rebreather', 'nasal cannula', 'oxygen therapy'] },
            { title: 'Acute respiratory failure: 3D journey', href: 'modules/pulmonary/journey-arf.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'ARF', 'two ways to fail', 'hypoxemic', 'hypercapnic', 'BiPAP', 'high-flow', 'alveoli'] }
          ] }),
        T('5', 'Acute respiratory infection (e.g., pneumonia)', 'standard', 'acute-respiratory-infection', ['pneumonia', 'CAP', 'community-acquired pneumonia', 'HAP', 'hospital-acquired pneumonia', 'VAP', 'ventilator-associated pneumonia', 'aspiration pneumonia', 'aspiration pneumonitis', 'CURB-65', 'PSI', 'severe CAP criteria', 'procalcitonin', 'influenza', 'oseltamivir', 'Legionella', 'TB', 'tuberculosis', 'airborne isolation', 'droplet precautions', 'isolation precautions', 'VAP bundle', 'MRSA', 'Pseudomonas', 'respiratory infection'],
          live('modules/pulmonary/acute-respiratory-infection.html')),
        T('6', 'Chronic conditions (e.g., COPD, asthma, bronchitis, emphysema)', 'standard', 'chronic-respiratory-conditions', ['COPD', 'AECOPD', 'COPD exacerbation', 'asthma', 'asthma exacerbation', 'asthma attack', 'bronchitis', 'chronic bronchitis', 'emphysema', 'blue bloater', 'pink puffer', 'barrel chest', 'pursed-lip breathing', 'cor pulmonale', 'alpha-1 antitrypsin', 'inhaler', 'MDI', 'spacer', 'albuterol', 'ipratropium', 'peak flow', 'silent chest', 'theophylline', 'magnesium asthma', 'GOLD', 'GINA', 'FEV1/FVC', 'roflumilast'],
          live('modules/pulmonary/chronic-respiratory-conditions.html')),
        T('7', 'Mechanical ventilation complications', 'full', 'mechanical-ventilation-complications', ['ventilator', 'vent', 'mechanical ventilation', 'ventilator complications', 'VAP', 'ventilator-associated pneumonia', 'VAE', 'ventilator-associated event', 'VAC', 'IVAC', 'barotrauma', 'volutrauma', 'atelectrauma', 'biotrauma', 'VILI', 'ventilator-induced lung injury', 'auto-PEEP', 'autopeep', 'intrinsic PEEP', 'PEEPi', 'breath stacking', 'air trapping', 'peak pressure', 'plateau pressure', 'driving pressure', 'inspiratory hold', 'expiratory hold', 'high pressure alarm', 'high-pressure alarm', 'low pressure alarm', 'low-pressure alarm', 'vent alarms', 'ventilator waveforms', 'DOPE', 'DOPES', 'mainstem intubation', 'right mainstem', 'unplanned extubation', 'self-extubation', 'cuff pressure', 'cuff leak', 'weaning', 'liberation', 'ventilator liberation', 'SBT', 'spontaneous breathing trial', 'SAT', 'spontaneous awakening trial', 'sedation vacation', 'RSBI', 'rapid shallow breathing index', 'cuff leak test', 'post-extubation stridor', 'racemic epinephrine', 'extubation', 'ABCDEF bundle', 'dyssynchrony', 'double triggering', 'flow starvation', 'tracheostomy', 'trach', 'PRIS', 'oxygen toxicity', 'stress ulcer prophylaxis'],
          { href: 'modules/pulmonary/mechanical-ventilation-complications.html', status: 'live', lessons: [
            { title: 'Mechanical ventilation complications', href: 'modules/pulmonary/mechanical-ventilation-complications.html', status: 'live', aliases: ['ventilator', 'vent', 'mechanical ventilation', 'ventilator complications', 'VAP', 'ventilator-associated pneumonia', 'VAE', 'ventilator-associated event', 'VAC', 'IVAC', 'barotrauma', 'volutrauma', 'atelectrauma', 'biotrauma', 'VILI', 'ventilator-induced lung injury', 'auto-PEEP', 'autopeep', 'intrinsic PEEP', 'PEEPi', 'breath stacking', 'air trapping', 'peak pressure', 'plateau pressure', 'driving pressure', 'inspiratory hold', 'expiratory hold', 'high pressure alarm', 'high-pressure alarm', 'low pressure alarm', 'low-pressure alarm', 'vent alarms', 'ventilator waveforms', 'DOPE', 'DOPES', 'mainstem intubation', 'right mainstem', 'unplanned extubation', 'self-extubation', 'cuff pressure', 'cuff leak', 'weaning', 'liberation', 'ventilator liberation', 'SBT', 'spontaneous breathing trial', 'SAT', 'spontaneous awakening trial', 'sedation vacation', 'RSBI', 'rapid shallow breathing index', 'cuff leak test', 'post-extubation stridor', 'racemic epinephrine', 'extubation', 'ABCDEF bundle', 'dyssynchrony', 'double triggering', 'flow starvation', 'tracheostomy', 'trach', 'PRIS', 'oxygen toxicity', 'stress ulcer prophylaxis'] },
            { title: 'Mechanical ventilation complications: 3D journey', href: 'modules/pulmonary/journey-mvc.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'ventilator', 'when the ventilator hurts', 'volutrauma', 'barotrauma', 'pneumothorax', 'auto-PEEP', 'autopeep', 'intrinsic PEEP', 'PEEPi', 'breath stacking', 'extubation'] }
          ] }),
        T('8', 'Pleural space abnormalities (e.g., pneumothorax, hemothorax, empyema, pleural effusions)', 'standard', 'pleural-space-abnormalities', ['pneumothorax', 'tension pneumothorax', 'hemothorax', 'empyema', 'pleural effusion', 'chest tube', 'thoracentesis', 'chylothorax', "Light's criteria", 'transudate', 'exudate', 'water seal', 'tidaling', 'air leak', 'subcutaneous emphysema', 'sucking chest wound', 'open pneumothorax', 'pleurodesis', 'tPA DNase', 're-expansion pulmonary edema', 'Pleur-evac'],
          { href: 'modules/pulmonary/pleural-space-abnormalities.html', status: 'live', lessons: [
            { title: 'Pleural space abnormalities', href: 'modules/pulmonary/pleural-space-abnormalities.html', status: 'live', aliases: ['pneumothorax', 'tension pneumothorax', 'hemothorax', 'empyema', 'pleural effusion', 'chest tube', 'thoracentesis', 'chylothorax', "Light's criteria", 'transudate', 'exudate', 'water seal', 'tidaling', 'air leak', 'subcutaneous emphysema', 'sucking chest wound', 'open pneumothorax', 'pleurodesis', 'tPA DNase', 're-expansion pulmonary edema', 'Pleur-evac'] },
            { title: 'Related: tension pneumothorax in Obstructive shock', href: 'modules/shock/obstructive.html#ptx', status: 'live', aliases: ['tension pneumothorax', 'tension PTX', 'needle decompression', 'needle thoracostomy', 'tracheal deviation'] }] }),
        T('9', 'Pulmonary hemorrhage', 'quick', 'pulmonary-hemorrhage', ['hemoptysis', 'massive hemoptysis', 'alveolar hemorrhage', 'DAH', 'diffuse alveolar hemorrhage', 'Goodpasture', 'anti-GBM', 'GPA', 'granulomatosis with polyangiitis', 'pulmonary-renal syndrome', 'bronchial artery embolization', 'BAE', 'bleeding side down', 'double-lumen tube', 'bronchial blocker', 'hematemesis vs hemoptysis', 'pseudohemoptysis', 'aspergilloma', 'bronchiectasis', 'tranexamic acid', 'nebulized TXA', 'PA catheter rupture'],
          live('modules/pulmonary/pulmonary-hemorrhage.html')),
        T('10', 'Pulmonary hypertension', 'quick', 'pulmonary-hypertension', ['PAH', 'pulmonary arterial hypertension', 'pulmonary HTN', 'right heart failure', 'RV failure', 'right ventricular failure', 'cor pulmonale', 'WHO groups', 'CTEPH', 'chronic thromboembolic pulmonary hypertension', 'epoprostenol', 'Flolan', 'Veletri', 'treprostinil', 'Remodulin', 'prostacyclin', 'sildenafil', 'tadalafil', 'PDE5 inhibitor', 'bosentan', 'ambrisentan', 'macitentan', 'ERA', 'riociguat', 'sotatercept', 'Winrevair', 'iNO', 'inhaled nitric oxide', 'inhaled epoprostenol', 'septal shift', 'D sign', 'RV-LV interdependence', 'loud P2', 'RV heave'],
          live('modules/pulmonary/pulmonary-hypertension.html')),
        T('11', 'Status asthmaticus', 'standard', 'status-asthmaticus', ['status asthmaticus', 'severe asthma', 'near-fatal asthma', 'life-threatening asthma', 'acute severe asthma', 'asthma attack ICU', 'asthma attack', 'heliox', 'silent chest', 'pulsus paradoxus', 'continuous albuterol', 'terbutaline', 'epinephrine asthma', 'magnesium asthma', 'permissive hypercapnia', 'ketamine asthma', 'auto-PEEP asthma', 'breath stacking', 'ventilating asthma', 'asthma intubation', 'post-intubation hypotension'],
          live('modules/pulmonary/status-asthmaticus.html')),
        T('12', 'Thoracic and airway trauma (e.g., fractured rib, lung contusion, tracheal perforation)', 'quick', 'thoracic-airway-trauma', ['rib fracture', 'rib fractures', 'fractured rib', 'broken ribs', 'flail chest', 'flail segment', 'paradoxical chest movement', 'paradoxical breathing', 'pulmonary contusion', 'lung contusion', 'tracheal injury', 'tracheal perforation', 'tracheobronchial injury', 'bronchial rupture', 'pneumomediastinum', 'Hamman crunch', 'subcutaneous emphysema trauma', 'diaphragm rupture', 'diaphragmatic rupture', 'sternal fracture', 'incentive spirometry', 'pulmonary toilet', 'SSRF', 'rib fixation', 'rib plating', 'epidural rib fractures', 'chest trauma', 'blunt chest trauma', 'thoracic trauma'],
          live('modules/pulmonary/thoracic-airway-trauma.html')),
        T('13', 'Thoracic surgery', 'quick', 'thoracic-surgery', ['lobectomy', 'pneumonectomy', 'wedge resection', 'segmentectomy', 'lung resection', 'VATS', 'video-assisted thoracoscopic surgery', 'thoracotomy', 'robotic lung surgery', 'bronchopleural fistula', 'BPF', 'bronchial stump', 'mediastinal shift', 'post-pneumonectomy', 'post-pneumonectomy pulmonary edema', 'air leak after surgery', 'prolonged air leak', 'cardiac herniation', 'lobar torsion', 'good lung down'],
          live('modules/pulmonary/thoracic-surgery.html')),
        // supplementary skill (not a numbered test-plan item): supports the Respiratory topics above
        T(null, 'Lung assessment: breath sounds and percussion', 'standard', 'lung-assessment', ['lung sounds', 'breath sounds', 'auscultation', 'crackles', 'rales', 'wheeze', 'wheezing', 'rhonchi', 'stridor', 'friction rub', 'pleural friction rub', 'percussion', 'dull', 'dullness', 'hyperresonant', 'egophony', 'fremitus', 'tactile fremitus', 'bronchophony', 'whispered pectoriloquy', 'vesicular', 'bronchial breath sounds', 'diminished breath sounds', 'silent chest', 'stethoscope', 'lung exam', 'respiratory assessment'],
          { skill: true, href: 'modules/pulmonary/lung-assessment.html', status: 'live' }),
        T(null, 'Suctioning and trach care', 'standard', 'suctioning-trach-care', ['suction', 'suctioning', 'endotracheal suctioning', 'ETT suction', 'in-line suction', 'closed suction', 'open suction', 'suction catheter size', 'French catheter', 'suction pressure', 'preoxygenation', 'saline instillation', 'sawtooth waveform', 'secretions', 'mucus plug', 'vagal bradycardia', 'trach', 'tracheostomy', 'trach care', 'inner cannula', 'obturator', 'flange', 'pilot balloon', 'fenestrated trach', 'trach ties', 'stoma care', 'cuff pressure', 'subglottic suction', 'oral care', 'speaking valve', 'Passy Muir', 'decannulation', 'accidental decannulation', 'trach emergency', 'blocked trach', 'laryngectomy', 'neck breather', 'sentinel bleed', 'tracheo-innominate fistula', 'trach bleeding', 'bedside trach kit'],
          { skill: true, href: 'modules/skills/suctioning-trach-care.html', status: 'live' }),
        T(null, 'Proning: turn, protect, watch', 'standard', 'proning', ['prone', 'proning', 'prone position', 'prone positioning', 'face down', 'swimmer position', 'ARDS turn', 'P/F ratio', 'awake proning', 'prone CPR', 'arrest while prone', 'tube out while prone', 'pressure points', 'brachial plexus', 'turning team'],
          { skill: true, href: 'modules/skills/proning.html', status: 'live' })
      ] }],
      actions: [{ label: 'Respiratory', items: [
        { text: 'Recognize indications for and manage patients with/requiring:', sub: ['airway management', 'bronchoscopy', 'chest tubes', 'mechanical ventilation', 'noninvasive positive pressure ventilation (e.g., BiPAP, CPAP, high-flow nasal cannula)', 'oxygen therapy delivery devices', 'prevention of complications related to mechanical ventilation and NIPPV', 'prone positioning', 'rapid sequence intubation (RSI)', 'respiratory monitoring devices (e.g., SPO2, SVO2, ETCO2)', 'therapeutic gases (e.g., oxygen, nitric oxide, heliox, CO2)', 'thoracentesis', 'tracheostomy'] }
      ] }]
    },
    {
      id: 'endo-heme-gi-renal-integ', code: 'I.C', title: 'Endocrine, Hematology/Immunology, GI, Renal/GU, Integumentary', short: 'Endo · Heme · GI · Renal · Skin', weight: 21, domain: 'cj', icon: 'drop',
      groups: [
        { num: '1', title: 'Endocrine', topics: [
          T('a', 'Adrenal insufficiency', 'standard', 'adrenal-insufficiency', ['Addison', 'Addison disease', 'Addison’s disease', 'adrenal crisis', 'Addisonian crisis', 'cortisol', 'steroids', 'hydrocortisone', 'stress dose', 'stress dose steroids', 'sick day rules', 'fludrocortisone', 'dexamethasone', 'prednisone', 'steroid withdrawal', 'ACTH', 'cosyntropin', 'HPA axis', 'aldosterone', 'CIRCI', 'etomidate', 'adrenal hemorrhage', 'refractory shock', 'pressor resistant shock', 'hyperkalemia', 'hyponatremia', 'hypoglycemia'],
            live('modules/endocrine/adrenal-insufficiency.html')),
          T('b', 'Diabetes insipidus (DI)', 'standard', 'diabetes-insipidus', ['DI', 'polyuria', 'hypernatremia', 'high sodium', 'desmopressin', 'DDAVP', 'vasopressin', 'ADH', 'antidiuretic hormone', 'AVP deficiency', 'AVP resistance', 'AVP-D', 'AVP-R', 'arginine vasopressin deficiency', 'central diabetes insipidus', 'nephrogenic diabetes insipidus', 'free water deficit', 'water deficit', 'triphasic response', 'pituitary surgery', 'transsphenoidal', 'lithium', 'copeptin', 'dilute urine', 'urine specific gravity'],
            live('modules/endocrine/diabetes-insipidus.html')),
          T('c', 'Diabetes mellitus, types 1 and 2', 'quick', 'diabetes-mellitus', ['DM', 'diabetes', 'type 1 diabetes', 'type 2 diabetes', 'T1DM', 'T2DM', 'insulin', 'insulin onset peak duration', 'rapid-acting insulin', 'lispro', 'aspart', 'regular insulin', 'NPH', 'glargine', 'Lantus', 'degludec', 'basal insulin', 'basal bolus', 'NPO insulin', 'hypoglycemia', 'low blood sugar', 'D50', 'D10', 'dextrose', 'glucagon', 'beta-blocker masking', 'metformin', 'contrast', 'lactic acidosis', 'SGLT2 inhibitor', 'empagliflozin', 'euglycemic DKA', 'GLP-1', 'semaglutide', 'Ozempic', 'aspiration', 'sulfonylurea', 'glyburide', 'glipizide', 'octreotide', 'insulin pump', 'CGM', 'A1C', 'steroid-induced diabetes', 'diabetes discharge teaching'],
            live('modules/endocrine/diabetes-mellitus.html')),
          T('d', 'Diabetic ketoacidosis (DKA)', 'full', 'dka', ['DKA', 'ketoacidosis', 'diabetic ketoacidosis', 'anion gap', 'insulin drip', 'insulin infusion', 'Kussmaul', 'Kussmaul breathing', 'fruity breath', 'ketones', 'beta-hydroxybutyrate', 'BOHB', 'BHB', 'corrected sodium', 'effective osmolality', 'osmotic diuresis', 'potassium', 'hypokalemia', 'euglycemic DKA', 'eDKA', 'SGLT2 inhibitor', 'gliflozin', 'empagliflozin', 'dapagliflozin', 'cerebral edema', 'metabolic acidosis', 'hyperglycemic crisis', 'type 1 diabetes'],
            { href: 'modules/endocrine/dka.html', status: 'live', lessons: [
              { title: 'Diabetic ketoacidosis (DKA)', href: 'modules/endocrine/dka.html', status: 'live', aliases: ['DKA', 'ketoacidosis', 'diabetic ketoacidosis', 'anion gap', 'insulin drip', 'insulin infusion', 'Kussmaul', 'Kussmaul breathing', 'fruity breath', 'ketones', 'beta-hydroxybutyrate', 'BOHB', 'BHB', 'corrected sodium', 'effective osmolality', 'osmotic diuresis', 'potassium', 'hypokalemia', 'euglycemic DKA', 'eDKA', 'SGLT2 inhibitor', 'gliflozin', 'empagliflozin', 'dapagliflozin', 'cerebral edema', 'metabolic acidosis', 'hyperglycemic crisis', 'type 1 diabetes'] },
              { title: 'Diabetic ketoacidosis: 3D journey', href: 'modules/endocrine/journey-dka.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'DKA', 'ketoacidosis', 'ketones', 'potassium shift', 'inside DKA'] }
            ] }),
          T('e', 'Hyperglycemia', 'quick', 'hyperglycemia', ['high glucose', 'high blood sugar', 'stress hyperglycemia', 'glycemic control', 'glucose target', '140-180', 'NICE-SUGAR', 'tight glucose control', 'insulin drip', 'insulin infusion', 'insulin protocol', 'drip to subcutaneous', 'IV to SC insulin', 'basal overlap', 'sliding scale', 'tube feeding stopped', 'TPN stopped', 'D10', 'steroid-induced hyperglycemia', 'hydrocortisone', 'glucometer', 'point-of-care glucose', 'meter error', 'vitamin C', 'ascorbic acid', 'hematocrit', 'fingerstick in shock', 'potassium'],
            live('modules/endocrine/hyperglycemia.html')),
          T('f', 'Hyperosmolar hyperglycemic state (HHS)', 'standard', 'hhs', ['HHS', 'HHNK', 'HONK', 'HHNS', 'hyperosmolar', 'hyperosmolar coma', 'effective osmolality', 'osmolality', 'DKA vs HHS', 'hyperglycemic crisis', 'cerebral edema', 'severe dehydration', 'type 2 diabetes', 'glucose over 600'],
            live('modules/endocrine/hhs.html')),
          T('g', 'Syndrome of inappropriate [sic] of antidiuretic hormone secretion (SIADH)', 'standard', 'siadh', ['SIADH', 'SIAD', 'hyponatremia', 'low sodium', 'ADH', 'antidiuretic hormone', 'vasopressin', 'fluid restriction', '3% saline', '3% sodium chloride', 'hypertonic saline', 'osmotic demyelination', 'ODS', 'central pontine myelinolysis', 'sodium correction', 'overcorrection', 'cerebral salt wasting', 'CSW', 'DI vs SIADH', 'tolvaptan', 'urea', 'small cell lung cancer', 'SSRI', 'seizure'],
            live('modules/endocrine/siadh.html')),
          T('h', 'Thyroid disorders', 'quick', 'thyroid-disorders', ['thyroid storm', 'thyrotoxicosis', 'myxedema', 'myxedema coma', 'hyperthyroid', 'hyperthyroidism', 'hypothyroid', 'hypothyroidism', 'Graves', 'TSH', 'T4', 'levothyroxine', 'Synthroid', 'PTU', 'propylthiouracil', 'methimazole', 'potassium iodide', 'SSKI', 'Lugol', 'propranolol', 'Burch-Wartofsky', 'thyroidectomy', 'neck hematoma', 'hypocalcemia', 'amiodarone'],
            live('modules/endocrine/thyroid-disorders.html')),
          // supplementary skill (not a numbered test-plan item): supports the Endocrine topics above
          T(null, 'Insulin drip', 'standard', 'insulin-drip', ['insulin drip', 'insulin infusion', 'insulin gtt', 'IV insulin', 'regular insulin', 'insulin protocol', 'titrate insulin', 'units per hour', 'U-500', 'prime insulin tubing', 'insulin double check', 'hourly glucose', 'stress hyperglycemia', 'glucose 140-180', 'DKA drip', 'potassium before insulin', 'add dextrose', 'D10', 'D50', 'hypoglycemia', 'low glucose', 'fingerstick accuracy', 'glucose meter error', 'vitamin C glucose', 'icodextrin', 'tube feeds stopped insulin', 'basal insulin overlap', 'transition to subcutaneous insulin', 'glargine', 'coming off insulin drip'],
            { skill: true, href: 'modules/skills/insulin-drip.html', status: 'live' })
        ] },
        { num: '2', title: 'Hematology and Immunology', topics: [
          T('a', 'Anemia', 'quick', 'anemia', ['anemia', 'low hemoglobin', 'hgb', 'hemoglobin', 'hematocrit', 'transfusion threshold', 'PRBC', 'packed red cells', 'oxygen delivery', 'DO2', 'SvO2', 'hemolysis', 'haptoglobin', 'LDH', 'retic', 'MCV', 'iron deficiency', 'blood conservation', 'Jehovah’s Witness', 'declines blood', 'AABB', 'MINT'],
            live('modules/hematology/anemia.html')),
          T('b', 'Autoimmune disorders (e.g., lupus, myasthenia gravis, Guillain-Barré syndrome)', 'standard', 'autoimmune-disorders', ['autoimmune', 'lupus', 'SLE', 'myasthenia gravis', 'MG', 'myasthenic crisis', 'cholinergic crisis', 'Guillain-Barre', 'GBS', 'FVC', 'NIF', 'MIP', '20/30/40 rule', 'IVIG', 'plasma exchange', 'plasmapheresis', 'PLEX', 'pyridostigmine', 'Mestinon', 'succinylcholine', 'dysautonomia', 'ascending weakness', 'lupus nephritis', 'antiphospholipid', 'Guillain-Barré'],
            live('modules/hematology/autoimmune-disorders.html')),
          T('c', 'Coagulopathies (e.g., ITP, DIC, HIT)', 'full', 'coagulopathies', ['coagulopathy', 'DIC', 'disseminated intravascular coagulation', 'HIT', 'heparin-induced thrombocytopenia', 'ITP', 'immune thrombocytopenia', 'TTP', 'thrombotic thrombocytopenic purpura', 'low platelets', 'thrombocytopenia', '4Ts score', 'ISTH DIC score', 'PF4 antibody', 'argatroban', 'bivalirudin', 'fibrinogen', 'D-dimer', 'schistocytes', 'ADAMTS13', 'caplacizumab', 'plasma exchange', 'IVIG', 'cryoprecipitate', 'fresh frozen plasma', 'FFP', 'PCC', 'protamine', 'vitamin K', 'idarucizumab', 'anticoagulant reversal', 'warfarin bleeding', 'bleeding precautions', 'massive transfusion'],
            { href: 'modules/hematology/coagulopathies.html', status: 'live', lessons: [
              { title: 'Coagulopathies: ITP, DIC, HIT', href: 'modules/hematology/coagulopathies.html', status: 'live', aliases: ['coagulopathy', 'DIC', 'disseminated intravascular coagulation', 'HIT', 'heparin-induced thrombocytopenia', 'ITP', 'immune thrombocytopenia', 'TTP', 'thrombotic thrombocytopenic purpura', 'low platelets', 'thrombocytopenia', '4Ts score', 'ISTH DIC score', 'PF4 antibody', 'argatroban', 'bivalirudin', 'fibrinogen', 'D-dimer', 'schistocytes', 'ADAMTS13', 'caplacizumab', 'plasma exchange', 'IVIG', 'cryoprecipitate', 'fresh frozen plasma', 'FFP', 'PCC', 'protamine', 'vitamin K', 'idarucizumab', 'anticoagulant reversal', 'warfarin bleeding', 'bleeding precautions', 'massive transfusion'] },
              { title: 'Coagulopathies: 3D journey', href: 'modules/hematology/journey-coag.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'DIC', 'HIT', 'clotting', 'fibrin', 'plasmin'] }
            ] }),
          T('d', 'Myelosuppression (e.g., thrombocytopenia, neutropenia)', 'quick', 'myelosuppression', ['myelosuppression', 'neutropenia', 'ANC', 'absolute neutrophil count', 'ANC calculator', 'neutropenic fever', 'febrile neutropenia', 'neutropenic sepsis', 'nadir', 'chemo', 'chemotherapy', 'bone marrow', 'pancytopenia', 'thrombocytopenia', 'low platelets', 'platelet transfusion threshold', 'G-CSF', 'filgrastim', 'pegfilgrastim', 'neutropenic precautions', 'neutropenic diet'],
            live('modules/hematology/myelosuppression.html')),
          T('e', 'Oncologic complications (e.g., tumor lysis syndrome, neutropenia)', 'standard', 'oncologic-complications', ['oncologic emergencies', 'cancer emergencies', 'tumor lysis syndrome', 'TLS', 'Cairo-Bishop', 'rasburicase', 'allopurinol', 'G6PD', 'uric acid', 'hypercalcemia of malignancy', 'calcitonin', 'zoledronic acid', 'denosumab', 'superior vena cava syndrome', 'SVC syndrome', 'spinal cord compression', 'malignant tamponade', 'malignant effusion', 'leukostasis', 'hyperleukocytosis', 'CAR-T', 'bispecific', 'BiTE', 'CRS', 'cytokine release syndrome', 'ICANS', 'ICE score', 'tocilizumab', 'checkpoint inhibitor', 'immunotherapy'],
            live('modules/hematology/oncologic-complications.html')),
          T('f', 'Transfusion reactions (e.g., TRALI, TACO)', 'standard', 'transfusion-reactions', ['transfusion reaction', 'TRALI', 'TACO', 'TRALI vs TACO', 'acute hemolytic reaction', 'hemolysis', 'wrong blood', 'ABO incompatibility', 'febrile reaction', 'allergic reaction to blood', 'septic transfusion reaction', 'bacterial contamination', 'delayed hemolytic', 'TA-GVHD', 'graft versus host', 'post-transfusion purpura', 'PTP', 'DAT', 'Coombs', 'haptoglobin', 'LDH', 'massive transfusion', 'citrate', 'low calcium', 'irradiated', 'washed', 'leukoreduced'],
            live('modules/hematology/transfusion-reactions.html')),
          // supplementary skill (not a numbered test-plan item): supports Transfusion reactions above
          T(null, 'Blood transfusion: check, start, watch', 'standard', 'blood-transfusion', ['blood transfusion', 'transfuse', 'PRBC', 'packed red cells', 'red blood cells', 'FFP', 'plasma', 'platelets', 'cryo', 'cryoprecipitate', 'type and screen', 'crossmatch', 'ABO', 'Rh', 'blood type', 'compatibility', 'O negative', 'universal donor', 'transfusion reaction', 'hemolytic reaction', 'febrile reaction', 'hives', 'TACO', 'TRALI', 'anaphylaxis', 'blood tubing', 'Y tubing', 'blood filter', 'blood warmer', 'pressure bag', '4 hour rule', 'two-person check', 'blood bank', 'massive transfusion', 'MTP', 'irradiated', 'declines blood'],
            { skill: true, href: 'modules/skills/blood-transfusion.html', status: 'live' })
        ] },
        { num: '3', title: 'Gastrointestinal', topics: [
          T('a', 'Abdominal compartment syndrome', 'standard', 'abdominal-compartment-syndrome', ['abdominal compartment syndrome', 'ACS abdomen', 'intra-abdominal hypertension', 'IAH', 'IAP', 'intra-abdominal pressure', 'bladder pressure', 'abdominal perfusion pressure', 'APP', 'decompressive laparotomy', 'open abdomen', 'open belly', 'tense abdomen', 'WSACS'],
            live('modules/gastrointestinal/abdominal-compartment-syndrome.html')),
          T('b', 'Acute abdominal trauma', 'quick', 'acute-abdominal-trauma', ['abdominal trauma', 'blunt trauma', 'penetrating trauma', 'stab wound', 'gunshot', 'spleen injury', 'splenic laceration', 'liver laceration', 'delayed rupture', 'FAST exam', 'Morison pouch', 'seat belt sign', 'pelvic fracture', 'pelvic binder', 'damage control surgery', 'lethal triad', 'lethal diamond', 'massive transfusion', 'TXA', 'tranexamic acid', 'splenectomy vaccines', 'angioembolization', 'impaled object', 'evisceration', 'urethral injury', 'diaphragm rupture', 'open abdomen'],
            live('modules/gastrointestinal/acute-abdominal-trauma.html')),
          T('c', 'Acute GI hemorrhage', 'full', 'gi-hemorrhage', ['GI bleed', 'gastrointestinal bleeding', 'GIB', 'upper GI bleed', 'UGIB', 'lower GI bleed', 'LGIB', 'melena', 'black stool', 'hematemesis', 'coffee ground emesis', 'hematochezia', 'esophageal varices', 'variceal bleeding', 'peptic ulcer', 'Mallory-Weiss', 'diverticular bleed', 'ischemic colitis', 'octreotide', 'ceftriaxone', 'pantoprazole', 'PPI', 'erythromycin', 'EGD', 'banding', 'TIPS', 'Blakemore', 'Minnesota tube', 'balloon tamponade', 'Glasgow-Blatchford', 'GBS score', 'transfusion threshold', 'tranexamic acid', 'TXA', 'stress ulcer prophylaxis', 'BUN creatinine ratio'],
            { href: 'modules/gastrointestinal/gi-hemorrhage.html', status: 'live', lessons: [
              { title: 'Acute GI hemorrhage', href: 'modules/gastrointestinal/gi-hemorrhage.html', status: 'live', aliases: ['GI bleed', 'gastrointestinal bleeding', 'GIB', 'upper GI bleed', 'UGIB', 'lower GI bleed', 'LGIB', 'melena', 'black stool', 'hematemesis', 'coffee ground emesis', 'hematochezia', 'esophageal varices', 'variceal bleeding', 'peptic ulcer', 'Mallory-Weiss', 'diverticular bleed', 'ischemic colitis', 'octreotide', 'ceftriaxone', 'pantoprazole', 'PPI', 'erythromycin', 'EGD', 'banding', 'TIPS', 'Blakemore', 'Minnesota tube', 'balloon tamponade', 'Glasgow-Blatchford', 'GBS score', 'transfusion threshold', 'tranexamic acid', 'TXA', 'stress ulcer prophylaxis', 'BUN creatinine ratio'] },
              { title: 'GI hemorrhage: 3D journey', href: 'modules/gastrointestinal/journey-gib.html', status: 'live', aliases: ['hidden bleed', 'GI bleed animation', '3D GI bleed', 'ulcer animation', 'varices animation'] }
            ] }),
          T('d', 'Bowel infarction, obstruction, perforation (e.g., mesenteric ischemia, adhesions)', 'standard', 'bowel-infarction-obstruction-perforation', ['bowel obstruction', 'small bowel obstruction', 'SBO', 'large bowel obstruction', 'LBO', 'ileus', 'Ogilvie', 'pseudo-obstruction', 'neostigmine', 'volvulus', 'sigmoid', 'cecal', 'cecum', 'hernia', 'strangulated', 'closed loop', 'adhesions', 'mesenteric ischemia', 'AMI', 'NOMI', 'bowel infarction', 'dead bowel', 'pain out of proportion', 'perforation', 'free air', 'pneumoperitoneum', 'rigid abdomen', 'peritonitis', 'second look', 'stoma', 'short gut', 'contrast challenge'],
            live('modules/gastrointestinal/bowel-emergencies.html')),
          T('e', 'GI surgeries (e.g., Whipple, esophagectomy, resections)', 'quick', 'gi-surgeries', ['GI surgery', 'Whipple', 'pancreaticoduodenectomy', 'esophagectomy', 'bowel resection', 'colectomy', 'bariatric', 'gastric sleeve', 'gastric bypass', 'Roux-en-Y', 'liver resection', 'hepatectomy', 'anastomotic leak', 'anastomosis', 'pancreatic fistula', 'drain amylase', 'delayed gastric emptying', 'sentinel bleed', 'drain color', 'bile leak', 'chyle', 'ERAS', 'NG after esophagectomy', 'stoma'],
            live('modules/gastrointestinal/gi-surgeries.html')),
          T('f', 'Hepatic failure/coma (e.g., portal hypertension, cirrhosis, esophageal varices, fulminant hepatitis, biliary atresia)', 'standard', 'hepatic-failure', ['hepatic failure', 'liver failure', 'hepatic coma', 'hepatic encephalopathy', 'HE', 'West Haven', 'asterixis', 'flapping hands', 'ammonia', 'lactulose', 'rifaximin', 'acute liver failure', 'fulminant hepatitis', 'acetaminophen overdose', 'NAC', 'N-acetylcysteine', 'King’s College criteria', 'cirrhosis', 'portal hypertension', 'esophageal varices', 'ascites', 'paracentesis', 'SBP', 'spontaneous bacterial peritonitis', 'albumin', 'hepatorenal syndrome', 'HRS', 'terlipressin', 'hepatopulmonary syndrome', 'hepatic hydrothorax', 'TIPS', 'biliary atresia', 'Kasai'],
            live('modules/gastrointestinal/hepatic-failure.html')),
          T('g', 'Liver disease', 'quick', 'liver-disease', ['liver disease', 'liver labs', 'LFT', 'AST', 'ALT', 'ALP', 'GGT', 'bilirubin', 'jaundice', 'fatty liver', 'MASLD', 'NAFLD', 'MASH', 'NASH', 'fibrosis', 'cirrhosis', 'hepatitis A', 'hepatitis B', 'hepatitis C', 'hepatitis D', 'hepatitis E', 'needle stick', 'HBIG', 'shock liver', 'ischemic hepatitis', 'alcohol-associated hepatitis', 'Child-Pugh', 'MELD 3.0', 'drug-induced liver injury', 'DILI'],
            live('modules/gastrointestinal/liver-disease.html')),
          T('h', 'Malnutrition and malabsorption', 'quick', 'malnutrition-malabsorption', ['malnutrition', 'malabsorption', 'nutrition', 'starvation', 'muscle loss', 'TPN', 'PN', 'parenteral nutrition', 'enteral nutrition', 'tube feeding', 'refeeding', 'phosphate', 'albumin', 'prealbumin', 'GLIM', 'NUTRIC', 'NRS-2002', 'B12', 'iron deficiency', 'vitamin K', 'ADEK', 'celiac', 'short gut', 'short bowel syndrome', 'steatorrhea', 'TPN filter', 'D10', 'triglycerides', 'protein goal', 'calorie goal', 'dietitian'],
            live('modules/gastrointestinal/malnutrition.html')),
          T('i', 'Pancreatitis', 'standard', 'pancreatitis', ['acute pancreatitis', 'pancreas', 'lipase', 'amylase', 'BISAP', 'Ranson', 'Atlanta', 'WATERFALL', 'lactated Ringer’s', 'gallstone pancreatitis', 'ERCP', 'triglycerides', 'hypertriglyceridemia', 'insulin drip triglycerides', 'necrosis', 'infected necrosis', 'pseudocyst', 'pseudoaneurysm', 'Chvostek', 'Trousseau', 'low calcium', 'hypocalcemia', 'Cullen', 'Grey Turner'],
            live('modules/gastrointestinal/pancreatitis.html')),
          T('j', 'Peritonitis', 'quick', 'peritonitis', ['SBP', 'spontaneous bacterial peritonitis', 'secondary peritonitis', 'tertiary peritonitis', 'perforation', 'rigid abdomen', 'ascites fluid', 'paracentesis results', 'PMN 250', 'peritoneal dialysis', 'PD peritonitis', 'cloudy bag', 'source control', 'third spacing', 'abdominal sepsis'],
            live('modules/gastrointestinal/peritonitis.html')),
          // supplementary skills (not numbered test-plan items): support the Gastrointestinal topics above
          T(null, 'Abdominal assessment: look, listen, feel, decide', 'standard', 'abdominal-assessment', ['abdominal assessment', 'abdomen exam', 'belly exam', 'GI assessment', 'four quadrants', '9 regions', 'RUQ', 'LUQ', 'RLQ', 'LLQ', 'bowel sounds', 'hypoactive', 'hyperactive', 'absent bowel sounds', 'bruit', 'guarding', 'rigidity', 'rebound tenderness', 'peritonitis', 'acute abdomen', 'distension', 'referred pain', 'Kehr sign', 'Cullen sign', 'Grey Turner sign', 'coffee ground', 'melena', 'hematochezia', 'clay stool', 'NG output', 'drain color', 'stoma', 'ostomy', 'dusky stoma', 'perforation', 'bowel obstruction', 'mesenteric ischemia', 'constipation', 'ileus'],
            { skill: true, href: 'modules/skills/abdominal-assessment.html', status: 'live' }),
          T(null, 'NG tube and tube feeding', 'standard', 'ng-tube-feeding', ['ng tube', 'ngt', 'nasogastric tube', 'salem sump', 'blue pigtail', 'air vent', 'dobhoff', 'small bore feeding tube', 'og tube', 'orogastric', 'nasojejunal', 'nj tube', 'peg', 'peg-j', 'j tube', 'g tube', 'tube feeding', 'enteral nutrition', 'enteral feeding', 'gastric residual', 'residual volume', 'grv', 'refeeding syndrome', 'phosphate', 'aspiration', 'tube placement x-ray', 'whoosh test', 'air bolus test', 'ph strip', 'nex measurement', 'xiphoid', 'clogged tube', 'unclog', 'enfit', 'crush meds', 'meds by tube', 'phenytoin and tube feeding', 'catch-up rate', 'volume-based feeding', 'hang time', 'bridle', 'low intermittent suction', 'ng tube removal'],
            { skill: true, href: 'modules/skills/ng-tube-feeding.html', status: 'live' })
        ] },
        { num: '4', title: 'Renal and Genitourinary', topics: [
          T('a', 'Acute kidney injury (AKI), acute tubular necrosis (ATN)', 'full', 'aki-atn', ['AKI', 'acute kidney injury', 'ATN', 'acute tubular necrosis', 'acute renal failure', 'ARF', 'prerenal', 'intrinsic', 'intrarenal', 'postrenal', 'oliguria', 'anuria', 'low urine output', 'creatinine', 'BUN', 'FeNa', 'FeUrea', 'fractional excretion of sodium', 'urine sodium', 'muddy brown casts', 'KDIGO', 'nephrotoxic drugs', 'NSAID', 'vancomycin', 'gentamicin', 'contrast', 'amphotericin', 'rhabdomyolysis', 'rhabdo', 'myoglobin', 'CK', 'hyperkalemia', 'high potassium', 'calcium gluconate', 'insulin D50', 'SZC', 'metabolic acidosis', 'bicarbonate', 'furosemide stress test', 'dialysis', 'hemodialysis', 'IHD', 'SLED', 'CRRT', 'CVVH', 'AEIOU', 'citrate', 'access pressure', 'filter clotting', 'effluent', 'disequilibrium', 'uremia', 'post-obstructive diuresis', 'blocked catheter'],
            { href: 'modules/renal/aki-atn.html', status: 'live', lessons: [
              { title: 'Acute kidney injury and ATN', href: 'modules/renal/aki-atn.html', status: 'live', aliases: ['AKI', 'acute kidney injury', 'ATN', 'acute tubular necrosis', 'acute renal failure', 'ARF', 'prerenal', 'intrinsic', 'intrarenal', 'postrenal', 'oliguria', 'anuria', 'low urine output', 'creatinine', 'BUN', 'FeNa', 'FeUrea', 'fractional excretion of sodium', 'urine sodium', 'muddy brown casts', 'KDIGO', 'nephrotoxic drugs', 'NSAID', 'vancomycin', 'gentamicin', 'contrast', 'amphotericin', 'rhabdomyolysis', 'rhabdo', 'myoglobin', 'CK', 'hyperkalemia', 'high potassium', 'calcium gluconate', 'insulin D50', 'SZC', 'metabolic acidosis', 'bicarbonate', 'furosemide stress test', 'dialysis', 'hemodialysis', 'IHD', 'SLED', 'CRRT', 'CVVH', 'AEIOU', 'citrate', 'access pressure', 'filter clotting', 'effluent', 'disequilibrium', 'uremia', 'post-obstructive diuresis', 'blocked catheter'] },
              { title: 'Acute kidney injury: 3D journey', href: 'modules/renal/journey-aki.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'the filter that stopped', 'AKI 3D', 'ATN 3D', 'kidney animation', 'glomerulus', 'nephron', 'tubule', 'casts', 'dialysis filter', 'hyperkalemia', 'kidney video'] }
            ] }),
          T('b', 'Chronic kidney disease (CKD)', 'quick', 'ckd', ['CKD', 'ESRD', 'ESKD', 'chronic renal failure', 'kidney failure', 'dialysis', 'hemodialysis', 'fistula', 'GFR', 'eGFR', 'G1-G5', 'stage 4 CKD', 'uremia', 'uremic', 'AV fistula', 'AVF', 'graft', 'thrill', 'bruit', 'bleeding fistula', 'steal syndrome', 'clotted fistula', 'dialysis catheter', 'missed dialysis', 'hyperkalemia', 'uremic pericarditis', 'tamponade', 'disequilibrium', 'DDS', 'intradialytic hypotension', 'uremic bleeding', 'desmopressin', 'DDAVP', 'peritoneal dialysis', 'PD', 'EPO', 'anemia of CKD', 'enoxaparin renal dose', 'meperidine', 'morphine metabolites', 'gabapentin', 'cefepime neurotoxicity', 'magnesium laxative', 'phosphate enema', 'contrast', 'chronic troponin', 'nephrotoxic', 'I.C.4b'],
            live('modules/renal/ckd.html')),
          T('c', 'Infections (e.g., kidney, urosepsis)', 'quick', 'renal-gu-infections', ['UTI', 'urinary tract infection', 'cystitis', 'pyelonephritis', 'urosepsis', 'CAUTI', 'complicated UTI', 'cUTI', 'asymptomatic bacteriuria', 'ASB', 'bacteria in urine', 'urine culture', 'new catheter culture', 'infected stone', 'obstructing stone', 'kidney stone', 'hydronephrosis', 'ureteral stent', 'nephrostomy', 'PCN', 'nephrostomy care', 'post-obstructive diuresis', 'renal abscess', 'perinephric abscess', 'emphysematous pyelonephritis', 'Fournier gangrene', 'SGLT2', 'prostatitis', 'urinary retention', 'flank pain', 'I.C.4c'],
            live('modules/renal/renal-gu-infections.html')),
          // supplementary skill (not a numbered test-plan item): supports the Renal and Genitourinary topics above
          T(null, 'Foley catheter and urine output', 'standard', 'foley-care', ['Foley', 'Foley catheter', 'urinary catheter', 'indwelling catheter', 'catheterization', 'straight cath', 'intermittent catheter', 'coude', 'external catheter', 'condom catheter', 'bladder scan', 'bladder scanner', 'urinary retention', 'voiding trial', 'post-void residual', 'CAUTI', 'catheter infection', 'UTI', 'urine output', 'UOP', 'oliguria', 'anuria', 'polyuria', 'mL/kg/h', 'KDIGO urine criteria', 'AKI stage', 'urine color', 'dark urine', 'hematuria', 'cloudy urine', 'purple urine bag', 'green urine', 'CBI', 'continuous bladder irrigation', '3-way catheter', 'clot retention', 'bladder spasm', 'paraphimosis', 'autonomic dysreflexia', 'nurse-driven removal protocol', 'sterile field', 'urine sample'],
            { skill: true, href: 'modules/skills/foley-care.html', status: 'live' })
        ] },
        { num: '5', title: 'Integumentary', topics: [
          T('a', 'Cellulitis', 'quick', 'cellulitis', ['skin infection', 'soft tissue infection', 'SSTI', 'erysipelas', 'impetigo', 'abscess', 'purulent', 'nonpurulent', 'MRSA', 'strep', 'mark the edge', 'stasis dermatitis', 'pseudocellulitis', 'contact dermatitis', 'gout', 'phlebitis', 'DVT or cellulitis', 'orbital cellulitis', 'preseptal', 'cat bite', 'dog bite', 'human bite', 'toe web', 'cefazolin', 'I and D'],
            live('modules/integumentary/cellulitis.html')),
          T('b', 'IV infiltration', 'quick', 'iv-infiltration', ['IV infiltration', 'extravasation', 'infiltrated IV', 'IV leak', 'vesicant', 'phlebitis', 'phentolamine', 'dexrazoxane', 'hyaluronidase', 'purple glove', 'phenytoin', 'promethazine', 'norepinephrine leak', 'doxorubicin', 'vincristine', 'compartment syndrome'],
            live('modules/integumentary/iv-infiltration.html')),
          T('c', 'Necrotizing fasciitis', 'quick', 'necrotizing-fasciitis', ['nec fasc', 'flesh-eating', 'NSTI', 'necrotizing soft tissue infection', 'pain out of proportion', 'crepitus', 'bullae', 'LRINEC', 'gas gangrene', 'Clostridium', 'Vibrio', 'Fournier', 'group A strep', 'toxic shock', 'STSS', 'clindamycin', 'linezolid', 'IVIG', 'debridement', 'SGLT2', 'fasciotomy'],
            live('modules/integumentary/necrotizing-fasciitis.html')),
          T('d', 'Pressure injury', 'quick', 'pressure-injury', ['pressure injury', 'pressure ulcer', 'bedsore', 'decubitus', 'HAPI', 'shear', 'head of bed', 'deep tissue injury', 'DTPI', 'unstageable', 'stage 3', 'stage 4', 'Braden', 'device injury', 'moisture', 'IAD', 'osteomyelitis', 'NDNQI', 'present on admission'],
            live('modules/integumentary/pressure-injury.html')),
          T('e', 'Skin failure (e.g., perfusion injuries)', 'quick', 'skin-failure', ['skin failure', 'acute skin failure', 'perfusion injury', 'mottling', 'mottling score', 'dusky toes', 'pressor toes', 'ischemic fingers', 'retiform purpura', 'purpura fulminans', 'DIC skin', 'calciphylaxis', 'SJS', 'TEN', 'Stevens-Johnson', 'Nikolsky', 'Kennedy ulcer', 'SCALE', 'limb ischemia'],
            live('modules/integumentary/skin-failure.html')),
          T('f', 'Wounds', 'quick', 'wounds', ['wound care', 'wound healing', 'phases of healing', 'surgical site infection', 'SSI', 'dehiscence', 'evisceration', 'open fracture', 'tetanus', 'TIG', 'Tdap', 'bite', 'degloving', 'Morel-Lavallee', 'impaled object', 'wound infection', 'wound vac bleeding', 'who do you see first', 'priority', 'triage'],
            live('modules/integumentary/wounds.html')),
          // supplementary skill (not a numbered test-plan item): supports Pressure injury and Wounds above
          T(null, 'Skin check and pressure injury staging', 'standard', 'skin-pressure-injury', ['pressure injury', 'pressure ulcer', 'bed sore', 'decubitus', 'staging', 'stage 1', 'stage 2', 'stage 3', 'stage 4', 'unstageable', 'deep tissue injury', 'DTI', 'DTPI', 'eschar', 'slough', 'blanching', 'dark skin tone', 'skin check', 'skin assessment', 'Braden', 'Braden scale', 'heels', 'sacrum', 'turning', 'repositioning', '30 degree tilt', 'head of bed', 'prone skin care', 'device pressure injury', 'mucosal pressure injury', 'IAD', 'incontinence-associated dermatitis', 'moisture damage', 'skin tear', 'arterial ulcer', 'venous ulcer', 'diabetic foot ulcer', 'wound measurement', 'undermining', 'tunneling', 'wound dressing', 'hydrocolloid', 'alginate', 'wound infection', 'necrotizing fasciitis'],
            { skill: true, href: 'modules/skills/skin-pressure-injury.html', status: 'live' }),
          // supplementary skill (not a numbered test-plan item): supports IV infiltration above
          T(null, 'IV insertion, site care and infiltration', 'standard', 'iv-insertion', ['IV', 'peripheral IV', 'PIV', 'cannula', 'IV start', 'IV catheter', 'venipuncture', 'gauge', '18 gauge', '20 gauge', 'cephalic', 'basilic', 'median cubital', 'tourniquet', 'flash', 'ultrasound IV', 'midline', 'PICC', 'IO', 'intraosseous', 'infiltration', 'extravasation', 'vesicant', 'phlebitis', 'phentolamine', 'dexrazoxane', 'warm or cold pack', 'hematoma', 'nerve injury', 'arterial puncture', 'compartment syndrome', 'air embolism', 'blood draw', 'INS', 'I.C.5b'],
            { skill: true, href: 'modules/skills/iv-insertion.html', status: 'live' }),
          T(null, 'Wound and drain care', 'standard', 'wound-drain-care', ['wound care', 'wound', 'dressing change', 'dressings', 'foam', 'alginate', 'hydrofiber', 'hydrogel', 'hydrocolloid', 'silver dressing', 'wet to moist', 'packing', 'slough', 'eschar', 'granulation', 'undermining', 'tunneling', 'wound measurement', 'wound culture', 'swab', 'Levine', 'wound infection', 'cellulitis', 'necrotizing fasciitis', 'skin tear', 'incision', 'staples', 'sutures', 'dehiscence', 'evisceration', 'wound vac', 'NPWT', 'negative pressure', 'drain', 'JP drain', 'Jackson-Pratt', 'Blake', 'Hemovac', 'Penrose', 'T-tube', 'bulb suction', 'drain output', 'wound healing', 'burns'],
            { skill: true, href: 'modules/skills/wound-drain-care.html', status: 'live' })
        ] }
      ],
      actions: [
        { label: 'Hematology and Immunology', items: [{ text: 'Recognize indications for and manage patients with/requiring:', sub: ['bleeding and clotting disorders', 'blood dyscrasias (e.g., anemia)', 'transfusion of blood products, exchange transfusions, massive transfusions'] }] },
        { label: 'Gastrointestinal', items: ['Address barriers to nutritional/fluid adequacy (e.g., chewing/swallowing difficulties, alterations in hunger and thirst, inability to self-feed)', { text: 'Recognize indications for and manage patients with/requiring:', sub: ['EGD', 'enteral and parenteral nutrition', 'enteral tubes', 'feeding and supplementation', 'gastrointestinal drains'] }] },
        { label: 'Renal and Genitourinary', items: ['Identify nephrotoxic agents', 'Recognize indications for and manage patients requiring renal therapeutic intervention (e.g., hemodialysis, CRRT, peritoneal dialysis)'] },
        { label: 'Integumentary', items: [{ text: 'Recognize indications for and manage patients with/requiring:', sub: ['pressure injury prevention', 'therapeutic devices (e.g., wound VACs, pressure reduction surfaces, ostomy device, fecal management devices, IV infiltrate treatment)'] }] }
      ]
    },
    {
      id: 'msk-neuro-behavioral', code: 'I.D', title: 'Musculoskeletal, Neurological, Behavioral/Psychosocial', short: 'MSK · Neuro · Behavioral', weight: 18, domain: 'cj', icon: 'brain',
      groups: [
        { num: '1', title: 'Musculoskeletal', topics: [
          T('a', 'Compartment syndrome', 'standard', 'compartment-syndrome', ['6 Ps', 'fasciotomy', 'compartment pressure']),
          T('b', 'Fractures', 'quick', 'fractures', ['fracture', 'fat embolism', 'pelvic fracture']),
          T('c', 'Muscular deconditioning', 'quick', 'muscular-deconditioning', ['ICU-acquired weakness', 'early mobility', 'deconditioning']),
          T('d', 'Musculoskeletal trauma', 'quick', 'musculoskeletal-trauma', ['MSK trauma', 'crush injury', 'amputation'])
        ] },
        { num: '2', title: 'Neurological', topics: [
          T('a', 'Acute spinal cord injury', 'standard', 'spinal-cord-injury', ['SCI', 'spinal cord injury', 'autonomic dysreflexia', 'spinal shock', 'C-spine']),
          T('b', 'Brain death', 'quick', 'brain-death', ['death by neurologic criteria', 'apnea test', 'organ donation']),
          T('c', 'Encephalopathy', 'quick', 'encephalopathy', ['metabolic encephalopathy', 'hepatic encephalopathy', 'altered mental status', 'AMS']),
          T('d', 'Stroke (e.g., hemorrhagic, ischemic)', 'full', 'stroke', ['CVA', 'stroke', 'ischemic stroke', 'hemorrhagic stroke', 'ICH', 'SAH', 'tPA', 'alteplase', 'tenecteplase', 'thrombectomy', 'NIHSS']),
          T('e', 'Hydrocephalus', 'quick', 'hydrocephalus', ['EVD', 'ventriculostomy', 'shunt']),
          T('f', 'Neurogenic shock', 'standard', 'neurogenic-shock', ['neurogenic', 'distributive', 'bradycardia hypotension', 'spinal cord injury', 'loss of sympathetic tone', 'spinal shock'], live('modules/shock/distributive.html#neurogenic')),
          T('g', 'Neurologic infectious disease (e.g., viral, bacterial, fungal)', 'quick', 'neurologic-infectious-disease', ['meningitis', 'encephalitis', 'brain abscess']),
          T('h', 'Neurological storming', 'quick', 'neurological-storming', ['paroxysmal sympathetic hyperactivity', 'PSH', 'autonomic storming']),
          T('i', 'Neuromuscular disorders (e.g., ALS, neuromyopathies)', 'quick', 'neuromuscular-disorders', ['ALS', 'neuromyopathy', 'critical illness polyneuropathy']),
          T('j', 'Neurosurgery', 'quick', 'neurosurgery', ['craniotomy', 'craniectomy', 'post-op neuro']),
          T('k', 'Neurovascular abnormalities', 'quick', 'neurovascular-abnormalities', ['aneurysm', 'AVM', 'vasospasm', 'cerebral aneurysm']),
          T('l', 'Seizure disorders', 'standard', 'seizure-disorders', ['seizure', 'status epilepticus', 'epilepsy', 'benzodiazepine']),
          T('m', 'Space-occupying lesions (e.g., brain tumors, cysts)', 'quick', 'space-occupying-lesions', ['brain tumor', 'mass lesion', 'cyst']),
          T('n', 'Spinal surgeries', 'quick', 'spinal-surgeries', ['laminectomy', 'spinal fusion', 'spine surgery']),
          T('o', 'Traumatic brain injury (e.g., epidural, subdural, concussion, non-accidental trauma)', 'full', 'tbi', ['TBI', 'head injury', 'epidural hematoma', 'subdural hematoma', 'concussion', 'ICP', 'CPP', 'herniation', 'Cushing triad']),
          // supplementary skill (not a numbered test-plan item): supports the Neurological topics above
          T(null, 'Neuro check: GCS, pupils, strength, stroke screen', 'standard', 'neuro-check', ['neuro check', 'neuro checks', 'neurological assessment', 'neuro assessment', 'GCS', 'Glasgow Coma Scale', 'level of consciousness', 'LOC', 'pupils', 'PERRL', 'blown pupil', 'anisocoria', 'pinpoint pupils', 'Horner', 'posturing', 'decorticate', 'decerebrate', 'localizes', 'withdraws', 'pronator drift', 'motor strength', 'NIHSS', 'stroke scale', 'BE FAST', 'stroke screen', 'last known well', 'Cushing triad', 'herniation', 'sedation hold', 'spinal cord check', 'dermatomes'],
            { skill: true, href: 'modules/skills/neuro-check.html', status: 'live' })
        ] },
        { num: '3', title: 'Behavioral and Psychosocial', topics: [
          T('a', 'Agitation', 'quick', 'agitation', ['RASS', 'sedation', 'restlessness']),
          T('b', 'Anti-social behaviors, aggression, violence', 'quick', 'aggression-violence', ['violence', 'aggression', 'workplace violence', 'de-escalation']),
          T('c', 'Delirium', 'standard', 'delirium', ['CAM-ICU', 'ICU delirium', 'ABCDEF bundle', 'hyperactive', 'hypoactive']),
          T('d', 'Medical non-adherence', 'quick', 'medical-non-adherence', ['noncompliance', 'non-compliance', 'adherence']),
          T('e', 'Mood disorders, depression, anxiety', 'quick', 'mood-disorders', ['depression', 'anxiety', 'mood']),
          T('f', 'Post-intensive care syndrome (PICS)', 'quick', 'pics', ['PICS', 'PICS-F', 'ICU survivors']),
          T('g', 'Post-traumatic stress disorder (PTSD)', 'quick', 'ptsd', ['PTSD', 'trauma']),
          T('h', 'Self-harm', 'quick', 'self-harm', ['self injury']),
          T('i', 'Substance use disorder', 'standard', 'substance-use-disorder', ['alcohol withdrawal', 'CIWA', 'opioid withdrawal', 'DTs', 'delirium tremens', 'SUD']),
          T('j', 'Suicidal ideation and/or behaviors', 'quick', 'suicidal-ideation', ['suicide', 'SI', 'suicide risk']),
          // supplementary skill (not a numbered test-plan item): supports Agitation and Delirium above
          T(null, 'Sedation, pain and delirium: RASS, CPOT, CAM-ICU', 'standard', 'sedation-pain-delirium', ['RASS', 'Richmond Agitation-Sedation Scale', 'CPOT', 'BPS', 'behavioral pain scale', 'CAM-ICU', 'delirium', 'hypoactive delirium', 'agitation', 'restless', 'sedation', 'light sedation', 'deep sedation', 'pain assessment', 'nonverbal pain', 'PADIS', 'ABCDEF bundle', 'SAT', 'SBT', 'spontaneous awakening trial', 'sedation vacation', 'daily awakening', 'train-of-four', 'TOF', 'paralytic', 'neuromuscular blockade', 'cisatracurium', 'propofol', 'PRIS', 'propofol infusion syndrome', 'triglycerides', 'dexmedetomidine', 'Precedex', 'fentanyl', 'hydromorphone', 'Dilaudid', 'ketamine', 'midazolam', 'Versed', 'lorazepam', 'Ativan', 'benzodiazepine', 'haloperidol', 'Haldol', 'quetiapine', 'melatonin', 'opioid withdrawal', 'ICU confusion'],
            { skill: true, href: 'modules/skills/sedation-pain-delirium.html', status: 'live' }),
          T(null, 'Restraints and fall safety', 'standard', 'restraints-safety', ['restraints', 'wrist restraint', 'soft restraints', 'mitts', 'side rails', 'chemical restraint', 'violent restraint', 'nonviolent restraint', 'restraint order', 'PRN restraint', 'CMS restraint rule', '482.13', 'pulling tubes', 'self-extubation', 'agitation', 'sitter', 'fall', 'falls', 'fall risk', 'bed alarm', 'post-fall', 'found on floor', 'fall huddle', 'first walk', 'early mobility', 'quick-release knot'],
            { skill: true, href: 'modules/skills/restraints-safety.html', status: 'live' })
        ] }
      ],
      actions: [
        { label: 'Musculoskeletal', items: [{ text: 'Recognize indications for and manage patients with/requiring:', sub: ['compartment syndrome', 'early mobility'] }] },
        { label: 'Neurological', items: [{ text: 'Recognize indications for and manage patients with/requiring:', sub: ['continuous EEG monitoring', 'neuroendovascular interventions (e.g., coiling, thrombectomy)', 'neurologic surgical monitoring devices and drains (e.g., ICP, ventricular drain)', 'neurosurgical procedures (e.g., craniotomy, craniectomy, clipping)', 'seizure precautions', 'spinal precautions', 'swallow evaluation'] }] },
        { label: 'Behavioral and Psychosocial', items: ['conduct behavioral therapeutic interventions', 'respond to behavioral emergencies (e.g., nonviolent crisis intervention, de-escalation techniques)', 'utilize behavioral assessment tools (e.g., delirium, alcohol withdrawal, mini-mental status)'] }
      ]
    },
    {
      id: 'multisystem', code: 'I.E', title: 'Multisystem', short: 'Multisystem', weight: 16, domain: 'cj', icon: 'pulse',
      groups: [{ num: null, title: null, topics: [
        T('1', 'Acid-base imbalance', 'full', 'acid-base', ['ABG', 'acidosis', 'alkalosis', 'metabolic acidosis', 'respiratory acidosis', 'anion gap', 'ROME']),
        T('2', 'Anoxic injury', 'quick', 'anoxic-injury', ['anoxic brain injury', 'post-cardiac arrest', 'hypoxic ischemic']),
        T('3', 'Burns', 'standard', 'burns', ['burn', 'Parkland', 'rule of nines', 'inhalation injury']),
        T('4', 'Comorbidity in patients with transplant history', 'quick', 'transplant-comorbidity', ['transplant', 'immunosuppression', 'rejection']),
        T('5', 'Palliative care', 'quick', 'palliative-care', ['comfort care', 'symptom management', 'goals of care']),
        T('6', 'End-of-life', 'quick', 'end-of-life', ['EOL', 'withdrawal of care', 'dying', 'hospice']),
        T('7', 'Failure to thrive', 'quick', 'failure-to-thrive', ['FTT', 'frailty']),
        T('8', 'Fluid and electrolyte imbalances', 'full', 'fluid-electrolytes', ['electrolytes', 'potassium', 'sodium', 'hyperkalemia', 'hyponatremia', 'calcium', 'magnesium', 'fluid balance']),
        T('9', 'Healthcare-associated infections', 'standard', 'healthcare-associated-infections', ['HAI', 'CLABSI', 'CAUTI', 'VAP', 'C diff', 'MRSA', 'nosocomial']),
        T('10', 'Infectious diseases', 'quick', 'infectious-diseases', ['infection', 'isolation', 'COVID', 'TB']),
        T('11', 'Life-threatening maternal/fetal complications (e.g., eclampsia, HELLP syndrome, maternal/fetal transfusion, placental abruption, placenta previa)', 'quick', 'maternal-fetal-complications', ['eclampsia', 'preeclampsia', 'HELLP', 'placental abruption', 'placenta previa', 'pregnancy', 'obstetric', 'postpartum hemorrhage']),
        T('12', 'Multi-organ dysfunction syndrome (MODS)', 'standard', 'mods', ['MODS', 'multi-organ failure', 'MOF', 'multiple organ dysfunction']),
        T('13', 'Obesity related complications', 'quick', 'obesity-complications', ['bariatric', 'obesity', 'OSA']),
        T('14', 'Pain', 'quick', 'pain', ['CPOT', 'BPS', 'analgesia', 'pain assessment']),
        T('15', 'Rhabdomyolysis', 'standard', 'rhabdomyolysis', ['rhabdo', 'CK', 'myoglobin']),
        T('16', 'Sepsis', 'full', 'sepsis', ['septic shock', 'septic', 'sepsis bundle', 'SEP-1', 'qSOFA', 'SOFA', 'lactate', 'distributive'],
          { lessons: [{ title: 'Related: septic shock in Distributive shock', href: 'modules/shock/distributive.html#septic', status: 'live', aliases: ['septic shock', 'hour-1 bundle', 'norepinephrine', 'vasopressin', 'lactate', '30 mL/kg', 'Surviving Sepsis'] }] }),
        T('17', 'Shock states (e.g., distributive, obstructive)', 'full', 'shock-states', ['shock', 'hypovolemic', 'cardiogenic', 'distributive', 'obstructive', 'septic shock', 'anaphylactic', 'anaphylaxis', 'neurogenic', 'hemorrhagic', 'tank pump pipes', 'hemodynamic profiles', 'hemodynamic monitoring', 'PA catheter', 'Swan-Ganz', 'CVP', 'PAWP'],
          { href: SHOCK, status: 'live', lessons: [
            { title: 'Shock: the big picture', href: SHOCK, status: 'live', aliases: ['shock overview', 'types of shock', 'hemodynamic profiles'] },
            { title: 'Hypovolemic shock', href: 'modules/shock/hypovolemic.html', status: 'live', aliases: ['hypovolemic', 'hemorrhagic', 'bleeding', 'fluid bolus', 'volume loss', 'shock class', 'fluid responsiveness', 'massive transfusion', 'MTP', 'TXA', 'hemorrhagic shock class'] },
            { title: 'Hypovolemic shock: 3D journey', href: 'modules/shock/journey-hypovolemic.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'hypovolemic'] },
            { title: 'Cardiogenic shock', href: 'modules/shock/cardiogenic.html', status: 'live', aliases: ['cardiogenic', 'pump failure', 'IABP', 'intra-aortic balloon pump', 'Impella', 'ECMO', 'VA-ECMO', 'SCAI stages', 'cardiac power output', 'CPO', 'PAPi', 'RV infarct', 'mechanical circulatory support', 'MCS', 'inotrope', 'dobutamine', 'milrinone'] },
            { title: 'Cardiogenic shock: 3D journey', href: 'modules/shock/journey-cardiogenic.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'cardiogenic'] },
            { title: 'Obstructive shock', href: 'modules/shock/obstructive.html', status: 'live', aliases: ['obstructive', 'tamponade', 'cardiac tamponade', 'Beck triad', 'pulsus paradoxus', 'pericardiocentesis', 'tension pneumothorax', 'tension PTX', 'needle decompression', 'massive PE', 'pulmonary embolism', 'alteplase', 'thrombolysis', 'RV strain'] },
            { title: 'Obstructive shock: 3D journey', href: 'modules/shock/journey-obstructive.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'obstructive', 'tamponade', 'tension pneumothorax', 'PE'] },
            { title: 'Distributive shock', href: 'modules/shock/distributive.html', status: 'live', aliases: ['distributive', 'septic shock', 'sepsis', 'anaphylaxis', 'anaphylactic shock', 'epinephrine IM', 'neurogenic', 'neurogenic shock', 'spinal cord injury', 'vasopressors', 'norepinephrine', 'vasopressin', 'low SVR'] },
            { title: 'Distributive shock: 3D journey', href: 'modules/shock/journey-distributive.html', status: 'live', aliases: ['3D', 'animation', 'journey', 'distributive', 'septic', 'anaphylaxis', 'neurogenic'] }
          ] }),
        T('18', 'Sleep disruption (including sensory overload)', 'quick', 'sleep-disruption', ['sleep', 'sensory overload', 'ICU environment']),
        T('19', 'Submersion injuries (near-drowning)', 'quick', 'submersion-injuries', ['drowning', 'near-drowning']),
        T('20', 'Systemic inflammatory response syndrome (SIRS)', 'standard', 'sirs', ['SIRS', 'inflammatory response', 'SIRS criteria']),
        T('21', 'Thermoregulation', 'quick', 'thermoregulation', ['hypothermia', 'hyperthermia', 'malignant hyperthermia', 'TTM', 'targeted temperature management']),
        T('22', 'Toxic ingestion/inhalations/exposure', 'standard', 'toxic-exposure', ['overdose', 'poisoning', 'acetaminophen', 'carbon monoxide', 'toxicology', 'antidote']),
        // supplementary skill (not a numbered test-plan item): supports Healthcare-associated infections above
        T(null, 'Central line care: dressing, flushing, troubleshooting', 'standard', 'central-line-care', ['central line', 'central line care', 'CVC', 'CVAD', 'central venous catheter', 'triple lumen', 'TLC', 'IJ line', 'internal jugular', 'subclavian', 'femoral line', 'PICC', 'PICC line', 'tunneled catheter', 'Hickman', 'port', 'port-a-cath', 'implanted port', 'dialysis catheter', 'Permcath', 'Vascath', 'CLABSI', 'CRBSI', 'line infection', 'CLABSI bundle', 'dressing change', 'sterile dressing', 'CHG', 'chlorhexidine', 'Biopatch', 'Tegaderm CHG', 'scrub the hub', 'needleless connector', 'tubing change', 'propofol tubing', 'lipid tubing', 'flushing', 'push pause', 'clamp sequence', 'positive pressure', 'negative displacement', 'no blood return', 'occluded line', 'clotted line', 'alteplase', 'Cathflo', 'tPA dwell', 'cracked catheter', 'line pulled out', 'PICC migration', 'arm swelling', 'line DVT', 'air embolism', 'paired blood cultures', 'blood draw from central line'],
          { skill: true, href: 'modules/skills/central-line-care.html', status: 'live' }),
        T(null, 'Head-to-toe assessment, pulses and edema', 'standard', 'head-to-toe', ['head to toe', 'head-to-toe assessment', 'ICU assessment', 'physical assessment', 'shift assessment', 'focused assessment', 'reassessment', '60-second look', 'door look', 'safety check', 'pulses', 'pulse check', 'peripheral pulses', 'pedal pulse', 'dorsalis pedis', 'posterior tibial', 'popliteal', 'femoral pulse', 'brachial', 'radial', 'carotid', 'pulse scale', '2+ pulse', 'bounding pulse', 'Doppler', 'capillary refill', 'cap refill', 'CRT', '6 P’s', 'cold leg', 'pulseless leg', 'acute limb ischemia', 'edema', 'pitting edema', '1+ 2+ 3+ 4+', 'sacral edema', 'non-pitting edema', 'one leg swollen', 'DVT', 'angioedema', 'tongue swelling', 'mottling', 'mottled knees', 'mottling score', 'perfusion', 'warm shock', 'cold shock', 'clammy', 'change from last shift', 'charting', 'documentation'],
          { skill: true, href: 'modules/skills/head-to-toe.html', status: 'live' }),
        T(null, 'Isolation and PPE', 'standard', 'isolation-ppe', ['isolation', 'PPE', 'precautions', 'contact precautions', 'droplet', 'airborne', 'enteric', 'protective', 'neutropenic precautions', 'door sign', 'donning', 'doffing', 'gown', 'gloves', 'N95', 'fit test', 'seal check', 'PAPR', 'hand hygiene', '5 moments', 'negative pressure room', 'AIIR', 'C. diff', 'MRSA', 'CRE', 'Candida auris', 'norovirus', 'influenza', 'COVID-19', 'TB', 'tuberculosis', 'measles', 'chickenpox', 'shingles', 'zoster', 'meningitis', 'pertussis', 'needlestick', 'needle stick', 'splash', 'PEP', 'HIV exposure', 'hepatitis exposure'],
          { skill: true, href: 'modules/skills/isolation-ppe.html', status: 'live' }),
        T(null, 'Rapid response and sepsis screening', 'standard', 'rapid-response-sepsis', ['rapid response', 'RRT', 'MET', 'deteriorating patient', 'early warning score', 'NEWS2', 'NEWS', 'MEWS', 'qSOFA', 'SIRS', 'sepsis screening', 'sepsis bundle', 'first hour', 'lactate', 'blood cultures', '30 mL/kg', 'respiratory rate', 'call for help', 'failure to rescue'],
          { skill: true, href: 'modules/skills/rapid-response-sepsis.html', status: 'live' })
      ] }],
      actions: [{ label: 'Multisystem', items: [
        'Early sepsis identification',
        'Monitor and implement strategies to prevent hospital acquired infections',
        'Recognize and manage signs and symptoms of toxin/drug exposure',
        'Risk factor recognition and management of malignant hyperthermia',
        { text: 'Recognize indications for and manage patients with/requiring:', sub: ['end-of-life and palliative care', 'extracorporeal membrane oxygenation (ECMO)', 'intra-abdominal pressure monitoring', 'organ donation', 'targeted temperature management', 'temperature monitoring and regulation devices'] }
      ] }]
    },
    {
      id: 'professional', code: 'II', title: 'Professional Caring & Ethical Practice', short: 'Professional', weight: 20, domain: 'pcep', icon: 'hands',
      groups: [{ num: null, title: null, topics: [
        T('A', 'Advocacy/Moral Agency', 'standard', 'advocacy-moral-agency', ['ethics', 'advocacy', 'moral distress', 'ethics committee', 'Synergy Model']),
        T('B', 'Caring Practices', 'standard', 'caring-practices', ['compassion', 'family presence', 'patient comfort', 'Synergy Model']),
        T('C', 'Clinical Inquiry', 'quick', 'clinical-inquiry', ['evidence-based practice', 'EBP', 'research', 'quality improvement']),
        T('D', 'Collaboration', 'standard', 'collaboration', ['interprofessional', 'teamwork', 'SBAR', 'handoff']),
        T('E', 'Facilitation of Learning', 'quick', 'facilitation-of-learning', ['patient education', 'teach-back', 'family teaching']),
        T('F', 'Response to Diversity', 'quick', 'response-to-diversity', ['cultural', 'diversity', 'interpreter', 'health literacy', 'spiritual']),
        T('G', 'Systems Thinking', 'quick', 'systems-thinking', ['resources', 'transitions of care', 'patient safety', 'systems']),
        // supplementary skill (not a numbered test-plan item): supports Collaboration and Advocacy above
        T(null, 'SBAR, handoff and speaking up', 'standard', 'sbar-handoff', ['SBAR', 'handoff', 'hand-off', 'shift report', 'bedside report', 'I-PASS', 'read-back', 'readback', 'verbal order', 'telephone order', 'phone order', 'critical result', 'critical lab', 'CUS', 'TeamSTEPPS', 'two-challenge rule', 'chain of command', 'speaking up', 'escalation', 'communication', 'calling the provider', 'calling the doctor', 'rapid response', 'transport handoff', 'OR to ICU handoff', 'family update', 'look-alike sound-alike', 'collaboration', 'advocacy'],
          { skill: true, href: 'modules/skills/sbar-handoff.html', status: 'live' })
      ] }],
      actions: []
    }
  ];


  window.CURRICULUM = {
    source: 'AACN Certification Corporation, CCRN Exam Handbook (Direct Care), November 2026 — Adult CCRN Test Plan (exams on and after November 12, 2025)',
    exam: { clinicalJudgment: 80, professional: 20, note: 'The sum of these percentages may not equal 100 due to rounding. Order of content does not necessarily reflect importance.' },
    general: { label: 'General (all Clinical Judgment areas)', items: [
      'Conduct pain assessments',
      'Evaluate patient’s response to interventions',
      'Assess, evaluate & prioritize data collections based on patient characteristics related to the immediate condition and anticipated needs',
      'Manage device alarms based on change in patient condition',
      'Manage patient fluid and electrolyte balance',
      'Provide patient and family-centered care',
      'Recognize signs and symptoms of emergencies, initiate interventions, and seek assistance as needed',
      { text: 'Recognize indications for and manage patients with/requiring:', sub: ['capnography (ETCO2)', 'complementary alternative medicine and/or non-pharmacologic interventions', 'intrahospital transport', 'medications (e.g., safe administration, monitoring, polypharmacy)', 'pre- and post-operative care', 'procedural care', 'sedation', 'vascular access'] }
    ] },
    areas: areas
  };
})();

/* ---------- Nursing skills & assessment (page: modules/skills/index.html; also the home page section) ----------
 * window.CURRICULUM.skills = { lessons: [...], groups: [ { title, sub, items: [...] } ] }
 *   item: { title, desc, href (from site root), icon (assets/site/site.js), min? (minutes), from? (lesson that holds the lab), aliases }
 * lessons = full skill pages (they also stay in their own test-plan area, `skill: true` above).
 * groups  = practice labs that live inside a lesson; the link opens the lesson at that lab.
 * To add a skill: add an item here. The skills page, the home count and the search all read this list.
 * Only list skills that exist: nothing here is shown as "coming soon". */
(function () {
  var P = 'modules/pulmonary/', C = 'modules/cardiovascular/';
  window.CURRICULUM.skills = {
    href: 'modules/skills/index.html',
    lessons: [
      { title: 'Lung assessment', desc: 'Where to listen, what you hear, what it means. Real recordings.', href: P + 'lung-assessment.html', icon: 'lungs', color: '#00838f', min: 20 },
      { title: 'Heart assessment', desc: 'Five spots, S1 to S4, clicks and murmurs. Real recordings.', href: C + 'heart-assessment.html', icon: 'heart', color: '#d32f2f', min: 20 },
      { title: 'EKG for nurses', desc: 'Read any strip in 5 steps. The 8 rhythms you must never miss.', href: C + 'ekg.html', icon: 'pulse', color: '#1565c0', min: 30 },
      { title: 'Neuro check', desc: 'Score the GCS, read the pupils, spot the change that needs a call.', href: 'modules/skills/neuro-check.html', icon: 'brain', color: '#6741d9', min: 20 },
      { title: 'Arterial line and CVP', desc: 'Level it, zero it, flush it. Know when to trust the number.', href: 'modules/skills/arterial-line-cvp.html', icon: 'drop', color: '#c92a2a', min: 20 },
      { title: 'Drip calculations', desc: 'One 3-step method for every drip. Then titrate it safely.', href: 'modules/skills/drip-calculations.html', icon: 'syringe', color: '#1565c0', min: 20 },
      { title: 'Sedation, pain and delirium', desc: 'Score the RASS, CPOT and CAM-ICU. Find the cause first.', href: 'modules/skills/sedation-pain-delirium.html', icon: 'moon', color: '#00838f', min: 20 },
      { title: 'Central line care', desc: 'Keep germs out, change the dressing, fix the line when it fails.', href: 'modules/skills/central-line-care.html', icon: 'shield', color: '#2e7d32', min: 20 },
      { title: 'Suctioning and trach care', desc: 'Suction only when needed. Practice five trach emergencies.', href: 'modules/skills/suctioning-trach-care.html', icon: 'trach', color: '#00838f', min: 20 },
      { title: 'Blood transfusion', desc: 'Check the unit, start slow, catch a reaction early.', href: 'modules/skills/blood-transfusion.html', icon: 'bloodbag', color: '#c92a2a', min: 20 },
      { title: 'Skin and pressure injury', desc: 'Find it on every skin tone, stage it, take the pressure off.', href: 'modules/skills/skin-pressure-injury.html', icon: 'layers', color: '#8a3b5c', min: 20 },
      { title: 'Code blue', desc: 'Know your role, keep the clock, run the code to ROSC.', href: 'modules/skills/code-blue.html', icon: 'bolt', color: '#c92a2a', min: 20 },
      { title: 'SBAR and handoff', desc: 'Make the 30-second call, read back orders, speak up.', href: 'modules/skills/sbar-handoff.html', icon: 'phone', color: '#0b6b72', min: 20 },
      { title: 'Abdominal assessment', desc: 'Look, listen, feel, read the colors: is it an emergency?', href: 'modules/skills/abdominal-assessment.html', icon: 'belly', color: '#9a3412', min: 15 },
      { title: 'NG tube and feeding', desc: 'Pass it, prove it is in the stomach, feed safely.', href: 'modules/skills/ng-tube-feeding.html', icon: 'ngtube', color: '#1565c0', min: 20 },
      { title: 'Head-to-toe assessment', desc: 'Door look, full pass, pulses, edema, what changed.', href: 'modules/skills/head-to-toe.html', icon: 'person', color: '#0b5d6b', min: 20 },
      { title: 'Foley and urine output', desc: 'Place it safely, prevent CAUTI, read and measure urine.', href: 'modules/skills/foley-care.html', icon: 'urinebag', color: '#b7791f', min: 20 },
      { title: 'IV insertion and leaks', desc: 'Pick the line, hit the vein, act fast when it leaks.', href: 'modules/skills/iv-insertion.html', icon: 'cannula', color: '#1565c0', min: 20 },
      { title: 'Insulin drip', desc: 'Set it up, run it for 10 hours, come off safely.', href: 'modules/skills/insulin-drip.html', icon: 'glucose', color: '#6741d9', min: 20 },
      { title: 'Isolation and PPE', desc: 'Pick the door sign, gear on and off, needle stick steps.', href: 'modules/skills/isolation-ppe.html', icon: 'ppemask', color: '#0b7285', min: 15 },
      { title: 'Wound and drain care', desc: 'Read it, dress it, fix the vac, empty the drain.', href: 'modules/skills/wound-drain-care.html', icon: 'bandage', color: '#c92a2a', min: 20 },
      { title: 'Proning', desc: 'Turn as a team, set the arms, protect the tube.', href: 'modules/skills/proning.html', icon: 'pronebed', color: '#0b7285', min: 15 },
      { title: 'Rapid response and sepsis', desc: 'Spot it early, make the call, build the first hour.', href: 'modules/skills/rapid-response-sepsis.html', icon: 'rapidcall', color: '#c92a2a', min: 15 },
      { title: 'IV compatibility', desc: 'Plan 8 drips in 4 lines and spot the bad pairs.', href: 'modules/skills/iv-compatibility.html', icon: 'ysite', color: '#1565c0', min: 15 },
      { title: 'Restraints and fall safety', desc: 'Find out why, try the kinder fix, know the rules.', href: 'modules/skills/restraints-safety.html', icon: 'safehand', color: '#6741d9', min: 12 }
    ],
    groups: [
      { title: 'Read the numbers', items: [
        { title: 'ABG interpretation', desc: 'Five steps, then solve gases yourself', href: P + 'acute-respiratory-failure.html#abg', icon: 'drop', from: 'Acute respiratory failure', aliases: ['ABG', 'blood gas', 'arterial blood gas', 'acidosis', 'alkalosis', 'compensation'] },
        { title: 'Hemodynamic numbers', desc: 'PA catheter values and cardiac power', href: 'modules/shock/cardiogenic.html#hemo', icon: 'pulse', from: 'Cardiogenic shock', aliases: ['PA catheter', 'Swan', 'hemodynamics', 'CVP', 'PAWP', 'cardiac index', 'SVR'] },
        { title: '12-lead: which wall?', desc: 'Leads, artery and heart wall in 3D', href: C + 'acs.html#ecg', icon: 'pulse', from: 'Acute coronary syndrome', aliases: ['12-lead', 'STEMI location', 'ECG leads'] },
        { title: 'Anion gap and osmolality', desc: 'Three sums from one metabolic panel', href: 'modules/endocrine/dka.html#numbers', icon: 'list', from: 'DKA', aliases: ['anion gap', 'BMP', 'corrected sodium', 'osmolality'] }
      ] },
      { title: 'Airway and ventilator', items: [
        { title: 'Assist with intubation', desc: 'RSI step by step, then first vent settings', href: P + 'acute-respiratory-failure.html#airway', icon: 'lungs', from: 'Acute respiratory failure', aliases: ['intubation', 'RSI', 'vent settings', 'vent alarms'] },
        { title: 'Ventilator waveforms', desc: 'Spot the problem, press the holds, try the fix', href: P + 'mechanical-ventilation-complications.html#waves', icon: 'pulse', from: 'Ventilation complications', aliases: ['ventilator waveforms', 'peak pressure', 'plateau pressure', 'auto-PEEP'] },
        { title: 'Sudden desaturation', desc: 'Bag first, then DOPES', href: P + 'mechanical-ventilation-complications.html#dope', icon: 'lungs', from: 'Ventilation complications', aliases: ['DOPE', 'DOPES', 'desaturation', 'vent alarm'] },
        { title: 'Weaning and breathing trials', desc: 'Readiness screen, RSBI, when to stop', href: P + 'mechanical-ventilation-complications.html#wean', icon: 'check', from: 'Ventilation complications', aliases: ['SBT', 'weaning', 'RSBI', 'extubation'] }
      ] },
      { title: 'Tubes, shocks and pacing', items: [
        { title: 'Chest tube care', desc: 'Tap a chamber, find the leak', href: P + 'pleural-space-abnormalities.html#tube', icon: 'drop', from: 'Pleural space', aliases: ['chest tube', 'air leak', 'water seal', 'tidaling'] },
        { title: 'Defibrillate or synchronize?', desc: 'Run the defibrillator yourself', href: C + 'dysrhythmias.html#electrical', icon: 'bolt', from: 'Dysrhythmias', aliases: ['defibrillation', 'cardioversion', 'sync', 'defibrillator'] },
        { title: 'Pacing lab', desc: 'Turn the knobs, fix the strip, pace through the skin', href: C + 'dysrhythmias.html#pacing', icon: 'bolt', from: 'Dysrhythmias', aliases: ['pacemaker', 'transcutaneous pacing', 'capture', 'sensing'] },
        { title: 'Arterial access site checks', desc: 'After the cath lab: radial or femoral', href: C + 'cardiac-catheterization.html#picture', icon: 'hands', from: 'Cardiac catheterization', aliases: ['access site', 'sheath', 'radial band', 'groin check'] },
        { title: 'Ankle-brachial index', desc: 'Work out an ABI and read it', href: C + 'vascular-disorders.html#abi', icon: 'hands', from: 'Vascular disorders', aliases: ['ABI', 'ankle brachial index', 'pulses'] }
      ] }
    ]
  };
})();

/* ---------- Test bank (practice question sets; page: testbank/index.html) ----------
 * window.CURRICULUM.testbank = [ { name (file testbank/<name>.html), title, area (area id above), desc, n (questions),
 *   modes: ['study','exam'], aliases: [search terms], featured?: true (exam simulation, shown first), same?: name of a set
 *   with the same questions } ]. Search, the home area cards and the Test bank page read this list.
 * All sets are original items written for ICU Training (sources and references: testbank/index.html#sources). */
(function () {
  var C = window.CURRICULUM; if (!C) return;
  C.testbank = [
    { name: 'full-length-exam', title: 'Practice exam: exam simulation', area: 'endo-heme-gi-renal-integ', n: 30, modes: ['exam', 'study'], featured: true, same: 'section-ic-mixed',
      desc: 'Test-center style interface with a timer, flagging and question navigation. Uses the 30 Section I.C items.', aliases: ['practice exam', 'mock exam', 'exam simulation', 'full length exam', 'timed exam'] },
    { name: 'cardiovascular', title: 'Cardiovascular', area: 'cardiovascular', n: 30, modes: ['study', 'exam'],
      desc: 'STEMI, dysrhythmias, heart failure and cardiac output.', aliases: ['cardiac questions', 'cardio quiz', 'acs', 'heart failure', 'dysrhythmia'] },
    { name: 'respiratory-1', title: 'Respiratory, set 1', area: 'respiratory', n: 30, modes: ['study', 'exam'],
      desc: 'ARDS, PEEP, pneumothorax and pulmonary embolism.', aliases: ['pulmonary questions', 'resp quiz', 'ards', 'peep', 'pneumothorax', 'pe'] },
    { name: 'respiratory-2', title: 'Respiratory, set 2', area: 'respiratory', n: 30, modes: ['study', 'exam'],
      desc: 'Ventilator management, ARDS, asthma and COPD.', aliases: ['pulmonary questions', 'resp quiz', 'ventilator', 'vent', 'asthma', 'copd'] },
    { name: 'section-ic-mixed', title: 'Endocrine, Heme, GI, Renal & Integumentary (mixed)', area: 'endo-heme-gi-renal-integ', n: 30, modes: ['study', 'exam'],
      desc: 'Mixed Section I.C review: DKA, HIT, GI bleeding, pancreatitis, AKI and skin.', aliases: ['endocrine questions', 'heme questions', 'dka', 'hit', 'section ic'] },
    { name: 'gastrointestinal', title: 'Gastrointestinal', area: 'endo-heme-gi-renal-integ', n: 25, modes: ['study', 'exam'],
      desc: 'GI bleeding, pancreatitis, cirrhosis and hepatic failure.', aliases: ['gi questions', 'gi bleed', 'pancreatitis', 'liver failure', 'varices'] },
    { name: 'renal-gu', title: 'Renal & Genitourinary', area: 'endo-heme-gi-renal-integ', n: 25, modes: ['study', 'exam'],
      desc: 'AKI, electrolytes, CRRT and dialysis.', aliases: ['renal questions', 'kidney', 'aki', 'crrt', 'dialysis', 'electrolytes'] },
    { name: 'integumentary', title: 'Integumentary', area: 'endo-heme-gi-renal-integ', n: 25, modes: ['study', 'exam'],
      desc: 'Pressure injury, wounds and necrotizing soft tissue infection.', aliases: ['skin questions', 'wound', 'pressure injury', 'necrotizing fasciitis'] },
    { name: 'neurological', title: 'Neurological', area: 'msk-neuro-behavioral', n: 30, modes: ['study', 'exam'],
      desc: 'Stroke, ICP, seizures and subarachnoid hemorrhage.', aliases: ['neuro questions', 'stroke', 'icp', 'seizure', 'sah'] },
    { name: 'neuro-msk-behavioral', title: 'Neuro, Musculoskeletal & Behavioral (mixed)', area: 'msk-neuro-behavioral', n: 30, modes: ['study', 'exam'],
      desc: 'Mixed Section I.D review across neuro, MSK and behavioral topics.', aliases: ['neuro questions', 'msk', 'behavioral', 'delirium', 'section id'] },
    { name: 'msk-behavioral', title: 'Musculoskeletal & Behavioral', area: 'msk-neuro-behavioral', n: 20, modes: ['study'],
      desc: 'Compartment syndrome, delirium and substance withdrawal.', aliases: ['msk questions', 'compartment syndrome', 'delirium', 'withdrawal', 'psych'] },
    { name: 'sepsis-shock', title: 'Sepsis, SIRS & Shock', area: 'multisystem', n: 25, modes: ['study', 'exam'],
      desc: 'Sepsis, shock states, resuscitation and MODS.', aliases: ['sepsis questions', 'shock questions', 'septic shock', 'mods', 'multisystem quiz'] },
    { name: 'professional-caring-ethics', title: 'Professional Caring & Ethical Practice', area: 'professional', n: 30, modes: ['study'],
      desc: 'Synergy Model: advocacy, ethics, collaboration and family care.', aliases: ['ethics questions', 'synergy', 'advocacy', 'professional caring'] }
  ];
})();
