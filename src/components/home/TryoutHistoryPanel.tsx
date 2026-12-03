import { formatTime } from "@/lib/exam-utils";
import type { Subtest, TryoutHistoryEntry } from "@/types/exam";

interface TryoutHistoryPanelProps {
  history: TryoutHistoryEntry[];
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
}

const SUBTEST_ORDER: Subtest[] = ["TWK", "TIU", "TKP"];

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function TryoutHistoryPanel({
  history,
  onDeleteEntry,
  onClearAll,
}: TryoutHistoryPanelProps) {
  const passedCount = history.filter((h) => h.allPassed).length;
  const bestPercentage =
    history.length > 0
      ? Math.max(
          ...history.map((h) =>
            h.maxTotalScore > 0
              ? Math.round((h.totalScore / h.maxTotalScore) * 100)
              : 0
          )
        )
      : 0;

  return (
    <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-navy-900 flex items-center gap-2">
            <span className="w-2 h-5 rounded-full bg-indigo-500" />
            Riwayat Tryout Anda (Tersimpan Lokal)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Disimpan otomatis di browser (localStorage) setiap kali simulasi
            selesai.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold transition-all cursor-pointer"
          >
            Hapus Semua Riwayat
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-xl bg-slate-50 border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Belum ada riwayat tryout. Mulai salah satu mode simulasi di atas untuk
          mencatat progres belajar Anda.
        </div>
      ) : (
        <>
          {/* Ringkasan Statistik */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
              <div className="text-[11px] font-medium text-slate-500">
                Total Tryout
              </div>
              <div className="text-xl font-extrabold text-navy-900">
                {history.length}
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3 text-center">
              <div className="text-[11px] font-medium text-emerald-700">
                Memenuhi PG
              </div>
              <div className="text-xl font-extrabold text-emerald-700">
                {passedCount}
              </div>
            </div>
            <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 p-3 text-center">
              <div className="text-[11px] font-medium text-indigo-700">
                Capaian Tertinggi
              </div>
              <div className="text-xl font-extrabold text-indigo-700">
                {bestPercentage}%
              </div>
            </div>
          </div>

          {/* Daftar Riwayat */}
          <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
            {history.map((entry) => {
              const elapsedSeconds = Math.max(
                0,
                entry.durationSeconds - entry.timeRemainingSeconds
              );

              return (
                <div
                  key={entry.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          entry.allPassed
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {entry.allPassed ? "LULUS PG" : "BELUM PG"}
                      </span>
                      <span className="text-sm font-bold text-navy-900">
                        {entry.modeLabel}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span>{formatDateTime(entry.completedAt)}</span>
                      <span>&bull;</span>
                      <span>
                        Dijawab: {entry.answeredCount}/{entry.totalQuestions}
                      </span>
                      <span>&bull;</span>
                      <span>Durasi: {formatTime(elapsedSeconds)}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      {SUBTEST_ORDER.map((st) => {
                        const sub = entry.subtestScores[st];
                        if (!sub) return null;
                        return (
                          <span
                            key={st}
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
                              sub.passed
                                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                                : "bg-rose-50 border-rose-200 text-rose-800"
                            }`}
                          >
                            {st}: {sub.score}/{sub.max} (PG {sub.target})
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                    <div className="text-left md:text-right">
                      <div className="text-[11px] text-slate-500">
                        Skor Total
                      </div>
                      <div className="text-lg font-extrabold text-navy-900">
                        {entry.totalScore}{" "}
                        <span className="text-xs font-medium text-slate-400">
                          / {entry.maxTotalScore}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      title="Hapus riwayat ini"
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
