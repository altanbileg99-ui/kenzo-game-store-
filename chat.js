/* ТУСЛАХ: бэлэн асуулт, хариулт. index.html-ийн rent, uc, links өгөгдлийг ашиглана. worker/index.js-ийн AI-г одоогоор дуудахгүй */
(()=>{
const css=document.createElement("style");css.textContent=`
#kzb{position:fixed;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);width:56px;height:56px;border-radius:50%;background:linear-gradient(#f5141f,#cf0610);color:#fff;display:grid;place-items:center;box-shadow:0 4px 18px #000a;z-index:5}
.p-home #kzb{bottom:calc(env(safe-area-inset-bottom,0px) + 18px)}.p-panel #kzb{display:none}
#kzc{position:fixed;inset:0;z-index:50;background:#0a0c15;color:var(--txt);display:flex;flex-direction:column;max-width:560px;margin:0 auto;padding-top:env(safe-area-inset-top,0px)}
#kzc .kh{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 16px;border-bottom:1px solid var(--line)}#kzc .kh div{flex:1}#kzc .kh small{display:block;color:var(--mut);font-size:12px}#kzc .kh button{background:none;width:44px;height:44px;font-size:26px;line-height:1}
#kzl{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px;display:flex;flex-direction:column;gap:8px}
#kzl p{max-width:86%;padding:10px 13px;border-radius:14px;white-space:pre-line;overflow-wrap:anywhere;background:#1a1f30;align-self:flex-start}#kzl p.u{background:#b80812;align-self:flex-end}#kzl p.w{color:var(--mut)}
#kzl .kb{display:flex;flex-wrap:wrap;gap:8px}#kzl .kb button{background:#0c0e17;border:1px solid #7d4a20;color:var(--gold);border-radius:11px;padding:0 14px;min-height:42px;font-weight:600;font-size:14px;text-align:left}
#kzq{border-top:1px solid var(--line);background:#0d101b;padding:10px 12px calc(env(safe-area-inset-bottom,0px) + 12px)}#kzq b{display:block;font-size:13px;color:var(--mut);margin-bottom:8px}#kzq div{display:grid;grid-template-columns:1fr 1fr;gap:8px}#kzq button{background:#1a1f30;border:1px solid #7d4a20;border-radius:11px;color:var(--gold);min-height:46px;padding:6px 10px;font-weight:600;font-size:14px;line-height:1.2;text-align:left}`;
document.head.append(css);
document.body.insertAdjacentHTML("beforeend",`<button id="kzb" aria-label="Тусламж, түгээмэл асуулт"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8.500 10h.1M12 10h.1M15.500 10h.1"/></svg></button>
<div id="kzc" role="dialog" aria-labelledby="kzt" hidden><div class="kh"><div><b id="kzt">KENZO туслах</b><small>Асуултаа сонгоход хариулт шууд гарна</small></div><button type="button" aria-label="Хаах">×</button></div><div id="kzl" aria-live="polite"></div><div id="kzq"><b>Асуултаа сонгоно уу</b><div></div></div></div>`);
const D=$("#kzc"),L=$("#kzl");
const show=()=>{D.hidden=false;document.documentElement.style.overflow="hidden"},hide=()=>{D.hidden=true;document.documentElement.style.overflow=""};
addEventListener("keydown",e=>{if(e.key=="Escape"&&!D.hidden)hide()});
const add=(t,c="")=>{const p=document.createElement("p");p.className=c;p.textContent=t;L.append(p);L.scrollTop=L.scrollHeight;return p};
const btns=l=>{if(!l.length)return;const d=document.createElement("div");d.className="kb";l.forEach(([t,f])=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=f;d.append(b)});L.append(d);L.scrollTop=L.scrollHeight};
const to=p=>()=>{hide();go(p)};
const msOk=()=>/^https:\/\/\S+\/\S+/.test(links.ms||"");
const ACT={rent:["Бүх түрээс үзэх",to("rent")],uc:["UC үзэх",to("uc")],sell:["Аккаунтын зар",to("sell")],cart:["Миний захиалга",to("cart")],msg:["Messenger-ээр бичих",()=>open(links.ms,"_blank","noopener")]};
const mk=b=>{if(b.k=="acc"){const a=rent.find(x=>x.id==b.id);if(!a||isBusy(a)||held(a.id))return null;return ["Захиалах: "+a.name,()=>{hide();pay.acct?openOrder(a.id):go("rent")}]}return b.k=="msg"&&!msOk()?null:ACT[b.k]||null};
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
QA.forEach(([t,f])=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=()=>{const u=add(t,"u"),[x,l]=cloud.loaded?f():LOAD();add(x);btns(l.filter(Boolean));L.scrollTop=u.offsetTop-L.offsetTop-8};$("#kzq div").append(b)});
$("#kzb").onclick=()=>{show();if(!L.children.length)add("Сайн байна уу! Доорх асуултаас сонгоход хариултыг нь шууд гаргана.")};
D.querySelector(".kh button").onclick=()=>hide();
})();
