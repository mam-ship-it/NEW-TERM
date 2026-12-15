(function(){
"use strict";
var URL_="https://zdsdxmrdxhbkqpxhrsce.supabase.co",ANON="sb_publishable_0ERVLbCG54UaPnYaJQzS-Q_QWgllhzi";
var NAMES={admin:"إدارة التمريض الإكلينيكية",comm:"تمريض صحة المجتمع",geri:"تمريض المسنين",psy:"التمريض النفسي الإكلينيكي"};
var DK="nt-daily.v1",NEED_PROGRESS=0.7,NEED_ACC=0.6,BADGES=[[3,"٣ أيام متتالية"],[7,"أسبوع كامل"],[14,"١٤ يوم"],[30,"شهر كامل"]];
function ls(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function sess(){return ls("modo-session.v1")}
function day(off){var d=new Date(Date.now()+(off||0)*864e5);try{return d.toLocaleDateString("en-CA",{timeZone:"Africa/Cairo"})}catch(e){return d.toISOString().slice(0,10)}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){var a=hash(seed);return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function clean(s){return String(s==null?"":s).replace(/\*\*/g,"")}
function ar(n){return String(n).replace(/\d/g,function(d){return"٠١٢٣٤٥٦٧٨٩"[d]})}
function lessons(c){var N=window.__NTC||{};return Array.isArray(N[c])?N[c]:[]}
function validQ(q){return q&&q.q&&Array.isArray(q.o)&&q.o.length>=2&&typeof q.a==="number"&&q.o[q.a]!=null}
function total(c){var n=0;lessons(c).forEach(function(l){(l.quiz||[]).forEach(function(q){if(validQ(q))n++})});return n}
function pool(){var p=[];Object.keys(NAMES).forEach(function(c){lessons(c).forEach(function(l){(l.quiz||[]).forEach(function(q){if(validQ(q))p.push({c:c,q:q})})})});return p}
function log(ev,m){var s=sess();if(!s||!s.token)return;try{fetch(URL_+"/rest/v1/rpc/log_event",{method:"POST",headers:{"Content-Type":"application/json",apikey:ANON,Authorization:"Bearer "+s.token},body:JSON.stringify({p_ev:ev,p_meta:m})}).catch(function(){})}catch(e){}}
function el(t,css,txt){var e=document.createElement(t);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e}
var BTN="border:0;border-radius:12px;padding:11px 16px;font:700 15px 'MODO Sans',system-ui,sans-serif;cursor:pointer;min-height:44px;";
var PRIMARY=BTN+"background:#2fd6ee;color:#032;",GHOST=BTN+"background:rgba(255,255,255,.1);color:#eaf4ff;";
function daily(){var d=ls(DK);if(!d||typeof d!=="object")d={streak:0,best:0,last:"",days:{}};return d}
function streakNow(){var d=daily();return(d.last===day(0)||d.last===day(-1))?d.streak:0}
function todays(){var s=sess()||{},p=pool(),r=rng(day(0)+"|"+(s.phone||"")),a=p.slice(),o=[];for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a.slice(0,5)}
var deferred=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferred=e});
var fab=null,ov=null,tab="daily",run=null;
function subjStats(c){var st=ls("modo-stats.v1")||{},q=st.q||{},re=new RegExp("^"+c+":\\d+$"),att=0,ok=0,bad=0;Object.keys(q).forEach(function(k){if(re.test(k)){att++;ok+=q[k].ok||0;bad+=q[k].bad||0}});var tot=total(c);return{tot:tot,att:att,prog:tot?Math.min(1,att/tot):0,acc:ok+bad?ok/(ok+bad):0}}
function eligible(s){return s.tot>0&&s.prog>=NEED_PROGRESS&&s.acc>=NEED_ACC}
function close(){if(ov){ov.remove();ov=null;run=null;refresh()}}
function open(){if(ov)return;ov=el("div","position:fixed;inset:0;z-index:2147483000;background:rgba(3,10,24,.82);display:flex;align-items:center;justify-content:center;padding:12px");ov.dir="rtl";ov.onclick=function(e){if(e.target===ov)close()};document.body.appendChild(ov);render()}
function render(){if(!ov)return;ov.textContent="";var card=el("div","width:100%;max-width:480px;max-height:92vh;overflow:auto;background:#0b2147;color:#eaf4ff;border:1px solid rgba(255,255,255,.14);border-radius:20px;padding:16px;font:600 15px/1.8 'MODO Sans',system-ui,sans-serif");
 var top=el("div","display:flex;gap:8px;align-items:center;margin-bottom:12px");var x=el("button",GHOST+"padding:6px 12px;min-height:36px","✕");x.onclick=close;
 [["daily","🔥 تحدي اليوم"],["cert","🎓 شهاداتي"]].forEach(function(t){var b=el("button",(tab===t[0]?PRIMARY:GHOST)+"flex:1",t[1]);b.onclick=function(){tab=t[0];run=null;render()};top.appendChild(b)});top.appendChild(x);card.appendChild(top);
 card.appendChild(tab==="daily"?viewDaily():viewCert());card.appendChild(installBox());ov.appendChild(card)}
function installBox(){var w=el("div","margin-top:14px");var ios=/iPad|iPhone|iPod/.test(navigator.userAgent),stand=window.matchMedia&&matchMedia("(display-mode: standalone)").matches||navigator.standalone;if(stand)return w;
 if(deferred){var b=el("button",GHOST+"width:100%","📲 ثبّت المنصة كتطبيق على جهازك");b.onclick=function(){deferred.prompt();deferred=null;render()};w.appendChild(b)}
 else if(ios){w.appendChild(el("div","font-size:13px;opacity:.8;text-align:center","📲 لتثبيت المنصة كتطبيق: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».")) }
 return w}
function viewDaily(){var w=el("div"),d=daily(),qs=todays();
 if(!qs.length){w.appendChild(el("p",null,"لسه مفيش أسئلة متاحة. ارجع بعد ما تفتح المواد."));return w}
 var done=d.last===day(0);
 var head=el("div","display:flex;justify-content:space-between;align-items:center;margin-bottom:10px");head.appendChild(el("div","font-size:18px;font-weight:800","تحدي اليوم"));head.appendChild(el("div","color:#ffd479;font-weight:800","🔥 "+ar(streakNow())+" يوم"));w.appendChild(head);
 if(done&&!run){w.appendChild(el("p","margin:8px 0","خلّصت تحدي النهارده بنتيجة "+ar(d.days[day(0)]||0)+" من "+ar(qs.length)+". ارجع بكرة لتحدي جديد وحافظ على السلسلة."));
  w.appendChild(el("p","opacity:.8;font-size:13px","أطول سلسلة ليك: "+ar(d.best)+" يوم"));
  var bw=el("div","display:flex;gap:8px;flex-wrap:wrap;margin-top:10px");BADGES.forEach(function(b){var on=d.best>=b[0];bw.appendChild(el("span","padding:6px 12px;border-radius:999px;font-size:13px;background:"+(on?"#2fd6ee":"rgba(255,255,255,.08)")+";color:"+(on?"#032":"#9fb4d6"),(on?"🏅 ":"🔒 ")+b[1]))});w.appendChild(bw);return w}
 if(!run)run={i:0,ok:0,sel:-1};
 var it=qs[run.i];
 if(!it){var fin=el("div");fin.appendChild(el("p","font-size:20px;font-weight:800;margin:8px 0","نتيجتك: "+ar(run.ok)+" من "+ar(qs.length)));
  if(!done){var dd=daily();dd.streak=(dd.last===day(-1))?dd.streak+1:1;dd.last=day(0);dd.best=Math.max(dd.best||0,dd.streak);dd.days=dd.days||{};dd.days[day(0)]=run.ok;sv(DK,dd);log("daily",run.ok+"/"+qs.length)}
  var dd2=daily();fin.appendChild(el("p",null,"🔥 سلسلتك: "+ar(dd2.streak)+" يوم"));var ok=el("button",PRIMARY+"width:100%","تمام");ok.onclick=close;fin.appendChild(ok);w.appendChild(fin);return w}
 w.appendChild(el("div","font-size:13px;opacity:.75;margin-bottom:4px","سؤال "+ar(run.i+1)+" من "+ar(qs.length)+" · "+NAMES[it.c]));
 var q=el("div","font-weight:800;margin:6px 0 10px",clean(it.q.q));q.dir="auto";w.appendChild(q);
 it.q.o.forEach(function(o,i){var ans=run.sel>=0,css=BTN+"display:block;width:100%;text-align:start;margin:6px 0;background:rgba(255,255,255,.08);color:#eaf4ff;";
  if(ans){if(i===it.q.a)css+="background:#1f9d62;";else if(i===run.sel)css+="background:#c0392b;"}
  var b=el("button",css,clean(o));b.dir="auto";b.disabled=ans;b.onclick=function(){run.sel=i;if(i===it.q.a)run.ok++;render()};w.appendChild(b)});
 if(run.sel>=0){if(it.q.why){var y=el("p","font-size:14px;opacity:.9;margin:8px 0",clean(it.q.why));y.dir="auto";w.appendChild(y)}
  var n=el("button",PRIMARY+"width:100%;margin-top:6px",run.i+1<qs.length?"التالي":"شوف نتيجتك");n.onclick=function(){run.i++;run.sel=-1;render()};w.appendChild(n)}
 return w}
function viewCert(){var w=el("div");w.appendChild(el("div","font-size:18px;font-weight:800;margin-bottom:4px","شهاداتي"));
 w.appendChild(el("p","font-size:13px;opacity:.8;margin:0 0 10px","الشهادة بتتفتح لما تحل "+ar(Math.round(NEED_PROGRESS*100))+"٪ من أسئلة المادة على الأقل بنسبة صح "+ar(Math.round(NEED_ACC*100))+"٪ أو أكتر."));
 var any=false;Object.keys(NAMES).forEach(function(c){var s=subjStats(c);if(!s.tot)return;any=true;var ok=eligible(s),b=el("div","border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:12px;margin:8px 0");
  b.appendChild(el("div","font-weight:800",NAMES[c]));var bar=el("div","height:8px;border-radius:6px;background:rgba(255,255,255,.12);margin:8px 0;overflow:hidden");bar.appendChild(el("div","height:100%;width:"+Math.round(s.prog*100)+"%;background:#2fd6ee"));b.appendChild(bar);
  b.appendChild(el("div","font-size:13px;opacity:.85","الإنجاز "+ar(Math.round(s.prog*100))+"٪ · نسبة الصح "+ar(Math.round(s.acc*100))+"٪"));
  var btn=el("button",(ok?PRIMARY:GHOST+"opacity:.5;")+"width:100%;margin-top:8px",ok?"⬇ حمّل الشهادة":"لسه مكتملتش");btn.disabled=!ok;btn.onclick=function(){cert(c,s,btn)};b.appendChild(btn);w.appendChild(b)});
 if(!any)w.appendChild(el("p",null,"افتح المواد وابدأ حل الأسئلة عشان تظهر هنا."));return w}
function cert(c,s,btn){var S=sess()||{},name=String(S.name||"").trim()||"طالب/ـة المنصة";btn.disabled=true;btn.textContent="جاري التجهيز…";
 var go=function(){try{var W=1600,H=1130,cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d");
  x.fillStyle="#fffdf6";x.fillRect(0,0,W,H);x.strokeStyle="#0b2147";x.lineWidth=14;x.strokeRect(40,40,W-80,H-80);x.strokeStyle="#2fb8d6";x.lineWidth=4;x.strokeRect(64,64,W-128,H-128);
  x.direction="rtl";x.textAlign="center";var F="'MODO Kufi','MODO Sans',system-ui,sans-serif";
  x.fillStyle="#0b2147";x.font="800 54px "+F;x.fillText("MODO AI",W/2,170);
  x.fillStyle="#2fb8d6";x.font="700 34px "+F;x.fillText("المنصة الأولى لتعليم التمريض",W/2,225);
  x.fillStyle="#0b2147";x.font="800 104px "+F;x.fillText("شهادة إتمام",W/2,380);
  x.fillStyle="#445";x.font="600 38px "+F;x.fillText("تشهد منصة MODO AI بأن",W/2,490);
  x.fillStyle="#0b2147";var fs=92;x.font="800 "+fs+"px "+F;while(x.measureText(name).width>W-300&&fs>40){fs-=4;x.font="800 "+fs+"px "+F}x.fillText(name,W/2,620);
  x.fillStyle="#445";x.font="600 38px "+F;x.fillText("قد أتمّ متطلبات مقرر",W/2,725);
  x.fillStyle="#0b2147";x.font="800 66px "+F;x.fillText(NAMES[c],W/2,815);
  x.fillStyle="#445";x.font="600 34px "+F;x.fillText("بنسبة إنجاز "+ar(Math.round(s.prog*100))+"٪ ونسبة إتقان "+ar(Math.round(s.acc*100))+"٪",W/2,890);
  var dt=new Date().toLocaleDateString("ar-EG",{year:"numeric",month:"long",day:"numeric"});x.font="600 30px "+F;x.fillText(dt,W/2,960);
  var id="MODO-"+c.toUpperCase()+"-"+(hash((S.phone||name)+c+day(0))%1e6).toString().padStart(6,"0");x.fillStyle="#889";x.font="600 24px system-ui,sans-serif";x.direction="ltr";x.fillText(id,W/2,1010);
  x.direction="rtl";x.font="600 22px "+F;x.fillText("شهادة إتمام ذاتي صادرة من المنصة، وليست شهادة جامعية معتمدة.",W/2,1050);
  cv.toBlob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="MODO-certificate-"+c+".png";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000);btn.disabled=false;btn.textContent="⬇ حمّل الشهادة";log("certificate",c)},"image/png")}catch(e){btn.disabled=false;btn.textContent="تعذر التجهيز، حاول تاني"}};
 if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load("800 60px 'MODO Kufi'"),document.fonts.load("600 30px 'MODO Kufi'")]).then(go,go)}else go()}
function refresh(){var s=sess(),N=window.__NTC||{},admin=!!document.querySelector(".ad-wrap"),show=!!(s&&s.token)&&N.count>0&&!admin;
 if(show&&!fab){fab=el("button","position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:9990;width:52px;height:52px;border-radius:50%;border:0;background:#0b2147;color:#ffd479;box-shadow:0 4px 16px rgba(0,0,0,.4);font:800 13px 'MODO Sans',system-ui,sans-serif;cursor:pointer;line-height:1.1");fab.setAttribute("aria-label","تحدي اليوم");fab.onclick=open;document.body.appendChild(fab)}
 if(fab){fab.style.display=show?"block":"none";var n=streakNow();fab.textContent="";fab.appendChild(el("div","font-size:18px","🔥"));fab.appendChild(el("div",null,ar(n)))}
 var lk=document.getElementById("nt-an");if(admin&&!lk){lk=el("a","position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:9990;background:#2fd6ee;color:#032;border-radius:999px;padding:10px 16px;font:800 14px system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.4)","📊 التحليلات");lk.id="nt-an";lk.href="analytics.html";lk.target="_blank";lk.rel="noopener";document.body.appendChild(lk)}if(!admin&&lk)lk.remove()}
function start(){refresh();setInterval(refresh,2500)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
})();
