// components/MetadataTable.tsx
import { BatikMetadata } from '@/data'; // Sesuaikan jika path data Anda di '@/data/batik'

interface MetadataTableProps {
  item: BatikMetadata;
  lang?: 'id' | 'en'; // Menerima status bahasa dari page.tsx
}

export default function MetadataTable({ item, lang = 'id' }: MetadataTableProps) {
  const isEn = lang === 'en';

  // Helper untuk mengambil data versi EN jika ada di database, jika tidak ada kembali ke ID
  const getLocalizedValue = (idKey: keyof BatikMetadata, enKey: string) => {
    if (isEn && (item as any)[enKey]) {
      return (item as any)[enKey];
    }
    return item[idKey];
  };

  // Array data yang mencakup seluruh metadata kultural struktural dari objek batik
  const metadataList = [
    { 
      label: isEn ? 'Region of Origin' : 'Asal Wilayah', 
      value: getLocalizedValue('asalDaerah', 'asalDaerahEn') 
    },
    { 
      label: isEn ? 'Crafting Technique' : 'Teknik Pembuatan', 
      value: getLocalizedValue('jenisBatik', 'jenisBatikEn') 
    },
    { 
      label: isEn ? 'Motif Classification' : 'Klasifikasi Motif', 
      value: getLocalizedValue('motifUtama', 'motifUtamaEn') 
    },
    { 
      label: isEn ? 'Decorative Category' : 'Kategori Hias', 
      value: getLocalizedValue('kategoriHias', 'kategoriHiasEn') 
    },
    { 
      label: isEn ? 'Dominant Color' : 'Warna Dominan', 
      value: getLocalizedValue('warnaDominan', 'warnaDominanEn') 
    },
    { 
      label: isEn ? 'Creator / Attribution' : 'Pencipta / Atribusi', 
      value: getLocalizedValue('pencipta', 'penciptaEn') 
    },
    { 
      label: isEn ? 'Estimated Period' : 'Estimasi Waktu', 
      value: getLocalizedValue('abad', 'abadEn') 
    },
    { 
      label: isEn ? 'Repository Institution' : 'Institusi Penyimpan', 
      value: getLocalizedValue('institusiPenyimpan', 'institusiPenyimpanEn'), 
      className: 'font-semibold text-neutral-700' 
    },
    { 
      label: isEn ? 'Data Copyright' : 'Hak Cipta Data', 
      value: item.lisensiData, 
      className: 'text-emerald-700 font-medium font-mono text-xs' 
    },
  ];

  return (
    <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white shadow-sm w-full">
      <div className="bg-neutral-50 px-4 py-3 border-b border-neutral-200">
        <h3 className="font-bold text-neutral-800 text-xs uppercase tracking-widest">
          {isEn ? '📋 Catalog & Cultural Metadata' : '📋 Katalog & Metadata Budaya'}
        </h3>
      </div>
      <table className="w-full text-left border-collapse text-sm">
        <tbody>
          {metadataList.map((row, index) => (
            <tr key={index} className="border-b last:border-b-0 hover:bg-neutral-50 transition-colors">
              <td className="p-3 text-neutral-500 font-medium w-1/3">{row.label}</td>
              <td className={`p-3 text-neutral-900 ${row.className || ''}`}>
                {row.value || '-'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}