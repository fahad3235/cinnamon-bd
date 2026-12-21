import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9960+width%30;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  await ev(`localStorage.clear();location.reload()`);await new Promise(r=>setTimeout(r,600));
  check(`${width} title`,await ev(`document.title.includes("Cinnamon BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("#tabs button").length===6`));
  check(`${width} 8 fact cards + safety`,await ev(`document.querySelectorAll("#main .grid .card").length>=8&&document.querySelector(".safety").textContent.includes("Honest numbers")`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} types 5`,await ev(`document.querySelectorAll("#main .grid .card").length===5&&document.body.textContent.includes("Cinnamomum verum")`));
  await ev(`document.getElementById("q").value="তেজপাতা";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} BN search tejpata`,await ev(`document.querySelectorAll("#main .grid .card").length===1`));
  await ev(`document.getElementById("q").value="";document.getElementById("q").dispatchEvent(new Event("input"));document.querySelector('[data-g="cassia"]').click()`);
  check(`${width} cassia filter 3`,await ev(`document.querySelectorAll("#main .grid .card").length===3`));
  await ev(`document.querySelectorAll("#tabs button")[2].click();document.querySelector('[data-clue="thin"]').click();document.querySelector('[data-clue="crumble"]').click();document.getElementById("go").click()`);
  check(`${width} identify ceylon`,await ev(`document.getElementById("out").textContent.includes("Ceylon")`));
  await ev(`document.querySelectorAll("#tabs button")[3].click();document.getElementById("ty").value="cassia";document.getElementById("calc").click()`);
  check(`${width} coumarin borderline`,await ev(`document.getElementById("out").textContent.includes("Borderline")`));
  await ev(`document.getElementById("w").value="5";document.getElementById("calc").click()`);
  check(`${width} coumarin rejects weight`,await ev(`document.querySelector("#out .err")!==null`));
  await ev(`document.getElementById("st").value="2";document.getElementById("conv").click()`);
  check(`${width} converter 6g`,await ev(`document.getElementById("cout").textContent.includes("6 g")`));
  await ev(`document.querySelectorAll("#tabs button")[4].click();document.getElementById("dt").value="2026-12-20";document.getElementById("add").click()`);
  check(`${width} empty place rejected`,await ev(`document.querySelector("#msg .err")!==null`));
  await ev(`document.getElementById("pl").value="Karwan Bazar";document.getElementById("add").click()`);
  check(`${width} log added+persisted`,await ev(`document.body.textContent.includes("Karwan Bazar")&&JSON.parse(localStorage.getItem("cinnamon-log")).length===1`));
  await ev(`document.querySelectorAll("#tabs button")[5].click()`);
  check(`${width} quiz 4 options`,await ev(`document.querySelectorAll("[data-o]").length===4`));
  await ev(`document.querySelector('[data-o="0"]').click()`);
  check(`${width} quiz correct`,await ev(`document.getElementById("msg").textContent.includes("Correct")`));
  await ev(`document.getElementById("lang").click()`);
  check(`${width} BN toggle`,await ev(`document.body.textContent.includes("দারুচিনি")&&localStorage.getItem("cinnamon-lang")==="bn"`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 network`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);process.exit(fail?1:0);
