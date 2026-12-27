import React from 'react';
import { Download } from 'lucide-react';

export type AppView = 'overview' | 'ar' | 'jelajah' | 'games' | 'book';

interface NavbarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onQuickExport: () => void;
  exporting: boolean;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'overview', label: 'Beranda' },
  { id: 'ar', label: 'AR 3D' },
  { id: 'jelajah', label: 'Jelajah' },
  { id: 'games', label: 'Game Sasi' },
  { id: 'book', label: 'Buku 120 Hal' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigate,
  onQuickExport,
  exporting,
}) => {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#DDD6C7] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 py-3.5 md:px-8">
        {/* Zone 1: Single wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="font-display cursor-pointer whitespace-nowrap shrink-0 text-lg font-semibold tracking-tight text-[#1C1917] transition-opacity hover:opacity-80"
        >
          Sasi Negeri Iha
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 border-b pb-0.5 text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#14532D] text-[#14532D]'
                    : 'border-transparent text-[#57534E] hover:border-[#DDD6C7] hover:text-[#1C1917]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <button
          type="button"
          onClick={onQuickExport}
          disabled={exporting}
          className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF9F5] transition-colors hover:bg-[#196336] disabled:cursor-wait disabled:opacity-70"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{exporting ? 'Menyusun...' : 'Unduh .docx'}</span>
        </button>
      </div>

      {/* Compact mobile nav row */}
      <nav className="flex items-center justify-around border-t border-[#ECE6DA] px-3 py-2 md:hidden">
        {NAV_ITEMS.map((item) => {
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`cursor-pointer whitespace-nowrap shrink-0 text-xs font-medium transition-colors ${
                active ? 'text-[#14532D] underline underline-offset-4' : 'text-[#57534E]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
