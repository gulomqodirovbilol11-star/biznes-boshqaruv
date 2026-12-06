/**
 * NEXUS AUTOMATION - 7 Core Systems Detailed Data
 * Uzbek B2B Enterprise Architecture
 */

const SYSTEMS_DATA = {
  crm: {
    id: "crm",
    code: "CRM",
    name: "Mijozlar bilan aloqa boshqaruvi (CRM)",
    subtitle: "Mijozlar bilan ishlash va sotuv voronkasini to'liq avtomatlashtirish",
    badge: "Sotuv +35%",
    color: "#f43f5e",
    gradient: "from-rose-500/20 to-pink-500/10",
    borderGlow: "group-hover:border-rose-500/50",
    accentColor: "text-rose-400",
    bgAccent: "bg-rose-500/10",
    icon: "users",
    shortDesc: "Barcha aloqa kanallari (Telegram, WhatsApp, qo'ng'iroqlar) yagona oynada. Sotuv voronkasi, avtomatik vazifalar va mijozlar bazasini yo'qotishlarsiz boshqaring.",
    benefits: [
      {
        title: "Sotuv voronkasi (Sales Pipeline) konversiyasi +35%",
        desc: "Lid kelib tushgan soniyadan boshlab to'lov qabul qilinguncha har bir bosqich avtomatlashtiriladi. Bitta ham mijoz e'tibordan chetda qolmaydi."
      },
      {
        title: "Telegram, WhatsApp, Instagram va IP-telefoniya integratsiyasi",
        desc: "Menejerlar barcha xabarlarga yagona interfeysdan javob berishadi. Barcha suhbatlar va qo'ng'iroqlar yozuvi mijoz kartochkasida saqlanadi."
      },
      {
        title: "Avtomatik eslatmalar va hujjat generatsiyasi",
        desc: "Shartnoma, hisob-faktura va tijoriy takliflar 1 daqiqada avtomatik shakllanadi. Qayta aloqa va to'lov eslatmalari avtomatik yuboriladi."
      }
    ],
    features: [
      "Ko'p bosqichli vizual Kanban voronkasi",
      "O'zbekistondagi barcha IP-telefoniya provayderlari bilan integratsiya",
      "Telegram bot orqali lidlarni avtomatik qabul qilish va taqsimlash",
      "Menejerlarning kunlik faolligi va konversiya hisoboti",
      "Avtomatik SMS xabarnomalar (PlayMobile, Eskiz integratsiyasi)",
      "Mijozning to'liq LTV va xaridlar tarixi",
      "Mijozlarni segmentatsiyalash (RFM tahlil)",
      "Didox va 1C orqali hisob-fakturalarni bir tugma bilan chiqarish"
    ],
    metrics: {
      metric1: { value: "+38%", label: "Sotuv hajmi o'sishi" },
      metric2: { value: "-70%", label: "Lidni qayta ishlash vaqti" },
      metric3: { value: "0 ta", label: "Yo'qotilgan mijozlar" }
    },
    mockUi: {
      type: "pipeline",
      stages: [
        { name: "Yangi Lidlar", count: "48 ta", amount: "128,000,000 UZS" },
        { name: "Tijoriy Taklif", count: "19 ta", amount: "84,500,000 UZS" },
        { name: "Shartnoma / To'lov", count: "12 ta", amount: "164,000,000 UZS" },
        { name: "Muvaffaqiyatli", count: "34 ta", amount: "420,000,000 UZS" }
      ]
    }
  },

  erp: {
    id: "erp",
    code: "ERP",
    name: "Korxona Resurslarini Rejalashtirish (ERP)",
    subtitle: "Korxona moliyasi, ishlab chiqarish va resurslarini yagona tizimda boshqarish",
    badge: "Boshqaruv markazi",
    color: "#38bdf8",
    gradient: "from-sky-500/20 to-blue-500/10",
    borderGlow: "group-hover:border-sky-500/50",
    accentColor: "text-sky-400",
    bgAccent: "bg-sky-500/10",
    icon: "layers",
    shortDesc: "Moliyaviy oqimlar (Cash Flow, P&L, Balans), ishlab chiqarish jarayonlari (MRP), xomashyo tannarxi va korxona rentabelligini real vaqtda boshqaring.",
    benefits: [
      {
        title: "Daromad, xarajat va P&L hisoboti real vaqtda",
        desc: "Kompaniya rahbari istalgan joydan turib sof foyda, kassa qoldiqlari va xarajatlar tuzilmasini jonli grafiklarda ko'rib turadi."
      },
      {
        title: "Ishlab chiqarish (MRP) va xomashyo tannarxini hisoblash",
        desc: "Texnologik xaritalar, retsepturalar va partiyalar hisobi. Mahsulotning real tannarxi tiyinigacha avtomatik hisoblab beriladi."
      },
      {
        title: "Yagona markazlashgan boshqaruv paneli",
        desc: "Filiallar, ishlab chiqarish sexlari va omborlar o'rtasida uzluksiz integratsiya. Qoldiqlar va moliyaviy o'tkazmalar bir zumda aks etadi."
      }
    ],
    features: [
      "Boshqaruv balansi, DDS (Cash Flow) va OPiR (P&L)",
      "Ishlab chiqarish rejalashtirish va buyurtmalar navbati",
      "Asosiy vositalar va amortizatsiya hisobi",
      "Budjetlashtirish va xarajatlar limiti nazorati",
      "Ko'p valyutali hisob-kitob (UZS, USD, EUR, RUB)",
      "Loyiha rentabelligi va marjinallik tahlili",
      "Filiallararo konsolidatsiyalashgan hisobotlar",
      "Rahbar uchun Telegram orqali kunlik moliyaviy dayjest"
    ],
    metrics: {
      metric1: { value: "100%", label: "Moliyaviy shaffoflik" },
      metric2: { value: "-25%", label: "Ishlab chiqarish isroflari" },
      metric3: { value: "3x", label: "Hisobot tayyorlash tezligi" }
    },
    mockUi: {
      type: "financials",
      items: [
        { label: "Oylik Sof Foyda", value: "384,200,000 UZS", change: "+18.2%" },
        { label: "Kassa & Bank Qoldiqlari", value: "1,120,450,000 UZS", change: "Barqaror" },
        { label: "Operatsion Xarajatlar", value: "142,800,000 UZS", change: "-6.4%" }
      ]
    }
  },

  one_c: {
    id: "1c",
    code: "1C",
    name: "1C:Buxgalteriya va Soliq Integratsiyasi",
    subtitle: "Buxgalteriya, soliq va ombor hisobini to'liq avtomatlashtirish va integratsiya qilish",
    badge: "1C Rasmiy Yechim",
    color: "#f59e0b",
    gradient: "from-amber-500/20 to-yellow-500/10",
    borderGlow: "group-hover:border-amber-500/50",
    accentColor: "text-amber-400",
    bgAccent: "bg-amber-500/10",
    icon: "database",
    shortDesc: "O'zbekiston standartlari bo'yicha 1C:Predpriyatie dasturini to'liq sozlash, Didox, Soliq.uz hamda Bank-Klient bilan 2 tomonlama avtomatik integratsiya.",
    benefits: [
      {
        title: "O'zbekiston qonunchiligiga to'liq mos buxgalteriya hisoboti",
        desc: "Soliq qonunchiligi o'zgarishlariga mos yangilanishlar, QQS, foyda solig'i va daromad solig'i hisobotlarini avtomatik generatsiya qilish."
      },
      {
        title: "Didox, Soliq.uz va E-hisobvaraq integratsiyasi",
        desc: "Elektron hisob-fakturalarni bir tugma orqali yuborish, qabul qilish va 1C da provodkalarni avtomatik shakllantirish."
      },
      {
        title: "Bank-Klient va boshqa tizimlar bilan 2 tomonlama sinxronizatsiya",
        desc: "Barcha banklardan ko'chirmalarni avto-import qilish, to'lov topshirnomalarini avto-eksport qilish va CRM/POS bilan uzluksiz ulanish."
      }
    ],
    features: [
      "1C:Buxgalteriya 8.3 (O'zbekiston konfiguratsiyasi)",
      "Didox.uz, Faktura.uz va Soliq.uz bilan to'g'ridan-to'g'ri API",
      "Ipoteka, O'zsanoatqurilish, Kapital, Anor va boshqa banklar bilan sinxron",
      "Ish haqi, soliqlar va pensiya jamg'armasi hisob-kitobi",
      "Asosiy vositalar, tovar-moddiy zaxiralar inventarizatsiyasi",
      "1C bazalarini xavfsiz bulutga (Cloud 1C) ko'chirish",
      "POS va WMS bilan har soniyalik qoldiqlar almashinuvi",
      "Avtomatik zaxira nusxalash (Backup) va shifrlash"
    ],
    metrics: {
      metric1: { value: "100%", label: "Soliqqa moslik" },
      metric2: { value: "0 soniya", label: "Hujjat qidirish vaqti" },
      metric3: { value: "99.9%", label: "Provodkalar aniqligi" }
    },
    mockUi: {
      type: "sync",
      services: [
        { name: "Didox E-Hisobvaraq", status: "Sinxronlashgan", latency: "0.08s" },
        { name: "Bank-Klient (Ko'chirma)", status: "Avtomatik qabul", latency: "Real-time" },
        { name: "Soliq.uz Deklaratsiya", status: "Tayyor", latency: "100% mos" }
      ]
    }
  },

  pos: {
    id: "pos",
    code: "POS",
    name: "Tezkor Savdo va Kassa Tizimi (POS)",
    subtitle: "Do'konlar, restoranlar va savdo nuqtalari uchun zamonaviy kassa tizimi",
    badge: "Tezkor kassa (<3s)",
    color: "#10b981",
    gradient: "from-emerald-500/20 to-teal-500/10",
    borderGlow: "group-hover:border-emerald-500/50",
    accentColor: "text-emerald-400",
    bgAccent: "bg-emerald-500/10",
    icon: "shopping-bag",
    shortDesc: "3 soniyada to'lov qabul qilish, fiskal cheklar, Click, Payme, Uzum QR to'lovlar, oflayn rejim va kassa smenalarini shaffof nazorat qilish.",
    benefits: [
      {
        title: "3 soniyada kassa chekini urish va oflayn ishlash kafolati",
        desc: "Internet o'chib qolsa ham kassa to'xtamaydi. Internet kelganda barcha ma'lumotlar avtomatik markaziy serverga yuklanadi."
      },
      {
        title: "Click, Payme, Uzum Bank va karta to'lovlari bir qurilmada",
        desc: "Kassir qo'lda summa kiritmaydi — to'lov summasi to'g'ridan-to'g'ri terminal va QR-ekranga uzatiladi, xatolar 0 ga tushadi."
      },
      {
        title: "Mijozlar sodiqlik tizimi, keshbek va aksiyalar",
        desc: "Mijozning telefon raqami orqali bonuslar hisoblash, shaxsiy chegirmalar va SMS orqali yangi aksiyalardan xabardor qilish."
      }
    ],
    features: [
      "Sensorli intuitiv interfeys (planshet, monoblok yoki kompyuter)",
      "Fiskal kassa apparatlari va chek printerlar bilan integratsiya",
      "Shtrix-kod skanerlari va elektron tarozilar bilan ulanish",
      "Kassir smenasi ochilishi va yopilishida X va Z hisobotlar",
      "O'g'rilik va kassir xatolarini oldini oluvchi videonazorat integratsiyasi",
      "Split to'lovlar (qisman naqd, qisman karta orqali)",
      "Restoran va kafelar uchun stollar, oshxona printeri (KDS)",
      "Markirovka (Asl Belgisi) kodlarini bir zumda tekshirish"
    ],
    metrics: {
      metric1: { value: "2.4 sek", label: "O'rtacha xizmat vaqti" },
      metric2: { value: "0%", label: "Kassir kamomadi" },
      metric3: { value: "100%", label: "Oflayn ishlash imkoni" }
    },
    mockUi: {
      type: "pos_receipt",
      receipt: {
        number: "#4892",
        items: [
          { name: "Premium Kostyum-Shim", qty: "1 dona", price: "850,000 UZS" },
          { name: "Klassik Ko'ylak (Oq)", qty: "2 dona", price: "340,000 UZS" }
        ],
        total: "1,190,000 UZS",
        payment: "Click QR (To'landi)"
      }
    }
  },

  wms: {
    id: "wms",
    code: "WMS",
    name: "Omborxona Boshqaruvi Tizimi (WMS)",
    subtitle: "Omborxona, shtrix-kodlash va tovar qoldiqlarini real vaqtda boshqarish",
    badge: "99.9% Aniqlik",
    color: "#8b5cf6",
    gradient: "from-purple-500/20 to-indigo-500/10",
    borderGlow: "group-hover:border-purple-500/50",
    accentColor: "text-purple-400",
    bgAccent: "bg-purple-500/10",
    icon: "package",
    shortDesc: "Manzilli saqlash (yacheykalashtirish), TSD terminallar orqali qabul va jo'natish, FIFO/FEFO tartibi hamda to'xtovsiz tezkor inventarizatsiya.",
    benefits: [
      {
        title: "Manzilli saqlash (Yacheykalashtirish) tizimi",
        desc: "Har bir tovar aniq o'z qatori, javoni va yacheykasida saqlanadi. Yangi ishchi ham tovar qayerdaligini 10 soniyada topadi."
      },
      {
        title: "TSD (Ma'lumot yig'ish terminallari) va shtrix-kodlash",
        desc: "Tovar qabuli va buyurtma terish TSD skaner orqali amalga oshadi. Inson omilidan kelib chiqadigan adashishlar 99.9% ga kamayadi."
      },
      {
        title: "FIFO / FEFO nazorati va to'xtovsiz inventarizatsiya",
        desc: "Muddati o'tish xavfi yuqori bo'lgan mahsulotlar birinchi navbatda jo'natiladi. Ombor faoliyatini to'xtatmasdan zonalar bo'yicha hisob-kitob."
      }
    ],
    features: [
      "Omborning 3D / 2D vizual xaritasi va yacheykalar manzili",
      "TSD orqali tovarlarni qabul qilish, joylashtirish va terish",
      "Cross-docking (omborda ushlab turmasdan to'g'ridan-to'g'ri jo'natish)",
      "Partiyalar, seriya raqamlari va yaroqlilik muddati nazorati",
      "Shtrix-kod va QR-kodli yorliqlarni avtomatik chop etish",
      "Kritik qoldiq chegarasi haqida avtomatik ogohlantirish",
      "Ombor xodimlarining shaxsiy samaradorlik (KPI) tahlili",
      "1C va ERP bilan tovar harakatlarini real vaqtda sinxronlash"
    ],
    metrics: {
      metric1: { value: "99.9%", label: "Inventarizatsiya aniqligi" },
      metric2: { value: "5 barobar", label: "Tovar terish tezligi" },
      metric3: { value: "0%", label: "Yaroqlilik muddati yo'qotishi" }
    },
    mockUi: {
      type: "warehouse",
      zones: [
        { zone: "Zona A (Tez aylanuvchi)", fill: "94%", count: "1,420 SKU" },
        { zone: "Zona B (Asosiy saqlash)", fill: "78%", count: "3,850 SKU" },
        { zone: "Zona C (Pallet joylari)", fill: "86%", count: "640 Pallet" }
      ]
    }
  },

  hrm: {
    id: "hrm",
    code: "HRM",
    name: "Kadrlar va Ish Haqi Tizimi (HRM)",
    subtitle: "Xodimlar davomati, ish haqi, KPI va kadrlar bo'limini raqamlashtirish",
    badge: "Face ID Davomat",
    color: "#ec4899",
    gradient: "from-pink-500/20 to-rose-500/10",
    borderGlow: "group-hover:border-pink-500/50",
    accentColor: "text-pink-400",
    bgAccent: "bg-pink-500/10",
    icon: "user-check",
    shortDesc: "Face ID biometrik davomat, avtomatik tabel, xodimlarning KPI ko'rsatkichlari, jarima/bonuslar va oylik maoshni xatolarsiz hisoblash.",
    benefits: [
      {
        title: "Face ID va biometrik davomat nazorati",
        desc: "Kechikishlar, kelmaganliklar va erta ketishlar soniyagacha aniqlanadi. Bir-biri uchun belgilab qo'yish holatlari butunlay yo'qoladi."
      },
      {
        title: "Avtomatik tabel (Timesheet) va ish haqi hisob-kitobi",
        desc: "Oylik, soatbay yoki ishbay ish haqini hisoblash 3 daqiqa vaqt oladi. Barcha mukofot va ushlanmalar avtomatlashgan."
      },
      {
        title: "Shaffof KPI va motivatsiya tizimi",
        desc: "Har bir xodim o'z shaxsiy kabinetida bajargan rejasini va unga qo'shilayotgan bonuslarni real vaqtda ko'rib turadi."
      }
    ],
    features: [
      "Hikvision, ZKTeco va Face ID kameralar bilan to'g'ridan-to'g'ri aloqa",
      "Xodimlarning elektron shaxsiy yig'majildi va mehnat shartnomalari",
      "Mehnat.uz (YMMT) tizimiga ma'lumotlarni o'tkazishga ko'mak",
      "Ta'til, kasallik varaqasi va xizmat safarlari arizalari onlayn",
      "Xodimlar uchun mobil ilova va Telegram-bot shaxsiy kabinet",
      "KPI asosidagi avtomatlashtirilgan oylik reyting",
      "1C:ЗУП (ZUP) va buxgalteriya bilan avtomatik integratsiya",
      "Ishdan bo'shash xavfini (Turnover rate) sun'iy intellekt tahlili"
    ],
    metrics: {
      metric1: { value: "100%", label: "Davomat shaffofligi" },
      metric2: { value: "3 daqiqa", label: "Oylik hisoblash vaqti" },
      metric3: { value: "+28%", label: "Mehnat unumdorligi" }
    },
    mockUi: {
      type: "hrm_stats",
      employees: [
        { name: "Alisher Rasulov (Sotuv)", kpi: "114%", bonus: "+2,400,000 UZS" },
        { name: "Dilnoza Karimova (Moliya)", kpi: "100%", bonus: "+1,200,000 UZS" },
        { name: "Jasur Bekmirzayev (WMS)", kpi: "108%", bonus: "+1,800,000 UZS" }
      ]
    }
  },

  scm: {
    id: "scm",
    code: "SCM",
    name: "Ta'minot Zanjiri va Logistika (SCM)",
    subtitle: "Ta'minot zanjiri, xaridlar va logistika jarayonlarini nazorat qilish",
    badge: "Aqlli xarid & GPS",
    color: "#06b6d4",
    gradient: "from-cyan-500/20 to-teal-500/10",
    borderGlow: "group-hover:border-cyan-500/50",
    accentColor: "text-cyan-400",
    bgAccent: "bg-cyan-500/10",
    icon: "truck",
    shortDesc: "Xaridlar avtomatizatsiyasi, yetkazib beruvchilar reytingi, xomashyo yetishmovchiligini oldindan bashorat qilish va transport logistikasi.",
    benefits: [
      {
        title: "Xarid buyurtmalarini sun'iy intellekt asosida rejalashtirish",
        desc: "Tizim tovarlar va xomashyo qoldig'ini sotuv tezligiga taqqoslab, qachon va qancha buyurtma berish kerakligini o'zi hisoblaydi."
      },
      {
        title: "Yetkazib beruvchilar bazasi va narxlar tahlili",
        desc: "Eng maqbul narx, to'lov shartlari va yetkazib berish muddatlarini taqqoslash. B2B tenderlar va xarid jarayoni shaffoflashadi."
      },
      {
        title: "Transport logistikasi va GPS monitoring",
        desc: "Haydovchilar uchun optimal marshrut tuzish, yuk yetib borish vaqtini mijozga avtomatik yetkazish va yoqilg'i sarfi nazorati."
      }
    ],
    features: [
      "Xaridga arizalarni tasdiqlashning ko'p bosqichli elektron yo'li",
      "Yetkazib beruvchilar reytingi (narx, muddat, sifat bo'yicha)",
      "Kritik qoldiq yetganda xarid buyurtmasini avto-yaratish",
      "Import shartnomalari, bojxona va deklaratsiya hisobi",
      "Transport yuklamasini (kubatura va vazn) avtomatik hisoblash",
      "Mijozlarga 'Buyurtmangiz yo'lda' SMS kuzatuv havolasi",
      "Haydovchilar mobil ilovasi (Yetkazildi / Imzo / Pul qabuli)",
      "WMS va ERP bilan ta'minot zanjirining uzluksiz integratsiyasi"
    ],
    metrics: {
      metric1: { value: "-18%", label: "Xarid xarajatlari tejalishi" },
      metric2: { value: "0 ta", label: "Xomashyo to'xtab qolish holati" },
      metric3: { value: "+30%", label: "Logistika tezligi" }
    },
    mockUi: {
      type: "shipment",
      orders: [
        { id: "XARID-1082", supplier: "Global Chemicals MCHJ", status: "Bojxonada", eta: "Ertaga 14:00" },
        { id: "LOGIST-402", route: "Toshkent -> Samarqand (Avto #054)", status: "Yetkazilmoqda (74%)", eta: "Bugun 19:30" }
      ]
    }
  }
};

window.SYSTEMS_DATA = SYSTEMS_DATA;
