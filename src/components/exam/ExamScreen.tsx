import { formatTime, getSubtestBadgeClass } from "@/lib/exam-utils";
import type { OptionKey, Question } from "@/types/exam";
import {
  OptionVisualRenderer,
  QuestionVisualRenderer,
} from "@/components/figural/FiguralSVGs";
import { NavGridPanel } from "@/components/exam/NavGridPanel";

interface ExamScreenProps {
  examTitle: string;
  questions: Question[];
  currentIndex: number;
  answers: Record<number, OptionKey>;
  flagged: Record<number, boolean>;
  timerSeconds: number;
  onSelectOption: (key: OptionKey) => void;
  onToggleFlag: () => void;
  onPrev: () => void;
  onSaveAndNext: () => void;
  onJumpToQuestion: (index: number) => void;
  onOpenFinishModal: () => void;
}

export function ExamScreen({
  examTitle,
  questions,
  currentIndex,
  answers,
  flagged,
  timerSeconds,
  onSelectOption,
  onToggleFlag,
  onPrev,
  onSaveAndNext,
  onJumpToQuestion,
  onOpenFinishModal,
}: ExamScreenProps) {
  const question = questions[currentIndex];
  const total = questions.length;
  const selectedKey = answers[question.id];
  const isFlagged = Boolean(flagged[question.id]);
  const isLowTime = timerSeconds <= 60;
  const isLastQuestion = currentIndex === total - 1;

  let statusPillText = "Belum Dijawab";
  let statusPillClass =
    "text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-200 text-slate-600";

  if (isFlagged) {
    statusPillText = "Ragu-ragu";
    statusPillClass =
      "text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800";
  } else if (selectedKey) {
    statusPillText = `Terjawab (${selectedKey})`;
    statusPillClass =
      "text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800";
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      {/* Sticky Exam Header */}
      <header className="bg-navy-900 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 font-bold text-sm">
              CAT
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold leading-tight">
                  {examTitle}
                </h1>
                <span
                  className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wide ${getSubtestBadgeClass(
                    question.subtest
                  )}`}
                >
                  {question.subtest}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Soal {currentIndex + 1} dari {total} &bull; Soal &amp; Opsi Acak
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Countdown Timer */}
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl bg-navy-800 border font-mono text-sm sm:text-base font-bold ${
                isLowTime
                  ? "text-rose-400 border-rose-500/60 animate-pulse"
                  : "text-emerald-400 border-slate-700"
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{formatTime(timerSeconds)}</span>
            </div>

            {/* Finish Button */}
            <button
              type="button"
              onClick={onOpenFinishModal}
              className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white text-xs sm:text-sm font-semibold transition-all shadow-sm cursor-pointer"
            >
              Selesai Ujian
            </button>
          </div>
        </div>
      </header>

      {/* Exam Body */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Area Soal (Left / Main) */}
        <section className="lg:col-span-8 xl:col-span-9 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          {/* Question Meta Header */}
          <div className="px-5 sm:px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-lg bg-navy-900 text-white text-xs font-bold">
                Soal No. {currentIndex + 1}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-200/80 text-slate-700 text-xs font-medium">
                {question.topic}
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                #{question.code}
              </span>
            </div>
            <span className={statusPillClass}>{statusPillText}</span>
          </div>

          {/* Question Text & Visual */}
          <div className="p-5 sm:p-7 space-y-6">
            <div className="text-slate-800 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {question.text}
            </div>

            {/* Optional SVG Container for Figural Questions */}
            {question.visual && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex justify-center overflow-x-auto">
                <QuestionVisualRenderer visual={question.visual} />
              </div>
            )}

            {/* Options Container */}
            {question.isSvgOptions ? (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {question.options.map((opt) => {
                  const isSelected = selectedKey === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => onSelectOption(opt.key)}
                      className={`svg-option p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-2 cursor-pointer ${
                        isSelected
                          ? "border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-200"
                          : "border-slate-200 bg-white hover:border-navy-600 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                          isSelected
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {opt.key}
                      </span>
                      {opt.visual && (
                        <OptionVisualRenderer visual={opt.visual} />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2.5">
                {question.options.map((opt) => {
                  const isSelected = selectedKey === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => onSelectOption(opt.key)}
                      className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 cursor-pointer ${
                        isSelected
                          ? "border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-200"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 ${
                          isSelected
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {opt.key}
                      </span>
                      <span className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Action Bar */}
          <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 mt-auto">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentIndex === 0}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              &larr; Sebelumnya
            </button>

            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                type="button"
                onClick={onToggleFlag}
                className="px-4 py-2.5 rounded-xl border border-amber-400 bg-amber-50 hover:bg-amber-100 text-amber-800 text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span>{isFlagged ? "Hapus Ragu-ragu" : "Ragu-ragu"}</span>
              </button>

              <button
                type="button"
                onClick={onSaveAndNext}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-sm font-semibold transition-all shadow-sm cursor-pointer"
              >
                {isLastQuestion ? (
                  <>Simpan &amp; Selesai &rarr;</>
                ) : (
                  <>Simpan &amp; Lanjutkan &rarr;</>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Panel Navigasi Nomor Soal */}
        <NavGridPanel
          questions={questions}
          currentIndex={currentIndex}
          answers={answers}
          flagged={flagged}
          onJumpToQuestion={onJumpToQuestion}
        />
      </main>
    </div>
  );
}
