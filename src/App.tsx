/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { ArStudioView } from './components/ArStudioView';
import { ExportView } from './components/ExportView';
import { GameHubView } from './components/GameHubView';
import { JelajahView } from './components/JelajahView';
import { Navbar, type AppView } from './components/Navbar';
import { OverviewView } from './components/OverviewView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';
import { ReaderView } from './components/ReaderView';
import { TocView } from './components/TocView';
import { BOOK_METADATA } from './data/assets';
import { BOOK_PAGES } from './data/bookIndex';
import { exportBookToDocx } from './utils/docxExport';

type BookSubTab = 'reader' | 'toc' | 'export';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('overview');
  const [bookTab, setBookTab] = useState<BookSubTab>('reader');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);

  const navigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBookPage = (pageNum = 1) => {
    const safe = Math.max(1, Math.min(BOOK_PAGES.length, pageNum));
    setCurrentPage(safe);
    setBookTab('reader');
    setActiveView('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBookTab = (tab: BookSubTab) => {
    setBookTab(tab);
    setActiveView('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickExport = async () => {
    if (exporting) return;
    setExporting(true);
    setToast(null);
    try {
      const result = await exportBookToDocx(BOOK_PAGES, {
        scope: 'all',
        paperSize: 'A5',
        includeIllustrations: true,
        includeDiagrams: true,
        includeQrCodes: true,
        includeWorksheets: true,
      });
      setToast({
        message: `Berkas Word berhasil diunduh: ${result.filename} (${result.pageCount} halaman).`,
      });
    } catch (err) {
      setToast({
        message: err instanceof Error ? err.message : 'Gagal membuat berkas Word.',
        isError: true,
      });
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="app-tropical-bg flex min-h-screen flex-col text-[#1C1917]">
      <Navbar
        activeView={activeView}
        onNavigate={navigate}
        onQuickExport={handleQuickExport}
        exporting={exporting}
      />

      {toast && (
        <div
          className={`no-print border-b px-5 py-2.5 text-xs ${
            toast.isError
              ? 'border-[#E6C5B8] bg-[#FBF1EC] text-[#9A3412]'
              : 'border-[#C4DACB] bg-[#E9F2EC] text-[#14532D]'
          }`}
        >
          <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {!toast.isError && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              <span className="font-medium">{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="cursor-pointer opacity-80 hover:opacity-100"
              aria-label="Tutup pemberitahuan"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      <div className="flex-1">
        {activeView === 'overview' && (
          <OverviewView
            onStartReading={openBookPage}
            onGoToExport={() => openBookTab('export')}
            onGoToToc={() => openBookTab('toc')}
            onGoToGames={() => navigate('games')}
            onGoToJelajah={() => navigate('jelajah')}
            onGoToAr={() => navigate('ar')}
          />
        )}

        {activeView === 'ar' && <ArStudioView onOpenBookPage={openBookPage} />}

        {activeView === 'jelajah' && (
          <JelajahView
            onOpenBookPage={openBookPage}
            onGoToGames={() => navigate('games')}
            onGoToAr={() => navigate('ar')}
          />
        )}

        {activeView === 'games' && <GameHubView onOpenBookPage={openBookPage} />}

        {activeView === 'book' && (
          <div>
            {/* Workspace Sub-Navigation for Book Module */}
            <div className="no-print border-b border-[#E5DEC9] bg-[#F5F1E8]/80">
              <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-2.5 md:px-8">
                <p className="text-xs font-medium text-[#57534E]">
                  Buku Panduan Ekologi Budaya · {BOOK_PAGES.length} Halaman
                </p>
                <div className="flex items-center gap-1 rounded bg-[#E7E0D2] p-0.5">
                  {(
                    [
                      { id: 'reader', label: 'Baca Buku' },
                      { id: 'toc', label: 'Daftar Isi' },
                      { id: 'export', label: 'Ekspor Word (.docx)' },
                    ] as { id: BookSubTab; label: string }[]
                  ).map((t) => {
                    const active = bookTab === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setBookTab(t.id)}
                        className={`cursor-pointer whitespace-nowrap rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[#FBF9F5] text-[#14532D] shadow-sm'
                            : 'text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {bookTab === 'reader' && (
              <ReaderView currentPage={currentPage} onChangePage={setCurrentPage} />
            )}
            {bookTab === 'toc' && <TocView onOpenPage={openBookPage} />}
            {bookTab === 'export' && <ExportView onOpenPage={openBookPage} />}
          </div>
        )}
      </div>

      <footer className="no-print border-t border-[#DDD6C7] bg-[#F5F1E8]/70">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-3 px-5 py-6 text-xs text-[#57534E] sm:flex-row sm:items-center md:px-8">
          <p>
            <span className="font-display font-semibold text-[#1C1917]">{BOOK_METADATA.title}</span>{' '}
            · {BOOK_METADATA.author} · {BOOK_METADATA.year}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <PWAInstallButton variant="footer" />
            <span className="hidden sm:inline text-[#C9BCA3]">|</span>
            <p>Negeri Iha, Huamual, Seram Bagian Barat</p>
          </div>
        </div>
      </footer>
      <OfflineIndicator />
    </div>
  );
}
