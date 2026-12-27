import React, { useState } from 'react';
import { ArrowRight, BookOpen, Camera, FileText, Image as ImageIcon } from 'lucide-react';
import { BOOK_METADATA, DIAGRAM_LIST, PHOTO_LIST, WATERCOLOR_LIST } from '../data/assets';
import { BOOK_PAGES, CHAPTER_SUMMARIES } from '../data/bookIndex';
import { DiagramCanvas } from './DiagramCanvas';
import { PWAInstallButton } from './PWAInstallButton';

interface OverviewViewProps {
  onStartReading: (pageNum?: number) => void;
  onGoToExport: () => void;
  onGoToToc: () => void;
  onGoToGames: () => void;
  onGoToJelajah: () => void;
  onGoToAr: () => void;
}

const PLATE_PAGE_MAP: Record<string, number> = {
  cover: 1,
  darat: 32,
  laut: 41,
  sungai: 50,
  ceremony: 69,
  fiqh: 77,
};

const DIAGRAM_PAGE_MAP: Record<string, number> = {
  'peta-zona': 15,
  'tanda-sasi': 35,
  'rantai-ekologi': 45,
  'kalender-sasi': 56,
  kelembagaan: 59,
  'matriks-sanksi': 65,
  'siklus-sasi': 68,
  'fiqh-biah': 79,
  'peta-ar-qr': 83,
  'alur-karya': 85,
};

export const OverviewView: React.FC<OverviewViewProps> = ({
  onStartReading,
  onGoToExport,
  onGoToToc,
  onGoToGames,
  onGoToJelajah,
  onGoToAr,
}) => {
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <main className="mx-auto max-w-[1200px] px-5 pb-20 pt-10 md:px-8 md:pt-14">
      {/* Editorial 2-Column Hero Split */}
      <section className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-xs font-medium tracking-wide text-[#57534E]">
            Buku Panduan Edukasi · {BOOK_METADATA.year} · Negeri Iha, Pulau Seram
          </p>
          <h1 className="font-display mt-4 text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#1C1917]">
            Ekologi Budaya Sasi
          </h1>
          <p className="font-display mt-3 text-xl font-normal italic text-[#57534E] md:text-2xl">
            Panduan bergambar 120 halaman, AR 3D nyata &amp; game interaktif Maluku
          </p>
          <p className="book-prose mt-6 max-w-2xl text-[15.5px] leading-[1.75] text-[#292524]">
            Visualisasi menyeluruh naskah buku edukasi karya{' '}
            <strong className="font-semibold text-[#1C1917]">{BOOK_METADATA.author}</strong> yang
            memadukan pengetahuan Sasi Darat, Sasi Laut, Sasi Sungai, dan Sasi Dalam Negeri dengan
            peran Raja, Saniri Negeri, Kewang, dan Marinyo—lengkap dengan 6 foto dokumenter hidup,
            Studio AR 3D, serta ekspor Microsoft Word (.docx).
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onGoToAr}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#14532D] px-6 py-3 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#196336]"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span>Buka AR 3D</span>
            </button>
            <button
              type="button"
              onClick={onGoToGames}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#CFC7B5] bg-[#F5F1E8] px-5 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#ECE6DA]"
            >
              <span>Main Game Sasi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onStartReading(1)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md px-3 py-3 text-sm font-semibold text-[#14532D] hover:underline"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Baca 120 Hal</span>
            </button>
            <PWAInstallButton variant="hero" />
          </div>

          <p className="mt-6 text-xs text-[#78716C]">
            {BOOK_METADATA.program} · Target Cetak {BOOK_METADATA.printTarget} Eksemplar · Diseminasi{' '}
            {BOOK_METADATA.disseminationParticipants} Peserta
          </p>
        </div>

        {/* Cover showcase card */}
        <div className="flex items-stretch justify-center lg:col-span-5 lg:justify-end">
          <button
            type="button"
            onClick={() => onStartReading(1)}
            className="book-paper-shadow group relative w-full max-w-[380px] cursor-pointer overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#F2EDE4] text-left transition-transform duration-200 hover:-translate-y-1"
            aria-label="Buka sampul buku halaman 1"
          >
            {!coverFailed ? (
              <img
                src={WATERCOLOR_LIST[0].src}
                alt="Sampul Ilustrasi Ekologi Budaya Sasi Negeri Iha"
                referrerPolicy="no-referrer"
                onError={() => setCoverFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[460px] flex-col items-center justify-center gap-3 p-8 text-center">
                <ImageIcon className="h-10 w-10 text-[#78716C]" aria-hidden="true" />
                <span className="font-display text-lg font-semibold text-[#1C1917]">
                  {BOOK_METADATA.title}
                </span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/45 to-transparent px-5 pb-5 pt-14 text-[#FBF9F5]">
              <p className="text-[11px] font-medium tracking-wider opacity-90">
                Sampul · Halaman 1 dari {BOOK_PAGES.length}
              </p>
              <p className="font-display mt-0.5 text-lg font-semibold">
                Buka Pratinjau Buku
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Full-width 4-column quantitative proof strip */}
      <section className="mt-12 grid grid-cols-2 border-y border-[#DDD6C7] md:grid-cols-4">
        {[
          { value: '120', label: 'Halaman terstruktur', sub: 'Termasuk Galeri Foto & AR' },
          { value: '15', label: 'Bab & bagian buku', sub: 'Termasuk AR, Game & LKPD' },
          { value: '22', label: 'Visual & diagram', sub: '6 cat air, 6 foto, 10 diagram' },
          { value: '4', label: 'Miniatur AR 3D', sub: 'Kamera nyata & suara Titah' },
        ].map((stat, idx) => (
          <div
            key={idx}
            className={`px-4 py-6 md:px-6 ${
              idx > 0 ? 'md:border-l md:border-[#DDD6C7]' : ''
            } ${idx >= 2 ? 'border-t border-[#DDD6C7] md:border-t-0' : ''}`}
          >
            <p className="font-display tabular-nums text-3xl font-semibold text-[#14532D] md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#1C1917]">{stat.label}</p>
            <p className="mt-0.5 text-xs text-[#78716C]">{stat.sub}</p>
          </div>
        ))}
      </section>

      {/* Interactive App Modules */}
      <section className="mt-14">
        <div className="border-b border-[#DDD6C7] pb-4">
          <p className="text-xs font-medium text-[#57534E]">Ekosistem Sasi Interaktif</p>
          <h2 className="font-display mt-1 text-2xl font-semibold text-[#1C1917] md:text-3xl">
            Empat Pengalaman Belajar Utama
          </h2>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={onGoToAr}
            className="group cursor-pointer rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-5 text-left transition-colors hover:border-[#14532D]"
          >
            <p className="text-[11px] font-semibold text-[#14532D]">01 · Realitas Tertambah</p>
            <h3 className="font-display mt-2 text-lg font-semibold text-[#1C1917] group-hover:text-[#14532D]">
              Studio AR 3D
            </h3>
            <p className="book-prose mt-2 text-[13px] leading-relaxed text-[#44403C]">
              Arahkan kamera ke marker buku atau meja virtual untuk memunculkan miniatur Baileo 3D &amp; suara Titah Marinyo.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D]">
              Buka AR <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={onGoToJelajah}
            className="group cursor-pointer rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-5 text-left transition-colors hover:border-[#1E3A5F]"
          >
            <p className="text-[11px] font-semibold text-[#1E3A5F]">02 · Eksplorasi Digital</p>
            <h3 className="font-display mt-2 text-lg font-semibold text-[#1C1917] group-hover:text-[#1E3A5F]">
              Peta Zona &amp; Tahuri
            </h3>
            <p className="book-prose mt-2 text-[13px] leading-relaxed text-[#44403C]">
              Jelajahi 5 zona ekologi Negeri Iha, dengarkan simulasi tahuri, dan inspeksi kartu artefak budaya.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A5F]">
              Buka Jelajah <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={onGoToGames}
            className="group cursor-pointer rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-5 text-left transition-colors hover:border-[#78350F]"
          >
            <p className="text-[11px] font-semibold text-[#78350F]">03 · Belajar Bermain</p>
            <h3 className="font-display mt-2 text-lg font-semibold text-[#1C1917] group-hover:text-[#78350F]">
              3 Game Edukasi Sasi
            </h3>
            <p className="book-prose mt-2 text-[13px] leading-relaxed text-[#44403C]">
              Mainkan Patroli Kewang berkombo, Penjaga Sasi (8 musim), dan Kuis Cerdas dengan piagam adat.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#78350F]">
              Pilih Game <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={onGoToExport}
            className="group cursor-pointer rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-5 text-left transition-colors hover:border-[#14532D]"
          >
            <p className="text-[11px] font-semibold text-[#14532D]">04 · Buku &amp; Word</p>
            <h3 className="font-display mt-2 text-lg font-semibold text-[#1C1917] group-hover:text-[#14532D]">
              Buku 120 Halaman
            </h3>
            <p className="book-prose mt-2 text-[13px] leading-relaxed text-[#44403C]">
              Tinjau seluruh 120 halaman atau unduh langsung sebagai berkas Microsoft Word ukuran A5, B5, atau A4.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#14532D]">
              Ekspor Word <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>

      {/* Vivid Documentary Photos Gallery (Hal. 101-108) */}
      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD6C7] pb-4">
          <div>
            <p className="text-xs font-medium text-[#78350F]">Galeri Foto Hidup · Hal. 101–108</p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#1C1917] md:text-3xl">
              Enam Foto Dokumenter Alam &amp; Adat
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onStartReading(101)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#78350F] hover:underline"
          >
            <span>Buka Galeri di Buku</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PHOTO_LIST.map((ph) => (
            <button
              key={ph.id}
              type="button"
              onClick={() => onStartReading(ph.pageRef)}
              className="group cursor-pointer overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] text-left transition-colors hover:border-[#78350F]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#ECE6DA]">
                <img
                  src={ph.src}
                  alt={ph.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] font-medium text-[#78350F]">
                  {ph.chapter} · Hal. {ph.pageRef}
                </p>
                <h3 className="font-display mt-1 text-base font-semibold text-[#1C1917] group-hover:text-[#78350F]">
                  {ph.title}
                </h3>
                <p className="book-prose mt-1 text-[13px] leading-snug text-[#57534E]">
                  {ph.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6 Watercolor Plates Gallery */}
      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD6C7] pb-4">
          <div>
            <p className="text-xs font-medium text-[#57534E]">Koleksi Visual Monografi</p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#1C1917] md:text-3xl">
              Enam Pelat Ilustrasi Cat Air
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#57534E]">
            Klik salah satu ilustrasi untuk langsung melompat ke halaman penempatannya di dalam
            buku. Seluruh pelat &amp; foto ikut disematkan ke dalam ekspor Microsoft Word (.docx).
          </p>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WATERCOLOR_LIST.map((ill) => (
            <button
              key={ill.id}
              type="button"
              onClick={() => onStartReading(PLATE_PAGE_MAP[ill.id] ?? ill.pageRef)}
              className="group cursor-pointer overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] text-left transition-colors hover:border-[#14532D]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#ECE6DA]">
                <img
                  src={ill.src}
                  alt={ill.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] font-medium text-[#57534E]">
                  {ill.chapter} · Hal. {PLATE_PAGE_MAP[ill.id] ?? ill.pageRef}
                </p>
                <h3 className="font-display mt-1 text-base font-semibold text-[#1C1917] group-hover:text-[#14532D]">
                  {ill.title}
                </h3>
                <p className="book-prose mt-1 text-[13px] leading-snug text-[#57534E]">
                  {ill.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Diagrams Showcase */}
      <section className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD6C7] pb-4">
          <div>
            <p className="text-xs font-medium text-[#57534E]">Infografis Edukasi</p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#1C1917] md:text-3xl">
              Pratinjau Diagram Struktur &amp; Ekologi
            </h2>
          </div>
          <button
            type="button"
            onClick={onGoToToc}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
          >
            <span>Lihat Daftar Isi {BOOK_PAGES.length} Halaman</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-2">
          {DIAGRAM_LIST.slice(0, 4).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => onStartReading(DIAGRAM_PAGE_MAP[d.id] ?? 1)}
              className="group cursor-pointer rounded-sm border border-[#DDD6C7] bg-[#F5F1E8]/60 p-4 text-left transition-colors hover:border-[#14532D]"
            >
              <DiagramCanvas id={d.id} />
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-base font-semibold text-[#1C1917] group-hover:text-[#14532D]">
                  {d.title}
                </h3>
                <span className="tabular-nums shrink-0 text-xs text-[#57534E]">
                  {d.chapter} · Hal. {DIAGRAM_PAGE_MAP[d.id]}
                </span>
              </div>
              <p className="book-prose mt-1 text-[13px] text-[#57534E]">{d.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Compact chapter roadmap */}
      <section className="mt-16">
        <div className="border-b border-[#DDD6C7] pb-4">
          <p className="text-xs font-medium text-[#57534E]">Arsitektur Naskah</p>
          <h2 className="font-display mt-1 text-2xl font-semibold text-[#1C1917] md:text-3xl">
            Ringkasan Susunan {BOOK_PAGES.length} Halaman
          </h2>
        </div>

        <div className="mt-4 divide-y divide-[#DDD6C7]">
          {CHAPTER_SUMMARIES.map((ch) => (
            <button
              key={ch.code}
              type="button"
              onClick={() => onStartReading(ch.startPage)}
              className="grid w-full cursor-pointer grid-cols-1 gap-2 py-4 text-left transition-colors hover:bg-[#F5F1E8]/70 sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:px-3"
            >
              <span className="text-xs font-semibold text-[#14532D] sm:col-span-2">{ch.code}</span>
              <div className="sm:col-span-8">
                <p className="font-display text-base font-semibold text-[#1C1917]">{ch.title}</p>
                <p className="book-prose mt-0.5 text-[13px] text-[#57534E]">{ch.summary}</p>
              </div>
              <span className="tabular-nums text-xs font-medium text-[#57534E] sm:col-span-2 sm:text-right">
                Hal. {ch.startPage}–{ch.endPage}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#1C1917]">
              Siap Ditinjau dalam Format Microsoft Word
            </h3>
            <p className="book-prose mt-1 text-[13.5px] text-[#57534E]">
              Unduh seluruh {BOOK_PAGES.length} halaman lengkap dengan ukuran kertas A5, B5, atau A4 untuk disunting
              dan divalidasi bersama tokoh adat Negeri Iha.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToExport}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#14532D] px-5 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#196336]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Buka Studio Ekspor Word</span>
          </button>
        </div>
      </section>
    </main>
  );
};
