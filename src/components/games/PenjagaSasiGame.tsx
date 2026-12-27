import React, { useState } from 'react';
import { RotateCcw, ShieldCheck, Volume2, VolumeX, Award } from 'lucide-react';
import { ILLUSTRATIONS } from '../../data/assets';
import { PENJAGA_SCENARIOS, type DecisionOption } from '../../data/gameData';
import type { IllustrationId } from '../../types/book';
import { playChime } from '../../utils/sound';

const SCENARIO_VISUALS: IllustrationId[] = [
  'photo-clove',
  'photo-coral',
  'photo-river',
  'photo-baileo',
  'photo-tahuri',
  'photo-canoe',
  'ceremony',
  'fiqh',
];

type Phase = 'TITLE' | 'PLAYING' | 'FEEDBACK' | 'END';

interface Meters {
  darat: number;
  laut: number;
  sungai: number;
  sosial: number;
}

const INITIAL_METERS: Meters = { darat: 60, laut: 60, sungai: 60, sosial: 60 };
const BEST_KEY = 'sasi_penjaga_best_score_v1';

const clamp = (v: number) => Math.max(0, Math.min(100, v));

const meterStatus = (val: number) => {
  if (val >= 75) return 'Lestari';
  if (val >= 50) return 'Seimbang';
  if (val >= 30) return 'Rentan';
  return 'Kritis';
};

export const PenjagaSasiGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [phase, setPhase] = useState<Phase>('TITLE');
  const [idx, setIdx] = useState(0);
  const [meters, setMeters] = useState<Meters>(INITIAL_METERS);
  const [lastOption, setLastOption] = useState<DecisionOption | null>(null);
  const [wiseCount, setWiseCount] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = localStorage.getItem(BEST_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });

  const scenario = PENJAGA_SCENARIOS[idx];
  const avgScore = Math.round((meters.darat + meters.laut + meters.sungai + meters.sosial) / 4);

  const startGame = () => {
    if (soundOn) playChime('click');
    setIdx(0);
    setMeters(INITIAL_METERS);
    setLastOption(null);
    setWiseCount(0);
    setPhase('PLAYING');
  };

  const handleChoose = (opt: DecisionOption) => {
    const next: Meters = {
      darat: clamp(meters.darat + opt.effects.darat),
      laut: clamp(meters.laut + opt.effects.laut),
      sungai: clamp(meters.sungai + opt.effects.sungai),
      sosial: clamp(meters.sosial + opt.effects.sosial),
    };
    setMeters(next);
    setLastOption(opt);
    if (opt.isWise) {
      setWiseCount((c) => c + 1);
      if (soundOn) playChime('good');
    } else {
      if (soundOn) playChime('warn');
    }
    setPhase('FEEDBACK');
  };

  const handleNext = () => {
    if (idx + 1 >= PENJAGA_SCENARIOS.length) {
      const finalAvg = Math.round((meters.darat + meters.laut + meters.sungai + meters.sosial) / 4);
      if (finalAvg > bestScore) {
        setBestScore(finalAvg);
        localStorage.setItem(BEST_KEY, String(finalAvg));
      }
      if (soundOn) playChime('victory');
      setPhase('END');
    } else {
      if (soundOn) playChime('click');
      setIdx((i) => i + 1);
      setPhase('PLAYING');
    }
  };

  const titleEarned =
    avgScore >= 85
      ? 'Raja & Kewang Teladan'
      : avgScore >= 65
      ? 'Sahabat Ekologi Negeri Iha'
      : 'Pelajar Sasi Pemula';

  return (
    <div className="mx-auto max-w-[860px]">
      {/* Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer text-xs font-semibold text-[#57534E] hover:text-[#1C1917]"
        >
          ← Kembali ke Daftar Game
        </button>
        <div className="flex items-center gap-4 text-xs text-[#57534E]">
          <span className="tabular-nums">Rekor Terbaik: {bestScore}/100</span>
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#CFC7B5] bg-[#FBF9F5] px-2.5 py-1 text-xs text-[#1C1917]"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundOn ? 'Suara Aktif' : 'Bisu'}</span>
          </button>
        </div>
      </div>

      {/* Live 4-Meter HUD */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            { key: 'darat', label: 'Ekologi Darat', color: '#14532D' },
            { key: 'laut', label: 'Ekologi Laut', color: '#1E3A5F' },
            { key: 'sungai', label: 'Air & Sungai', color: '#1B6B73' },
            { key: 'sosial', label: 'Harmoni Warga', color: '#78350F' },
          ] as const
        ).map((m) => {
          const val = meters[m.key];
          return (
            <div key={m.key} className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-3">
              <div className="flex items-baseline justify-between gap-2 text-[11px]">
                <span className="font-semibold text-[#1C1917]">{m.label}</span>
                <span className="tabular-nums font-bold" style={{ color: m.color }}>
                  {val}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#ECE6DA]">
                <div
                  className="h-full transition-all duration-300"
                  style={{ width: `${val}%`, backgroundColor: m.color }}
                />
              </div>
              <p className="mt-1 text-[10.5px] text-[#78716C]">Status: {meterStatus(val)}</p>
            </div>
          );
        })}
      </div>

      {/* Game Stage */}
      {phase === 'TITLE' && (
        <div className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-8 text-center">
          <p className="text-xs font-semibold tracking-wide text-[#78350F]">
            Simulasi Keputusan Adat · 8 Musim
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#1C1917]">
            Penjaga Sasi: Musyawarah Negeri Iha
          </h2>
          <p className="book-prose mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-[#44403C]">
            Berperanlah bersama Raja, Saniri Negeri, Kewang, dan Marinyo selama 8 musim. Setiap
            keputusanmu memengaruhi kesehatan kebun rempah, terumbu karang, sungai sagu, dan
            kerukunan masyarakat.
          </p>
          <button
            type="button"
            onClick={startGame}
            className="mt-6 cursor-pointer rounded-md bg-[#14532D] px-7 py-3 text-sm font-semibold text-[#FBF9F5] hover:bg-[#196336]"
          >
            Mulai Musyawarah
          </button>
        </div>
      )}

      {phase === 'PLAYING' && scenario && (
        <div key={idx} className="overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] anim-entity-in">
          {/* Vivid scenario visual banner */}
          <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#ECE6DA]">
            <img
              src={ILLUSTRATIONS[SCENARIO_VISUALS[idx % SCENARIO_VISUALS.length]].src}
              alt={scenario.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-transparent" />
            <div className="absolute bottom-3 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-[#FBF9F5]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#FCD34D]">
                  {scenario.season} • Peristiwa {idx + 1}/{PENJAGA_SCENARIOS.length}
                </p>
                <p className="text-xs font-medium opacity-95">{scenario.roleSpeaker}</p>
              </div>
              {/* 8-season timeline indicator */}
              <div className="flex items-center gap-1.5" aria-label="Kemajuan musim">
                {PENJAGA_SCENARIOS.map((_, sIdx) => (
                  <span
                    key={sIdx}
                    className={`h-2 transition-all ${
                      sIdx < idx
                        ? 'w-2 bg-[#4ADE80]'
                        : sIdx === idx
                        ? 'w-5 bg-[#FCD34D]'
                        : 'w-2 bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
              {scenario.title}
            </h3>
            <p className="book-prose mt-3 text-[15px] leading-relaxed text-[#292524]">
              {scenario.situation}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {scenario.options.map((opt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleChoose(opt)}
                  className="cursor-pointer rounded-sm border border-[#CFC7B5] bg-[#F5F1E8] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#14532D] hover:bg-[#E9F2EC]"
                >
                  <p className="text-[11px] font-semibold text-[#57534E]">Pilihan {i + 1}</p>
                  <p className="font-display mt-1 text-base font-semibold text-[#1C1917]">
                    {opt.label}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {phase === 'FEEDBACK' && lastOption && (
        <div className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-6 md:p-8 anim-entity-in">
          <p
            className={`text-xs font-semibold ${
              lastOption.isWise ? 'text-[#14532D]' : 'text-[#9A3412]'
            }`}
          >
            {lastOption.isWise ? 'Keputusan Bijaksana & Lestari' : 'Perlu Pertimbangan Ekologis'}
          </p>
          <h3 className="font-display mt-1 text-2xl font-semibold text-[#1C1917]">
            Dampak bagi Negeri Iha
          </h3>
          <p className="book-prose mt-3 text-[14.5px] leading-relaxed text-[#292524]">
            {lastOption.feedback}
          </p>

          <div className="mt-4 flex flex-wrap gap-3 text-xs tabular-nums">
            {(
              [
                ['Darat', lastOption.effects.darat],
                ['Laut', lastOption.effects.laut],
                ['Sungai', lastOption.effects.sungai],
                ['Warga', lastOption.effects.sosial],
              ] as const
            )
              .filter(([, val]) => val !== 0)
              .map(([lbl, val]) => (
                <span
                  key={lbl}
                  className={`rounded border px-2.5 py-1 font-semibold ${
                    val > 0
                      ? 'border-[#C4DACB] bg-[#E9F2EC] text-[#14532D]'
                      : 'border-[#E6C5B8] bg-[#FBF1EC] text-[#9A3412]'
                  }`}
                >
                  {lbl}: {val > 0 ? `+${val}` : val}
                </span>
              ))}
          </div>

          <div className="mt-5 rounded-sm border border-[#E0CEB9] bg-[#F7EFE6] p-4">
            <p className="text-[11px] font-semibold text-[#78350F]">Hikmah Sasi &amp; Fiqh al-Bi’ah</p>
            <p className="book-prose mt-1 text-[13.5px] italic text-[#292524]">
              {lastOption.hikmah}
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="cursor-pointer rounded-md bg-[#14532D] px-6 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#196336]"
            >
              {idx + 1 >= PENJAGA_SCENARIOS.length ? 'Lihat Hasil Akhir' : 'Lanjut ke Musim Berikutnya'}
            </button>
          </div>
        </div>
      )}

      {phase === 'END' && (
        <div className="rounded-sm border-2 border-[#78350F]/40 bg-[#FBF9F5] p-3 anim-entity-in">
          <div className="border border-[#DDD6C7] bg-[#F7F3EA] p-7 sm:p-10 text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#14532D] text-[#FCD34D]">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#78350F]">
              Piagam Penghargaan Adat • Negeri Iha
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-bold text-[#1C1917]">
              {titleEarned}
            </h2>
            <p className="tabular-nums mt-3 inline-flex items-center gap-1.5 text-base font-semibold text-[#14532D]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Skor Keseimbangan Akhir: {avgScore} / 100
            </p>
            <p className="book-prose mx-auto mt-3 max-w-md text-[14px] text-[#44403C]">
              Diberikan atas keberhasilan mengambil{' '}
              <strong className="text-[#1C1917]">{wiseCount}</strong> dari{' '}
              {PENJAGA_SCENARIOS.length} keputusan yang selaras dengan kelestarian ekosistem darat,
              laut, sungai, serta musyawarah adat Negeri Iha.
            </p>

            <div className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2 text-xs">
              {(
                [
                  ['Darat', meters.darat, '#14532D'],
                  ['Laut', meters.laut, '#1E3A5F'],
                  ['Sungai', meters.sungai, '#1B6B73'],
                  ['Warga', meters.sosial, '#78350F'],
                ] as const
              ).map(([lbl, val, color]) => (
                <div key={lbl} className="border border-[#DDD6C7] bg-[#FBF9F5] py-2 px-1">
                  <p className="font-display text-lg font-bold tabular-nums" style={{ color }}>
                    {val}
                  </p>
                  <p className="text-[10.5px] text-[#57534E]">{lbl}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={startGame}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#14532D] px-6 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#196336]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Main Lagi</span>
              </button>
              <button
                type="button"
                onClick={onBack}
                className="cursor-pointer rounded-md border border-[#CFC7B5] bg-[#FBF9F5] px-5 py-2.5 text-xs font-semibold text-[#1C1917] hover:bg-[#ECE6DA]"
              >
                Pilih Game Lain
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
