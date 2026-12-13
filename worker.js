// KENZO GAME STORE - Cloudflare Worker (нэг файл)
// Тохиргоо: KV namespace-ийг "KENZO" нэрээр bind хийнэ. Secret "ADMIN_CODE" = 8 оронтой код.
const H = String.raw`<!doctype html><html lang="mn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>KENZO GAME STORE</title><style>
:root{--bg:#05060a;--p:#0d1019;--l:#1f2a44;--r:#e4162a;--b:#2f7bff;--g:#22c55e;--t:#f2f4fa;--m:#8d97b3;color-scheme:dark}
*{box-sizing:border-box;margin:0;padding:0}body{font-family:Segoe UI,Roboto,Arial,sans-serif;background:var(--bg);color:var(--t);padding:env(safe-area-inset-top) 0 90px}
a{color:inherit;text-decoration:none}main{max-width:960px;margin:0 auto;padding:14px}[hidden]{display:none!important}
h1,h2,h3{font-style:italic;font-weight:800}.hero{text-align:center;padding:36px 0 18px;background:radial-gradient(ellipse at 50% 0,#3a0a14,transparent 65%)}
.hero h1{font-size:clamp(2.4rem,12vw,4rem);text-transform:uppercase;line-height:1}.hero h1 span{display:block;color:var(--r)}.crown{font-size:3rem;color:var(--b)}
.sub{color:var(--m);font-size:.85rem}.sec{margin:22px 0 8px;text-transform:uppercase;font-size:1.1rem}
.tiles,.grid,.stats{display:grid;gap:12px;grid-template-columns:repeat(2,1fr)}.tiles{grid-template-columns:repeat(3,1fr);margin:20px 0}
.tile{text-align:center;padding:16px 6px;background:var(--p);border:1px solid var(--r);border-radius:10px;font-weight:700;font-size:.85rem}.tile b{display:block;font-size:1.7rem;color:var(--b)}
.btn{display:block;width:100%;text-align:center;padding:14px;border:0;border-radius:30px;background:var(--r);color:#fff;font:inherit;font-weight:800;cursor:pointer}
.btn:disabled{background:var(--l);color:var(--m)}.ghost{padding:9px;border:1px solid var(--l);border-radius:6px;background:0;color:var(--m);font:inherit;cursor:pointer}.ghost.sure{border-color:var(--r);color:var(--r)}
.fb{padding:12px;border:0;border-radius:30px;background:var(--b);color:#fff;font:inherit;font-weight:800;cursor:pointer}
.banner{margin:12px 0;padding:20px;border:1px solid var(--l);border-radius:12px;background:linear-gradient(110deg,#2a0a12,#0a1a44)}.banner h1{font-size:1.4rem;text-transform:uppercase}
.card{display:flex;flex-direction:column;gap:6px;padding:8px;background:var(--p);border:1px solid var(--l);border-radius:10px}.card.free{border-color:var(--g)}.card.busy{border-color:var(--r)}
.card h3{font-size:.9rem;font-style:normal}.thumb{position:relative;aspect-ratio:4/3;display:grid;place-items:center;overflow:hidden;border-radius:8px;background:radial-gradient(circle at 70% 30%,#1d4ed8,#0a1a44)}
.thumb img{width:100%;height:100%;object-fit:cover}.ph{font-size:2.5rem;color:var(--b)}.price{color:var(--b);font-weight:800}
.st{position:absolute;top:6px;left:6px;padding:3px 10px;border-radius:12px;font-size:.72rem;font-weight:800;color:#fff}.st.free{background:var(--g)}.st.busy{background:var(--r)}
.red{padding:9px;border:0;border-radius:6px;background:var(--r);color:#fff;font:inherit;font-weight:700;cursor:pointer}
.chips{display:flex;gap:8px;overflow-x:auto;padding:4px 0 12px}.chips button{flex:none;padding:8px 16px;border-radius:20px;border:1px solid var(--l);background:var(--p);color:var(--t);font:inherit;cursor:pointer}.chips .on{background:var(--r);border-color:var(--r);font-weight:700}
input,select,textarea{width:100%;padding:12px;font:inherit;color:var(--t);background:var(--bg);border:1px solid var(--l);border-radius:6px}form{display:flex;flex-direction:column;gap:10px;margin-top:10px}
.feed{background:var(--p);border:1px solid var(--l);border-radius:10px;list-style:none}.feed li{display:flex;justify-content:space-between;gap:10px;padding:12px 14px;border-bottom:1px solid var(--l);font-size:.9rem}.feed li:last-child{border:0}.go{color:var(--b);font-weight:700}
.stat{padding:14px;text-align:center;background:var(--p);border:1px solid var(--l);border-radius:10px}.stat b{display:block;font-size:1.6rem;color:var(--b)}
.row{display:flex;gap:6px;align-items:center}.row span{min-width:70px;font-size:.85rem}
.tabs{position:fixed;left:0;right:0;bottom:0;display:flex;justify-content:space-around;padding:8px 0 calc(10px + env(safe-area-inset-bottom));background:var(--bg);border-top:1px solid var(--l)}
.tabs a{display:flex;flex-direction:column;align-items:center;min-width:56px;font-size:.72rem;color:var(--m)}.tabs a span{font-size:1.3rem}.tabs a.on{color:var(--r)}
.toast{position:fixed;left:50%;bottom:100px;transform:translateX(-50%);padding:10px 18px;border-radius:20px;background:var(--b);font-weight:700;z-index:30;white-space:nowrap}
.modal{position:fixed;inset:0;z-index:20;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.65)}
.sheet{position:relative;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:16px;background:var(--p);border:1px solid var(--l);border-radius:16px 16px 0 0}
.x{position:absolute;top:10px;right:10px;width:32px;height:32px;border:0;border-radius:50%;background:rgba(0,0,0,.6);color:#fff;cursor:pointer;z-index:2}
.gal{display:flex;gap:8px;overflow-x:auto}.gal img{height:190px;max-width:85%;border-radius:8px;object-fit:cover}.opt{display:flex;justify-content:space-between;padding:12px;border:2px solid var(--r);border-radius:8px;font-weight:700}
.imgs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.imgs label{aspect-ratio:1;display:grid;place-items:center;text-align:center;border:1px dashed var(--b);border-radius:8px;color:var(--b);font-size:.8rem;cursor:pointer}.imgs input{display:none}
details.faq{margin-top:8px;padding:12px;background:var(--p);border:1px solid var(--l);border-radius:10px}details.faq p{margin-top:8px;color:var(--m);font-size:.9rem}
@media(min-width:720px){.grid,.stats{grid-template-columns:repeat(4,1fr)}}
</style></head><body><main>
<section id="v-home"><div class="hero"><div class="crown">♛</div><h1>Kenzo <span>Game Store</span></h1><p class="sub">PLAY • BUY • ENJOY</p><h2 style="color:var(--b);margin-top:14px">PUBG Mobile дэлгүүр</h2></div>
<div class="tiles"><a class="tile" href="#accounts"><b>♛</b>Аккаунт худалдаа</a><a class="tile" href="#rental"><b>⚡</b>Аккаунт түрээс</a><a class="tile" href="#uc"><b>UC</b>UC худалдаа</a></div>
<a class="btn" href="#accounts">Дэлгүүрт нэвтрэх →</a>
<h2 class="sec">Админтай холбогдох</h2><ul class="feed" id="contacts"></ul>
<h2 class="sec">Түгээмэл асуултууд</h2>
<details class="faq"><summary>Аккаунт хэрхэн худалдаж авах вэ?</summary><p>Зар дээрх товчийг дарж хүсэлт илгээгээд, админ эсвэл Midman-тай холбогдож төлбөрөө хийнэ.</p></details>
<details class="faq"><summary>Midman гэж хэн бэ?</summary><p>Худалдагч, худалдан авагч хоёрын хооронд данс, төлбөрийг баталгаажуулдаг итгэмжлэгдсэн хүн.</p></details></section>
<section id="v-accounts" hidden><div class="banner"><h1>Аккаунт худалдаа</h1></div><div class="grid" id="l-accounts"></div></section>
<section id="v-rental" hidden><div class="banner"><h1>Аккаунт түрээс</h1><p class="sub">Сул ногоон, түрээстэй улаан.</p></div>
<div class="chips" id="chips"><button class="on" data-v="">Бүгд</button><button data-v="1 цаг">1 цаг</button><button data-v="1 өдөр">1 өдөр</button><button data-v="1 долоо хоног">1 долоо хоног</button></div><div class="grid" id="l-rentals"></div></section>
<section id="v-uc" hidden><div class="banner"><h1>UC худалдаа</h1></div><input id="pid" inputmode="numeric" placeholder="PUBG Mobile ID-гаа оруулна уу"><div class="grid" id="packs" style="margin-top:12px"></div></section>
<section id="v-admin" hidden><div class="banner"><h1>Админ хэсэг</h1></div>
<form id="gate"><input id="pin" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="8 оронтой код"><button class="btn">Нэвтрэх</button></form>
<div id="panel" hidden><div class="stats" id="stats"></div>
<h2 class="sec" id="ftitle">Зар нэмэх</h2><form id="af"><select id="atype"><option value="accounts">Аккаунт худалдаа</option><option value="rentals">Аккаунт түрээс</option></select>
<input id="aname" placeholder="Зарын нэр" required><select id="adur"><option>1 цаг</option><option>1 өдөр</option><option>1 долоо хоног</option></select><select id="astat"><option value="free">Сул</option><option value="rented">Түрээстэй</option></select>
<div class="imgs"><label>+ Зураг 1<input type="file" accept="image/*"></label><label>+ Зураг 2<input type="file" accept="image/*"></label><label>+ Зураг 3<input type="file" accept="image/*"></label></div>
<input id="aprice" type="number" min="1" placeholder="Үнэ (₮)" required><textarea id="adesc" placeholder="Тайлбар" rows="3"></textarea><button class="btn" id="abtn">Зар нийтлэх</button><button class="ghost" type="button" id="acancel" hidden>Болих</button></form>
<h2 class="sec">UC үнэ</h2><form id="ucf"><div id="ucset"></div><button class="btn">Үнэ хадгалах</button></form>
<h2 class="sec">Messenger хуудас</h2><form id="fbf"><input id="fbn" placeholder="facebook.com/ЭНЭ"><button class="btn">Хадгалах</button></form>
<h2 class="sec">Холбоосууд (Админ, Midman)</h2><form id="cf"><div id="cset"></div><input id="mname" placeholder="Шинэ Midman-ы нэр"><button class="ghost" type="button" id="addm">+ Midman нэмэх</button><button class="btn">Холбоос хадгалах</button></form>
<button class="ghost" style="width:100%;margin-top:20px" id="logout">Гарах</button></div></section>
</main><nav class="tabs"><a href="#home" data-p="home"><span>🏠</span>Нүүр</a><a href="#accounts" data-p="accounts"><span>🎮</span>Аккаунт</a><a href="#rental" data-p="rental"><span>⏱</span>Түрээс</a><a href="#uc" data-p="uc"><span>UC</span>UC</a><a href="#admin" data-p="admin"><span>⚙</span>Админ</a></nav>
<div class="modal" id="dlg" hidden></div>
<script>
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var S={accounts:[],rentals:[],uc:[],contacts:[],fb:""},TOK=sessionStorage.getItem("kt")||"",filter="",editing=null,imgs=[];
function esc(v){return String(v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function money(n){return"₮"+Number(n).toLocaleString("en-US")}
function okImg(s){return /^data:image\/(jpeg|png|webp);base64,/.test(s||"")}
function safeUrl(u){return /^https:\/\/\S+$/i.test(u||"")?u:""}
function toast(m){var t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2400)}
function twoTap(b,label,fn){if(b.classList.contains("sure")){fn();return}b.classList.add("sure");b.textContent="Баталгаажуулах";setTimeout(function(){b.classList.remove("sure");b.textContent=label},3000)}
function order(msg){try{navigator.clipboard.writeText(msg)}catch(e){}
  if(!S.fb){toast("Текст хуулагдлаа. Админтай холбогдоно уу");return}
  window.open("https://m.me/"+encodeURIComponent(S.fb),"_blank","noopener");toast("Текст хуулагдлаа. Messenger-т буулгана уу")}
function save(){
  return fetch("/api/save",{method:"POST",headers:{authorization:"Bearer "+TOK},body:JSON.stringify(S)}).then(function(r){
    if(r.status===401){logout();toast("Дахин нэвтэрнэ үү");return false}
    if(!r.ok){toast("Хадгалж чадсангүй");return false}toast("Хадгалагдлаа");draw();return true}).catch(function(){toast("Сүлжээний алдаа");return false})}
function isAdm(){return !!TOK}
function card(it,i,k){var rent=k==="rentals",busy=it.status==="rented",im=(it.images||[]).filter(okImg)[0];
  return '<article class="card '+(rent?(busy?"busy":"free"):"")+'"><div class="thumb">'+(rent?'<span class="st '+(busy?"busy":"free")+'">'+(busy?"Түрээстэй":"Сул")+'</span>':"")+(im?'<img src="'+esc(im)+'" alt="">':'<span class="ph">♛</span>')+'</div><h3>'+esc(it.name)+'</h3><p class="price">'+(rent?"⏱ "+esc(it.duration)+" | ":"")+money(it.price)+'</p><button class="red" data-k="'+k+'" data-i="'+i+'">Дэлгэрэнгүй →</button></article>'}
function draw(){
  $("#contacts").innerHTML=S.contacts.map(function(c){return'<li><span><b>'+esc(c[0])+'</b><br>'+esc(c[1])+'</span>'+(safeUrl(c[2])?'<a class="go" href="'+esc(c[2])+'" target="_blank" rel="noopener">Холбогдох →</a>':"<small>тун удахгүй</small>")+'</li>'}).join("");
  $("#l-accounts").innerHTML=S.accounts.length?S.accounts.map(function(it,i){return card(it,i,"accounts")}).join(""):'<p class="sub">Одоогоор зар алга.</p>';
  var r=S.rentals.map(function(it,i){return[it,i]}).filter(function(x){return!filter||x[0].duration===filter});
  $("#l-rentals").innerHTML=r.length?r.map(function(x){return card(x[0],x[1],"rentals")}).join(""):'<p class="sub">Одоогоор зар алга.</p>';
  $("#packs").innerHTML=S.uc.map(function(p,i){return'<div class="card" style="text-align:center"><h3>'+p[0]+' UC</h3><p class="price">'+money(p[1])+'</p><button class="red" data-uc="'+i+'">Захиалах</button></div>'}).join("");
  drawAdmin()}
function drawAdmin(){$("#gate").hidden=isAdm();$("#panel").hidden=!isAdm();if(!isAdm())return;
  var free=S.rentals.filter(function(r){return r.status!=="rented"}).length;
  $("#stats").innerHTML=[["Аккаунт",S.accounts.length],["Түрээс",S.rentals.length],["Сул",free],["Түрээстэй",S.rentals.length-free]].map(function(x){return'<div class="stat"><b>'+x[1]+'</b><span class="sub">'+x[0]+'</span></div>'}).join("");
  $("#ucset").innerHTML=S.uc.map(function(p,i){return'<div class="row" style="margin-bottom:8px"><span>'+p[0]+' UC</span><input type="number" min="1" data-i="'+i+'" value="'+p[1]+'"></div>'}).join("");
  $("#fbn").value=S.fb||"";
  $("#cset").innerHTML=S.contacts.map(function(c,i){return'<div class="row" style="margin-bottom:8px"><span>'+esc(c[0])+'</span><input type="url" data-i="'+i+'" value="'+esc(c[2]||"")+'" placeholder="https://...">'+(i?'<button class="ghost" type="button" data-del="'+i+'">✕</button>':"")+'</div>'}).join("");
  typeUI()}
function typeUI(){var rent=$("#atype").value==="rentals";$("#adur").hidden=!rent;$("#astat").hidden=!rent}
// Дэлгэрэнгүй
function openDetail(k,i){var it=S[k][i],rent=k==="rentals",busy=it.status==="rented",pics=(it.images||[]).filter(okImg),d=$("#dlg");
  d.innerHTML='<div class="sheet"><button class="x" type="button">✕</button><div class="gal">'+(pics.length?pics.map(function(p){return'<img src="'+esc(p)+'" alt="">'}).join(""):'<div class="thumb" style="flex:1"><span class="ph">♛</span></div>')+'</div><h3>'+esc(it.name)+'</h3><div class="opt"><span>'+esc(it.duration||"Бүрэн худалдаа")+'</span><span class="price">'+money(it.price)+'</span></div><p class="sub">'+esc(it.description||"Тайлбар байхгүй.")+'</p>'
   +(rent&&busy?'<button class="btn" disabled>Түрээстэй байна</button>':'<button class="fb" id="d-fb">Messenger-ээр захиалах</button>')
   +(isAdm()?(rent?'<button class="ghost" id="d-tog">'+(busy?"Сул болгох":"Түрээстэй болгох")+'</button>':"")+'<button class="ghost" id="d-edit">Зар засах</button><button class="ghost" id="d-del">Зар устгах</button>':"")+'</div>';
  d.hidden=false;
  var b=$("#d-fb");if(b)b.onclick=function(){order("Сайн байна уу! «"+it.name+"» ("+money(it.price)+(it.duration?", "+it.duration:"")+") захиалмаар байна.")};
  b=$("#d-tog");if(b)b.onclick=function(){it.status=busy?"free":"rented";d.hidden=true;save()};
  b=$("#d-del");if(b)b.onclick=function(){var me=this;twoTap(me,"Зар устгах",function(){S[k].splice(i,1);d.hidden=true;save()})};
  b=$("#d-edit");if(b)b.onclick=function(){editing=[k,i];$("#atype").value=k;$("#aname").value=it.name;$("#aprice").value=it.price;$("#adesc").value=it.description||"";if(rent){$("#adur").value=it.duration;$("#astat").value=it.status||"free"}
    imgs=(it.images||[]).filter(okImg);$$(".imgs label").forEach(function(l,n){l.style.background=imgs[n]?"url("+imgs[n]+") center/cover":""});
    $("#ftitle").textContent="Зар засах";$("#abtn").textContent="Өөрчлөлт хадгалах";$("#acancel").hidden=false;typeUI();d.hidden=true;location.hash="#admin";setTimeout(function(){$("#af").scrollIntoView()},100)}}
$("#dlg").onclick=function(e){if(e.target===this||e.target.closest(".x"))this.hidden=true};
document.addEventListener("click",function(e){var b=e.target.closest("button[data-k]");if(b)openDetail(b.dataset.k,+b.dataset.i);
  b=e.target.closest("button[data-uc]");if(b){var id=$("#pid").value.trim();if(!/^\d{5,12}$/.test(id)){toast("PUBG ID-гаа зөв оруулна уу");return}var p=S.uc[+b.dataset.uc];order("Сайн байна уу! "+p[0]+" UC ("+money(p[1])+") авмаар байна. PUBG ID: "+id)}
  b=e.target.closest("#chips button");if(b){filter=b.dataset.v;$$("#chips button").forEach(function(x){x.classList.toggle("on",x===b)});draw()}});
// Админ
function logout(){TOK="";sessionStorage.removeItem("kt");drawAdmin()}
$("#logout").onclick=logout;
$("#gate").onsubmit=function(e){e.preventDefault();var v=$("#pin").value;$("#pin").value="";if(!/^\d{8}$/.test(v)){toast("8 оронтой тоо оруулна уу");return}
  fetch("/api/login",{method:"POST",body:JSON.stringify({code:v})}).then(function(r){return r.json().then(function(j){
    if(r.ok){TOK=j.t;sessionStorage.setItem("kt",TOK);toast("Админаар нэвтэрлээ");drawAdmin()}else toast(r.status===429?"Хэт олон оролдлого. 10 минутын дараа оролдоно уу":"Код буруу")})})};
$("#atype").onchange=typeUI;
$$(".imgs label").forEach(function(lab,k){lab.querySelector("input").onchange=function(ev){var fl=ev.target.files[0];if(!fl)return;var r=new FileReader();
  r.onload=function(){var im=new Image();im.onload=function(){var m=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext("2d").drawImage(im,0,0,c.width,c.height);imgs[k]=c.toDataURL("image/jpeg",.72);lab.style.background="url("+imgs[k]+") center/cover"};im.src=r.result};r.readAsDataURL(fl)}});
function resetForm(){editing=null;imgs=[];$("#af").reset();$$(".imgs label").forEach(function(l){l.style.background=""});$("#ftitle").textContent="Зар нэмэх";$("#abtn").textContent="Зар нийтлэх";$("#acancel").hidden=true;typeUI()}
$("#acancel").onclick=resetForm;
$("#af").onsubmit=function(e){e.preventDefault();var k=$("#atype").value,d={name:$("#aname").value.trim(),price:Number($("#aprice").value),description:$("#adesc").value.trim(),images:imgs.filter(Boolean)};
  if(k==="rentals"){d.duration=$("#adur").value;d.status=$("#astat").value}
  if(editing){if(editing[0]===k)Object.assign(S[k][editing[1]],d);else{S[editing[0]].splice(editing[1],1);S[k].push(d)}}else S[k].push(d);
  save().then(function(ok){if(ok)resetForm()})};
$("#ucf").onsubmit=function(e){e.preventDefault();var good=true;$$("#ucset input").forEach(function(x){var v=Number(x.value);if(v>0)S.uc[+x.dataset.i][1]=v;else good=false});good?save():toast("Үнийг зөв оруулна уу")};
$("#fbf").onsubmit=function(e){e.preventDefault();S.fb=$("#fbn").value.trim().replace(/^.*facebook\.com\//i,"").replace(/[\/?#].*$/,"");save()};
$("#cf").onsubmit=function(e){e.preventDefault();var good=true;$$("#cset input").forEach(function(x){var v=x.value.trim();if(v&&!/^https?:\/\//i.test(v))v="https://"+v;if(v&&!safeUrl(v))good=false;S.contacts[+x.dataset.i][2]=v});good?save():toast("Холбоосоо зөв оруулна уу")};
$("#addm").onclick=function(){S.contacts.push([$("#mname").value.trim()||"Midman "+S.contacts.length,"Аюулгүй наймаа",""]);$("#mname").value="";save()};
$("#cset").onclick=function(e){var b=e.target.closest("[data-del]");if(!b)return;twoTap(b,"✕",function(){S.contacts.splice(+b.dataset.del,1);save()})};
// Чиглүүлэлт
var V=["home","accounts","rental","uc","admin"];
function route(){var h=location.hash.slice(1),p=V.indexOf(h)>=0?h:"home";V.forEach(function(v){$("#v-"+v).hidden=v!==p});$$(".tabs a").forEach(function(a){a.classList.toggle("on",a.dataset.p===p)});scrollTo(0,0)}
addEventListener("hashchange",route);route();
fetch("/api/state").then(function(r){return r.json()}).then(function(j){S=j;draw()});
</script></body></html>`;

const DEF = {
  accounts: [
    { name: "100+ скинтэй аккаунт", price: 180000, description: "", images: [] },
    { name: "120+ скинтэй аккаунт", price: 350000, description: "", images: [] },
    { name: "80+ скинтэй аккаунт", price: 120000, description: "", images: [] },
    { name: "60+ скинтэй аккаунт", price: 90000, description: "", images: [] },
  ],
  rentals: [
    { name: "100+ скинтэй аккаунт", duration: "1 цаг", price: 10000, status: "free", description: "", images: [] },
    { name: "120+ скинтэй аккаунт", duration: "1 өдөр", price: 25000, status: "rented", description: "", images: [] },
    { name: "80+ скинтэй аккаунт", duration: "1 өдөр", price: 20000, status: "free", description: "", images: [] },
    { name: "70+ скинтэй аккаунт", duration: "1 долоо хоног", price: 80000, status: "rented", description: "", images: [] },
  ],
  uc: [[60, 8000], [300, 35000], [600, 65000], [1500, 120000], [3000, 230000]],
  fb: "",
  contacts: [["Админ", "Үндсэн холбоо", ""], ["Midman 1", "Аюулгүй наймаа", ""], ["Midman 2", "Аюулгүй наймаа", ""]],
};

const J = (o, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default {
  async fetch(req, env) {
    const p = new URL(req.url).pathname;

    if (p === "/api/state") return J((await env.KENZO.get("state", "json")) || DEF);

    if (p === "/api/login" && req.method === "POST") {
      const key = "f:" + (req.headers.get("cf-connecting-ip") || "x");
      const n = +((await env.KENZO.get(key)) || 0);
      if (n >= 5) return J({ e: "locked" }, 429);
      let code = "";
      try { code = (await req.json()).code; } catch (e) {}
      if (!env.ADMIN_CODE || code !== env.ADMIN_CODE) {
        await env.KENZO.put(key, String(n + 1), { expirationTtl: 600 });
        return J({ e: "bad" }, 401);
      }
      const t = crypto.randomUUID() + crypto.randomUUID();
      await env.KENZO.put("t:" + t, "1", { expirationTtl: 43200 });
      return J({ t });
    }

    if (p === "/api/save" && req.method === "POST") {
      const t = (req.headers.get("authorization") || "").slice(7);
      if (!t || !(await env.KENZO.get("t:" + t))) return J({ e: "auth" }, 401);
      const body = await req.text();
      if (body.length > 20e6) return J({ e: "big" }, 413);
      try {
        const s = JSON.parse(body);
        if (!Array.isArray(s.accounts) || !Array.isArray(s.rentals) || !Array.isArray(s.uc) || !Array.isArray(s.contacts)) throw 0;
        delete s.pin;
      } catch (e) { return J({ e: "bad" }, 400); }
      await env.KENZO.put("state", body);
      return J({ ok: 1 });
    }

    return new Response(H, { headers: { "content-type": "text/html;charset=utf-8" } });
  },
};