/* Nursing skills & assessment page (modules/skills/index.html). Data: window.CURRICULUM.skills in curriculum.js. */
(function () {
  'use strict';
  var S = window.CURRICULUM && window.CURRICULUM.skills, ICU = window.ICU, host = document.querySelector('[data-skills]');
  if (!S || !ICU || !host) return;
  var esc = ICU.esc;   // lessons are grouped by S.stops, the six stops of the room on the home page
  host.innerHTML =
    '<nav class="sk-jump" aria-label="Skill groups">' + S.stops.map(function (g) { return '<a href="#' + g.id + '" style="--c:' + g.color + '">' + esc(g.title) + '</a>'; }).join('') + '<a href="#sk-p" style="--c:#0b2545">Practice labs</a></nav>' +
    '<section aria-labelledby="sk-l"><h2 id="sk-l">Full skill lessons</h2>' + S.stops.map(function (g, i) { return '<h3 class="sk-stop" id="' + g.id + '" style="--c:' + g.color + '">' + esc(g.title) + '</h3><ul class="sk-big">' + S.lessons.filter(function (s) { return s.stop ? s.stop === g.id : i === 0; }).map(function (s) {
      return '<li><a href="' + esc(ICU.base + s.href) + '" style="--c:' + s.color + '"><span class="sk-art">' + ICU.icon(s.icon) + '</span><span><b>' + esc(s.title) + '</b><span class="sk-d">' + esc(s.desc) + '</span><span class="sk-m">Quiz included · ~' + s.min + ' min</span></span></a></li>';
    }).join('') + '</ul>'; }).join('') + '</section>' +
    '<section aria-labelledby="sk-p"><h2 id="sk-p">Practice labs</h2><p class="sk-sub">Each one opens a lesson right at the hands-on part.</p>' + S.groups.map(function (g) {
      return '<h3>' + esc(g.title) + '</h3><ul class="sk-labs">' + g.items.map(function (s) {
        return '<li><a href="' + esc(ICU.base + s.href) + '"><span class="sk-ic">' + ICU.icon(s.icon) + '</span><span><b>' + esc(s.title) + '</b><span class="sk-d">' + esc(s.desc) + '</span><span class="sk-m">in ' + esc(s.from) + '</span></span></a></li>';
      }).join('') + '</ul>';
    }).join('') + '</section>' +
    '<p class="sk-note">For education only. Follow your unit’s policy and get checked off before you do a skill on a patient.</p>';
  if (location.hash.length > 1) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }   // the list is drawn after load
})();
