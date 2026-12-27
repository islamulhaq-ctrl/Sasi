import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Columns2,
  List,
  Printer,
  Square,
  X,
} from 'lucide-react';
import { BOOK_PAGES, CHAPTER_SUMMARIES } from '../data/bookIndex';
import type { QrBlockData } from '../types/book';
import { getChapterTheme } from '../utils/bookThemes';
import { BookPageRenderer } from './BookPageRenderer';

interface ReaderViewProps {
  currentPage: number;
  onChangePage: (pageNumber: number) => void;
}

export const ReaderView: React.FC<ReaderViewProps> = ({ currentPage, onChangePage }) => {
  const [spreadMode, setSpreadMode] = useState(true);
  const [showRail, setShowRail] = useState(true);
  const [activeQr, setActiveQr] = useState<QrBlockData | null>(null);
  const [jumpInput, setJumpInput] = useState(String(currentPage));

  useEffect(() => {
    setJumpInput(String(currentPage));
  }, [currentPage]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        onChangePage(Math.min(BOOK_PAGES.length, currentPage + (spreadMode ? 2 : 1)));
      } else if (e.key === 'ArrowLeft') {
        onChangePage(Math.max(1, currentPage - (spreadMode ? 2 : 1)));
      } else if (e.key === 'Escape' && activeQr) {
        setActiveQr(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, spreadMode, activeQr, onChangePage]);

  const leftPage = BOOK_PAGES[currentPage - 1] ?? BOOK_PAGES[0];
  const rightPage =
    spreadMode && currentPage < BOOK_PAGES.length ? BOOK_PAGES[currentPage] : null;

  const progressPct = (currentPage / BOOK_PAGES.length) * 100;
  const activeTheme = getChapterTheme(leftPage.chapterCode);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num)) {
      onChangePage(Math.max(1, Math.min(BOOK_PAGES.length, num)));
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-5 md:px-6">
      {/* Reader Workspace Toolbar */}
      <div
        className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 px-4 py-2.5 shadow-xs backdrop-blur-sm"
        style={{
          borderColor: activeTheme.border,
          backgroundColor: 'rgba(255, 250, 240, 0.85)',
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowRail((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded border border-[#CFC7B5] bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:bg-[#ECE6DA]"
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showRail ? 'Tutup Bab' : 'Daftar Bab'}</span>
          </button>

          <div className="hidden items-center gap-1 rounded bg-[#E7E0D2] p-0.5 sm:flex">
            <button
              type="button"
              onClick={() => setSpreadMode(false)}
              className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                !spreadMode ? 'bg-[#FBF9F5] text-[#14532D] shadow-sm' : 'text-[#57534E]'
              }`}
              aria-label="Tampilan 1 halaman"
            >
              <Square className="h-3 w-3" aria-hidden="true" />
              <span>1 Halaman</span>
            </button>
            <button
              type="button"
              onClick={() => setSpreadMode(true)}
              className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                spreadMode ? 'bg-[#FBF9F5] text-[#14532D] shadow-sm' : 'text-[#57534E]'
              }`}
              aria-label="Tampilan 2 halaman berdampingan"
            >
              <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>2 Halaman</span>
            </button>
          </div>
        </div>

        {/* Center page jump */}
        <form onSubmit={handleJumpSubmit} className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onChangePage(Math.max(1, currentPage - (spreadMode ? 2 : 1)))}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-[#CFC7B5] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#ECE6DA] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5 text-xs text-[#57534E]">
            <span>Hal.</span>
            <input
              type="number"
              min={1}
              max={BOOK_PAGES.length}
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              className="tabular-nums w-14 rounded border border-[#CFC7B5] bg-[#FBF9F5] px-2 py-1 text-center text-xs font-semibold text-[#1C1917] focus:border-[#14532D] focus:outline-none"
              aria-label="Nomor halaman"
            />
            <span className="tabular-nums">dari {BOOK_PAGES.length}</span>
          </div>

          <button
            type="button"
            disabled={currentPage >= BOOK_PAGES.length}
            onClick={() => onChangePage(Math.min(BOOK_PAGES.length, currentPage + (spreadMode ? 2 : 1)))}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded border border-[#CFC7B5] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#ECE6DA] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Halaman berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </form>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded border border-[#CFC7B5] bg-[#FBF9F5] px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:bg-[#ECE6DA]"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Cetak Halaman</span>
        </button>
      </div>

      {/* Reading progress bar matching chapter color */}
      <div className="no-print mb-5 h-2 w-full overflow-hidden rounded-full bg-[#ECE6DA]">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${progressPct}%`, background: activeTheme.ribbonGradient }}
        />
      </div>

      <div className="flex items-start gap-6">
        {/* Collapsible Chapter Rail */}
        {showRail && (
          <aside
            className="no-print hidden w-64 shrink-0 rounded-2xl border-2 p-4 shadow-xs backdrop-blur-sm lg:block lg:sticky lg:top-20 lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto"
            style={{
              borderColor: activeTheme.border,
              backgroundColor: 'rgba(255, 250, 240, 0.84)',
            }}
          >
            <p className="text-xs font-semibold text-[#57534E]">Navigasi Bab (Hal. 1–{BOOK_PAGES.length})</p>
            <ul className="mt-3 space-y-1">
              {CHAPTER_SUMMARIES.map((ch) => {
                const isActive = currentPage >= ch.startPage && currentPage <= ch.endPage;
                const chTheme = getChapterTheme(ch.code);
                return (
                  <li key={ch.code}>
                    <button
                      type="button"
                      onClick={() => onChangePage(ch.startPage)}
                      className="w-full cursor-pointer rounded-xl px-2.5 py-2 text-left transition-all"
                      style={
                        isActive
                          ? { backgroundColor: chTheme.primary, color: '#FFFFFF' }
                          : { color: '#292524' }
                      }
                    >
                      <div className="flex items-baseline justify-between gap-2 text-[10.5px]">
                        <span
                          className="font-bold"
                          style={{ color: isActive ? '#FFFFFF' : chTheme.primary }}
                        >
                          {ch.code}
                        </span>
                        <span className={`tabular-nums ${isActive ? 'opacity-85' : 'text-[#78716C]'}`}>
                          {ch.startPage}–{ch.endPage}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs font-medium">{ch.title}</p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        )}

        {/* Active Book Spread */}
        <section className="min-w-0 flex-1">
          <div
            className={`mx-auto grid gap-6 ${
              spreadMode && rightPage
                ? 'max-w-[1060px] grid-cols-1 xl:grid-cols-2'
                : 'max-w-[540px] grid-cols-1'
            }`}
          >
            <BookPageRenderer
              page={leftPage}
              onOpenQr={(q) => setActiveQr(q)}
              onJumpPage={onChangePage}
            />
            {spreadMode && rightPage && (
              <BookPageRenderer
                page={rightPage}
                onOpenQr={(q) => setActiveQr(q)}
                onJumpPage={onChangePage}
              />
            )}
          </div>

          {/* Bottom slider scrub bar */}
          <div
            className="no-print mx-auto mt-8 max-w-[780px] rounded-2xl border-2 px-5 py-3.5 shadow-xs backdrop-blur-sm"
            style={{
              borderColor: activeTheme.border,
              backgroundColor: 'rgba(255, 250, 240, 0.86)',
            }}
          >
            <div className="flex items-center justify-between text-xs text-[#57534E]">
              <span className="font-medium text-[#1C1917]">{leftPage.chapterTitle}</span>
              <span className="tabular-nums">
                {spreadMode && rightPage
                  ? `Halaman ${leftPage.pageNumber}–${rightPage.pageNumber} dari ${BOOK_PAGES.length}`
                  : `Halaman ${leftPage.pageNumber} dari ${BOOK_PAGES.length}`}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={BOOK_PAGES.length}
              value={currentPage}
              onChange={(e) => onChangePage(Number(e.target.value))}
              className="mt-2.5 w-full accent-[#14532D]"
              aria-label="Geser untuk berpindah halaman buku"
            />
            <div className="mt-1 flex justify-between text-[10.5px] text-[#78716C] tabular-nums">
              <span>Hal. 1</span>
              <span>Hal. 30</span>
              <span>Hal. 60</span>
              <span>Hal. 90</span>
              <span>Hal. {BOOK_PAGES.length}</span>
            </div>
          </div>
        </section>
      </div>

      {/* Interactive QR Companion Preview Modal */}
      {activeQr && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 p-4 backdrop-blur-[2px]"
          onClick={() => setActiveQr(null)}
        >
          <div
            className="w-full max-w-md rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DEC9] pb-3">
              <div>
                <p className="text-[11px] font-semibold tracking-wide text-[#1E3A5F]">
                  Pratinjau Sasi Interaktif · {activeQr.mediaType} · {activeQr.code}
                </p>
                <h3 className="font-display mt-1 text-lg font-semibold text-[#1C1917]">
                  {activeQr.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveQr(null)}
                className="cursor-pointer rounded p-1 text-[#57534E] hover:bg-[#ECE6DA] hover:text-[#1C1917]"
                aria-label="Tutup pratinjau"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="book-prose mt-4 text-[13.5px] leading-relaxed text-[#292524]">
              {activeQr.description}
            </p>

            {activeQr.sampleTranscript && (
              <div className="mt-4 rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-4">
                <p className="text-[11px] font-semibold text-[#14532D]">
                  Rancangan Konten Media Pendamping
                </p>
                <p className="book-prose mt-1.5 text-[13px] italic leading-relaxed text-[#44403C]">
                  {activeQr.sampleTranscript}
                </p>
              </div>
            )}

            <p className="mt-4 text-[11.5px] text-[#78716C]">
              Catatan: Aset audio, video lapangan, dan model AR final akan terhubung ke tautan kode
              QR ini setelah dokumentasi lapangan Negeri Iha selesai divalidasi.
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveQr(null)}
                className="cursor-pointer rounded-md bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#196336]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
