function ask(msg,inp){return new Promise(r=>{const d=$("#md"),i=$("#mi");$("#mm").textContent=msg;i.style.display=inp?"block":"none";i.value="";d.style.display="flex";if(inp)setTimeout(()=>i.focus(),50);const end=v=>{d.style.display="none";r(v)};$("#mo").onclick=()=>end(inp?i.value:true);$("#mc").onclick=()=>end(inp?null:false);i.onkeydown=e=>{if(e.key=="Enter")end(i.value)}})}
const nd=x=>String(x).replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).trim();
const esc=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const SV=[["فحص أساسي",2000],["فحص شامل متجول",3500],["شهادة فحص",2500]];
const OS=["بانتظار القبول الأولي","قيد المراجعة (قبول أولي)","موجّه للفاحص","قيد الفحص","مكتمل ومصادق عليه","مرفوض","بانتظار مصادقة المؤسسة"];
let O=(()=>{try{return JSON.parse(localStorage.fahsi3o)}catch(e){return null}})()||[
  {id:"DZ-47990",car:"رينو كليو 4 2017 · قسنطينة",sv:2,st:4,i:"",cn:"عميل تجريبي",fee:2500,ts:Date.now()-864e5},
  {id:"DZ-47802",car:"داسيا سانديرو 2018 · عنابة",sv:1,st:0,i:"",cn:"عميل تجريبي",ts:Date.now()-5*6e4}
];
const saveO=()=>{try{localStorage.fahsi3o=JSON.stringify(O)}catch(e){}};

function drawOwn(){
  $("#ok").innerHTML=`
    <div>إجمالي الطلبات<b>${O.length}</b></div>
    <div>بانتظار القبول / التوجيه<b style="color:var(--warn)">${O.filter(o=>o.st<2).length}</b></div>
    <div>تقارير بانتظار المصادقة<b style="color:var(--em)">${O.filter(o=>o.st==6).length}</b></div>
    <div>حسابات بانتظار الموافقة<b>${U.filter(u=>!u.ok).length}</b></div>
  `;
  const pvList=PV();
  $("#orw").innerHTML=O.map((o,i)=>`<tr class="${o.fresh?"nw":""}">
    <td><b>${esc(o.id)}</b></td>
    <td>${esc(o.car)}<small>الزبون: ${esc(o.cn||"-")}${o.fee?` · ثمن الفحص: ${fm(o.fee)}`:""}</small></td>
    <td><span class="bd ${stc(o.st)}">${OS[o.st]}</span></td>
    <td>
      <div style="display:flex;gap:4px;align-items:center">
        <select data-i="${i}" data-k="i" aria-label="توجيه للفاحص">
          <option value="">-- اختر فاحصاً --</option>
          ${pvList.map(u=>`<option value="${u.id}" ${u.id==o.i?"selected":""}>${esc(u.name)}</option>`).join("")}
        </select>
        <button class="sm" data-del="${i}" title="حذف الطلب">🗑</button>
      </div>
    </td>
  </tr>`).join("");
  O.forEach(o=>delete o.fresh);
  ordR("#oq",O.filter(o=>o.st<2||o.st==6));
  uq();
}

function uq(){
  const l=U.filter(u=>!u.ok);
  $("#uq").innerHTML=l.length?l.map(u=>`<div class="oc"><b>${esc(u.name)}</b><small>${RL[u.role]} · ${esc(u.phone)}</small><div class="row"><button class="btn" data-ok="${u.id}">✅ قبول الحساب</button><button class="btn alt" data-rm="${u.id}">رفض وحذف</button></div></div>`).join(""):'<p style="color:var(--mu);font-size:.85rem">لا توجد حسابات منتظرة.</p>';
}

$("#orw").onchange=e=>{
  const t=e.target,o=O[+t.dataset.i];
  if(!o||t.dataset.k!="i")return;
  assign(o,t.value);
  toast(t.value?`تم توجيه الطلب ${o.id} إلى الفاحص بنجاح ✓`:"تم إلغاء التعيين");
  drawOwn();
};
$("#orw").onclick=async e=>{const b=e.target.closest("[data-del]");if(b&&await ask("حذف الطلب؟")){O.splice(+b.dataset.del,1);saveO();drawOwn()}};
$("#csv").onclick=()=>navigator.clipboard.writeText("الرقم,السيارة,الحالة,الفاحص,ثمن الفحص,التقييم
"+O.map(o=>[o.id,o.car,OS[o.st],(U.find(u=>u.id==o.i)||{}).name||"-",o.fee||"-",o.score??"-"].join(",")).join("
")).then(()=>toast("تم نسخ CSV ✓"),()=>toast("تعذّر النسخ"));

$("#sv").onclick=()=>{
  const o=O.find(x=>x.id==S.job);
  if(!o)return toast("ابدأ الفحص من تبويب «مهامي» أولاً");
  if(o.st!=3)return toast("هذا الطلب ليس قيد الفحص حالياً");
  const fee=Math.max(0,Math.round(Number(S.fee)||0));
  if(fee<=0){
    toast("⚠️ يجب إدخال ثمن عمل الفاحص (أكبر من 0 دج) قبل إرسال التقرير للمؤسسة");
    go("t-fee");
    setTimeout(()=>$("#ifee").focus(),100);
    return;
  }
  const r=calc();
  o.score=r.score;
  o.rep=r.rep;
  o.fee=fee;
  o.report=rep();
  o.st=6;
  o.sb=Date.now();
  o.rn="";
  saveO();
  notify("admins",`📝 تقرير الطلب ${o.id} من الفاحص ${me.name} (ثمن الفحص: ${fm(fee)}) بانتظار المصادقة`);
  toast("أُرسل التقرير إلى المؤسسة للمصادقة والتدقيق ✓");
  go("t-job");
};

const H=t=>{let h=5381;for(const c of t+"|fahsi")h=(h*33)^c.charCodeAt(0);return (h>>>0).toString(36)};
let U=(()=>{try{return JSON.parse(localStorage.fahsi2u)}catch(e){return null}})()||[{id:"u0",name:"المؤسسة (الإدارة)",phone:"admin",pw:H("admin123"),role:"admin",ok:1}];
const saveU=()=>{try{localStorage.fahsi2u=JSON.stringify(U)}catch(e){}};
const PV=()=>U.filter(u=>u.role=="provider"&&u.ok);
const RL={client:"طالب خدمة",provider:"فاحص معتمد",admin:"المؤسسة"};
let mode="in",ent="";
for(let y=2026;y>=1995;y--){$("#ry").add(new Option(y,y))}
WIL.forEach((n,i)=>{$("#rw").add(new Option(String(i+1).padStart(2,"0")+" - "+n,i));$("#aw").add(new Option(n,i))});
SV.forEach((v,i)=>{$("#rs").add(new Option(v[0]+" · "+fm(v[1]),i));$("#ed_sv").add(new Option(v[0]+" · "+fm(v[1]),i))});
$("#ry").value=2018;$("#rw").value=24;$("#aw").value=24;

function setMode(m){
  mode=m;
  $("#tin").classList.toggle("on",m=="in");
  $("#tup").classList.toggle("on",m=="up");
  ["#gr","#gn","#gw"].forEach(i=>$(i).style.display=m=="up"?"flex":"none");
  const t = I18N[curLang];
  $("#ago").textContent=m=="up"?t.agoUp:t.agoIn;
  if(ent)$("#gr").style.display="none";
}
$("#tin").onclick=()=>setMode("in");$("#tup").onclick=()=>setMode("up");
$("#ents").onclick=e=>{const b=e.target.closest("button");if(!b)return;ent=b.dataset.e;$$("#ents button").forEach(x=>x.classList.toggle("on",x==b));if(ent=="admin"){setMode("in");$("#ap").value="admin";$("#apw").focus();return}setMode("up");$("#ar").value=ent;$("#gr").style.display="none";$("#an").focus()};
$("#qadm").onclick=()=>{const a=U.find(u=>u.role=="admin");if(!a)return;me=a;try{sessionStorage.fahsi2s=me.id}catch(e){}enter()};
$("#ago").onclick=()=>{const ph=nd($("#ap").value),pw=$("#apw").value;if(!ph||!pw)return toast("أدخل رقم الهاتف وكلمة السر");
if(mode=="in"){const u=U.find(x=>x.phone==ph&&x.pw==H(pw));if(!u)return toast("بيانات الدخول غير صحيحة");if(!u.ok)return toast("حسابك بانتظار موافقة المؤسسة");me=u;try{sessionStorage.fahsi2s=me.id}catch(e){}return enter()}
const nm=$("#an").value.trim(),rl=ent||$("#ar").value;if(nm.split(/\s+/).filter(Boolean).length<2)return toast("أدخل الاسم واللقب");if(!/^0\d{8,9}$/.test(ph))return toast("رقم هاتف جزائري غير صالح");if(pw.length<6)return toast("كلمة السر 6 خانات على الأقل");if(U.some(x=>x.phone==ph))return toast("رقم الهاتف مسجّل مسبقاً");
const u={id:"u"+Date.now().toString(36),name:nm,phone:ph,pw:H(pw),role:rl,w:+$("#aw").value,ok:rl=="client"?1:0};U.push(u);saveU();toast(u.ok?"تم إنشاء الحساب بنجاح ✓":"تم التسجيل. حساب الفاحص بانتظار موافقة المؤسسة.");if(u.ok){me=u;try{sessionStorage.fahsi2s=me.id}catch(e){}enter()}else{notify("admins","🆕 طلب تسجيل فاحص جديد: "+nm);setMode("in");$("#ap").value=ph;$("#apw").value=""}};
$("#apw").onkeydown=e=>{if(e.key=="Enter")$("#ago").click()};
$("#out").onclick=()=>{me=null;navHist=[];updateBackBtn();try{delete sessionStorage.fahsi2s}catch(e){}$("#ap").value="";$("#apw").value="";boot()};
function enter(){
  $("#au").style.display="none";
  $("#who").style.display=$("#out").style.display=$("#bell").style.display="";
  $("#who").textContent="👤 "+me.name+" · "+(I18N[curLang].roles[me.role]||RL[me.role]);
  $("#rst").style.display=me.role=="provider"?"":"none";
  navHist=[];setNav();primed=0;shown.clear();bell();
  go("t-"+TBA[me.role][0][0]);
  const un=N.filter(n=>n.to==me.id&&!n.r).length;
  if(un)toast("🔔 "+un);
}
function boot(){try{me=U.find(u=>u.id==sessionStorage.fahsi2s&&u.ok)||null}catch(e){me=null}
if(me)return enter();$$(".pn").forEach(p=>p.classList.remove("on"));$("#nav").innerHTML="";$("#who").style.display=$("#out").style.display=$("#rst").style.display=$("#bell").style.display="none";updateBackBtn();$("#au").style.display="flex";setMode("in")}

let N=(()=>{try{return JSON.parse(localStorage.fahsi3n)}catch(e){return[]}})();
const saveN=()=>{try{localStorage.fahsi3n=JSON.stringify(N)}catch(e){}};
const uname=id=>(U.find(u=>u.id==id)||{}).name||"";
const cd=ms=>{ms=Math.max(0,ms);const s=Math.floor(ms/1e3),m=Math.floor(s/60);return m+":"+String(s%60).padStart(2,"0")};
let primed=0,shown=new Set;
function bell(){if(!me)return;const l=N.filter(n=>n.to==me.id&&!n.r);$("#bc").textContent=l.length?" ("+l.length+")":"";$("#bell").style.borderColor=l.length?"var(--warn)":"";
if("Notification" in window&&Notification.permission=="granted"){if(!primed){l.forEach(n=>shown.add(n.id));primed=1;return}l.filter(n=>!shown.has(n.id)).forEach(n=>{shown.add(n.id);try{new Notification("فحصي | AutoCheck DZ",{body:n.msg})}catch(e){}})}}
function notify(to,msg){const t=to=="admins"?U.filter(u=>u.role=="admin").map(u=>u.id):[to];t.forEach(id=>N.push({id:"n"+Math.random().toString(36).slice(2,7),to:id,msg,ts:Date.now(),r:0}));saveN();bell()}
function setStatus(o,st){if(!o)return;o.st=st;o.f={};saveO();notify(o.cid,`تحديث الطلب ${o.id}: ${OS[st]}`);if(o.i)notify(o.i,`تحديث الطلب ${o.id}: ${OS[st]}`);if(st==4||st==5)notify("admins",`الطلب ${o.id}: ${OS[st]}`)}
function assign(o,pid){if(!o)return;o.i=pid;o.st=pid?2:1;o.at=pid?Date.now():0;o.f={};saveO();if(pid){notify(pid,`📋 أُسند إليك طلب فحص جديد ${o.id} (${o.car}) — راجع تبويب «مهامي»`);notify(o.cid,`تم توجيه طلبك ${o.id} إلى الفاحص ${uname(pid)}`)}}

function drawMy(){
  const l=O.filter(o=>o.cid==me.id);
  $("#myl").innerHTML=l.length?l.map(o=>`<div class="oc">
    <b>${esc(o.id)} · ${esc(o.car)}</b>
    <small>${SV[o.sv][0]} · ${fm(o.fee||SV[o.sv][1])}</small>
    <span class="bd ${stc(o.st)}">${OS[o.st]}</span>
    ${o.st==0&&o.ts?`<small>⏱ قبول أولي قبل ${tm(o.ts+SLA)} (خلال 30 دقيقة)</small>`:""}
    ${o.i&&o.st>1?`<small>الفاحص: ${esc(uname(o.i)||"-")}</small>`:""}
    ${o.st<=2?`<div class="row"><button class="btn alt" data-edord="${o.id}">✏️ تعديل الطلب</button></div>`:""}
    ${o.report&&o.st==4?`<details style="margin-top:8px" open><summary style="cursor:pointer;color:var(--em);font-weight:700">📄 عرض التقرير الموثّق (${o.score??"—"}%)</summary><pre>${esc(o.report+certText(o))}</pre></details><div class="row"><button class="btn" data-dlord="${o.id}">💾 حفظ التقرير</button><button class="btn alt" data-cp="${o.id}">📋 نسخ للمشتري</button><button class="btn alt" data-sh="${o.id}">💬 مشاركة</button></div>`:""}
    ${o.st==4?(o.rc?`<small>تقييمك: ${stars(o.rc.s)} ${esc(o.rc.t||"")}</small>`:rateBox(o,"rc")):""}
  </div>`).join(""):'<p style="color:var(--mu)">لا توجد طلبات بعد.</p>';
}

function openEditOrder(id){
  const o=O.find(x=>x.id==id);if(!o)return;
  $("#ed_id").value=o.id;
  $("#ed_m").value=o.m||o.car.split(" 20")[0]||"";
  $("#ed_y").value=o.y||2018;
  $("#ed_w").value=o.w??24;
  $("#ed_sv").value=o.sv??1;
  $("#ed_pl").value=o.pl||"";
  $("#ed_dt").value=typeof o.dt==="string"?o.dt:"";
  $("#ed_note").value=o.note||"";
  $("#edOrdModal").style.display="flex";
}
$("#ed_close").onclick=()=>$("#edOrdModal").style.display="none";
$("#ed_save").onclick=()=>{
  const o=O.find(x=>x.id==$("#ed_id").value);if(!o)return;
  const m=$("#ed_m").value.trim(),pl=$("#ed_pl").value.trim();
  if(m.length<2)return toast("أدخل ماركة السيارة وموديلها");
  if(pl.length<3)return toast("أدخل مكان اللقاء / الفحص");
  o.m=m;o.y=+$("#ed_y").value;o.w=+$("#ed_w").value;o.sv=+$("#ed_sv").value;
  o.fee=SV[o.sv][1];
  o.car=`${o.m} ${o.y} · ${WIL[o.w]}`;
  o.pl=pl;o.dt=$("#ed_dt").value;o.note=$("#ed_note").value.trim();
  saveO();
  $("#edOrdModal").style.display="none";
  toast("تم حفظ تعديلات الطلب بنجاح ✓");
  drawMy();drawOrd();drawOwn();
};

function drawJob(){
  const l=O.filter(o=>o.i==me.id);
  $("#jbl").innerHTML=l.length?l.map(o=>`<div class="oc">
    <b>${esc(o.id)} · ${esc(o.car)}</b>
    ${info(o)}
    <span class="bd ${stc(o.st)}">${OS[o.st]}</span>
    ${o.st==2?`<div class="row"><button class="btn" data-acc="${o.id}">✅ قبول الطلب وبدء المهمة</button><button class="btn alt" data-dec="${o.id}">اعتذار</button></div>`:""}
    ${o.rn&&o.st==3?`<small style="color:var(--warn);margin-top:6px">⚠️ ملاحظة المؤسسة للتعديل: ${esc(o.rn)}</small>`:""}
    ${o.st==3?`<div class="row"><button class="btn" data-start="${o.id}">🧰 متابعة الفحص وإعداد التقرير ←</button></div>`:""}
    ${o.st==6?`<small style="color:var(--em);margin-top:6px">⏳ تم توجيه التقرير للمؤسسة (ثمن الفحص: ${fm(o.fee||0)}) وهو قيد المصادقة.</small><div class="row"><button class="btn alt" data-editrep="${o.id}">✏️ تعديل التقرير أو الثمن</button></div>`:""}
    ${o.st==4?(o.rp?`<small>تقييمك للعميل: ${stars(o.rp.s)}</small>`:rateBox(o,"rp")):""}
    ${o.rc?`<small>تقييم العميل لك: ${stars(o.rc.s)} ${esc(o.rc.t||"")}</small>`:""}
  </div>`).join(""):'<p style="color:var(--mu)">لا توجد مهام موجّهة إليك حالياً.</p>';
}
$("#jbl").onclick=e=>{
  rateClick(e);
  const a=e.target.closest("[data-acc]"),d=e.target.closest("[data-dec]"),b=e.target.closest("[data-start]"),ed=e.target.closest("[data-editrep]");
  if(a){
    const o=O.find(x=>x.id==a.dataset.acc);
    o.st=3;saveO();
    notify(o.cid,`✅ قبل الفاحص ${me.name} طلبك ${o.id} وسيباشر الفحص`);
    notify("admins",`✅ قبل الفاحص ${me.name} الطلب ${o.id}`);
    toast("تم قبول الطلب بنجاح ✓ يمكنك الآن إجراء الفحص");
    drawJob();
  }
  if(d){
    const o=O.find(x=>x.id==d.dataset.dec);
    o.i="";o.st=1;o.f={};saveO();
    notify("admins",`❌ اعتذر الفاحص ${me.name} عن الطلب ${o.id}`);
    toast("تم الاعتذار وإعادة الطلب للمؤسسة");
    drawJob();
  }
  if(ed){
    const o=O.find(x=>x.id==ed.dataset.editrep);if(!o)return;
    o.st=3;saveO();
    if(S.job!=o.id){
      S={car:{m:o.m||"",y:o.y||2018,w:o.w??24,fu:"بنزين"},z:{},c:{},fee:o.fee||SV[o.sv][1],job:o.id};
    }
    save();fillCar();drawBody();drawChk();drawPh();
    toast("تم فتح التقرير للتعديل ✓");
    go("t-car");
  }
  if(b){
    const o=O.find(x=>x.id==b.dataset.start);if(!o)return;
    if(S.job!=o.id){
      S={car:{m:o.m||"",y:o.y||2018,w:o.w??24,fu:"بنزين"},z:{},c:{},fee:o.fee||SV[o.sv][1],job:o.id};
    }
    save();fillCar();drawBody();drawChk();drawPh();go("t-car");
  }
};

function drawOrd(){ordR("#odl",O)}
function ordR(sel,src){
  const l=[...src].sort((a,b)=>(a.st==4||a.st==5)-(b.st==4||b.st==5)||(b.ts||0)-(a.ts||0));
  const pvList=PV();
  $(sel).innerHTML=l.map(o=>{
    const dl=(o.ts||Date.now())+SLA;let a="";
    const routeSelect=`<div class="route-bar">
      <select id="a_${sel.slice(1)}_${o.id}" aria-label="اختيار الفاحص">
        <option value="">-- اختر فاحصاً للتوجيه --</option>
        ${pvList.map(u=>`<option value="${u.id}" ${u.id==o.i?"selected":""}>${esc(u.name)} (${WIL[u.w??0]})</option>`).join("")}
      </select>
      <button class="btn" data-asg="${o.id}" data-sel="a_${sel.slice(1)}_${o.id}">🚀 توجيه الطلب</button>
    </div>`;

    if(o.st==0){
      a=`<small>⏱ <b data-sla="${dl}">${cd(dl)}</b> للقبول الأولي</small>
         <div class="row"><button class="btn" data-ap="${o.id}">✅ قبول أولي</button><button class="btn alt" data-rj="${o.id}">رفض</button></div>
         ${routeSelect}`;
    }else if(o.st==1){
      a=routeSelect+`<div class="row"><button class="btn alt" data-rj="${o.id}">رفض الطلب</button></div>`;
    }else if(o.st==2){
      a=`<small>بانتظار قبول الفاحص: <b>${esc(uname(o.i)||"-")}</b></small>${routeSelect}`;
    }else if(o.st==6){
      a=`<div style="margin-top:8px;padding:10px;border-radius:12px;background:rgba(34,211,197,0.08);border:1px solid var(--em)">
          <b style="color:var(--em)">📋 تدقيق التقرير قبل المصادقة والإرسال</b>
          <small>الفاحص: <b>${esc(uname(o.i)||"-")}</b> · التقييم العام: <b>${o.score??"—"}%</b></small>
          <details style="margin-top:6px" open><summary style="cursor:pointer;color:var(--em);font-weight:700">قراءة نص التقرير الكامل</summary><pre style="margin-top:6px">${esc(o.report||"")}</pre></details>
          <div class="fg" style="margin-top:8px">
            <div class="f">
              <label for="vfee_${o.id}">ثمن عمل الفاحص (دج) <span style="color:var(--bad)">*</span></label>
              <input id="vfee_${o.id}" type="number" inputmode="numeric" min="100" value="${o.fee||""}" placeholder="أدخل ثمن الفحص...">
            </div>
            <div class="f">
              <label for="n_${o.id}">ملاحظة للفاحص (في حال الإرجاع)</label>
              <input id="n_${o.id}" placeholder="اكتب ملاحظة التدقيق...">
            </div>
          </div>
          <div class="row">
            <button class="btn" data-va="${o.id}" data-finp="vfee_${o.id}">✅ مصادقة وإرسال للزبون</button>
            <button class="btn alt" data-vr="${o.id}" data-ninp="n_${o.id}">↩ إرجاع للفاحص للتعديل</button>
          </div>
        </div>`;
    }else if(o.st==3){
      a=`<small>قيد التنفيذ لدى الفاحص: <b>${esc(uname(o.i)||"-")}</b></small>`;
    }else if(o.st==4){
      a=`<small>الفاحص: <b>${esc(uname(o.i)||"-")}</b> · ثمن الفحص المصادق عليه: <b>${fm(o.fee||0)}</b></small>
         <small>${o.rc?"تقييم الزبون: "+stars(o.rc.s)+" "+esc(o.rc.t||""):"لم يقيّم الزبون بعد"}</small>`;
    }
    return `<div class="oc"><b>${esc(o.id)} · ${esc(o.car)}</b>${info(o)}<span class="bd ${stc(o.st)}">${OS[o.st]}</span>${a}</div>`;
  }).join("")||'<p style="color:var(--mu);font-size:.85rem">لا توجد طلبات في هذه القائمة.</p>';
}

const ordClick=e=>{
  const g=s=>e.target.closest(s);let b;
  if(b=g("[data-ap]")){setStatus(O.find(o=>o.id==b.dataset.ap),1);toast("تم القبول الأولي للطلب ✓")}
  else if(b=g("[data-rj]")){setStatus(O.find(o=>o.id==b.dataset.rj),5);toast("تم رفض الطلب")}
  else if(b=g("[data-asg]")){
    const selEl=$("#"+b.dataset.sel);
    const v=selEl?selEl.value:"";
    if(!v)return toast("⚠️ اختر الفاحص من القائمة أولاً");
    const o=O.find(o=>o.id==b.dataset.asg);
    assign(o,v);
    toast(`تم توجيه الطلب ${o.id} إلى ${uname(v)} ✓`);
  }
  else if(b=g("[data-va]")){
    const finp=$("#"+b.dataset.finp);
    const feeVal=finp?Math.max(0,Math.round(Number(finp.value)||0)):0;
    approve(b.dataset.va,feeVal);
    return;
  }
  else if(b=g("[data-vr]")){
    const o=O.find(x=>x.id==b.dataset.vr);
    const ninp=$("#"+b.dataset.ninp);
    const n=ninp?ninp.value.trim():"";
    o.st=3;o.rn=n;saveO();
    notify(o.i,`↩ أُعيد تقرير الطلب ${o.id} من المؤسسة للتعديل${n?": "+n:""}`);
    toast("أُعيد التقرير للفاحص مع ملاحظاتك");
  }
  else return;
  drawOrd();drawOwn();
};
$("#odl").onclick=$("#oq").onclick=ordClick;
$("#bsn").onclick=()=>{const m=$("#bm").value.trim(),t=$("#bt").value;if(!m)return toast("اكتب نص الإشعار");const l=U.filter(u=>u.role!="admin"&&u.ok&&(t=="all"||u.role==t));l.forEach(u=>notify(u.id,"📣 "+m));$("#bm").value="";toast(`أُرسل إلى ${l.length} مستخدم ✓`)};

function drawUsr(){const l=U.filter(u=>u.role!="admin");
$("#usl").innerHTML=l.length?l.map(u=>`<div class="oc"><b>${esc(u.name)}</b><small>${RL[u.role]} · ${esc(u.phone)} · ${WIL[u.w??0]}${u.role=="provider"?" · تقييم: "+avgR(O.filter(o=>o.i==u.id&&o.rc).map(o=>o.rc.s)):""}</small><span class="bd ${u.ok?"":"w"}">${u.ok?"مفعّل":"بانتظار الموافقة"}</span><div class="row"><button class="btn" data-ok="${u.id}">${u.ok?"إيقاف":"✅ قبول التسجيل"}</button><button class="btn alt" data-rs="${u.id}">🔑 تصفير السر</button><button class="btn alt" data-rm="${u.id}">حذف</button></div></div>`).join(""):'<p style="color:var(--mu)">لا يوجد مستخدمون مسجّلون بعد.</p>'}
const usrClick=async e=>{const a=e.target.closest("[data-ok]"),d=e.target.closest("[data-rm]"),r=e.target.closest("[data-rs]");
if(a){const u=U.find(x=>x.id==a.dataset.ok);u.ok=u.ok?0:1;saveU();if(u.ok)notify(u.id,"✅ تمت الموافقة على حسابك. مرحباً بك في فحصي!");drawUsr();drawOwn()}
if(r){const u=U.find(x=>x.id==r.dataset.rs);u.pw=H("123456");saveU();toast("كلمة السر المؤقتة: 123456")}
if(d&&await ask("حذف هذا الحساب؟")){U=U.filter(x=>x.id!=d.dataset.rm);saveU();drawUsr();drawOwn()}};
$("#usl").onclick=$("#uq").onclick=usrClick;
$("#pin").onclick=async()=>{const v=await ask("كلمة السر الجديدة (6 خانات على الأقل):",1);if(v&&v.length>=6){me.pw=H(v);saveU();toast("تم تغيير كلمة السر ✓")}else if(v!==null)toast("كلمة السر قصيرة")};

function drawNt(){const l=N.filter(n=>n.to==me.id).sort((a,b)=>b.ts-a.ts).slice(0,50);$("#nl").innerHTML=l.length?l.map(n=>`<div class="oc" style="${n.r?"opacity:.6":"border-color:var(--em)"}">${esc(n.msg)}<small>${tm(n.ts)}</small></div>`).join(""):'<p style="color:var(--mu)">لا توجد إشعارات.</p>'}
const readAll=()=>{N.forEach(n=>{if(n.to==me.id)n.r=1});saveN();bell()};
$("#bell").onclick=()=>{drawNt();$("#nt").style.display="flex"};
$("#nrd").onclick=()=>{readAll();drawNt()};$("#nx").onclick=()=>{readAll();$("#nt").style.display="none"};
$("#nbr").onclick=async()=>{if(!("Notification" in window))return toast("المتصفح لا يدعم الإشعارات");const p=await Notification.requestPermission();toast(p=="granted"?"تم تفعيل إشعارات المتصفح ✓":"لم يُسمح بالإشعارات")};

function tick(){const now=Date.now();let ch=0;
O.forEach(o=>{o.f=o.f||{};
if(o.st==0&&o.ts){const l=o.ts+SLA-now;
if(l<=REM_ADM&&l>0&&!o.f.a){o.f.a=1;ch=1;notify("admins",`⏰ الطلب ${o.id}: بقي ${Math.ceil(l/6e4)} دقيقة على انتهاء مهلة القبول الأولي`)}
if(l<=0&&!o.f.b){o.f.b=1;ch=1;notify("admins",`🚨 تجاوز الطلب ${o.id} مهلة الـ30 دقيقة دون قبول أولي`)}}
if(o.st==2&&o.at&&now-o.at>REM_PRV&&!o.f.c){o.f.c=1;ch=1;notify(o.i,`⏰ الطلب ${o.id} ما زال بانتظار قبولك`);notify("admins",`الفاحص لم يرد على الطلب ${o.id} منذ 15 دقيقة`)}
if(o.st==4&&!o.rc&&o.dt&&now-o.dt>REM_RATE&&!o.f.d){o.f.d=1;ch=1;notify(o.cid,`⭐ قيّم خدمة الفحص للطلب ${o.id} لتحسين الجودة`)}});
if(ch)saveO();if(me){bell();$$("[data-sla]").forEach(e=>e.textContent=cd(+e.dataset.sla))}}
setInterval(tick,15000);
function refresh(){const a=$(".pn.on"),f=document.activeElement;if(!a||(f&&a.contains(f)&&/INPUT|SELECT|TEXTAREA/.test(f.tagName)))return;const m={"t-my":drawMy,"t-job":drawJob,"t-usr":drawUsr,"t-own":drawOwn,"t-ord":drawOrd,"t-rv":drawRv,"t-qry":drawQry,"t-prof":drawProf}[a.id];if(m)m()}
addEventListener("storage",e=>{if(!["fahsi3n","fahsi3o","fahsi2u","fahsi3q"].includes(e.key))return;const g=(k,d)=>{try{return JSON.parse(localStorage[k])||d}catch(x){return d}};N=g("fahsi3n",N);O=g("fahsi3o",O);U=g("fahsi2u",U);Q=g("fahsi3q",Q);if(me){me=U.find(u=>u.id==me.id)||me;bell();refresh()}});

const VALID=72*36e5;
const wa=p=>"https://wa.me/213"+String(p).replace(/^0/,"");
const mapUrl=o=>o.geo?`https://www.google.com/maps?q=${o.geo}`:/^https:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|goo\.gl\/maps|maps\.app\.goo\.gl)/i.test(o.mp||"")?o.mp:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent((o.pl||"")+" "+WIL[o.w??24]+" الجزائر");
const fmtDt=d=>typeof d==="string"?d.replace("T"," "):new Date(d).toLocaleString("ar-DZ");
const info=o=>`<div class="inf"><small>👤 ${esc(o.cn||"-")} · 📞 <a href="tel:${esc(o.ph||"")}" dir="ltr">${esc(o.ph||"-")}</a></small><small>🚗 ${esc(o.car)} · ${SV[o.sv][0]}${o.fee?` · ثمن الفحص: <b style="color:var(--em)">${fm(o.fee)}</b>`:""}</small>${o.pl?`<small>📍 مكان اللقاء: <b>${esc(o.pl)}</b></small>`:""}${o.dt?`<small>🕒 الموعد: ${esc(fmtDt(o.dt))}</small>`:""}<small>☎️ ${o.cp=="map"?"يعتمد على الموقع المرسل":"يفضّل الاتفاق على المكان هاتفياً"}</small>${o.note?`<small>📝 ${esc(o.note)}</small>`:""}<div class="row">${o.ph?`<a class="btn alt" href="tel:${esc(o.ph)}">📞 اتصال</a><a class="btn alt" target="_blank" rel="noopener" href="${wa(o.ph)}">💬 واتساب</a>`:""}<a class="btn alt" target="_blank" rel="noopener" href="${esc(mapUrl(o))}">🗺️ خرائط غوغل</a></div></div>`;
let GEO="";
$("#rgeo").onclick=()=>{if(!navigator.geolocation)return toast("المتصفح لا يدعم تحديد الموقع");navigator.geolocation.getCurrentPosition(p=>{GEO=p.coords.latitude.toFixed(5)+","+p.coords.longitude.toFixed(5);$("#rgs").textContent="✓ تم التقاط موقعك"},()=>toast("تعذّر تحديد الموقع، اكتب اسم المكان أو الصق الرابط"))};
$("#rsub").onclick=()=>{const m=$("#rm").value.trim(),pl=$("#rpl").value.trim(),mp=$("#rmap").value.trim();
if(m.length<2)return toast("أدخل ماركة السيارة وموديلها");if(pl.length<3)return toast("اكتب اسم مكان اللقاء / الفحص");if(mp&&!/^https:\/\//i.test(mp))return toast("رابط الخريطة يجب أن يبدأ بـ https://");
const y=+$("#ry").value,w=+$("#rw").value,svIdx=+$("#rs").value,id="DZ-"+Math.floor(10000+Math.random()*90000);
O.unshift({id,car:`${m} ${y} · ${WIL[w]}`,m,y,w,sv:svIdx,fee:SV[svIdx][1],st:0,i:"",cid:me.id,cn:me.name,ph:me.phone,note:$("#rn").value.trim(),pl,mp,geo:GEO,dt:$("#rdt").value,cp:$("#rcp").value,ts:Date.now(),f:{}});
saveO();notify("admins",`📥 طلب فحص جديد ${id} من ${me.name}`);notify(me.id,`تم استلام طلبك ${id} ✓ سيُراجع ويُوجّه لفاحص قريباً`);
GEO="";$("#rgs").textContent="";["#rm","#rn","#rpl","#rmap","#rdt"].forEach(i=>$(i).value="");go("t-my")};

async function sha(t){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){let h="";for(let i=0;i<8;i++)h+=H(t+i).padStart(8,"0");return h.slice(0,64)}}
const cbody=o=>JSON.stringify({id:o.id,car:o.car,cn:o.cn,ph:o.ph,pv:o.pvn,vb:o.vb,fee:o.fee,rep:o.report,sc:o.score,t:o.dt});

async function approve(id,feeOverride){
  const o=O.find(x=>x.id==id);if(!o)return;
  const finalFee=feeOverride>0?feeOverride:(Number(o.fee)||0);
  if(finalFee<=0){
    toast("⚠️ ضروري تحديد ثمن عمل الفاحص (أكبر من 0 دج) قبل المصادقة وإرسال التقرير للزبون");
    return;
  }
  o.fee=finalFee;
  if(o.report){
    if(/💵 ثمن الخدمة \/ عمل الفاحص: .*/.test(o.report)){
      o.report=o.report.replace(/💵 ثمن الخدمة \/ عمل الفاحص: .*/,`💵 ثمن الخدمة / عمل الفاحص: ${fm(finalFee)}`);
    }else{
      o.report+=`\n💵 ثمن الخدمة / عمل الفاحص: ${fm(finalFee)}`;
    }
  }
  o.st=4;o.dt=Date.now();o.vb=me.name;o.pvn=uname(o.i)||"";o.f={};
  const h=await sha(cbody(o));
  o.cert={code:"FH-"+[0,4,8].map(i=>h.slice(i,i+4).toUpperCase()).join("-"),h};
  saveO();
  notify(o.cid,`📄 اكتمل فحص طلبك ${o.id} وصادقت المؤسسة على التقرير (رمز التوثيق ${o.cert.code}).`);
  notify(o.i,`✅ صادقت المؤسسة على تقرير الطلب ${o.id} (ثمن الفحص: ${fm(finalFee)})`);
  toast("تمت المصادقة وإرسال التقرير الموثّق للزبون ✓");
  drawOrd();drawOwn();
}

const certText=o=>o.cert?`\n\n🔐 شهادة فحص موثّقة · فحصي AutoCheck DZ\nرمز التوثيق: ${o.cert.code}\nالتاريخ: ${new Date(o.dt).toLocaleString("ar-DZ")}\nطالب الفحص: ${o.cn}\nالفاحص: ${o.pvn}\nثمن الخدمة المعتمد: ${fm(o.fee||0)}\nصودق عليه من المؤسسة: ${o.vb}\nبصمة SHA-256: ${o.cert.h.slice(0,24)}…\nصالح للعرض على المشتري حتى: ${new Date(o.dt+VALID).toLocaleString("ar-DZ")}`:"";
$("#myl").onclick=e=>{
  rateClick(e);
  const ed=e.target.closest("[data-edord]");
  if(ed){openEditOrder(ed.dataset.edord);return}
  const dl=e.target.closest("[data-dlord]");
  if(dl){
    const o=O.find(x=>x.id==dl.dataset.dlord);
    if(o){downloadTxt(`تقرير-فحصي-${o.id}.txt`,o.report+certText(o));toast("تم حفظ التقرير الموثّق على جهازك ✓")}
    return;
  }
  const c=e.target.closest("[data-cp],[data-sh]");if(!c)return;
  const o=O.find(x=>x.id==(c.dataset.cp||c.dataset.sh)),t=o.report+certText(o);
  if(c.dataset.cp)navigator.clipboard.writeText(t).then(()=>toast("تم نسخ شهادة المشتري ✓"),()=>toast("تعذّر النسخ"));else window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener")
};
$("#qvf").onclick=()=>$("#vfo").style.display="flex";$("#vfx").onclick=()=>$("#vfo").style.display="none";
$("#vfg").onclick=async()=>{const code=$("#vfc").value.trim().toUpperCase();const o=O.find(x=>x.cert&&x.cert.code==code);
if(!o)return $("#vfr").innerHTML='<div class="oc"><span class="bd r">لم يُعثر على شهادة بهذا الرمز</span></div>';
const nowOk=await sha(cbody(o))==o.cert.h,exp=Date.now()>o.dt+VALID;
$("#vfr").innerHTML=`<div class="oc"><span class="bd ${nowOk?"":"r"}">${nowOk?"✓ التقرير سليم ومصادق عليه ولم يُعدَّل":"⚠️ تحذير: تم تعديل بيانات التقرير بعد المصادقة"}</span><span class="bd ${exp?"w":""}" style="margin-inline-start:6px">${exp?"انتهت صلاحية الـ72 ساعة للعرض":"صالح للعرض الآن"}</span><pre style="margin-top:8px">${esc(o.report+certText(o))}</pre></div>`};

const rateBox=(o,k)=>`<div class="rt" data-r="${o.id}" data-k="${k}"><select aria-label="التقييم"><option value="5">★★★★★</option><option value="4">★★★★☆</option><option value="3">★★★☆☆</option><option value="2">★★☆☆☆</option><option value="1">★☆☆☆☆</option></select><input placeholder="تعليقك (اختياري)...">${k=="rc"?`<label><input type="checkbox" checked> أوصي به</label>`:""}<button class="btn">إرسال التقييم</button></div>`;
function rateClick(e){const b=e.target.closest(".rt button");if(!b)return;const box=b.closest(".rt"),o=O.find(x=>x.id==box.dataset.r),k=box.dataset.k;
const s=+box.querySelector("select").value,t=box.querySelector("input").value.trim(),cb=box.querySelector("input[type=checkbox]");
o[k]={s,t,r:cb?cb.checked:true};saveO();toast("شكراً لتقييمك ✓");if(k=="rc"){drawMy();notify(o.i,"⭐ تقييم جديد من "+o.cn+": "+s+"★")}else drawJob()}

const GK="fahsi_grev";
let GREV=(()=>{try{return JSON.parse(localStorage[GK])||[]}catch(e){return[]}})();
const saveGrev=()=>{try{localStorage[GK]=JSON.stringify(GREV)}catch(e){}};
$("#grv_btn").onclick=()=>{
  const s=+$("#grv_s").value;
  const t=$("#grv_t").value.trim();
  const r=$("#grv_r").checked;
  if(!t)return toast("اكتب تعليقك حول الخدمة أولاً");
  GREV.unshift({id:"GR"+Date.now(),uid:me.id,name:me.name,role:me.role,s,t,r,ts:Date.now()});
  saveGrev();
  $("#grv_t").value="";
  toast("شكراً لمشاركتك رأيك وتوصيتك بالخدمة ✓");
  drawRv();
};

function drawRv(){
  const ps=U.filter(u=>u.role=="provider"&&u.ok).map(u=>{const r=O.filter(o=>o.i==u.id&&o.rc);return{u,r,a:r.length?r.reduce((x,o)=>x+o.rc.s,0)/r.length:0,rec:r.length?Math.round(r.filter(o=>o.rc.r).length/r.length*100):0}}).sort((a,b)=>b.a-a.a);
  let h=`<h3>🌟 تعليقات وتوصيات المستخدمين للخدمة</h3>`+(GREV.length?GREV.map(g=>`<div class="oc"><b>${esc(g.name)}</b> <small style="display:inline">(${RL[g.role]})</small> <span class="bd">${stars(g.s)}</span>${g.r?' <span class="bd" style="border-color:var(--pink-glow);color:#f9a8d4">👍 يوصي بالخدمة</span>':""}<small style="color:var(--tx);margin-top:4px">💬 ${esc(g.t)}</small></div>`).join(""):'<p style="color:var(--mu);font-size:.85rem">كن أول من يكتب تعليقاً وتوصية حول الخدمة أعلاه.</p>');
  h+=`<h3 style="margin-top:14px">👨‍🔧 تقييمات الفاحصين</h3>`+(ps.map(p=>`<div class="oc"><b>${esc(p.u.name)}</b> <span class="bd">${p.r.length?p.a.toFixed(1)+"★":"جديد"}</span><small>${p.r.length} تقييم${p.r.length?` · ${p.rec}% يوصون به`:""}</small>${p.r.slice(0,3).map(o=>`<small>${stars(o.rc.s)} ${esc(o.rc.t||"بلا تعليق")}</small>`).join("")}</div>`).join("")||'<p style="color:var(--mu)">لا يوجد فاحصون بعد.</p>');
  if(me.role!="client"){const cs=U.filter(u=>u.role=="client").map(u=>({u,r:O.filter(o=>o.cid==u.id&&o.rp)})).filter(c=>c.r.length);
  h+=`<h3 style="margin-top:14px">🧑 تقييمات الزبائن</h3>`+(cs.map(c=>`<div class="oc"><b>${esc(c.u.name)}</b> <span class="bd">${avgR(c.r.map(o=>o.rp.s))}</span><small>${c.r.length} تقييم</small></div>`).join("")||'<p style="color:var(--mu)">لا توجد تقييمات للزبائن بعد.</p>')}
  $("#rvl").innerHTML=h;
}
