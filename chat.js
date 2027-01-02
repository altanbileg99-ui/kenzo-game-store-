/* ТУСЛАХ: бэлэн асуулт, хариулт. index.html-ийн rent, uc, links өгөгдлийг ашиглана. Чөлөөт асуултад worker/index.js-ийн AI хариулна */
(()=>{
const css=document.createElement("style");css.textContent=`
#kzb{position:fixed;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);width:56px;height:56px;border-radius:50%;background:linear-gradient(#ff8a33,#ea5f08);color:#1a0c00;display:grid;place-items:center;box-shadow:0 4px 18px #000a;z-index:5}
.p-home #kzb{bottom:calc(env(safe-area-inset-bottom,0px) + 18px)}.p-panel #kzb{display:none}
#kzc{position:fixed;inset:0;z-index:50;background:#120e0d;color:var(--txt);display:flex;flex-direction:column;max-width:560px;margin:0 auto;padding-top:env(safe-area-inset-top,0px)}
#kzc .kh{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 16px;border-bottom:1px solid var(--line)}#kzc .kh div{flex:1}#kzc .kh small{display:block;color:var(--mut);font-size:12px}#kzc .kh button{background:none;width:44px;height:44px;font-size:26px;line-height:1}
#kzl{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px;display:flex;flex-direction:column;gap:8px}
#kzl p{max-width:86%;padding:10px 13px;border-radius:14px;white-space:pre-line;overflow-wrap:anywhere;background:#2a231f;align-self:flex-start}#kzl p.u{background:#ea5f08;color:#1a0c00;align-self:flex-end}#kzl p.w{color:var(--mut)}
#kzl .kb{display:flex;flex-wrap:wrap;gap:8px}#kzl .kb button{background:#14100f;border:1px solid #7d4a20;color:var(--gold);border-radius:11px;padding:0 14px;min-height:42px;font-weight:600;font-size:14px;text-align:left}
#kzq{border-top:1px solid var(--line);background:#181310;padding:10px 12px calc(env(safe-area-inset-bottom,0px) + 12px)}#kzq b{display:block;font-size:13px;color:var(--mut);margin-bottom:8px}#kzq div{display:grid;grid-template-columns:1fr 1fr;gap:8px}#kzq #kza{width:100%;margin-top:8px;background:linear-gradient(#ff8a33,#ea5f08);border-color:#ffb37a;color:#1a0c00;text-align:center;font-size:15px}#kzc.wr #kzq{display:none}
/* Туслах нээлттэй үед ард байгаа зурагтай хуудсыг зурахгүй: утсанд хөнгөн */
.kzo body>:not(#kzc){display:none!important}
#kzf{display:flex;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line)}#kzf textarea{display:block;margin:0;flex:1;min-width:0;resize:none;color-scheme:light;background:#fff;color:#000;-webkit-text-fill-color:#000;caret-color:#f97316;font-size:19px;font-weight:600;line-height:1.3;border:2px solid var(--gold);border-radius:12px;padding:10px 12px;outline:0}#kzf textarea::placeholder{color:#555;-webkit-text-fill-color:#555;font-weight:400;opacity:1}#kzf textarea:focus::placeholder{color:transparent;-webkit-text-fill-color:transparent}#kzf .btn{width:auto;flex:none;padding:0 16px;min-height:46px}
#kzq button{background:#2a231f;border:1px solid #7d4a20;border-radius:11px;color:var(--gold);min-height:46px;padding:6px 10px;font-weight:600;font-size:14px;line-height:1.2;text-align:left}`;
document.head.append(css);
document.body.insertAdjacentHTML("beforeend",`<button id="kzb" aria-label="Тусламж, түгээмэл асуулт"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8.500 10h.1M12 10h.1M15.500 10h.1"/></svg></button>
<div id="kzc" role="dialog" aria-labelledby="kzt" hidden><div class="kh"><div><b id="kzt">KENZO туслах</b><small>AI хариулт алдаатай байж болзошгүй. Нууц үг бүү бичээрэй</small></div><button type="button" aria-label="Хаах">×</button></div><div id="kzf" hidden><textarea rows="2" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" placeholder="Энд асуултаа бичээрэй" aria-label="AI-аас асуух асуулт"></textarea><button type="button" class="btn">Илгээх</button></div><div id="kzl" aria-live="polite"></div><div id="kzq"><b>Асуултаа сонгоно уу</b><div></div><button type="button" id="kza">AI туслахаас өөр зүйл асуух</button></div></div>`);
const D=$("#kzc"),L=$("#kzl"),F=$("#kzf"),inp=F.querySelector("textarea"),send=F.querySelector("button");
let msgs=[],busy=false;
// Үндсэн хуудасны focusin цэс нуудаг тул туслахын талбарт хамаарахгүй
["focusin","focusout"].forEach(e=>D.addEventListener(e,x=>x.stopPropagation()));
const H=document.documentElement;let sy=0;const show=()=>{sy=scrollY;D.hidden=false;H.classList.add("kzo")},hide=()=>{inp.blur();D.hidden=true;H.classList.remove("kzo");scrollTo(0,sy)};
inp.addEventListener("focus",()=>D.classList.add("wr"));inp.addEventListener("blur",()=>setTimeout(()=>D.classList.remove("wr"),150));
addEventListener("keydown",e=>{if(e.key=="Escape"&&!D.hidden)hide()});
const add=(t,c="")=>{const p=document.createElement("p");p.className=c;p.textContent=t;L.append(p);L.scrollTop=L.scrollHeight;return p};
const btns=l=>{if(!l.length)return;const d=document.createElement("div");d.className="kb";l.forEach(([t,f])=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=f;d.append(b)});L.append(d);L.scrollTop=L.scrollHeight};
const to=p=>()=>{hide();go(p)};
const msOk=()=>/^https:\/\/\S+\/\S+/.test(links.ms||"");
const ACT={rent:["Бүх түрээс үзэх",to("rent")],uc:["UC үзэх",to("uc")],sell:["Аккаунтын зар",to("sell")],cart:["Миний захиалга",to("cart")],msg:["Messenger-ээр бичих",()=>open(links.ms,"_blank","noopener")]};
const mk=b=>{if(b.k=="acc"){const a=rent.find(x=>x.id==b.id);if(!a||isBusy(a)||held(a.id))return null;return ["Захиалах: "+a.name,()=>{hide();pay.acct?openOrder(a.id):go("rent")}]}return b.k=="msg"&&!msOk()?null:ACT[b.k]||null};
/* Зураггүй, хөнгөн жагсаалт. Сул данснууд түрүүлнэ */
const cat=()=>({rent:rent.map(a=>({id:a.id,name:a.name,desc:String(a.desc||"").slice(0,120),st:isBusy(a)?"busy":held(a.id)?"held":"free",until:isBusy(a)&&a.until?hm(a.until):"",pr:opts(a).map(o=>({t:o.short,p:o.price}))})).sort((x,y)=>(y.st=="free")-(x.st=="free")).slice(0,40),uc:uc.map(u=>({uc:u.uc,p:u.price})).slice(0,30),sells:sells.map(s=>({name:s.name,p:s.price})).slice(0,25)});
const ERR={limit:"Хэт олон асуулт ирлээ. Нэг минутын дараа дахин бичээрэй."};
async function askAi(t){
 t=t.trim().slice(0,300);if(!t||busy)return;
 if(!cloud.loaded){add("Дансны мэдээлэл ачаалж байна. Хэдэн секундын дараа дахин илгээнэ үү.","w");return}
 busy=send.disabled=true;inp.value="";add(t,"u");msgs.push({r:"u",t});const w=add("Бичиж байна...","w");
 try{
  const r=await fetch("/api/chat",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({msgs:msgs.slice(-8),cat:cat()}),signal:AbortSignal.timeout(45000)}),j=await r.json();
  if(!r.ok)throw{k:j.error};
  w.remove();add(j.text);msgs.push({r:"a",t:j.text});btns((j.btn||[]).map(mk).filter(Boolean))
 }catch(e){w.remove();msgs.pop();if(!F.hidden)inp.value=inp.value||t;add(ERR[e&&e.k]||"Туслах одоо хариулж чадсангүй. Доорх товчоор үргэлжлүүлээрэй.","w");btns([mk({k:"rent"}),mk({k:"msg"})].filter(Boolean))}
 busy=send.disabled=false}
/* БЭЛЭН АСУУЛТ: хариултыг сайтын мэдээллээс шууд гаргана. */
const adForm=["Зар оруулах",()=>{hide();go("sell");setTimeout(toForm,400)}];
const sul=()=>rent.filter(a=>!isBusy(a)&&!held(a.id)),pr=(a,k)=>opts(a).filter(o=>!k||o.id==k).map(o=>o.short+" "+fmt(o.price)).join(", ");
const order=l=>l.slice(0,4).map(a=>mk({k:"acc",id:a.id}));
const busyTxt=()=>{const b=rent.filter(a=>isBusy(a)&&a.until).sort((x,y)=>x.until-y.until)[0];return b?`\nХамгийн түрүүнд ${b.name} ${hm(b.until)} цагт сул болно.`:""};
const byTerm=(k,t)=>()=>{const l=sul().filter(a=>opts(a).some(o=>o.id==k));return l.length?[`${t} түрээслэх сул данс:\n`+l.slice(0,10).map(a=>`• ${a.name}: ${fmt(opts(a).find(o=>o.id==k).price)}`).join("\n"),[...order(l),mk({k:"rent"})]]:[`Одоогоор ${t.toLowerCase()} түрээслэх сул данс алга.`+busyTxt(),[mk({k:"rent"}),mk({k:"msg"})]]};
const QA=[
["Сул данс байна уу?",()=>{const l=sul();return l.length?[`Одоо ${l.length} данс сул байна:\n`+l.slice(0,10).map(a=>`• ${a.name}: ${pr(a)}`).join("\n"),[...order(l),mk({k:"rent"})]]:["Одоогоор сул данс алга."+busyTxt(),[mk({k:"rent"}),mk({k:"msg"})]]}],
["Данс хэрхэн түрээслэх вэ?",()=>["1. Түрээс хуудаснаас «Сул» гэсэн дансаа сонгоод «Захиалах» дарна.\n2. Хугацаагаа сонгож, утас эсвэл Facebook нэрээ бичнэ.\n3. Гарч ирсэн данс руу төлбөрөө шилжүүлээд баримтын зургаа илгээнэ.\n4. Админ шалгаж баталгаажуулсны дараа Messenger-ээр дансанд нь оруулж өгнө.",[mk({k:"rent"}),mk({k:"msg"})]]],
["Шөнийн түрээс хэд вэ?",()=>{const x=byTerm("n","Шөнөөр")();return ["Шөнийн түрээс 00:00-08:00 цаг.\n"+x[0],x[1]]}],
["Өдрийн түрээс хэд вэ?",byTerm("d","Өдрөөр (24 цаг)")],
["UC хэрхэн захиалах вэ?",()=>["1. UC хуудаснаас хэмжээгээ сонгоод «Захиалах» дарна.\n2. Messenger нээгдэнэ. Авах UC-ийн хэмжээгээ бичээд захиална.\n3. Төлбөр болон бусад зүйлийг админ чатаар хэлж өгнө."+(uc.length?"\n\nҮнэ:\n"+[...uc].sort((a,b)=>a.uc-b.uc).map(u=>`• ${u.uc} UC: ${fmt(u.price)}`).join("\n"):""),[mk({k:"msg"}),mk({k:"uc"})]]],
["Аккаунт зар хэрхэн оруулах вэ?",()=>["1. Профайл хэсэгт Google-ээр нэвтэрнэ.\n2. Аккаунт хуудасны «Зар оруулах» хэсэгт зарах уу, түрээслүүлэх үү гэдгээ сонгоно.\n3. Нэр, үнэ, тайлбар, зураг, холбоо барих мэдээллээ оруулаад илгээнэ.\n4. Админ шалгаж зөвшөөрсний дараа зар сайтад гарна.",[adForm,...(user?[]:[["Нэвтрэх",to("admin")]])]]],
["Миний захиалга хаана байна?",()=>{const n=cart();return [n?`Танд ${n} идэвхтэй захиалга байна. Доорх товчоор төлөв, дуусах цагийг нь харна уу.`:"Энэ утсан дээр идэвхтэй захиалга алга.",[mk({k:n?"cart":"rent"})]]}],
["Админтай холбогдох",()=>[msOk()?"Messenger-ээр шууд бичээрэй.":"Одоогоор Messenger холбоос алга. Facebook хуудсаар холбогдоно уу.",[msOk()?mk({k:"msg"}):["Facebook",()=>open(links.fb,"_blank","noopener")]]]]
];
const LOAD=()=>["Мэдээлэл ачаалж байна. Хэдэн секундын дараа дахин дарна уу.",[]];
QA.forEach(([t,f])=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=()=>{if(busy)return;const u=add(t,"u"),[x,l]=cloud.loaded?f():LOAD();add(x);btns(l.filter(Boolean));if(cloud.loaded)msgs.push({r:"u",t},{r:"a",t:x.slice(0,500)});L.scrollTop=u.offsetTop-L.offsetTop-8};$("#kzq div").append(b)});
$("#kzb").onclick=()=>{show();if(!L.children.length)add("Сайн байна уу! Доорх асуултаас сонгоход хариултыг нь шууд гаргана.")};
/* Дарсан агшинд нь талбарыг нээж, гарыг шууд гаргана */
/* Зарим утсанд хуудасны талбарт бичсэн үсэг гарахгүй гацдаг тул мэдрэгч дэлгэцтэй төхөөрөмжид системийн бичих цонх ашиглана.
   Апп доторх зарим хөтөч prompt-ыг дэмждэггүй (шууд null буцаана): тэр үед л талбарыг нээнэ */
const field=()=>{F.hidden=false;inp.focus()};
$("#kza").onclick=()=>{
 if(busy)return;
 if(!matchMedia("(pointer:coarse)").matches)return field();
 const t0=performance.now();let t=null;try{t=prompt("AI туслахаас юу асуух вэ?","")}catch(e){}
 if(t===null){if(performance.now()-t0<150)field();return}
 askAi(t)};
const sub=()=>{const t=inp.value;inp.blur();askAi(t)};send.onclick=sub;inp.addEventListener("keydown",e=>{if(e.key=="Enter"&&!e.isComposing){e.preventDefault();sub()}});
D.querySelector(".kh button").onclick=()=>hide();
})();
