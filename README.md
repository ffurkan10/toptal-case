# Da Vinci Board Game – Frontend Case (React + TypeScript + Vite)

JSONPlaceholder API’sini kullanarak Users ve Posts listelerini gösteren; temel CRUD işlemlerini ve listeler arası userId ilişkisini yöneten bir frontend uygulaması.

Canlı Demo: [https://…vercel.app](https://da-vinci-board-game-one.vercel.app/)

Depo: [https://github.com/…/davinci-case](https://github.com/ffurkan10/Da-Vinci-Board-Game)

Bu çalışma Frontend Developer pozisyonu için hazırlanmıştır. Backend servisi olarak [https://jsonplaceholder.typicode.com/](https://jsonplaceholder.typicode.com/)
kullanılmıştır.

## Özellikler

Homepage: “Users” ve “Posts” sayfalarına giden basit giriş ekranı.

User List: id, name, username, email kolonları.

Post List: userId, id, title kolonları.

CRUD: Her iki listede Create / Read / Update / Delete (form modal/inline edit).

İlişki: userId ile kullanıcı–post ilişkisi (ör. User detayından o kullanıcıya ait postlar).

Tip Güvenliği: TypeScript tipleri (User, Post, API cevapları).

Not (JSONPlaceholder): POST/PUT/DELETE istekleri “sahte” (mock) olarak başarı döner; kalıcı değişiklik persist edilmez. UI tarafında optimistic update ile kullanıcı deneyimi iyileştirilmiştir.

## Komutlar
```bash
# Geliştirme sunucusu
npm run dev

# Production build
npm run build

# Yerelde build'i önizleme
npm run preview

# Lint
npm run lint

# Format (opsiyonel)
npm run format
```

