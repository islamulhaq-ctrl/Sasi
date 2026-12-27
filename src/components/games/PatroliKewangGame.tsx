import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX, Flame } from 'lucide-react';
import { playChime, playTahuriCall } from '../../utils/sound';

type GamePhase = 'TITLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
type SasiMode = 'TUTUP' | 'BUKA';
type Difficulty = 'santai' | 'normal';

type EntityKind =
  | 'pala_young'
  | 'pala_ripe'
  | 'lola_young'
  | 'lola_ripe'
  | 'kelapa_young'
  | 'kelapa_ripe'
  | 'trash'
  | 'poacher';

interface BoardSlot {
  id: number;
  zone: 'darat' | 'sungai' | 'laut';
  entity: EntityKind | null;
  hasJanur: boolean;
  ttl: number; // ticks remaining
  spawnKey: number;
  shakeKey?: number;
  popText?: { text: string; good: boolean; key: number };
}

const BEST_KEY = 'sasi_patroli_best_score_v1';
const TOTAL_SECONDS = 60;

function createInitialSlots(): BoardSlot[] {
  return Array.from({ length: 12 }, (_, i) => ({
    id: i,
    zone: i < 4 ? 'darat' : i < 8 ? 'sungai' : 'laut',
    entity: null,
    hasJanur: false,
    ttl: 0,
    spawnKey: 0,
  }));
}

function EntityArtwork({ kind, hasJanur }: { kind: EntityKind; hasJanur: boolean }) {
  return (
    <div className="relative flex flex-col items-center justify-center">
      {hasJanur && (
        <span className="absolute -right-1 -top-2 rounded bg-[#D7DFA6] px-1.5 py-0.5 text-[9px] font-bold text-[#3D4C19] border border-[#7C8E46]">
          Janur
        </span>
      )}
      {kind === 'pala_young' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <path d="M32 10 L32 22" stroke="#5C4033" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 14 Q46 10 48 22 Q36 22 32 14" fill="#4E8B57" />
          <circle cx="32" cy="38" r="16" fill="#90B77D" stroke="#426B3F" strokeWidth="2" />
          <text x="32" y="42" textAnchor="middle" fontSize="9" fill="#1C3D1A" fontWeight="700">
            MUDA
          </text>
        </svg>
      )}
      {kind === 'pala_ripe' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <path d="M32 8 L32 20" stroke="#5C4033" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 12 Q46 8 48 20 Q36 20 32 12" fill="#2D6A4F" />
          <circle cx="32" cy="38" r="17" fill="#E6B95C" stroke="#8C5A1E" strokeWidth="2" />
          <ellipse cx="32" cy="39" rx="7" ry="10" fill="#B91C1C" />
          <ellipse cx="32" cy="39" rx="4" ry="7" fill="#451A03" />
        </svg>
      )}
      {kind === 'lola_young' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <polygon points="32,16 50,48 14,48" fill="#A8C5D6" stroke="#1E3A5F" strokeWidth="2" />
          <line x1="23" y1="32" x2="41" y2="32" stroke="#1E3A5F" strokeWidth="1.5" />
          <text x="32" y="45" textAnchor="middle" fontSize="8" fill="#1E3A5F" fontWeight="700">
            KECIL
          </text>
        </svg>
      )}
      {kind === 'lola_ripe' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <polygon points="32,10 54,50 10,50" fill="#F1E7D5" stroke="#78350F" strokeWidth="2.5" />
          <path d="M18 38 L46 38 M23 27 L41 27" stroke="#B91C1C" strokeWidth="3" />
          <circle cx="32" cy="45" r="3.5" fill="#1E3A5F" />
        </svg>
      )}
      {kind === 'kelapa_young' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <path d="M32 10 L32 18" stroke="#4D7C0F" strokeWidth="3" />
          <ellipse cx="32" cy="36" rx="15" ry="17" fill="#84A98C" stroke="#2D6A4F" strokeWidth="2" />
          <text x="32" y="40" textAnchor="middle" fontSize="9" fill="#14532D" fontWeight="700">
            MUDA
          </text>
        </svg>
      )}
      {kind === 'kelapa_ripe' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <path d="M32 9 L32 17" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="32" cy="36" rx="16" ry="18" fill="#9A5B25" stroke="#451A03" strokeWidth="2" />
          <path d="M24 26 Q32 40 26 48 M40 26 Q32 40 38 48" stroke="#6F3E16" strokeWidth="1.5" fill="none" />
        </svg>
      )}
      {kind === 'trash' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <rect x="24" y="10" width="16" height="6" rx="2" fill="#475569" />
          <path d="M22 18 L42 18 L46 30 L42 52 L22 52 L18 30 Z" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
          <line x1="23" y1="32" x2="41" y2="32" stroke="#94A3B8" strokeWidth="2" />
          <text x="32" y="46" textAnchor="middle" fontSize="7.5" fill="#9A3412" fontWeight="700">
            SAMPAH
          </text>
        </svg>
      )}
      {kind === 'poacher' && (
        <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
          <circle cx="32" cy="32" r="21" fill="#FBF1EC" stroke="#9A3412" strokeWidth="2.5" />
          <path d="M32 18 L32 36" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="45" r="2.8" fill="#9A3412" />
        </svg>
      )}
    </div>
  );
}

const ENTITY_LABELS: Record<EntityKind, string> = {
  pala_young: 'Pala Muda',
  pala_ripe: 'Pala Matang',
  lola_young: 'Lola Kecil',
  lola_ripe: 'Lola Dewasa',
  kelapa_young: 'Kelapa Muda',
  kelapa_ripe: 'Kelapa Tua',
  trash: 'Sampah Plastik',
  poacher: 'Pelanggar Sasi',
};

export const PatroliKewangGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [phase, setPhase] = useState<GamePhase>('TITLE');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [slots, setSlots] = useState<BoardSlot[]>(() => createInitialSlots());
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [lives, setLives] = useState(3);
  const [sasiMode, setSasiMode] = useState<SasiMode>('TUTUP');
  const [soundOn, setSoundOn] = useState(true);
  const [cleanedCount, setCleanedCount] = useState(0);
  const [harvestedCount, setHarvestedCount] = useState(0);
  const [protectedCount, setProtectedCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [seasonFlash, setSeasonFlash] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = localStorage.getItem(BEST_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });

  const popCounter = useRef(0);
  const spawnCounter = useRef(0);

  const finishGame = useCallback(
    (finalScore: number) => {
      setPhase('GAME_OVER');
      setBestScore((prev) => {
        if (finalScore > prev) {
          localStorage.setItem(BEST_KEY, String(finalScore));
          return finalScore;
        }
        return prev;
      });
      if (soundOn) playChime('victory');
    },
    [soundOn]
  );

  const startGame = () => {
    if (soundOn) playChime('click');
    setSlots(createInitialSlots());
    setScore(0);
    setTimeLeft(TOTAL_SECONDS);
    setLives(3);
    setSasiMode('TUTUP');
    setCleanedCount(0);
    setHarvestedCount(0);
    setProtectedCount(0);
    setStreak(0);
    setMaxStreak(0);
    setSeasonFlash(0);
    setPhase('PLAYING');
  };

  // Timer & season cycle (flips every 15s between TUTUP and BUKA SASI)
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          return 0;
        }
        const elapsed = TOTAL_SECONDS - next;
        const nextMode: SasiMode = Math.floor(elapsed / 15) % 2 === 0 ? 'TUTUP' : 'BUKA';
        setSasiMode((cur) => {
          if (cur !== nextMode) {
            setSeasonFlash((f) => f + 1);
            if (soundOn) {
              playTahuriCall();
            }
          }
          return nextMode;
        });
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase, soundOn]);

  // End game when timer hits 0 or lives hit 0
  useEffect(() => {
    if (phase === 'PLAYING' && (timeLeft <= 0 || lives <= 0)) {
      finishGame(score);
    }
  }, [timeLeft, lives, phase, score, finishGame]);

  // Spawner tick
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const spawnMs = difficulty === 'santai' ? 1150 : 820;

    const interval = window.setInterval(() => {
      setSlots((prev) => {
        const next = prev.map((s) => {
          if (!s.entity) return s;
          const nextTtl = s.ttl - 1;
          if (nextTtl <= 0) {
            return { ...s, entity: null, hasJanur: false, ttl: 0 };
          }
          return { ...s, ttl: nextTtl };
        });

        const emptyIndices = next.map((s, i) => (s.entity === null ? i : -1)).filter((i) => i >= 0);
        if (emptyIndices.length > 0) {
          const targetIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
          const slot = next[targetIdx];
          const r = Math.random();
          let entity: EntityKind;

          if (r < 0.22) {
            entity = 'trash';
          } else if (r < 0.38 && sasiMode === 'TUTUP') {
            entity = 'poacher';
          } else if (slot.zone === 'darat') {
            entity = sasiMode === 'BUKA' && Math.random() < 0.65 ? 'pala_ripe' : 'pala_young';
          } else if (slot.zone === 'sungai') {
            entity = sasiMode === 'BUKA' && Math.random() < 0.65 ? 'kelapa_ripe' : 'kelapa_young';
          } else {
            entity = sasiMode === 'BUKA' && Math.random() < 0.65 ? 'lola_ripe' : 'lola_young';
          }

          spawnCounter.current += 1;
          next[targetIdx] = {
            ...slot,
            entity,
            hasJanur: false,
            ttl: difficulty === 'santai' ? 5 : 4,
            spawnKey: spawnCounter.current,
          };
        }

        return next;
      });
    }, spawnMs);

    return () => window.clearInterval(interval);
  }, [phase, difficulty, sasiMode]);

  const handleSlotTap = (slotId: number) => {
    if (phase !== 'PLAYING') return;
    const slot = slots[slotId];
    if (!slot || !slot.entity) return;

    const kind = slot.entity;
    const isYoung = kind === 'pala_young' || kind === 'lola_young' || kind === 'kelapa_young';
    const isRipe = kind === 'pala_ripe' || kind === 'lola_ripe' || kind === 'kelapa_ripe';

    let delta = 0;
    let label = '';
    let good = true;
    let clearEntity = true;
    let addJanur = false;
    let loseLife = false;

    if (kind === 'trash') {
      delta = 15;
      label = '+15 Bersih!';
      good = true;
      setCleanedCount((c) => c + 1);
      if (soundOn) playChime('good');
    } else if (kind === 'poacher') {
      delta = 25;
      label = '+25 Tegur!';
      good = true;
      setProtectedCount((c) => c + 1);
      if (soundOn) playChime('good');
    } else if (sasiMode === 'TUTUP') {
      if (isYoung) {
        if (!slot.hasJanur) {
          delta = 20;
          label = '+20 Pasang Sasi';
          good = true;
          clearEntity = false;
          addJanur = true;
          setProtectedCount((c) => c + 1);
          if (soundOn) playChime('good');
        } else {
          return;
        }
      } else {
        // Ripe during TUTUP: remind patience -> small bonus for marking janur
        delta = 10;
        label = '+10 Tunggu Buka';
        good = true;
        clearEntity = false;
        addJanur = true;
        if (soundOn) playChime('click');
      }
    } else {
      // BUKA SASI mode
      if (isRipe) {
        delta = 25;
        label = '+25 Panen!';
        good = true;
        setHarvestedCount((c) => c + 1);
        if (soundOn) playChime('harvest');
      } else {
        delta = -10;
        label = '-10 Masih Muda!';
        good = false;
        loseLife = true;
        if (soundOn) playChime('warn');
      }
    }

    const nextStreak = good ? streak + 1 : 0;
    const multiplier = nextStreak >= 8 ? 3 : nextStreak >= 4 ? 2 : 1;
    const finalDelta = delta > 0 ? delta * multiplier : delta;
    if (good) {
      setStreak(nextStreak);
      setMaxStreak((ms) => Math.max(ms, nextStreak));
    } else {
      setStreak(0);
    }

    const displayLabel =
      delta > 0 && multiplier > 1 ? `${label} (x${multiplier})` : label;

    popCounter.current += 1;
    const popKey = popCounter.current;

    setScore((s) => Math.max(0, s + finalDelta));
    if (loseLife) setLives((l) => Math.max(0, l - 1));

    setSlots((prev) =>
      prev.map((s) =>
        s.id === slotId
          ? {
              ...s,
              entity: clearEntity ? null : s.entity,
              hasJanur: addJanur ? true : false,
              ttl: clearEntity ? 0 : 2,
              shakeKey: good ? s.shakeKey : popKey,
              popText: { text: displayLabel, good, key: popKey },
            }
          : s
      )
    );
  };

  return (
    <div className="mx-auto max-w-[920px]">
      {/* Header controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer text-xs font-semibold text-[#57534E] hover:text-[#1C1917]"
        >
          ← Kembali ke Daftar Game
        </button>
        <div className="flex items-center gap-3 text-xs text-[#57534E]">
          <span className="tabular-nums">Rekor: {bestScore}</span>
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#CFC7B5] bg-[#FBF9F5] px-2.5 py-1 text-xs text-[#1C1917]"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundOn ? 'Suara' : 'Bisu'}</span>
          </button>
        </div>
      </div>

      {/* HUD */}
      {phase !== 'TITLE' && (
        <div className="mb-4 grid grid-cols-2 gap-3 rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-3 sm:grid-cols-5">
          <div>
            <p className="text-[10.5px] font-medium text-[#57534E]">Status Sasi</p>
            <p
              className={`font-display text-base font-bold ${
                sasiMode === 'TUTUP' ? 'text-[#78350F]' : 'text-[#14532D]'
              }`}
            >
              {sasiMode === 'TUTUP' ? 'TUTUP SASI' : 'BUKA SASI'}
            </p>
          </div>
          <div>
            <p className="text-[10.5px] font-medium text-[#57534E]">Skor & Kombo</p>
            <div className="flex items-center gap-2">
              <p className="font-display tabular-nums text-base font-bold text-[#1C1917]">{score}</p>
              {streak >= 2 && (
                <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#B45309] anim-entity-in">
                  <Flame className="h-3 w-3" />
                  {streak >= 8 ? 'x3' : streak >= 4 ? 'x2' : `${streak}`}
                </span>
              )}
            </div>
          </div>
          <div>
            <p className="text-[10.5px] font-medium text-[#57534E]">Sisa Waktu</p>
            <p className="font-display tabular-nums text-base font-bold text-[#1E3A5F]">
              {timeLeft} dtk
            </p>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#DDD6C7]">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${(timeLeft / TOTAL_SECONDS) * 100}%`,
                  backgroundColor: timeLeft <= 10 ? '#B91C1C' : '#1E3A5F',
                }}
              />
            </div>
          </div>
          <div>
            <p className="text-[10.5px] font-medium text-[#57534E]">Kesempatan</p>
            <p className="font-display tabular-nums text-base font-bold text-[#9A3412]">
              {lives} / 3
            </p>
          </div>
          <div className="col-span-2 flex items-center justify-end gap-2 sm:col-span-1">
            {phase === 'PLAYING' ? (
              <button
                type="button"
                onClick={() => setPhase('PAUSED')}
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#CFC7B5] bg-[#FBF9F5] px-3 py-1.5 text-xs font-semibold text-[#1C1917]"
              >
                <Pause className="h-3.5 w-3.5" />
                <span>Jeda</span>
              </button>
            ) : phase === 'PAUSED' ? (
              <button
                type="button"
                onClick={() => setPhase('PLAYING')}
                className="inline-flex cursor-pointer items-center gap-1 rounded bg-[#14532D] px-3 py-1.5 text-xs font-semibold text-[#FBF9F5]"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Lanjut</span>
              </button>
            ) : null}
          </div>
        </div>
      )}

      {/* Title screen */}
      {phase === 'TITLE' && (
        <div className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-8 text-center">
          <p className="text-xs font-semibold tracking-wide text-[#14532D]">
            Game Aksi Konservasi · 60 Detik
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#1C1917]">
            Patroli Kewang: Tutup &amp; Buka Sasi
          </h2>
          <p className="book-prose mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-[#44403C]">
            Jadilah Kewang Negeri Iha selama 60 detik! Musim berganti otomatis setiap 15 detik
            antara <strong>TUTUP SASI</strong> dan <strong>BUKA SASI</strong>.
          </p>

          <div className="mx-auto mt-5 grid max-w-2xl gap-3 text-left text-xs sm:grid-cols-2">
            <div className="rounded-sm border border-[#E0CEB9] bg-[#F7EFE6] p-3.5">
              <p className="font-semibold text-[#78350F]">Saat TUTUP SASI</p>
              <p className="mt-1 text-[#44403C]">
                Ketuk <strong>buah/lola muda</strong> untuk memasang janur sasi (+20), tegur{' '}
                <strong>pelanggar sasi</strong> (+25), dan pungut <strong>sampah plastik</strong>{' '}
                (+15).
              </p>
            </div>
            <div className="rounded-sm border border-[#C4DACB] bg-[#E9F2EC] p-3.5">
              <p className="font-semibold text-[#14532D]">Saat BUKA SASI</p>
              <p className="mt-1 text-[#44403C]">
                Panen hanya <strong>pala, kelapa &amp; lola matang</strong> (+25) serta bersihkan
                sampah (+15). Jangan memetik yang masih muda (−10 &amp; −1 kesempatan)!
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {(['santai', 'normal'] as Difficulty[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDifficulty(d)}
                className={`cursor-pointer rounded px-4 py-1.5 text-xs font-semibold capitalize transition-colors ${
                  difficulty === d
                    ? 'bg-[#1E3A5F] text-[#FBF9F5]'
                    : 'border border-[#CFC7B5] bg-[#F5F1E8] text-[#44403C]'
                }`}
              >
                Level {d}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={startGame}
            className="mt-6 cursor-pointer rounded-md bg-[#14532D] px-8 py-3 text-sm font-semibold text-[#FBF9F5] hover:bg-[#196336]"
          >
            Mulai Patroli
          </button>
        </div>
      )}

      {/* Active Board */}
      {(phase === 'PLAYING' || phase === 'PAUSED') && (
        <div className="space-y-2.5">
          {/* Active instruction strip */}
          <div
            key={seasonFlash}
            className={`rounded-sm border px-4 py-2 text-center text-xs font-semibold anim-entity-in ${
              sasiMode === 'TUTUP'
                ? 'border-[#E0CEB9] bg-[#F7EFE6] text-[#78350F]'
                : 'border-[#C4DACB] bg-[#E9F2EC] text-[#14532D]'
            }`}
          >
            {sasiMode === 'TUTUP'
              ? 'TUTUP SASI: Pasang janur pada biota muda, tegur pelanggar & bersihkan sampah!'
              : 'BUKA SASI: Panen hanya yang MATANG/DEWASA & pungut sampah. Hindari yang masih muda!'}
          </div>

          <div className="relative rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-4">
            <div className="space-y-3">
              {(
                [
                  { id: 'darat', label: 'Zona Darat · Kebun Pala', bg: 'bg-[#E9F2EC]', border: 'border-[#C4DACB]' },
                  { id: 'sungai', label: 'Zona Sungai · Kelapa & Sagu', bg: 'bg-[#E6F2F3]', border: 'border-[#B9DCE0]' },
                  { id: 'laut', label: 'Zona Laut · Kerang Lola', bg: 'bg-[#EAF0F6]', border: 'border-[#C5D5E4]' },
                ] as const
              ).map((row) => {
                const rowSlots = slots.filter((s) => s.zone === row.id);
                return (
                  <div key={row.id}>
                    <p className="mb-1.5 text-[11px] font-semibold text-[#57534E]">{row.label}</p>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {rowSlots.map((slot) => (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => handleSlotTap(slot.id)}
                          disabled={phase === 'PAUSED'}
                          className={`relative flex min-h-[104px] cursor-pointer flex-col items-center justify-center rounded-sm border transition-all duration-150 active:scale-95 ${row.bg} ${row.border} hover:brightness-95 ${slot.entity ? 'shadow-sm' : ''}`}
                        >
                          {slot.entity ? (
                            <div
                              key={slot.spawnKey}
                              className="flex flex-col items-center justify-center anim-entity-in"
                            >
                              <EntityArtwork kind={slot.entity} hasJanur={slot.hasJanur} />
                              <span className="mt-1 text-[10.5px] font-semibold text-[#292524]">
                                {ENTITY_LABELS[slot.entity]}
                              </span>
                            </div>
                          ) : (
                            <span className="text-[11px] text-[#78716C]/70">Aman</span>
                          )}

                          {slot.popText && (
                            <span
                              key={slot.popText.key}
                              className={`pointer-events-none absolute top-1 rounded px-1.5 py-0.5 text-[10px] font-bold shadow-sm ${
                                slot.popText.good
                                  ? 'bg-[#14532D] text-[#FBF9F5] anim-pop-float'
                                  : 'bg-[#9A3412] text-[#FBF9F5] anim-shake'
                              }`}
                            >
                              {slot.popText.text}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {phase === 'PAUSED' && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-sm bg-[#FBF9F5]/85 backdrop-blur-[1px]">
                <p className="font-display text-2xl font-semibold text-[#1C1917]">Permainan Dijeda</p>
                <button
                  type="button"
                  onClick={() => setPhase('PLAYING')}
                  className="cursor-pointer rounded-md bg-[#14532D] px-6 py-2.5 text-xs font-semibold text-[#FBF9F5]"
                >
                  Lanjutkan Patroli
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Game Over */}
      {phase === 'GAME_OVER' && (
        <div className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-8 text-center">
          <p className="text-xs font-semibold text-[#14532D]">Laporan Patroli Selesai</p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-[#1C1917]">
            Skor Akhir: <span className="tabular-nums">{score}</span>
          </h2>
          <p className="tabular-nums mt-1 text-xs text-[#57534E]">
            Rekor Terbaik: {bestScore}
          </p>

          <div className="mx-auto mt-5 grid max-w-lg grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-3">
              <p className="font-display tabular-nums text-xl font-bold text-[#78350F]">
                {protectedCount}
              </p>
              <p className="text-[11px] text-[#57534E]">Dilindungi</p>
            </div>
            <div className="rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-3">
              <p className="font-display tabular-nums text-xl font-bold text-[#14532D]">
                {harvestedCount}
              </p>
              <p className="text-[11px] text-[#57534E]">Panen Matang</p>
            </div>
            <div className="rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-3">
              <p className="font-display tabular-nums text-xl font-bold text-[#1E3A5F]">
                {cleanedCount}
              </p>
              <p className="text-[11px] text-[#57534E]">Sampah Bersih</p>
            </div>
            <div className="rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-3">
              <p className="font-display tabular-nums text-xl font-bold text-[#B45309]">
                {maxStreak}
              </p>
              <p className="text-[11px] text-[#57534E]">Kombo Tertinggi</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={startGame}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#14532D] px-6 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#196336]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Main Lagi</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="cursor-pointer rounded-md border border-[#CFC7B5] bg-[#F5F1E8] px-5 py-2.5 text-xs font-semibold text-[#1C1917]"
            >
              Pilih Game Lain
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
