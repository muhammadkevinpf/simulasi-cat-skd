import { PASSING_GRADES } from "@/data/passing-grades";
import {
  calculateResults,
  formatTime,
  getSubtestBadgeClass,
} from "@/lib/exam-utils";
import type {
  DiscussionFilter,
  OptionKey,
  Question,
  Subtest,
} from "@/types/exam";
import { DiscussionSection } from "@/components/result/DiscussionSection";

interface ResultScreenProps {
  examSubtitle: string;
  questions: Question[];
  answers: Record<number, OptionKey>;
  timerSeconds: number;
  discussionFilter: DiscussionFilter;
  onChangeDiscussionFilter: (filter: DiscussionFilter) => void;
  onRetry: () => void;
  onGoHome: () => void;
}

export function ResultScreen({
  examSubtitle,
  questions,
  answers,
  timerSeconds,
  discussionFilter,
  onChangeDiscussionFilter,
  onRetry,
  onGoHome,
}: ResultScreenProps) {
  const { subtestScores, totalScore, maxTotalScore, allPassed } =
    calculateResults(questions, answers);
  const testedSubtests = Object.keys(subtestScores) as Subtest[];
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;

  return (
    <div className="flex-1 flex flex-col">
      {/* Top Header */}
      <header className="bg-navy-900 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold">
              Hasil &amp; Pembahasan Simulasi
            </h1>
            <p className="text-xs text-slate-300">{examSubtitle}</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onRetry}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              Ulangi Simulasi
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="px-4 py-2 rounded-xl bg-navy-700 hover:bg-navy-600 text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8 flex-1">
        {/* Summary Banner */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                  allPassed
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {allPassed
                  ? "Memenuhi Ambang Batas (LULUS)"
                  : "Belum Memenuhi Ambang Batas"}
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                Tersimpan di Riwayat Tryout
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900">
              Skor Total:{" "}
              <span className="text-emerald-600">{totalScore}</span>{" "}
              <span className="text-lg font-semibold text-slate-400">
                / {maxTotalScore}
              </span>
            </h2>
            <p className="text-sm text-slate-600 max-w-xl">
              Ringkasan performa Anda berdasarkan standar SKD CPNS 2026 (paket
              soal &amp; opsi A–E diacak otomatis).
            </p>
          </div>

          <div className="flex items-center gap-4 text-center">
            <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 min-w-[96px]">
              <div className="text-xs text-slate-500 font-medium">Dijawab</div>
              <div className="text-xl font-extrabold text-navy-900">
                {answeredCount}/{questions.length}
              </div>
            </div>
            <div className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 min-w-[96px]">
              <div className="text-xs text-slate-500 font-medium">
                Waktu Sisa
              </div>
              <div className="text-xl font-extrabold text-navy-900">
                {formatTime(timerSeconds)}
              </div>
            </div>
          </div>
        </section>

        {/* Rincian Per Subtes */}
        <section
          className={
            testedSubtests.length === 1
              ? "grid grid-cols-1 max-w-md"
              : "grid grid-cols-1 md:grid-cols-3 gap-4"
          }
        >
          {testedSubtests.map((st) => {
            const data = subtestScores[st]!;
            const pg = PASSING_GRADES[st];
            const pct = Math.round((data.score / data.max) * 100);

            return (
              <div
                key={st}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold ${getSubtestBadgeClass(
                      st
                    )}`}
                  >
                    {st} ({data.count} Soal)
                  </span>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      data.passed
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {data.passed ? "Memenuhi PG" : "Belum Memenuhi"}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <div className="text-2xl font-extrabold text-navy-900">
                    {data.score}{" "}
                    <span className="text-sm font-medium text-slate-400">
                      / {data.max}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    Target: <strong>&ge; {data.target}</strong>
                  </div>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      data.passed ? "bg-emerald-500" : "bg-rose-500"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  Standar PG Resmi 2026: {pg.official}
                </p>
              </div>
            );
          })}
        </section>

        {/* Pembahasan Lengkap */}
        <DiscussionSection
          questions={questions}
          answers={answers}
          testedSubtests={testedSubtests}
          activeFilter={discussionFilter}
          onChangeFilter={onChangeDiscussionFilter}
        />
      </main>
    </div>
  );
}
