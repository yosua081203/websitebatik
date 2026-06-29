// data.ts

export interface BatikMetadata {
  // --- Data Identifikasi & Routing (3) ---
  id: string;
  slug: string; 
  nama: string;
  namaEn?: string; // 👈 Opsional untuk versi Inggris

  // --- Data Produksi & Asal (3) ---
  asalDaerah: string;
  asalDaerahEn?: string; 
  jenisBatik: 'Tulis' | 'Cap' | 'Kombinasi';
  jenisBatikEn?: string; 
  pencipta: string;
  penciptaEn?: string; 

  // --- Data Karakteristik Visual & Desain (4) ---
  motifUtama: string;
  motifUtamaEn?: string; 
  kategoriHias: string; 
  kategoriHiasEn?: string; 
  warnaDominan: string; 
  warnaDominanEn?: string; 
  gallery: string[];

  // --- Data Narasi & Nilai Budaya (2) ---
  deskripsiSingkat: string; 
  deskripsiSingkatEn?: string; 
  filosofi: string;
  filosofiEn?: string; 

  // --- Data Arsip & Legalitas (3) ---
  abad: string;
  abadEn?: string; 
  institusiPenyimpan: string;
  institusiPenyimpanEn?: string; 
  lisensiData: string;

  // --- Fitur Audio Tambahan (1) ---
  audio?: string; // 👈 BARU: Properti opsional untuk menyimpan path file audio (.mp3)
}

export const databaseBatik: BatikMetadata[] = [
  {
    id: 'batik-kawung-01',
    slug: 'kawung-mataram',
    nama: 'Kawung Mataram',
    namaEn: 'Kawung Mataram',
    asalDaerah: 'Yogyakarta',
    asalDaerahEn: 'Yogyakarta, Central Java',
    jenisBatik: 'Tulis',
    jenisBatikEn: 'Hand-drawn (Tulis)',
    motifUtama: 'Geometris (Kolang-kaling)',
    motifUtamaEn: 'Geometric (Palm Fruit)',
    kategoriHias: 'Geometris',
    kategoriHiasEn: 'Geometric',
    warnaDominan: 'Sogan (Cokelat), Hitam, Putih Kesik',
    warnaDominanEn: 'Sogan (Brown), Black, Kesik White',
    pencipta: 'Kraton Mataram',
    penciptaEn: 'Mataram Sultanate (Kraton)',
    abad: 'Abad ke-13',
    abadEn: '13th Century',
    deskripsiSingkat: 'Motif klasik Yogyakarta dengan pola lingkaran geometris simetris yang menyerupai buah aren.',
    deskripsiSingkatEn: 'A classic Yogyakarta motif featuring symmetrical geometric circular patterns resembling palm fruits.',
    filosofi: `Bentuk geometris empat lingkaran oval yang tersusun simetris menyerupai buah aren atau kolang-kaling ini merepresentasikan empat arah mata angin utama dalam kosmologi Jawa (utara, selatan, timur, dan barat). Poros tengah yang kosong atau berbentuk titik silang di antaranya menjadi simbol pusat energi alam semesta sekaligus pusat spiritualitas manusia yang utuh.

Pada masa keemasan Kesultanan Mataram, motif Kawung merupakan bagian dari 'Batik Larangan'. Aturan ketat istana menetapkan bahwa motif ini hanya boleh dikenakan oleh raja, keluarga sedarah, dan pejabat tinggi keraton sebagai penanda hierarki sosial. Kehadirannya melambangkan kedudukan politik yang tinggi, keadilan hukum yang absolut, serta keluhuran tata krama para pemimpin.

Secara filosofis, pola lingkaran yang berulang dan saling mengunci ini mencerminkan konsep 'Keblat Papat Limo Pancer'. Pola ini mengandung tuntunan hidup agar manusia selalu mampu mengendalikan hawa nafsu, menjaga keseimbangan batin, serta menyelaraskan hubungannya dengan alam, sesama manusia, dan Sang Pencipta.`,
    filosofiEn: `The geometric shape of four symmetrical oval circles resembling palm fruits represents the four main cardinal directions in Javanese cosmology (North, South, East, and West). The empty center or cross point between them symbolizes the center of cosmic energy as well as the center of a complete human spirituality.

During the golden age of the Mataram Sultanate, the Kawung motif was part of the 'Batik Larangan' (Forbidden Batik). Strict palace rules decreed that this motif could only be worn by the king, immediate family, and high-ranking palace officials as a marker of social hierarchy. Its presence symbolized high political standing, absolute legal justice, and the noble manners of leaders.

Philosophically, this repeating and interlocking circular pattern reflects the concept of 'Keblat Papat Limo Pancer'. This pattern contains life guidance for humans to always be able to control their passions, maintain inner balance, and harmonize their relationship with nature, fellow humans, and the Creator.`,
    gallery: [
      '/images/kawung-mataram/Gambar1.jpg',
      '/images/kawung-mataram/Gambar2.jpg',
      '/images/kawung-mataram/Gambar3.jpg',
      '/images/kawung-mataram/Gambar4.jpg'
    ],
    institusiPenyimpan: 'Museum Sonobudoyo',
    institusiPenyimpanEn: 'Sonobudoyo Museum',
    lisensiData: 'Public Domain (CC0)'
  },
  {
    id: 'batik-gurdo-02',
    slug: 'gurdo-solo',
    nama: 'Gurdo Solo',
    namaEn: 'Gurdo Solo',
    asalDaerah: 'Surakarta',
    asalDaerahEn: 'Surakarta (Solo)',
    jenisBatik: 'Tulis',
    jenisBatikEn: 'Hand-drawn (Tulis)',
    motifUtama: 'Burung Garuda (Gurda)',
    motifUtamaEn: 'Garuda Bird (Gurda)',
    kategoriHias: 'Zoomorfis (Fauna)',
    kategoriHiasEn: 'Zoomorphic (Fauna)',
    warnaDominan: 'Sogan (Cokelat Krem), Hitam',
    warnaDominanEn: 'Sogan (Cream Brown), Black',
    pencipta: 'Kraton Surakarta',
    penciptaEn: 'Surakarta Palace (Kraton)',
    abad: 'Abad ke-18',
    abadEn: '18th Century',
    deskripsiSingkat: 'Batik bernuansa agung khas Surakarta yang menonjolkan visual gagah dari sayap burung Garuda.',
    deskripsiSingkatEn: 'A majestic Surakarta batik highlighting the gallant visual lines of the Garuda bird wings.',
    filosofi: `Struktur visual Gurdo didominasi oleh bentangan sayap ganda (lar) dan ekor burung garuda yang gagah, yang mencerminkan kendaraan Dewa Wisnu dalam mitologi kuno. Pola ragam hias ini digambar dengan ketegasan garis tebal khas Surakarta, memancarkan kesan berwibawa melalui ornamen bulu sayap yang bertumpuk berlapis-lapis.

Di lingkungan Keraton Surakarta Hadiningrat, Gurdo dipandang sebagai simbol makrokosmos atau representasi dari dunia atas yang sakral. Pemakaian motif ini dulunya sangat lekat dengan upacara adat penting, penobatan raja, dan ritual kerajaan, menegaskan status pemakainya sebagai pelindung rakyat yang memegang amanah langsung dari langit.

Nilai terdalam dari motif Gurdo adalah lambang matahari yang tak pernah lelah menyinari bumi, membawa harapan akan datangnya kekuatan, kegagahan, dan perlindungan dari marabahaya. Kain ini membawa doa agar sang pemakai memiliki kepemimpinan yang karismatik, dihormati, serta mampu mengayomi sesama dengan penuh kebijaksanaan.`,
    filosofiEn: `The visual structure of Gurdo is dominated by the spread of double wings (lar) and the gallant tail of the garuda bird, reflecting the vehicle of Lord Vishnu in ancient mythology. This decorative pattern is drawn with the characteristically bold lines of Surakarta, radiating an authoritative impression through the layered plumage of the wings.

Within the Surakarta Hadiningrat Palace environment, Gurdo is viewed as a macrocosmic symbol or a representation of the sacred upper world. The use of this motif was once closely linked to important traditional ceremonies, royal coronations, and kingdom rituals, asserting the wearer's status as a protector of the people holding a direct mandate from the heavens.

The deepest value of the Gurdo motif is a symbol of the sun that never tires of shining on the earth, bringing hope for strength, gallantry, and protection from danger. This cloth carries prayers that the wearer possesses charismatic leadership, is respected, and is able to protect others with full wisdom.`,
    gallery: [
      '/images/Gurdo-Solo/Gambar1.jpg',
      '/images/Gurdo-Solo/Gambar2.jpg'
    ],
    institusiPenyimpan: 'Museum Radya Pustaka Surakarta',
    institusiPenyimpanEn: 'Radya Pustaka Museum Surakarta',
    lisensiData: 'Creative Commons BY-SA'
  },
  {
    id: 'batik-merak-03',
    slug: 'merak-lasem',
    nama: 'Merak Lasem',
    namaEn: 'Merak Lasem',
    asalDaerah: 'Lasem (Rembang)',
    asalDaerahEn: 'Lasem, Rembang',
    jenisBatik: 'Tulis',
    jenisBatikEn: 'Hand-drawn (Tulis)',
    motifUtama: 'Burung Merak & Floral',
    motifUtamaEn: 'Peacock & Floral',
    kategoriHias: 'Akulturasi (Fauna & Flora)',
    kategoriHiasEn: 'Acculturation (Fauna & Flora)',
    warnaDominan: 'Merah (Getih Pitik), Biru Tua, Krem',
    warnaDominanEn: 'Red (Getih Pitik), Dark Blue, Cream',
    pencipta: 'Pengrajin Peranakan Lasem',
    penciptaEn: 'Lasem Peranakan Artisans',
    abad: 'Abad ke-19',
    abadEn: '19th Century',
    deskripsiSingkat: 'Batik pesisiran dengan perpaduan warna berani yang lahir dari asimilasi budaya Tionghoa dan Jawa.',
    deskripsiSingkatEn: 'Coastal batik with bold color blends born from the cultural assimilation of Chinese and Javanese art.',
    filosofi: `Motif Merak Lasem menampilkan keindahan burung merak yang anggun di tengah sulur-sulur tanaman floral yang luwes dan dinamis. Visual burung ini merupakan produk asimilasi budaya yang sangat kental, mengadaptasi bentuk burung Phoenix (Fenghuang) dalam seni rupa Tionghoa dan memadukannya dengan gaya membatik pesisiran Jawa yang organik.

Lahir di kawasan pesir Rembang, batik ini dipopulerkan oleh para pengrajin Peranakan Tionghoa yang menetap di Lasem sejak abad ke-19. Keberanian memadukan warna merah menyala yang khas (disebut warna getih pitik) dengan warna biru tua melambangkan keterbukaan sosial masyarakat pesisir terhadap pengaruh budaya maritim luar.

Secara simbolis, burung merak mewakili kecantikan, kemegahan, dan keberuntungan besar dalam tradisi Tionghoa, sementara ragam hias flora Jawa melambangkan kesuburan rezeki dan ketenteraman. Gabungan keduanya membawa pesan tentang keharmonisan hidup dalam keberagaman, kedamaian antar etnis, serta pengharapan akan kemakmuran yang terus mengalir.`,
    filosofiEn: `The Merak Lasem motif displays the beauty of an elegant peacock amidst graceful and dynamic floral vines. The bird's visual form is a highly pronounced product of cultural acculturation, adapting the shape of the Phoenix (Fenghuang) in Chinese art and blending it with the organic Javanese coastal membatik style.

Born in the coastal region of Rembang, this batik was popularized by Peranakan Chinese artisans who settled in Lasem since the 19th century. The boldness of combining a distinctive bright red (referred to as getih pitik) with dark blue symbolizes the social openness of coastal communities to external maritime cultural influences.

Symbolically, the peacock represents beauty, majesty, and grand fortune in Chinese tradition, while the Javanese floral patterns symbolize a fertile livelihood and tranquility. The combination of both brings a message of harmonious living in diversity, peace between ethnic groups, and the anticipation of ever-flowing prosperity.`,
    gallery: [
      '/images/Merak-Lasem/Gambar1.jpg',
      '/images/Merak-Lasem/Gambar2.jpg',
      '/images/Merak-Lasem/Gambar3.jpg',
      '/images/Merak-Lasem/Gambar4.jpg',
      '/images/Merak-Lasem/Gambar5.jpg',
      '/images/Merak-Lasem/Gambar6.jpg'
    ],
    institusiPenyimpan: 'Museum Batik Lasem',
    institusiPenyimpanEn: 'Lasem Batik Museum',
    lisensiData: 'Creative Commons BY-NC'
  },
  {
    id: 'batik-megamendung-04',
    slug: 'mega-mendung',
    nama: 'Mega Mendung',
    namaEn: 'Mega Mendung',
    asalDaerah: 'Cirebon',
    asalDaerahEn: 'Cirebon, West Java',
    jenisBatik: 'Tulis',
    jenisBatikEn: 'Hand-drawn (Tulis)',
    motifUtama: 'Awan (Megamendung)',
    motifUtamaEn: 'Cloud (Megamendung)',
    kategoriHias: 'Kosmologis (Alam)',
    kategoriHiasEn: 'Cosmological (Nature)',
    warnaDominan: 'Gradasi Biru, Merah, Putih',
    warnaDominanEn: 'Gradation of Blue, Red, White',
    pencipta: 'Pangeran Cakrabuana',
    penciptaEn: 'Prince Cakrabuana',
    abad: 'Abad ke-16',
    abadEn: '16th Century',
    deskripsiSingkat: 'Pola awan megah berlapis-lapis khas Cirebon dengan filosofi kesabaran dan ketenangan jiwa.',
    deskripsiSingkatEn: 'Grand layered cloud patterns distinctive to Cirebon with a philosophy of patience and inner peace.',
    filosofi: `Guratan garis awan yang membentuk gundukan berlapis-lapis dengan pola gradasi warna berjenjang membuat Mega Mendung menjadi ikon budaya Cirebon yang sangat magis. Bentuk lengkungan awannya yang khas dan berujung lancip terinspirasi dari gabungan seni ukir kayu lokal serta pengaruh seni rupa awan pada keramik Tiongkok kuno.

Diciptakan pertama kali di bawah naungan spiritual Keraton Kasepuhan oleh Pangeran Cakrabuana, motif ini erat kaitannya dengan sejarah penyebaran tarekat sufisme di tanah Jawa. Struktur berlapis dari awan tersebut merepresentasikan tingkatan langit, kesucian dunia atas, serta kedekatan batin manusia dengan dimensi ketuhanan.

Filosofi utama Mega Mendung terletak pada penggambaran awan mendung yang menampung air hujan: simbol pembawa kesuburan, kemakmuran, dan sumber kehidupan bagi bumi. Di sisi lain, lapisan gradasi warnanya mengandung petuah moral agar manusia selalu memiliki tingkat kesabaran yang luas, mampu meredam amarah dalam kondisi seberat apa pun, serta bersikap bijaksana layaknya awan yang menyejukkan.`,
    filosofiEn: `The cloud lines that form layered mounds with a tiered color gradation make Mega Mendung a highly magical cultural icon of Cirebon. Its distinctive cloud curves with sharp ends were inspired by a combination of local wood carving art and the influence of cloud visual arts found on ancient Chinese ceramics.

First created under the spiritual auspices of the Kasepuhan Palace by Prince Cakrabuana, this motif is closely tied to the history of the spread of Sufi orders in Java. The layered structure of the clouds represents the levels of heaven, the sanctity of the upper world, and the inner closeness of humans to the divine dimension.

The core philosophy of Mega Mendung lies in the depiction of dark rain clouds holding water: a symbol of fertility, prosperity, and the source of life for the earth. On the other hand, its layered color gradations contain moral advice that humans should always possess broad patience, be able to suppress anger under any circumstances, and act wisely like a soothing cloud.`,
    gallery: [
      '/images/megamendung/Gambar1.jpg',
      '/images/megamendung/Gambar2.jpg',
      '/images/megamendung/Gambar3.jpg',
      '/images/megamendung/Gambar4.jpg'
    ],
    institusiPenyimpan: 'Keraton Kasepuhan Cirebon',
    institusiPenyimpanEn: 'Kasepuhan Palace Cirebon',
    lisensiData: 'Creative Commons BY-NC',
    audio: '/audio/batik-sound.mp3' // 👈 BARU: Menghubungkan file mp3 dari folder public/audio
  },
  {
    id: 'batik-ceplok-05',
    slug: 'ceplok-gayo',
    nama: 'Ceplok Gayo',
    namaEn: 'Ceplok Gayo',
    asalDaerah: 'Gayo (Aceh)',
    asalDaerahEn: 'Gayo, Aceh',
    jenisBatik: 'Tulis',
    jenisBatikEn: 'Hand-drawn (Tulis)',
    motifUtama: 'Geometris Kerawang Gayo',
    motifUtamaEn: 'Geometric Kerawang Gayo',
    kategoriHias: 'Geometris / Tradisional Daerah',
    kategoriHiasEn: 'Geometric / Regional Traditional',
    warnaDominan: 'Hitam, Merah, Kuning, Hijau',
    warnaDominanEn: 'Black, Red, Yellow, Green',
    pencipta: 'Seniman Kain Gayo',
    penciptaEn: 'Gayo Fabric Artists',
    abad: 'Abad ke-20',
    abadEn: '20th Century',
    deskripsiSingkat: 'Perpaduan apik pola ceplok Nusantara dengan ketegasan garis motif ukir Kerawang khas suku Gayo.',
    deskripsiSingkatEn: 'A fine blend of the Nusantara ceplok pattern with the bold lines of traditional Gayo Kerawang carvings.',
    filosofi: `Ceplok Gayo menyajikan simetri pola ceplok Nusantara yang teratur, namun diisi secara padat oleh ornamen Kerawang Gayo yang tegas. Garis-garis patah, anyaman bersilang, dan bentuk segitiga (Sarak Opat) khas pegunungan Aceh Tengah ini memberikan karakter visual yang kokoh, berani, serta sarat akan keteraturan geometris yang presisi.

Motif ini diadaptasi dari seni ukir rumah adat (Umah Pitu Ruang) serta sulaman kain tradisional instansi adat suku Gayo. Kehadirannya dalam media batik merupakan langkah modernisasi budaya, mengawinkan teknik perintangan malam khas Jawa dengan pakem hiasan warisan leluhur dataran tinggi Sumatra yang kaya akan makna simbolik.

Makna filosofis dari keteraturan struktur ceplok ini mencerminkan sistem musyawarah, persatuan, dan kebersamaan masyarakat Gayo yang tidak mudah goyah. Pola segi empat dan segitiga yang saling mengunci melambangkan keadilan hukum adat, kejelasan peran sosial tiap anggota suku, serta keteguhan iman dalam menjaga kehormatan keluarga dan persaudaraan.`,
    filosofiEn: `Ceplok Gayo presents the orderly symmetry of the Archipelago's ceplok pattern, yet it is densely filled with bold Kerawang Gayo ornaments. These broken lines, intersecting weaves, and triangular shapes (Sarak Opat) distinctive to the highlands of Central Aceh offer a robust, courageous visual character full of precise geometric order.

This motif was adapted from the wood carvings of traditional houses (Umah Pitu Ruang) and the embroidered fabrics of the Gayo tribe's customary institutions. Its presence in the medium of batik is a step towards cultural modernization, marrying the traditional wax-resist technique of Java with the ancestral decorative heritage of the Sumatran highlands, which is rich in symbolic meaning.

The philosophical meaning of this orderly ceplok structure reflects the system of consensus (musyawarah), unity, and togetherness of the Gayo community that is not easily shaken. The interlocking square and triangular patterns symbolize the justice of customary law, the clarity of social roles for each tribe member, and steadfastness of faith in maintaining family honor and brotherhood.`,
    gallery: [
      '/images/ceplok-gayo/Gambar1.jpg',
      '/images/ceplok-gayo/Gambar2.jpg',
      '/images/ceplok-gayo/Gambar3.jpg',
      '/images/ceplok-gayo/Gambar4.jpg',
      '/images/ceplok-gayo/Gambar5.jpg'
    ],
    institusiPenyimpan: 'Balai Pelestarian Kebudayaan Aceh',
    institusiPenyimpanEn: 'Aceh Cultural Preservation Center',
    lisensiData: 'Creative Commons BY-SA'
  },
  {
    id: 'batik-tengkawang-06',
    slug: 'tengkawang-ampiek',
    nama: 'Tengkawang Ampiek',
    namaEn: 'Tengkawang Ampiek',
    asalDaerah: 'Kalimantan Timur',
    asalDaerahEn: 'East Kalimantan',
    jenisBatik: 'Tulis',
    jenisBatikEn: 'Hand-drawn (Tulis)',
    motifUtama: 'Pohon Tengkawang',
    motifUtamaEn: 'Tengkawang Tree',
    kategoriHias: 'Vegetal (Flora / Tumbuhan)',
    kategoriHiasEn: 'Vegetal (Flora / Plant)',
    warnaDominan: 'Cokelat Kayu, Hitam, Kuning Emas',
    warnaDominanEn: 'Wood Brown, Black, Gold Yellow',
    pencipta: 'Pengrajin Tradisional Kaltim',
    penciptaEn: 'East Kalimantan Traditional Artisans',
    abad: 'Abad ke-20',
    abadEn: '20th Century',
    deskripsiSingkat: 'Batik kontemporer yang mengangkat flora endemik Kalimantan yang dipadukan ukiran garis ampiek lokal.',
    deskripsiSingkatEn: 'Contemporary batik featuring Kalimantans endemic flora blended with traditional local ampiek carvings.',
    filosofi: `Motif ini menonjolkan visualisasi buah, daun, dan percabangan pohon Tengkawang—flora endemik Kalimantan yang legendaris—yang digabungkan dengan pola garis Ampiek khas suku Dayak Kenyah. Bentuk batangnya meliuk-liuk indah mengikuti alur alami, menciptakan estetika kontemporer yang merekam eksotisme hutan tropis Borneo.

Dikembangkan oleh para pengrajin di Kalimantan Timur pada akhir abad ke-20, batik ini menjadi media pelestarian alam lokal melalui karya tekstil. Integrasi motif tumbuhan dengan garis ampiek (ukiran pelisir tradisional) menegaskan identitas dan ikatan spiritual yang erat antara masyarakat komunal lokal dengan tanah ulayat mereka.

Pohon Tengkawang dikenal menghasilkan minyak nabati berharga tinggi dan struktur kayu yang sangat kokoh, menjadikannya simbol kemakmuran materiil, perlindungan, dan kekuatan kolektif. Kain ini menyimpan doa agar kehidupan sang pemakai selalu diberkahi kelimpahan, ketahanan fisik, serta komitmen untuk menjaga keharmonisan ekosistem alam raya.`,
    filosofiEn: `This motif highlights the visual elements of the fruit, leaves, and branching of the Tengkawang tree—a legendary endemic flora of Kalimantan—combined with the Ampiek line patterns of the Dayak Kenyah tribe. The stem shapes wind beautifully following natural contours, creating a contemporary aesthetic that captures the exoticism of Borneo's tropical rainforests.

Developed by artisans in East Kalimantan at the end of the 20th century, this batik serves as a medium for local environmental conservation through textile arts. The integration of plant motifs with ampiek lines (traditional border carvings) reinforces the identity and close spiritual bond between the local communal society and their customary lands.

The Tengkawang tree is known for producing high-value vegetable oil and a highly robust wood structure, making it a symbol of material prosperity, protection, and collective strength. This cloth holds prayers that the wearer's life is always blessed with abundance, physical resilience, and a commitment to maintaining the harmony of the ecosystem.`,
    gallery: [
      '/images/Tengkawang-ampiek/Gambar1.jpg'
    ],
    institusiPenyimpan: 'Sekretariat Dekranasda Kaltim',
    institusiPenyimpanEn: 'Dekranasda Secretariat East Kalimantan',
    lisensiData: 'Creative Commons BY-NC-ND'
  },
  {
    id: 'batik-parang-seling-07',
    slug: 'parang-seling',
    nama: 'Parang Seling',
    namaEn: 'Parang Seling',
    asalDaerah: 'Jawa Tengah',
    asalDaerahEn: 'Central Java',
    jenisBatik: 'Tulis',
    jenisBatikEn: 'Hand-drawn (Tulis)',
    motifUtama: 'Parang & Motif Bunga',
    motifUtamaEn: 'Parang & Flower Motif',
    kategoriHias: 'Geometris & Flora',
    kategoriHiasEn: 'Geometric & Flora',
    warnaDominan: 'Putih Latar, Sogan (Cokelat), Hitam',
    warnaDominanEn: 'White Background, Sogan (Brown), Black',
    pencipta: 'Kraton Mataram',
    penciptaEn: 'Mataram Palace (Kraton)',
    abad: 'Abad ke-17',
    abadEn: '17th Century',
    deskripsiSingkat: 'Modifikasi motif parang lereng yang diselingi jajaran bunga anggun pembawa kesan luwes.',
    deskripsiSingkatEn: 'A modification of the parang lereng motif interspersed with graceful rows of flowers.',
    filosofi: `Parang Seling mengombinasikan ketegasan dinamis dari motif parang lereng—garis-garis diagonal tebal menyerupai ombak laut atau jalinan mata pedang—dengan selingan (seling) berupa buketan bunga kecil yang lembut. Kontras antara kemiringan garis geometris dan keluwesan bentuk botani menciptakan keseimbangan visual yang sangat anggun.

Berakar dari tradisi membatik Keraton Mataram Islam, variasi 'seling' ini lahir sebagai bentuk adaptasi artistik agar motif parang yang semula kaku dan sakral bisa tampil lebih santun, fleksibel, serta menawan tanpa menghilangkan wibawa trah aslinya ketika dikenakan di luar lingkungan ritual istana.

Secara esensial, motif parang melambangkan jalinan semangat yang tidak boleh putus, perjuangan tanpa henti, serta keteguhan prinsip dalam meniti kehidupan. Ketika diselingi motif flora, filosofinya melebur menjadi simbol keseimbangan hidup ideal: bahwa kekuatan dan ketegasan pemimpin harus selalu diimbangi oleh kelembutan budi, welas asih, serta kepekaan sosial terhadap sesama.`,
    filosofiEn: `Parang Seling combines the dynamic sharpness of the parang lereng motif—thick diagonal lines resembling ocean waves or interlocking sword blades—with alternating (seling) soft, small bouquets of flowers. The contrast between the slant of geometric lines and the grace of botanical forms creates a highly elegant visual balance.

Rooted in the membatik tradition of the Islamic Mataram Palace, this 'seling' variation was born as an artistic adaptation so that the originally rigid and sacred parang motif could appear softer, more flexible, and charming without losing the authority of its original lineage when worn outside palace ritual environments.

Essentially, the parang motif symbolizes an unbroken line of spirit, relentless struggle, and steadfastness of principle in navigating life. When interspersed with floral motifs, its philosophy merges into a symbol of an ideal balanced life: that the strength and firmness of a leader must always be balanced by gentle manners, compassion, and social sensitivity towards others.`,
    gallery: [
      '/images/Parang-Seling/Gambar1.jpg'
    ],
    institusiPenyimpan: 'Museum Batik Yogyakarta',
    institusiPenyimpanEn: 'Yogyakarta Batik Museum',
    lisensiData: 'Creative Commons BY-SA'
  }
];

// --- FUNGSI BACKEND LOGIC ---
export function getAllBatik(): BatikMetadata[] {
  return databaseBatik;
}

export function getBatikByIdOrSlug(identifier: string): BatikMetadata | undefined {
  return databaseBatik.find(
    (batik) => batik.id === identifier || batik.slug === identifier
  );
}

export function searchBatik(query: string): BatikMetadata[] {
  if (!query) return databaseBatik;
  const cleanQuery = query.toLowerCase().trim();
  
  return databaseBatik.filter((b) => 
    b.nama.toLowerCase().includes(cleanQuery) ||
    b.asalDaerah.toLowerCase().includes(cleanQuery) ||
    b.motifUtama.toLowerCase().includes(cleanQuery) ||
    b.kategoriHias.toLowerCase().includes(cleanQuery)
  );
}