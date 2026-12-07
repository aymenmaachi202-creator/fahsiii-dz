const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

const LANG_KEY="fahsi_lang";
let curLang=(()=>{try{return localStorage.getItem(LANG_KEY)||"ar"}catch(e){return"ar"}})();

const I18N={
  ar:{
    brandTitle:"فحصي",
    auLangLbl:"🌐 لغة التطبيق / Language:",
    openVid:"🎬 شرح التطبيق",
    inst:"📲 تثبيت",
    rst:"↺ جديد",
    out:"⎋ خروج",
    bk:"→ رجوع",
    entClient:"🚗 دخول الزبون",
    entProv:"🧰 دخول الفاحص",
    entAdm:"👑 دخول المؤسسة",
    tin:"تسجيل الدخول",
    tup:"إنشاء حساب",
    lblAr:"نوع الحساب",
    optClient:"طالب خدمة (أريد فحص سيارة)",
    optProv:"مقدّم خدمة (فاحص / ميكانيكي)",
    lblAn:"الاسم واللقب",
    lblAp:"رقم الهاتف",
    lblAw:"الولاية",
    lblApw:"كلمة السر",
    agoIn:"دخول",
    agoUp:"إنشاء الحساب",
    auVid:"🎬 شاهد الفيديو التوضيحي (HD)",
    qvf:"🔎 تحقق من تقرير موثّق",
    qadm:"👑 دخول المؤسسة (تجريبي)",
    auHint:"نسخة تجريبية MVP · حساب المؤسسة للتجربة: admin / admin123",
    hCar:"🚗 بيانات السيارة",
    pCar:"أدخل أو راجع بيانات السيارة قيد الفحص، أو جرّب سيناريو جاهزاً:",
    lblM:"الماركة والموديل",
    lblY:"سنة الصنع",
    lblKm:"المسافة المقطوعة (كم)",
    lblW:"الولاية (69)",
    lblFu:"الوقود",
    lblVin:"رقم الهيكل VIN (اختياري)",
    btnNextBody:"التالي: مخطط الهيكل ←",
    hBody:"🎯 مخطط الهيكل التفاعلي",
    pBody:"انقر على أي جزء ليتغير وضعه وتُحتسب تكلفة الإصلاح التقديرية بالدينار.",
    kPart:"الجزء المحدد",
    kRepair:"إصلاحات الهيكل",
    btnNextChk:"التالي: نقاط الفحص ←",
    hChk:"✅ 25 نقطة فحص · 5 محاور",
    pChk:"✓ سليم · ! ملاحظة · ✗ مشكلة. النقاط المعلّمة بـ«حرجة» قد تُوقف الصفقة.",
    btnNextPho:"التالي: الصور ←",
    hPho:"📷 صور السيارة (360°)",
    pPho:"صوّر 18 زاوية: الخارج والداخل والأسفل والمحرك. تُحفظ على جهازك فقط.",
    v360:"▶ عرض دوّار 360°",
    btnNextFee:"التالي: ثمن الفحص ←",
    hFee:"💵 ثمن الفحص / عمل الفاحص",
    pFee:"أدخل ثمن الخدمة أو الفحص الكلي المستحق (بالدينار الجزائري). هذا الحقل إلزامي لإتمام التقرير والمصادقة عليه.",
    kJob:"الطلب الحالي",
    kRef:"تسعيرة الخدمة المرجعية",
    lblIfee:"ثمن الفحص / الخدمة الكلي (دج) *",
    sIfee:"يُدرج هذا المبلغ في التقرير النهائي وتتحقق منه المؤسسة قبل المصادقة وإرساله للزبون.",
    useRefFee:"اعتماد التسعيرة المرجعية",
    btnNextRep:"التالي: معاينة التقرير وإرساله ←",
    hRep:"📄 التقرير النهائي",
    pRep:"تأكد من إدخال ثمن عمل الفاحص وملاحظاتك، ثم احفظ المسودة أو أرسل التقرير للمؤسسة للمصادقة عليه.",
    lblRfee:"ثمن عمل الفاحص (دج) *",
    lblInote:"ملاحظات الفاحص (تظهر في التقرير)",
    sv:"📤 إرسال للمؤسسة للمصادقة",
    svDraft:"💾 حفظ التقرير (مسودة)",
    dlRep:"⬇ تنزيل ملف",
    cp:"📋 نسخ",
    pr:"🖨 طباعة / PDF",
    hOwn:"👑 لوحة المالك (المؤسسة)",
    pOwn:"إدارة مبسطة: قبول الطلبات وتوجيهها للفاحصين، وتدقيق التقارير والمصادقة عليها.",
    hOwnAct:"⚡ طلبات تحتاج إجراءً الآن",
    hOwnUsr:"🆕 حسابات بانتظار الموافقة",
    hOwnLog:"📋 سجل الطلبات والتوجيه السريع",
    thId:"الرقم",thCar:"السيارة والزبون",thSt:"الحالة",thRt:"توجيه للفاحص",
    btnAllOrd:"📥 كل الطلبات",btnAllUsr:"👥 المستخدمون",csv:"📋 نسخ CSV",pin:"🔑 كلمة السر",
    hReq:"📝 طلب فحص جديد",
    pReq:"أدخل بيانات السيارة ومكان اللقاء، وسيُراجع الطلب ويُوجّه إلى فاحص معتمد.",
    lblRm:"الماركة والموديل",lblRy:"سنة الصنع",lblRw:"الولاية",lblRs:"نوع الخدمة",
    lblRn:"ملاحظات إضافية (اختياري)",lblRpl:"📍 اسم مكان اللقاء / الفحص",
    lblRmap:"رابط الموقع على خرائط غوغل (اختياري)",rgeo:"📍 استخدم موقعي الحالي",
    lblRdt:"الموعد المناسب",lblRcp:"طريقة التنسيق",rsub:"إرسال الطلب ✓",
    hMy:"📂 طلباتي",pMy:"تابع حالة طلباتك واطّلع على تقرير الفحص الموثّق عند مصادقة المؤسسة عليه.",btnNewReq:"+ طلب جديد",
    hJob:"🧰 مهامي",pJob:"الطلبات الموجّهة إليك. اقبل الطلب، أنجز الفحص وحدد ثمن الخدمة، ثم أرسل التقرير للمؤسسة للمصادقة.",
    hOrd:"📥 إدارة الطلبات والمصادقة",pOrd:"قبول الطلب ← توجيه سلس للفاحص ← قبول الفاحص ← تدقيق التقرير وثمن الفحص ← المصادقة والإرسال للزبون.",
    hBroadcast:"📣 إرسال إشعار جماعي",lblBt:"إلى",lblBm:"الرسالة",bsn:"إرسال",
    hRv:"⭐ التقييمات والمراجعات والتوصية",pRv:"نجوم وتعليقات وتوصيات الزبائن والفاحصين حول جودة الخدمة.",
    bAddRv:"💬 أضف تقييمك وتعليقك العام حول الخدمة",sAddRv:"رأيك يساعد الآخرين في اختيار فحصي والتوصية بالخدمة.",
    lblGrvRec:"أوصي باستخدام تطبيق فحصي للآخرين 👍",grv_btn:"نشر التقييم والتوصية ✓",rvShare:"📲 مشاركة التطبيق",
    hQry:"💬 استفسارات المستخدمين",pQry:"الأسئلة المحوّلة من المساعد الذكي. ردّك يصل صاحب السؤال فوراً.",
    hUsr:"👥 المستخدمون",pUsr:"وافق على حسابات الفاحصين أو أوقفها.",
    hProf:"⚙️ الملف الشخصي وإعدادات الحساب",pProf:"تعديل بياناتك الشخصية، إدارة التقارير والطلبات المحفوظة، ومشاركة التطبيق.",
    lblPname:"الاسم واللقب",lblPphone:"رقم الهاتف",lblPwil:"الولاية",lblPbio:"نبذة / تخصص (اختياري)",
    p_save:"💾 حفظ التعديلات",p_pw:"🔑 تغيير كلمة السر",
    bShareApp:"📲 أعجبتك الخدمة؟ شارك التطبيق وأوصِ به",sShareApp:"ساهم في حماية المشترين من الغش عبر مشاركة رابط تطبيق «فحصي» مع أصدقائك.",
    sh_app:"📤 مشاركة التطبيق",wa_app:"💬 توصية عبر واتساب",cp_app:"📋 نسخ رسالة التوصية",
    hSaved:"🗂️ التقارير والطلبات المحفوظة",pSaved:"يمكنك الرجوع لأي تقرير محفوظ أو طلب لتعديله أو تنزيله.",
    hNt:"🔔 الإشعارات",nrd:"تعليم الكل كمقروء",nbr:"تفعيل إشعارات المتصفح",nx:"إغلاق",
    bBot:"🤖 مساعد فحصي",ciPh:"اسأل عن التطبيق...",
    hVf:"🔎 التحقق من تقرير",pVf:"أدخل رمز التوثيق (مثال: FH-AB12-CD34-EF56) للتأكد من أصالة التقرير وأنه لم يُعدَّل.",vfg:"تحقق",vfx:"إغلاق",
    vidHead:"🎬 الدليل المرئي لتطبيق فحصي",vidVoiceOn:"🔊 صوت",vidVoiceOff:"🔇 صامت",vidClose:"✕ إغلاق",
    nav:{req:"طلب جديد",my:"طلباتي",rv:"التقييمات",prof:"حسابي",job:"مهامي",car:"السيارة",body:"الهيكل",chk:"الفحص",pho:"الصور",fee:"ثمن الفحص",rep:"التقرير",own:"لوحة المالك",ord:"الطلبات",qry:"الاستفسارات",usr:"المستخدمون"},
    roles:{client:"طالب خدمة",provider:"فاحص معتمد",admin:"المؤسسة"},
    langSwitched:"تم التبديل إلى العربية ✓"
  },
  en:{
    brandTitle:"Fahsi",
    auLangLbl:"🌐 App Language / اللغة:",
    openVid:"🎬 App Guide",
    inst:"📲 Install",
    rst:"↺ New",
    out:"⎋ Logout",
    bk:"← Back",
    entClient:"🚗 Client Login",
    entProv:"🧰 Examiner Login",
    entAdm:"👑 Institution",
    tin:"Sign In",
    tup:"Sign Up",
    lblAr:"Account Type",
    optClient:"Client (Request Car Inspection)",
    optProv:"Service Provider (Examiner / Mechanic)",
    lblAn:"Full Name",
    lblAp:"Phone Number",
    lblAw:"Wilaya (Province)",
    lblApw:"Password",
    agoIn:"Sign In",
    agoUp:"Create Account",
    auVid:"🎬 Watch HD Guide Video",
    qvf:"🔎 Verify Certified Report",
    qadm:"👑 Institution Demo Login",
    auHint:"MVP Demo · Institution demo credentials: admin / admin123",
    hCar:"🚗 Vehicle Details",
    pCar:"Enter or review vehicle details under inspection, or load a preset scenario:",
    lblM:"Brand & Model",
    lblY:"Year of Manufacture",
    lblKm:"Mileage (km)",
    lblW:"Wilaya (69)",
    lblFu:"Fuel Type",
    lblVin:"Chassis Number VIN (Optional)",
    btnNextBody:"Next: Body Diagram →",
    hBody:"🎯 Interactive Body Diagram",
    pBody:"Tap any panel to cycle its condition and calculate estimated repair cost in DZD.",
    kPart:"Selected Part",
    kRepair:"Body Repairs",
    btnNextChk:"Next: Inspection Points →",
    hChk:"✅ 25 Checkpoints · 5 Axes",
    pChk:"✓ Good · ! Note · ✗ Issue. Items marked 'Critical' may halt the deal.",
    btnNextPho:"Next: Vehicle Photos →",
    hPho:"📷 Vehicle Photos (360°)",
    pPho:"Capture 18 angles: exterior, interior, undercarriage & engine. Stored locally on your device.",
    v360:"▶ 360° Spin Viewer",
    btnNextFee:"Next: Inspection Fee →",
    hFee:"💵 Inspection / Examiner Fee",
    pFee:"Enter the total inspection service fee (in DZD). Required before submitting for approval.",
    kJob:"Current Order",
    kRef:"Reference Service Rate",
    lblIfee:"Total Inspection Fee (DZD) *",
    sIfee:"This amount is included in the final report and verified by the institution before sending to the client.",
    useRefFee:"Use Reference Rate",
    btnNextRep:"Next: Preview & Submit Report →",
    hRep:"📄 Final Inspection Report",
    pRep:"Confirm the examiner fee and technical notes, then save as draft or submit to the institution.",
    lblRfee:"Examiner Fee (DZD) *",
    lblInote:"Examiner Notes (Shown in Report)",
    sv:"📤 Submit to Institution",
    svDraft:"💾 Save Draft",
    dlRep:"⬇ Download File",
    cp:"📋 Copy",
    pr:"🖨 Print / PDF",
    hOwn:"👑 Owner Dashboard (Institution)",
    pOwn:"Streamlined management: approve requests, assign examiners, and certify inspection reports.",
    hOwnAct:"⚡ Requests Needing Action Now",
    hOwnUsr:"🆕 Accounts Pending Approval",
    hOwnLog:"📋 Orders & Quick Assignment",
    thId:"ID",thCar:"Vehicle & Client",thSt:"Status",thRt:"Assign Examiner",
    btnAllOrd:"📥 All Orders",btnAllUsr:"👥 Users",csv:"📋 Copy CSV",pin:"🔑 Password",
    hReq:"📝 New Inspection Request",
    pReq:"Enter vehicle details and meeting point; our team will review and assign a certified examiner.",
    lblRm:"Brand & Model",lblRy:"Year",lblRw:"Wilaya",lblRs:"Service Type",
    lblRn:"Additional Notes (Optional)",lblRpl:"📍 Meeting / Inspection Location",
    lblRmap:"Google Maps Link (Optional)",rgeo:"📍 Use My Current GPS Location",
    lblRdt:"Preferred Date & Time",lblRcp:"Coordination Method",rsub:"Submit Request ✓",
    hMy:"📂 My Requests",pMy:"Track your request status and view your certified report once approved.",btnNewReq:"+ New Request",
    hJob:"🧰 My Tasks",pJob:"Assigned inspection jobs. Accept the order, perform the check, set the fee, and submit.",
    hOrd:"📥 Order Management & Certification",pOrd:"Approve request → Assign examiner → Examiner accepts → Verify report & fee → Certify & send.",
    hBroadcast:"📣 Send Broadcast Notification",lblBt:"Recipients",lblBm:"Message",bsn:"Send",
    hRv:"⭐ Ratings, Reviews & Recommendations",pRv:"Star ratings, reviews, and recommendations from clients and examiners.",
    bAddRv:"💬 Add Your General Service Review",sAddRv:"Your feedback helps others trust AutoCheck DZ.",
    lblGrvRec:"I recommend AutoCheck DZ to others 👍",grv_btn:"Publish Review ✓",rvShare:"📲 Share App",
    hQry:"💬 User Inquiries",pQry:"Questions escalated from the AI Assistant. Replies reach the user immediately.",
    hUsr:"👥 Users",pUsr:"Approve or suspend examiner and client accounts.",
    hProf:"⚙️ Profile & Account Settings",pProf:"Edit your personal info, manage saved reports/orders, and share the app.",
    lblPname:"Full Name",lblPphone:"Phone Number",lblPwil:"Wilaya",lblPbio:"Bio / Specialty (Optional)",
    p_save:"💾 Save Changes",p_pw:"🔑 Change Password",
    bShareApp:"📲 Enjoying the service? Share & Recommend",sShareApp:"Help protect car buyers from fraud by sharing AutoCheck DZ with friends.",
    sh_app:"📤 Share App",wa_app:"💬 Share via WhatsApp",cp_app:"📋 Copy Invite Text",
    hSaved:"🗂️ Saved Reports & Requests",pSaved:"Reopen any saved draft or order to edit or download.",
    hNt:"🔔 Notifications",nrd:"Mark All Read",nbr:"Enable Browser Alerts",nx:"Close",
    bBot:"🤖 Fahsi Assistant",ciPh:"Ask about the app...",
    hVf:"🔎 Verify Report Authenticity",pVf:"Enter the verification code (e.g., FH-AB12-CD34-EF56) to validate SHA-256 integrity.",vfg:"Verify",vfx:"Close",
    vidHead:"🎬 AutoCheck DZ Visual Guide",vidVoiceOn:"🔊 Sound",vidVoiceOff:"🔇 Muted",vidClose:"✕ Close",
    nav:{req:"New Request",my:"My Orders",rv:"Reviews",prof:"Profile",job:"My Tasks",car:"Vehicle",body:"Body",chk:"Checklist",pho:"Photos",fee:"Fee",rep:"Report",own:"Dashboard",ord:"Orders",qry:"Inquiries",usr:"Users"},
    roles:{client:"Client",provider:"Certified Examiner",admin:"Institution"},
    langSwitched:"Switched to English ✓"
  }
};

function applyLang(lang, showToast=false){
  curLang = lang==="en" ? "en" : "ar";
  try{localStorage.setItem(LANG_KEY, curLang)}catch(e){}
  document.documentElement.lang = curLang;
  document.documentElement.dir = curLang==="ar" ? "rtl" : "ltr";

  $$("[data-lang]").forEach(b=>b.classList.toggle("on", b.dataset.lang===curLang));

  const t = I18N[curLang];
  const st = (sel, v)=>{const el=$(sel); if(el && v!==undefined) el.textContent=v;};
  const sp = (sel, v)=>{const el=$(sel); if(el && v!==undefined) el.placeholder=v;};

  st("#brandTitle", t.brandTitle);
  st("#auLangLbl", t.auLangLbl);
  st("#openVid", t.openVid);
  st("#inst", t.inst);
  st("#rst", t.rst);
  st("#out", t.out);
  st("#bk", t.bk);

  st("#entClient", t.entClient);
  st("#entProv", t.entProv);
  st("#entAdm", t.entAdm);
  st("#tin", t.tin);
  st("#tup", t.tup);
  st("#lblAr", t.lblAr);
  st("#optClient", t.optClient);
  st("#optProv", t.optProv);
  st("#lblAn", t.lblAn);
  st("#lblAp", t.lblAp);
  st("#lblAw", t.lblAw);
  st("#lblApw", t.lblApw);
  st("#ago", typeof mode!=="undefined" && mode==="up" ? t.agoUp : t.agoIn);
  st("#auVid", t.auVid);
  st("#qvf", t.qvf);
  st("#qadm", t.qadm);
  st("#auHint", t.auHint);
  st("#auTitle", t.brandTitle);

  st("#hCar", t.hCar); st("#pCar", t.pCar);
  st("#lblM", t.lblM); st("#lblY", t.lblY); st("#lblKm", t.lblKm);
  st("#lblW", t.lblW); st("#lblFu", t.lblFu); st("#lblVin", t.lblVin);
  st("#btnNextBody", t.btnNextBody);

  st("#hBody", t.hBody); st("#pBody", t.pBody);
  st("#kPart", t.kPart); st("#kRepair", t.kRepair);
  st("#btnNextChk", t.btnNextChk);

  st("#hChk", t.hChk); st("#pChk", t.pChk); st("#btnNextPho", t.btnNextPho);
  st("#hPho", t.hPho); st("#pPho", t.pPho); st("#v360", t.v360); st("#btnNextFee", t.btnNextFee);

  st("#hFee", t.hFee); st("#pFee", t.pFee); st("#kJob", t.kJob); st("#kRef", t.kRef);
  st("#lblIfee", t.lblIfee); st("#sIfee", t.sIfee); st("#useRefFee", t.useRefFee); st("#btnNextRep", t.btnNextRep);

  st("#hRep", t.hRep); st("#pRep", t.pRep); st("#lblRfee", t.lblRfee); st("#lblInote", t.lblInote);
  st("#sv", t.sv); st("#svDraft", t.svDraft); st("#dlRep", t.dlRep); st("#cp", t.cp); st("#pr", t.pr);

  st("#hOwn", t.hOwn); st("#pOwn", t.pOwn); st("#hOwnAct", t.hOwnAct); st("#hOwnUsr", t.hOwnUsr); st("#hOwnLog", t.hOwnLog);
  st("#thId", t.thId); st("#thCar", t.thCar); st("#thSt", t.thSt); st("#thRt", t.thRt);
  st("#btnAllOrd", t.btnAllOrd); st("#btnAllUsr", t.btnAllUsr); st("#csv", t.csv); st("#pin", t.pin);

  st("#hReq", t.hReq); st("#pReq", t.pReq); st("#lblRm", t.lblRm); st("#lblRy", t.lblRy);
  st("#lblRw", t.lblRw); st("#lblRs", t.lblRs); st("#lblRn", t.lblRn); st("#lblRpl", t.lblRpl);
  st("#lblRmap", t.lblRmap); st("#rgeo", t.rgeo); st("#lblRdt", t.lblRdt); st("#lblRcp", t.lblRcp); st("#rsub", t.rsub);

  st("#hMy", t.hMy); st("#pMy", t.pMy); st("#btnNewReq", t.btnNewReq);
  st("#hJob", t.hJob); st("#pJob", t.pJob);
  st("#hOrd", t.hOrd); st("#pOrd", t.pOrd); st("#hBroadcast", t.hBroadcast); st("#lblBt", t.lblBt); st("#lblBm", t.lblBm); st("#bsn", t.bsn);
  st("#hRv", t.hRv); st("#pRv", t.pRv); st("#bAddRv", t.bAddRv); st("#sAddRv", t.sAddRv);
  st("#lblGrvRec", t.lblGrvRec); st("#grv_btn", t.grv_btn); st("#rvShare", t.rvShare);
  st("#hQry", t.hQry); st("#pQry", t.pQry);
  st("#hUsr", t.hUsr); st("#pUsr", t.pUsr);
  st("#hProf", t.hProf); st("#pProf", t.pProf); st("#lblPname", t.lblPname); st("#lblPphone", t.lblPphone);
  st("#lblPwil", t.lblPwil); st("#lblPbio", t.lblPbio); st("#p_save", t.p_save); st("#p_pw", t.p_pw);
  st("#bShareApp", t.bShareApp); st("#sShareApp", t.sShareApp); st("#sh_app", t.sh_app); st("#wa_app", t.wa_app); st("#cp_app", t.cp_app);
  st("#hSaved", t.hSaved); st("#pSaved", t.pSaved);

  st("#hNt", t.hNt); st("#nrd", t.nrd); st("#nbr", t.nbr); st("#nx", t.nx);
  st("#bBot", t.bBot); sp("#ci", t.ciPh);
  st("#hVf", t.hVf); st("#pVf", t.pVf); st("#vfg", t.vfg); st("#vfx", t.vfx);
  st("#vidHead", t.vidHead); st("#vidClose", t.vidClose);
  if(typeof vidVoiceOn!=="undefined") st("#vidVoice", vidVoiceOn ? t.vidVoiceOn : t.vidVoiceOff);

  if(typeof me!=="undefined" && me){
    $("#who").textContent="👤 "+me.name+" · "+(t.roles[me.role]||RL[me.role]);
    setNav();
  }
  if(showToast) toast(t.langSwitched);
}

document.addEventListener("click",e=>{
  const lb=e.target.closest("[data-lang]");
  if(lb) applyLang(lb.dataset.lang, true);
});

const fm=n=>Math.round(Number(n)||0).toLocaleString("en-US")+(curLang==="en"?" DZD":" دج");
const tm=t=>new Date(t).toLocaleString(curLang==="en"?"en-GB":"ar-DZ",{hour:"2-digit",minute:"2-digit",day:"numeric",month:"short"});
const SLA=30*6e4,REM_ADM=5*6e4,REM_PRV=15*6e4,REM_RATE=36e5;
const stc=s=>s==4?"":(s==5||s==0?"r":"w");
const avgR=a=>a.length?(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1)+"★":"—";
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);
let tt;const toast=m=>{const t=$("#ts");t.textContent=m;t.style.display="block";clearTimeout(tt);tt=setTimeout(()=>t.style.display="none",2600)};

const WIL=["أدرار","الشلف","الأغواط","أم البواقي","باتنة","بجاية","بسكرة","بشار","البليدة","البويرة","تمنراست","تبسة","تلمسان","تيارت","تيزي وزو","الجزائر","الجلفة","جيجل","سطيف","سعيدة","سكيكدة","سيدي بلعباس","عنابة","قالمة","قسنطينة","المدية","مستغانم","المسيلة","معسكر","ورقلة","وهران","البيض","إليزي","برج بوعريريج","بومرداس","الطارف","تندوف","تيسمسيلت","الوادي","خنشلة","سوق أهراس","تيبازة","ميلة","عين الدفلى","النعامة","عين تموشنت","غرداية","غليزان","تيميمون","برج باجي مختار","أولاد جلال","بني عباس","إن صالح","إن قزام","تقرت","جانت","المغير","المنيعة","الأبيض سيدي الشيخ","قصر الشلالة","عين وسارة","مسعد","قصر البخاري","البويرة (دائرة)","بئر العاتر","العريشة","تازولت","وادي ريغ","سيدي عيسى"];

const ZN=[
  ["ft","الصدام الأمامي","<path d='M48 16h104c10 0 18 8 18 18v12H30V34c0-10 8-18 18-18z'/>",[15000,35000,70000]],
  ["hd","غطاء المحرك","<path d='M34 50h132l-6 66H40z'/>",[20000,45000,90000]],
  ["rf","السقف","<rect x='46' y='124' width='108' height='84' rx='12'/>",[25000,60000,130000]],
  ["tr","الصندوق الخلفي","<path d='M40 214h120l6 62H34z'/>",[18000,40000,80000]],
  ["rt","الصدام الخلفي","<path d='M30 280h140v12c0 10-8 18-18 18H48c-10 0-18-8-18-18z'/>",[15000,35000,70000]],
  ["fl","رفرف أمامي أيسر","<path d='M14 54l16-4 6 62H18c-5 0-8-4-7-9z'/>",[12000,28000,55000]],
  ["dl","باب أمامي أيسر","<rect x='14' y='120' width='22' height='74' rx='4'/>",[14000,32000,65000]],
  ["rl","باب خلفي أيسر","<path d='M14 198h22v74H19c-4 0-7-3-7-7z'/>",[14000,32000,65000]],
  ["ql","ربع خلفي أيسر","<path d='M12 276h24v6l-4 18c-2 6-8 8-14 6l-6-4z'/>",[15000,35000,75000]],
  ["fr","رفرف أمامي أيمن","<path d='M186 54l-16-4-6 62h18c5 0 8-4 7-9z'/>",[12000,28000,55000]],
  ["dr","باب أمامي أيمن","<rect x='164' y='120' width='22' height='74' rx='4'/>",[14000,32000,65000]],
  ["rr","باب خلفي أيمن","<path d='M164 198h22v74h-17c-4 0-7-3-7-7z'/>",[14000,32000,65000]],
  ["qr","ربع خلفي أيمن","<path d='M188 276h-24v6l4 18c2 6 8 8 14 6l6-4z'/>",[15000,35000,75000]]
];
const ZC=["#0f766e","#ca8a04","#ea580c","#be185d"],ZL=["سليم","خدش","تعديل","رش/استبدال"];

const AX=[
  ["الهيكل والشاسيه",[["استقامة الشاسيه واللونغرون",20000,60000,1],["الزجاج الأمامي والجانبي",4000,14000],["خلوّ الهيكل من الصدأ واللحام",8000,25000],["تناسق الفجوات بين الأبواب",5000,15000],["حالة المصابيح الأمامية والخلفية",4000,12000]]],
  ["المحرك وناقل الحركة",[["تشغيل المحرك وثبات الدوران",10000,45000,1],["عدم وجود دخان أزرق أو أسود",15000,70000,1],["خلوّ المحرك من تسرب الزيت",8000,30000],["سلامة نظام التبريد والرادياتور",7000,25000,1],["سلاسة نقل السرعات والكلتش",12000,55000,1]]],
  ["التعليق والمكابح والعجلات",[["حالة أقراص وبطانات المكابح",8000,22000,1],["الممتصات والأذرع (Amortisseurs)",10000,30000],["خلوّ التوجيه من اللعب والاهتزاز",8000,25000,1],["عمق نقشة الإطارات الأربع",6000,24000],["تآكل الإطارات غير المنتظم",5000,15000]]],
  ["الكهرباء والمقصورة",[["البطارية ونظام الشحن (Alternateur)",4000,12000],["المكيّف والتدفئة والتهوية",5000,18000],["النوافذ والسنترال والمرايا",3000,9000],["العدادات والإنارة الداخلية",2500,7000],["المقاعد والأحزمة وسلامة الوسائد",4000,15000,1]]],
  ["الوثائق وتجربة القيادة",[["مطابقة رقم الهيكل VIN للوثائق",0,0,1],["البطاقة الرمادية والتأمين والمراقبة",0,0,1],["ثبات السيارة على الطريق والفرملة",10000,35000,1],["الضجيج والأصوات غير الطبيعية",6000,20000],["الفحص الإلكتروني OBD",5000,15000]]]
];

const PH=[
  ["f","🚗","الأمام","زاوية أمامية كاملة"],
  ["b","🚙","الخلف","زاوية خلفية كاملة"],
  ["l","⬅️","اليسار","الجانب الأيسر كاملاً"],
  ["r","➡️","اليمين","الجانب الأيمن كاملاً"],
  ["fl","📐","أمامي يسار","قطري أمامي أيسر"],
  ["fr","📐","أمامي يمين","قطري أمامي أيمن"],
  ["bl","📐","خلفي يسار","قطري خلفي أيسر"],
  ["br","📐","خلفي يمين","قطري خلفي أيمن"],
  ["en","🔧","المحرك","حجرة المحرك بوضوح"],
  ["od","🔢","العداد","قراءة الكيلومتراج"],
  ["df","🪟","باب السائق","البطانة والعتبة"],
  ["da","🚪","المقصورة الأمامية","اللوحة والمقاعد"],
  ["dp","🛋️","المقاعد الخلفية","الحالة والنظافة"],
  ["tr","🧳","الصندوق","الأرضية والعجلة الاحتياطية"],
  ["u1","⬇️","الأسفل أمام","الشاسيه والمحرك من الأسفل"],
  ["u2","⬇️","الأسفل وسط","العتبات والأرضية"],
  ["u3","⬇️","الأسفل خلف","التعليق الخلفي والعادم"],
  ["vn","🆔","رقم VIN","لوحة رقم الهيكل"]
];

const SC=[
  {n:"سيناريو 1: سيارة نظيفة وموثوقة",d:"رينو كليو 4 · 2019 · 85,000 كم · قسنطينة",fee:3500,car:{m:"رينو كليو 4",y:2019,km:85000,w:24,fu:"بنزين"},z:{},c:{}},
  {n:"سيناريو 2: ملاحظات متوسطة وتكلفة إصلاح",d:"داسيا لوغان · 2017 · 165,000 كم · سطيف",fee:3500,car:{m:"داسيا لوغان",y:2017,km:165000,w:18,fu:"ديزل"},z:{ft:1,dl:2,qr:1},c:{"1.2":2,"2.0":2,"3.1":2,"4.4":2}},
  {n:"سيناريو 3: أعطال حرجة تستوجب الحذر",d:"هيونداي i20 · 2015 · 240,000 كم · الجزائر",fee:3500,car:{m:"هيونداي i20",y:2015,km:240000,w:15,fu:"بنزين"},z:{hd:3,fl:2,rf:1},c:{"0.0":3,"1.1":3,"2.2":2,"4.0":3}}
];

const SK="fahsi3s",PK="fahsi3p";
let S=(()=>{try{return JSON.parse(localStorage[SK])||null}catch(e){return null}})()||{car:{y:2018,w:24,fu:"بنزين"},z:{},c:{},fee:""};
let P=(()=>{try{return JSON.parse(localStorage[PK])||{}}catch(e){return{}}})();
const save=()=>{try{localStorage[SK]=JSON.stringify(S)}catch(e){}};
const savP=()=>{try{localStorage[PK]=JSON.stringify(P)}catch(e){}};
