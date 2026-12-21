"use strict";
const C=window.Core;let lang=localStorage.getItem("cinnamon-lang")||"en";let tab=0;
const T={
en:{sub:"Daruchini in Bangladesh: which cinnamon is in your kitchen, how much is sensible, and how to keep it fragrant — offline, bilingual, honest about the health claims.",
tabs:["Guide","Types","Identify","Tools","Log","Quiz"],honest:"Honest numbers",
honestBody:"Bangladesh's cinnamon is overwhelmingly imported cassia; import-share figures are market-report estimates, not official statistics. Coumarin contents vary by batch — the checker uses labelled typical ranges against EFSA's TDI and is not medical advice. Cinnamon is a spice, not a diabetes treatment.",
search:"Search name, species, origin…",all:"All",true:"True",cassia:"Cassia",leaf:"Leaf cousin",empty:"Nothing matches — try another search.",
identifyTitle:"Which stick do you have?",identifyHint:"Tap every clue that fits your stick, then check.",
check:"Identify",needClue:"Pick at least one clue.",best:"Most likely",margin:"lead over next",
coumTitle:"Coumarin budget checker",weight:"Body weight (kg)",grams:"Cinnamon per day (grams)",type:"Type",
calc:"Check",convTitle:"Kitchen converter",sticks:"Medium sticks",convert:"Convert",
within:"Within the EFSA daily budget on these estimates.",over:"Over the EFSA daily budget on these estimates — use less, or switch to Ceylon for daily use.",
borderline:"Borderline: the estimate range straddles the budget.",tdi:"EFSA budget",intake:"Estimated coumarin",maxg:"Approx. max at this type",
errWeight:"Enter a weight between 20 and 250 kg.",errGrams:"Enter grams per day between 0 and 50.",errSticks:"Enter 1–100 sticks.",
stickEq:"stick(s) ≈",ground:"ground",storage:"Storage & freshness",
logTitle:"My spice log",place:"Where bought / seen (bazaar, shop, home)",date:"Date",note:"Note (optional)",add:"Add entry",
export:"Export JSON",import:"Import JSON",del:"Delete",logEmpty:"No entries yet. Log a stick you bought or identified.",
errLog:"Check the entry: type, place (max 80 chars) and a valid past date are required.",
quizTitle:"Quiz",score:"Score",restart:"Restart",correct:"Correct!",wrong:"Not quite — the highlighted answer is right."},
bn:{sub:"বাংলাদেশে দারুচিনি: আপনার রান্নাঘরে কোন দারুচিনি, কতটুকু যুক্তিসংগত, আর কীভাবে ঘ্রাণ ধরে রাখবেন — অফলাইন, দ্বিভাষিক, স্বাস্থ্য-দাবিতে সৎ।",
tabs:["গাইড","ধরন","শনাক্ত","টুলস","লগ","কুইজ"],honest:"সৎ সংখ্যা",
honestBody:"বাংলাদেশের দারুচিনি প্রায় পুরোটাই আমদানি করা ক্যাসিয়া; আমদানির হার বাজার-প্রতিবেদনের অনুমান, সরকারি পরিসংখ্যান নয়। কুমারিনের পরিমাণ ব্যাচভেদে বদলায় — চেকার EFSA-র সীমার বিপরীতে চিহ্নিত সাধারণ পরিসর ব্যবহার করে, এটি চিকিৎসা-পরামর্শ নয়। দারুচিনি মশলা, ডায়াবেটিসের চিকিৎসা নয়।",
search:"নাম, প্রজাতি, উৎস খুঁজুন…",all:"সব",true:"আসল",cassia:"ক্যাসিয়া",leaf:"পাতার আত্মীয়",empty:"কিছু মিলল না — অন্য খোঁজ চেষ্টা করুন।",
identifyTitle:"আপনার কাঠি কোনটা?",identifyHint:"আপনার কাঠির সঙ্গে মেলে এমন সব লক্ষণ ট্যাপ করে চেক করুন।",
check:"শনাক্ত করুন",needClue:"অন্তত একটি লক্ষণ বাছুন।",best:"সবচেয়ে সম্ভাব্য",margin:"পরেরটির চেয়ে এগিয়ে",
coumTitle:"কুমারিন বাজেট চেকার",weight:"শরীরের ওজন (কেজি)",grams:"রোজ দারুচিনি (গ্রাম)",type:"ধরন",
calc:"চেক করুন",convTitle:"রান্নাঘরের রূপান্তর",sticks:"মাঝারি কাঠি",convert:"রূপান্তর",
within:"এই অনুমানে EFSA-র দৈনিক বাজেটের মধ্যে।",over:"এই অনুমানে EFSA-র দৈনিক বাজেটের বেশি — কম ব্যবহার করুন, বা রোজকার জন্য সিলনে যান।",
borderline:"সীমান্তবর্তী: অনুমানের পরিসর বাজেটের দুই পাশে।",tdi:"EFSA বাজেট",intake:"আনুমানিক কুমারিন",maxg:"এই ধরনে আনুমানিক সর্বোচ্চ",
errWeight:"২০ থেকে ২৫০ কেজির মধ্যে ওজন দিন।",errGrams:"রোজ ০ থেকে ৫০ গ্রামের মধ্যে দিন।",errSticks:"১–১০০টি কাঠি দিন।",
stickEq:"কাঠি ≈",ground:"গুঁড়ো",storage:"সংরক্ষণ ও সতেজতা",
logTitle:"আমার মশলার লগ",place:"কোথায় কিনেছেন / দেখেছেন (বাজার, দোকান, বাড়ি)",date:"তারিখ",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",
export:"JSON রপ্তানি",import:"JSON আমদানি",del:"মুছুন",logEmpty:"এখনো কোনো এন্ট্রি নেই। কেনা বা শনাক্ত করা কাঠি লগ করুন।",
errLog:"এন্ট্রি যাচাই করুন: ধরন, জায়গা (সর্বোচ্চ ৮০ অক্ষর) ও বৈধ অতীত তারিখ দরকার।",
quizTitle:"কুইজ",score:"স্কোর",restart:"আবার শুরু",correct:"সঠিক!",wrong:"ঠিক হলো না — চিহ্নিত উত্তরটাই সঠিক।"}};
const $=id=>document.getElementById(id);const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=n=>lang==="bn"?C.bnDigits(n):String(n);
function render(){
 const t=T[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("sub").textContent=t.sub;$("lang").textContent=lang==="bn"?"English":"বাংলা";
 $("tabs").innerHTML=t.tabs.map((x,i)=>`<button type="button" class="${i===tab?"on":""}" data-tab="${i}">${x}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
 [guide,types,identify,tools,log,quiz][tab]();
}
function guide(){const t=T[lang];
 $("main").innerHTML=`<div class="grid">${C.FACTS.map(f=>`<article class="card"><h3>${esc(f[lang][0])}</h3><p>${esc(f[lang][1])}</p><p class="src">${esc(f.src)}</p></article>`).join("")}</div>
 <section class="safety"><h2>${t.honest}</h2><p>${t.honestBody}</p></section>
 <h2>${t.storage}</h2><div class="grid">${C.STORAGE.map(s=>`<article class="card"><h3>${esc(s[lang][0])}</h3><p>${esc(s[lang][1])}</p></article>`).join("")}</div>`;}
function types(){const t=T[lang];
 $("main").innerHTML=`<div class="row"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}">
 ${["all","true","cassia","leaf"].map(g=>`<button type="button" data-g="${g}" class="${g==="all"?"on":""}">${t[g]}</button>`).join("")}</div><div id="list"></div>`;
 let group="all";const draw=()=>{const hits=C.searchTypes(C.TYPES,$("q").value,group);
  $("list").innerHTML=hits.length?`<div class="grid">${hits.map(x=>`<article class="card"><h3>${esc(x[lang].name)}</h3><p class="sci">${esc(x.sci)}</p><p><strong>${esc(x[lang].where)}</strong></p><p>${esc(x[lang].note)}</p></article>`).join("")}</div>`:`<p>${t.empty}</p>`;};
 $("q").oninput=draw;document.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{group=b.dataset.g;document.querySelectorAll("[data-g]").forEach(x=>x.classList.toggle("on",x===b));draw();});draw();}
function identify(){const t=T[lang];const picked=new Set();
 $("main").innerHTML=`<section class="panel"><h2>${t.identifyTitle}</h2><p>${t.identifyHint}</p>
 <div class="clues">${C.CLUES.map(c=>`<button type="button" data-clue="${c.id}">${esc(c[lang])}</button>`).join("")}</div>
 <button type="button" id="go">${t.check}</button><div id="out" aria-live="polite"></div></section>`;
 document.querySelectorAll("[data-clue]").forEach(b=>b.onclick=()=>{const id=b.dataset.clue;picked.has(id)?picked.delete(id):picked.add(id);b.classList.toggle("on");});
 $("go").onclick=()=>{const r=C.identify([...picked]);
  if(r.error){$("out").innerHTML=`<p class="err">${t.needClue}</p>`;return;}
  const best=C.TYPES.find(x=>x.id===r.best);
  $("out").innerHTML=`<p class="result">${t.best}: <strong>${esc(best[lang].name)}</strong> <span class="sci">${esc(best.sci)}</span> (${t.margin}: ${num(r.margin)})</p>
  <table><tr><th>${t.type}</th><th>Score</th></tr>${r.ranked.map(x=>`<tr><td>${esc(C.TYPES.find(y=>y.id===x.id)[lang].name)}</td><td>${num(x.score)}</td></tr>`).join("")}</table>`;};}
function tools(){const t=T[lang];
 $("main").innerHTML=`<section class="panel"><h2>${t.coumTitle}</h2>
 <label>${t.weight}<input id="w" type="number" min="20" max="250" value="60"></label>
 <label>${t.grams}<input id="g" type="number" min="0" max="50" step="0.5" value="2"></label>
 <label>${t.type}<select id="ty">${C.TYPES.filter(x=>x.group!=="leaf").map(x=>`<option value="${x.id}">${esc(x[lang].name)}</option>`).join("")}</select></label>
 <div class="row"><button type="button" id="calc">${t.calc}</button></div><div id="out" aria-live="polite"></div></section>
 <section class="panel"><h2>${t.convTitle}</h2><label>${t.sticks}<input id="st" type="number" min="1" max="100" value="1"></label>
 <div class="row"><button type="button" id="conv">${t.convert}</button></div><div id="cout" aria-live="polite"></div></section>`;
 $("calc").onclick=()=>{const r=C.coumarinCheck(+$("w").value,+$("g").value,$("ty").value);
  if(r.error){$("out").innerHTML=`<p class="err">${r.error==="weight"?t.errWeight:t.errGrams}</p>`;return;}
  $("out").innerHTML=`<p class="result">${t[r.verdict]}</p><p>${t.tdi}: ${num(r.tdi)} mg · ${t.intake}: ${num(r.low)}–${num(r.high)} mg · ${t.maxg}: ${num(r.maxGrams)} g</p>`;};
 $("conv").onclick=()=>{const r=C.convert(+$("st").value);
  if(r.error){$("cout").innerHTML=`<p class="err">${t.errSticks}</p>`;return;}
  $("cout").innerHTML=`<p class="result">${num($("st").value)} ${t.stickEq} ${num(r.grams)} g ≈ ${num(r.tsp)} tsp / ${num(r.tbsp)} tbsp ${t.ground}</p>`;};}
function getLog(){try{return JSON.parse(localStorage.getItem("cinnamon-log")||"[]");}catch{return[];}}
function log(){const t=T[lang];
 $("main").innerHTML=`<section class="panel"><h2>${t.logTitle}</h2>
 <label>${t.type}<select id="ty">${C.TYPES.map(x=>`<option value="${x.id}">${esc(x[lang].name)}</option>`).join("")}</select></label>
 <label>${t.place}<input id="pl" maxlength="80"></label>
 <label>${t.date}<input id="dt" type="date"></label>
 <label>${t.note}<input id="nt" maxlength="200"></label>
 <div class="row"><button type="button" id="add">${t.add}</button><button type="button" id="exp">${t.export}</button>
 <label style="margin:0"><button type="button" id="impBtn">${t.import}</button><input id="imp" type="file" accept=".json" hidden></label></div>
 <div id="msg" aria-live="polite"></div><div id="entries"></div></section>`;
 const draw=()=>{const rows=getLog();
  $("entries").innerHTML=rows.length?rows.map((e,i)=>`<div class="row"><span><strong>${esc(C.TYPES.find(x=>x.id===e.type)[lang].name)}</strong> · ${esc(e.place)} · ${num(e.date)}${e.note?" · "+esc(e.note):""}</span><button type="button" data-del="${i}">${t.del}</button></div>`).join(""):`<p>${t.logEmpty}</p>`;
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const r=getLog();r.splice(+b.dataset.del,1);localStorage.setItem("cinnamon-log",JSON.stringify(r));draw();});};
 $("add").onclick=()=>{const e={type:$("ty").value,place:$("pl").value.trim(),date:$("dt").value,note:$("nt").value.trim()};
  if(C.validateLog(e)){$("msg").innerHTML=`<p class="err">${t.errLog}</p>`;return;}
  const r=getLog();r.unshift(e);localStorage.setItem("cinnamon-log",JSON.stringify(r));$("msg").innerHTML="";draw();};
 $("exp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(getLog(),null,2)],{type:"application/json"}));a.download="cinnamon-bd-log.json";a.click();};
 $("impBtn").onclick=()=>$("imp").click();
 $("imp").onchange=async()=>{try{const data=JSON.parse(await $("imp").files[0].text());
   if(!Array.isArray(data)||data.some(e=>C.validateLog(e)))throw 0;
   localStorage.setItem("cinnamon-log",JSON.stringify(data));draw();
  }catch{$("msg").innerHTML=`<p class="err">${t.errLog}</p>`;}};
 draw();}
let quizState=null;
function quiz(){const t=T[lang];if(!quizState)quizState={i:0,score:0,answered:false};
 const s=quizState;
 if(s.i>=C.QUIZ.length){$("main").innerHTML=`<section class="panel"><h2>${t.quizTitle}</h2><p class="result">${t.score}: ${num(s.score)}/${num(C.QUIZ.length)}</p><button type="button" id="re">${t.restart}</button></section>`;
  $("re").onclick=()=>{quizState=null;quiz();};return;}
 const q=C.QUIZ[s.i];
 $("main").innerHTML=`<section class="panel"><h2>${t.quizTitle} ${num(s.i+1)}/${num(C.QUIZ.length)}</h2><p class="result">${esc(q.q[lang])}</p>
 <div class="clues">${q.opts.map((o,i)=>`<button type="button" data-o="${i}">${esc(o[lang])}</button>`).join("")}</div><div id="msg" aria-live="polite"></div></section>`;
 document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(s.answered)return;s.answered=true;
  const ok=+b.dataset.o===q.ans;if(ok)s.score++;
  document.querySelectorAll("[data-o]").forEach(x=>{if(+x.dataset.o===q.ans)x.classList.add("on");x.disabled=true;});
  $("msg").innerHTML=`<p class="result">${ok?t.correct:t.wrong} ${t.score}: ${num(s.score)}</p><button type="button" id="next">→</button>`;
  $("next").onclick=()=>{s.i++;s.answered=false;quiz();};});}
$("lang").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("cinnamon-lang",lang);render();};
render();
