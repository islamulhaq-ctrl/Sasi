import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Camera, Pause, Play, Volume2 } from 'lucide-react';
import { ILLUSTRATIONS } from '../data/assets';
import { ARTIFACT_CARDS, ECO_ZONES, type ArtifactCard, type EcoZoneHotspot } from '../data/gameData';
import { playChime, playTahuriCall } from '../utils/sound';
import { QrCompanionCard } from './QrCompanionCard';

interface JelajahViewProps {
  onOpenBookPage: (pageNumber: number) => void;
  onGoToGames: () => void;
  onGoToAr: () => void;
}

const TITAH_LINES = [
  '“Dengarlah seluruh warga Negeri Iha, dari lereng bukit hingga tepian pantai...”',
  '“Atas hasil musyawarah Raja dan Saniri Negeri di Baileo, dengan memohon berkah Allah SWT...”',
  '“Hari ini dinyatakan TUTUP SASI pada kebun rempah, aliran sungai sagu, dan zona terumbu karang yang bertanda janur.”',
  '“Berikanlah waktu bagi alam untuk tumbuh dan berkembang biak, agar anak cucu kita menuai hasil yang lestari.”',
  '“Barang siapa menjaga amanah ini, ia menjaga kehormatan negeri. Demikian maklumat disampaikan.”',
];

const InteractiveArtifact: React.FC<{
  card: ArtifactCard;
  onOpenBookPage: (page: number) => void;
}> = ({ card, onOpenBookPage }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-4 transition-transform duration-150 ease-out"
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="aspect-[4/3] overflow-hidden rounded-sm border border-[#E5DEC9] bg-[#EFE9DC]">
        <img
          src={ILLUSTRATIONS[card.illustration].src}
          alt={card.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>
      <p className="mt-3 text-[11px] font-semibold text-[#1E3A5F]">
        {card.category} · {card.code}
      </p>
      <h4 className="font-display mt-0.5 text-base font-semibold text-[#1C1917]">{card.title}</h4>
      <p className="book-prose mt-1.5 text-[12.5px] leading-snug text-[#44403C]">{card.fact}</p>
      <p className="mt-2 border-t border-[#ECE6DA] pt-2 text-[11.5px] text-[#57534E]">
        <strong className="font-semibold text-[#14532D]">Peran Ekologi:</strong>{' '}
        {card.ecologicalRole}
      </p>
      <button
        type="button"
        onClick={() => onOpenBookPage(card.pageRef)}
        className="mt-3 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
      >
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Buka di Buku Hal. {card.pageRef}</span>
      </button>
    </div>
  );
};

export const JelajahView: React.FC<JelajahViewProps> = ({
  onOpenBookPage,
  onGoToGames,
  onGoToAr,
}) => {
  const [selectedZone, setSelectedZone] = useState<EcoZoneHotspot>(ECO_ZONES[1]);
  const [isPlayingTitah, setIsPlayingTitah] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState(-1);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopTitah = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingTitah(false);
    setActiveLineIdx(-1);
  };

  const playTitahSequence = () => {
    if (isPlayingTitah) {
      stopTitah();
      return;
    }

    setIsPlayingTitah(true);
    setActiveLineIdx(-1);
    playTahuriCall();

    // Advance lines after the 3 tahuri blows (~3.2s)
    const advance = (idx: number) => {
      if (idx >= TITAH_LINES.length) {
        setIsPlayingTitah(false);
        setActiveLineIdx(-1);
        return;
      }
      setActiveLineIdx(idx);

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(TITAH_LINES[idx].replace(/[“”]/g, ''));
        utter.lang = 'id-ID';
        utter.rate = 0.92;
        utter.pitch = 0.92;
        utter.onend = () => {
          timerRef.current = window.setTimeout(() => advance(idx + 1), 350);
        };
        utter.onerror = () => {
          timerRef.current = window.setTimeout(() => advance(idx + 1), 3600);
        };
        window.speechSynthesis.speak(utter);
      } else {
        timerRef.current = globalThis.setTimeout(() => advance(idx + 1), 3800) as unknown as number;
      }
    };

    timerRef.current = window.setTimeout(() => advance(0), 3200);
  };

  return (
    <main className="mx-auto max-w-[1200px] px-5 pb-20 pt-10 md:px-8">
      <header className="border-b border-[#DDD6C7] pb-6">
        <p className="text-xs font-medium text-[#57534E]">
          Aplikasi Pendamping Digital · Peta Zona, Audio Tahuri &amp; Kartu 3D
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-semibold text-[#1C1917] md:text-4xl">
              Jelajah Sasi Interaktif
            </h1>
            <p className="book-prose mt-2 max-w-2xl text-[15px] text-[#57534E]">
              Klik lima zona ekologi Negeri Iha dari pegunungan hingga terumbu karang, dengarkan
              simulasi gema <span className="italic">tahuri</span> dan Titah Marinyo, lalu
              inspeksi kartu artefak budaya.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onGoToAr}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#1E3A5F] px-4 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#172D49]"
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Buka AR 3D</span>
            </button>
            <button
              type="button"
              onClick={onGoToGames}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#14532D] px-5 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#196336]"
            >
              <span>Mainkan Game Sasi</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Interactive Ecological Map */}
      <section className="mt-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-4">
              <div className="mb-3 flex items-center justify-between text-xs text-[#57534E]">
                <span className="font-semibold text-[#1C1917]">
                  Peta Interaktif Negeri Iha (Hulu ke Hilir)
                </span>
                <span>Pilih titik zona</span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#D6CEBE] bg-[#F2EFE6]">
                <svg
                  viewBox="0 0 800 500"
                  className="h-full w-full"
                  role="img"
                  aria-label="Peta interaktif lima zona ekologi Negeri Iha"
                >
                  {/* Sky gradient */}
                  <defs>
                    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ECE6DA" />
                      <stop offset="100%" stopColor="#FBF9F5" />
                    </linearGradient>
                    <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2A7B88" />
                      <stop offset="100%" stopColor="#1E3A5F" />
                    </linearGradient>
                  </defs>
                  <rect width="800" height="500" fill="url(#skyGrad)" />

                  {/* Distant mountains */}
                  <path
                    d="M0 300 L0 120 L110 75 L220 155 L340 190 L460 250 L580 280 L580 350 L0 350 Z"
                    fill="#3F7A5A"
                    opacity="0.65"
                  />
                  {/* Foreground forested hills */}
                  <path
                    d="M0 340 L0 165 L95 140 L195 205 L310 235 L430 280 L540 310 L620 335 L620 500 L0 500 Z"
                    fill="#2D6A4F"
                  />
                  {/* Soil / village shore */}
                  <path
                    d="M0 355 Q190 295 360 325 T610 340 L650 400 L800 445 L800 500 L0 500 Z"
                    fill="#D8C8AE"
                  />
                  {/* Sea & reef */}
                  <path d="M565 335 L800 335 L800 500 L640 500 L595 385 Z" fill="url(#seaGrad)" />
                  <line x1="565" y1="335" x2="800" y2="335" stroke="#A7D8DE" strokeWidth="2" />

                  {/* Winding river */}
                  <path
                    d="M150 185 Q260 250 340 278 T455 318"
                    fill="none"
                    stroke="#6EB5D9"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />

                  {/* Subtle reef corals */}
                  <circle cx="660" cy="405" r="14" fill="#C97B55" opacity="0.85" />
                  <circle cx="705" cy="420" r="18" fill="#B5654D" opacity="0.85" />
                  <circle cx="748" cy="442" r="12" fill="#D4A35E" opacity="0.85" />

                  {/* Stylized Baileo roof */}
                  <path d="M520 285 L548 262 L576 285 Z" fill="#78350F" />
                  <rect x="528" y="285" width="40" height="20" fill="#ECE6DA" stroke="#78350F" strokeWidth="1.5" />

                  {/* Subtle canoe */}
                  <path d="M675 328 Q700 335 725 328 L720 334 L680 334 Z" fill="#5C3A21" />

                  {/* Connecting path line */}
                  <path
                    d="M128 170 L272 240 L416 295 L544 275 L672 360"
                    fill="none"
                    stroke="#FBF9F5"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    opacity="0.7"
                  />
                </svg>

                {/* Clickable Hotspot Buttons */}
                {ECO_ZONES.map((zone, idx) => {
                  const active = selectedZone.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => {
                        playChime('click');
                        setSelectedZone(zone);
                      }}
                      style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-150 ${
                        active ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                      }`}
                      aria-label={`Pilih zona ${zone.label}`}
                    >
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FBF9F5] text-xs font-bold text-[#FBF9F5] shadow-md"
                        style={{ backgroundColor: zone.color }}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Zone button row for accessibility / quick switch */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {ECO_ZONES.map((z, idx) => {
                  const active = selectedZone.id === z.id;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => {
                        playChime('click');
                        setSelectedZone(z);
                      }}
                      className={`cursor-pointer whitespace-nowrap rounded px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#14532D] text-[#FBF9F5]'
                          : 'border border-[#D6CEBE] bg-[#FBF9F5] text-[#44403C] hover:bg-[#ECE6DA]'
                      }`}
                    >
                      {idx + 1}. {z.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected Zone Detail Card */}
          <div className="lg:col-span-5">
            <article className="h-full rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-5">
              <div className="aspect-[16/10] overflow-hidden rounded-sm border border-[#E5DEC9] bg-[#EFE9DC]">
                <img
                  src={ILLUSTRATIONS[selectedZone.illustration].src}
                  alt={selectedZone.label}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-4 text-[11px] font-semibold tracking-wide" style={{ color: selectedZone.color }}>
                {selectedZone.sasiType} · {selectedZone.chapterRef}
              </p>
              <h2 className="font-display mt-1 text-2xl font-semibold text-[#1C1917]">
                {selectedZone.label}
              </h2>
              <p className="book-prose mt-2 text-[13.5px] leading-relaxed text-[#292524]">
                {selectedZone.summary}
              </p>

              <div className="mt-4 border-t border-[#ECE6DA] pt-3">
                <p className="text-xs font-semibold text-[#1C1917]">Aturan Utama Zona Ini</p>
                <ul className="book-prose mt-1.5 list-disc space-y-1 pl-4 text-[12.5px] text-[#44403C]">
                  {selectedZone.rules.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-sm border border-[#E0CEB9] bg-[#F7EFE6] p-3">
                <p className="text-[11px] font-semibold text-[#78350F]">Nilai Fiqh al-Bi’ah</p>
                <p className="book-prose mt-0.5 text-[12.5px] italic text-[#292524]">
                  {selectedZone.fiqhNote}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenBookPage(selectedZone.bookPage)}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#14532D] hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Baca Selengkapnya di Buku (Hal. {selectedZone.bookPage})</span>
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Audio Studio: Tahuri & Titah Marinyo Simulator */}
      <section className="mt-14 rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#78350F]">
              Studio Audio Tradisi Lisan
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#1C1917] md:text-3xl">
              Simulasi Tahuri &amp; Titah Marinyo
            </h2>
            <p className="book-prose mt-2 text-[14px] leading-relaxed text-[#44403C]">
              Dengarkan simulasi tiga tiupan kerang <span className="italic">tahuri</span> diikuti
              pembacaan maklumat Tutup Sasi secara berurutan. Naskah otentik Negeri Iha akan
              menggantikan simulasi ini pasca perekaman lapangan.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={playTitahSequence}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#78350F] px-5 py-2.5 text-xs font-semibold text-[#FBF9F5] hover:bg-[#8E4114]"
              >
                {isPlayingTitah ? (
                  <>
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Hentikan Titah</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" aria-hidden="true" />
                    <span>Putar Tahuri &amp; Titah</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => playTahuriCall()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#CFC7B5] bg-[#FBF9F5] px-4 py-2.5 text-xs font-semibold text-[#1C1917] hover:bg-[#ECE6DA]"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Uji Bunyi Tahuri</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-2.5 rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-5">
              <p className="text-[11px] font-semibold text-[#78716C]">
                Teks Sinkron Maklumat Adat (Simulasi Edukasi)
              </p>
              {TITAH_LINES.map((line, i) => {
                const active = i === activeLineIdx;
                return (
                  <p
                    key={i}
                    className={`book-prose rounded px-3 py-2 text-[13.5px] leading-relaxed transition-colors ${
                      active
                        ? 'bg-[#F7EFE6] font-semibold text-[#78350F]'
                        : 'text-[#57534E]'
                    }`}
                  >
                    {line}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Inspectable 3D-Tilt Artifact Gallery */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD6C7] pb-4">
          <div>
            <p className="text-xs font-medium text-[#57534E]">Koleksi Kartu Artefak Virtual</p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#1C1917] md:text-3xl">
              Inspeksi Kartu Budaya &amp; Biota Sasi
            </h2>
          </div>
          <p className="max-w-sm text-xs text-[#57534E]">
            Gerakkan kursor di atas kartu untuk merasakan efek kedalaman inspeksi sebelum fitur AR
            kamera penuh dirilis.
          </p>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ARTIFACT_CARDS.map((card) => (
            <InteractiveArtifact key={card.code} card={card} onOpenBookPage={onOpenBookPage} />
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <QrCompanionCard
            data={{
              code: 'SI-01-MAP',
              title: 'Peta Interaktif Negeri Iha',
              description: 'Terhubung dengan Bab 1 halaman 21 dalam buku panduan cetak maupun Word.',
              mediaType: 'Peta Interaktif',
            }}
          />
          <QrCompanionCard
            data={{
              code: 'SI-07-TITAH',
              title: 'Rekaman Titah Marinyo',
              description: 'Terhubung dengan Bab 7 halaman 72 sebagai pendamping dokumentasi tradisi lisan.',
              mediaType: 'Audio',
            }}
          />
        </div>
      </section>
    </main>
  );
};
