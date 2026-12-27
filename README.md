# KENZO GAME STORE

PUBG Mobile данс түрээс, данс зарах зар, UC худалдааны сайт.

Сайт: https://kenzo-game-store.altanbileg99.workers.dev

## Файл
- `index.html`: дэлгүүрийн бүх код энэ нэг файлд байна.
- `chat.js`: туслахын цонх, бэлэн асуулт ба хариулт.
- `worker/index.js`: чат AI-ийн сервер тал (Cloudflare Workers AI). Одоогоор сайт дууддаггүй.
- `wrangler.jsonc`, `.assetsignore`: Cloudflare-ийн тохиргоо.
- `img/`: загварын зураг (нүүр, баннер, UC, лого) ба фонт.

## Хуудаснууд
1. Нүүр
2. Аккаунт: зарын жагсаалт, дэлгэрэнгүй, зар оруулах (админ баталгаажуулна)
3. Түрээс: сул дансаа сонгож захиалах, төлбөрийн баримт илгээх
4. UC
5. Профайл: Google-ээр нэвтэрнэ. Админ нэвтэрвэл админ самбар гарна

## Өгөгдөл
Firebase Realtime Database болон Firebase Authentication ашиглана.
