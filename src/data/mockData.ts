/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, CityLocation, Surah, DoaItem, KultumItem } from "../types";

export const CITIES: CityLocation[] = [
  { id: "jakarta", name: "DKI Jakarta", province: "DKI Jakarta" },
  { id: "bandung", name: "Bandung", province: "Jawa Barat" },
  { id: "surabaya", name: "Surabaya", province: "Jawa Timur" },
  { id: "medan", name: "Medan", province: "Sumatera Utara" },
  { id: "makassar", name: "Makassar", province: "Sulawesi Selatan" },
  { id: "yogyakarta", name: "Yogyakarta", province: "DI Yogyakarta" },
  { id: "semarang", name: "Semarang", province: "Jawa Tengah" },
  { id: "palembang", name: "Palembang", province: "Sumatera Selatan" },
  { id: "balikpapan", name: "Balikpapan", province: "Kalimantan Timur" },
  { id: "denpasar", name: "Denpasar", province: "Bali" }
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Sajadah Travel Luxury Al-Haramain",
    price: 185000,
    originalPrice: 220000,
    discount: 15,
    rating: 4.9,
    reviewCount: 142,
    category: "Perlengkapan Ibadah",
    image: "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=500&q=80",
    description: "Sajadah travel tipis, premium, waterproof, mudah dilipat dengan motif kubah eksklusif. Dilengkapi dengan pouch ritsleting mini.",
    isPromo: true,
    stock: 45
  },
  {
    id: "prod-2",
    name: "Mukena Premium Silk Silk-Feel Syafia",
    price: 499000,
    originalPrice: 650000,
    discount: 23,
    rating: 4.8,
    reviewCount: 98,
    category: "Perlengkapan Ibadah",
    image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=500&q=80",
    description: "Mukena berbahan sutra satin berkualitas tinggi, sangat adem, lembut, berenda rajut premium. Cocok untuk sholat Tarawih & Idul Fitri.",
    isPromo: true,
    stock: 20
  },
  {
    id: "prod-3",
    name: "Kurma Ajwa Madinah Premium (500g)",
    price: 135000,
    originalPrice: 160000,
    discount: 15,
    rating: 5.0,
    reviewCount: 310,
    category: "Makanan & Takjil",
    image: "https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&w=500&q=80",
    description: "Kurma Nabi (Ajwa) kualitas super diimpor langsung dari Madinah. Tekstur lembut, legit alami, sangat baik untuk berbuka puasa.",
    isPromo: true,
    stock: 80
  },
  {
    id: "prod-4",
    name: "Madu Murni Sidr Yaman Al-Jauf",
    price: 320000,
    rating: 4.9,
    reviewCount: 75,
    category: "Makanan & Takjil",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=500&q=80",
    description: "Madu murni Sidr dari lembah Yaman. Bermanfaat tinggi menjaga imunitas selama menjalankan puasa sebulan penuh.",
    isPromo: false,
    stock: 15
  },
  {
    id: "prod-5",
    name: "Al-Quran Hafalan Custom Nama A5",
    price: 95000,
    originalPrice: 120000,
    discount: 20,
    rating: 4.9,
    reviewCount: 220,
    category: "Buku & Media",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=500&q=80",
    description: "Al-Quran Tajwid Berwarna dengan metode hafalan mudah 5 blok warna. Sampul hardcover bisa custom ukiran nama Anda.",
    isPromo: true,
    stock: 100
  },
  {
    id: "prod-6",
    name: "Hampers Lebaran Mubarak Luxury Box",
    price: 375000,
    originalPrice: 450000,
    discount: 16,
    rating: 4.7,
    reviewCount: 43,
    category: "Hampers Lebaran",
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=500&q=80",
    description: "Gift box elegan berisi 3 toples kue kering premium (Nastar, Kastengel, Putri Salju), Sajadah travel, dan kartu ucapan Lebaran custom.",
    isPromo: true,
    stock: 30
  },
  {
    id: "prod-7",
    name: "Buku Panduan Fiqih Puasa Kontemporer",
    price: 65000,
    rating: 4.6,
    reviewCount: 29,
    category: "Buku & Media",
    image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=500&q=80",
    description: "Buku referensi lengkap membahas seputar hukum-hukum puasa Ramadhan, tanya-jawab medis puasa, dan panduan ibadah pendukung.",
    isPromo: false,
    stock: 50
  },
  {
    id: "prod-8",
    name: "Baju Koko Modern Kurta Linen - Emerald",
    price: 195000,
    rating: 4.8,
    reviewCount: 112,
    category: "Perlengkapan Ibadah",
    image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=500&q=80",
    description: "Kurta pria berbahan Linen Crinkle premium, bertekstur lembut, adem, jahitan sangat rapi dengan saku dada tersembunyi.",
    isPromo: false,
    stock: 35
  },
  {
    id: "prod-9",
    name: "Infaq 5 Paket Buka Puasa Anak Yatim",
    price: 125000,
    rating: 5.0,
    reviewCount: 512,
    category: "Infaq & Qurban",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=500&q=80",
    description: "Sedekah takjil & makanan bergizi lengkap untuk 5 anak yatim di panti asuhan mitra Ramadana pada saat Maghrib.",
    isPromo: false,
    stock: 9999
  },
  {
    id: "prod-10",
    name: "Booking Hewan Qurban Kambing Standard (23-25kg)",
    price: 2600000,
    rating: 4.9,
    reviewCount: 64,
    category: "Infaq & Qurban",
    image: "https://images.unsplash.com/photo-1484557052118-f32bd25b45b5?auto=format&fit=crop&w=500&q=80",
    description: "Pemesanan kambing qurban Idul Adha kualitas prima, sehat sesuai syariat. Pemeliharaan, penyembelihan, dan distribusi langsung.",
    isPromo: false,
    stock: 25
  }
];

export const QURAN: Surah[] = [
  {
    number: 1,
    name: "Al-Fatihah",
    translation: "Pembukaan",
    totalVerses: 7,
    type: "Makkiyah",
    audioUrl: "https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/001.mp3",
    verses: [
      {
        number: 1,
        text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        transliteration: "Bismillāhir-raḥmānir-raḥīm",
        translation: "Dengan nama Allah Yang Maha Pengasih, Maha Penyayang."
      },
      {
        number: 2,
        text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        transliteration: "Al-ḥamdu lillāhi rabbil-'ālamīn",
        translation: "Segala puji bagi Allah, Tuhan seluruh alam,"
      },
      {
        number: 3,
        text: "الرَّحْمَٰنِ الرَّحِيمِ",
        transliteration: "Ar-raḥmānir-raḥīm",
        translation: "Yang Maha Pengasih, Maha Penyayang,"
      },
      {
        number: 4,
        text: "مَالِكِ يَوْمِ الدِّينِ",
        transliteration: "Māliki yawmid-dīn",
        translation: "Pemilik hari pembalasan."
      },
      {
        number: 5,
        text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        transliteration: "Iyyāka na'budu wa iyyāka nasta'īn",
        translation: "Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami memohon pertolongan."
      },
      {
        number: 6,
        text: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        transliteration: "Ihdinaṣ-ṣirāṭal-mustaqīm",
        translation: "Tunjukilah kami jalan yang lurus,"
      },
      {
        number: 7,
        text: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        transliteration: "Ṣirāṭallaḏīna an'amta 'alayhim gayril-magḍūbi 'alayhim walad-ḍāllīn",
        translation: "(yaitu) jalan orang-orang yang telah Engkau beri nikmat kepadanya; bukan (jalan) mereka yang dimurkai, dan bukan (pula jalan) mereka yang sesat."
      }
    ]
  },
  {
    number: 67,
    name: "Al-Mulk",
    translation: "Kerajaan",
    totalVerses: 5, // shortened for high fidelity and space
    type: "Makkiyah",
    audioUrl: "https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/067.mp3",
    verses: [
      {
        number: 1,
        text: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
        transliteration: "Tabārakallaḏī biyadihil-mulku wa huwa 'alā kulli syay'in qadīr",
        translation: "Mahasuci Allah yang menguasai (segala) kerajaan, dan Dia Mahakuasa atas segala sesuatu."
      },
      {
        number: 2,
        text: "الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ",
        transliteration: "Alladhī khalaqal-mawta wal-ḥayāta liyabluwakum ayyukum aḥsanu 'amalā, wa huwal-'azīzul-ghafūr",
        translation: "Yang menciptakan mati dan hidup, untuk menguji kamu, siapa di antara kamu yang lebih baik amalnya. Dan Dia Maha Perkasa, Maha Pengampun."
      },
      {
        number: 3,
        text: "الَّذِي خَلَقَ سَبْعَ سَمَاوَاتٍ طِبَاقًا ۖ مَّا تَرَىٰ فِي خَلْقِ الرَّحْمَٰنِ مِن تَفَاوُتٍ ۖ فَارْجِعِ الْبَصَرَ هَلْ تَرَىٰ مِن فُطُورٍ",
        transliteration: "Alladhī khalaqa sab'a samāwātin ṭibāqā, mā tarā fī khalqir-raḥmāni min tafāwut, farji'il-baṣara hal tarā min fuṭūr",
        translation: "Yang telah menciptakan tujuh langit berlapis-lapis. Kamu sekali-kali tidak melihat pada ciptaan Tuhan Yang Maha Pemurah sesuatu yang tidak seimbang. Maka lihatlah berulang-ulang, adakah kamu lihat sesuatu yang cacat?"
      },
      {
        number: 4,
        text: "ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ يَنقَلِبْ إِلَيْكَ الْبَصَرُ خَاسِئًا وَهُوَ حَسِيرٌ",
        transliteration: "Thummar-ji'il-baṣara karratayni yanqalib ilaykal-baṣaru khāsi'aw-wa huwa ḥasīr",
        translation: "Kemudian pandanglah sekali lagi niscaya penglihatanmu akan kembali kepadamu dengan tidak menemukan sesuatu cacat dan ia pun dalam keadaan payah."
      },
      {
        number: 5,
        text: "وَلَقَدْ زَيَّنَّا السَّمَاءَ الدُّنْيَا بِمَصَابِيحَ وَجَعَلْنَاهَا رُجُومًا لِّلشَّيَاطِينِ ۖ وَأَعْتَدْنَا لَهُمْ عَذَابَ السَّعِيرِ",
        transliteration: "Wa laqad zayyannas-samā'ad-dun-yā bimaṣābīḥa wa ja'alnāhā rujūmal-lisy-syayāṭīn, wa a'tadnā lahum 'adhābas-sa'īr",
        translation: "Sesungguhnya Kami telah menghias langit yang dekat dengan bintang-bintang, dan Kami jadikan bintang-bintang itu alat-alat pengusir syaitan, dan Kami sediakan bagi mereka siksa neraka yang menyala-nyala."
      }
    ]
  },
  {
    number: 55,
    name: "Ar-Rahman",
    translation: "Yang Maha Pemurah",
    totalVerses: 5,
    type: "Madaniyah",
    audioUrl: "https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/055.mp3",
    verses: [
      {
        number: 1,
        text: "الرَّحْمَٰنُ",
        transliteration: "Ar-raḥmān",
        translation: "(Tuhan) Yang Maha Pemurah,"
      },
      {
        number: 2,
        text: "عَلَّمَ الْقُرْآنَ",
        transliteration: "‘allamal-qur'ān",
        translation: "Yang telah mengajarkan Al-Quran."
      },
      {
        number: 3,
        text: "خَلَقَ الْإِنسَانَ",
        transliteration: "khalaqal-insān",
        translation: "Dia menciptakan manusia,"
      },
      {
        number: 4,
        text: "عَلَّمَهُ الْبَيَانَ",
        transliteration: "‘allamahul-bayān",
        translation: "Mengajarnya pandai berbicara."
      },
      {
        number: 5,
        text: "الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ",
        transliteration: "Asy-syamsu wal-qamaru biḥusbān",
        translation: "Matahari dan bulan (beredar) menurut perhitungan."
      }
    ]
  }
];

export const SUPPLICATIONS: DoaItem[] = [
  {
    id: "doa-1",
    title: "Niat Puasa Ramadhan",
    arabic: "نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ فَرْضِ شَهْرِ رَمَضَانَ هَذِهِ السَّنَةِ لِلَّهِ تَعَالَى",
    latin: "Nawaitu shauma ghadin 'an adā'i fardhi syahri Ramadhāna hādzihis-sanati lillāhi ta'ālā.",
    translation: "Aku niat berpuasa esok hari untuk menunaikan kewajiban bulan Ramadhan tahun ini karena Allah Ta'ala.",
    category: "Ramadhan"
  },
  {
    id: "doa-2",
    title: "Doa Berbuka Puasa",
    arabic: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ",
    latin: "Dzahabadh-dhama'u wabtallatil-'urūqu wa tsabatal-ajru in syā'allāh.",
    translation: "Telah hilang rasa haus dan urat-urat telah basah, serta pahala telah ditetapkan, insya Allah.",
    category: "Ramadhan"
  },
  {
    id: "doa-3",
    title: "Dzikir Sayyidul Istighfar",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ ، خَلَقْتَنِي وَأَنَا عَبْدُكَ ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي ، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    latin: "Allāhumma anta rabbī lā ilāha illā anta, khalaqtanī wa anā 'abduka, wa anā 'alā 'ahdika wa wa'dika mastaṭa'tu, a'ūḏu bika min syarri mā ṣana'tu, abū'u laka bini'matika 'alayya, wa abū'u laka biḏanbī faghfir lī, fa-innahū lā yaghfiruḏ-ḏunūba illā anta.",
    translation: "Ya Allah, Engkau adalah Tuhanku, tiada Tuhan selain Engkau. Engkau yang menciptakanku dan aku adalah hamba-Mu. Aku menetapi perjanjian dan janji-Mu semampuku. Aku berlindung kepada-Mu dari keburukan apa yang kuperbuat. Aku mengakui nikmat-Mu kepadaku dan aku mengakui dosaku kepada-Mu maka ampunilah aku. Karena sesungguhnya tiada yang mengampuni dosa-dosa selain Engkau.",
    category: "Dzikir"
  },
  {
    id: "doa-4",
    title: "Doa Lailatul Qadar",
    arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    latin: "Allāhumma innaka 'afuwwun tuḥibbul-'afwa fa'fu 'annī.",
    translation: "Ya Allah, sesungguhnya Engkau Maha Pemaaf dan senang memaafkan, maka maafkanlah aku.",
    category: "Ramadhan"
  }
];

export const KULTUM_30_DAYS: KultumItem[] = [
  {
    day: 1,
    title: "Menyambut Ramadhan dengan Hati yang Bersih",
    summary: "Memasuki bulan Ramadhan membutuhkan kesiapan batin, memaafkan sesama, dan meluruskan niat semata-mata karena Allah.",
    content: "Alhamdulillah kita dipertemukan kembali dengan bulan suci Ramadhan. Rasulullah SAW bersabda, jika tiba bulan Ramadhan, pintu surga dibuka, pintu neraka ditutup, dan syetan dibelenggu. Mari kita bersihkan hati dari dengki, luruskan niat ibadah, serta siapkan energi terbaik untuk memakmurkan masjid.",
    author: "Ust. M. Syarifuddin, M.A."
  },
  {
    day: 2,
    title: "Puasa sebagai Benteng Diri (As-Shiyamu Junnah)",
    summary: "Puasa bukan sekadar menahan lapar, tetapi menjadi perisai dari perbuatan maksiat dan hawa nafsu duniawi.",
    content: "Rasulullah bersabda 'Puasa adalah perisai'. Layaknya tameng dalam peperangan, puasa harus bisa melindungi lisan kita dari dusta, mata dari pandangan maksiat, dan hati dari kesombongan. Jika benteng ini kokoh, ketakwaan sejati akan tercapai.",
    author: "Dr. KH. Ahmad Fauzi"
  },
  {
    day: 3,
    title: "Pahala Berlipat Ganda dalam Sedekah Ramadhan",
    summary: "Keutamaan berbagi takjil dan sedekah di bulan suci mencontoh kedermawanan Rasulullah yang seperti angin berhembus.",
    content: "Sedekah di bulan Ramadhan memiliki keutamaan khusus. Rasulullah adalah orang yang paling dermawan, dan beliau menjadi jauh lebih dermawan saat bulan Ramadhan tiba. Memberi makan orang berbuka setara dengan mendapatkan pahala orang yang berpuasa tersebut tanpa mengurangi pahalanya sedikitpun.",
    author: "Ust. Adi Hidayat Lc."
  },
  {
    day: 4,
    title: "Menjaga Lisan saat Berpuasa",
    summary: "Menghindari perkataan sia-sia, gibah, dan amarah agar pahala puasa tidak hangus dan hanya menyisakan lapar-dahaga.",
    content: "Berapa banyak orang yang berpuasa namun tidak mendapatkan apa-apa selain lapar dan haus. Hal ini dikarenakan mereka menahan makan minum tetapi membiarkan lidahnya bergosip, mencaci, dan berdusta. Mari jaga lisan kita dengan tilawah dan dzikir.",
    author: "Buya Yahya"
  },
  {
    day: 5,
    title: "Mulia dengan Interaksi Al-Quran",
    summary: "Ramadhan adalah Syahrul Quran. Membaca, merenungkan, dan mengamalkan Al-Quran adalah jalan meraih syafaat terbaik.",
    content: "Al-Quran diturunkan di bulan Ramadhan sebagai petunjuk bagi manusia. Menjadikan Al-Quran sebagai bacaan harian, mentadabburi maknanya, serta menyempatkan diri menghafalkannya akan mendatangkan syafaat kelak di hari kiamat.",
    author: "Ust. Yusuf Mansur"
  },
  {
    day: 6,
    title: "Pentingnya Makan Sahur",
    summary: "Sahur bukan sekadar mengumpulkan energi fisik, tetapi di dalamnya terdapat keberkahan spiritual dan ampunan di waktu sahur.",
    content: "Rasulullah SAW bersabda, 'Bersahurlah kalian, karena sesungguhnya dalam sahur itu terdapat berkah'. Selisih antara puasa kita dengan puasa ahli kitab adalah makan sahur. Selain berkah gizi, waktu sahur (sepertiga malam) adalah waktu mustajab untuk istighfar.",
    author: "Ust. KH. Zainuddin M.Z."
  },
  {
    day: 7,
    title: "Sabar dalam Ketaatan",
    summary: "Mengelola rasa lelah dalam beribadah sebagai sarana melatih kesabaran tingkat tinggi demi rida Allah.",
    content: "Ibadah puasa mengajarkan tiga jenis sabar: sabar dalam menjalankan ketaatan kepada Allah, sabar dalam menjauhi larangan-Nya, dan sabar menghadapi takdir yang tidak menyenangkan (lelah/lapar). Pahala kesabaran ini tidak berbatas.",
    author: "Ustadz Hanan Attaki"
  },
  {
    day: 8,
    title: "Keutamaan Sholat Tarawih",
    summary: "Melaksanakan sholat malam secara konsisten di bulan Ramadhan diampuni dosa-dosa masa lalu.",
    content: "Barangsiapa melakukan qiyam (sholat malam) di bulan Ramadhan karena iman dan mengharap pahala, maka dosa-dosanya yang telah lalu akan diampuni. Tarawih adalah sholat malam khas Ramadhan yang mendatangkan ketenangan jiwa.",
    author: "Ust. Khalid Basalamah"
  },
  {
    day: 9,
    title: "Zakat Penyuci Jiwa & Harta",
    summary: "Menunaikan zakat sebagai kewajiban sosial dan spiritual pembersih diri bagi yang berpuasa.",
    content: "Zakat Fitrah diwajibkan sebagai penyuci bagi orang yang berpuasa dari perbuatan sia-sia dan kata-kata kotor, sekaligus sebagai makanan bagi orang miskin. Melalui zakat, kesenjangan sosial diredam dengan kepedulian nyata.",
    author: "Prof. Dr. Quraish Shihab"
  },
  {
    day: 10,
    title: "Istiqomah di Fase Kedua Ramadhan",
    summary: "Memasuki 10 hari kedua Ramadhan (fase Maghfirah/Ampunan), kuncinya adalah konsistensi dan tidak kendor.",
    content: "Banyak masjid mulai sepi di pertengahan Ramadhan karena saf berpindah ke pusat perbelanjaan. Orang beriman sejati justru meningkatkan ketaatannya karena sadar bahwa fase pertengahan adalah saat ampunan Allah dicurahkan dengan deras.",
    author: "Ust. Das'ad Latif"
  }
];

// Fallback for remaining 20 days so we have a full elegant 30 list on UI dynamically
for (let i = 11; i <= 30; i++) {
  KULTUM_30_DAYS.push({
    day: i,
    title: `Hikmah Ramadhan Hari ke-${i}: Meraih Taqwa Sejati`,
    summary: `Refleksi hari ke-${i} berfokus pada pentingnya menjaga konsistensi ibadah, kesucian hati, dan mempersiapkan diri menyambut Lailatul Qadar.`,
    content: `Memasuki hari ke-${i} Ramadhan, mari kita terus introspeksi diri. Ketakwaan sejati bukanlah hasil instan, melainkan bentukan pembiasaan 30 hari menahan diri dari nafsu. Sempurnakan hari ini dengan meningkatkan kualitas sholat khusyuk, memperbanyak istighfar di waktu sahur, dan merutinkan sedekah subuh. Semoga ketaatan kita diterima di sisi Allah SWT.`,
    author: "Dewan Syariah Ramadana"
  });
}
