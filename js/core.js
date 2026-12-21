"use strict";
/* Cinnamon BD core — pure data + logic, shared by browser and Node tests. */
const FACTS=[
{en:["Bark, not fruit","Daruchini is the dried inner bark of Cinnamomum trees, peeled, curled into quills as it dries, or ground to powder."],bn:["ফল নয়, ছাল","দারুচিনি হলো Cinnamomum গাছের শুকনো ভেতরের ছাল — ছাড়িয়ে শুকালে গুটিয়ে কাঠি হয়, বা গুঁড়ো করা হয়।"],src:"General botany references"},
{en:["Mostly imported","Bangladesh does not grow cinnamon at commercial scale; supply is overwhelmingly imported, mainly cassia types from Vietnam, Indonesia and China, with Ceylon cinnamon from Sri Lanka."],bn:["বেশিরভাগই আমদানি","বাংলাদেশে বাণিজ্যিক মাত্রায় দারুচিনি চাষ হয় না; সরবরাহের প্রায় পুরোটাই আমদানি — মূলত ভিয়েতনাম, ইন্দোনেশিয়া ও চীনের ক্যাসিয়া, আর শ্রীলঙ্কার সিলন দারুচিনি।"],src:"IndexBox Bangladesh cinnamon market report 2026 (estimate, labelled)"},
{en:["Two families in one name","'Cinnamon' covers true Ceylon cinnamon (Cinnamomum verum, thin papery layers, mild) and cassia types (thicker, darker, stronger). Most Bangladeshi bazaar sticks are cassia."],bn:["এক নামে দুই পরিবার","‘দারুচিনি’ বলতে বোঝায় আসল সিলন দারুচিনি (Cinnamomum verum, পাতলা কাগজের মতো স্তর, হালকা স্বাদ) আর ক্যাসিয়া ধরন (মোটা, গাঢ়, ঝাঁঝালো)। বাংলাদেশের বাজারের বেশিরভাগ কাঠিই ক্যাসিয়া।"],src:"Species references; BD market guides"},
{en:["Coumarin is the difference","Cassia carries far more coumarin than Ceylon. EFSA's tolerable daily intake is 0.1 mg coumarin per kg body weight per day; large regular cassia doses can stress the liver."],bn:["পার্থক্যটা কুমারিনে","ক্যাসিয়ায় সিলনের তুলনায় অনেক বেশি কুমারিন থাকে। EFSA-র সহনীয় দৈনিক মাত্রা প্রতি কেজি ওজনে ০.১ মিলিগ্রাম; নিয়মিত বেশি ক্যাসিয়া যকৃতের ওপর চাপ ফেলতে পারে।"],src:"EFSA coumarin TDI"},
{en:["Kitchen first","In Bangladeshi cooking a stick goes into biryani, pulao, curry and dal; a pinch of powder into tea, sweets and garam masala. As a spice in food amounts, it is a pleasure, not a treatment."],bn:["আগে রান্নাঘর","বাংলাদেশি রান্নায় বিরিয়ানি, পোলাও, তরকারি ও ডালে কাঠি পড়ে; চা, মিষ্টি ও গরম মশলায় এক চিমটি গুঁড়ো। খাবারের মাত্রায় এটি মশলা — চিকিৎসা নয়।"],src:"BD culinary practice"},
{en:["Blood-sugar claims, honestly","Trials of cinnamon for blood sugar show small, inconsistent effects and mostly used cassia without naming the type. It is not a proven diabetes treatment; never replace medicine with it."],bn:["রক্তে শর্করার দাবি, সত্যটা","রক্তে শর্করায় দারুচিনির পরীক্ষায় ফল ছোট ও অসঙ্গত, আর বেশিরভাগেই ধরন না জানিয়ে ক্যাসিয়া ব্যবহার হয়েছে। এটি প্রমাণিত ডায়াবেটিস চিকিৎসা নয়; ওষুধের বদলে কখনো নয়।"],src:"Umbrella review of meta-analyses, 2023"},
{en:["Its leaf cousin","Tejpata (Indian bay leaf, Cinnamomum tamala) is cinnamon's close relative and grows in Bangladesh — same genus, different spice: leaf, not bark."],bn:["পাতার আত্মীয়","তেজপাতা (Cinnamomum tamala) দারুচিনির ঘনিষ্ঠ আত্মীয় এবং বাংলাদেশে জন্মে — একই গণ, আলাদা মশলা: ছাল নয়, পাতা।"],src:"Botanical references"},
{en:["Storage","Whole quills keep aroma far longer than powder. Store airtight, dark and dry; ground cinnamon fades within months, sticks last a year or more."],bn:["সংরক্ষণ","গুঁড়োর চেয়ে গোটা কাঠিতে ঘ্রাণ অনেক বেশি দিন থাকে। বাতাসরোধী, অন্ধকার ও শুকনো জায়গায় রাখুন; গুঁড়ো কয়েক মাসেই ম্লান হয়, কাঠি বছরখানেক থাকে।"],src:"Standard spice-storage guidance"}];
const TYPES=[
{id:"ceylon",group:"true",sci:"Cinnamomum verum",en:{name:"Ceylon — true cinnamon",where:"Sri Lanka (native); premium import in BD",note:"Thin, papery, many-layered quill that crumbles easily; mild, sweet, citrusy. Only trace coumarin — the safer pick for daily use."},bn:{name:"সিলন — আসল দারুচিনি",where:"শ্রীলঙ্কা (আদি নিবাস); বাংলাদেশে প্রিমিয়াম আমদানি",note:"পাতলা, কাগজের মতো বহুস্তর কাঠি, সহজে ভাঙে; হালকা, মিষ্টি, লেবুঘ্রাণ। কুমারিন প্রায় নেই বললেই চলে — রোজকার ব্যবহারে নিরাপদ পছন্দ।"}},
{id:"cassia",group:"cassia",sci:"Cinnamomum cassia",en:{name:"Cassia — bazaar daruchini",where:"China & Southeast Asia; the common BD stick",note:"Thick, hard, single-layer bark, dark reddish-brown, strong and pungent. High coumarin — enjoy as a spice, not by the spoonful daily."},bn:{name:"ক্যাসিয়া — বাজারের দারুচিনি",where:"চীন ও দক্ষিণ-পূর্ব এশিয়া; বাংলাদেশের সাধারণ কাঠি",note:"মোটা, শক্ত, একস্তর ছাল, গাঢ় লালচে-বাদামি, ঝাঁঝালো। কুমারিন বেশি — মশলা হিসেবে উপভোগ করুন, রোজ চামচে চামচে নয়।"}},
{id:"saigon",group:"cassia",sci:"Cinnamomum loureiroi",en:{name:"Saigon cinnamon",where:"Vietnam",note:"The most intense cassia: very aromatic, sweet-hot. Also high in coumarin despite the premium price."},bn:{name:"সাইগন দারুচিনি",where:"ভিয়েতনাম",note:"সবচেয়ে তীব্র ক্যাসিয়া: অত্যন্ত সুগন্ধি, মিষ্টি-ঝাঁঝালো। দাম বেশি হলেও কুমারিনও বেশি।"}},
{id:"korintje",group:"cassia",sci:"Cinnamomum burmannii",en:{name:"Korintje cinnamon",where:"Indonesia",note:"Smooth, sweet-spicy cassia common in ground blends. Moderate-to-high coumarin."},bn:{name:"করিন্টজে দারুচিনি",where:"ইন্দোনেশিয়া",note:"মসৃণ, মিষ্টি-ঝাঁঝালো ক্যাসিয়া, গুঁড়ো মিশ্রণে বেশি থাকে। কুমারিন মাঝারি থেকে বেশি।"}},
{id:"tejpata",group:"leaf",sci:"Cinnamomum tamala",en:{name:"Tejpata — Indian bay leaf",where:"Grows in Bangladesh & NE India",note:"Not bark at all: the leaf of a cousin species. Three-veined, clove-like aroma; a biryani essential."},bn:{name:"তেজপাতা",where:"বাংলাদেশ ও উত্তর-পূর্ব ভারতে জন্মে",note:"ছালই নয়: আত্মীয় প্রজাতির পাতা। তিন শিরা, লবঙ্গের মতো ঘ্রাণ; বিরিয়ানির অপরিহার্য।"}}];
const CLUES=[
{id:"thin",en:"Thin, papery, many layers",bn:"পাতলা, কাগজের মতো, বহুস্তর",scores:{ceylon:3,cassia:-2,saigon:-2,korintje:-2,tejpata:-3}},
{id:"thick",en:"Thick, hard, single layer",bn:"মোটা, শক্ত, একস্তর",scores:{ceylon:-3,cassia:3,saigon:2,korintje:2,tejpata:-3}},
{id:"crumble",en:"Crumbles between fingers",bn:"আঙুলে গুঁড়ো হয়ে ভাঙে",scores:{ceylon:3,cassia:-2,saigon:-2,korintje:-1,tejpata:0}},
{id:"splinter",en:"Splinters like wood",bn:"কাঠের মতো চিরে ভাঙে",scores:{ceylon:-3,cassia:3,saigon:2,korintje:2,tejpata:-2}},
{id:"mild",en:"Mild, sweet, citrusy taste",bn:"হালকা, মিষ্টি, লেবুঘ্রাণ স্বাদ",scores:{ceylon:3,cassia:-1,saigon:0,korintje:1,tejpata:0}},
{id:"pungent",en:"Strong, hot, pungent taste",bn:"তীব্র, ঝাঁঝালো স্বাদ",scores:{ceylon:-2,cassia:2,saigon:3,korintje:1,tejpata:0}},
{id:"pale",en:"Pale tan colour",bn:"হালকা বাদামি রঙ",scores:{ceylon:2,cassia:-2,saigon:-1,korintje:0,tejpata:-1}},
{id:"dark",en:"Dark reddish-brown",bn:"গাঢ় লালচে-বাদামি",scores:{ceylon:-2,cassia:2,saigon:2,korintje:1,tejpata:-1}},
{id:"leaf",en:"It is a leaf with three veins",bn:"তিন শিরাওয়ালা পাতা",scores:{ceylon:-3,cassia:-3,saigon:-3,korintje:-3,tejpata:5}}];
const STORAGE=[
{en:["Airtight jar","Oxygen and humidity are the enemies; a sealed glass jar beats the open packet."],bn:["বাতাসরোধী বয়াম","অক্সিজেন আর আর্দ্রতাই শত্রু; খোলা প্যাকেটের চেয়ে সিল করা কাচের বয়াম ভালো।"]},
{en:["Dark & cool","Keep away from stove heat and sunlight, which drive off the aromatic oils."],bn:["অন্ধকার ও ঠান্ডা","চুলার তাপ আর রোদ থেকে দূরে রাখুন — সুগন্ধি তেল উড়ে যায়।"]},
{en:["Buy sticks, grind small","Grind only a few weeks' worth at a time; whole quills hold flavour far longer."],bn:["কাঠি কিনুন, অল্প গুঁড়ো করুন","একবারে কয়েক সপ্তাহের মতো গুঁড়ো করুন; গোটা কাঠিতে স্বাদ অনেক বেশি দিন থাকে।"]},
{en:["Smell test","Rub a stick: a strong warm scent means it is alive; a dusty, faint smell means replace it."],bn:["ঘ্রাণ পরীক্ষা","কাঠি ঘষুন: জোরালো উষ্ণ ঘ্রাণ মানেই সতেজ; ধুলোমাখা ম্লান ঘ্রাণ হলে বদলে ফেলুন।"]},
{en:["Mould = discard","Any musty smell or visible mould: throw it out, do not wash and reuse."],bn:["ছত্রাক = ফেলে দিন","স্যাঁতসেঁতে গন্ধ বা ছত্রাক দেখলে ফেলে দিন, ধুয়ে ব্যবহার নয়।"]},
{en:["Label the type","Mark jars 'cassia' or 'Ceylon' — they look alike as powder but differ in coumarin."],bn:["ধরন লিখে রাখুন","বয়ামে ‘ক্যাসিয়া’ বা ‘সিলন’ লিখুন — গুঁড়োয় দেখতে একরকম, কুমারিনে আলাদা।"]}];
const QUIZ=[
{q:{en:"Daruchini is made from which part of the tree?",bn:"দারুচিনি গাছের কোন অংশ থেকে হয়?"},opts:[{en:"Inner bark",bn:"ভেতরের ছাল"},{en:"Fruit",bn:"ফল"},{en:"Root",bn:"শিকড়"},{en:"Flower",bn:"ফুল"}],ans:0},
{q:{en:"True cinnamon (Cinnamomum verum) comes from…",bn:"আসল দারুচিনি (Cinnamomum verum) আসে…"},opts:[{en:"China",bn:"চীন"},{en:"Sri Lanka",bn:"শ্রীলঙ্কা"},{en:"Vietnam",bn:"ভিয়েতনাম"},{en:"Indonesia",bn:"ইন্দোনেশিয়া"}],ans:1},
{q:{en:"Most sticks in Bangladeshi bazaars are…",bn:"বাংলাদেশের বাজারের বেশিরভাগ কাঠি হলো…"},opts:[{en:"Ceylon",bn:"সিলন"},{en:"Tejpata",bn:"তেজপাতা"},{en:"Cassia",bn:"ক্যাসিয়া"},{en:"Korintje only",bn:"শুধু করিন্টজে"}],ans:2},
{q:{en:"Which compound makes cassia a daily-dose concern?",bn:"কোন যৌগের কারণে রোজ বেশি ক্যাসিয়া চিন্তার?"},opts:[{en:"Caffeine",bn:"ক্যাফেইন"},{en:"Coumarin",bn:"কুমারিন"},{en:"Capsaicin",bn:"ক্যাপসাইসিন"},{en:"Menthol",bn:"মেনথল"}],ans:1},
{q:{en:"EFSA's coumarin tolerable daily intake is…",bn:"EFSA-র কুমারিনের সহনীয় দৈনিক মাত্রা…"},opts:[{en:"0.1 mg per kg body weight",bn:"প্রতি কেজি ওজনে ০.১ মিলিগ্রাম"},{en:"10 mg per kg",bn:"প্রতি কেজি ১০ মিলিগ্রাম"},{en:"1 g per day",bn:"রোজ ১ গ্রাম"},{en:"No limit",bn:"কোনো সীমা নেই"}],ans:0},
{q:{en:"Tejpata is cinnamon's…",bn:"তেজপাতা দারুচিনির…"},opts:[{en:"Bark",bn:"ছাল"},{en:"Seed",bn:"বীজ"},{en:"Leaf of a cousin species",bn:"আত্মীয় প্রজাতির পাতা"},{en:"Powder",bn:"গুঁড়ো"}],ans:2},
{q:{en:"A Ceylon quill is…",bn:"সিলন কাঠি হলো…"},opts:[{en:"Thick and hard",bn:"মোটা ও শক্ত"},{en:"Thin, papery, many-layered",bn:"পাতলা, কাগজের মতো, বহুস্তর"},{en:"A leaf",bn:"পাতা"},{en:"Dark red",bn:"গাঢ় লাল"}],ans:1},
{q:{en:"Bangladesh's cinnamon supply is…",bn:"বাংলাদেশের দারুচিনির সরবরাহ…"},opts:[{en:"Mostly home-grown",bn:"বেশিরভাগ দেশে চাষ"},{en:"Overwhelmingly imported",bn:"প্রায় পুরোটাই আমদানি"},{en:"From the Sundarbans",bn:"সুন্দরবন থেকে"},{en:"Synthetic",bn:"কৃত্রিম"}],ans:1}];
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
/* Identify: rank types by summed clue scores. */
function identify(clueIds){
  if(!Array.isArray(clueIds)||clueIds.length===0)return{error:"clues"};
  const totals={};TYPES.forEach(t=>totals[t.id]=0);
  for(const id of clueIds){const c=CLUES.find(x=>x.id===id);if(!c)return{error:"clue"};for(const k in c.scores)totals[k]+=c.scores[k];}
  const ranked=TYPES.map(t=>({id:t.id,score:totals[t.id]})).sort((a,b)=>b.score-a.score);
  return{ranked,best:ranked[0].id,margin:ranked[0].score-ranked[1].score};
}
/* Coumarin budget: EFSA TDI 0.1 mg/kg/day. Assumed contents are labelled
   estimates: cassia powder ~2-4 mg/g, Ceylon <0.05 mg/g. Not medical advice. */
const COUMARIN={cassia:[2,4],saigon:[3,5],korintje:[1.5,3],ceylon:[0,0.05]};
function coumarinCheck(weightKg,gramsPerDay,type){
  if(!(weightKg>=20&&weightKg<=250))return{error:"weight"};
  if(!(gramsPerDay>0&&gramsPerDay<=50))return{error:"grams"};
  if(!COUMARIN[type])return{error:"type"};
  const tdi=+(0.1*weightKg).toFixed(2);
  const low=+(COUMARIN[type][0]*gramsPerDay).toFixed(2);
  const high=+(COUMARIN[type][1]*gramsPerDay).toFixed(2);
  const verdict=high<=tdi?"within":(low>tdi?"over":"borderline");
  return{tdi,low,high,verdict,maxGrams:+(tdi/COUMARIN[type][1]).toFixed(2)};
}
/* Kitchen converter: 1 medium stick (~3 g) ≈ 0.5 tsp ground (labelled approx). */
function convert(sticks){
  if(!(sticks>0&&sticks<=100))return{error:"sticks"};
  return{grams:+(sticks*3).toFixed(1),tsp:+(sticks*0.5).toFixed(2),tbsp:+(sticks*0.5/3).toFixed(2)};
}
function searchTypes(list,q,group){
  q=(q||"").trim().toLowerCase();
  return list.filter(t=>(group==="all"||t.group===group)&&(!q||
    t.sci.toLowerCase().includes(q)||t.en.name.toLowerCase().includes(q)||
    t.bn.name.includes(q)||t.en.where.toLowerCase().includes(q)||t.bn.where.includes(q)));
}
function validateLog(e){
  if(!e||typeof e!=="object")return"entry";
  if(!TYPES.some(t=>t.id===e.type))return"type";
  if(typeof e.place!=="string"||!e.place.trim()||e.place.length>80)return"place";
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||""))return"date";
  const d=new Date(e.date+"T00:00:00Z");if(isNaN(d))return"date";
  if(d.getTime()>Date.now()+86400000)return"future";
  if(e.note&&String(e.note).length>200)return"note";
  return null;
}
const Core={FACTS,TYPES,CLUES,STORAGE,QUIZ,bnDigits,identify,coumarinCheck,convert,searchTypes,validateLog};
if(typeof module!=="undefined"&&module.exports)module.exports=Core;
if(typeof window!=="undefined")window.Core=Core;
