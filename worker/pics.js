/* Дансны том зургууд: Cloudflare KV (PICS). Хүн бүр үзнэ, зөвхөн админ оруулж, устгана */
const PROJECT = "kenzo-game-store", ADMINS = ["altanbileg99@gmail.com"]; // index.html-ийн ADMIN_EMAILS-тай ижил байна
const KEYS = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
const MAX = 15e5;
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const part = s => JSON.parse(new TextDecoder().decode(un64(s)));

/* Firebase-ийн нэвтрэлтийн токеныг Google-ийн түлхүүрээр шалгана */
export async function isAdmin(req, now = Date.now() / 1000) {
  try {
    const [h, p, s] = (req.headers.get("authorization") || "").replace(/^Bearer /, "").split(".");
    const head = part(h), c = part(p);
    if (head.alg != "RS256" || c.aud != PROJECT || c.iss != "https://securetoken.google.com/" + PROJECT || !(c.exp > now) || !(c.iat <= now + 300) || !c.sub) return false;
    if (c.email_verified !== true || !ADMINS.includes(String(c.email).toLowerCase())) return false;
    const { keys } = await (await fetch(KEYS, { cf: { cacheTtl: 3600, cacheEverything: true } })).json(), jwk = keys.find(k => k.kid == head.kid);
    if (!jwk) return false;
    const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    return await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, un64(s), new TextEncoder().encode(h + "." + p));
  } catch { return false; }
}
export async function pics(req, env, path) {
  const json = (o, status = 200) => Response.json(o, { status, headers: { "cache-control": "no-store" } });
  const id = (/^\/pic\/([0-9a-f]{32})\.jpg$/.exec(path) || [])[1];
  if (req.method == "GET" && id) {
    const b = await env.PICS.get(id, { type: "arrayBuffer", cacheTtl: 86400 });
    return b ? new Response(b, { headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" } }) : new Response("Зураг алга", { status: 404, headers: { "cache-control": "no-store" } });
  }
  if (req.headers.get("origin") !== new URL(req.url).origin) return json({ error: "origin" }, 403);
  if (!await isAdmin(req)) return json({ error: "admin" }, 401);
  if (req.method == "DELETE" && id) { await env.PICS.delete(id); return json({ ok: true }); }
  if (req.method != "POST" || path != "/pic/") return json({ error: "method" }, 405);
  if (+req.headers.get("content-length") > MAX) return json({ error: "size" }, 413);
  const b = await req.arrayBuffer(), h = new Uint8Array(b, 0, Math.min(3, b.byteLength));
  if (b.byteLength > MAX) return json({ error: "size" }, 413);
  if (h[0] !== 255 || h[1] !== 216 || h[2] !== 255) return json({ error: "type" }, 415);
  const n = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, "0")).join("");
  await env.PICS.put(n, b);
  return json({ url: "/pic/" + n + ".jpg" });
}
