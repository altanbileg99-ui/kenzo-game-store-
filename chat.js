/* ЧАТ ТУСЛАХ: index.html-ийн rent, uc, sells, links өгөгдлийг ашиглана. Сервер тал нь worker/index.js */
(()=>{
const css=document.createElement("style");css.textContent=`
#kzb{position:fixed;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);width:56px;height:56px;border-radius:50%;background:linear-gradient(#f5141f,#cf0610);color:#fff;display:grid;place-items:center;box-shadow:0 4px 18px #000a;z-index:5}
.p-home #kzb{bottom:calc(env(safe-area-inset-bottom,0px) + 18px)}.p-panel #kzb{display:none}
#kzc{margin:auto auto 0;border:1px solid var(--line);border-radius:18px 18px 0 0;width:min(480px,100vw);max-width:none;height:min(640px,86dvh);max-height:none;padding:0;background:#0a0c15;color:var(--txt);overflow:hidden}
#kzc[open]{display:flex;flex-direction:column}#kzc::backdrop{background:#000a}
#kzc .kh{display:flex;align-items:center;gap:10px;padding:10px 8px 10px 16px;border-bottom:1px solid var(--line)}#kzc .kh div{flex:1}#kzc .kh small{display:block;color:var(--mut);font-size:12px}#kzc .kh button{background:none;width:44px;height:44px;font-size:26px;line-height:1}
#kzl{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:14px;display:flex;flex-direction:column;gap:8px}
#kzl p{max-width:86%;padding:10px 13px;border-radius:14px;white-space:pre-line;overflow-wrap:anywhere;background:#1a1f30;align-self:flex-start}#kzl p.u{background:#b80812;align-self:flex-end}#kzl p.w{color:var(--mut)}
#kzl .kb{display:flex;flex-wrap:wrap;gap:8px}#kzl .kb button{background:#0c0e17;border:1px solid #7d4a20;color:var(--gold);border-radius:11px;padding:0 14px;min-height:42px;font-weight:600;font-size:14px;text-align:left}
#kzf{display:flex;gap:8px;padding:10px 12px calc(env(safe-area-inset-bottom,0px) + 10px);border-top:1px solid var(--line)}#kzf input{margin:0;font-size:16px;min-height:46px}#kzf .btn{width:auto;flex:none;padding:0 16px;min-height:46px}`;
document.head.append(css);
document.body.insertAdjacentHTML("beforeend",`<button id="kzb" aria-label="Туслах AI-аас асуух"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H10l-5 4v-4H4z"/><path d="M8.500 10h.1M12 10h.1M15.500 10h.1"/></svg></button>
<dialog id="kzc" aria-labelledby="kzt"><div class="kh"><div><b id="kzt">KENZO туслах</b><small>AI хариулна, алдаж болзошгүй. Нууц үг бүү бичээрэй.</small></div><button type="button" aria-label="Хаах">×</button></div><div id="kzl" aria-live="polite"></div><form id="kzf"><input maxlength="300" autocomplete="off" placeholder="Асуултаа бичээрэй" aria-label="Асуулт"><button class="btn">Илгээх</button></form></dialog>`);
const D=$("#kzc"),L=$("#kzl"),F=$("#kzf"),inp=F.querySelector("input"),send=F.querySelector("button");
let msgs=[],busy=false;
// Үндсэн хуудасны focusin цэс нуудаг тул чатны талбарт хамаарахгүй
["focusin","focusout"].forEach(e=>D.addEventListener(e,x=>x.stopPropagation()));
// Утасны гар (keyboard) гарахад цонхыг харагдаж байгаа хэсэгт нь багтаана, эс бөгөөс бичих талбар доор нь орно
const vv=window.visualViewport,fit=()=>{if(!vv||!D.open)return;const kb=innerHeight-vv.height>120||vv.height<520,h=Math.round(kb?vv.height:Math.min(640,vv.height*.86));D.style.cssText=`height:${h}px;max-height:none;top:${Math.round(vv.offsetTop+vv.height-h)}px;bottom:auto;margin:0 auto`;L.scrollTop=L.scrollHeight};
if(vv){vv.addEventListener("resize",fit);vv.addEventListener("scroll",fit)}
inp.addEventListener("focus",()=>setTimeout(fit,300));
const add=(t,c="")=>{const p=document.createElement("p");p.className=c;p.textContent=t;L.append(p);L.scrollTop=L.scrollHeight;return p};
const btns=l=>{if(!l.length)return;const d=document.createElement("div");d.className="kb";l.forEach(([t,f])=>{const b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=f;d.append(b)});L.append(d);L.scrollTop=L.scrollHeight};
const to=p=>()=>{D.close();go(p)};
const msOk=()=>/^https:\/\/\S+\/\S+/.test(links.ms||"");
const ACT={rent:["Бүх түрээс үзэх",to("rent")],uc:["UC үзэх",to("uc")],sell:["Аккаунтын зар",to("sell")],cart:["Миний захиалга",to("cart")],msg:["Messenger-ээр бичих",()=>open(links.ms,"_blank","noopener")]};
const mk=b=>{if(b.k=="acc"){const a=rent.find(x=>x.id==b.id);if(!a||isBusy(a)||held(a.id))return null;return ["Захиалах: "+a.name,()=>{D.close();pay.acct?openOrder(a.id):go("rent")}]}return b.k=="msg"&&!msOk()?null:ACT[b.k]||null};
/* Зураггүй, хөнгөн жагсаалт. Сул данснууд түрүүлнэ */
const cat=()=>({rent:rent.map(a=>({id:a.id,name:a.name,desc:String(a.desc||"").slice(0,120),st:isBusy(a)?"busy":held(a.id)?"held":"free",until:isBusy(a)&&a.until?hm(a.until):"",pr:opts(a).map(o=>({t:o.short,p:o.price}))})).sort((x,y)=>(y.st=="free")-(x.st=="free")).slice(0,40),uc:uc.map(u=>({uc:u.uc,p:u.price})).slice(0,30),sells:sells.map(s=>({name:s.name,p:s.price})).slice(0,25)});
const ERR={limit:"Хэт олон асуулт ирлээ. Нэг минутын дараа дахин бичээрэй."};
async function askAi(t){
 t=t.trim();if(!t||busy)return;
 if(!cloud.loaded){add("Дансны мэдээлэл ачаалж байна. Хэдэн секундын дараа дахин илгээнэ үү.","w");return}
 busy=send.disabled=true;inp.value="";add(t,"u");msgs.push({r:"u",t});const w=add("Бичиж байна...","w");
 try{
  const r=await fetch("/api/chat",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({msgs:msgs.slice(-8),cat:cat()}),signal:AbortSignal.timeout(45000)}),j=await r.json();
  if(!r.ok)throw{k:j.error};
  w.remove();add(j.text);msgs.push({r:"a",t:j.text});btns((j.btn||[]).map(mk).filter(Boolean))
 }catch(e){w.remove();msgs.pop();inp.value=inp.value||t;add(ERR[e&&e.k]||"Туслах одоо хариулж чадсангүй. Доорх товчоор үргэлжлүүлээрэй.","w");btns([mk({k:"rent"}),mk({k:"msg"})].filter(Boolean))}
 busy=send.disabled=false}
$("#kzb").onclick=()=>{D.showModal();fit();if(!L.children.length){add("Сайн байна уу! Сул данс, үнэ, UC, захиалах аргын талаар асуугаарай.");btns(["Сул данс байна уу?","Шөнийн түрээс хэд вэ?","Яаж захиалах вэ?"].map(t=>[t,()=>askAi(t)]))}};
D.querySelector(".kh button").onclick=()=>D.close();
D.addEventListener("click",e=>{if(e.target==D)D.close()});
F.onsubmit=e=>{e.preventDefault();askAi(inp.value)};
})();
