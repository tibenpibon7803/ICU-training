/*!
 * VentLook: add-on components for ShockUI, used by the nursing skill "The ventilator: what a nurse looks at"
 * (modules/skills/ventilator.html). Pure vanilla JS, no dependencies, offline.
 * Load after shock.js and pulm/vent.js (PulmVent.model draws the breath curves). Styles: ventlook.css. Content: ventlook-data.js.
 * The ventilator is an original, generic drawing: no maker's product, screen layout, photo or logo was copied.
 * The patient is the see-through body of the room (assets/room/img, BodyParts3D, CC BY-SA 2.1 Japan; see assets/room/CREDITS.txt).
 *
 * DATA
 *   vnwalk   { stops:[{ id, label, view:[x,y,w,h], pin:[x,y], far? (pin on the whole picture, with a line), icon, title, look:[html], act (html) }], end (html) }   the camera follows the air
 *   vnscreen { screen:{<screen>}, items:{ <key>:{ title, say, gauge?:{min,max,lo,hi,v,unit}, look:[html], act (html) } }, order:[keys], pipes:{...} }
 *   vnalarm  { fork:{bad:{...}, ok:{...}}, alarms:[{ id, label, sub, icon, mean, causes:[{ id, label, view, screen, model, see, act, call }] }] }
 *   vnroles  { lanes:[{ id, who, icon, items:[html] }], stop:{ title, items, text }, call:{...}, jobs:[{icon, title, text}] }
 *   <screen> { mode, alarm?, peak, rate, vte, mv, peep, o2, set:[[label, value]], limit }
 */
(function () {
  'use strict';
  var S = window.ShockUI, PV = window.PulmVent;
  if (!S || !S.register || !PV) { if (window.console) console.error('VentLook: load shock.js and pulm/vent.js first'); return; }
  var U = S.util, $ = U.$, $$ = U.$$, esc = U.esc, icon = S.icon, reduced = U.reduced, n = 0;
  var me = document.currentScript, IMG = ((me && me.getAttribute('src')) || 'assets/skills/ventlook.js').replace(/skills\/ventlook\.js.*$/, 'room/img/');
  U.addIcons({
    vnbag: '<path d="M8 9c4-4 11-3 13 2-2 5-9 6-13 2zM8 9 5 8v6l3-1M5 8 2 6v10l3-2"/>',
    vncuff: '<path d="M10 2v20M14 2v20"/><ellipse cx="12" cy="13" rx="7" ry="4"/>',
    vnwave: '<path d="M2 18h3V7h5v11h4V7h5v11h3"/>',
    vnhose: '<path d="M3 6c6 0 3 12 9 12s3-12 9-12"/><path d="M7 7v3M12 16v3M17 7v3"/>',
    vntrap: '<path d="M2 5c5 0 5 4 7 4h6c2 0 2-4 7-4M9 9v9a3 3 0 0 0 6 0V9M9 15h6"/>',
    vnheat: '<path d="M6 13h12l2 7H4zM8 13V8a4 4 0 0 1 8 0v5M10 4V2M14 4V2"/>',
    vnsuck: '<rect x="6" y="7" width="12" height="14" rx="2"/><path d="M9 7V4h6v3M6 15h12M18 10h3V3"/>',
    vnbreath: '<path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h7"/>',
    vnplug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
    vntalk: '<path d="M4 4h16v11H11l-5 5v-5H4zM8 8h8M8 11h5"/>',
    vnhand: '<path d="M8 12V5a1.6 1.6 0 0 1 3.2 0v6M11.2 10V3.600a1.6 1.6 0 0 1 3.2 0V11M14.4 10.500V5.500a1.6 1.6 0 0 1 3.2 0V15c0 4-2.5 7-6.3 7-3 0-4.3-1.5-5.8-4.300L3.7 14a1.6 1.6 0 0 1 2.7-1.600L8 14"/>',
    vntooth: '<path d="M7 3c-3 0-4 3-3.5 6S6 14 6.5 17s1 4 2 4 1-6 3.5-6 2.5 6 3.5 6 1.5-1 2-4 2.5-5 3-8S20 3 17 3s-3 1-5 1-2-1-5-1z"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
    vnpill: '<rect x="2.5" y="8" width="19" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="m9 7 6 9"/>'
  });

  /* ------------------------------------------------------------ the bedside drawing (same units as the room) */
  var L = { bed: [-771.5, -439.2, 1673.8, 1049.2], base: [-610.8, -467.7, 1549.2, 609.2], heart: [-280, -312.3, 116.9, 117.7], lung: [-364.6, -306.2, 243.8, 219.2], skin: [-610.8, -467.7, 1549.2, 609.2] };
  function pic(k, c) { var q = L[k]; return '<image class="' + (c || '') + '" href="' + IMG + k + '.webp" x="' + (870 + 0.46 * q[0]).toFixed(1) + '" y="' + (690 + 0.46 * q[1]).toFixed(1) + '" width="' + (q[2] * 0.46).toFixed(1) + '" height="' + (q[3] * 0.46).toFixed(1) + '"/>'; }
  function hose(d, a, b, cls) { return '<g class="' + (cls || '') + '" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '" stroke="' + a + '" stroke-width="13"/><path d="' + d + '" stroke="' + b + '" stroke-width="9.5" stroke-dasharray="2.6 3.4" stroke-linecap="butt"/></g>'; }
  var INSP = 'M424 690C486 700 520 640 526 560S560 400 640 392 736 420 741 464', EXP = 'M745 464C742 398 690 366 622 368S500 440 496 560L496 668';
  var KINKED = 'M424 690C486 700 520 640 526 560C528 520 528 500 540 474L522 462L556 452C574 408 600 394 640 392S736 420 741 464';
  function wave(sc, mdl, w, h, idx, lo, hi) { // one curve, drawn twice so that it can scroll without a jump
    var m = PV.model(Object.assign({ vt: 450, peep: 5, rr: 18, flow: 60, R: 8, C: 45, limit: 40 }, mdl || {}));
    var T = m.T, k = Math.max(1, Math.floor(9 / T)), span = k * T, vis = 9, d = '', px = w / vis, off, r;
    var pts = m.series.filter(function (q) { return q[0] < span; });
    if (sc.flat) pts = [[0, 0, 0], [span, 0, 0]].map(function (q) { return [q[0], sc.peep, 0]; });
    for (r = 0; r * span < vis + span; r++) { off = r * span; pts.forEach(function (q, i) { if (i % 3 && i < pts.length - 1) return; var v = q[idx]; if (idx === 2 && sc.saw && v < 0) v += 7 * Math.sin(q[0] * 38); d += (d ? 'L' : 'M') + ((q[0] + off) * px).toFixed(1) + ' ' + (h - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * h).toFixed(1); }); }
    return { d: d, shift: -span * px, sec: span };
  }
  function trace(sc, mdl, w, h, idx, lo, hi, cls) {
    var q = wave(sc, mdl, w, h, idx, lo, hi);
    return '<path class="vn-tr ' + cls + '" style="--d:' + q.shift.toFixed(1) + 'px;--t:' + q.sec.toFixed(2) + 's" d="' + q.d + '"/>';
  }
  function scene(sc, mdl, label) {
    var p = 'vn' + (++n), red = !!sc.alarm;
    return '<svg class="vn-svg" viewBox="262 330 612 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(label) + '">' +
      '<defs><linearGradient id="' + p + 'w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3e6f1"/><stop offset="1" stop-color="#eef6fa"/></linearGradient><linearGradient id="' + p + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfdce7"/></linearGradient><linearGradient id="' + p + 'm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fa6bd"/><stop offset=".45" stop-color="#e4ecf3"/><stop offset="1" stop-color="#7a92aa"/></linearGradient><clipPath id="' + p + 'c"><rect x="292" y="394" width="102" height="100"/></clipPath></defs>' +
      '<rect x="-200" y="0" width="1600" height="780" fill="url(#' + p + 'w)"/><rect x="-200" y="780" width="1600" height="500" fill="#c4d6e2"/><path d="M-200 780h1600" stroke="#9db6c8" stroke-width="3"/>' +
      /* wall: oxygen, suction, bag and mask */
      '<rect x="745" y="346" width="240" height="26" rx="5" fill="url(#' + p + 'b)" stroke="#a9bccd" stroke-width="1.5"/><circle cx="772" cy="359" r="8" fill="#2b8a3e"/><circle cx="772" cy="359" r="3" fill="#fff"/><circle cx="848" cy="359" r="8" fill="#fff" stroke="#5b7696" stroke-width="2"/><circle cx="848" cy="359" r="3" fill="#5b7696"/>' +
      '<path d="M772 367C772 384 786 384 789 398" fill="none" stroke="#2b8a3e" stroke-width="2.6"/><g class="vn-bag"><path d="M783 398c-9 5-12 18-9 31s13 20 21 18 13-14 11-27-9-26-23-22z" fill="#8fd0e8" stroke="#2f7f9e" stroke-width="2"/><path d="M776 410q12-5 26 1M775 422q14-4 31 2M780 435q12-3 25 1" fill="none" stroke="#2f7f9e" stroke-width="1.3" opacity=".7"/><path d="M793 446l3 12" stroke="#f3f9fd" stroke-width="9"/><path d="M793 446l3 12" stroke="#5f7a94" stroke-width="1.2"/><rect x="800" y="446" width="13" height="10" rx="3" fill="#ffd43b" stroke="#8a6d00" stroke-width="1.2"/><path d="M785 460q12-7 25-1l5 20q-17 9-34 1z" fill="#eaf6fb" fill-opacity=".9" stroke="#2f7f9e" stroke-width="2"/></g>' +
      '<path d="M848 367v14" stroke="#5b7696" stroke-width="3"/><rect x="831" y="381" width="34" height="56" rx="4" fill="#f4fafd" stroke="#7a92aa" stroke-width="2"/><path d="M833 418h30v14q0 3-3 3h-24q-3 0-3-3z" fill="#d8c38a"/><rect x="828" y="377" width="40" height="8" rx="3" fill="#5f7a94"/>' +
      pic('bed') + '<g class="vn-lb">' + pic('base') + pic('heart') + '</g>' + pic('lung', 'vn-lung') +
      /* the breathing tube inside */
      '<g class="vn-o vn-tubein"><path d="M698 510C687 517 680 526 684 536S704 553 720 563" stroke="#fff" stroke-width="7.5" fill="none" stroke-linecap="round" opacity=".95"/><path d="M698 510C687 517 680 526 684 536S704 553 720 563" stroke="#2f8fdc" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="707" cy="555" rx="9" ry="6.5" transform="rotate(32 707 555)" fill="#a5d8ff" fill-opacity=".85" stroke="#1565c0" stroke-width="1.6"/></g>' + pic('skin') +
      /* machine: pole, wheels, body, humidifier */
      '<rect x="318" y="640" width="15" height="140" fill="url(#' + p + 'm)"/><rect x="284" y="776" width="150" height="11" rx="5" fill="#7a92aa"/><circle cx="296" cy="795" r="9" fill="#22384f"/><circle cx="424" cy="795" r="9" fill="#22384f"/>' +
      '<path d="M300 646C288 668 284 684 284 706" fill="none" stroke="#22384f" stroke-width="3.5"/><rect x="270" y="700" width="28" height="36" rx="4" fill="#d12b2b" stroke="#8f1717" stroke-width="1.5"/><circle cx="284" cy="711" r="4" fill="#fff"/><circle cx="284" cy="725" r="4" fill="#fff"/>' +
      '<rect x="286" y="520" width="196" height="126" rx="12" fill="url(#' + p + 'b)" stroke="#7a92aa" stroke-width="2"/><rect x="278" y="374" width="212" height="146" rx="12" fill="#22384f"/><rect class="vn-lamp" x="344" y="364" width="80" height="11" rx="5" fill="' + (red ? '#e8193a' : '#37b24d') + '"/><rect x="286" y="382" width="196" height="130" rx="6" fill="#06141f"/>' +
      '<g clip-path="url(#' + p + 'c)" fill="none" stroke-width="2.2" stroke-linejoin="round"><g transform="translate(292 396)">' + trace(sc, mdl, 112, 44, 1, 0, 50, 'vn-pp') + '</g><g transform="translate(292 450)">' + trace(sc, mdl, 112, 42, 2, -80, 80, 'vn-pf') + '</g></g><path d="M292 446h102" stroke="#1d3a52" stroke-width="1"/>' +
      '<g font-family="system-ui,sans-serif" font-weight="800" text-anchor="end"><text x="476" y="414" font-size="24" fill="' + (red && sc.hot === 'peak' ? '#ff9c9c' : '#ffd43b') + '">' + sc.peak + '</text><text x="476" y="444" font-size="24" fill="' + (red && sc.hot === 'rate' ? '#ff9c9c' : '#8ce99a') + '">' + sc.rate + '</text><text x="476" y="474" font-size="24" fill="' + (red && sc.hot === 'vte' ? '#ff9c9c' : '#74d7f7') + '">' + sc.vte + '</text></g><g font-family="system-ui,sans-serif" font-weight="700" font-size="8.5" fill="#9fb3c8"><text x="398" y="412">Peak</text><text x="398" y="442">Rate</text><text x="398" y="472">Breath</text><text x="398" y="481">out mL</text></g>' + (red ? '<rect x="290" y="490" width="188" height="18" rx="3" fill="#e8193a"/><text x="384" y="503" font-family="system-ui,sans-serif" font-size="11.5" font-weight="800" fill="#fff" text-anchor="middle">' + esc(sc.alarm) + '</text>' : '<g fill="#17324a"><rect x="290" y="492" width="35" height="16" rx="3"/><rect x="328" y="492" width="35" height="16" rx="3"/><rect x="366" y="492" width="35" height="16" rx="3"/><rect x="404" y="492" width="35" height="16" rx="3"/><rect x="442" y="492" width="35" height="16" rx="3"/></g>') +
      '<g font-family="system-ui,sans-serif" font-weight="800" text-anchor="middle"><rect x="298" y="532" width="54" height="26" rx="6" fill="#e6f4ea" stroke="#2b8a3e" stroke-width="1.5"/><text x="325" y="549" font-size="11" fill="#1f6b30">100% O₂</text><rect x="358" y="532" width="54" height="26" rx="6" fill="#fff4d6" stroke="#b98900" stroke-width="1.5"/><path d="M378 550h14l-2-3v-4a5 5 0 0 0-10 0v4zM375 552l20-14" stroke="#7a5b00" stroke-width="1.7" fill="none"/></g><circle cx="448" cy="552" r="19" fill="#fff" stroke="#7a92aa" stroke-width="2"/><path d="M448 552v-13" stroke="#1565c0" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M300 578h166M300 588h166" stroke="#b9c9d8" stroke-width="3.5" stroke-linecap="round"/><circle cx="366" cy="620" r="14" fill="#e3f0fd" stroke="#1565c0" stroke-width="3"/><circle cx="446" cy="620" r="14" fill="#fff" stroke="#5f7a94" stroke-width="3"/>' +
      hose('M366 622C366 650 380 652 384 668', '#5aa0d6', '#d7ebfa') +
      '<rect x="366" y="706" width="74" height="30" rx="6" fill="#4a6078"/><rect x="376" y="714" width="22" height="12" rx="2" fill="#0a1c33"/><text x="387" y="724" font-size="9.5" font-weight="800" fill="#ffd43b" text-anchor="middle" font-family="system-ui,sans-serif">37°</text><circle cx="424" cy="720" r="5" fill="#ff922b"/><path d="M376 706v-26q0-14 14-14h26q14 0 14 14v26z" fill="#eaf6fb" stroke="#5f7a94" stroke-width="2"/><path d="M378 705v-16h50v16z" fill="#74c0fc"/><path d="M333 716h33" stroke="#7a92aa" stroke-width="7"/>' +
      /* tubing */
      '<g class="vn-limbs">' + hose('M496 690C492 712 462 700 452 676S447 640 446 626', '#8a9fb2', '#fff') + '<g class="vn-gone vn-g-kink">' + hose(INSP, '#5aa0d6', '#d7ebfa') + '</g><g class="vn-ov" data-o="kink">' + hose(KINKED, '#5aa0d6', '#d7ebfa') + '</g>' + hose(EXP, '#8a9fb2', '#fff') +
      '<path class="vn-flow" d="' + INSP + '" stroke="#1565c0"/><path class="vn-flow vn-back" d="' + EXP + '" stroke="#5f7a94"/>' +
      '<path d="M486 664h20v36q0 9-10 9t-10-9z" fill="#f4fafd" stroke="#5f7a94" stroke-width="2"/><path d="M488 692h16v8q0 7-8 7t-8-7z" fill="#74c0fc"/></g>' +
      /* at the mouth: tube, holder, CO2 sensor, Y-piece, suction sleeve, pilot balloon */
      '<g class="vn-o vn-mouth"><path d="M698 510L722 490" stroke="#7aa7c7" stroke-width="10" stroke-linecap="round"/><path d="M698 510L722 490" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M698 510L722 490" stroke="#2f8fdc" stroke-width="1.6"/><path d="M709.5 496.500l5.5 6" stroke="#0b2545" stroke-width="1.6"/><text x="716" y="511" font-size="8" font-weight="800" fill="#0b2545" font-family="system-ui,sans-serif">23</text></g><path d="M688 499c6 1 13 7 16 14M688 499c-12-2-22 4-34 6M704 513c-4 8-14 12-26 14" stroke="#7aa7c7" stroke-width="3.5" fill="none" stroke-linecap="round" class="vn-o vn-hold"/>' +
      '<path class="vn-o vn-pil" d="M703 507C716 520 728 510 738 512" stroke="#1565c0" stroke-width="1.3" fill="none"/><ellipse class="vn-o vn-pil" cx="746" cy="513" rx="8.5" ry="5.5" fill="#a5d8ff" stroke="#1565c0" stroke-width="1.5"/>' +
      '<g class="vn-o vn-y"><path d="M762 474C788 498 852 506 848 437" fill="none" stroke="#c9b272" stroke-width="3.5"/><path d="M730 484L762 474" stroke="#dff1fb" stroke-width="9" stroke-linecap="round"/><path d="M730 484L762 474" stroke="#5aa0d6" stroke-width="1.4"/><path d="M720 492L738 477" stroke="#eef4f9" stroke-width="13"/><path d="M720 492L738 477" stroke="#6b859e" stroke-width="1.5"/><g transform="rotate(-40 728 485)"><rect x="721" y="477" width="13" height="16" rx="3" fill="#ffd43b" stroke="#8a6d00" stroke-width="1.4"/></g><path d="M727 477C706 466 698 430 702 300" fill="none" stroke="#e0a800" stroke-width="2.2"/><path d="M738 478l3-18M738 478l8-17" stroke="#6b859e" stroke-width="13.5" stroke-linecap="round"/><path d="M738 478l3-18M738 478l8-17" stroke="#eef4f9" stroke-width="10.5" stroke-linecap="round"/><path d="M738 478l3-18M738 478l8-17" stroke="#6b859e" stroke-width="1.5" stroke-linecap="round"/></g>' +
      /* what goes wrong */
      '<g class="vn-ov" data-o="bite"><path d="M684 503l10-9 14 15-9 10z" fill="#e8193a" fill-opacity=".25"/><path d="M690 496l10 9M700 519l3-12M684 508l12 2" stroke="#e8193a" stroke-width="3" stroke-linecap="round"/><path d="M740 548q12 6 10 20M752 540q17 9 14 28M764 533q21 12 18 36" fill="none" stroke="#e8193a" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<g class="vn-ov" data-o="mucus"><path d="M683 528c-3 4 0 10 5 11s8 5 13 7 9-1 8-5-8-5-12-8-10-9-14-5z" fill="#b7c84b" stroke="#6f7d16" stroke-width="1.6"/><path d="M716 560c5 1 9 7 15 8M722 572c6 1 9 5 11 9" stroke="#b7c84b" stroke-width="5" stroke-linecap="round" fill="none"/></g>' +
      '<g class="vn-ov" data-o="kink"><circle cx="538" cy="464" r="27" fill="none" stroke="#e8193a" stroke-width="4"/></g>' +
      '<g class="vn-ov" data-o="water"><path d="M489 600q7 8 14 0v62h-14z" fill="#2f8fdc" fill-opacity=".85"/><path d="M491 612q5 4 10 0M491 628q5 4 10 0" stroke="#fff" stroke-width="1.5" fill="none"/><circle cx="496" cy="632" r="40" fill="none" stroke="#e8193a" stroke-width="4"/></g>' +
      '<g class="vn-ov" data-o="wheeze"><g fill="none" stroke="#e8193a" stroke-width="3" stroke-linecap="round"><path d="M728 574l9-8M742 588l10-7M738 602l9-6M758 596l9-7M756 616l9-6M774 610l9-6"/></g><path d="M790 552q8-9 16 0t16 0M794 566q7-8 14 0t14 0" fill="none" stroke="#e8193a" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<g class="vn-ov" data-o="ptx"><path d="M706 560C716 538 768 540 800 562S826 628 790 644 736 640 716 612 698 578 706 560z" fill="#0b2545" fill-opacity=".72" stroke="#e8193a" stroke-width="3"/><path d="M722 574c12-10 28-6 32 6s-6 22-18 20-22-18-14-26z" fill="#e58fa0" stroke="#fff" stroke-width="1.5"/><g fill="#fff" font-family="system-ui,sans-serif" font-weight="800" font-size="14"><text x="764" y="604">air</text></g></g>' +
      '<g class="vn-ov" data-o="apart"><circle cx="727" cy="487" r="27" fill="none" stroke="#e8193a" stroke-width="4"/><path d="M724 500l8 8M716 480l-8-6" stroke="#e8193a" stroke-width="3" stroke-linecap="round"/></g>' +
      '<g class="vn-ov" data-o="cuff"><g fill="none" stroke="#e8193a" stroke-width="2.6" stroke-linecap="round"><path d="M700 548c-9-3-13-12-9-20M691 528l-4 5M691 528l5 4M691 517c2-4 1-8-2-11M689 506l-3 5M689 506l5 3"/></g><ellipse cx="746" cy="513" rx="9" ry="2.5" fill="#a5d8ff" stroke="#e8193a" stroke-width="2"/></g>' +
      '<g class="vn-ov" data-o="out"><path d="M704 500L724 487M704 500C698 506 694 511 688 514" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M704 500L724 487M704 500C698 506 694 511 688 514" stroke="#2f8fdc" stroke-width="1.6" fill="none"/><ellipse cx="694" cy="510" rx="8" ry="6" transform="rotate(-40 694 510)" fill="#a5d8ff" stroke="#1565c0" stroke-width="1.6"/><circle cx="700" cy="505" r="27" fill="none" stroke="#e8193a" stroke-width="4"/></g>' +
      '<g class="vn-ov" data-o="sleep"><g fill="#1864ab" font-family="system-ui,sans-serif" font-weight="900"><text x="650" y="470" font-size="16">z</text><text x="662" y="456" font-size="20">z</text><text x="677" y="440" font-size="25">z</text></g><path d="M724 590h30l6-1h52" stroke="#e8193a" stroke-width="3" stroke-dasharray="4 5"/></g>' +
      '<g class="vn-ov" data-o="brain"><circle cx="626" cy="516" r="47" fill="none" stroke="#e8193a" stroke-width="4"/><path d="M640 452l-13 20h12l-6 18" fill="none" stroke="#e8193a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></g>' +
      '<g class="vn-ov" data-o="fast"><g fill="none" stroke="#e8193a" stroke-width="3" stroke-linecap="round"><path d="M712 536q22-20 50-18M760 510l5 8-9 4M790 532q18 6 30 20M823 541l-2 12-11-3"/></g></g>' +
      '<g class="vn-ov" data-o="hurt"><g fill="none" stroke="#e8193a" stroke-width="3.5" stroke-linecap="round"><path d="M640 470l-5-14M622 476l-10-11M660 470l3-14"/></g><path d="M724 536q20-16 46-13M766 516l5 8-9 4" fill="none" stroke="#e8193a" stroke-width="3" stroke-linecap="round"/></g>' +
      '</svg>';
  }

  /* the camera: fits a view (x, y, w, h) in the stage and moves there; pins ride along */
  function Camera(stage, pins, far) {
    var svg = $('.vn-svg', stage), cur = null, raf = 0, whole = true;
    function fit(r) { var W = stage.clientWidth || 360, H = stage.clientHeight || 300, a = W / H, x = r[0], y = r[1], w = r[2], h = r[3], m; if (w / h < a) { m = h * a; x -= (m - w) / 2; w = m; } else { m = w / a; y -= (m - h) / 2; h = m; } return [x, y, w, h]; }
    function set(c) { cur = c; svg.setAttribute('viewBox', c.map(function (v) { return v.toFixed(1); }).join(' ')); $$('.vn-pin', stage).forEach(function (b, i) { var q = whole && far ? far[i] : pins[i]; b.style.left = ((q[0] - c[0]) / c[2] * 100).toFixed(2) + '%'; b.style.top = ((q[1] - c[1]) / c[3] * 100).toFixed(2) + '%'; }); }
    return function go(view, now) {
      whole = view === ALL;
      cancelAnimationFrame(raf); var to = fit(view), from = cur; if (!from || now || reduced()) { set(to); return; }
      var t0 = performance.now();
      (function f(t) { var k = Math.max(0, Math.min(1, (t - t0) / 650)), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; set(from.map(function (v, i) { return v + (to[i] - v) * e; })); if (k < 1) raf = requestAnimationFrame(f); })(t0);
    };
  }
  var ALL = [262, 330, 612, 500];
  function onWidth(fn) { var w = window.innerWidth; window.addEventListener('resize', function () { if (window.innerWidth !== w) { w = window.innerWidth; fn(); } }); }
  function ul(a) { return '<ul class="vn-ul">' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }

  /* ------------------------------------------------------------ 1) walk the line */
  function Walk(host, data) {
    var D = data.vnwalk, cur = -1, seen = {};
    host.classList.add('vn');
    host.innerHTML = '<div class="card vn-card vn-two"><div class="vn-stage">' + scene(data.vnscreen.screen, null, 'A patient on a ventilator. Two hoses run from the machine, over the bed, to the breathing tube.') +
      D.stops.map(function (s, i) { return '<button type="button" class="vn-pin" data-i="' + i + '" aria-label="' + (i + 1) + '. ' + esc(s.label) + '"><i>' + (i + 1) + '</i></button>'; }).join('') +
      '<button type="button" class="vn-whole" hidden>Whole picture</button></div><div class="vn-side"><div class="vn-dots" role="group" aria-label="Stops">' + D.stops.map(function (s, i) { return '<button type="button" data-i="' + i + '" aria-label="Stop ' + (i + 1) + ': ' + esc(s.label) + '">' + (i + 1) + '</button>'; }).join('') + '</div><div class="vn-info" aria-live="polite"></div></div></div>';
    var stage = $('.vn-stage', host), go = Camera(stage, D.stops.map(function (s) { return s.pin; }), D.stops.map(function (s) { return s.far || s.pin; }));
    $('.vn-svg', stage).insertAdjacentHTML('beforeend', '<g class="vn-leads">' + D.stops.map(function (s) { return s.far ? '<path d="M' + s.far.join(' ') + 'L' + s.pin.join(' ') + '"/>' : ''; }).join('') + '</g>');
    function show(i, now) {
      cur = i; var s = D.stops[i]; if (s) seen[i] = 1;
      stage.classList.toggle('vn-in', !!s); $('.vn-whole', host).hidden = !s;
      $$('.vn-pin, .vn-dots button', host).forEach(function (b) { var on = +b.dataset.i === i; b.classList.toggle('on', on); b.classList.toggle('seen', !!seen[b.dataset.i]); b.setAttribute('aria-pressed', String(on)); });
      go(s ? s.view : ALL, now);
      $('.vn-info', host).innerHTML = s ? '<h3>' + icon(s.icon) + '<span>' + esc(s.title) + '</span></h3>' + ul(s.look) + '<p class="vn-act">' + icon('warn') + '<span>' + s.act + '</span></p><button type="button" class="btn vn-next">' + (i < D.stops.length - 1 ? 'Next: ' + esc(D.stops[i + 1].label) : 'Whole picture') + icon('right') + '</button>'
        : '<h3>' + icon('vnhand') + '<span>' + esc(Object.keys(seen).length === D.stops.length ? D.doneTitle : D.startTitle) + '</span></h3><p class="vn-lead">' + (Object.keys(seen).length === D.stops.length ? D.end : D.intro) + '</p><button type="button" class="btn vn-next">' + (Object.keys(seen).length === D.stops.length ? 'Walk it again' : 'Start with the patient') + icon('right') + '</button>';
      $('.vn-next', host).addEventListener('click', function () { show(i < D.stops.length - 1 ? i + 1 : -1); });
    }
    $$('.vn-pin, .vn-dots button', host).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    $('.vn-whole', host).addEventListener('click', function () { show(-1); });
    onWidth(function () { show(cur, true); });
    show(-1, true);
  }

  /* ------------------------------------------------------------ 2) the screen */
  var NUM = [['peak', 'Peak pressure', 'cmH₂O'], ['rate', 'Breaths', 'per min'], ['vte', 'Breath out', 'mL'], ['mv', 'Air per minute', 'L/min'], ['peep', 'PEEP', 'cmH₂O'], ['o2', 'Oxygen', '%']];
  function face(sc, mdl, tap) {
    var T = tap ? 'button type="button"' : 'div', E = tap ? 'button' : 'div';
    function w(k, name, idx, lo, hi, cls) { return '<' + T + ' class="vnf-w" data-k="' + k + '"><span>' + name + '</span><svg viewBox="0 0 360 70" preserveAspectRatio="none" aria-hidden="true">' + (idx === 2 ? '<path d="M0 35H360" class="vnf-z"/>' : '<path d="M0 63H360" class="vnf-z"/>') + trace(sc, mdl, 360, 70, idx, lo, hi, cls) + '</svg></' + E + '>'; }
    return '<div class="vnf' + (sc.alarm ? ' bad' : '') + '"><div class="vnf-top"><b>' + esc(sc.mode) + '</b>' + (sc.alarm ? '<strong class="vnf-al">' + icon('warn') + esc(sc.alarm) + '</strong>' : '<span class="vnf-ok">' + icon('check') + 'No alarm</span>') + '</div>' +
      '<div class="vnf-mid"><div class="vnf-wv">' + w('pwave', 'Pressure', 1, 0, 50, 'vn-pp') + w('fwave', 'Flow', 2, -80, 80, 'vn-pf') + '</div><div class="vnf-n">' +
      NUM.map(function (q) { return '<' + T + ' class="vnf-b k-' + q[0] + (sc.hot === q[0] || sc.hot2 === q[0] ? ' hot' : '') + '" data-k="' + q[0] + '"><span>' + q[1] + '</span><b>' + esc(sc[q[0]]) + '</b><small>' + q[2] + '</small></' + E + '>'; }).join('') + '</div></div>' +
      '<' + T + ' class="vnf-set" data-k="set"><span class="vnf-lock">' + icon('vnlock') + 'Set by order</span>' + sc.set.map(function (q) { return '<span><small>' + esc(q[0]) + '</small><b>' + esc(q[1]) + '</b></span>'; }).join('') + '</' + E + '></div>';
  }
  U.addIcons({ vnlock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>' });
  function gauge(g) { var p = function (v) { return Math.max(0, Math.min(100, (v - g.min) / (g.max - g.min) * 100)); }; return '<div class="vn-g" role="img" aria-label="' + esc(g.aria) + '"><div class="vn-gb"><i style="left:' + p(g.lo) + '%;width:' + (p(g.hi) - p(g.lo)) + '%"></i><u style="left:' + p(g.v) + '%"></u></div><div class="vn-gl"><span>' + esc(g.left) + '</span><span class="m">' + esc(g.mid) + '</span><span>' + esc(g.right) + '</span></div></div>'; }
  function Screen(host, data) {
    var D = data.vnscreen, P = D.pipes, cur = D.order[0];
    host.classList.add('vn');
    host.innerHTML = '<div class="card vn-card vn-two vn-scr"><div class="vn-face">' + face(D.screen, null, true) + '</div><div class="vn-side"><div class="vn-info" aria-live="polite"></div></div></div>' +
      '<div class="card vn-card vn-pipes"><h3>' + esc(P.title) + '</h3><p class="vn-lead">' + P.text + '</p><div class="vn-pg">' + P.items.map(function (x) {
        return '<figure>' + PIPE[x.id] + '<div class="vn-bars" role="img" aria-label="Peak ' + x.peak + ', plateau ' + x.plat + '"><span><i style="height:' + x.peak * 1.6 + 'px" class="' + (x.peak > 30 ? 'r' : '') + '"></i><b>' + x.peak + '</b><small>peak</small></span><span><i style="height:' + x.plat * 1.6 + 'px" class="' + (x.plat > 30 ? 'r' : '') + '"></i><b>' + x.plat + '</b><small>plateau</small></span></div><figcaption><b>' + esc(x.label) + '</b>' + x.text + '</figcaption></figure>';
      }).join('') + '</div></div>';
    function show(k) {
      cur = k; var s = D.items[k], i = D.order.indexOf(k), nx = D.order[(i + 1) % D.order.length];
      $$('[data-k]', host).forEach(function (b) { b.classList.toggle('on', b.dataset.k === k); b.setAttribute('aria-pressed', String(b.dataset.k === k)); });
      $('.vn-info', host).innerHTML = '<p class="vn-cnt">' + (i + 1) + ' of ' + D.order.length + '</p><h3><span>' + esc(s.title) + '</span></h3><p class="vn-lead">' + s.say + '</p>' + (s.gauge ? gauge(s.gauge) : '') + ul(s.look) + '<p class="vn-act">' + icon('phone') + '<span>' + s.act + '</span></p><button type="button" class="btn vn-next">Next: ' + esc(D.items[nx].title) + icon('right') + '</button>';
      $('.vn-next', host).addEventListener('click', function () { show(nx); });
    }
    $$('.vnf [data-k]', host).forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.k); var s = $('.vn-side', host), r = s.getBoundingClientRect(); if (window.innerWidth < 820 && r.top > window.innerHeight * 0.75 && s.scrollIntoView) s.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' }); }); });
    show(cur);
  }
  function lungs(c, r) { return '<path d="M62 62c-16 4-26 26-26 44 0 12 6 16 14 14s13-6 13-16zM98 62c16 4 26 26 26 44 0 12-6 16-14 14s-13-6-13-16z" fill="' + c + '" stroke="' + r + '" stroke-width="3"/>'; }
  var PIPE = {
    ok: '<svg viewBox="0 0 160 130" aria-hidden="true"><path d="M71 6v46M89 6v46M71 52L58 66M89 52l13 14" stroke="#1565c0" stroke-width="4" fill="none" stroke-linecap="round"/>' + lungs('#f7c6cf', '#c2577a') + '<path d="M80 8v34M74 36l6 8 6-8" stroke="#2f8fdc" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
    pipe: '<svg viewBox="0 0 160 130" aria-hidden="true"><path d="M71 6v10q0 10 6 14-6 6-6 14v8M89 6v10q0 10-6 14 6 6 6 14v8M71 52L58 66M89 52l13 14" stroke="#e8193a" stroke-width="4" fill="none" stroke-linecap="round"/>' + lungs('#f7c6cf', '#c2577a') + '<path d="M40 30h24M58 24l7 6-7 6M120 30H96M102 24l-7 6 7 6" stroke="#e8193a" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
    lung: '<svg viewBox="0 0 160 130" aria-hidden="true"><path d="M71 6v46M89 6v46M71 52L58 66M89 52l13 14" stroke="#1565c0" stroke-width="4" fill="none" stroke-linecap="round"/>' + lungs('#9aa7b5', '#e8193a') + '<path d="M42 84h16M40 96h20M42 108h16M102 84h16M100 96h20M102 108h16" stroke="#e8193a" stroke-width="3.5" stroke-linecap="round"/><path d="M80 8v34M74 36l6 8 6-8" stroke="#2f8fdc" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'
  };

  /* ------------------------------------------------------------ 3) alarms */
  function Alarm(host, data) {
    var D = data.vnalarm, a = 0, c = 0, go = null;
    host.classList.add('vn');
    function lane(x, cls) { return '<div class="vn-lane ' + cls + '"><h3>' + icon(x.icon) + '<span>' + esc(x.title) + '</span></h3><p>' + x.see + '</p><ol>' + x.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' + (x.foot ? '<p class="vn-foot">' + x.foot + '</p>' : '') + '</div>'; }
    host.innerHTML = '<div class="vn-fork"><p class="vn-q">' + icon('eye') + '<span>' + D.fork.q + '</span></p>' + lane(D.fork.bad, 'bad') + lane(D.fork.ok, 'ok') + '</div>' +
      '<h3 class="vn-h">' + esc(D.pick) + '</h3><div class="vn-tabs" role="group" aria-label="Alarm">' + D.alarms.map(function (x, i) { return '<button type="button" data-i="' + i + '">' + icon(x.icon) + '<b>' + esc(x.label) + '</b><small>' + esc(x.sub) + '</small></button>'; }).join('') + '</div>' +
      '<div class="card vn-card"><p class="vn-lead vn-mean"></p><div class="vn-causes" role="group" aria-label="Cause"></div><div class="vn-two vn-al"><div class="vn-stage"></div><div class="vn-side"><div class="vn-face vn-mini"></div><div class="vn-info" aria-live="polite"></div></div></div></div>';
    function draw(cut) {
      var A = D.alarms[a], C = A.causes[c], sc = Object.assign({}, data.vnscreen.screen, A.screen, C.screen || {}), md = Object.assign({}, A.model, C.model || {}), stage = $('.vn-stage', host);
      $$('.vn-tabs button', host).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.i === a)); });
      $('.vn-mean', host).innerHTML = A.mean;
      $('.vn-causes', host).innerHTML = A.causes.map(function (x, i) { return '<button type="button" class="chip-b" data-i="' + i + '" aria-pressed="' + (i === c) + '">' + esc(x.label) + '</button>'; }).join('');
      $$('.vn-causes button', host).forEach(function (b) { b.addEventListener('click', function () { c = +b.dataset.i; draw(); var q = $$('.vn-causes button', host)[c]; if (q) q.focus({ preventScroll: true }); }); });
      stage.innerHTML = scene(sc, md, 'The bedside with this problem marked in red: ' + C.label); stage.setAttribute('data-show', C.draw);
      $$('.vn-ov', stage).forEach(function (g) { g.classList.toggle('on', g.getAttribute('data-o') === C.draw); });
      go = Camera(stage, []); if (!cut) go(ALL, true); go(C.view, cut);
      $('.vn-mini', host).innerHTML = face(sc, md, false);
      $('.vn-info', host).innerHTML = '<dl class="vn-dl"><div><dt>' + icon('eye') + 'You see</dt><dd>' + C.see + '</dd></div><div class="d"><dt>' + icon('vnhand') + 'You do</dt><dd>' + C.act + '</dd></div><div class="c"><dt>' + icon('phone') + 'You call</dt><dd>' + C.call + '</dd></div></dl>';
    }
    $$('.vn-tabs button', host).forEach(function (b) { b.addEventListener('click', function () { a = +b.dataset.i; c = 0; draw(); }); });
    onWidth(function () { draw(true); });
    draw(true);
  }

  /* ------------------------------------------------------------ 4) who does what */
  function Roles(host, data) {
    var D = data.vnroles;
    host.classList.add('vn');
    host.innerHTML = '<div class="vn-lanes">' + D.lanes.map(function (x) { return '<div class="vn-role r-' + x.id + '"><h3>' + icon(x.icon) + '<span>' + esc(x.who) + '<small>' + esc(x.sub) + '</small></span></h3>' + ul(x.items) + '</div>'; }).join('') + '</div>' +
      '<div class="vn-stop"><span class="vn-sign" aria-hidden="true">STOP</span><div><h3>' + esc(D.stop.title) + '</h3><p class="vn-tags">' + D.stop.items.map(function (x) { return '<span>' + icon('vnlock') + esc(x) + '</span>'; }).join('') + '</p><p>' + D.stop.text + '</p></div></div>' +
      '<div class="card vn-card vn-call"><h3>' + icon('phone') + '<span>' + esc(D.call.title) + '</span></h3><ol>' + D.call.lines.map(function (x) { return '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>'; }).join('') + '</ol></div>' +
      '<h3 class="vn-h">' + esc(D.jobsTitle) + '</h3><div class="vn-jobs">' + D.jobs.map(function (x) { return '<div>' + icon(x.icon) + '<b>' + esc(x.title) + '</b><span>' + x.text + '</span></div>'; }).join('') + '</div>';
  }

  S.register('vnwalk', Walk, 'vnwalk'); S.register('vnscreen', Screen, 'vnscreen'); S.register('vnalarm', Alarm, 'vnalarm'); S.register('vnroles', Roles, 'vnroles');
  window.VentLook = { scene: scene, ALL: ALL };
})();
