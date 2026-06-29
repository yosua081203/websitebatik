'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// Database Batik dengan penambahan Parang Seling
const databaseBatik = [
  {
    id: 'batik-kawung-01',
    nama: { id: 'Kawung Mataram', en: 'Kawung Mataram' },
    asalDaerah: { id: 'Yogyakarta', en: 'Yogyakarta' },
    jenisBatik: { id: 'Tulis', en: 'Hand-written' },
    motifUtama: { id: 'Geometris (Kolang-kaling)', en: 'Geometric (Palm Fruit)' },
    pencipta: 'Kraton Mataram',
    abad: 'Abad ke-13',
    filosofi: {
      id: 'Bentuk geometris empat oval yang menyerupai buah aren (kolang-kaling) melambangkan empat arah mata angin dan sumber energi semesta. Motif ini mengingatkan manusia agar selalu ingat pada asal-usulnya, menjaga hawa nafsu, serta memiliki hati yang bersih dan suci.',
      en: 'Four oval geometric shapes resembling palm fruit (kolang-kaling) symbolize the four cardinal directions and the universal energy sources. This motif reminds humans to always remember their origins, control passions, and maintain a clean and pure heart.'
    },
    imageUrl: '/images/kawung-mataram.png',
    institusiPenyimpan: 'Museum Sonobudoyo',
    lisensiData: 'Public Domain (CC0)'
  },
  {
    id: 'batik-gurdo-02',
    nama: { id: 'Gurdo Solo', en: 'Gurdo Solo' },
    asalDaerah: { id: 'Surakarta', en: 'Surakarta' },
    jenisBatik: { id: 'Tulis', en: 'Hand-written' },
    motifUtama: { id: 'Burung Garuda (Gurda)', en: 'Garuda Bird (Gurda)' },
    pencipta: 'Kraton Surakarta',
    abad: 'Abad ke-18',
    filosofi: {
      id: 'Gurda atau Garuda adalah simbol dunia atas yang melambangkan matahari, kegagahan, dan perlindungan. Motif ini menjadi doa dan harapan agar pemakainya memiliki jiwa kepemimpinan yang tangguh, berwibawa, dan senantiasa mampu mengayomi masyarakat di sekitarnya.',
      en: 'Gurda or Garuda is a symbol of the upper world representing the sun, gallantry, and protection. This motif serves as a prayer and hope that the wearer possesses strong, authoritative leadership qualities, and is always capable of protecting the surrounding community.'
    },
    imageUrl: '/images/Gurdo-Solo.png',
    institusiPenyimpan: 'Museum Radya Pustaka Surakarta',
    lisensiData: 'Creative Commons BY-SA'
  },
  {
    id: 'batik-merak-03',
    nama: { id: 'Merak Lasem', en: 'Merak Lasem' },
    asalDaerah: { id: 'Lasem (Rembang)', en: 'Lasem (Rembang)' },
    jenisBatik: { id: 'Tulis', en: 'Hand-written' },
    motifUtama: { id: 'Burung Merak & Floral', en: 'Peacock & Floral' },
    pencipta: 'Pengrajin Peranakan Lasem',
    abad: 'Abad ke-19',
    filosofi: {
      id: 'Merupakan hasil akulturasi yang indah antara budaya Jawa dan Tionghoa. Burung merak melambangkan keindahan, keanggunan, dan keharmonisan hidup. Dipadukan dengan warna "bang-bangan" (merah) khas Lasem yang bermakna kemakmuran dan kebahagiaan.',
      en: 'A beautiful acculturation between Javanese and Chinese cultures. The peacock symbolizes beauty, elegance, and harmony of life. Combined with the signature "bang-bangan" (red) color of Lasem, which signifies prosperity and happiness.'
    },
    imageUrl: '/images/merak-lasem.png',
    institusiPenyimpan: 'Museum Batik Lasem',
    lisensiData: 'Creative Commons BY-NC'
  },
  {
    id: 'batik-megamendung-04',
    nama: { id: 'Mega Mendung', en: 'Mega Mendung' },
    asalDaerah: { id: 'Cirebon', en: 'Cirebon' },
    jenisBatik: { id: 'Tulis', en: 'Hand-written' },
    motifUtama: { id: 'Awan (Megamendung)', en: 'Clouds (Megamendung)' },
    pencipta: 'Pangeran Cakrabuana',
    abad: 'Abad ke-16',
    filosofi: {
      id: 'Terpengaruh oleh seni ukir awan khas Tiongkok. Bentuk awan berlapis melambangkan dunia atas yang membawa hujan. Bermakna kesuburan, pemberi kehidupan, serta menjadi pengingat agar manusia senantiasa bersabar dan mampu meredam amarah dalam situasi apa pun.',
      en: 'Influenced by traditional Chinese cloud carving art. The layered cloud shapes symbolize the upper world that brings rain. It signifies fertility, life-giver, and serves as a reminder for humans to always be patient and capable of dampening anger in any situation.'
    },
    imageUrl: '/images/mega-mendung.png',
    institusiPenyimpan: 'Keraton Kasepuhan Cirebon',
    lisensiData: 'Creative Commons BY-NC'
  },
  {
    id: 'batik-ceplok-05',
    nama: { id: 'Ceplok Gayo', en: 'Ceplok Gayo' },
    asalDaerah: { id: 'Gayo (Aceh)', en: 'Gayo (Aceh)' },
    jenisBatik: { id: 'Tulis', en: 'Hand-written' },
    motifUtama: { id: 'Geometris Kerawang Gayo', en: 'Geometric Gayo Filigree' },
    pencipta: 'Seniman Kain Gayo',
    abad: 'Abad ke-20',
    filosofi: {
      id: 'Perpaduan harmonis antara pola ceplok geometris Nusantara dengan struktur Kerawang Gayo yang khas. Melambangkan keteraturan hidup, keteguhan iman, prinsip mupakat (musyawarah), serta ikatan kekeluargaan yang erat dan kokoh dalam tatanan sosial masyarakat dataran tinggi Gayo.',
      en: 'A harmonious blend of the geometric ceplok patterns of the archipelago with the distinctive structure of Gayo Filigree. Symbolizes the order of life, steadfastness of faith, the principle of mupakat (consensus), and close family bonds within the social structure of the Gayo highlands.'
    },
    imageUrl: '/images/ceplok-gayo.png',
    institusiPenyimpan: 'Balai Pelestarian Kebudayaan Aceh',
    lisensiData: 'Creative Commons BY-SA'
  },
  {
    id: 'batik-tengkawang-06',
    nama: { id: 'Tengkawang Ampiek', en: 'Tengkawang Ampiek' },
    asalDaerah: { id: 'Kalimantan Timur', en: 'East Kalimantan' },
    jenisBatik: { id: 'Seni Komposisi / Cetak & Tulis', en: 'Composition Art / Print & Hand-written' },
    motifUtama: { id: 'Pohon Tengkawang & Ukiran Daun', en: 'Tengkawang Tree & Leaf Carvings' },
    pencipta: 'Pengrajin Tradisional Kalimantan Timur',
    abad: 'Abad ke-20',
    filosofi: {
      id: 'Mengangkat visual pohon Tengkawang, flora endemik Kalimantan yang sakral dan penuh manfaat, dipadukan dengan pola garis Ampiek khas Kalimantan Timur. Motif ini melambangkan kemakmuran, keterikatan yang kuat dengan alam hutan hujan Borneo, serta simbol perlindungan bagi kehidupan masyarakat sekitar.',
      en: 'Highlights the visuals of the Tengkawang tree, a sacred and highly beneficial flora endemic to Kalimantan, blended with the signature Ampiek line patterns of East Kalimantan. This motif symbolizes prosperity, a strong attachment to the nature of the Borneo rainforest, and a symbol of protection for the lives of the surrounding community.'
    },
    imageUrl: '/images/tengkawang-ampiek.png',
    institusiPenyimpan: 'Sekretariat Dewan Kerajinan Nasional Daerah (Dekranasda) Kaltim',
    lisensiData: 'Creative Commons BY-NC-ND'
  },
  {
    id: 'batik-parang-seling-07',
    nama: { id: 'Parang Seling', en: 'Parang Seling' },
    asalDaerah: { id: 'Jawa Tengah (Yogyakarta/Solo)', en: 'Central Java (Yogyakarta/Solo)' },
    jenisBatik: { id: 'Tulis', en: 'Hand-written' },
    motifUtama: { id: 'Parang & Motif Bunga', en: 'Parang & Floral Motif' },
    pencipta: 'Kraton Mataram',
    abad: 'Abad ke-16',
    filosofi: {
      id: 'Merupakan varian feminin dari motif Parang klasik yang diselingi dengan motif bunga. Perpaduan ini melambangkan keseimbangan hidup: kelembutan, kehalusan budi, dan kasih sayang yang berpadu dengan ketegasan prinsip, kekuatan, serta keyakinan yang teguh dalam menjalani kehidupan.',
      en: 'A feminine variation of the classic Parang motif interspersed with floral patterns. This blend symbolizes the balance of life: gentleness, refinement, and compassion combined with firm principles, strength, and unwavering conviction in navigating life.'
    },
    imageUrl: '/images/parang-seling.png',
    institusiPenyimpan: 'Museum Keraton Yogyakarta',
    lisensiData: 'Creative Commons BY-SA'
  }
];

const uiTranslations = {
  id: {
    navCatalog: 'KATALOG',
    navAbout: 'TENTANG BATIK',
    navContact: 'HUBUNGI KAMI',
    frameworkSub: 'kerangka pelestarian data budaya',
    langLabel: 'Pilih Bahasa',
    heroBadge: '✨ Warisan Budaya Digital',
    heroTitle1: 'Temukan',
    heroTitle2: 'Mahakarya Batik',
    heroTitle3: 'Indonesia',
    heroDesc: 'Jelajahi metadata akses terbuka, filosofi mendalam, dan registri institusi terverifikasi dari motif kain tradisional.',
    searchPlaceholder: 'Cari berdasarkan motif atau daerah...',
    searchClear: 'Hapus',
    repoSub: 'Platform Digital Repositori Kebudayaan Indonesia Terintegrasi.',
    statItems: 'Item Disimpan',
    statArsip: 'Arsip Terhubung',
    statValid: 'Divalidasi EDM',
    catalogTitle: 'Koleksi Motif Batik',
    catalogSub: 'Repositori Artefak Budaya Indonesia',
    cardEra: 'Era',
    cardDetail: 'Detail',
    notFound: 'Motif tidak ditemukan.',
    aboutTitle: 'Mengenal Lebih Dekat: Apa Itu Batik?',
    aboutP1: 'Secara etimologi, kata Batik berasal dari gabungan kata bahasa Jawa "amba" yang berarti menulis, dan "titik" yang merujuk pada titik-titik kecil. Ini merepresentasikan proses panjang dan teliti dalam menciptakan sebuah karya seni di atas kain, di mana setiap titik dan garis yang dibubuhkan merupakan ekspresi jiwa serta ketangkasan sang perajin.',
    aboutP2: 'Secara teknis, Batik adalah sebuah seni "merintang warna" yang menggunakan malam (lilin khusus) sebagai penahan warna. Malam ini ditorehkan pada kain putih (biasanya mori) menggunakan alat tradisional seperti canting untuk desain rumit, atau cap tembaga untuk pola yang lebih konsisten. Proses ini dilakukan berulang kali melalui tahap pencelupan warna, penguncian (fiksasi), hingga peluruhan lilin untuk menghasilkan motif yang elegan dan bernilai tinggi.',
    aboutP3: 'Batik bukan sekadar busana, melainkan narasi visual. Setiap guratan motif menyimpan filosofi mendalam, doa, serta harapan bagi pemakainya. Sebagai wujud pengakuan dunia atas kekayaan budaya ini, UNESCO secara resmi menetapkan Batik Indonesia sebagai Warisan Kemanusiaan untuk Budaya Lisan dan Nonbendawi pada 2 Oktober 2009, yang kemudian dirayakan sebagai Hari Batik Nasional.',
    typeTulis: 'Batik Tulis',
    typeTulisDesc: 'Dibuat secara manual menggunakan tangan dengan alat canting. Memerlukan ketelitian tinggi dan waktu pengerjaan yang lama, menjadikannya karya seni dengan nilai eksklusivitas tertinggi.',
    typeCap: 'Batik Cap',
    typeCapDesc: 'Menggunakan stempel tembaga yang telah dibentuk pola untuk diaplikasikan ke kain. Teknik ini menghasilkan pola yang sangat presisi, simetris, dan diproduksi lebih cepat daripada tulis.',
    typeLukis: 'Batik Lukis',
    typeLukisDesc: 'Sebuah teknik ekspresif di mana seniman melukis langsung di atas kain menggunakan kuas atau canting tanpa terikat pada pola patron tradisional, layaknya melukis di atas kanvas.',
    footerRights: 'Kerangka Digital Batik Nusantara. Hak Cipta Dilindungi Undang-Undang.'
  },
  en: {
    navCatalog: 'CATALOG',
    navAbout: 'ABOUT BATIK',
    navContact: 'CONTACT US',
    frameworkSub: 'cultural data preservation framework',
    langLabel: 'Language',
    heroBadge: '✨ Digital Cultural Heritage',
    heroTitle1: 'Discover',
    heroTitle2: 'The Masterpiece of',
    heroTitle3: 'Indonesian Batik',
    heroDesc: 'Explore open-access metadata, profound philosophies, and verified institutional registries of traditional fabric motifs.',
    searchPlaceholder: 'Search by motif or region...',
    searchClear: 'Clear',
    repoSub: 'Integrated Digital Repository Platform for Indonesian Culture.',
    statItems: 'Items Stored',
    statArsip: 'Connected Archives',
    statValid: 'EDM Validated',
    catalogTitle: 'Batik Motif Collection',
    catalogSub: 'Indonesian Cultural Artifact Repository',
    cardEra: 'Era',
    cardDetail: 'Detail',
    notFound: 'Motif not found.',
    aboutTitle: 'Getting Closer: What is Batik?',
    aboutP1: 'Etymologically, the word "Batik" stems from the Javanese words "amba" (to write) and "titik" (dot). This reflects the meticulous and lengthy process of creating art on fabric, where every dot and line represents the artist’s soul and dexterity.',
    aboutP2: 'Technically, Batik is a "wax-resist" dyeing technique. A special wax, known as "malam," is applied to the white fabric using tools like a "canting" for intricate designs or a copper stamp for a consistent pattern. The process involves multiple stages of dyeing, fixing, and wax removal to achieve elegant, high-value motifs.',
    aboutP3: 'Batik is more than just clothing; it is a visual narrative. Each stroke carries deep philosophy, prayers, and aspirations for the wearer. Recognizing its immense cultural significance, UNESCO designated Indonesian Batik as a Masterpiece of the Oral and Intangible Heritage of Humanity on October 2, 2009, now celebrated annually as National Batik Day.',
    typeTulis: 'Hand-drawn Batik',
    typeTulisDesc: 'Created manually using a "canting" tool. It requires extreme precision and patience, resulting in a piece of high artistic value and unique character.',
    typeCap: 'Stamped Batik',
    typeCapDesc: 'Produced using copper stamps to apply the wax pattern. This method ensures highly precise, symmetrical designs and allows for faster production compared to hand-drawn methods.',
    typeLukis: 'Painted Batik',
    typeLukisDesc: 'An expressive technique where the artist paints directly onto the fabric using brushes or canting without relying on traditional patterns, similar to painting on a canvas.',
    footerRights: 'Batik Nusantara Digital Framework. All Rights Reserved.'
  }
};

const colorModes = ['normal', 'protanopia', 'deuteranopia', 'tritanopia', 'grayscale'];

const modeLabels: Record<string, string> = {
  normal: 'Normal (Default)',
  protanopia: 'Protanopia (Buta Merah)',
  deuteranopia: 'Deuteranopia (Buta Hijau)',
  tritanopia: 'Tritanopia (Buta Biru)',
  grayscale: 'Monokrom (Grayscale)'
};

export default function SimpleBatikHome() {
  const [searchQuery, setSearchQuery] = useState('');
  const [colorMode, setColorMode] = useState('normal'); 
  const [isColorMenuOpen, setIsColorMenuOpen] = useState(false);
  
  const [lang, setLang] = useState<'id' | 'en'>('id');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const t = uiTranslations[lang];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'scale-90', 'translate-y-10');
            entry.target.classList.add('opacity-100', 'scale-100', 'translate-y-0');
          } else {
            entry.target.classList.remove('opacity-100', 'scale-100', 'translate-y-0');
            entry.target.classList.add('opacity-0', 'scale-90', 'translate-y-10');
          }
        });
      },
      { threshold: 0.1 }
    );

    const bloomElements = document.querySelectorAll('.bloom-animate');
    bloomElements.forEach((el) => observer.observe(el));

    return () => {
      bloomElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredBatik = databaseBatik.filter((batik) =>
    batik.nama[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
    batik.asalDaerah[lang].toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <svg className="hidden">
        <defs>
          <filter id="protanopia">
            <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0  0.558, 0.442, 0, 0, 0  0, 0.242, 0.758, 0, 0  0, 0, 0, 1, 0" />
          </filter>
          <filter id="deuteranopia">
            <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0  0.7, 0.3, 0, 0, 0  0, 0.3, 0.7, 0, 0  0, 0, 0, 1, 0" />
          </filter>
          <filter id="tritanopia">
            <feColorMatrix type="matrix" values="0.95, 0.05, 0, 0, 0  0, 0.433, 0.567, 0, 0  0, 0.475, 0.525, 0, 0  0, 0, 0, 1, 0" />
          </filter>
        </defs>
      </svg>

      <div 
        className={`min-h-screen bg-[#fcfcfc] text-[#1a1a1a] font-sans antialiased transition-all duration-500 ${colorMode === 'grayscale' ? 'grayscale' : ''}`}
        style={{ filter: colorMode !== 'normal' && colorMode !== 'grayscale' ? `url(#${colorMode})` : 'none' }}
      >
        <nav className="bg-[#111111] text-neutral-400 text-xs py-4 px-6 flex justify-between items-center border-b border-neutral-900 sticky top-0 z-50 uppercase tracking-wider">
          <div className="flex gap-8 font-medium items-center">
            <button onClick={() => scrollToSection('catalog')} className="hover:text-white transition">
              {t.navCatalog}
            </button>
            <button onClick={() => scrollToSection('about-batik')} className="hover:text-white transition">
              {t.navAbout}
            </button>
            <a href="mailto:support@batiknusantara.id" className="hover:text-white transition">
              {t.navContact}
            </a>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden lg:block text-neutral-500 text-xs lowercase italic font-serif">
              {t.frameworkSub}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setIsLangMenuOpen(!isLangMenuOpen);
                  setIsColorMenuOpen(false);
                }}
                className="bg-white/10 text-white text-[11px] font-bold px-3 py-1.5 rounded-lg hover:bg-white/20 transition flex items-center gap-1.5 tracking-normal border border-white/5"
                title={t.langLabel}
              >
                <span>🌐</span>
                <span className="uppercase font-mono">{lang}</span>
              </button>

              <div 
                className={`absolute top-full right-0 mt-3 w-40 flex flex-col bg-white p-1.5 rounded-xl shadow-2xl border border-neutral-200 transition-all duration-300 origin-top-right ${
                  isLangMenuOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
                }`}
              >
                <button
                  onClick={() => {
                    setLang('id');
                    setIsLangMenuOpen(false);
                  }}
                  className={`text-xs px-3 py-2 rounded-lg text-left transition-colors font-medium ${
                    lang === 'id' ? 'bg-[#0055ff] text-white shadow-sm' : 'hover:bg-neutral-100 text-neutral-700'
                  }`}
                >
                  Bahasa Indonesia
                </button>
                <button
                  onClick={() => {
                    setLang('en');
                    setIsLangMenuOpen(false);
                  }}
                  className={`text-xs px-3 py-2 rounded-lg text-left transition-colors font-medium ${
                    lang === 'en' ? 'bg-[#0055ff] text-white shadow-sm' : 'hover:bg-neutral-100 text-neutral-700'
                  }`}
                >
                  English (UK/US)
                </button>
              </div>
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setIsColorMenuOpen(!isColorMenuOpen);
                  setIsLangMenuOpen(false);
                }}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-105 ${
                  colorMode !== 'normal' 
                    ? 'bg-[#0055ff] text-white' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                title="Pengaturan Aksesibilitas Warna"
              >
                <span className="text-sm">👁️</span>
              </button>

              <div 
                className={`absolute top-full right-0 mt-3 w-56 flex flex-col bg-white p-2 rounded-xl shadow-2xl border border-neutral-200 transition-all duration-300 origin-top-right ${
                  isColorMenuOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
                }`}
              >
                <div className="text-[10px] font-bold text-neutral-400 mb-2 px-3 pt-2 uppercase tracking-wider">Mode Tampilan</div>
                <div className="flex flex-col gap-1">
                  {colorModes.map((mode) => (
                    <button
                      key={mode}
                      onClick={() => {
                        setColorMode(mode);
                        setIsColorMenuOpen(false);
                      }}
                      className={`text-xs px-4 py-2 rounded-lg text-left transition-colors capitalize ${
                        colorMode === mode 
                          ? 'bg-[#0055ff] text-white font-medium shadow-sm' 
                          : 'hover:bg-neutral-100 text-neutral-700'
                      }`}
                    >
                      {modeLabels[mode]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </nav>

        <section className="relative h-screen w-full overflow-hidden bg-black">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-0 z-0 w-full h-full object-cover block"
          >
            <source src="/frontend%20batik.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 z-10 bg-black/40" />

          <div className="relative z-20 h-full w-full flex flex-col justify-center items-center px-6 text-center text-white space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[11px] font-medium tracking-widest uppercase border border-white/20 bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1000ms] ease-out">
              {t.heroBadge}
            </div>

            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1200ms] ease-out delay-100">
              {t.heroTitle1} <br />
              <span className="italic font-normal text-[#d4af37]">{t.heroTitle2}</span> {t.heroTitle3}
            </h1>
            
            <p className="text-sm md:text-base text-neutral-200 max-w-xl mx-auto opacity-90 font-light bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1200ms] ease-out delay-200">
              {t.heroDesc}
            </p>

            <div className="max-w-md w-full mx-auto pt-4 bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1200ms] ease-out delay-300">
              <div className="flex bg-white rounded-xl overflow-hidden shadow-lg p-1 border border-neutral-200/50">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full px-4 py-2.5 bg-transparent text-neutral-800 placeholder-neutral-400 text-sm focus:outline-none"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="px-3 text-xs text-neutral-400 hover:text-neutral-900 transition"
                  >
                    {t.searchClear}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="relative w-full bg-[#fcfcfc] overflow-hidden">
          
          <div 
            className="absolute inset-0 z-0 pointer-events-none"
            style={{ 
              backgroundImage: "url('/images/mandala.png')",
              backgroundSize: "100vw auto", 
              backgroundPosition: "top center",
              backgroundRepeat: "repeat-y",
              filter: "invert(1) grayscale(1) opacity(0.25)" 
            }}
          />

          {/* KONTEN STATISTIK (REPOSITORY) */}
          <div 
            id="repository" 
            className="relative z-10 w-full px-6 py-16 sm:py-20 flex items-center justify-center scroll-mt-20 border-b border-neutral-200"
          >
            <div className="w-full max-w-7xl mx-auto bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1000ms] ease-out">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-8 sm:gap-12">
                    <div className="space-y-3 text-center sm:text-left">
                        <div className="inline-flex items-center justify-center sm:justify-start gap-1 text-2xl sm:text-3xl font-black tracking-tight text-neutral-900 uppercase w-full">
                            <span>batik</span>
                            <span className="bg-[#0055ff] text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-sm text-lg sm:text-xl lowercase font-serif font-bold tracking-normal shadow-sm">
                            nusantara
                            </span>
                        </div>
                        <p className="text-[10px] sm:text-xs text-neutral-500 max-w-xs uppercase tracking-widest font-medium mx-auto sm:mx-0">
                            {t.repoSub}
                        </p>
                    </div>
                    
                    <div className="flex gap-6 sm:gap-12 text-center">
                        <div>
                          <div className="text-2xl sm:text-4xl font-serif font-bold text-neutral-900 mb-1">{databaseBatik.length}</div>
                          <div className="text-[9px] sm:text-[10px] font-mono tracking-wider text-neutral-500 uppercase">{t.statItems}</div>
                        </div>
                        <div className="border-l border-neutral-200 pl-6 sm:pl-12">
                          <div className="text-2xl sm:text-4xl font-serif font-bold text-neutral-900 mb-1">{databaseBatik.length}</div>
                          <div className="text-[9px] sm:text-[10px] font-mono tracking-wider text-neutral-500 uppercase">{t.statArsip}</div>
                        </div>
                        <div className="border-l border-neutral-200 pl-6 sm:pl-12">
                          <div className="text-2xl sm:text-4xl font-serif font-bold text-neutral-900 mb-1">100%</div>
                          <div className="text-[9px] sm:text-[10px] font-mono tracking-wider text-neutral-500 uppercase">{t.statValid}</div>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          {/* KONTEN KATALOG */}
          <main id="catalog" className="relative z-10 w-full py-24 border-b border-neutral-200 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-6">
              
              <div className="text-center border-b border-neutral-300 pb-5 mb-10 bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1000ms] ease-out">
                <h2 className="text-3xl font-serif font-bold text-neutral-900">
                  {t.catalogTitle}
                </h2>
                <p className="text-xs text-neutral-500 mt-1 uppercase tracking-widest">
                  {t.catalogSub}
                </p>
              </div>

              {filteredBatik.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10">
                  {filteredBatik.map((batik, index) => (
                    <div 
                      key={batik.id} 
                      style={{ transitionDelay: `${index * 150}ms` }}
                      className="bg-white/80 backdrop-blur-md border border-neutral-200 overflow-hidden flex flex-col group hover:shadow-2xl hover:border-neutral-300 transition-shadow rounded-xl bloom-animate opacity-0 scale-90 translate-y-10 duration-[1000ms] ease-out"
                    >
                      {/* BUNGKUS GAMBAR DENGAN LINK AGAR BISA DIKLIK */}
                      <Link 
                        href={`/item/${batik.id}`} 
                        className="relative block h-64 bg-neutral-100 border-b border-neutral-200 overflow-hidden bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1000ms] ease-out cursor-pointer"
                      >
                        <img 
                          src={batik.imageUrl} 
                          alt={batik.nama[lang]} 
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <span className="absolute bottom-3 left-3 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded font-mono backdrop-blur-sm">
                          {batik.id}
                        </span>
                      </Link>

                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">
                            {batik.asalDaerah[lang]} • {batik.jenisBatik[lang]}
                          </div>
                          <h3 className="text-xl font-bold text-neutral-900 mt-1">{batik.nama[lang]}</h3>
                          <p className="text-xs text-neutral-700 mt-2 line-clamp-3 leading-relaxed">{batik.filosofi[lang]}</p>
                        </div>
                        <div className="pt-4 border-t border-neutral-100 flex justify-between items-center text-xs">
                          <span className="text-neutral-400">{t.cardEra}: {batik.abad}</span>
                          <Link href={`/item/${batik.id}`} className="text-[#0055ff] font-semibold hover:underline">
                            {t.cardDetail} →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white/80 backdrop-blur-sm rounded-xl border border-dashed border-neutral-300 bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1000ms] ease-out">
                  <p className="text-sm text-neutral-500">{t.notFound}</p>
                </div>
              )}
            </div>
          </main>

          {/* KONTEN ABOUT BATIK */}
          <section id="about-batik" className="relative z-10 py-24 px-6 scroll-mt-20">
            <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-2 bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1000ms] ease-out">
                <h2 className="text-3xl font-serif font-bold text-neutral-900">{t.aboutTitle}</h2>
                <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-neutral-700 leading-relaxed text-sm">
                <div className="space-y-4 bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1000ms] ease-out delay-100">
                  <p>{t.aboutP1}</p>
                  <p>{t.aboutP2}</p>
                </div>
                <div className="space-y-4 bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1000ms] ease-out delay-200">
                  <p>{t.aboutP3}</p>
                </div>
              </div>

              <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-neutral-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 text-center gap-6 bloom-animate opacity-0 scale-90 translate-y-10 transition-all duration-[1000ms] ease-out delay-300">
                <div className="hover:scale-105 transition-transform duration-500 ease-out">
                  <div className="text-base font-bold text-neutral-900">{t.typeTulis}</div>
                  <div className="text-[11px] text-neutral-400 mt-1">{t.typeTulisDesc}</div>
                </div>
                <div className="sm:border-l border-neutral-200 px-4 hover:scale-105 transition-transform duration-500 ease-out">
                  <div className="text-base font-bold text-neutral-900">{t.typeCap}</div>
                  <div className="text-[11px] text-neutral-400 mt-1">{t.typeCapDesc}</div>
                </div>
                <div className="sm:border-l border-neutral-200 px-4 hover:scale-105 transition-transform duration-500 ease-out">
                  <div className="text-base font-bold text-neutral-900">{t.typeLukis}</div>
                  <div className="text-[11px] text-neutral-400 mt-1">{t.typeLukisDesc}</div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <footer className="bg-[#0b0b0b] text-neutral-400 text-xs py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="text-white font-bold text-sm uppercase tracking-widest">Batik Nusantara Framework</div>
              <p className="text-neutral-500">Email: support@batiknusantara.id | Denpasar, Bali</p>
            </div>
            <div className="text-neutral-600 text-[11px]">
              © 2026 {t.footerRights}
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}