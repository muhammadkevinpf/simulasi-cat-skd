import { getSubtestBadgeClass } from "@/lib/exam-utils";
import type {
  DiscussionFilter,
  OptionKey,
  Question,
  Subtest,
} from "@/types/exam";
import {
  OptionVisualRenderer,
  QuestionVisualRenderer,
} from "@/components/figural/FiguralSVGs";

interface DiscussionSectionProps {
  questions: Question[];
  answers: Record<number, OptionKey>;
  testedSubtests: Subtest[];
  activeFilter: DiscussionFilter;
  onChangeFilter: (filter: DiscussionFilter) => void;
}

export function DiscussionSection({
  questions,
  answers,
  testedSubtests,
  activeFilter,
  onChangeFilter,
}: DiscussionSectionProps) {
  const filters: { key: DiscussionFilter; label: string }[] = [
    { key: "ALL", label: "Semua Soal" },
    { key: "WRONG", label: "Salah / Belum Maksimal" },
  ];

  if (testedSubtests.length > 1) {
    testedSubtests.forEach((st) => filters.push({ key: st, label: st }));
  }

  const filteredQuestions = questions
    .map((q, idx) => ({ q, num: idx + 1 }))
    .filter(({ q }) => {
      const userKey = answers[q.id];
      if (activeFilter === "ALL") return true;
      if (activeFilter === "WRONG") {
        if (q.subtest === "TKP") {
          const opt = q.options.find((o) => o.key === userKey);
          return !opt || (opt.points ?? 0) < 5;
        }
        return userKey !== q.answer;
      }
      return q.subtest === activeFilter;
    });

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-navy-900">Pembahasan Soal</h3>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => onChangeFilter(f.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeFilter === f.key
                  ? "bg-navy-900 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-slate-500 text-sm">
          Tidak ada soal yang sesuai dengan filter ini.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map(({ q, num }) => {
            const userKey = answers[q.id];
            const isTkp = q.subtest === "TKP";

            const userOpt = q.options.find((o) => o.key === userKey);
            const correctOpt = q.options.find((o) => o.key === q.answer);
            const tkpScore = isTkp ? (userOpt?.points ?? 0) : 0;
            const isCorrect = !isTkp && userKey === q.answer;

            const sortedTkpOptions = isTkp
              ? [...q.options].sort((a, b) => (b.points ?? 0) - (a.points ?? 0))
              : [];

            return (
              <article
                key={q.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-white text-xs font-bold">
                      No. {num}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-bold ${getSubtestBadgeClass(
                        q.subtest
                      )}`}
                    >
                      {q.subtest}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      {q.topic}
                    </span>
                  </div>

                  {isTkp ? (
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        tkpScore === 5
                          ? "bg-emerald-100 text-emerald-800"
                          : tkpScore >= 3
                            ? "bg-amber-100 text-amber-800"
                            : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      Poin Anda: {tkpScore} / 5
                    </span>
                  ) : isCorrect ? (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      Benar (+5)
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800">
                      {userKey ? "Salah (0)" : "Kosong (0)"}
                    </span>
                  )}
                </div>

                <div className="text-sm sm:text-[15px] text-slate-800 leading-relaxed whitespace-pre-line">
                  {q.text}
                </div>

                {q.visual && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-center overflow-x-auto">
                    <QuestionVisualRenderer visual={q.visual} />
                  </div>
                )}

                {isTkp ? (
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-slate-500 uppercase">
                      Rincian Bobot Poin TKP (1–5):
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {sortedTkpOptions.map((o) => (
                        <div
                          key={o.key}
                          className={`text-xs sm:text-sm p-2.5 rounded-lg border flex items-start justify-between gap-3 ${
                            o.key === userKey
                              ? "bg-blue-50 border-blue-300"
                              : o.points === 5
                                ? "bg-emerald-50/70 border-emerald-200"
                                : "bg-slate-50 border-slate-100"
                          }`}
                        >
                          <div>
                            <span className="font-bold mr-1">{o.key}.</span>{" "}
                            {o.text}
                            {o.key === userKey && (
                              <span className="ml-1.5 px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold">
                                Jawaban Anda
                              </span>
                            )}
                          </div>
                          <span
                            className={`shrink-0 px-2 py-0.5 rounded font-bold text-xs ${
                              o.points === 5
                                ? "bg-emerald-600 text-white"
                                : "bg-slate-200 text-slate-700"
                            }`}
                          >
                            Poin {o.points}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : q.isSvgOptions ? (
                  <div className="flex flex-wrap items-center gap-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div className="text-center">
                      <div className="text-xs font-semibold text-slate-500 mb-1.5">
                        Jawaban Anda: <strong>{userKey || "-"}</strong>
                      </div>
                      {userOpt?.visual ? (
                        <div className="svg-option">
                          <OptionVisualRenderer visual={userOpt.visual} />
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-lg bg-slate-200 flex items-center justify-center text-xs text-slate-500 mx-auto">
                          Kosong
                        </div>
                      )}
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-semibold text-emerald-700 mb-1.5">
                        Kunci Jawaban: <strong>{q.answer}</strong>
                      </div>
                      {correctOpt?.visual && (
                        <div className="svg-option">
                          <OptionVisualRenderer visual={correctOpt.visual} />
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div
                      className={`p-3 rounded-xl border ${
                        isCorrect
                          ? "bg-emerald-50 border-emerald-200"
                          : "bg-rose-50 border-rose-200"
                      }`}
                    >
                      <div className="font-bold text-slate-600 mb-1">
                        Jawaban Anda: {userKey || "Tidak Dijawab"}
                      </div>
                      <div className="text-slate-800">
                        {userOpt?.text ?? "-"}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl border bg-emerald-50 border-emerald-200">
                      <div className="font-bold text-emerald-800 mb-1">
                        Kunci Jawaban: {q.answer}
                      </div>
                      <div className="text-slate-800">
                        {correctOpt?.text ?? "-"}
                      </div>
                    </div>
                  </div>
                )}

                {(() => {
                  const [mainExplanation, fastTrick] =
                    q.explanation.split(/\n\nCara Cepat:\s*/);
                  return (
                    <div className="space-y-2.5">
                      <div className="p-4 rounded-xl bg-navy-50 border border-navy-100 text-xs sm:text-sm text-navy-900 leading-relaxed whitespace-pre-line">
                        <span className="font-bold text-navy-800">
                          Pembahasan:
                        </span>{" "}
                        {mainExplanation}
                      </div>
                      {fastTrick && (
                        <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed whitespace-pre-line">
                          <span className="font-bold text-amber-800">
                            Cara Cepat:
                          </span>{" "}
                          {fastTrick}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
