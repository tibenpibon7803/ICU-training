/* ICU Training: the room. One drawing of an ICU bedside with six stops; each stop zooms in, labels what you see and
 * opens its skills. Used on the home page and, through tools/skills-site/build.js, on the skills website.
 *   <section class="rm" data-room> .rm-hero (.rm-lead, .rm-stage) + .rm-panel (.rm-w) </section>
 * Data: window.CURRICULUM.skills (curriculum.js). `stops` holds each stop's title, color and short tips; a skill joins a
 * stop with `stop: '<id>'`. So a new skill is added once, there, and shows up here by itself.
 * Only the drawing lives in this file: where the camera goes and where the labels point (VIEW, by stop id).
 * Pictures: assets/room/img (body from BodyParts3D, CC BY-SA; see assets/room/CREDITS.txt and legal.html#credits-room). */
(function () {
'use strict';
const root=document.querySelector('[data-room]'),SK=window.CURRICULUM&&window.CURRICULUM.skills,ICU=window.ICU;
if(!root||!SK||!SK.stops||!ICU)return;
const me=document.currentScript,IMG=((me&&me.getAttribute('src'))||'assets/room/room.js').replace(/room\.js.*$/,'img/');
const BASE=root.dataset.links||ICU.base||'',AWAY=root.dataset.links?' target="_blank" rel="noopener"':'';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const key=s=>s.href.split('/').pop().replace('.html','');
const BY={};SK.lessons.forEach(s=>BY[key(s)]=s);
const inStop=(s,i)=>s.stop?s.stop===SK.stops[i].id:i===0;
const skills=i=>SK.lessons.filter(s=>inStop(s,i));
const card=(s,c)=>`<a class="rm-m" style="--c:${c}" href="${BASE+esc(s.href)}"${AWAY}><span class="rm-art">${ICU.icon(s.icon)}</span><span><b>${esc(s.title)}</b><small>${esc(s.desc)}</small><small>Quiz included · ~${s.min} min</small></span></a>`;
// ---- the drawing (scene units; 0.46 unit = 1 mm of the body) ----
const beat=(x,y,a)=>`M${x} ${y}h14l6-${a*.12} 6 ${a*.12}h8l5 ${a*.14} 7-${a*1.14} 7 ${a*1.36} 5-${a*.36}h8l9-${a*.24} 9 ${a*.24}h11`;
const ecg=(x,y,a,n)=>Array.from({length:n},(_,i)=>beat(x+i*95,y,a)).join('');
const wave=(x,y,a,n,w)=>Array.from({length:n},(_,i)=>`M${x+i*w} ${y}c${w*.12} 0 ${w*.14}-${a} ${w*.28}-${a}s${w*.12} ${a*.55} ${w*.26} ${a*.6} ${w*.26} ${a*.4} ${w*.46} ${a*.4}`).join('');
const L={"bed": [-771.5, -439.2, 1673.8, 1049.2], "base": [-610.8, -467.7, 1549.2, 609.2], "heart": [-280.0, -312.3, 116.9, 117.7], "lung": [-364.6, -306.2, 243.8, 219.2], "skin": [-610.8, -467.7, 1549.2, 609.2]},sx=x=>870+.46*x,sy=y=>690+.46*y;
const img=(n,c='')=>{const [x,y,w,h]=L[n];return `<image class="${c}" href="${IMG}${n}.webp" x="${sx(x).toFixed(1)}" y="${sy(y).toFixed(1)}" width="${(w*.46).toFixed(1)}" height="${(h*.46).toFixed(1)}"/>`};
const scene=()=>`<svg class="rm-scene" viewBox="380 80 1085 944" preserveAspectRatio="xMidYMid slice" role="img" aria-label="An ICU room. A see-through patient lies in bed with the brain, lungs, heart, liver and bowel showing. Around the bed: a monitor, IV pumps, a ventilator and a crash cart.">
<defs><linearGradient id="rm-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3e6f1"/><stop offset="1" stop-color="#eef6fa"/></linearGradient><linearGradient id="rm-flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9cfdd"/><stop offset="1" stop-color="#dce9f1"/></linearGradient><linearGradient id="rm-met" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8fa6bd"/><stop offset=".45" stop-color="#dfe8f0"/><stop offset="1" stop-color="#7a92aa"/></linearGradient><linearGradient id="rm-dev" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d5e0ea"/></linearGradient><linearGradient id="rm-red" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e04343"/><stop offset="1" stop-color="#b32020"/></linearGradient><linearGradient id="rm-scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1c33"/><stop offset="1" stop-color="#03101f"/></linearGradient><radialGradient id="rm-shad"><stop offset="0" stop-color="#0b2545" stop-opacity=".32"/><stop offset="1" stop-color="#0b2545" stop-opacity="0"/></radialGradient><clipPath id="rm-mon"><rect x="700" y="124" width="176" height="184"/></clipPath><clipPath id="rm-vent"><rect x="402" y="452" width="92" height="74"/></clipPath></defs>
<rect x="-1400" y="-900" width="4600" height="1766" fill="url(#rm-wall)"/><rect x="-1400" y="866" width="4600" height="900" fill="url(#rm-flr)"/><path d="M-1400 866h4600" stroke="#9db6c8" stroke-width="3"/>
<g stroke="#fff" stroke-width="2" opacity=".55"><path d="M-1400 905h4600M-1400 962h4600M-1400 1050h4600"/>${Array.from({length:23},(_,i)=>`<path d="M${900+(i-11)*120} 866L${900+(i-11)*330} 1400"/>`).join('')}</g>
<g><rect x="600" y="334" width="640" height="40" rx="6" fill="url(#rm-dev)" stroke="#a9bccd" stroke-width="2"/><path d="M600 344h640" stroke="#7fc0e8" stroke-width="5"/>${[[628,'#2b8a3e'],[662,'#e8b800'],[696,'#5b7696']].map(([x,c])=>`<circle cx="${x}" cy="360" r="8" fill="${c}"/><circle cx="${x}" cy="360" r="3" fill="#fff"/>`).join('')}<g fill="#fff" stroke="#a9bccd" stroke-width="1.6"><rect x="1160" y="352" width="26" height="16" rx="3"/><rect x="1194" y="352" width="26" height="16" rx="3"/></g></g>
<ellipse cx="915" cy="972" rx="450" ry="40" fill="url(#rm-shad)"/><ellipse cx="446" cy="948" rx="90" ry="20" fill="url(#rm-shad)"/><ellipse cx="1400" cy="936" rx="100" ry="20" fill="url(#rm-shad)"/>
<g><rect x="816" y="316" width="20" height="30" fill="url(#rm-met)"/><rect x="684" y="108" width="284" height="214" rx="13" fill="#22384f"/><rect x="684" y="108" width="284" height="214" rx="13" fill="none" stroke="#5f7a94" stroke-width="2.5"/><rect x="694" y="118" width="264" height="194" rx="5" fill="url(#rm-scr)"/><path d="M694 166h264M694 214h264M694 262h264" stroke="#23405f" stroke-width="1"/>
<g clip-path="url(#rm-mon)" fill="none" stroke-width="2.6" stroke-linejoin="round"><path class="rm-trace" style="--d:-95px;--t:.83s" d="${ecg(690,152,30,4)}" stroke="#51e08a"/><path class="rm-trace" style="--d:-60px;--t:.83s" d="${wave(690,206,30,6,60)}" stroke="#ff6b6b"/><path class="rm-trace" style="--d:-60px;--t:.83s" d="${wave(690,252,24,6,60)}" stroke="#4dd0e1"/><path class="rm-trace" style="--d:-60px;--t:.83s" d="${wave(690,298,16,6,60)}" stroke="#e9eef5"/></g>
<g font-family="system-ui,sans-serif" text-anchor="end" font-weight="700"><text x="950" y="158" font-size="33" fill="#51e08a">72</text><text x="950" y="205" font-size="21" fill="#ff6b6b">118/70</text><text x="950" y="251" font-size="29" fill="#4dd0e1">98</text><text x="950" y="298" font-size="25" fill="#e9eef5">12</text></g><g font-family="system-ui,sans-serif" font-size="9.5" font-weight="700"><text x="884" y="132" fill="#51e08a">HR</text><text x="884" y="180" fill="#ff6b6b">ART</text><text x="884" y="228" fill="#4dd0e1">SpO₂</text><text x="884" y="276" fill="#e9eef5">ICP</text></g></g>
<g><rect x="1065" y="136" width="9" height="800" fill="url(#rm-met)"/><path d="M1000 150q70-22 140 0" stroke="#7a92aa" stroke-width="6" fill="none" stroke-linecap="round"/>
${[[994,'#a5d8ff','#d7edfb',.42],[1046,'#c22f2f','#c22f2f',1],[1098,'#ffe27a','#fdf6d8',.62]].map(([x,c,b,f],i)=>`<g><path d="M${x+22} 148v14" stroke="#7a92aa" stroke-width="3"/><path d="M${x} 170q0-8 8-8h28q8 0 8 8v58q0 12-12 14h-20q-12-2-12-14z" fill="${b}" stroke="#7a92aa" stroke-width="1.8"/><path d="M${x+2} ${240-72*f}h40V228q0 10-10 12h-20q-10-2-10-12z" fill="${c}"/><rect x="${x+8}" y="184" width="28" height="22" rx="2" fill="#fff" opacity=".92"/><path d="M${x+12} 191h20M${x+12} 198h13" stroke="#4a5b70" stroke-width="2"/><path d="M${x+6} 170v52" stroke="#fff" stroke-width="3" opacity=".6"/><rect x="${x+16}" y="248" width="12" height="26" rx="4" fill="#f3f9fd" stroke="#7a92aa" stroke-width="1.6"/><circle class="rm-drop" style="--y:16px;animation-delay:${i*.45}s" cx="${x+22}" cy="253" r="2.8" fill="${['#2f8fdc','#b32020','#d9a400'][i]}"/><path d="M${x+22} 274v28" stroke="${['#5aa9e6','#c22f2f','#d9a400'][i]}" stroke-width="2.4"/></g>`).join('')}
${[302,354,406].map((y,i)=>`<g><rect x="1004" y="${y}" width="130" height="46" rx="6" fill="url(#rm-dev)" stroke="#7a92aa" stroke-width="1.8"/><rect x="1012" y="${y+7}" width="70" height="32" rx="3" fill="url(#rm-scr)"/><path d="M1018 ${y+17}h${[44,30,52][i]}" stroke="${['#74c0fc','#ff8787','#ffe066'][i]}" stroke-width="4"/><path d="M1018 ${y+29}h26" stroke="#8fa6bd" stroke-width="3"/><circle class="rm-blink" style="animation-delay:${i*.4}s" cx="1094" cy="${y+14}" r="4" fill="#37b24d"/>${[0,1,2].map(k=>`<rect x="${1090+k*13}" y="${y+25}" width="10" height="10" rx="2.5" fill="#b9c9d8"/>`).join('')}</g>`).join('')}</g>
${img('bed')}
<path class="rm-flow" d="M1004 325C982,336 984.5,430 990,452S1010 520 950 575 926 590 906 602" stroke="#2f8fdc" stroke-width="3" fill="none"/><path class="rm-flow" d="M1004 377C988 390 990 440 996 452S1000 530 948 580" stroke="#c22f2f" stroke-width="3" fill="none"/>
${img('base')}<g class="rm-beat">${img('heart')}</g><g class="rm-air">${img('lung')}</g>
<path d="M700 511C688 517 680 526 684 536S708 556 726 567" stroke="#fff" stroke-width="6.5" fill="none" stroke-linecap="round" opacity=".9"/><path d="M700 511C688 517 680 526 684 536S708 556 726 567" stroke="#2f8fdc" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M688 488C678 500 674 520 684 540S752 572 808 581" stroke="#ffb300" stroke-width="3.4" fill="none" stroke-linecap="round"/>
${img('skin')}
<path d="M898 600l16 6" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M898 600l16 6" stroke="#2f8fdc" stroke-width="2.4" stroke-linecap="round"/>
<path d="M688 488c-4-16-10-34-30-38s-34 6-44 18" stroke="#ffb300" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M618 463l-9 11" stroke="#1565c0" stroke-width="7" stroke-linecap="round"/><path d="M693 506l16 9" stroke="#f3f9fd" stroke-width="9" stroke-linecap="round"/>
<g fill="none" stroke-linecap="round"><path d="M500 556C560 560 548 408 620 404S694 460 702 508" stroke="#7fb4dc" stroke-width="12"/><path d="M500 556C560 560 548 408 620 404S694 460 702 508" stroke="#dcedf8" stroke-width="9" stroke-dasharray="2.5 5" stroke-linecap="butt"/><path d="M500 580C578 588 574 432 632 428S690 470 702 508" stroke="#a9bccd" stroke-width="12"/><path d="M500 580C578 588 574 432 632 428S690 470 702 508" stroke="#f6fafd" stroke-width="9" stroke-dasharray="2.5 5" stroke-linecap="butt"/></g>
<path d="M906 646C930 664 926 690 940 712S1000 770 1004 818" stroke="#f0b400" stroke-width="3.6" fill="none"/><path d="M986 818h38v44q0 10-10 10h-18q-10 0-10-10z" fill="#fffbe6" stroke="#8fa6bd" stroke-width="2"/><path d="M988 844h34v18q0 8-8 8h-18q-8 0-8-8z" fill="#ffd43b"/><path d="M1012 828h8M1012 836h8M1012 844h8M1012 852h8" stroke="#4a5b70" stroke-width="1.6"/>
<g><rect x="436" y="650" width="20" height="270" fill="url(#rm-met)"/><path d="M392 926h108" stroke="#7a92aa" stroke-width="10" stroke-linecap="round"/><circle cx="398" cy="938" r="8" fill="#22384f"/><circle cx="494" cy="938" r="8" fill="#22384f"/><rect x="390" y="438" width="116" height="214" rx="11" fill="url(#rm-dev)" stroke="#7a92aa" stroke-width="2"/><rect x="398" y="447" width="100" height="84" rx="5" fill="url(#rm-scr)"/><path d="M402 526h92" stroke="#23405f" stroke-width="1"/><g clip-path="url(#rm-vent)"><path class="rm-trace" style="--d:-80px;--t:3.75s" d="${Array.from({length:4},(_,i)=>`M${392+i*80} 518c6 0 6-44 26-44s12 44 30 44h24`).join('')}" stroke="#ffd43b" stroke-width="2.6" fill="none"/></g><circle cx="418" cy="560" r="10" fill="#fff" stroke="#7a92aa" stroke-width="2"/><path d="M418 560v-7" stroke="#1565c0" stroke-width="3"/><circle cx="448" cy="560" r="10" fill="#fff" stroke="#7a92aa" stroke-width="2"/><path d="M448 560l6-5" stroke="#1565c0" stroke-width="3"/><circle cx="478" cy="560" r="7" fill="#37b24d"/><path d="M406 590h84M406 602h84M406 614h84M406 626h84" stroke="#b9c9d8" stroke-width="4" stroke-linecap="round"/><rect x="492" y="548" width="14" height="40" rx="4" fill="#5f7a94"/></g>
<g><rect x="1370" y="448" width="58" height="74" rx="7" fill="url(#rm-dev)" stroke="#7a92aa" stroke-width="2"/><path d="M1384 462v46" stroke="#22384f" stroke-width="9" stroke-linecap="round"/><g fill="#8fa6bd">${[0,1,2,3,4,5].map(i=>`<rect x="${1398+(i%2)*12}" y="${466+(i>>1)*13}" width="8" height="8" rx="2"/>`).join('')}</g><path d="M1384 508q-12 26 8 34t0 24" stroke="#5f7a94" stroke-width="3" fill="none"/>
<rect x="1368" y="580" width="86" height="60" rx="7" fill="#2b4058" stroke="#5f7a94" stroke-width="2"/><rect x="1375" y="587" width="50" height="34" rx="3" fill="url(#rm-scr)"/><path d="M1378 605q4-14 7 0t7-4 6 8 6-12 6 6 10 2" stroke="#51e08a" stroke-width="2" fill="none"/><circle cx="1440" cy="596" r="5" fill="#ffd43b"/><circle cx="1440" cy="612" r="5" fill="#ff8787"/><path d="M1376 630h48" stroke="#5f7a94" stroke-width="3"/>
<path d="M1336 640h132v14h-132z" fill="#8f1717"/><rect x="1340" y="650" width="124" height="262" rx="5" fill="url(#rm-red)"/>${[696,742,796,852].map(y=>`<path d="M1340 ${y}h124" stroke="#7f1414" stroke-width="2.4"/>`).join('')}${[670,716,766,822,880].map(y=>`<rect x="1380" y="${y}" width="44" height="6" rx="3" fill="#f3d6d6"/>`).join('')}<circle cx="1354" cy="924" r="9" fill="#22384f"/><circle cx="1450" cy="924" r="9" fill="#22384f"/></g>
</svg>`;

// ---- the camera, by stop: pin on the whole room, view (x, y, width, height), labels ----
// label: side, height on the stage, words, file name of the skill it opens (or ''), the spot it points to
const VIEW={
 assess:{p:[776,585],v:[560,430,420,300],t:[['l',.14,'Brain','neuro-check',632,522],['l',.62,'Lungs','lung-assessment',748,618],['r',.15,'Heart','heart-assessment',772,572],['r',.56,'Belly','abdominal-assessment',872,616]]},
 monitor:{p:[826,196],v:[606,70,440,290],t:[['l',.14,'Heart rhythm','ekg',716,152],['l',.45,'Arterial pressure','arterial-line-cvp',716,196],['l',.86,'Brain pressure','icp-evd-care',716,290],['r',.60,'Oxygen','',930,242]]},
 lines:{p:[1068,352],v:[935,110,266,420],t:[['l',.24,'Blood','blood-transfusion',1056,222],['r',.52,'Pump','drip-calculations',1130,352],['l',.72,'Shared tubing','iv-compatibility',996,452],['r',.14,'Bags','',1128,190]]},
 airway:{p:[446,560],v:[400,400,640,490],t:[['l',.72,'Ventilator','',446,640],['r',.12,'Breathing tube','suctioning-trach-care',700,500],['r',.37,'Feeding tube','ng-tube-feeding',786,578],['r',.66,'Urine catheter','foley-care',935,690]]},
 skin:{p:[1262,664],v:[1080,540,260,215],t:[['r',.16,'Heel in the air','skin-pressure-injury',1272,682],['l',.78,'Pillow under the calf','',1160,725]]},
 emergency:{p:[1400,760],v:[1300,430,230,470],t:[['l',.10,'Phone','sbar-handoff',1398,480],['r',.38,'Defibrillator','rapid-response',1420,612],['l',.60,'Drug drawers','',1370,740]]}};
const STOPS=SK.stops.filter(s=>VIEW[s.id]),N=STOPS.length;
const $=c=>root.querySelector('.rm-'+c),stage=$('stage'),lead=$('lead'),panel=root.querySelector('.rm-panel .rm-w'),H=lead.querySelector('h1')?'h2':'h3';
stage.innerHTML=scene()+'<svg class="rm-wires" aria-hidden="true"></svg>'+STOPS.map((s,i)=>`<button type="button" class="rm-pin" data-r="${i}" aria-label="${esc(s.title)}"><i>${i+1}</i><span>${esc(s.pin)}</span></button>`).join('')+'<div class="rm-tags"></div><button type="button" class="rm-out" data-r="-1" hidden>Whole room</button>';
const svg=$('scene'),wires=$('wires'),tagBox=$('tags'),out=$('out');
let stop=-1,cam=null,raf=0;
const wide=()=>innerWidth>=1000;
const home=()=>wide()?[-395,82,1880,940]:[378,84,1092,936];
const size=()=>[stage.clientWidth||390,stage.clientHeight||339];
const fit=r=>{const [W,H]=size(),a=W/H;let [x,y,w,h]=r;if(w/h<a){const n=h*a;x-=(n-w)/2;w=n}else{const n=w/a;y-=(n-h)/2;h=n}return[x,y,w,h]};
const setCam=c=>{cam=c;svg.setAttribute('viewBox',c.map(n=>n.toFixed(1)).join(' '))};
function fly(to,done){cancelAnimationFrame(raf);const from=cam||to,t0=performance.now();if(calm||!cam){setCam(to);return done()}
 const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/850)),e=k<.5?4*k*k*k:1-((-2*k+2)**3)/2;setCam(from.map((v,i)=>v+(to[i]-v)*e));if(k<1)raf=requestAnimationFrame(f);else done()};raf=requestAnimationFrame(f)}
function pins(){const c=fit(home());root.querySelectorAll('.rm-pin').forEach((e,i)=>{const p=VIEW[STOPS[i].id].p;e.style.left=(p[0]-c[0])/c[2]*100+'%';e.style.top=(p[1]-c[1])/c[3]*100+'%';
 const t=e.querySelector('span'),W=size()[0],x=(p[0]-c[0])/c[2]*W,h=t.offsetWidth/2+4;t.style.transform=`translateX(${Math.max(0,h-x)+Math.min(0,W-h-x)}px)`})} // keeps a label inside the picture
function tags(){
 tagBox.innerHTML=wires.innerHTML='';if(stop<0)return;const t=VIEW[STOPS[stop].id].t,[W,H]=size();
 tagBox.innerHTML=t.map(([side,y,words,k],i)=>{const a=`class="rm-tag rm-${side}" style="top:${y*100}%;animation-delay:${i*.12}s"`,s=BY[k];return s?`<a ${a} href="${BASE+esc(s.href)}"${AWAY}>${words}<small>${esc(s.title)}</small></a>`:`<div ${a}>${words}</div>`}).join('');
 wires.setAttribute('viewBox',`0 0 ${W} ${H}`);
 wires.innerHTML=t.map(([side,y,,,tx,ty],i)=>{const e=tagBox.children[i],x1=side==='l'?e.offsetLeft+e.offsetWidth:e.offsetLeft,x2=(tx-cam[0])/cam[2]*W,y2=(ty-cam[1])/cam[3]*H,d=`M${x1} ${y*H}L${x2} ${y2}`;return `<path d="${d}" stroke="#fff" stroke-width="5"/><path d="${d}" stroke="#0b2545" stroke-width="2"/><circle cx="${x2}" cy="${y2}" r="6" fill="#ffd43b" stroke="#0b2545" stroke-width="2.5"/>`}).join('')}
const more=root.dataset.more?`<a class="rm-link" href="${esc(root.dataset.more)}">See all skills and practice labs</a>`:'';
function show(){
 const s=STOPS[stop];
 panel.innerHTML=(s?`<div class="rm-two" style="--c:${s.color}"><div><${H}><i>${stop+1}</i>${esc(s.title)}</${H}><p class="rm-key">${esc(s.lead)}</p><ul class="rm-look">${s.notice.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><div class="rm-list">${skills(SK.stops.indexOf(s)).map(k=>card(k,s.color)).join('')}</div><div class="rm-row"><button type="button" class="rm-go" data-r="${stop<N-1?stop+1:-1}">${stop<N-1?'Next: '+esc(STOPS[stop+1].title):'Back to the whole room'}</button>${stop<N-1?'<button type="button" class="rm-ghost" data-r="-1">Whole room</button>':''}</div></div></div>`
 :`<${H}>${['','One','Two','Three','Four','Five','Six','Seven','Eight'][N]||N} stops in the room</${H}><div class="rm-stops">${STOPS.map((x,i)=>`<button type="button" data-r="${i}" style="--c:${x.color}"><i>${i+1}</i><span>${esc(x.title)}<small>${skills(SK.stops.indexOf(x)).length} skills</small></span></button>`).join('')}</div><div class="rm-row">${more}</div>`);
 root.dispatchEvent(new CustomEvent('room:stop',{bubbles:true,detail:s?s.id:null}))}
function visit(i,scroll){
 stop=i;stage.classList.toggle('rm-zoomed',i>=0);lead.classList.toggle('rm-off',i>=0);out.hidden=i<0;tagBox.innerHTML=wires.innerHTML='';
 fly(fit(i<0?home():VIEW[STOPS[i].id].v),tags);show();
 if(scroll){const bar=document.querySelector('header'),y=stage.getBoundingClientRect().top+scrollY-(bar?bar.offsetHeight:0);scrollTo({top:y,behavior:calm?'auto':'smooth'})}}
root.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b)visit(+b.dataset.r,true)});
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&stop>=0)visit(-1)});
let last=innerWidth;addEventListener('resize',()=>{if(innerWidth===last)return;last=innerWidth;pins();cam=null;fly(fit(stop<0?home():VIEW[STOPS[stop].id].v),tags)});
window.SkillRoom={open:id=>{const i=STOPS.findIndex(s=>s.id===id);visit(i,true)}};
pins();visit(-1);
})();
