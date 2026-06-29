const fs = require('fs');
const path = require('path');

// 1. Definisikan Struktur Folder sesuai recommended defaults (Tanpa folder src)
const folders = [
  'public/images',
  'data',
  'components',
  'app/search',
  'app/item/[id]',
  'app/exhibitions/[slug]'
];

// 2. Definisikan Isi File Frontend & Backend
const files = {
  // --- BACKEND: DATABASE LOKAL ---
  'data/batik.ts': `export interface BatikMetadata {
  id: string;
  nama: string;
  asalDaerah: string;
  jenisBatik: 'Tulis' | 'Cap' | 'Kombinasi';
  motifUtama: string;
  pencipta: string;
  abad: string;
  filosofi: string;
  imageUrl: string;
  institusiPenyimpan: string;
  lisensiData: string;
}

export const databaseBatik: BatikMetadata[] = [
  {
    id: 'batik-parang-01',
    nama: 'Batik Parang Rusak Barong',
    asalDaerah: 'Yogyakarta',
    jenisBatik: 'Tulis',
    motifUtama: 'Geometris / Parang',
    pencipta: 'Sultan Agung (Mataram)',
    abad: 'Abad ke-17',
    filosofi: 'Menggambarkan jalinan yang tidak pernah putus, melambangkan kekuasaan, kekuatan, dan kesinambungan perjuangan seorang pemimpin.',
    imageUrl: '/images/parang-rusak.jpg',
    institusiPenyimpan: 'Museum Sonobudoyo',
    lisensiData: 'Public Domain (CC0)'
  },
  {
    id: 'batik-megamendung-02',
    nama: 'Batik Megamendung',
    asalDaerah: 'Cirebon',
    jenisBatik: 'Tulis',
    motifUtama: 'Awan (Megamendung)',
    pencipta: 'Pangeran Losari',
    abad: 'Abad ke-16',
    filosofi: 'Melambangkan awan pembawa hujan yang bermakna kesuburan, pemberi kehidupan, serta kesabaran manusia yang tidak mudah marah.',
    imageUrl: '/images/megamendung.jpg',
    institusiPenyimpan: 'Koleksi Kraton Kasepuhan Cirebon',
    lisensiData: 'Creative Commons BY-NC'
  },
  {
    id: 'batik-patrasari-03',
    nama: 'Batik Patra Sari',
    asalDaerah: 'Bali',
    jenisBatik: 'Tulis',
    motifUtama: 'Tumbuhan / Patra',
    pencipta: 'Anonim (Pengrajin Tradisional)',
    abad: 'Abad ke-20',
    filosofi: 'Modifikasi motif ukiran tradisional Bali (Patra Sari) yang melambangkan keindahan alam, kemakmuran, dan keharmonisan lingkungan.',
    imageUrl: '/images/patra-sari.jpg',
    institusiPenyimpan: 'Pusat Dokumentasi Budaya Bali',
    lisensiData: 'Public Domain (CC0)'
  }
];`,

  // --- FRONTEND: METADATA TABLE COMPONENT ---
  'components/MetadataTable.tsx': `import { BatikMetadata } from '@/data';

export default function MetadataTable({ item }: { item: BatikMetadata }) {
  return (
    <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white">
      <div className="bg-neutral-50 px-4 py-3 border-b border-neutral-200">
        <h3 className="font-semibold text-neutral-800 text-sm uppercase tracking-wider">Katalog & Metadata Budaya</h3>
      </div>
      <table className="w-full text-left border-collapse text-sm">
        <tbody>
          <tr className="border-b"><td className="p-3 text-neutral-500 font-medium w-1/3">Asal Wilayah</td><td className="p-3 text-neutral-900">{item.asalDaerah}</td></tr>
          <tr className="border-b"><td className="p-3 text-neutral-500 font-medium">Teknik Pembuatan</td><td className="p-3 text-neutral-900">{item.jenisBatik}</td></tr>
          <tr className="border-b"><td className="p-3 text-neutral-500 font-medium">Klasifikasi Motif</td><td className="p-3 text-neutral-900">{item.motifUtama}</td></tr>
          <tr className="border-b"><td className="p-3 text-neutral-500 font-medium">Pencipta / Atribusi</td><td className="p-3 text-neutral-900">{item.pencipta}</td></tr>
          <tr className="border-b"><td className="p-3 text-neutral-500 font-medium">Estimasi Waktu</td><td className="p-3 text-neutral-900">{item.abad}</td></tr>
          <tr className="border-b"><td className="p-3 text-neutral-500 font-medium">Institusi Penyimpan</td><td className="p-3 text-neutral-700 font-semibold">{item.institusiPenyimpan}</td></tr>
          <tr><td className="p-3 text-neutral-500 font-medium">Hak Cipta Data</td><td className="p-3 text-emerald-700 font-medium">{item.lisensiData}</td></tr>
        </tbody>
      </table>
    </div>
  );
}`,

  // --- FRONTEND: HOMEPAGE (BERANDA) ---
  'app/page.tsx': `import { databaseBatik } from '@/data';
  import Link from 'next/link';
  
  export default function HomePage() {
    return (
      <main className="min-h-screen bg-neutral-50 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <section className="text-center mb-16 py-12 border-b border-neutral-200">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-neutral-900 mb-4">
              Eksplorasi Warisan Digital Batik Indonesia
            </h1>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Arsip terbuka yang mendokumentasikan keanekaragaman, filosofi, dan metadata motif batik dari seluruh penjuru nusantara.
            </p>
          </section>
  
          <section>
            <h2 className="text-2xl font-bold text-neutral-800 mb-8 font-serif">Koleksi Sorotan</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {databaseBatik.map((batik) => (
                <div key={batik.id} className="group border border-neutral-200 rounded-xl overflow-hidden bg-white hover:shadow-lg transition duration-300">
                  <div className="h-64 bg-neutral-100 flex items-center justify-center text-neutral-400 border-b">
                    [Foto {batik.nama}]
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider">{batik.asalDaerah}</span>
                    <h3 className="text-xl font-bold mt-1 text-neutral-900 group-hover:text-blue-600 transition">
                      {batik.nama}
                    </h3>
                    <p className="text-sm text-neutral-600 mt-2 line-clamp-2">
                      {batik.filosofi}
                    </p>
                    <Link 
                      href={\`/item/\${batik.id}\`} 
                      className="mt-4 inline-block text-sm font-semibold text-neutral-800 border-b-2 border-amber-500 hover:border-amber-700 transition pb-0.5"
                    >
                      Lihat Arsip Lengkap →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }`,

  // --- FRONTEND: DETAIL PAGE ---
  'app/item/[id]/page.tsx': `import { databaseBatik } from '@/data';
import MetadataTable from '@/components/MetadataTable';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ItemDetailPage({ params }: Props) {
  const { id } = await params;
  const batikItem = databaseBatik.find((item) => item.id === id);

  if (!batikItem) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-neutral-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link href="/" className="text-sm font-medium text-neutral-600 hover:text-blue-600 transition flex items-center gap-2">
            ← Kembali ke Eksplorasi
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="border border-neutral-200 rounded-xl overflow-hidden bg-neutral-100 shadow-sm aspect-square flex flex-col items-center justify-center text-neutral-400 p-4 sticky top-6">
              <span className="text-sm italic mb-2">[ Area Foto Digital ]</span>
              <span className="text-xs text-center px-4 max-w-xs">
                Taruh file foto <code className="bg-neutral-200 px-1 rounded">{batikItem.imageUrl}</code> di folder public/images/
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-xs font-bold text-amber-700 uppercase tracking-widest bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                {batikItem.jenisBatik}
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 mt-4 mb-2">
                {batikItem.nama}
              </h1>
              <p className="text-neutral-500 text-sm">ID Registrasi: {batikItem.id}</p>
            </div>

            <div className="prose prose-neutral">
              <h2 className="text-lg font-bold text-neutral-800 font-serif mb-2">Filosofi & Makna Motif</h2>
              <p className="text-neutral-700 leading-relaxed bg-white p-5 rounded-xl border border-neutral-100 shadow-sm">
                {batikItem.filosofi}
              </p>
            </div>

            <MetadataTable item={batikItem} />
          </div>
        </div>
      </div>
    </main>
  );
}`,

  // --- FILE PLACEHOLDER SISANYA (KOSONG DULU) ---
  'components/Header.tsx': 'export default function Header() { return null; }',
  'components/Footer.tsx': 'export default function Footer() { return null; }',
  'app/search/page.tsx': 'export default function SearchPage() { return <h1>Halaman Pencarian (Europeana Style)</h1>; }',
  'app/exhibitions/page.tsx': 'export default function ExhibitionsPage() { return <h1>Daftar Pameran Virtual</h1>; }',
  'app/exhibitions/[slug]/page.tsx': 'export default function ExhibitionDetailPage() { return <h1>Detail Pameran</h1>; }'
};

// Edit tsconfig.json alias agar membaca folder data langsung
const tsconfigPath = path.join(__dirname, 'tsconfig.json');
if (fs.existsSync(tsconfigPath)) {
  let tsconfig = fs.readFileSync(tsconfigPath, 'utf8');
  tsconfig = tsconfig.replace('"@/*": ["./src/*"]', '"@/*": ["./*"]');
  fs.writeFileSync(tsconfigPath, tsconfig, 'utf8');
}

// 3. Eksekusi Pembuatan Folder
console.log('⏳ Memulai pembuatan struktur folder...');
folders.forEach(folder => {
  const fullPath = path.join(__dirname, folder);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
});

// 4. Eksekusi Pembuatan File + Pengisian Kode
console.log('⏳ Menulis file dan menyuntikkan kode...');
Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(__dirname, filePath);
  fs.writeFileSync(fullPath, content.trim(), 'utf8');
});

// Menambahkan ekspor index di folder data agar import rapi
fs.writeFileSync(path.join(__dirname, 'data/index.ts'), "export * from './batik';", 'utf8');

console.log('✅ BERHASIL! Seluruh folder telah dibuat dan kode frontend-backend berhasil disuntikkan.');
console.log('🚀 Silakan hapus file "setup-batik.js" ini, lalu jalankan "npm run dev".');