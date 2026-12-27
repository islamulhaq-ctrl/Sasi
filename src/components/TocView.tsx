import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { BOOK_PAGES, CHAPTER_SUMMARIES, PART_LABELS } from '../data/bookIndex';
import type { BookPart } from '../types/book';

interface TocViewProps {
  onOpenPage: (pageNumber: number) => void;
}

const PART_FILTERS: (BookPart | 'all')[] = [
  'all',
  'awal',
  'ekologi',
  'kelembagaan',
  'fiqh-digital',
  'lampiran',
];

export const TocView: React.FC<TocViewProps> = ({ onOpenPage }) => {
  const [selectedPart, setSelectedPart] = useState<BookPart | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOK_PAGES.filter((p) => {
      if (selectedPart !== 'all' && p.part !== selectedPart) return false;
      if (!q) return true;
      const inMeta =
        p.heading?.toLowerCase().includes(q) ||
        p.subtitle?.toLowerCase().includes(q) ||
        p.kicker?.toLowerCase().includes(q) ||
        p.chapterTitle.toLowerCase().includes(q) ||
        p.chapterCode.toLowerCase().includes(q) ||
        String(p.pageNumber) === q;
      if (inMeta) return true;
      return p.blocks.some((b) => {
        if (b.type === 'paragraph' || b.type === 'subheading' || b.type === 'quote') {
          return b.text.toLowerCase().includes(q);
        }
        if (b.type === 'callout') {
          return b.title.toLowerCase().includes(q) || b.body.toLowerCase().includes(q);
        }
        if (b.type === 'qr') {
          return b.data.title.toLowerCase().includes(q) || b.data.code.toLowerCase().includes(q);
        }
        return false;
      });
    });
  }, [selectedPart, query]);

  const groupedByChapter = useMemo(() => {
    const map = new Map<string, typeof filteredPages>();
    for (const p of filteredPages) {
      const existing = map.get(p.chapterCode) ?? [];
      existing.push(p);
      map.set(p.chapterCode, existing);
    }
    return Array.from(map.entries());
  }, [filteredPages]);

  return (
    <main className="mx-auto max-w-[1160px] px-5 pb-20 pt-10 md:px-8">
      <header className="border-b border-[#DDD6C7] pb-6">
        <p className="text-xs font-medium text-[#57534E]">
          Peta Lengkap Buku · {BOOK_PAGES.length} Halaman Terindeks
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#1C1917] md:text-4xl">
          Daftar Isi &amp; Pencarian Halaman
        </h1>
        <p className="book-prose mt-2 max-w-2xl text-[14.5px] text-[#57534E]">
          Telusuri setiap halaman dari sampul hingga indeks belakang. Saring menurut bagian atau
          cari istilah seperti <span className="italic">Kewang</span>,{' '}
          <span className="italic">lola</span>, <span className="italic">Titah Marinyo</span>, atau{' '}
          <span className="italic">Fiqh al-Bi’ah</span>.
        </p>

        {/* Controls */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1 rounded-md bg-[#EFE9DC] p-1">
            {PART_FILTERS.map((part) => {
              const active = selectedPart === part;
              return (
                <button
                  key={part}
                  type="button"
                  onClick={() => setSelectedPart(part)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#FBF9F5] text-[#14532D] shadow-sm'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {PART_LABELS[part]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari judul, topik, atau halaman..."
              className="w-full rounded-md border border-[#D6CEBE] bg-[#FBF9F5] py-2 pl-9 pr-8 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#14532D] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#78716C] hover:text-[#1C1917]"
                aria-label="Hapus pencarian"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mt-4 flex items-center justify-between text-xs text-[#57534E]">
        <span className="tabular-nums">
          Menampilkan {filteredPages.length} dari {BOOK_PAGES.length} halaman
        </span>
        {(selectedPart !== 'all' || query) && (
          <button
            type="button"
            onClick={() => {
              setSelectedPart('all');
              setQuery('');
            }}
            className="cursor-pointer font-medium text-[#14532D] hover:underline"
          >
            Reset filter
          </button>
        )}
      </div>

      {groupedByChapter.length === 0 ? (
        <div className="mt-10 rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] px-6 py-12 text-center">
          <p className="font-display text-lg font-semibold text-[#1C1917]">
            Halaman tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-[#57534E]">
            Coba kata kunci lain atau tampilkan semua bagian buku.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-10">
          {groupedByChapter.map(([code, pages]) => {
            const meta = CHAPTER_SUMMARIES.find((c) => c.code === code);
            return (
              <section key={code}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#CFC7B5] pb-2">
                  <div>
                    <span className="text-xs font-semibold text-[#14532D]">{code}</span>
                    <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                      {meta?.title ?? pages[0].chapterTitle}
                    </h2>
                  </div>
                  <span className="tabular-nums text-xs text-[#57534E]">
                    Hal. {pages[0].pageNumber}–{pages[pages.length - 1].pageNumber}
                  </span>
                </div>

                <ul className="divide-y divide-[#E5DEC9]">
                  {pages.map((p) => {
                    const hasIll = p.blocks.some((b) => b.type === 'illustration');
                    const hasDiag = p.blocks.some((b) => b.type === 'diagram');
                    const hasQr = p.blocks.some((b) => b.type === 'qr');
                    const hints: string[] = [];
                    if (hasIll) hints.push('Ilustrasi');
                    if (hasDiag) hints.push('Diagram');
                    if (hasQr) hints.push('QR');
                    return (
                      <li key={p.pageNumber}>
                        <button
                          type="button"
                          onClick={() => onOpenPage(p.pageNumber)}
                          className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-[#F5F1E8]/70 sm:px-2"
                        >
                          <div className="flex min-w-0 items-baseline gap-4">
                            <span className="tabular-nums w-10 shrink-0 text-xs font-semibold text-[#78716C] group-hover:text-[#14532D]">
                              {String(p.pageNumber).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-display text-[15px] font-medium text-[#1C1917] group-hover:text-[#14532D]">
                                {p.heading || p.runningHeader}
                              </p>
                              <p className="truncate text-xs text-[#78716C]">
                                {p.kicker || p.runningHeader}
                                {hints.length > 0 && ` · ${hints.join(' · ')}`}
                              </p>
                            </div>
                          </div>
                          <BookOpen
                            className="h-4 w-4 shrink-0 text-[#A8A29E] transition-colors group-hover:text-[#14532D]"
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </main>
  );
};
