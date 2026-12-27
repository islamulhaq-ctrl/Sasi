import React, { useState } from 'react';
import { Award, BookOpen, Compass, ShieldCheck } from 'lucide-react';
import { ILLUSTRATIONS } from '../data/assets';
import { KuisSasiGame } from './games/KuisSasiGame';
import { PatroliKewangGame } from './games/PatroliKewangGame';
import { PenjagaSasiGame } from './games/PenjagaSasiGame';

type ActiveGame = 'hub' | 'penjaga' | 'patroli' | 'kuis';

interface GameHubViewProps {
  onOpenBookPage: (pageNumber: number) => void;
}

export const GameHubView: React.FC<GameHubViewProps> = ({ onOpenBookPage }) => {
  const [active, setActive] = useState<ActiveGame>('hub');

  const penjagaBest =
    typeof window !== 'undefined' ? localStorage.getItem('sasi_penjaga_best_score_v1') || '0' : '0';
  const patroliBest =
    typeof window !== 'undefined' ? localStorage.getItem('sasi_patroli_best_score_v1') || '0' : '0';
  const kuisBest =
    typeof window !== 'undefined' ? localStorage.getItem('sasi_kuis_best_score_v1') || '0' : '0';

  if (active === 'penjaga') {
    return (
      <main className="mx-auto max-w-[1200px] px-5 pb-20 pt-8 md:px-8">
        <PenjagaSasiGame onBack={() => setActive('hub')} />
      </main>
    );
  }

  if (active === 'patroli') {
    return (
      <main className="mx-auto max-w-[1200px] px-5 pb-20 pt-8 md:px-8">
        <PatroliKewangGame onBack={() => setActive('hub')} />
      </main>
    );
  }

  if (active === 'kuis') {
    return (
      <main className="mx-auto max-w-[1200px] px-5 pb-20 pt-8 md:px-8">
        <KuisSasiGame onBack={() => setActive('hub')} onOpenBookPage={onOpenBookPage} />
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1200px] px-5 pb-20 pt-10 md:px-8">
      <header className="border-b border-[#DDD6C7] pb-6">
        <p className="text-xs font-medium text-[#57534E]">
          Arena Belajar Bermain · Rekor Tersimpan Otomatis
        </p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-[#1C1917] md:text-4xl">
          Game Edukasi Sasi Negeri Iha
        </h1>
        <p className="book-prose mt-2 max-w-2xl text-[15px] text-[#57534E]">
          Tiga permainan interaktif yang dirancang untuk pelajar, guru, dan generasi muda agar
          memahami ritme tutup–buka sasi, peran Kewang, musyawarah Saniri Negeri, serta nilai{' '}
          <span className="italic">Fiqh al-Bi’ah</span> secara menyenangkan.
        </p>
      </header>

      <section className="mt-8 grid gap-7 md:grid-cols-3">
        {/* Game 1: Patroli Kewang */}
        <article className="flex flex-col overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#FBF9F5]">
          <div className="aspect-[4/3] overflow-hidden bg-[#E9F2EC]">
            <img
              src={ILLUSTRATIONS.laut.src}
              alt="Ilustrasi Patroli Kewang"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#14532D]">
              <span className="inline-flex items-center gap-1">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Game Aksi · 60 Detik
              </span>
              <span className="tabular-nums text-[#57534E]">Rekor: {patroliBest}</span>
            </div>
            <h2 className="font-display mt-2 text-xl font-semibold text-[#1C1917]">
              Patroli Kewang
            </h2>
            <p className="book-prose mt-1.5 flex-1 text-[13.5px] leading-relaxed text-[#44403C]">
              Pasang tanda janur pada buah dan kerang muda saat <strong>TUTUP SASI</strong>, bersihkan
              sampah plastik, lalu panen hanya hasil matang saat <strong>BUKA SASI</strong>.
            </p>
            <button
              type="button"
              onClick={() => setActive('patroli')}
              className="mt-5 w-full cursor-pointer rounded-md bg-[#14532D] px-4 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#196336]"
            >
              Main Patroli Kewang
            </button>
          </div>
        </article>

        {/* Game 2: Penjaga Sasi */}
        <article className="flex flex-col overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#FBF9F5]">
          <div className="aspect-[4/3] overflow-hidden bg-[#F7EFE6]">
            <img
              src={ILLUSTRATIONS.ceremony.src}
              alt="Ilustrasi Penjaga Sasi"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#78350F]">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Simulasi Adat · 8 Musim
              </span>
              <span className="tabular-nums text-[#57534E]">Rekor: {penjagaBest}/100</span>
            </div>
            <h2 className="font-display mt-2 text-xl font-semibold text-[#1C1917]">
              Penjaga Sasi
            </h2>
            <p className="book-prose mt-1.5 flex-1 text-[13.5px] leading-relaxed text-[#44403C]">
              Pimpin musyawarah bersama Raja &amp; Saniri Negeri. Jaga keseimbangan ekologi darat,
              laut, sungai, serta kerukunan warga melalui 8 dilema nyata.
            </p>
            <button
              type="button"
              onClick={() => setActive('penjaga')}
              className="mt-5 w-full cursor-pointer rounded-md bg-[#78350F] px-4 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#8E4114]"
            >
              Main Penjaga Sasi
            </button>
          </div>
        </article>

        {/* Game 3: Kuis Cerdas */}
        <article className="flex flex-col overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#FBF9F5]">
          <div className="aspect-[4/3] overflow-hidden bg-[#EAF0F6]">
            <img
              src={ILLUSTRATIONS.fiqh.src}
              alt="Ilustrasi Kuis Cerdas Sasi"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#1E3A5F]">
              <span className="inline-flex items-center gap-1">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Kuis Cepat · 12 Soal
              </span>
              <span className="tabular-nums text-[#57534E]">Rekor: {kuisBest}/12</span>
            </div>
            <h2 className="font-display mt-2 text-xl font-semibold text-[#1C1917]">
              Kuis Cerdas Sasi
            </h2>
            <p className="book-prose mt-1.5 flex-1 text-[13.5px] leading-relaxed text-[#44403C]">
              Uji pengetahuanmu mengenai tradisi sasi Negeri Iha dan <em>Fiqh al-Bi’ah</em>. Setiap
              pembahasan langsung terhubung ke halaman buku panduan.
            </p>
            <button
              type="button"
              onClick={() => setActive('kuis')}
              className="mt-5 w-full cursor-pointer rounded-md bg-[#1E3A5F] px-4 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#274B78]"
            >
              Mulai Kuis Cerdas
            </button>
          </div>
        </article>
      </section>

      {/* Educator note */}
      <div className="mt-10 flex items-start gap-3 rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-5 text-xs text-[#44403C]">
        <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
        <p className="book-prose leading-relaxed">
          <strong className="font-sans font-semibold text-[#1C1917]">Saran untuk Guru:</strong>{' '}
          Gunakan <em>Penjaga Sasi</em> secara klasikal dengan proyektor agar siswa berdiskusi
          sebelum memilih keputusan musyawarah, lalu tutup pelajaran dengan <em>Patroli Kewang</em>{' '}
          atau <em>Kuis Cerdas Sasi</em>.
        </p>
      </div>
    </main>
  );
};
