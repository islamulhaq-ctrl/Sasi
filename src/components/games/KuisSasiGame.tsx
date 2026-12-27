import React, { useState } from 'react';
import { Award, BookOpen, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../../data/gameData';
import { playChime } from '../../utils/sound';

const BEST_KEY = 'sasi_kuis_best_score_v1';

interface KuisSasiGameProps {
  onBack: () => void;
  onOpenBookPage: (pageNumber: number) => void;
}

export const KuisSasiGame: React.FC<KuisSasiGameProps> = ({ onBack, onOpenBookPage }) => {
  const [step, setStep] = useState<'START' | 'PLAY' | 'RESULT'>('START');
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    const saved = localStorage.getItem(BEST_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });

  const q = QUIZ_QUESTIONS[qIdx];

  const startQuiz = () => {
    playChime('click');
    setQIdx(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setStep('PLAY');
  };

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
      playChime('good');
    } else {
      setStreak(0);
      playChime('warn');
    }
  };

  const handleNext = () => {
    if (qIdx + 1 >= QUIZ_QUESTIONS.length) {
      if (score > bestScore) {
        setBestScore(score);
        localStorage.setItem(BEST_KEY, String(score));
      }
      playChime('victory');
      setStep('RESULT');
    } else {
      setQIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const parseRefPage = (ref: string) => {
    const m = ref.match(/Hal\.\s*(\d+)/);
    return m ? parseInt(m[1], 10) : 1;
  };

  return (
    <div className="mx-auto max-w-[760px]">
      <div className="mb-5 flex items-center justify-between text-xs text-[#57534E]">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer font-semibold hover:text-[#1C1917]"
        >
          ← Kembali ke Daftar Game
        </button>
        <span className="tabular-nums">
          Rekor Terbaik: {bestScore}/{QUIZ_QUESTIONS.length}
        </span>
      </div>

      {step === 'START' && (
        <div className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-8 text-center">
          <p className="text-xs font-semibold tracking-wide text-[#1E3A5F]">
            Evaluasi Ringan · {QUIZ_QUESTIONS.length} Pertanyaan
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[#1C1917]">
            Kuis Cerdas Sasi &amp; Fiqh al-Bi’ah
          </h2>
          <p className="book-prose mx-auto mt-3 max-w-lg text-[14.5px] text-[#44403C]">
            Uji pemahamanmu mengenai Negeri Iha, empat pilar sasi, kelembagaan adat, Titah Marinyo,
            dan prinsip etika lingkungan Islam. Setiap jawaban disertai rujukan halaman buku.
          </p>
          <button
            type="button"
            onClick={startQuiz}
            className="mt-6 cursor-pointer rounded-md bg-[#1E3A5F] px-7 py-3 text-sm font-semibold text-[#FBF9F5] hover:bg-[#274B78]"
          >
            Mulai Kuis
          </button>
        </div>
      )}

      {step === 'PLAY' && q && (
        <div className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-6 md:p-8">
          <div className="flex items-center justify-between border-b border-[#ECE6DA] pb-3 text-xs text-[#57534E]">
            <span className="tabular-nums font-semibold text-[#1E3A5F]">
              Pertanyaan {qIdx + 1} dari {QUIZ_QUESTIONS.length}
            </span>
            <span className="tabular-nums">
              Skor: {score} {streak >= 2 ? `· Beruntun ${streak}` : ''}
            </span>
          </div>

          <h3 className="font-display mt-5 text-xl font-semibold leading-snug text-[#1C1917]">
            {q.question}
          </h3>

          <div className="mt-5 space-y-2.5">
            {q.options.map((opt, i) => {
              const isChosen = selected === i;
              const isCorrect = i === q.correctIndex;
              let style = 'border-[#CFC7B5] bg-[#F5F1E8] text-[#1C1917] hover:bg-[#ECE6DA]';
              if (selected !== null) {
                if (isCorrect) style = 'border-[#14532D] bg-[#E9F2EC] text-[#14532D] font-semibold';
                else if (isChosen) style = 'border-[#9A3412] bg-[#FBF1EC] text-[#9A3412]';
                else style = 'border-[#E5DEC9] bg-[#FBF9F5] text-[#78716C]';
              }
              return (
                <button
                  key={i}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => handleSelect(i)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-sm border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${style}`}
                >
                  <span className="font-sans text-xs font-bold">
                    {String.fromCharCode(65 + i)}.
                  </span>
                  <span className="book-prose">{opt}</span>
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="mt-5 rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-4">
              <p
                className={`text-xs font-semibold ${
                  selected === q.correctIndex ? 'text-[#14532D]' : 'text-[#9A3412]'
                }`}
              >
                {selected === q.correctIndex ? 'Jawaban Tepat!' : 'Belum Tepat — Simak Penjelasannya'}
              </p>
              <p className="book-prose mt-1 text-[13.5px] text-[#292524]">{q.explanation}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onOpenBookPage(parseRefPage(q.bookRef))}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Rujukan {q.bookRef}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="cursor-pointer rounded-md bg-[#14532D] px-5 py-2 text-xs font-semibold text-[#FBF9F5]"
                >
                  {qIdx + 1 >= QUIZ_QUESTIONS.length ? 'Lihat Nilai' : 'Lanjut'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 'RESULT' && (
        <div className="rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-8 text-center">
          <Award className="mx-auto h-10 w-10 text-[#1E3A5F]" aria-hidden="true" />
          <p className="mt-2 text-xs font-semibold text-[#1E3A5F]">Kuis Selesai</p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-[#1C1917]">
            Nilai Kamu: <span className="tabular-nums">{score}</span> / {QUIZ_QUESTIONS.length}
          </h2>
          <p className="book-prose mx-auto mt-2 max-w-md text-[14px] text-[#57534E]">
            {score >= 10
              ? 'Luar biasa! Pemahamanmu tentang tradisi sasi dan Fiqh al-Bi’ah sudah sangat matang.'
              : score >= 7
              ? 'Bagus sekali! Terus eksplorasi buku 120 halaman untuk memperdalam detail adat Negeri Iha.'
              : 'Awal yang baik! Coba baca kembali Bab 2–8 lalu ulangi kuis untuk meraih skor lebih tinggi.'}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={startQuiz}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#1E3A5F] px-6 py-2.5 text-xs font-semibold text-[#FBF9F5]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Ulangi Kuis</span>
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
