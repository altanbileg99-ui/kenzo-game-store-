/* Админы утас руу шууд мэдэгдэл (Web Push: RFC 8291, 8292). Нууц түлхүүр: PUSH_KEY (Cloudflare secret, JWK) */
const KZ = "https://kenzo-game-store-default-rtdb.asia-southeast1.firebasedatabase.app/kz/", DB = KZ + "push/items.json";
const HOSTS = /^(fcm\.googleapis\.com|web\.push\.apple\.com|[\w.-]+\.push\.services\.mozilla\.com|[\w.-]+\.notify\.windows\.com)$/;
const E = new TextEncoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const hkdf = async (ikm, salt, info, n) => new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]), n * 8));

export async function encrypt(sub, text) {
  const ua = un64(sub.p), auth = un64(sub.a), salt = crypto.getRandomValues(new Uint8Array(16));
  const me = await crypto.subtle.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
  const pub = new Uint8Array(await crypto.subtle.exportKey("raw", me.publicKey));
  const peer = await crypto.subtle.importKey("raw", ua, { name: "ECDH", namedCurve: "P-256" }, false, []);
  const secret = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: peer }, me.privateKey, 256));
  const ikm = await hkdf(secret, auth, cat(E.encode("WebPush: info\0"), ua, pub), 32);
  const key = await crypto.subtle.importKey("raw", await hkdf(ikm, salt, E.encode("Content-Encoding: aes128gcm\0"), 16), "AES-GCM", false, ["encrypt"]);
  const iv = await hkdf(ikm, salt, E.encode("Content-Encoding: nonce\0"), 12);
  const body = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, cat(E.encode(text), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0, pub.length]), pub, body);
}
async function vapid(env, aud) {
  const jwk = JSON.parse(env.PUSH_KEY), key = await crypto.subtle.importKey("jwk", jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const t = b64(E.encode('{"typ":"JWT","alg":"ES256"}')) + "." + b64(E.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: "https://kenzo-game-store.altanbileg99.workers.dev" })));
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, E.encode(t));
  return `vapid t=${t}.${b64(sig)}, k=${b64(cat(new Uint8Array([4]), un64(jwk.x), un64(jwk.y)))}`;
}
export async function pushAll(env, msg) {
  const r = await fetch(DB); if (!r.ok) throw new Error("db " + r.status);
  const subs = Object.values(await r.json() || {}).filter(s => s && s.e && s.p && s.a).slice(0, 5);
  const res = await Promise.all(subs.map(async s => {
    try {
      const u = new URL(s.e); if (u.protocol != "https:" || !HOSTS.test(u.hostname)) return 0;
      const x = await fetch(s.e, { method: "POST", headers: { authorization: await vapid(env, u.origin), "content-encoding": "aes128gcm", "content-type": "application/octet-stream", ttl: "86400", urgency: "high" }, body: await encrypt(s, JSON.stringify(msg)) });
      if (!x.ok) console.error("push", u.hostname, x.status, (await x.text()).slice(0, 200));
      return x.status;
    } catch (e) { console.error("push", String(e)); return 0; }
  }));
  return { devices: subs.length, sent: res.filter(c => c >= 200 && c < 300).length };
}

/* Минут бүр: дараагийн 1 минутад дуусах түрээсийг олж, яг дуусах үед нь мэдэгдэнэ.
   Дансны зураг том тул жагсаалтыг бүтнээр татахгүй, зөвхөн дуусах цагийг уншина */
export async function rentEnds(env, from, wait = ms => new Promise(r => setTimeout(r, ms))) {
  const get = async q => { const r = await fetch(KZ + q); if (!r.ok) throw new Error("db " + r.status); return r.json(); };
  const ids = Object.keys(await get("rent/items.json?shallow=true") || {}).filter(k => /^\d{1,4}$/.test(k)).slice(0, 45);
  const due = (await Promise.all(ids.map(async i => ({ i, u: Number(await get(`rent/items/${i}/until.json`)) || 0 })))).filter(x => x.u > from && x.u <= from + 60000);
  await Promise.all(due.map(async x => {
    const [busy, name, ord] = await Promise.all(["busy", "name", "ord"].map(f => get(`rent/items/${x.i}/${f}.json`)));
    if (!busy) return;
    await wait(Math.max(0, x.u - Date.now()));
    await pushAll(env, { t: "Түрээсийн хугацаа дууслаа ⏰", m: `${String(name || "Данс").slice(0, 80)}${ord ? " · " + String(ord).slice(0, 10) : ""}. Дансныхаа нууц үгийг солиорой.`, g: "end" + x.i });
  }));
  return due.length;
}
