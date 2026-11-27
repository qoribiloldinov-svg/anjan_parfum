// META IT SCHOOL - Ma'lumotlar bazasi (Kurslar, Mentorlar, Fikrlar va FAQ)

const COURSES_DATA = [
  {
    id: "fullstack",
    title: "Full-Stack Web Dasturlash",
    subtitle: "MERN Stack + Next.js va Cloud texnologiyalari",
    category: "web",
    categoryLabel: "Web Dasturlash",
    badge: "Eng ommabop",
    badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    icon: "code-2",
    level: "Boshlang'ichdan Junior+",
    duration: "8 oy",
    lessonsPerWeek: "Haftada 3 kun / 2 soatdan + Shanba amaliyot",
    format: "Offline & Online",
    price: "1 400 000 so'm / oy",
    discountPrice: "1 190 000 so'm / oy",
    rating: 4.9,
    reviewsCount: 142,
    studentsCount: "450+",
    techs: ["HTML5/CSS3", "JavaScript ES6+", "React.js", "Node.js", "Express", "PostgreSQL", "MongoDB", "Next.js", "Docker", "Git/GitHub"],
    description: "0 dan boshlab zamonaviy va talab yuqori bo'lgan to'liq tsiklli (Frontend va Backend) veb-dasturchi bo'lib yetishing. Haqiqiy startap va korporativ loyihalarni ishlab chiqasiz.",
    syllabus: [
      {
        module: "1-Modul (1-oy)",
        title: "Web Asoslari & Responsive Dizayn",
        topics: ["HTML5 semantik teglari", "CSS3 zamonaviy uslublari, Flexbox & Grid", "Tailwind CSS bilan tezkor dasturlash", "Git & GitHub bilan jamoaviy ishlash"]
      },
      {
        module: "2-Modul (2-oy)",
        title: "JavaScript Asoslari & Algoritmlar",
        topics: ["Data types, Loops, Functions, Objects", "DOM manipulation va Eventlar", "Asinxron dasturlash: Promises, Async/Await", "API bilan integratsiya (Fetch, Axios)"]
      },
      {
        module: "3-Modul (3-4 oy)",
        title: "Modern Frontend: React.js & Next.js",
        topics: ["React komponentlar, State & Props", "Hooks (useState, useEffect, useMemo, custom hooks)", "Redux Toolkit / Zustand state management", "Next.js SSR, SSG va App Router", "TypeScript asoslari"]
      },
      {
        module: "4-Modul (5-6 oy)",
        title: "Backend Dasturlash: Node.js & Ma'lumotlar Bazasi",
        topics: ["Node.js va Express.js arxitekturasi", "RESTful API yaratish va hujjatlashtirish (Swagger)", "PostgreSQL va Prisma ORM", "MongoDB & Mongoose", "JWT autentifikatsiya va xavfsizlik"]
      },
      {
        module: "5-Modul (7-8 oy)",
        title: "DevOps Asoslari & Real Bitiruv Loyihasi",
        topics: ["Docker konteynerizatsiya", "CI/CD va AWS/Vercel ga deploy qilish", "Microservice arxitekturasiga kirish", "Jamoaviy bitiruv diplom loyihasi himoyasi"]
      }
    ],
    projects: [
      "Online E-commerce marketplace (to'lov tizimlari Click/Payme bilan)",
      "Real-time Chat & Video aloqa platformasi (Socket.io)",
      "Kompaniyalar uchun zamonaviy CRM & Task Management tizimi",
      "Shaxsiy portfolio va rezyume sayti"
    ],
    salaryJunior: "400$ - 700$",
    salaryMiddle: "1 000$ - 2 500$"
  },
  {
    id: "python-ai",
    title: "Python & Sun'iy Intellekt (AI)",
    subtitle: "Python Backend, Telegram Botlar, Django va Machine Learning",
    category: "python",
    categoryLabel: "Python & AI",
    badge: "Top Trend 2026",
    badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    icon: "cpu",
    level: "Noldan kuchli mutaxassisgacha",
    duration: "7 oy",
    lessonsPerWeek: "Haftada 3 kun / 2 soatdan",
    format: "Offline & Online",
    price: "1 350 000 so'm / oy",
    discountPrice: "1 100 000 so'm / oy",
    rating: 5.0,
    reviewsCount: 188,
    studentsCount: "520+",
    techs: ["Python 3", "OOP", "PostgreSQL", "Aiogram 3", "Django", "Django REST Framework", "FastAPI", "Pandas/NumPy", "OpenAI / Claude API", "Docker"],
    description: "Dunyodagi eng ommabop dasturlash tili orqali backend tizimlari, aqlli sun'iy intellekt botlari va korporativ platformalar ishlab chiqishni o'rganing.",
    syllabus: [
      {
        module: "1-Modul (1-oy)",
        title: "Python Asoslari & Algoritmik Fikrlash",
        topics: ["Python sintaksisi, o'zgaruvchilar, operatorlar", "Ro'yxatlar, lug'atlar, to'plamlar bilan ishlash", "Funksiyalar, lambda, modullar va paketlar", "Xatoliklarni ushlash va fayllar bilan ishlash"]
      },
      {
        module: "2-Modul (2-oy)",
        title: "OOP & PostgreSQL & Aiogram 3",
        topics: ["Ob'ektga yo'naltirilgan dasturlash (OOP tamoyillari)", "PostgreSQL ma'lumotlar bazasi va SQL so'rovlar", "Aiogram 3: Murakkab Telegram botlar, State, FSM", "To'lov tizimlari (Payme/Click) integratsiyasi"]
      },
      {
        module: "3-Modul (3-4 oy)",
        title: "Backend: Django & Django REST Framework",
        topics: ["Django MVT arxitekturasi, ORM va Admin panel", "DRF: RESTful API lar yaratish, Serializers, Views", "JWT token autentifikatsiya va permissionlar", "Celery va Redis bilan fon vazifalarini bajarish"]
      },
      {
        module: "4-Modul (5-oy)",
        title: "Zamonaviy FastAPI & Asinxron Tizimlar",
        topics: ["FastAPI asinxron imkoniyatlari va Pydantic", "High-performance API yaratish", "Swagger/OpenAPI avtomatik hujjatlashtirish"]
      },
      {
        module: "5-Modul (6-7 oy)",
        title: "Sun'iy Intellekt (AI) & LLM Integratsiyalari",
        topics: ["Data Science asoslari: NumPy, Pandas, Matplotlib", "OpenAI / Gemini / Claude API larni loyihalarga ulash", "RAG tizimlari va shaxsiy AI assistentlar yaratish", "Docker va Serverga (Linux VPS) yuklash"]
      }
    ],
    projects: [
      "Sun'iy intellekt yordamida ishlovchi aqlli mijozlar qo'llab-quvvatlash boti",
      "Katta hajmdagi ma'lumotlar uchun e-commerce backend API",
      "Online ta'lim platformasi (kurslar, testlar, sertifikat generatsiyasi)",
      "Shaxsiy moliya tahlili va bashorat qilish tizimi"
    ],
    salaryJunior: "500$ - 800$",
    salaryMiddle: "1 200$ - 3 000$"
  },
  {
    id: "frontend",
    title: "Modern Frontend Dasturlash",
    subtitle: "React.js, TypeScript, Next.js va Tailwind CSS",
    category: "web",
    categoryLabel: "Frontend",
    badge: "Tezkor natija",
    badgeColor: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    icon: "layout",
    level: "Boshlang'ich",
    duration: "6 oy",
    lessonsPerWeek: "Haftada 3 kun / 2 soatdan",
    format: "Offline & Online",
    price: "1 300 000 so'm / oy",
    discountPrice: "1 050 000 so'm / oy",
    rating: 4.8,
    reviewsCount: 119,
    studentsCount: "380+",
    techs: ["HTML5", "CSS3/SCSS", "JavaScript", "TypeScript", "React", "Next.js 15", "Tailwind CSS", "Redux Toolkit", "Framer Motion"],
    description: "Interaktiv, jozibador va foydalanuvchilar sevib ishlatadigan zamonaviy veb-saytlar hamda interfeyslar yaratishni professional darajada o'zlashtiring.",
    syllabus: [
      {
        module: "1-Modul (1-oy)",
        title: "HTML5, CSS3 & Responsive Design",
        topics: ["Semantik HTML, Accessibility (a11y)", "Flexbox, CSS Grid, Media Queries", "Tailwind CSS va zamonaviy UI freymvorklar", "Figma dizaynlarini pikselligacha saytga aylantirish"]
      },
      {
        module: "2-Modul (2-oy)",
        title: "Chuqurlashtirilgan JavaScript ES6+",
        topics: ["Zamonaviy JS xususiyatlari, Scope, Closures", "Asinxron JS, Event Loop, Fetch/Axios", "OOP JS, Modullar, LocalStorage/SessionStorage", "Git va GitHub bilan ishlash"]
      },
      {
        module: "3-Modul (3-4 oy)",
        title: "React.js Framework & State Management",
        topics: ["React komponentlar, JSX, Props, State", "Barcha Hooks (useState, useEffect, useRef, useContext)", "React Router DOM v6", "Redux Toolkit & TanStack Query (React Query)"]
      },
      {
        module: "4-Modul (5-6 oy)",
        title: "TypeScript & Next.js 15 & Amaliy Portfoliolar",
        topics: ["TypeScript turlari, interfeyslar, generiklar", "Next.js App Router, SSR, SSG, Server Actions", "Framer Motion bilan animatsiyalar", "4 ta katta portfolio loyihasi va rezyume tayyorlash"]
      }
    ],
    projects: [
      "Streaming platformasi kloni (Netflix/YouTube interfeysi)",
      "FinTech Dashboard boshqaruv paneli (charts, real-time analytics)",
      "Next.js da SEO-optimallashtirilgan blog va online magazin",
      "Kreativ 3D/animatsiyali portfolio sayti"
    ],
    salaryJunior: "400$ - 650$",
    salaryMiddle: "1 000$ - 2 200$"
  },
  {
    id: "cybersecurity",
    title: "Kiberxavfsizlik & Ethical Hacking",
    subtitle: "Tarmoq xavfsizligi, Zaifliklarni topish va Pen-testing",
    category: "security",
    categoryLabel: "Xavfsizlik",
    badge: "Yuqori daromadli",
    badgeColor: "bg-red-500/20 text-red-400 border-red-500/30",
    icon: "shield-alert",
    level: "O'rta / Texnik qiziquvchilar",
    duration: "6 oy",
    lessonsPerWeek: "Haftada 3 kun / 2 soatdan",
    format: "Offline & Online",
    price: "1 500 000 so'm / oy",
    discountPrice: "1 250 000 so'm / oy",
    rating: 4.9,
    reviewsCount: 95,
    studentsCount: "210+",
    techs: ["Kali Linux", "Wireshark", "Nmap", "Metasploit", "Burp Suite", "OWASP Top 10", "Python for Hackers", "Bash Scripting", "SOC Fundamentals"],
    description: "Axborot xavfsizligi mutaxassisi (White Hat Hacker) bo'ling. Tizimlarni xakerlik hujumlaridan himoya qilish va zaifliklarni aniqlashni o'rganing.",
    syllabus: [
      {
        module: "1-Modul (1-oy)",
        title: "Linux & Tarmoq Asoslari (Networking)",
        topics: ["Kali Linux buyruqlari va muhit sozlash", "OSI modeli, TCP/IP, DNS, DHCP, VPN protokollari", "Wireshark bilan tarmoq paketlarini tahlil qilish", "Bash scripting orqali vazifalarni avtomatlashtirish"]
      },
      {
        module: "2-Modul (2-oy)",
        title: "Axborot Yig'ish & Tarmoq Skanerlash",
        topics: ["OSINT (Open Source Intelligence) metodlari", "Nmap, Masscan vositalari bilan portlarni tekshirish", "Zaifliklarni skanerlash (Nessus, OpenVAS)", "Parollar xavfsizligi va audit (Hashcat, John the Ripper)"]
      },
      {
        module: "3-Modul (3-4 oy)",
        title: "Veb-ilovalar Xavfsizligi (Web Pentesting)",
        topics: ["OWASP Top 10 zaifliklari", "SQL Injection, XSS (Cross-Site Scripting), CSRF", "Burp Suite bilan veb-so'rovlarni manipulyatsiya qilish", "Autentifikatsiya va avtorizatsiyani aylanib o'tish usullari"]
      },
      {
        module: "4-Modul (5-6 oy)",
        title: "Tizimlar Pen-testingi, SOC & Himoya",
        topics: ["Metasploit Framework bilan ekspluatatsiya", "Privilege Escalation (Linux va Windows)", "SOC (Security Operations Center) tahlili va log monitoring", "Hisobot tayyorlash va himoya choralarini tatbiq etish"]
      }
    ],
    projects: [
      "Korporativ tarmoq xavfsizligi bo'yicha to'liq penetratsion test auditi",
      "Web ilovadagi 10 dan ortiq kritik zaifliklarni aniqlash va xavfsiz qilish",
      "Maxsus Python skaner va avtomatlashtirilgan brute-force vositasi",
      "Kompaniya uchun Kiberxavfsizlik siyosati va mudofaa arxitekturasi"
    ],
    salaryJunior: "600$ - 1 000$",
    salaryMiddle: "1 500$ - 3 500$"
  },
  {
    id: "flutter",
    title: "Flutter & Mobile Development",
    subtitle: "Bitta kod bilan iOS va Android uchun ilovalar yaratish",
    category: "mobile",
    categoryLabel: "Mobil Dasturlash",
    badge: "Yuqori talab",
    badgeColor: "bg-sky-500/20 text-sky-400 border-sky-500/30",
    icon: "smartphone",
    level: "Boshlang'ich",
    duration: "6 oy",
    lessonsPerWeek: "Haftada 3 kun / 2 soatdan",
    format: "Offline & Online",
    price: "1 350 000 so'm / oy",
    discountPrice: "1 150 000 so'm / oy",
    rating: 4.9,
    reviewsCount: 104,
    studentsCount: "310+",
    techs: ["Dart", "Flutter SDK", "Bloc / Cubit", "Firebase", "REST API", "Clean Architecture", "App Store & Google Play", "SQLite / Hive"],
    description: "Google kompaniyasining Flutter texnologiyasida yagona kod bazasi bilan zamonaviy iOS va Android ilovalarini noldan chiqarishni o'rganing.",
    syllabus: [
      {
        module: "1-Modul (1-oy)",
        title: "Dart Dasturlash Tili & Algoritmlar",
        topics: ["Dart sintaksisi, tiplar tizimi, null safety", "OOP tamoyillari (Inheritance, Polymorphism, Mixins)", "Asinxron Dart (Futures, Streams)", "Funksional dasturlash asoslari"]
      },
      {
        module: "2-Modul (2-oy)",
        title: "Flutter Asoslari & UI Dizayn",
        topics: ["Widgetlar daraxti: Stateless vs Stateful", "Layout widgetlari: Column, Row, Stack, ListView", "Navigatsiya va marshrutlash (GoRouter)", "Maxsus animatsiyalar va chiroyli interfeyslar"]
      },
      {
        module: "3-Modul (3-4 oy)",
        title: "State Management & API Integratsiyasi",
        topics: ["Bloc va Cubit patternlari bilan ishlash", "Dio / Http orqali REST API larni ulash", "Lokal kesh: Hive, Isar, SharedPreferences", "Clean Architecture tamoyillari"]
      },
      {
        module: "4-Modul (5-6 oy)",
        title: "Firebase, To'lovlar & Store larga chiqarish",
        topics: ["Firebase Auth, Firestore, Push Notifications (FCM)", "Geolokatsiya, Google Maps va kamera integratsiyasi", "Ilovani optimallashtirish va xavfsizlik", "Google Play Console va App Store ga ilova joylashtirish"]
      }
    ],
    projects: [
      "Taom yetkazib berish mobil ilovasi (Buyurtma, GPS tracking, To'lov)",
      "FinTex mobil bank ilovasi (Karta balansi, o'tkazmalar, bildirishnomalar)",
      "Ijtimoiy tarmoq ilovasi (Postlar, Chat, Rasm yuklash)",
      "Shaxsiy fitnes va odatlarni kuzatish trekeri"
    ],
    salaryJunior: "450$ - 750$",
    salaryMiddle: "1 100$ - 2 500$"
  },
  {
    id: "ui-ux",
    title: "Professional UI/UX Dizayn",
    subtitle: "Figma, Foydalanuvchi Tajribasi va Zamonaviy Veb-Dizayn",
    category: "design",
    categoryLabel: "Dizayn",
    badge: "Kreativ soha",
    badgeColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    icon: "palette",
    level: "Mutlaqo noldan",
    duration: "4 oy",
    lessonsPerWeek: "Haftada 3 kun / 2 soatdan",
    format: "Offline & Online",
    price: "1 200 000 so'm / oy",
    discountPrice: "990 000 so'm / oy",
    rating: 4.8,
    reviewsCount: 88,
    studentsCount: "260+",
    techs: ["Figma", "Auto-layout 5", "Prototyping", "Design Systems", "UI Kit", "Miro", "UX Research", "Behance & Dribbble Portfolio"],
    description: "Foydalanuvchilar muammosini hal qiluvchi, estetik va intuitiv mobil ilova hamda veb-sayt dizaynlarini yaratishni professional o'rganing.",
    syllabus: [
      {
        module: "1-Modul (1-oy)",
        title: "UI Asoslari & Figma Ustasi",
        topics: ["Figma interfeysi va asosiy asboblari", "Auto-layout, Components, Variants", "Tipografika, ranglar nazariyasi va psixologiyasi", "Grid tizimlari va piksellar uyg'unligi"]
      },
      {
        module: "2-Modul (2-oy)",
        title: "UX Tadqiqot & Foydalanuvchi Yo'li (CJM)",
        topics: ["UX tahlil metodlari va intervyular o'tkazish", "User Persona va Empathy Map tuzish", "Information Architecture va Wireframing", "Customer Journey Map (CJM) yaratish"]
      },
      {
        module: "3-Modul (3-oy)",
        title: "Design Systems & Interaktiv Prototip",
        topics: ["Murakkab dizayn tizimlari (Design System) qurish", "Smart Animate va mikro-interaksiyalar", "Mobil (iOS HIG, Android Material 3) dizayn qoidalari", "Veb-saytlar uchun responsiv dizayn"]
      },
      {
        module: "4-Modul (4-oy)",
        title: "Behance Case Study & Xalqaro Portfolio",
        topics: ["Dasturchilar bilan to'g'ri ishlash va dizayn topshirish", "Behance da professional keys steydi tayyorlash", "Dribbble akkauntini rivojlantirish", "Freelance birjalarda (Upwork, Fiverr) mijoz topish"]
      }
    ],
    projects: [
      "Katta FinTech bank ilovasining to'liq mobil UI/UX loyihasi",
      "SaaS bulutli platformasining veb boshqaruv paneli (Dashboard)",
      "Sayyohlik va mehmonxona bron qilish xizmati servisi",
      "Behance da e'tibor qozonuvchi 2 ta to'liq Case Study"
    ],
    salaryJunior: "350$ - 600$",
    salaryMiddle: "900$ - 2 000$"
  },
  {
    id: "it-foundation",
    title: "IT Foundation & Dasturlashga Kirish",
    subtitle: "Kompyuter savodxonligi, Algoritmlar va Dasturlash Asoslari",
    category: "foundation",
    categoryLabel: "Foundation",
    badge: "Boshlovchilar uchun",
    badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    icon: "compass",
    level: "Mutlaqo noldan",
    duration: "3 oy",
    lessonsPerWeek: "Haftada 3 kun / 2 soatdan",
    format: "Offline & Online",
    price: "950 000 so'm / oy",
    discountPrice: "790 000 so'm / oy",
    rating: 4.9,
    reviewsCount: 160,
    studentsCount: "600+",
    techs: ["Kompyuter arxitekturasi", "Algoritmik mantiq", "C++ / Python asoslari", "HTML & CSS", "Git & CLI", "Internet qanday ishlaydi"],
    description: "IT sohasiga ilk qadam qo'yayotganlar uchun mustahkam poydevor. Yo'nalish tanlashdan oldin barcha asosiy tushunchalarni mukammal o'zlashtirasiz.",
    syllabus: [
      {
        module: "1-Modul (1-oy)",
        title: "Kompyuter Tizimlari & Dasturlashga Kirish",
        topics: ["Kompyuter qanday ishlaydi: protsessor, xotira, disk", "Operatsion tizimlar va Terminal/Buyruqlar paneli", "Ikkilik sanoq sistemasi va mantiqiy amallar", "Algoritm tushunchasi va blok-sxemalar"]
      },
      {
        module: "2-Modul (2-oy)",
        title: "Dasturlash Mantiqi (C++ / Python)",
        topics: ["O'zgaruvchilar, ma'lumot turlari, shart operatorlari", "Tsikllar va massivlar bilan ishlash", "Funksiyalar va modulli dasturlash", "Algoritmik masalalar yechish (LeetCode asoslari)"]
      },
      {
        module: "3-Modul (3-oy)",
        title: "Veb Texnologiyalar & Yo'nalish Tanlash",
        topics: ["Internet va tarmoqlar qanday ishlaydi", "HTML va CSS orqali birinchi veb-sahifa", "Git va GitHub ga dasturlarni yuklash", "Kelgusi kasbni ongli tanlash va mentorlik"]
      }
    ],
    projects: [
      "Shaxsiy interaktiv kalkulyator va mini o'yin",
      "Birinchi shaxsiy bir sahifali veb-sayt",
      "50 dan ortiq mantiqiy va matematik masalalar yechimlari to'plami"
    ],
    salaryJunior: "Asosiy bosqich uchun poydevor",
    salaryMiddle: "Keyingi professional kursga to'liq tayyorgarlik"
  }
];

const MENTORS_DATA = [
  {
    name: "Jasur Alimov",
    role: "Lead Full-Stack Developer",
    company: "Ex-EPAM, Hozirda AQSH FinTech kompaniyasida",
    experience: "7+ yil amaliy tajriba",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    skills: ["React", "Node.js", "System Design", "AWS", "Docker"],
    bio: "15 dan ortiq yirik xalqaro loyihalar arxitektori. 500 dan ortiq o'quvchilarga mentorlik qilgan."
  },
  {
    name: "Aziza Rahimova",
    role: "Senior Python & AI Engineer",
    company: "Uzum Technologies",
    experience: "5+ yil amaliy tajriba",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    skills: ["Python", "FastAPI", "Machine Learning", "PostgreSQL", "RAG"],
    bio: "AI va katta hajmli ma'lumotlar bilan ishlash bo'yicha yetakchi mutaxassis. Xalqaro xakatonlar g'olibi."
  },
  {
    name: "Sardor Bekmurodov",
    role: "Kiberxavfsizlik Bo'yicha Ekspert",
    company: "Cert.uz hamkori & OSCP Certified",
    experience: "6+ yil amaliy tajriba",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    skills: ["Ethical Hacking", "Kali Linux", "Penetration Testing", "SOC"],
    bio: "Bank va to'lov tizimlarida 40+ xavfsizlik auditlarini o'tkazgan. Xalqaro CTF musobaqalari ishtirokchisi."
  },
  {
    name: "Malika Karimova",
    role: "Lead UI/UX Designer",
    company: "Top Product Studio",
    experience: "6+ yil amaliy tajriba",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    skills: ["Figma Master", "UX Research", "Design Systems", "Prototyping"],
    bio: "Behance da Featured bo'lgan 20+ keys muallifi. Yuz minglab foydalanuvchiga ega mobil ilovalar dizayneri."
  },
  {
    name: "Farhod Usmonov",
    role: "Senior Mobile (Flutter) Developer",
    company: "Payme & SuperApp Team",
    experience: "5+ yil amaliy tajriba",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    skills: ["Flutter", "Dart", "Clean Architecture", "Bloc", "CI/CD"],
    bio: "App Store va Google Play da 10 dan ortiq tijoriy ilovalarni ishga tushirgan va qo'llab-quvvatlagan."
  },
  {
    name: "Bobur Mirzayev",
    role: "Senior Frontend Engineer",
    company: "Click Uzbekistan",
    experience: "5+ yil amaliy tajriba",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    skills: ["TypeScript", "Next.js", "Performance Optimization", "Vue.js"],
    bio: "Yuqori yuklamali veb-ilovalar va qulay foydalanuvchi interfeyslari yaratish bo'yicha kuchli amaliyotchi."
  }
];

const REVIEWS_DATA = [
  {
    name: "Diyorbek To'xtayev",
    role: "Junior Frontend Developer @ Uzum Market",
    course: "Full-Stack Web Dasturlash bitiruvchisi",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
    salary: "650$ dan boshlagan",
    text: "META IT SCHOOL ga kelishdan oldin mutlaqo dasturlashdan xabarim yo'q edi. Mentorlarimiz Jasur aka va Bobur aka har bir kodimizni sinchkovlik bilan tekshirishdi. Kurs oxirida Karyera markazi rezyume tayyorlash va Uzum dagi texnik intervyuga tayyorlanishimda 100% yordam berdi. Hozir jamoam bilan katta loyihalarda ishlayapman!"
  },
  {
    name: "Nilufar Qosimova",
    role: "Python Backend Developer @ FinTech Startap",
    course: "Python & AI kursi bitiruvchisi",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    salary: "800$ masofaviy ish",
    text: "O'qish jarayonida faqat quruq nazariya emas, aynan haqiqiy bozor talab qiladigan FastAPI, Docker va Telegram botlar yaratdik. Eng zo'r tomoni — bu yerdagi networking va o'quvchilar bir-birini doim qo'llab-quvvatlaydigan muhit. Birinchi oyligim bilan kurs pulini to'liq qopladim."
  },
  {
    name: "Javohir Ergashov",
    role: "Flutter Developer @ Mobil Agentlik",
    course: "Flutter Mobile kursi bitiruvchisi",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    salary: "700$ boshlang'ich maosh",
    text: "Men uchun bitta kod bilan ham iPhone, ham Android ga ilova chiqarish judayam qiziq edi. META IT SCHOOL dagi o'quv dasturi juda tizimli tuzilgan. 6 oy ichida App Store ga o'z ilovamni yukladim, diplom himoyasida esa ish taklifi (offer) oldim."
  },
  {
    name: "Madina Aliyeva",
    role: "UI/UX Designer @ IT Kompaniya",
    course: "Professional UI/UX kursi bitiruvchisi",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    salary: "600$ boshlang'ich maosh",
    text: "Dizayn kursi orqali Figma ni mukammal o'rganibgina qolmay, foydalanuvchi psixologiyasi va biznes ehtiyojlarini tushunishni o'rgandim. Behance dagi portfolio keyslarim tufayli mijozlar o'zlari aloqaga chiqa boshladi."
  }
];

const FAQS_DATA = [
  {
    q: "IT sohasida mutlaqo bilimim yo'q, o'rgana olamanmi?",
    a: "Albatta! Kurslarimiz noldan boshlovchilar uchun maxsus moslashtirilgan. O'qituvchilarimiz eng oddiy tushunchalardan boshlab bosqichma-bosqich o'rgatadi. Shuningdek, agar dasturlashga ilk bor kirayotgan bo'lsangiz, 'IT Foundation' kursimiz orqali mustahkam baza shakllantirib olishingiz mumkin."
  },
  {
    q: "Darslar qaysi formatda va qachon o'tiladi?",
    a: "Darslarimiz Offline (zamonaviy jihozlangan markazimizda) va qulay Online formatda olib boriladi. Vaqtlar: Ertalabki (09:00 - 11:00), Kunduzgi (14:00 - 16:00) va Kechki (19:00 - 21:00) smenalarda tashkil etilgan. Ishlaydigan yoki talabalar uchun kechki guruhlar juda qulay."
  },
  {
    q: "Kursni tugatgach ishga joylashish kafolati bormi?",
    a: "META IT SCHOOL huzurida maxsus 'Karyera Markazi' faoliyat yuritadi. Dasturni muvaffaqiyatli yakunlagan, barcha amaliy topshiriqlarni bajargan o'quvchilarimizga rezyume tuzish, Portfolio tayyorlash, Mock intervyular o'tkazish va 40 dan ortiq hamkor IT kompaniyalarimizga tavsiya qilish orqali ishga joylashishiga 100% amaliy ko'mak beramiz."
  },
  {
    q: "Noutbuk bo'lishi shartmi?",
    a: "Darslar davomida markazimizdagi eng so'nggi rusumdagi tezkor kompyuterlardan bepul foydalanishingiz mumkin. Biroq, uyda mustaqil shug'ullanish va amaliyot qilish uchun o'zingizning shaxsiy noutbukingiz bo'lishi tavsiya etiladi."
  },
  {
    q: "To'lovni bo'lib to'lash (muddatli to'lov) imkoniyati bormi?",
    a: "Ha, to'lovni har oy bo'lib to'lash mumkin. Shuningdek, kurs to'lovini 100% oldindan amalga oshirgan o'quvchilarimiz uchun 15% gacha maxsus chegirmalar taqdim etiladi."
  },
  {
    q: "Darslarni o'tkazib yuborsam nima bo'ladi?",
    a: "Har bir o'tilgan darsning video yozuvi, taqdimotlari va kod namunalari o'quvchining shaxsiy kabinetida saqlanadi. Bundan tashqari, darsdan tashqari vaqtda yordamchi mentorlar bilan birga mavzuni qayta ko'rib chiqishingiz mumkin."
  },
  {
    q: "Bitiruvchilarga qanday sertifikat beriladi?",
    a: "Kursni muvaffaqiyatli yakunlab, yakuniy diplom loyihasini himoya qilgan har bir o'quvchiga QR-kodli, tekshiriladigan xalqaro standartdagi rasmiy sertifikat taqdim etiladi."
  },
  {
    q: "Ochiq dars yoki bepul sinov darsi bormi?",
    a: "Ha! Siz saytimizda ariza qoldirib, o'zingiz tanlagan yo'nalish bo'yicha bepul 1-ochiq darsimizda qatnashishingiz, mentorlar bilan shaxsan suhbatlashishingiz va o'quv markazimiz muhitini ko'rishingiz mumkin."
  }
];

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Sizga ko'proq qaysi yo'nalishdagi ishlar qiziqroq tuyuladi?",
    options: [
      { text: "Chiroyli vizual dizaynlar, ranglar va qulay interfeyslar chizish", category: "design" },
      { text: "Veb-saytlar, interaktiv tugmalar va internet do'konlar yaratish", category: "web" },
      { text: "Katta ma'lumotlar, mantiq, sun'iy intellekt va aqlli botlar", category: "python" },
      { text: "Smartfonlar uchun ilovalar va o'yinlar yaratish", category: "mobile" },
      { text: "Tizimlarni xakerlardan himoya qilish va zaifliklarni qidirish", category: "security" },
      { text: "IT sohasida yangiman, eng avval mustahkam poydevor kerak", category: "foundation" }
    ]
  },
  {
    id: 2,
    question: "Kelajakda qanday ish muhitida ishlashni orzu qilasiz?",
    options: [
      { text: "Ijodiy jamoada, erkin grafik va vizual san'at uyg'unligida", category: "design" },
      { text: "Zamonaviy IT startapda Full-Stack dasturchi sifatida", category: "web" },
      { text: "Sun'iy intellekt (AI) va ilg'or backend laboratoriyalarida", category: "python" },
      { text: "Mobil ilovalar chiqaradigan xalqaro kompaniyada", category: "mobile" },
      { text: "Banklar, davlat idoralari yoki yirik korporatsiyalarda kiber-himoyachi", category: "security" },
      { text: "Har qanday yo'nalishni oson o'rganib, daromadga chiqish", category: "foundation" }
    ]
  },
  {
    id: 3,
    question: "Mantiqiy fikrlash va muammolarni hal qilishda sizning uslubingiz qanday?",
    options: [
      { text: "Insonlar his-tuyg'ulari va ularning qulayligini birinchi o'ringa qo'yaman", category: "design" },
      { text: "Yozgan kodim natijasini darhol ekranda ko'rish menga motivatsiya beradi", category: "web" },
      { text: "Murakkab masalalarni matematik va algoritmik tahlil qilishni yaxshi ko'raman", category: "python" },
      { text: "Qo'limdagi smartfonda o'zim yaratgan mahsulot ishlashini xohlayman", category: "mobile" },
      { text: "Qoidalar ortidagi kamchiliklarni topish va detektiv kabi tekshirish yoqadi", category: "security" },
      { text: "Bosqichma-bosqich, o'qituvchi nazoratida sabr bilan o'rganishni afzal bilaman", category: "foundation" }
    ]
  }
];
