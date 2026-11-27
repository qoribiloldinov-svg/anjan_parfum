# 🚀 META IT SCHOOL — Rasmiy Veb-Sayt Loyihasi

Zamonaviy axborot texnologiyalari akademiyasi — **META IT SCHOOL** uchun maxsus ishlab chiqilgan, yuqori konversiyali, responsiv va interaktiv veb-sayt.

---

## 🌟 Sayt Imkoniyatlari va Bo'limlari

1. **Zamonaviy Dark-Tech Dizayn (Futuristik & Cyber uslub)**
   - Neon gradientlar, glassmorphism effektlari, silliq skroll va animatsiyalar.
   - Har qanday qurilmaga (Desktop, Planshet, Mobil) 100% moslashuvchan (Responsive).

2. **Interaktiv IT Yo'nalish Testi (Quiz)**
   - IT sohasida hali o'z yo'nalishini tanlay olmaganlar uchun 3 bosqichli test.
   - Qobiliyat va qiziqishlarga qarab eng mos kursni avtomatik aniqlab beradi.

3. **Karyera & Maosh Kalkulyatori (ROI Calculator)**
   - Kurs va darajani (Junior/Middle) tanlaganda kutilayotgan oylik maosh, o'qish muddati va xarajatning o'zini qoplash vaqtini hisoblaydi.

4. **Keng Qamrovli Kurslar Katalogi & Filterlash**
   - Web & Frontend, Python & AI, Kiberxavfsizlik, Flutter, UI/UX, IT Foundation.
   - Har bir kurs uchun alohida batafsil **Modulli Dastur (Sillabus)**, o'rganiladigan texnologiyalar, loyihalar va to'lov ma'lumotlari mavjud.

5. **Top Amaliyotchi Mentorlar Bo'limi**
   - Senior va Lead darajadagi amaliyotchi o'qituvchilar profillari, kompaniyalari va tajribalari.

6. **Bitiruvchilar Natijalari va Fikrlari**
   - Haqiqiy keyslar, bitiruvchilar qayerda ishlayotgani va ularning maosh ko'rsatkichlari.

7. **Akkordeon FAQ Bo'limi**
   - Yangi o'quvchilar tomonidan eng ko'p beriladigan 8 ta asosiy savol va batafsil javoblar.

8. **Interaktiv Ariza Qoldirish Formasi & Maskali Telefon Raqam**
   - +998 formatida avtomatik raqam kiritish, kurs va vaqt tanlash.
   - Muvaffaqiyatli yuborilganda chiroyli tasdiqlovchi Modal oynasi chiqadi.

9. **Tezkor Aloqa & Telegram Integratsiyasi**
   - Qalqib turuvchi (floating) Telegram va Qo'ng'iroq tugmalari, "Yuqoriga qaytish" indikatori.

---

## 📁 Loyiha Tuzilmasi

```
meta-it-school/
├── index.html            # Asosiy HTML sahifa
├── css/
│   └── style.css         # Maxsus stillar, shriftlar va animatsiyalar
├── js/
│   ├── courses-data.js   # Barcha kurslar, mentorlar, fikrlar va savollar bazasi
│   └── app.js            # Interaktiv mantiq (filter, quiz, kalkulyator, modal, forma)
├── assets/               # Rasmlar va media fayllar
└── README.md             # Loyiha qo'llanmasi
```

---

## 💻 Qanday Ishga Tushiriladi?

### 1-usul: To'g'ridan-to'g'ri brauzerda ochish
Loyihada tashqi build talab qilinmaydi. Shunchaki `index.html` faylini istalgan brauzerda (Chrome, Edge, Firefox, Safari) 2 marta bosib ochishingiz mumkin.

### 2-usul: Mahalliy server orqali ochish
Loyihaning ildiz papkasida turib:
```bash
# Agar Node.js o'rnatilgan bo'lsa:
npx serve .
# yoki
npx http-server .
```
Brauzerda oching: `http://localhost:3000` yoki ko'rsatilgan portda.

---

## 🤖 Telegram Botga Arizalarni Yuborish (Integratsiya)

Saytdagi arizalarni to'g'ridan-to'g'ri o'zingizning Telegram guruhingizga yoki botingizga tushadigan qilish uchun `js/app.js` dagi `form.addEventListener("submit", ...)` qismiga quyidagi kodni qo'shishingiz mumkin:

```javascript
const BOT_TOKEN = "SIZNING_BOT_TOKENINGIZ";
const CHAT_ID = "SIZNING_CHAT_IDINGIZ";

const text = `🔥 Yangi ariza (META IT SCHOOL):\n` +
             `👤 Ism: ${name}\n` +
             `📞 Tel: ${phone}\n` +
             `💻 Kurs: ${courseName}\n` +
             `📍 Format: ${format}\n` +
             `⏰ Vaqt: ${timePref}`;

fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ chat_id: CHAT_ID, text: text })
});
```

---

## 🚀 Internetga Bepul Joylashtirish (Deploy)

1. **Vercel / Netlify**: Papkani sudrab olib borib tashlang (Drag & Drop) — 10 soniyada domen bilan sayt ishga tushadi.
2. **GitHub Pages**: Repozitoriy ochib `main` branch orqali bepul joylashtirishingiz mumkin.
