/* ICU Training — Test bank page (testbank/index.html): sets grouped by test-plan area, from window.CURRICULUM.testbank,
 * plus "Sources & references" per set (REFS / SET_REFS below). Anchors: #<area-id>, #sources, #src-<set name>. */
(function () {
  'use strict';
  var C = window.CURRICULUM, ICU = window.ICU;
  if (!C || !ICU || !C.testbank) return;
  var esc = ICU.esc, $ = function (s) { return document.querySelector(s); };
  var SETS = C.testbank;

  /* references (AMA style). Further reading for each set's topics: the questions are original, not drawn from these texts. */
  var REFS = {
    plan: 'AACN Certification Corporation. <i>CCRN Exam Handbook (Direct Care)</i>, Adult CCRN Test Plan. AACN; 2026. Used to map each question to a test-plan area.',
    acs: 'Rao SV, O’Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI guideline for the management of patients with acute coronary syndromes. <i>Circulation</i>. 2025.',
    hf: 'Heidenreich PA, Bozkurt B, Aguilar D, et al. 2022 AHA/ACC/HFSA guideline for the management of heart failure. <i>Circulation</i>. 2022;145(18):e895-e1032.',
    ecc: 'American Heart Association. 2025 Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. <i>Circulation</i>. 2025.',
    ardsnet: 'Acute Respiratory Distress Syndrome Network. Ventilation with lower tidal volumes as compared with traditional tidal volumes for acute lung injury and the acute respiratory distress syndrome. <i>N Engl J Med</i>. 2000;342(18):1301-1308.',
    dp: 'Amato MBP, Meade MO, Slutsky AS, et al. Driving pressure and survival in the acute respiratory distress syndrome. <i>N Engl J Med</i>. 2015;372(8):747-755.',
    pe: 'Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC guidelines for the diagnosis and management of acute pulmonary embolism. <i>Eur Heart J</i>. 2020;41(4):543-603.',
    wean: 'Ouellette DR, Patel S, Girard TD, et al. Liberation from mechanical ventilation in critically ill adults: an official ACCP/ATS clinical practice guideline. <i>Chest</i>. 2017;151(1):166-180.',
    gold: 'Global Initiative for Chronic Obstructive Lung Disease. <i>Global Strategy for the Diagnosis, Management, and Prevention of COPD</i>. Current report. goldcopd.org.',
    gina: 'Global Initiative for Asthma. <i>Global Strategy for Asthma Management and Prevention</i>. Current report. ginasthma.org.',
    dka: 'Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycemic crises in adults with diabetes: a consensus report. <i>Diabetes Care</i>. 2024;47(8):1257-1275.',
    hit: 'Cuker A, Arepally GM, Chong BH, et al. American Society of Hematology 2018 guidelines for management of venous thromboembolism: heparin-induced thrombocytopenia. <i>Blood Adv</i>. 2018;2(22):3360-3392.',
    fourT: 'Lo GK, Juhl D, Warkentin TE, et al. Evaluation of pretest clinical score (4 T’s) for the diagnosis of heparin-induced thrombocytopenia in two clinical settings. <i>J Thromb Haemost</i>. 2006;4(4):759-765.',
    ugib: 'Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG clinical guideline: upper gastrointestinal and ulcer bleeding. <i>Am J Gastroenterol</i>. 2021;116(5):899-917.',
    atlanta: 'Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis—2012: revision of the Atlanta classification and definitions by international consensus. <i>Gut</i>. 2013;62(1):102-111.',
    he: 'Vilstrup H, Amodio P, Bajaj J, et al. Hepatic encephalopathy in chronic liver disease: 2014 practice guideline by AASLD and EASL. <i>Hepatology</i>. 2014;60(2):715-735.',
    kdigo: 'Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO clinical practice guideline for acute kidney injury. <i>Kidney Int Suppl</i>. 2012;2(1):1-138.',
    npiap: 'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. <i>Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline</i>. 3rd ed. EPUAP/NPIAP/PPPIA; 2019.',
    braden: 'Bergstrom N, Braden BJ, Laguzza A, Holman V. The Braden Scale for predicting pressure sore risk. <i>Nurs Res</i>. 1987;36(4):205-210.',
    lrinec: 'Wong CH, Khin LW, Heng KS, Tan KC, Low CO. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score. <i>Crit Care Med</i>. 2004;32(7):1535-1541.',
    uicext: 'University of Illinois Chicago, Drug Information Group. What are current recommendations for treatment of drug extravasation? September 2026. dig.pharmacy.uic.edu.',
    stroke: 'Powers WJ, Rabinstein AA, Ackerson T, et al. Guidelines for the early management of patients with acute ischemic stroke: 2019 update to the 2018 guidelines. <i>Stroke</i>. 2019;50(12):e344-e418.',
    sah: 'Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 guideline for the management of patients with aneurysmal subarachnoid hemorrhage. <i>Stroke</i>. 2023;54(7):e314-e370.',
    tbi: 'Carney N, Totten AM, O’Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. <i>Neurosurgery</i>. 2017;80(1):6-15.',
    se: 'Brophy GM, Bell R, Claassen J, et al. Guidelines for the evaluation and management of status epilepticus. <i>Neurocrit Care</i>. 2012;17(1):3-23.',
    padis: 'Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. <i>Crit Care Med</i>. 2018;46(9):e825-e873.',
    cam: 'Ely EW, Inouye SK, Bernard GR, et al. Delirium in mechanically ventilated patients: validity and reliability of the Confusion Assessment Method for the Intensive Care Unit (CAM-ICU). <i>JAMA</i>. 2001;286(21):2703-2710.',
    rass: 'Sessler CN, Gosnell MS, Grap MJ, et al. The Richmond Agitation-Sedation Scale: validity and reliability in adult intensive care unit patients. <i>Am J Respir Crit Care Med</i>. 2002;166(10):1338-1344.',
    ciwa: 'Sullivan JT, Sykora K, Schneiderman J, Naranjo CA, Sellers EM. Assessment of alcohol withdrawal: the revised Clinical Institute Withdrawal Assessment for Alcohol scale (CIWA-Ar). <i>Br J Addict</i>. 1989;84(11):1353-1357.',
    ssc: 'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. <i>Crit Care Med</i>. 2021;49(11):e1063-e1143.',
    sepsis3: 'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). <i>JAMA</i>. 2016;315(8):801-810.',
    synergy: 'Curley MAQ. Patient-nurse synergy: optimizing patients’ outcomes. <i>Am J Crit Care</i>. 1998;7(1):64-72.',
    ana: 'American Nurses Association. <i>Code of Ethics for Nurses With Interpretive Statements</i>. ANA; 2025.',
    distress: 'American Association of Critical-Care Nurses. <i>The 4 A’s to Rise Above Moral Distress</i>. AACN; 2004.'
  };
  var SET_REFS = {
    'full-length-exam': ['plan', 'dka', 'hit', 'fourT', 'ugib', 'atlanta', 'kdigo', 'npiap', 'lrinec'],
    'section-ic-mixed': ['plan', 'dka', 'hit', 'fourT', 'ugib', 'atlanta', 'kdigo', 'npiap', 'lrinec'],
    'cardiovascular': ['plan', 'acs', 'hf', 'ecc'],
    'respiratory-1': ['plan', 'ardsnet', 'dp', 'pe', 'padis'],
    'respiratory-2': ['plan', 'ardsnet', 'dp', 'wean', 'gold', 'gina'],
    'gastrointestinal': ['plan', 'ugib', 'atlanta', 'he'],
    'renal-gu': ['plan', 'kdigo'],
    'integumentary': ['plan', 'npiap', 'braden', 'lrinec', 'uicext'],
    'neurological': ['plan', 'stroke', 'sah', 'tbi', 'se'],
    'neuro-msk-behavioral': ['plan', 'stroke', 'sah', 'padis', 'cam', 'ciwa'],
    'msk-behavioral': ['plan', 'padis', 'cam', 'rass', 'ciwa'],
    'sepsis-shock': ['plan', 'ssc', 'sepsis3'],
    'professional-caring-ethics': ['plan', 'synergy', 'ana', 'distress']
  };

  function modes(s) { return s.modes.map(function (m) { return '<span class="tb-tag">' + (m === 'exam' ? 'Exam mode' : 'Study mode') + '</span>'; }).join(''); }
  function card(s, ac) {
    return '<a class="tb-set' + (s.featured ? ' is-featured' : '') + '" href="' + esc(s.name) + '.html" style="--ac:' + ac + '">' +
      '<strong>' + esc(s.title) + '</strong><span class="tb-d">' + esc(s.desc) + '</span>' +
      '<span class="tb-f"><span class="tb-n">' + s.n + ' questions</span>' + modes(s) + '</span></a>';
  }

  /* stats */
  var nQ = 0; SETS.forEach(function (s) { if (!s.same) nQ += s.n; });
  $('[data-tb="stats"]').innerHTML = '<li>' + SETS.length + ' practice sets</li><li>' + nQ + ' unique questions</li><li>Rationale for every option</li><li>Works on phone &amp; desktop</li>';

  /* areas, in test-plan order; the exam simulation leads its area */
  var used = C.areas.filter(function (a) { return SETS.some(function (s) { return s.area === a.id; }); });
  $('[data-tb="jump"]').innerHTML = used.map(function (a) {
    return '<a href="#' + a.id + '" style="--ac:' + ICU.areaColor[a.id] + '"><i></i>' + esc(a.short) + '</a>';
  }).join('');
  $('[data-tb="areas"]').innerHTML = used.map(function (a) {
    var ac = ICU.areaColor[a.id];
    var list = SETS.filter(function (s) { return s.area === a.id; }).sort(function (x, y) { return (y.featured ? 1 : 0) - (x.featured ? 1 : 0); });
    return '<section class="tb-area" id="' + a.id + '" style="--ac:' + ac + '" aria-labelledby="tbh-' + a.id + '">' +
      '<div class="tb-area-h"><span class="tb-ic">' + ICU.icon(a.icon) + '</span><h2 id="tbh-' + a.id + '"><small>' +
      (a.domain === 'pcep' ? 'II · PROFESSIONAL CARING &amp; ETHICAL PRACTICE' : esc(a.code) + ' · CLINICAL JUDGMENT · ' + a.weight + '% OF EXAM') +
      '</small>' + esc(a.title) + '</h2><a class="tb-plan" href="../index.html#' + a.id + '">Lessons in this area →</a></div>' +
      '<div class="tb-grid">' + list.map(function (s) { return card(s, ac); }).join('') + '</div></section>';
  }).join('');

  /* sources & references */
  $('[data-tb="refs"]').innerHTML = SETS.map(function (s) {
    var same = s.same ? ' Same questions as the ' + esc((SETS.filter(function (x) { return x.name === s.same; })[0] || {}).title || s.same) + ' set.' : '';
    return '<details id="src-' + esc(s.name) + '"><summary>' + esc(s.title) + '</summary><div>' +
      '<p class="tb-orig">Original questions written for ICU Training.' + same + '</p>' +
      '<ol>' + (SET_REFS[s.name] || ['plan']).map(function (k) { return '<li>' + REFS[k] + '</li>'; }).join('') + '</ol></div></details>';
  }).join('');

  /* open the right reference block for #src-<name> links coming from a set's footer */
  function reveal() {
    var h = decodeURIComponent(location.hash || '');
    if (!/^#src-/.test(h)) return;
    var el = document.getElementById(h.slice(1)); if (!el) return;
    el.open = true; el.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', reveal);
  if (document.readyState === 'complete') reveal(); else window.addEventListener('load', reveal);
})();
