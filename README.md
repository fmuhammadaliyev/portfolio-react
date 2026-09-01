# Faxriddin Muhammadaliyev — Portfolio (React + Vite)

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` manzilini oching.

## Production uchun build qilish

```bash
npm run build
```

Natija `dist/` papkasida chiqadi — uni istalgan static hosting'ga
(Vercel, Netlify, GitHub Pages) joylashtirishingiz mumkin.

## Tuzilma

```
src/
  components/
    CoordReadout.jsx   — yuqori o'ng burchakdagi X/Y koordinata ko'rsatkichi
    Nav.jsx            — yuqori navigatsiya
    Hero.jsx           — bosh ekran (ism, tavsif, rasm, sxema)
    About.jsx          — haqida bo'limi
    Skills.jsx         — ko'nikmalar
    Projects.jsx       — loyihalar
    Contact.jsx        — aloqa/footer
  App.jsx              — barcha bo'limlarni birlashtiradi
  index.css            — global stillar (blueprint mavzusi)
```

## O'z ma'lumotlaringiz bilan almashtirish

- **Ism/tavsif**: `src/components/Hero.jsx`
- **Rasm**: rasm faylini `src/assets/` ichiga qo'yib,
  `Hero.jsx` faylida `photoSrc` o'zgaruvchisiga import qilib bering:
  ```js
  import photo from '../assets/rasm.jpg'
  const photoSrc = photo
  ```
- **Haqida matni va ma'lumotlar**: `src/components/About.jsx`
- **Ko'nikmalar ro'yxati**: `src/components/Skills.jsx`
- **Loyihalar**: `src/components/Projects.jsx`
- **Aloqa (email, GitHub, LinkedIn, Telegram)**: `src/components/Contact.jsx`
