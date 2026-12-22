/* Nursing skills & assessment page (modules/skills/index.html). Data: window.CURRICULUM.skills in curriculum.js. */
(function () {
  'use strict';
  var S = window.CURRICULUM && window.CURRICULUM.skills, ICU = window.ICU, host = document.querySelector('[data-skills]');
  if (!S || !ICU || !host) return;
  var esc = ICU.esc;
  host.innerHTML =
    '<section aria-labelledby="sk-l"><h2 id="sk-l">Full skill lessons</h2><ul class="sk-big">' + S.lessons.map(function (s) {
      return '<li><a href="' + esc(ICU.base + s.href) + '" style="--c:' + s.color + '"><span class="sk-art">' + ICU.icon(s.icon) + '</span><span><b>' + esc(s.title) + '</b><span class="sk-d">' + esc(s.desc) + '</span><span class="sk-m">Quiz included · ~' + s.min + ' min</span></span></a></li>';
    }).join('') + '</ul></section>' +
    '<section aria-labelledby="sk-p"><h2 id="sk-p">Practice labs</h2><p class="sk-sub">Each one opens a lesson right at the hands-on part.</p>' + S.groups.map(function (g) {
      return '<h3>' + esc(g.title) + '</h3><ul class="sk-labs">' + g.items.map(function (s) {
        return '<li><a href="' + esc(ICU.base + s.href) + '"><span class="sk-ic">' + ICU.icon(s.icon) + '</span><span><b>' + esc(s.title) + '</b><span class="sk-d">' + esc(s.desc) + '</span><span class="sk-m">in ' + esc(s.from) + '</span></span></a></li>';
      }).join('') + '</ul>';
    }).join('') + '</section>' +
    '<p class="sk-note">For education only. Follow your unit’s policy and get checked off before you do a skill on a patient.</p>';
})();
