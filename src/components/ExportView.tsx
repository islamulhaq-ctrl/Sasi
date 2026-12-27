import React, { useState } from 'react';
import { Check, Download, FileText } from 'lucide-react';
import { BOOK_METADATA } from '../data/assets';
import { BOOK_PAGES, CHAPTER_SUMMARIES } from '../data/bookIndex';
import type { ExportOptions, ExportScope, PaperSize } from '../types/book';
import { BOARDBOOK_PRINT_SPEC } from '../utils/bookThemes';
import { exportBookToDocx } from '../utils/docxExport';

interface ExportViewProps {
  onOpenPage: (pageNumber: number) => void;
}

export const ExportView: React.FC<ExportViewProps> = ({ onOpenPage }) => {
  const [options, setOptions] = useState<ExportOptions>({
    scope: 'all',
    chapterCode: 'BAB 3',
    paperSize: 'A5',
    includeIllustrations: true,
    includeDiagrams: true,
    includeQrCodes: true,
    includeWorksheets: true,
  });

  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('');
  const [lastResult, setLastResult] = useState<{ filename: string; pageCount: number } | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedPageCount =
    options.scope === 'all'
      ? BOOK_PAGES.length
      : options.scope === 'sample'
      ? 22
      : BOOK_PAGES.filter((p) => p.chapterCode === options.chapterCode).length;

  const handleExport = async () => {
    setExporting(true);
    setErrorMsg(null);
    setLastResult(null);
    setProgress(2);
    setStage('Memulai penyusunan dokumen...');
    try {
      const result = await exportBookToDocx(BOOK_PAGES, options, (pct, msg) => {
        setProgress(pct);
        setStage(msg);
      });
      setLastResult(result);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Terjadi kendala saat membuat berkas Word.'
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1160px] px-5 pb-20 pt-10 md:px-8">
      <header className="border-b border-[#DDD6C7] pb-6">
        <p className="text-xs font-medium text-[#57534E]">
          Ekspor Microsoft Word (.docx) · Siap Sunting &amp; Validasi
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#1C1917] md:text-4xl">
          Unduh Buku dalam Format Word
        </h1>
        <p className="book-prose mt-2 max-w-2xl text-[14.5px] text-[#57534E]">
          Generator ini menghasilkan berkas <code className="font-sans font-semibold">.docx</code>{' '}
          asli yang dapat langsung dibuka, disunting, diberi catatan validasi tokoh adat, dan
          dicetak melalui Microsoft Word, Google Docs, maupun LibreOffice Writer.
        </p>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        {/* Left: Configuration Controls */}
        <div className="space-y-7 lg:col-span-7">
          {/* Scope */}
          <section>
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              1. Pilih Cakupan Halaman
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {(
                [
                  { id: 'all', title: 'Lengkap 120 Hal', desc: 'Sampul s.d. AR & panduan game' },
                  { id: 'sample', title: 'Sampel Awal', desc: 'Halaman 1–22 (Bab 1)' },
                  { id: 'chapter', title: 'Per Bab', desc: 'Pilih satu bab tertentu' },
                ] as { id: ExportScope; title: string; desc: string }[]
              ).map((item) => {
                const active = options.scope === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setOptions((prev) => ({ ...prev, scope: item.id }))}
                    className={`cursor-pointer rounded-sm border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#14532D] bg-[#E9F2EC]'
                        : 'border-[#DDD6C7] bg-[#FBF9F5] hover:bg-[#F5F1E8]'
                    }`}
                  >
                    <p
                      className={`text-sm font-semibold ${
                        active ? 'text-[#14532D]' : 'text-[#1C1917]'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#57534E]">{item.desc}</p>
                  </button>
                );
              })}
            </div>

            {options.scope === 'chapter' && (
              <div className="mt-3">
                <label
                  htmlFor="chapter-select"
                  className="block text-xs font-medium text-[#57534E]"
                >
                  Pilih Bab yang Akan Diekspor:
                </label>
                <select
                  id="chapter-select"
                  value={options.chapterCode}
                  onChange={(e) =>
                    setOptions((prev) => ({ ...prev, chapterCode: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-md border border-[#CFC7B5] bg-[#FBF9F5] px-3 py-2 text-sm text-[#1C1917] focus:border-[#14532D] focus:outline-none"
                >
                  {CHAPTER_SUMMARIES.map((ch) => (
                    <option key={ch.code} value={ch.code}>
                      {ch.code} — {ch.title} (Hal. {ch.startPage}–{ch.endPage})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </section>

          {/* Paper Size */}
          <section>
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              2. Ukuran Kertas Dokumen
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {(
                [
                  { id: 'A5', size: '148 × 210 mm', desc: 'Standar buku panduan' },
                  { id: 'B5', size: '176 × 250 mm', desc: 'Buku edukasi bergambar' },
                  { id: 'A4', size: '210 × 297 mm', desc: 'Format draf review' },
                ] as { id: PaperSize; size: string; desc: string }[]
              ).map((p) => {
                const active = options.paperSize === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setOptions((prev) => ({ ...prev, paperSize: p.id }))}
                    className={`cursor-pointer rounded-sm border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#14532D] bg-[#E9F2EC]'
                        : 'border-[#DDD6C7] bg-[#FBF9F5] hover:bg-[#F5F1E8]'
                    }`}
                  >
                    <p
                      className={`font-display text-base font-semibold ${
                        active ? 'text-[#14532D]' : 'text-[#1C1917]'
                      }`}
                    >
                      {p.id}
                    </p>
                    <p className="tabular-nums text-[11.5px] font-medium text-[#57534E]">
                      {p.size}
                    </p>
                    <p className="mt-0.5 text-xs text-[#78716C]">{p.desc}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Included Elements */}
          <section>
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              3. Elemen yang Disematkan
            </h2>
            <div className="mt-3 divide-y divide-[#E5DEC9] rounded-sm border border-[#DDD6C7] bg-[#FBF9F5]">
              {(
                [
                  {
                    key: 'includeIllustrations',
                    title: 'Ilustrasi Buku Anak & Foto Dokumenter',
                    desc: 'Menyematkan 22 ilustrasi cat air ceria & foto hidup di hampir seluruh 120 halaman.',
                  },
                  {
                    key: 'includeDiagrams',
                    title: 'Diagram & Infografis Vektor (PNG)',
                    desc: 'Menyematkan 10 diagram zona ekologi, struktur adat, siklus, dan kalender.',
                  },
                  {
                    key: 'includeQrCodes',
                    title: 'Kode QR Interaktif “Sasi Interaktif”',
                    desc: 'Menyematkan kotak pindai QR di dalam berkas Word.',
                  },
                  {
                    key: 'includeWorksheets',
                    title: 'Lembar Kerja Siswa & Refleksi',
                    desc: 'Menyertakan kotak isian LKPD, diskusi kelompok, dan refleksi bab.',
                  },
                ] as const
              ).map((item) => (
                <label
                  key={item.key}
                  className="flex cursor-pointer items-start justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-[#F5F1E8]/60"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1C1917]">{item.title}</p>
                    <p className="text-xs text-[#57534E]">{item.desc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={options[item.key]}
                    onChange={(e) =>
                      setOptions((prev) => ({ ...prev, [item.key]: e.target.checked }))
                    }
                    className="mt-1 h-4 w-4 accent-[#14532D]"
                  />
                </label>
              ))}
            </div>
          </section>

          {/* Action & progress */}
          <div className="rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#57534E]">Ringkasan Unduhan</p>
                <p className="font-display tabular-nums text-lg font-semibold text-[#1C1917]">
                  {selectedPageCount} Halaman · Kertas {options.paperSize} · Microsoft Word
                </p>
              </div>
              <button
                type="button"
                onClick={handleExport}
                disabled={exporting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#14532D] px-6 py-3 text-sm font-semibold text-[#FBF9F5] transition-colors hover:bg-[#196336] disabled:cursor-wait disabled:opacity-70"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{exporting ? 'Menyusun .docx...' : 'Buat & Unduh .docx'}</span>
              </button>
            </div>

            {exporting && (
              <div className="mt-4">
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#DDD6C7]">
                  <div
                    className="h-full bg-[#14532D] transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs text-[#57534E] tabular-nums">
                  {progress}% · {stage}
                </p>
              </div>
            )}

            {lastResult && !exporting && (
              <div className="mt-4 flex items-start gap-2.5 rounded-sm border border-[#C4DACB] bg-[#E9F2EC] p-3 text-xs text-[#14532D]">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Berkas Word berhasil diunduh!</p>
                  <p className="mt-0.5 break-all text-[#292524]">
                    {lastResult.filename} ({lastResult.pageCount} halaman).
                  </p>
                </div>
              </div>
            )}

            {errorMsg && (
              <p className="mt-3 text-xs font-medium text-[#9A3412]">{errorMsg}</p>
            )}
          </div>
        </div>

        {/* Right: Print spec & blueprint summary */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-2xl border-2 border-[#5EEAD4] bg-[#F0FDFA] p-5">
            <h3 className="font-display text-base font-bold text-[#134E4A]">
              Rekomendasi Cetak Buku Anak (Tebal &amp; Awet)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#115E59]">
              Saat membawa file Word penuh warna ini ke percetakan, gunakan spesifikasi berikut agar buku aman dan tidak mudah robek di tangan anak:
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#1C1917]">
              <li className="rounded-xl bg-white/85 px-3 py-2">
                <strong className="text-[#0F766E]">Kertas:</strong> {BOARDBOOK_PRINT_SPEC.paper}
              </li>
              <li className="rounded-xl bg-white/85 px-3 py-2">
                <strong className="text-[#0F766E]">Laminasi:</strong> {BOARDBOOK_PRINT_SPEC.lamination}
              </li>
              <li className="rounded-xl bg-white/85 px-3 py-2">
                <strong className="text-[#0F766E]">Jilid:</strong> {BOARDBOOK_PRINT_SPEC.binding}
              </li>
              <li className="rounded-xl bg-white/85 px-3 py-2">
                <strong className="text-[#0F766E]">Sudut Aman:</strong> {BOARDBOOK_PRINT_SPEC.corners}
              </li>
            </ul>
          </div>

          <div className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-5">
            <div className="flex items-center gap-2 border-b border-[#E5DEC9] pb-3">
              <FileText className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-[#1C1917]">
                Rincian Struktur {BOOK_PAGES.length} Halaman
              </h3>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
              {BOOK_METADATA.fullTitle} disusun penuh warna lengkap dengan komentar paragraf menarik
              untuk anak serta pemisah halaman eksplisit agar rapi saat dicetak.
            </p>
            <ul className="mt-4 divide-y divide-[#ECE6DA] text-xs">
              {CHAPTER_SUMMARIES.map((ch) => (
                <li key={ch.code} className="flex items-baseline justify-between gap-3 py-2">
                  <button
                    type="button"
                    onClick={() => onOpenPage(ch.startPage)}
                    className="min-w-0 flex-1 cursor-pointer truncate text-left text-[#292524] hover:text-[#14532D]"
                  >
                    <span className="mr-1.5 font-semibold text-[#14532D]">{ch.code}</span>
                    {ch.title}
                  </button>
                  <span className="tabular-nums shrink-0 text-[#78716C]">
                    Hal. {ch.startPage}–{ch.endPage}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
};
