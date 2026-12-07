const nz=t=>String(t).toLowerCase().replace(/[\u064B-\u065F\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");
const KB=[
[["سلام","مرحبا","اهلا","هلا","صباح","مساء"],"مرحباً بك في فحصي 👋 اسألني عن التسجيل، طلب الفحص، الأسعار، التقرير أو الفيديو التوضيحي."],
[["ما هو","ماهو","عن التطبيق","فكره التطبيق","ما هي فحصي"],"فحصي منصة لفحص السيارات المستعملة في الجزائر: يطلب الزبون فحصاً، توجهه المؤسسة لفاحص معتمد، ينجز الفاحص الفحص ويحدد ثمنه، ثم تصادق المؤسسة على التقرير وترسله موثّقاً للزبون."],
[["تسجيل","انشاء حساب","حساب جديد","اشتراك","سجل"],"لإنشاء حساب: اضغط «إنشاء حساب» في شاشة الدخول، اختر نوع الحساب (طالب خدمة أو فاحص) وأدخل الاسم والهاتف وكلمة سر من 6 خانات."],
[["كيف اطلب","طلب فحص","احجز","حجز","اريد فحص","طلب جديد"],"من حساب الزبون افتح «طلب جديد»، أدخل الماركة والسنة والولاية ونوع الخدمة ومكان اللقاء ثم أرسل الطلب."],
[["حالات","قيد المراجعه","مراحل","قبول اولي","ما معني"],"مراحل الطلب:\n1) بانتظار القبول الأولي\n2) موجّه للفاحص\n3) قيد الفحص (بعد قبول الفاحص)\n4) بانتظار مصادقة المؤسسة (تدقيق التقرير وثمن الفحص)\n5) مكتمل ومصادق عليه ← يصلك التقرير الموثّق"],
[["سعر","اسعار","تكلفه","رسوم","ثمن","كم يكلف"],()=>"تسعيرة الخدمات المرجعية:\n"+SV.map(v=>"• "+v[0]+": "+fm(v[1])).join("\n")+"\nويُثبّت الفاحص ثمن الفحص الكلي في التقرير وتصادق عليه المؤسسة."],
[["فيديو","شرح","توضيح","كيف يعمل"],"اضغط زر «🎬 شرح التطبيق» في أعلى الشاشة لمشاهدة الفيديو التوضيحي الشامل عالي الدقة لجميع الأدوار."],
[["شهاده","توثيق","تزوير","تحقق","رمز التوثيق","مشتري"],"كل تقرير تصادق عليه المؤسسة يحمل رمز توثيق وبصمة SHA-256. يمكن التحقق منه عبر زر «تحقق من تقرير» في شاشة الدخول."],
[["شكرا","جزاك","بارك"],"العفو 🌟 أنا هنا متى احتجت."]];
let lastQ="",chat0=0;
function say(t,c,btn){const d=document.createElement("div");d.className="cmsg "+c;d.textContent=t;if(btn){const b=document.createElement("button");b.className="sm";b.textContent=btn[0];b.onclick=btn[1];d.append(document.createElement("br"),b)}$("#cm").append(d);$("#cm").scrollTop=1e9}
function qa(q){q=q.trim();if(!q)return;lastQ=q;say(q,"u");const n=nz(q);let best=null,bs=0;
KB.forEach(k=>{const s=k[0].reduce((a,w)=>a+(n.includes(nz(w))?nz(w).length:0),0);if(s>bs){bs=s;best=k}});
if(best){const a=best[1];say(typeof a=="function"?a():a,"b")}
else say("لم أجد جواباً دقيقاً لسؤالك. يمكنك تحويله للمؤسسة.","b",["📨 إرسال للمؤسسة",()=>ticket(lastQ)])}
$("#cc").innerHTML=["كيف أنشئ حساب؟","ما هي مراحل الطلب؟","ما الأسعار؟","كيف أطلب فحصاً؟","شرح التطبيق"].map(t=>`<button class="sm">${t}</button>`).join("");
$("#cc").onclick=e=>{const b=e.target.closest("button");if(b)qa(b.textContent)};
$("#cb").onclick=()=>{const w=$("#cw");w.style.display=w.style.display=="flex"?"none":"flex";if(!chat0){chat0=1;say("مرحباً 👋 أنا مساعد فحصي. اسألني عن التطبيق أو شاهد الفيديو التوضيحي من الأعلى.","b")}};
$("#cx").onclick=()=>$("#cw").style.display="none";
$("#cs").onclick=()=>{qa($("#ci").value);$("#ci").value=""};$("#ci").onkeydown=e=>{if(e.key=="Enter")$("#cs").click()};

const QK="fahsi3q";let Q=(()=>{try{return JSON.parse(localStorage[QK])||[]}catch(e){return[]}})();
const saveQ=()=>{try{localStorage[QK]=JSON.stringify(Q)}catch(e){}};
function ticket(q){const id="Q"+Date.now().toString(36).slice(-5).toUpperCase();Q.unshift({id,q,by:me?me.name:"زائر",uid:me?me.id:"",ts:Date.now(),ans:""});saveQ();notify("admins","💬 استفسار جديد "+id+": "+q);say("تم تحويل سؤالك ("+id+") إلى المؤسسة، وستصلك الإجابة في الإشعارات.","b")}
function drawQry(){$("#qyl").innerHTML=Q.length?Q.map(x=>`<div class="oc"><b>${esc(x.id)} · ${esc(x.by)}</b><small>${tm(x.ts)}</small><p style="margin:6px 0">${esc(x.q)}</p>${x.ans?`<span class="bd">✓ تم الرد: ${esc(x.ans)}</span>`:`<div class="rt"><input placeholder="اكتب رد المؤسسة..."><button class="btn" data-qa="${x.id}">إرسال الرد</button></div>`}</div>`).join(""):'<p style="color:var(--mu)">لا توجد استفسارات محوّلة بعد.</p>'}
$("#qyl").onclick=e=>{const b=e.target.closest("[data-qa]");if(!b)return;const inp=b.closest(".rt").querySelector("input"),v=inp.value.trim();if(!v)return toast("اكتب الرد");const x=Q.find(t=>t.id==b.dataset.qa);x.ans=v;saveQ();if(x.uid)notify(x.uid,"💬 رد المؤسسة على استفسارك "+x.id+": "+v);toast("تم إرسال الرد ✓");drawQry()};

const SHARE_MSG="🛡️ أنصحك بتجربة تطبيق «فحصي | AutoCheck DZ» لفحص السيارات المستعملة في الجزائر قبل الشراء! فحص شامل بـ 25 نقطة وتقرير موثّق يحميك من الغش.\n"+location.href.split("#")[0];
function shareApp(){
  if(navigator.share){
    navigator.share({title:"فحصي | AutoCheck DZ",text:SHARE_MSG,url:location.href.split("#")[0]}).catch(()=>{});
  }else{
    navigator.clipboard.writeText(SHARE_MSG).then(()=>toast("تم نسخ رابط ورسالة التوصية بالتطبيق ✓"),()=>toast("تعذّر النسخ"));
  }
}
$("#sh_app").onclick=shareApp;
$("#rvShare").onclick=shareApp;
$("#wa_app").onclick=()=>window.open("https://wa.me/?text="+encodeURIComponent(SHARE_MSG),"_blank","noopener");
$("#cp_app").onclick=()=>navigator.clipboard.writeText(SHARE_MSG).then(()=>toast("تم نسخ رسالة التوصية ✓"),()=>toast("تعذّر النسخ"));

function drawProf(){
  if(!me)return;
  $("#pav").textContent=(me.name||"U").trim().charAt(0);
  $("#pnm").textContent=me.name;
  $("#prl").textContent=RL[me.role];
  const myOrders=O.filter(o=>me.role=="client"?o.cid==me.id:me.role=="provider"?o.i==me.id:true);
  $("#pstat").textContent=`الولاية: ${WIL[me.w??24]} · عدد الطلبات المرتبطة: ${myOrders.length}`;
  $("#p_name").value=me.name||"";
  $("#p_phone").value=me.phone||"";
  $("#p_wil").value=me.w??24;
  $("#p_bio").value=me.bio||"";

  let html="";
  if(me.role=="provider"){
    const myDrafts=DRAFTS.filter(d=>d.uid==me.id||d.uid=="guest");
    html+=myDrafts.map(d=>`<div class="oc">
      <b>📝 مسودة تقرير: ${esc(d.title)}</b>
      <small>تاريخ الحفظ: ${new Date(d.ts).toLocaleString("ar-DZ")} · ثمن الفحص: ${fm(d.fee)}</small>
      <div class="row">
        <button class="btn" data-load-draft="${d.id}">✏️ فتح وتعديل التقرير</button>
        <button class="btn alt" data-dl-draft="${d.id}">⬇ تنزيل</button>
        <button class="btn alt" data-del-draft="${d.id}">🗑 حذف</button>
      </div>
    </div>`).join("");
  }
  html+=myOrders.map(o=>`<div class="oc">
    <b>📂 ${esc(o.id)} · ${esc(o.car)}</b>
    <small>${SV[o.sv][0]} · الحالة: ${OS[o.st]}</small>
    <div class="row">
      ${me.role=="client"&&o.st<=2?`<button class="btn alt" data-edord="${o.id}">✏️ تعديل الطلب</button>`:""}
      ${o.report?`<button class="btn" data-dl-ordrep="${o.id}">⬇ حفظ التقرير</button>`:""}
    </div>
  </div>`).join("");
  $("#saved_list").innerHTML=html||'<p style="color:var(--mu);font-size:.85rem">لا توجد تقارير أو طلبات محفوظة حالياً.</p>';
}

$("#p_save").onclick=()=>{
  const nm=$("#p_name").value.trim(),ph=nd($("#p_phone").value);
  if(nm.split(/\s+/).filter(Boolean).length<2)return toast("أدخل الاسم واللقب بشكل صحيح");
  if(me.role!="admin"&&!/^0\d{8,9}$/.test(ph))return toast("رقم هاتف جزائري غير صالح");
  if(U.some(u=>u.id!==me.id&&u.phone===ph))return toast("رقم الهاتف مستخدم في حساب آخر");
  me.name=nm;me.phone=ph;me.w=+$("#p_wil").value;me.bio=$("#p_bio").value.trim();
  saveU();
  $("#who").textContent="👤 "+me.name+" · "+RL[me.role];
  toast("تم حفظ إعدادات الحساب والملف الشخصي ✓");
  drawProf();
};

$("#p_pw").onclick=async()=>{
  const v=await ask("أدخل كلمة السر الجديدة (6 خانات على الأقل):",1);
  if(v===null)return;
  if(v.length<6)return toast("كلمة السر يجب أن تكون 6 خانات على الأقل");
  me.pw=H(v);saveU();
  toast("تم تحديث كلمة السر بنجاح ✓");
};

$("#saved_list").onclick=e=>{
  const ld=e.target.closest("[data-load-draft]");
  if(ld){
    const d=DRAFTS.find(x=>x.id==ld.dataset.loadDraft);if(!d)return;
    S=JSON.parse(JSON.stringify(d.state));save();
    fillCar();drawBody();drawChk();drawPh();
    toast("تم فتح المسودة للتعديل ✓");
    go("t-car");
    return;
  }
  const dld=e.target.closest("[data-dl-draft]");
  if(dld){
    const d=DRAFTS.find(x=>x.id==dld.dataset.dlDraft);
    if(d){downloadTxt(`مسودة-${d.id}.txt`,d.text);toast("تم تنزيل المسودة ✓")}
    return;
  }
  const deld=e.target.closest("[data-del-draft]");
  if(deld){
    DRAFTS=DRAFTS.filter(x=>x.id!=deld.dataset.delDraft);saveDrafts();
    toast("تم حذف المسودة");drawProf();return;
  }
  const ed=e.target.closest("[data-edord]");
  if(ed){openEditOrder(ed.dataset.edord);return}
  const dlo=e.target.closest("[data-dl-ordrep]");
  if(dlo){
    const o=O.find(x=>x.id==dlo.dataset.dlOrdrep);
    if(o&&o.report){downloadTxt(`تقرير-فحصي-${o.id}.txt`,o.report+certText(o));toast("تم حفظ التقرير ✓")}
  }
};

const VID_SCENES = [
  {
    dur: 12,
    chap: 0,
    title: "1. مرحباً بك في فحصي | AutoCheck DZ",
    sub: "منصة جزائرية متكاملة تربط الزبون والفاحص والمؤسسة لضمان فحص موثوق قبل شراء أي سيارة.",
    draw(ctx, w, h, p) {
      const g = ctx.createRadialGradient(w*0.5, h*0.42, 20, w*0.5, h*0.5, w*0.65);
      g.addColorStop(0, "#1e133b"); g.addColorStop(1, "#070510");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

      for(let i=0;i<3;i++){
        const r = 70 + ((p*180 + i*60) % 180);
        ctx.beginPath(); ctx.arc(w*0.5, h*0.36, r, 0, Math.PI*2);
        ctx.strokeStyle = `rgba(34,211,197,${Math.max(0, 0.35 - r/520)})`;
        ctx.lineWidth = 2.5; ctx.stroke();
      }

      const cx = w*0.5, cy = h*0.34;
      ctx.save(); ctx.translate(cx, cy);
      ctx.fillStyle = "#8b5cf6";
      ctx.beginPath(); ctx.moveTo(0,-48); ctx.lineTo(44,-30); ctx.lineTo(44,8);
      ctx.quadraticCurveTo(44,42,0,54); ctx.quadraticCurveTo(-44,42,-44,8); ctx.lineTo(-44,-30); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#090712";
      ctx.beginPath(); ctx.moveTo(0,-38); ctx.lineTo(35,-23); ctx.lineTo(35,7);
      ctx.quadraticCurveTo(35,34,0,44); ctx.quadraticCurveTo(-35,34,-35,7); ctx.lineTo(-35,-23); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#22d3c5"; ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(-18,4); ctx.lineTo(-4,18); ctx.lineTo(22,-14); ctx.stroke();
      ctx.restore();

      const roles = [
        {icon:"🚗", title:"الزبون", desc:"يطلب الفحص ويستلم التقرير", x:w*0.76, col:"#22d3c5", t0:0.15},
        {icon:"🧰", title:"الفاحص", desc:"يفحص السيارة ويحدد الثمن", x:w*0.50, col:"#ec4899", t0:0.35},
        {icon:"👑", title:"المؤسسة", desc:"توجّه الطلب وتصادق وتوثّق", x:w*0.24, col:"#8b5cf6", t0:0.55}
      ];
      roles.forEach(rl => {
        const a = Math.min(1, Math.max(0, (p - rl.t0) * 4));
        if(a <= 0) return;
        ctx.save(); ctx.globalAlpha = a;
        const bw = 200, bh = 86, bx = rl.x - bw/2, by = h*0.62 + (1-a)*18;
        roundBox(ctx, bx, by, bw, bh, 14, "#130f26", rl.col, 2);
        ctx.fillStyle = "#fff"; ctx.font = "bold 20px Cairo, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(rl.icon + " " + rl.title, rl.x, by + 34);
        ctx.fillStyle = "#9e97be"; ctx.font = "600 13px Cairo, sans-serif";
        ctx.fillText(rl.desc, rl.x, by + 62);
        ctx.restore();
      });
    }
  },
  {
    dur: 12,
    chap: 1,
    title: "2. رحلة الزبون (طالب الخدمة)",
    sub: "الزبون ينشئ حساباً، يرسل طلب الفحص ومكان اللقاء، ثم يستلم التقرير الموثّق برمز SHA-256.",
    draw(ctx, w, h, p) {
      ctx.fillStyle = "#080614"; ctx.fillRect(0, 0, w, h);
      const steps = [
        {ic:"1️⃣", t:"إنشاء حساب زبون", d:"تفعيل فوري برقم الهاتف"},
        {ic:"2️⃣", t:"إرسال طلب فحص", d:"السيارة + الولاية + مكان اللقاء GPS"},
        {ic:"3️⃣", t:"متابعة الإشعارات", d:"قبول المؤسسة وتعيين الفاحص"},
        {ic:"4️⃣", t:"استلام التقرير الموثّق", d:"نسخ ومشاركة الشهادة مع المشتري"}
      ];
      const activeIdx = Math.min(3, Math.floor(p * 4));
      steps.forEach((st, idx) => {
        const colW = 195, gap = 16, totalW = colW*4 + gap*3;
        const startX = (w - totalW)/2 + (3 - idx)*(colW + gap);
        const y = h*0.24, bh = 185;
        const isOn = idx <= activeIdx;
        const isCur = idx === activeIdx;
        roundBox(ctx, startX, y, colW, bh, 16, isCur ? "#1c1538" : "#110d22", isOn ? "#22d3c5" : "rgba(139,92,246,0.25)", isCur ? 3 : 1.5);
        ctx.fillStyle = "#fff"; ctx.font = "28px Cairo, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(st.ic, startX + colW/2, y + 48);
        ctx.fillStyle = isOn ? "#22d3c5" : "#ddd6fe"; ctx.font = "bold 16px Cairo, sans-serif";
        ctx.fillText(st.t, startX + colW/2, y + 88);
        ctx.fillStyle = "#9e97be"; ctx.font = "600 13px Cairo, sans-serif";
        wrapText(ctx, st.d, startX + colW/2, y + 120, colW - 20, 20);
      });
      const barW = w*0.7, bx = (w-barW)/2, by = h*0.72;
      roundBox(ctx, bx, by, barW, 12, 6, "#151126", null, 0);
      roundBox(ctx, bx + barW*(1-p), by, barW*p, 12, 6, "#22d3c5", null, 0);
    }
  },
  {
    dur: 12,
    chap: 2,
    title: "3. رحلة الفاحص المعتمد",
    sub: "يقبل الفاحص الطلب، يفحص الهيكل والـ25 نقطة والصور، يُدخل ثمن الفحص الكلي، ويرسله للمؤسسة.",
    draw(ctx, w, h, p) {
      ctx.fillStyle = "#080614"; ctx.fillRect(0, 0, w, h);
      const cx = w*0.74, cy = h*0.44;
      roundBox(ctx, cx-65, cy-115, 130, 230, 32, "#130f26", "#8b5cf6", 2.5);
      const parts = [
        {x:cx-45, y:cy-98, w:90, h:24, c:"#0f766e"},
        {x:cx-42, y:cy-66, w:84, h:54, c: p>0.3 ? "#ca8a04" : "#0f766e"},
        {x:cx-40, y:cy-4, w:80, h:68, c:"#0f766e"},
        {x:cx-45, y:cy+72, w:90, h:26, c: p>0.5 ? "#be185d" : "#0f766e"}
      ];
      parts.forEach(pt => roundBox(ctx, pt.x, pt.y, pt.w, pt.h, 6, pt.c, "#06050b", 1.5));

      const list = [
        {t:"✅ قبول الطلب من تبويب «مهامي»", ok: p > 0.05},
        {t:"🎯 فحص الهيكل + 25 نقطة + 18 صورة", ok: p > 0.30},
        {t:"💵 إدخال ثمن الفحص الكلي (مثال: 3,500 دج)", ok: p > 0.60, hi:true},
        {t:"📤 إرسال التقرير للمؤسسة للمصادقة", ok: p > 0.82}
      ];
      list.forEach((it, i) => {
        const bx = w*0.10, by = h*0.16 + i*64, bw = w*0.48, bh = 50;
        roundBox(ctx, bx, by, bw, bh, 12, it.hi && it.ok ? "rgba(34,211,197,0.16)" : "#130f26", it.ok ? "#22d3c5" : "rgba(139,92,246,0.25)", 2);
        ctx.fillStyle = it.ok ? "#fff" : "#9e97be";
        ctx.font = "bold 15px Cairo, sans-serif"; ctx.textAlign = "right";
        ctx.fillText(it.t, bx + bw - 16, by + 31);
      });
    }
  },
  {
    dur: 12,
    chap: 3,
    title: "4. دور المؤسسة (الإدارة والمصادقة)",
    sub: "المؤسسة توجّه الطلبات بسلاسة، وتقرأ التقرير وتدقّق ثمن عمل الفاحص قبل المصادقة وإرساله للزبون.",
    draw(ctx, w, h, p) {
      ctx.fillStyle = "#080614"; ctx.fillRect(0, 0, w, h);
      const nodes = [
        {x:w*0.78, ic:"📥", t:"قبول وتوجيه الطلب", d:"اختيار الفاحص بضغطة زر", c:"#8b5cf6", on:p>0.05},
        {x:w*0.50, ic:"🔍", t:"قراءة وتدقيق التقرير", d:"التحقق من ثمن عمل الفاحص", c:"#ec4899", on:p>0.38},
        {x:w*0.22, ic:"🔐", t:"المصادقة والإرسال", d:"إصدار شهادة موثّقة للزبون", c:"#22d3c5", on:p>0.70}
      ];
      ctx.strokeStyle = "rgba(34,211,197,0.45)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(w*0.66, h*0.42); ctx.lineTo(w*0.61, h*0.42); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(w*0.39, h*0.42); ctx.lineTo(w*0.34, h*0.42); ctx.stroke();

      nodes.forEach(nd => {
        const bw = 215, bh = 165, bx = nd.x - bw/2, by = h*0.24;
        roundBox(ctx, bx, by, bw, bh, 18, nd.on ? "#171230" : "#0f0c1d", nd.on ? nd.c : "rgba(139,92,246,0.2)", nd.on ? 3 : 1.5);
        ctx.fillStyle = "#fff"; ctx.font = "32px Cairo, sans-serif"; ctx.textAlign = "center";
        ctx.fillText(nd.ic, nd.x, by + 50);
        ctx.fillStyle = nd.on ? "#fff" : "#9e97be"; ctx.font = "bold 16px Cairo, sans-serif";
        ctx.fillText(nd.t, nd.x, by + 92);
        ctx.fillStyle = "#9e97be"; ctx.font = "600 13px Cairo, sans-serif";
        ctx.fillText(nd.d, nd.x, by + 124);
      });
    }
  }
];

function roundBox(ctx, x, y, w, h, r, fill, stroke, lw) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.stroke(); }
}
function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(" "); let line = "";
  for (let n = 0; n < words.length; n++) {
    const test = line + words[n] + " ";
    if (ctx.measureText(test).width > maxW && n > 0) {
      ctx.fillText(line, x, y); line = words[n] + " "; y += lineH;
    } else { line = test; }
  }
  ctx.fillText(line, x, y);
}

let vidPlaying = false, vidSec = 0, vidLastT = 0, vidRaf = null, vidVoiceOn = true, lastSpokenChap = -1;
const TOTAL_DUR = VID_SCENES.reduce((a, s) => a + s.dur, 0);

function speakScene(idx) {
  if (!vidVoiceOn || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(VID_SCENES[idx].sub);
    u.lang = "ar-SA";
    u.rate = 1.02;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function renderVidFrame() {
  const canvas = $("#vidCanvas");
  const rect = canvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const cw = Math.max(640, Math.round(rect.width * dpr));
  const ch = Math.max(360, Math.round(rect.height * dpr));
  if (canvas.width !== cw || canvas.height !== ch) {
    canvas.width = cw; canvas.height = ch;
  }
  const ctx = canvas.getContext("2d");
  ctx.save();
  const scale = cw / 960;
  ctx.scale(scale, scale);

  let acc = 0, curIdx = 0, localP = 0;
  for (let i = 0; i < VID_SCENES.length; i++) {
    if (vidSec < acc + VID_SCENES[i].dur || i === VID_SCENES.length - 1) {
      curIdx = i;
      localP = Math.min(1, Math.max(0, (vidSec - acc) / VID_SCENES[i].dur));
      break;
    }
    acc += VID_SCENES[i].dur;
  }

  const sc = VID_SCENES[curIdx];
  sc.draw(ctx, 960, 540, localP);

  ctx.fillStyle = "rgba(10,8,20,0.75)";
  ctx.fillRect(0, 0, 960, 44);
  ctx.fillStyle = "#22d3c5";
  ctx.font = "bold 17px Cairo, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(sc.title, 936, 29);

  ctx.restore();

  $("#vidSub").textContent = sc.sub;
  $("#vidProg").value = Math.round((vidSec / TOTAL_DUR) * 1000);
  const mm = String(Math.floor(vidSec / 60)).padStart(2, "0");
  const ss = String(Math.floor(vidSec % 60)).padStart(2, "0");
  $("#vidTime").textContent = `${mm}:${ss}`;
  $$("#vidChaps button").forEach(b => b.classList.toggle("on", +b.dataset.c === curIdx));

  if (vidPlaying && lastSpokenChap !== curIdx) {
    lastSpokenChap = curIdx;
    speakScene(curIdx);
  }
}

function vidLoop(now) {
  if (!vidPlaying) return;
  if (!vidLastT) vidLastT = now;
  const dt = (now - vidLastT) / 1000;
  vidLastT = now;
  vidSec += dt;
  if (vidSec >= TOTAL_DUR) {
    vidSec = 0;
    lastSpokenChap = -1;
  }
  renderVidFrame();
  vidRaf = requestAnimationFrame(vidLoop);
}

function openVideoPlayer(startChap = 0) {
  $("#vidModal").style.display = "flex";
  vidSec = VID_SCENES.slice(0, startChap).reduce((a, s) => a + s.dur, 0);
  lastSpokenChap = -1;
  vidPlaying = true;
  vidLastT = 0;
  $("#vidPlay").textContent = "⏸ إيقاف";
  renderVidFrame();
  cancelAnimationFrame(vidRaf);
  vidRaf = requestAnimationFrame(vidLoop);
}

function closeVideoPlayer() {
  vidPlaying = false;
  cancelAnimationFrame(vidRaf);
  if ("speechSynthesis" in window) try { window.speechSynthesis.cancel(); } catch (e) {}
  $("#vidModal").style.display = "none";
}

$("#openVid").onclick = () => openVideoPlayer(0);
$("#auVid").onclick = () => openVideoPlayer(0);
$("#vidClose").onclick = closeVideoPlayer;
$("#vidPlay").onclick = () => {
  vidPlaying = !vidPlaying;
  $("#vidPlay").textContent = vidPlaying ? "⏸ إيقاف" : "▶ تشغيل";
  if (vidPlaying) {
    vidLastT = 0;
    vidRaf = requestAnimationFrame(vidLoop);
  } else if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
};
$("#vidVoice").onclick = () => {
  vidVoiceOn = !vidVoiceOn;
  const t = I18N[curLang];
  $("#vidVoice").textContent = vidVoiceOn ? t.vidVoiceOn : t.vidVoiceOff;
  if (!vidVoiceOn && "speechSynthesis" in window) try { window.speechSynthesis.cancel(); } catch (e) {}
  else if (vidPlaying) { lastSpokenChap = -1; }
};
$("#vidProg").oninput = e => {
  vidSec = (Number(e.target.value) / 1000) * TOTAL_DUR;
  lastSpokenChap = -1;
  renderVidFrame();
};
$("#vidChaps").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  const idx = +b.dataset.c;
  vidSec = VID_SCENES.slice(0, idx).reduce((a, s) => a + s.dur, 0);
  lastSpokenChap = -1;
  renderVidFrame();
};

let dp;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;$("#inst").hidden=false});
$("#inst").onclick=async()=>{
  if(dp){dp.prompt();await dp.userChoice;dp=null;$("#inst").hidden=true;}
  else{toast("من قائمة المتصفح اختر 'تثبيت التطبيق' أو 'إضافة إلى الشاشة الرئيسية'")}
};
if(window.matchMedia("(display-mode: standalone)").matches || navigator.standalone){$("#inst").hidden=true}
