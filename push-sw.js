/* KENZO админы мэдэгдэл. Зөвхөн мэдэгдэл харуулна, хуудсыг хадгалдаггүй */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(_){}
 e.waitUntil(self.registration.showNotification(d.t||"KENZO GAME STORE",{body:d.m||"Шинэ захиалга ирлээ",icon:"/img/logo.webp",tag:d.g||undefined,renotify:!!d.g,requireInteraction:true,vibrate:[300,120,300,120,300],actions:[{action:"ok",title:"Шалгаж баталгаажуулах"}]}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=self.location.origin+"/?adm=ord#admin";
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(async l=>{for(const c of l){const p=new URL(c.url).pathname;if(p=="/"||p=="/index.html")try{await c.focus();c.postMessage("orders");return}catch(_){}}return self.clients.openWindow(u)}))});
