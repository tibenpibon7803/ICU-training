#!/usr/bin/env node
/* Builds the separate skills website from this repository: the same room (assets/room) and the same skill list
 * (window.CURRICULUM.skills in assets/site/curriculum.js). Lessons are linked, not copied.
 *   node tools/skills-site/build.js <output folder>
 * After adding a skill to curriculum.js, run it again and upload the folder.
 * SITE.origin stays empty until the site has its own address: until then the pages ask search engines to stay away. */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const SITE={
 name:'Nurse Skills Room',
 origin:'',                              // for example 'https://example.org' (no slash at the end)
 links:'https://icutraining.org/',       // where the lessons live
 desc:'Learn nursing skills at the bedside. Tap a stop in the room, see what is going on inside the body, then practice the skill. Free for nurses.'
};
const HERE=__dirname,ROOT=path.join(HERE,'..','..'),OUT=process.argv[2]&&path.resolve(process.argv[2]);
if(!OUT){console.error('Usage: node tools/skills-site/build.js <output folder>');process.exit(1)}
const read=f=>fs.readFileSync(f,'utf8'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const box={window:{}};vm.runInNewContext(read(path.join(ROOT,'assets/site/curriculum.js')),box);
const {stops,lessons}=box.window.CURRICULUM.skills;
const lost=lessons.filter(s=>!stops.some(x=>x.id===s.stop));
if(lost.length){console.error('No stop for: '+lost.map(s=>s.title).join(', '));process.exit(1)}
// only the icons in use, taken from site.js
const site=read(path.join(ROOT,'assets/site/site.js')),P=vm.runInNewContext('('+site.match(/var P = (\{[\s\S]*?\n  \});/)[1]+')');
const icons={};lessons.forEach(s=>{if(!P[s.icon]){console.error('No icon "'+s.icon+'" for '+s.title);process.exit(1)}icons[s.icon]=P[s.icon]});
const data='/* Made by tools/skills-site/build.js. Do not edit here: change assets/site/curriculum.js and build again. */\n'
 +'window.CURRICULUM='+JSON.stringify({skills:{stops,lessons}})+';\n'
 +'(function(P){window.ICU={base:"",icon:function(n){return \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">\'+(P[n]||"")+"</svg>"}}})('+JSON.stringify(icons)+');\n';
const list=stops.map(s=>`<div style="--c:${s.color}"><h3>${esc(s.title)}</h3>${lessons.filter(k=>k.stop===s.id).map(k=>`<a href="${esc(SITE.links+k.href)}" target="_blank" rel="noopener">${esc(k.title)}</a>`).join('')}</div>`).join('');
const head=SITE.origin?`<link rel="canonical" href="${SITE.origin}/">\n  <meta property="og:title" content="${esc(SITE.name)}">\n  <meta property="og:description" content="${esc(SITE.desc)}">\n  <meta property="og:url" content="${SITE.origin}/">`:'<meta name="robots" content="noindex">';
const fill={name:esc(SITE.name),desc:esc(SITE.desc),links:esc(SITE.links),head,count:lessons.length,list};
fs.mkdirSync(path.join(OUT,'assets/room/img'),{recursive:true});
const put=(f,s)=>fs.writeFileSync(path.join(OUT,f),s),copy=(a,b)=>fs.copyFileSync(path.join(ROOT,a),path.join(OUT,b||a));
put('index.html',read(path.join(HERE,'index.html')).replace(/\{\{(\w+)\}\}/g,(m,k)=>fill[k]));
put('assets/skills.js',data);put('assets/page.css',read(path.join(HERE,'page.css')));put('assets/page.js',read(path.join(HERE,'page.js')));
['room.js','room.css','CREDITS.txt'].forEach(f=>copy('assets/room/'+f));
fs.readdirSync(path.join(ROOT,'assets/room/img')).forEach(f=>copy('assets/room/img/'+f));
copy('favicon.ico');
console.log(lessons.length+' skills, '+stops.length+' stops -> '+OUT);
