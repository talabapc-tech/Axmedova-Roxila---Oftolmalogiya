# Oftalmologiyada hamşiralik işi

Raqamli ta'lim resursi (RTR) — **Next.js** (App Router, statik eksport) versiyasi, yengil va silliq animatsiyalar bilan.

## Tuzilma

- `app/layout.tsx` — Next.js qobig'i (meta, shrift/uslublar, ilova markupi)
- `components/LegacyBoot.tsx` — ilova mantig'ini (`public/assets/*.js`) mijoz tomonida ishga tushiradi, sahifa almashuvida animatsiya belgisini qo'yadi
- `public/assets/` — ma'lumotlar (mavzular, plakatlar), ilova skripti va uslublar
- `public/assets/anim.css` — yengil va silliq animatsiyalar (CSS)

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # statik sayt -> out/
```

## Vercel

Framework Preset — **Next.js** (avtomatik aniqlanadi), statik eksport (`out`). Oldingi statik versiya git tarixida saqlangan.

---

## Asl README (statik versiya)

# Oftalmologiyada hamşiralik işi — RTR

“Oftalmologiyada hamşiralik işi” fani böyiça raqamli taʼlim resursi (RTR).

- **Muallif:** Axmedova Roxila, Şahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi
- **Mutaxassislik:** `50910203` – Hamşiralik işi (Umumiy amaliyot hamşirasi, V semestr, 60 soat)
- **Tarkibi:** 15 ta mavzu (8 nazariy + 7 amaliy), 354 ta izohli test savoli, video darslar, audio yozuvlar, slaydlar, didaktik rasmlar, interaktiv köz/refraksiya/katarakta/glaukoma modellari, Word/PDF/PowerPoint hujjatlari va luğat
- **Sozlamalar bölimi:** Yangi (`ş, ç, ö, ğ`) ↔ anʼanaviy (`sh, ch, oʻ, gʻ`) lotin alifbosini jonli almaştiriş, yoruğ/qoronği rejim, matn ölçami, test izohlari, JSON zaxira/tiklaş va **Kompyuter uçun ZIP yuklab oliş**
- **Dizayn:** Mobil qurilmalarda yiğiluvçi yon menyu, kompyuterda (`≥ 960px`) doimiy çap sidebar va 2 ustunli mavzu setkasi; internetsiz işlaydi

## Işga tuşiriş
`index.html` faylini brauzerda oçing. Server yoki internet talab qilinmaydi.

