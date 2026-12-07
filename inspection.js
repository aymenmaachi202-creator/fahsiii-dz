const TBA={
  client:[["req","📝","طلب جديد"],["my","📂","طلباتي"],["rv","⭐","التقييمات"],["prof","⚙️","حسابي"]],
  provider:[["job","🧰","مهامي"],["car","🚗","السيارة"],["body","🎯","الهيكل"],["chk","✅","الفحص"],["pho","📷","الصور"],["fee","💵","ثمن الفحص"],["rep","📄","التقرير"],["rv","⭐","التقييمات"],["prof","⚙️","حسابي"]],
  admin:[["own","👑","لوحة المالك"],["ord","📥","الطلبات"],["qry","💬","الاستفسارات"],["rv","⭐","التقييمات"],["usr","👥","المستخدمون"],["prof","⚙️","حسابي"]]
};
let me=null,navHist=[];const ok=id=>!me||TBA[me.role].some(t=>"t-"+t[0]==id);
function setNav(){
  const nv = I18N[curLang].nav;
  $("#nav").innerHTML=TBA[me.role].map(t=>`<button data-go="t-${t[0]}"><span>${t[1]}</span>${nv[t[0]]||t[2]}</button>`).join("");
  const cur=($(".pn.on")||{}).id;
  if(cur) $$("nav button").forEach(b=>b.classList.toggle("on",b.dataset.go===cur));
}
function updateBackBtn(){
  const bk=$("#bk");
  if(!bk)return;
  bk.style.display=(me&&navHist.length>1)?"inline-block":"none";
}
function go(id,fromBack){
  const cur=($(".pn.on")||{}).id;
  if(!fromBack&&id&&cur!==id){
    if(navHist[navHist.length-1]!==id)navHist.push(id);
    if(navHist.length>25)navHist.shift();
  }
  updateBackBtn();
  $$(".pn").forEach(p=>p.classList.toggle("on",p.id===id));
  $$("nav button").forEach(b=>b.classList.toggle("on",b.dataset.go===id));
  scrollTo(0,0);
  if(!ok(id))return;
  if(id=="t-fee")drawFee();
  if(id=="t-rep"){$("#inote").value=S.note||"";$("#rfee").value=S.fee||"";rep()}
  if(id=="t-my")drawMy();
  if(id=="t-job")drawJob();
  if(id=="t-usr")drawUsr();
  if(id=="t-ord")drawOrd();
  if(id=="t-rv")drawRv();
  if(id=="t-qry")drawQry();
  if(id=="t-own")drawOwn();
  if(id=="t-prof")drawProf();
}
$("#bk").onclick=()=>{
  if(navHist.length>1){
    navHist.pop();
    const prev=navHist[navHist.length-1];
    if(prev)go(prev,true);
  }
};
$("#who").onclick=()=>{if(me)go("t-prof")};
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)go(b.dataset.go)});

for(let y=2026;y>=1995;y--){$("#y").add(new Option(y,y));$("#ed_y").add(new Option(y,y))}
WIL.forEach((n,i)=>{
  $("#w").add(new Option(String(i+1).padStart(2,"0")+" - "+n,i));
  $("#p_wil").add(new Option(String(i+1).padStart(2,"0")+" - "+n,i));
  $("#ed_w").add(new Option(String(i+1).padStart(2,"0")+" - "+n,i));
});
function fillCar(){
  const c=S.car;$("#m").value=c.m||"";$("#y").value=c.y;$("#km").value=c.km||"";$("#w").value=c.w;$("#fu").value=c.fu;$("#vin").value=c.vin||"";
  $("#ifee").value=S.fee||"";$("#rfee").value=S.fee||"";
}
[["m","m"],["y","y"],["km","km"],["w","w"],["fu","fu"],["vin","vin"]].forEach(([i,k])=>$("#"+i).oninput=e=>{S.car[k]=["y","km","w"].includes(k)?+e.target.value:e.target.value;save()});

$("#sc").innerHTML=SC.map((s,i)=>`<button data-i="${i}">${s.n}<small>${s.d}</small></button>`).join("");
$("#sc").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;const s=SC[b.dataset.i];
  S={...S,car:{...s.car,vin:""},z:{},c:{},fee:S.fee||s.fee};
  AX.forEach((a,i)=>a[1].forEach((_,j)=>S.c[i+"."+j]=1));
  for(const k in s.c)S.c[k]=s.c[k];for(const k in s.z)S.z[k]=s.z[k];delete S.z.lb;
  save();fillCar();drawBody();drawChk();toast("تم تحميل السيناريو، راجع ثمن الفحص والتقرير");go("t-fee");
};

function drawBody(){
  $("#svg").innerHTML=`<ellipse cx="100" cy="186" rx="98" ry="182" fill="#090712" stroke="rgba(139,92,246,0.3)" stroke-width="2"/>`+[[8,70],[8,270],[172,70],[172,270]].map(p=>`<rect x="${p[0]}" y="${p[1]}" width="20" height="40" rx="6" fill="#2a2244"/>`).join("")+
  ZN.map(z=>`<g class="z" data-id="${z[0]}" tabindex="0" role="button" aria-label="${z[1]}" fill="${ZC[S.z[z[0]]||0]}">${z[2]}</g>`).join("")+`<text x="100" y="196" fill="#fff" font-size="12" font-weight="bold" text-anchor="middle" opacity=".75">الأمام ↑</text>`;
  $("#leg").innerHTML=ZL.map((l,i)=>`<span><i class="dot" style="background:${ZC[i]}"></i>${l}</span>`).join("");zsum();
}
function zcost(){return ZN.reduce((a,z)=>a+((S.z[z[0]]||0)?z[3][S.z[z[0]]-1]:0),0)}
function zsum(last){$("#zcost").textContent=fm(zcost());if(last){const z=ZN.find(x=>x[0]==last);$("#zsel").textContent=z[1]+": "+ZL[S.z[last]||0]}}
function bump(g){const id=g.dataset.id;S.z[id]=((S.z[id]||0)+1)%4;g.setAttribute("fill",ZC[S.z[id]]);save();zsum(id)}
$("#svg").onclick=e=>{const g=e.target.closest(".z");if(g)bump(g)};
$("#svg").onkeydown=e=>{if(e.key=="Enter"||e.key==" "){const g=e.target.closest(".z");if(g){e.preventDefault();bump(g)}}};

function drawChk(){$("#axs").innerHTML=AX.map((a,i)=>{const v=axs(i);return`<div class="ax"><h3><span>${i+1}. ${a[0]}</span><span>${v===null?"—":v+"%"}</span></h3>`+a[1].map((c,j)=>{const k=i+"."+j,s=S.c[k]||0;return`<div class="ck"><span>${c[0]}${c[3]?"<i>حرجة</i>":""}</span><span class="seg">${["✓","!","✗"].map((x,n)=>`<button class="s${n+1} ${s==n+1?"on":""}" data-k="${k}" data-v="${n+1}" aria-label="${["سليم","ملاحظة","مشكلة"][n]}">${x}</button>`).join("")}</span></div>`}).join("")+`</div>`}).join("")}
$("#axs").onclick=e=>{const b=e.target.closest("button");if(!b)return;const k=b.dataset.k,v=+b.dataset.v;S.c[k]=S.c[k]==v?0:v;save();drawChk()};
function axs(i){let n=0,t=0;AX[i][1].forEach((_,j)=>{const s=S.c[i+"."+j];if(s){n++;t+=[0,1,.5,0][s]}});return n?Math.round(t/n*100):null}

function drawPh(){$("#pg").innerHTML=PH.map(p=>`<label class="ps" title="${p[3]}">${P[p[0]]?`<img src="${P[p[0]]}" alt="${p[2]}"><button class="x" data-d="${p[0]}" aria-label="حذف">✕</button>`:`<span>${p[1]}</span>`}<b>${p[2]}</b><input type="file" accept="image/*" capture="environment" hidden data-p="${p[0]}"></label>`).join("");$("#pc").textContent=`${Object.keys(P).length} / ${PH.length} صورة. نصيحة: ${PH[Object.keys(P).length%PH.length][2]} — ${PH[Object.keys(P).length%PH.length][3]}`}
$("#pg").onclick=e=>{const x=e.target.closest(".x");if(x){e.preventDefault();delete P[x.dataset.d];savP();drawPh()}};
$("#pg").onchange=e=>{const f=e.target.files[0],id=e.target.dataset.p;if(!f)return;const im=new Image;im.onload=()=>{const r=Math.min(1,760/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=im.width*r;c.height=im.height*r;c.getContext("2d").drawImage(im,0,0,c.width,c.height);P[id]=c.toDataURL("image/jpeg",.72);URL.revokeObjectURL(im.src);savP();drawPh()};im.src=URL.createObjectURL(f)};

let vl=[],vt;
function show(i){const p=vl[i];$("#vi").src=P[p[0]];$("#vl").textContent=p[2]+" — "+p[3];$("#vs").value=i}
$("#v360").onclick=()=>{vl=PH.filter(p=>P[p[0]]);if(!vl.length)return toast("أضف صورة واحدة على الأقل");$("#vs").max=vl.length-1;$("#vw").style.display="flex";show(0);play(1)};
function play(on){clearInterval(vt);$("#vp").textContent=on?"⏸":"▶";$("#vp").dataset.on=on;if(on)vt=setInterval(()=>show((+$("#vs").value+1)%vl.length),1400)}
$("#vp").onclick=()=>play(+$("#vp").dataset.on?0:1);$("#vs").oninput=e=>{play(0);show(+e.target.value)};
$("#vx").onclick=()=>{play(0);$("#vw").style.display="none"};
let sx=0;$("#vw").ontouchstart=e=>sx=e.touches[0].clientX;$("#vw").ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){play(0);show((+$("#vs").value+(d<0?1:-1)+vl.length)%vl.length)}};

function calc(){
  let cc=0,crit=[];
  AX.forEach((a,i)=>a[1].forEach((c,j)=>{const s=S.c[i+"."+j];if(s==2)cc+=c[1];if(s==3){cc+=c[2];if(c[3])crit.push(c[0])}}));
  const bc=zcost(),repCost=bc+cc;
  let sc=0,n=0;AX.forEach((a,i)=>{const v=axs(i);if(v!==null){sc+=v;n++}});const score=n?Math.round(sc/n):null;
  const al=$("#al");
  if(al){al.style.display=crit.length?"block":"none";al.innerHTML="🚨 <b>نقاط حرجة مكتشفة:</b> "+crit.join("، ")}
  const fee=Math.max(0,Math.round(Number(S.fee)||0));
  return{rep:repCost,bc,cc,score,crit,fee};
}

function drawFee(){
  calc();
  const o=O.find(x=>x.id==S.job);
  $("#fjob").textContent=o?`${o.id} · ${o.car}`:(curLang==="en"?"General Inspection":"فحص عام");
  const ref=o?SV[o.sv][1]:3500;
  $("#fref").textContent=o?`${SV[o.sv][0]} (${fm(ref)})`:fm(ref);
  if(!S.fee&&o){S.fee=ref;save()}
  $("#ifee").value=S.fee||"";
}
$("#ifee").oninput=e=>{S.fee=e.target.value;$("#rfee").value=e.target.value;save()};
$("#rfee").oninput=e=>{S.fee=e.target.value;$("#ifee").value=e.target.value;save();rep()};
$("#useRefFee").onclick=()=>{
  const o=O.find(x=>x.id==S.job);
  const ref=o?SV[o.sv][1]:3500;
  S.fee=ref;$("#ifee").value=ref;$("#rfee").value=ref;save();toast("تم اعتماد التسعيرة المرجعية ✓");
};

function rep(){
  const r=calc(),c=S.car,d=new Date().toLocaleDateString("ar-DZ");
  let t=`🛡️ تقرير فحصي | AutoCheck DZ
التاريخ: ${d}

🚗 ${c.m||"—"} · ${c.y} · ${(c.km||0).toLocaleString("en-US")} كم · ${c.fu}
📍 ولاية ${WIL[c.w||0]}${c.vin?"
VIN: "+c.vin:""}

📊 التقييم العام: ${r.score===null?"لم يكتمل":r.score+"%"}
`;
  AX.forEach((a,i)=>{const v=axs(i);t+=`• ${a[0]}: ${v===null?"—":v+"%"}
`});
  const dmg=ZN.filter(z=>S.z[z[0]]).map(z=>`${z[1]} (${ZL[S.z[z[0]]]})`);
  t+=`
🎯 الهيكل: ${dmg.length?dmg.join("، "):"لا ملاحظات"}
`;
  const iss=[];AX.forEach((a,i)=>a[1].forEach((x,j)=>{const s=S.c[i+"."+j];if(s>1)iss.push(`${s==3?"✗":"!"} ${x[0]}`)}));
  t+=iss.length?`
⚠️ الملاحظات:
${iss.join("
")}
`:"
⚠️ لا ملاحظات في نقاط الفحص
";
  if(r.crit.length)t+=`
🚨 نقاط حرجة: ${r.crit.length}
`;
  t+=`
🔧 تكلفة الإصلاحات التقديرية: ${fm(r.rep)}
`;
  t+=`💵 ثمن الخدمة / عمل الفاحص: ${r.fee>0?fm(r.fee):"⚠️ غير محدد (إلزامي قبل المصادقة)"}
`;
  t+=`
📷 الصور المرفقة: ${Object.keys(P).length}/${PH.length}`;
  t+=S.note?`
📝 ملاحظات الفاحص: ${S.note}`:"";
  $("#rp").textContent=t;
  return t;
}
$("#inote").oninput=e=>{S.note=e.target.value;save();rep()};
$("#cp").onclick=()=>{navigator.clipboard.writeText($("#rp").textContent).then(()=>toast("تم النسخ ✓"),()=>toast("تعذّر النسخ"))};
$("#pr").onclick=()=>print();
$("#wa").onclick=()=>window.open("https://wa.me/?text="+encodeURIComponent($("#rp").textContent),"_blank","noopener");

const DK="fahsi_drafts";
let DRAFTS=(()=>{try{return JSON.parse(localStorage[DK])||[]}catch(e){return[]}})();
const saveDrafts=()=>{try{localStorage[DK]=JSON.stringify(DRAFTS)}catch(e){}};
function downloadTxt(filename,text){
  const blob=new Blob([text],{type:"text/plain;charset=utf-8"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download=filename;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$("#dlRep").onclick=()=>{
  const name=`تقرير-فحصي-${(S.car.m||"سيارة").replace(/\s+/g,"-")}.txt`;
  downloadTxt(name,$("#rp").textContent);
  toast("تم تنزيل ملف التقرير ✓");
};
$("#svDraft").onclick=()=>{
  const id=S.draftId||("DR-"+Date.now().toString().slice(-6));
  S.draftId=id;save();
  const item={
    id,
    uid:me?me.id:"guest",
    job:S.job||"",
    title:`${S.car.m||"سيارة بدون اسم"} (${S.car.y||""})`,
    fee:Number(S.fee)||0,
    ts:Date.now(),
    state:JSON.parse(JSON.stringify(S)),
    text:rep()
  };
  const idx=DRAFTS.findIndex(x=>x.id===id);
  if(idx>=0)DRAFTS[idx]=item;else DRAFTS.unshift(item);
  saveDrafts();
  toast("تم حفظ التقرير في المحفوظات ✓");
};

$("#rst").onclick=async()=>{if(!await ask("بدء فحص جديد؟ سيتم مسح البيانات والصور."))return;S={car:{y:2018,w:24,fu:"بنزين"},z:{},c:{},fee:""};P={};save();savP();fillCar();drawBody();drawChk();drawPh();go("t-job")};
