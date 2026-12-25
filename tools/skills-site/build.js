#!/usr/bin/env node
/* Builds the separate skills website from this repository: the same room (assets/room) and the same skill list
 * (window.CURRICULUM.skills in assets/site/curriculum.js). Lessons are linked, not copied.
 *   node tools/skills-site/build.js <output folder>
 * After adding a skill to curriculum.js, run it again and upload the folder.
 *   node tools/skills-site/build.js --inside
 * Builds the copy that is online now, icutraining.org/nurse-skills-room/. It uses this site's own room files and skill
 * list, so a new skill shows up there by itself; run it again after changing a file in tools/skills-site/ or the ?v= tag.
 * SITE.origin stays empty until the site has its own address: until then the pages ask search engines to stay away. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const SITE={
 name:'Nurse Skills Room',
 origin:'',                              // for example 'https://example.org' (no slash at the end)
 links:'https://icutraining.org/',       // where the lessons live
 desc:'Learn nursing skills at the bedside. Tap a stop in the room, see what is going on inside the body, then practice the skill. Free for nurses.'
};
const HERE=__dirname,ROOT=path.join(HERE,'..','..'),IN=process.argv[2]==='--inside',OUT=IN?path.join(ROOT,'nurse-skills-room'):process.argv[2]&&path.resolve(process.argv[2]);
if(IN){SITE.links='../';SITE.origin=''}
if(!OUT){console.error('Usage: node tools/skills-site/build.js <output folder> | --inside');process.exit(1)}
const read=f=>fs.readFileSync(f,'utf8'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const box={window:{}};vm.runInNewContext(read(path.join(ROOT,'assets/site/curriculum.js')),box);
const {stops,lessons}=box.window.CURRICULUM.skills;
const lost=lessons.filter(s=>!stops.some(x=>x.id===s.stop));
if(lost.length){console.error('No stop for: '+lost.map(s=>s.title).join(', '));process.exit(1)}
// only the icons in use, taken from site.js
const site=read(path.join(ROOT,'assets/site/site.js')),P=vm.runInNewContext('('+site.match(/var P = (\{[\s\S]*?\n  \});/)[1]+')');
const icons={};lessons.forEach(s=>{if(!P[s.icon]){console.error('No icon "'+s.icon+'" for '+s.title);process.exit(1)}icons[s.icon]=P[s.icon]});
const shim=set=>'(function(P){window.ICU={base:"",icon:function(n){return \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\'+(P[n]||"")+"</svg>"}}})('+JSON.stringify(set)+');\n';
const data='/* Made by tools/skills-site/build.js. Do not edit here: change assets/site/curriculum.js and build again. */\n'
 +'window.CURRICULUM='+JSON.stringify({skills:{stops,lessons}})+';\n'
 +shim(icons);
const list=stops.map(s=>`<div style="--c:${s.color}"><h3>${esc(s.title)}</h3>${lessons.filter(k=>k.stop===s.id).map(k=>`<a href="${esc(SITE.links+k.href)}" target="_blank" rel="noopener">${esc(k.title)}</a>`).join('')}</div>`).join('');
const head=SITE.origin?`<link rel="canonical" href="${SITE.origin}/">\n  <meta property="og:title" content="${esc(SITE.name)}">\n  <meta property="og:description" content="${esc(SITE.desc)}">\n  <meta property="og:url" content="${SITE.origin}/">`:'<meta name="robots" content="noindex">';
const fill={name:esc(SITE.name),desc:esc(SITE.desc),links:esc(SITE.links),head,count:lessons.length,list};
const put=(f,s)=>fs.writeFileSync(path.join(OUT,f),s),copy=(a,b)=>fs.copyFileSync(path.join(ROOT,a),path.join(OUT,b||a));
const page=read(path.join(HERE,'index.html')).replace(/\{\{(\w+)\}\}/g,(m,k)=>fill[k]);
if(IN){
 const v=(read(path.join(ROOT,'index.html')).match(/\?v=(\w+)/)||['',''])[0],gc=(site.match(/dflt\('goatcounter', '(\w+)'\)/)||[])[1];
 const swap=[['href="favicon.ico"','href="../favicon.ico"'],['assets/room/room.css','../assets/room/room.css'+v],['assets/page.css','page.css'+v],
  ['<script src="assets/skills.js"></script>','<script src="../assets/site/curriculum.js'+v+'"></script>\n  <script src="icons.js'+v+'"></script>'],
  ['src="assets/room/room.js"','src="../assets/room/room.js'+v+'"'],
  ['<script src="assets/page.js"></script>','<script src="page.js'+v+'"></script>'+(gc?'\n  <script async src="https://gc.zgo.at/count.js" data-goatcounter="https://'+gc+'.goatcounter.com/count"></script>':'')],
  ['The new picture has the same license.</p>','The new picture has the same license. <a href="../legal.html">Legal and credits</a>.</p>'],
  ['<a href="../">ICU Training</a>','<a href="../index.html">ICU Training</a>']];
 fs.mkdirSync(OUT,{recursive:true});
 put('index.html',swap.reduce((h,[a,b])=>{if(!h.includes(a)){console.error('Not found: '+a);process.exit(1)}return h.replace(a,()=>b)},page));
 put('icons.js','/* Made by tools/skills-site/build.js --inside. */\n'+shim(P));put('page.css',read(path.join(HERE,'page.css')));put('page.js',read(path.join(HERE,'page.js')));
 console.log(lessons.length+' skills, '+stops.length+' stops -> '+OUT);process.exit(0);
}
fs.mkdirSync(path.join(OUT,'assets/room/img'),{recursive:true});
put('index.html',page);
put('assets/skills.js',data);put('assets/page.css',read(path.join(HERE,'page.css')));put('assets/page.js',read(path.join(HERE,'page.js')));
['room.js','room.css','CREDITS.txt'].forEach(f=>copy('assets/room/'+f));
fs.readdirSync(path.join(ROOT,'assets/room/img')).forEach(f=>copy('assets/room/img/'+f));
copy('favicon.ico');
console.log(lessons.length+' skills, '+stops.length+' stops -> '+OUT);
