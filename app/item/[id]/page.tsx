// app/item/[id]/page.tsx
'use client';

import React, { useState, use, useEffect, useRef } from 'react';
import { databaseBatik } from '@/data'; // Pastikan path mengarah ke file data.ts Anda
import MetadataTable from '@/components/MetadataTable';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, ChevronRight, MapPin, Eye, Languages } from 'lucide-react';

interface Props {
  params: Promise<{ id: string }>;
}

type ColorBlindMode = 'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'grayscale';

const translations = {
  id: {
    backBtn: "← Kembali ke Eksplorasi",
    regId: "ID Registrasi",
    philosophyTitle: "Filosofi & Makna Motif",
    catalogTitle: "📋 Katalog & Metadata Budaya",
    mapTitle: "Peta Geografis Asal",
    mapFooter: (daerah: string, nama: string) => `Menampilkan wilayah pembatikan ${daerah}, tempat asal mula corak tradisi ${nama} dilestarikan.`,
    emptyPhoto: "Belum ada foto",
    photoCounter: (current: number, total: number) => `Foto ${current} dari ${total}`,
    viewModeHeader: "MODE TAMPILAN",
    langToggleLabel: "English",
    modes: {
      normal: "Normal (Default)",
      protanopia: "Protanopia (Buta Merah)",
      deuteranopia: "Deuteranopia (Buta Hijau)",
      tritanopia: "Tritanopia (Buta Biru)",
      grayscale: "Monokrom (Grayscale)"
    }
  },
  en: {
    backBtn: "← Back to Exploration",
    regId: "Registration ID",
    philosophyTitle: "Philosophy & Meaning of Motif",
    catalogTitle: "📋 Catalog & Cultural Metadata",
    mapTitle: "Geographical Map of Origin",
    mapFooter: (daerah: string, nama: string) => `Showing the batik-making region of ${daerah}, where the traditional pattern of ${nama} is preserved.`,
    emptyPhoto: "No photos available",
    photoCounter: (current: number, total: number) => `Photo ${current} of ${total}`,
    viewModeHeader: "DISPLAY MODE",
    langToggleLabel: "Bahasa Indonesia",
    modes: {
      normal: "Normal (Default)",
      protanopia: "Protanopia (Red Blind)",
      deuteranopia: "Deuteranopia (Green Blind)",
      tritanopia: "Tritanopia (Blue Blind)",
      grayscale: "Monochrome (Grayscale)"
    }
  }
};

export default function ItemDetailPage({ params }: Props) {
  const { id } = use(params);
  const batikItem = databaseBatik.find((item) => item.id === id || item.slug === id);
  
  // State Manajemen Baru
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lang, setLang] = useState<'id' | 'en'>('id');
  const [colorBlindMode, setColorBlindMode] = useState<ColorBlindMode>('normal');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];

  // Auto-play Slider Gambar
  useEffect(() => {
    if (!batikItem?.gallery || batikItem.gallery.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % batikItem.gallery.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [batikItem?.gallery]);

  // Deteksi klik di luar untuk menutup dropdown menu
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!batikItem) {
    notFound();
  }

  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % batikItem.gallery.length);
  const prevImage = () => setCurrentIndex((prev) => (prev - 1 + batikItem.gallery.length) % batikItem.gallery.length);

  // Lokalisasi Konten Deskripsi & Badge Atas
  const filosofiContent = lang === 'en' && (batikItem as any).filosofiEn 
    ? (batikItem as any).filosofiEn 
    : batikItem.filosofi;

  const asalDaerahContent = lang === 'en' && (batikItem as any).asalDaerahEn
    ? (batikItem as any).asalDaerahEn
    : batikItem.asalDaerah;

  const jenisBatikContent = lang === 'en' && (batikItem as any).jenisBatikEn
    ? (batikItem as any).jenisBatikEn
    : batikItem.jenisBatik;

  // Fungsi pemetaan CSS Filter berdasarkan mode yang dipilih
  const getFilterStyle = (): React.CSSProperties => {
    switch (colorBlindMode) {
      case 'protanopia': return { filter: 'url(#filter-protanopia)' };
      case 'deuteranopia': return { filter: 'url(#filter-deuteranopia)' };
      case 'tritanopia': return { filter: 'url(#filter-tritanopia)' };
      case 'grayscale': return { filter: 'grayscale(100%)' };
      default: return {};
    }
  };

  return (
    <main 
      className="relative min-h-screen w-full bg-[#fcfcfc] text-[#1a1a1a] font-sans pb-12 overflow-hidden transition-all duration-300"
      style={getFilterStyle()}
    >
      {/* 1. LAYER FILTER SVG (Matriks Khusus Simulasi Buta Warna) */}
      <svg className="absolute w-0 h-0 pointer-events-none hidden" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="filter-protanopia">
            <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0, 0.558, 0.442, 0, 0, 0, 0, 0.242, 0.758, 0, 0, 0, 0, 0, 1, 0" />
          </filter>
          <filter id="filter-deuteranopia">
            <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0, 0.7, 0.3, 0, 0, 0, 0, 0.3, 0.7, 0, 0, 0, 0, 0, 1, 0" />
          </filter>
          <filter id="filter-tritanopia">
            <feColorMatrix type="matrix" values="0.95, 0.05, 0, 0, 0, 0, 0.433, 0.567, 0, 0, 0, 0.475, 0.525, 0, 0, 0, 0, 0, 1, 0" />
          </filter>
        </defs>
      </svg>

      {/* BACKGROUND WATERMARK */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none fixed"
        style={{ 
          backgroundImage: "url('/images/bg-luxury.jpg')", 
          backgroundSize: "100vw 100vh", 
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: "invert(1) grayscale(1) opacity(0.20)" 
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        
        {/* TOP BAR: KEMBALI & PANEL PANEL AKSESIBILITAS */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10 border-b border-neutral-200/60 pb-6">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-neutral-500 hover:text-[#0055ff] font-medium transition-colors text-sm">
              {t.backBtn}
            </Link>
          </div>
          
          {/* SISI KANAN: TOGGLE BAHASA & ACCESSIBILITY DROPDOWN */}
          <div className="flex items-center gap-3 self-end sm:self-auto">
            
            {/* Toggle Bahasa */}
            <button 
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-white/90 border border-neutral-200 text-neutral-700 hover:bg-neutral-50 transition-all shadow-sm"
            >
              <Languages size={14} className="text-[#0055ff]" />
              {t.langToggleLabel}
            </button>

            {/* Dropdown Aksesibilitas Tampilan */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`p-2 rounded-full border transition-all shadow-sm flex items-center justify-center ${
                  colorBlindMode !== 'normal'
                    ? 'bg-neutral-900 border-neutral-950 text-white' 
                    : 'bg-white/90 border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                }`}
                aria-label="Accessibility Menu"
              >
                <Eye size={16} className={colorBlindMode !== 'normal' ? 'text-amber-400' : 'text-neutral-500'} />
              </button>

              {/* FLOATING DROPDOWN CARD */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-neutral-100 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-3 py-2 text-[10px] font-bold text-neutral-400 tracking-wider">
                    {t.viewModeHeader}
                  </div>
                  <div className="space-y-0.5">
                    {(Object.keys(t.modes) as ColorBlindMode[]).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => {
                          setColorBlindMode(mode);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 text-xs rounded-xl font-medium transition-all ${
                          colorBlindMode === mode
                            ? 'bg-[#0055ff] text-white shadow-md'
                            : 'text-neutral-700 hover:bg-neutral-50'
                        }`}
                      >
                        {t.modes[mode]}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* CONTENT GRID 2 KOLOM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* KOLOM KIRI: SLIDER FOTO & CATALOG TABLE */}
          <div className="lg:col-span-6 space-y-6 w-full">
            <div className="bg-white/80 p-4 rounded-3xl backdrop-blur-md border border-neutral-200 shadow-xl">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-neutral-100 group flex items-center justify-center w-full">
                {batikItem.gallery && batikItem.gallery.length > 0 ? (
                  batikItem.gallery.map((imgSrc, index) => (
                    <img 
                      key={index}
                      src={imgSrc} 
                      alt={`${batikItem.nama} - ${index + 1}`} 
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out transform ${
                        index === currentIndex ? 'opacity-100 visible scale-100 group-hover:scale-105 duration-700' : 'opacity-0 invisible scale-98 pointer-events-none'
                      }`}
                    />
                  ))
                ) : (
                  <div className="text-neutral-400 text-sm">{t.emptyPhoto}</div>
                )}
                
                {batikItem.gallery && batikItem.gallery.length > 1 && (
                  <>
                    <button onClick={prevImage} className="absolute left-3 bg-white/90 hover:bg-[#0055ff] text-neutral-800 hover:text-white p-2 rounded-full backdrop-blur-sm border border-neutral-200 transition-all shadow-sm z-20">
                      <ChevronLeft size={20}/>
                    </button>
                    <button onClick={nextImage} className="absolute right-3 bg-white/90 hover:bg-[#0055ff] text-neutral-800 hover:text-white p-2 rounded-full backdrop-blur-sm border border-neutral-200 transition-all shadow-sm z-20">
                      <ChevronRight size={20}/>
                    </button>
                  </>
                )}
              </div>
            </div>
            
            {/* Konter Indikator Foto */}
            {batikItem.gallery && batikItem.gallery.length > 1 && (
              <p className="text-center text-xs text-neutral-500 uppercase tracking-widest font-mono !mt-2">
                {t.photoCounter(currentIndex + 1, batikItem.gallery.length)}
              </p>
            )}

            {/* Bagian Tabel Katalog Metadata */}
            <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-neutral-200 overflow-hidden shadow-lg p-6">
              <h2 className="text-base font-bold text-neutral-900 font-serif mb-4 flex items-center gap-2 border-b border-neutral-100 pb-2">
                {t.catalogTitle}
              </h2>
              {/* 👇 SEKARANG SUDAH MENGIRIMKAN PROPERTI LANG */}
              <MetadataTable item={batikItem} lang={lang} />
            </div>
          </div>

          {/* KOLOM KANAN: KONTEN FILOSOFI & GOOGLE MAPS */}
          <div className="lg:col-span-6 space-y-6 w-full">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-md border shadow-sm bg-amber-50 text-amber-700 border-amber-200">
                {asalDaerahContent} • {jenisBatikContent}
              </span>
              <h1 className="text-4xl font-serif font-bold mt-4 text-neutral-900 drop-shadow-sm leading-tight">
                {batikItem.nama}
              </h1>
              <p className="text-neutral-500 text-sm mt-2 font-mono">
                {t.regId}: <span className="text-[#0055ff] font-semibold">{batikItem.id}</span>
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-neutral-200 shadow-lg relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-400"></div>
              <h2 className="text-lg font-bold text-neutral-900 font-serif mb-3">{t.philosophyTitle}</h2>
              <p className="text-neutral-700 leading-relaxed text-sm whitespace-pre-line">
                {filosofiContent}
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl border border-neutral-200 shadow-lg space-y-4">
              <h2 className="text-base font-bold text-neutral-900 font-serif flex items-center gap-2 border-b border-neutral-100 pb-2">
                <MapPin size={18} className="text-amber-600" /> {t.mapTitle}
              </h2>
              <div className="w-full h-64 rounded-xl overflow-hidden border border-neutral-200 bg-neutral-50 relative z-10 shadow-inner">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(batikItem.asalDaerah + " Indonesia")}&t=&z=11&ie=UTF-8&iwloc=&output=embed`}
                ></iframe>
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed">
                {t.mapFooter(asalDaerahContent, batikItem.nama)}
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}