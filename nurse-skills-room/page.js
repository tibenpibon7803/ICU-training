/* Skills website: the menu and the skill finder. The room is assets/room/room.js; the skills are in assets/skills.js. */
(function () {
'use strict';
const S=window.CURRICULUM.skills,$=i=>document.getElementById(i),room=document.querySelector('[data-room]'),LINKS=room.dataset.links||'';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const at=s=>S.stops.find(x=>x.id===s.stop)||S.stops[0];
$('menu').innerHTML=S.stops.map(s=>`<button type="button" data-stop="${s.id}">${esc(s.pin)}</button>`).join('');
$('menu').addEventListener('click',e=>{const b=e.target.closest('[data-stop]');if(b)window.SkillRoom.open(b.dataset.stop)});
room.addEventListener('room:stop',e=>$('menu').querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.stop===e.detail)));
/* the full list, from the same skill list as the room */
$('all-h').textContent='All '+S.lessons.length+' skills';
$('all').querySelector('.cols').innerHTML=S.stops.map(s=>`<div style="--c:${s.color}"><h3>${esc(s.title)}</h3>${S.lessons.filter(k=>k.stop===s.id).map(k=>`<a href="${esc(LINKS+k.href)}" target="_blank" rel="noopener">${esc(k.title)}</a>`).join('')}</div>`).join('');
const find=$('find'),hits=$('hits');
find.addEventListener('input',()=>{const q=find.value.trim().toLowerCase();hits.hidden=!q;if(!q)return;
 const inTitle=s=>s.title.toLowerCase().includes(q),r=S.lessons.filter(s=>(s.title+' '+s.desc+' '+at(s).title).toLowerCase().includes(q)).sort((a,b)=>inTitle(b)-inTitle(a));
 hits.innerHTML=r.length?r.slice(0,8).map(s=>`<a href="${esc(LINKS+s.href)}" target="_blank" rel="noopener" style="--c:${at(s).color}"><b>${esc(s.title)}</b><small>${esc(s.desc)}</small></a>`).join(''):'<p>No skill with that name yet. Try "heart" or "drip".</p>'});
document.addEventListener('click',e=>{if(!e.target.closest('#bar'))hits.hidden=true});
find.addEventListener('keydown',e=>{if(e.key==='Escape'){find.value='';hits.hidden=true}});
})();
