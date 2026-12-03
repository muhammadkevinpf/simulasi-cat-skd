import { PASSING_GRADES } from "@/data/passing-grades";
import type {
  BankDifficulty,
  BankSummary,
  ExamMode,
  QuestionBankInfo,
  Subtest,
  TryoutHistoryEntry,
} from "@/types/exam";
import { TryoutHistoryPanel } from "@/components/home/TryoutHistoryPanel";

interface HomeScreenProps {
  bankSummary: BankSummary;
  loadingKey: string | null;
  errorMessage: string | null;
  history: TryoutHistoryEntry[];
  onStartExam: (mode: ExamMode, bank?: QuestionBankInfo) => void;
  onDeleteHistoryEntry: (id: string) => void;
  onClearHistory: () => void;
}

const SUBTEST_ORDER: Subtest[] = ["TWK", "TIU", "TKP"];

const DIFFICULTY_META: Record<
  BankDifficulty,
  { label: string; badgeClass: string; borderHoverClass: string }
> = {
  STANDAR: {
    label: "HOTS Standar",
    badgeClass: "bg-emerald-100 text-emerald-800 border border-emerald-200",
    borderHoverClass: "hover:border-emerald-500",
  },
  MENENGAH: {
    label: "HOTS Menengah",
    badgeClass: "bg-indigo-100 text-indigo-800 border border-indigo-200",
    borderHoverClass: "hover:border-indigo-500",
  },
  SULIT: {
    label: "HOTS Lanjutan • Sulit",
    badgeClass: "bg-rose-100 text-rose-800 border border-rose-200",
    borderHoverClass: "hover:border-rose-500",
  },
};

export function HomeScreen({
  bankSummary,
  loadingKey,
  errorMessage,
  history,
  onStartExam,
  onDeleteHistoryEntry,
  onClearHistory,
}: HomeScreenProps) {
  const isDisabled =
    !bankSummary.connected ||
    bankSummary.totalQuestions === 0 ||
    loadingKey !== null;

  return (
    <div className="flex-1 flex flex-col">
      {/* Top Header */}
      <header className="bg-navy-900 text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 font-extrabold text-lg">
              CAT
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight leading-tight">
                Simulasi CAT SKD CPNS 2026
              </h1>
              <p className="text-xs text-slate-300">
                Berbasis Kisi-Kisi KepmenPANRB No. 674 Tahun 2026
              </p>
            </div>
          </div>

          <span
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${bankSummary.connected
              ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
              : "bg-rose-500/15 text-rose-300 border-rose-500/30"
              }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${bankSummary.connected
                ? "bg-emerald-400 animate-pulse"
                : "bg-rose-400"
                }`}
            />
            {bankSummary.connected
              ? `Database Aktif • ${bankSummary.totalQuestions} Soal (${bankSummary.banks.length} Bank)`
              : "Database Belum Terhubung"}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 flex-1 space-y-8">
        {/* Alert jika koneksi DB bermasalah atau terjadi error */}
        {(!bankSummary.connected || errorMessage) && (
          <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-800 space-y-1">
            <div className="font-bold">
              Koneksi Database Diperlukan
            </div>
            <p className="text-xs text-rose-700 leading-relaxed">
              {errorMessage || bankSummary.error}
            </p>
          </div>
        )}

        {/* Hero Banner */}
        <section className="bg-gradient-to-br from-navy-800 via-navy-900 to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-400/20 text-amber-300 border border-amber-400/30 mb-3">
              Pembaruan 2026: {bankSummary.banks.length || 3} Bank Soal (
              {bankSummary.totalQuestions || 330} Soal HOTS) • Soal &amp; Opsi
              Otomatis Acak
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
              Uji Kesiapan Anda Menghadapi SKD CPNS 2026
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Pilih simulasi acak lintas seluruh bank soal, latihan fokus per
              subtes, atau kerjakan paket lengkap per bank soal mulai dari
              tingkat standar hingga HOTS lanjutan (sulit). Urutan soal dan
              pilihan jawaban A–E selalu diacak otomatis di setiap sesi.
            </p>
          </div>
        </section>

        {/* Pilihan Mode Latihan */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-navy-900">
              Pilih Mode Simulasi
            </h3>
            <span className="text-xs text-slate-500 font-medium">
              {loadingKey
                ? "Mengacak & memuat soal dari PostgreSQL..."
                : "Soal & opsi A–E diacak otomatis setiap mulai"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Mode 1: Simulasi Penuh 110 Soal */}
            <button
              type="button"
              disabled={isDisabled}
              onClick={() => onStartExam("FULL_110")}
              className="text-left group bg-white rounded-2xl p-5 border-2 border-emerald-500 shadow-sm hover:shadow-md hover:border-emerald-600 transition-all flex flex-col justify-between cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-100 text-emerald-800">
                    Standar BKN
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    100 Menit
                  </span>
                </div>
                <h4 className="text-base font-bold text-navy-900 group-hover:text-emerald-700 transition-colors mb-1">
                  Simulasi Penuh
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Acak lintas bank soal (30 TWK, 35 TIU, &amp; 45 TKP) dengan
                  passing grade resmi 2026.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                <span>110 Soal</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  {loadingKey === "FULL_110" ? "Memuat..." : "Mulai →"}
                </span>
              </div>
            </button>

            {/* Mode 2: Simulasi Lengkap Mini */}
            <button
              type="button"
              disabled={isDisabled}
              onClick={() => onStartExam("MINI_15")}
              className="text-left group bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-teal-600 transition-all flex flex-col justify-between cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-teal-100 text-teal-800">
                    Cepat
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    15 Menit
                  </span>
                </div>
                <h4 className="text-base font-bold text-navy-900 group-hover:text-teal-700 transition-colors mb-1">
                  Simulasi Mini
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Paket ringkas (5 TWK, 5 TIU, 5 TKP) dengan ambang batas
                  proporsional.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700">
                <span>15 Soal</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  {loadingKey === "MINI_15" ? "Memuat..." : "Mulai →"}
                </span>
              </div>
            </button>

            {/* Mode 3: Fokus TWK */}
            <button
              type="button"
              disabled={isDisabled}
              onClick={() => onStartExam("TWK")}
              className="text-left group bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-600 transition-all flex flex-col justify-between cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-100 text-blue-800">
                    TWK
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    30 Menit
                  </span>
                </div>
                <h4 className="text-base font-bold text-navy-900 group-hover:text-blue-700 transition-colors mb-1">
                  Fokus TWK
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Empat Konsensus, Integritas, Nasionalisme, Bela Negara, &amp;
                  Bahasa Indonesia.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-navy-700">
                <span>30 Soal</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  {loadingKey === "TWK" ? "Memuat..." : "Mulai →"}
                </span>
              </div>
            </button>

            {/* Mode 4: Fokus TIU */}
            <button
              type="button"
              disabled={isDisabled}
              onClick={() => onStartExam("TIU")}
              className="text-left group bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-600 transition-all flex flex-col justify-between cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-100 text-indigo-800">
                    TIU
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    30 Menit
                  </span>
                </div>
                <h4 className="text-base font-bold text-navy-900 group-hover:text-indigo-700 transition-colors mb-1">
                  Fokus TIU
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Analogi, Silogisme, Analitis, Numerik, Figural Serial &amp;
                  Matriks 3×3 (Baru).
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-navy-700">
                <span>35 Soal</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  {loadingKey === "TIU" ? "Memuat..." : "Mulai →"}
                </span>
              </div>
            </button>

            {/* Mode 5: Fokus TKP */}
            <button
              type="button"
              disabled={isDisabled}
              onClick={() => onStartExam("TKP")}
              className="text-left group bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-600 transition-all flex flex-col justify-between cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800">
                    TKP
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    40 Menit
                  </span>
                </div>
                <h4 className="text-base font-bold text-navy-900 group-hover:text-amber-700 transition-colors mb-1">
                  Fokus TKP
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Pelayanan Publik, Jejaring, Sosial Budaya, Adaptasi TIK,
                  Profesionalisme &amp; Anti-Radikalisme.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-navy-700">
                <span>45 Soal</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  {loadingKey === "TKP" ? "Memuat..." : "Mulai →"}
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Section Baru: Simulasi Berdasarkan Bank Soal (List ke Bawah) */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                <span className="w-2 h-5 rounded-full bg-navy-800" />
                Simulasi Berdasarkan Bank Soal
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Kerjakan paket lengkap 110 soal per bank soal dengan tingkat
                kesulitan bertahap.
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              {bankSummary.banks.length} Paket Tersedia
            </span>
          </div>

          <div className="space-y-3">
            {bankSummary.banks.map((bank, idx) => {
              const diff = DIFFICULTY_META[bank.difficulty];
              const isThisLoading = loadingKey === `BANK:${bank.code}`;

              return (
                <button
                  key={bank.code}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => onStartExam("BANK", bank)}
                  className={`w-full text-left group bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md ${diff.borderHoverClass} transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-navy-900 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                      #{idx + 1}
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base font-bold text-navy-900 group-hover:text-emerald-700 transition-colors">
                          {bank.name}
                        </h4>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${diff.badgeClass}`}
                        >
                          {diff.label}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                        {bank.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] font-semibold text-slate-500">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-navy-800">
                          {bank.totalQuestions} Soal
                        </span>
                        <span>
                          ({bank.counts.TWK} TWK &bull; {bank.counts.TIU} TIU
                          &bull; {bank.counts.TKP} TKP)
                        </span>
                        <span>&bull;</span>
                        <span>100 Menit</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-900 group-hover:bg-emerald-600 text-white text-xs sm:text-sm font-semibold transition-colors">
                      <span>{isThisLoading ? "Memuat..." : "Mulai Simulasi"}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        &rarr;
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Riwayat Tryout (localStorage) */}
        <TryoutHistoryPanel
          history={history}
          onDeleteEntry={onDeleteHistoryEntry}
          onClearAll={onClearHistory}
        />

        {/* Informasi Sistem Penilaian & Passing Grade */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sistem Penilaian */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-base font-bold text-navy-900 mb-3 flex items-center gap-2">
              <span className="w-2 h-5 rounded-full bg-emerald-500" />
              Sistem Penilaian SKD 2026
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-bold text-xs mt-0.5 shrink-0">
                  TWK &amp; TIU
                </span>
                <span>
                  Jawaban <strong>Benar bernilai 5</strong>, sedangkan jawaban{" "}
                  <strong>Salah atau Kosong bernilai 0</strong> (tidak ada
                  pengurangan nilai).
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-bold text-xs mt-0.5 shrink-0">
                  TKP
                </span>
                <span>
                  Setiap opsi A–E memiliki bobot poin unik{" "}
                  <strong>skala 1 sampai 5</strong>. Tidak menjawab (kosong)
                  bernilai <strong>0</strong>.
                </span>
              </li>
            </ul>
          </div>

          {/* Standar Passing Grade */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-base font-bold text-navy-900 mb-3 flex items-center gap-2">
              <span className="w-2 h-5 rounded-full bg-amber-500" />
              Standar Nilai Ambang Batas (Passing Grade)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2 font-semibold">Subtes</th>
                    <th className="py-2 font-semibold">PG Resmi (110 Soal)</th>
                    <th className="py-2 font-semibold">Target Mini (5 Soal)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {SUBTEST_ORDER.map((subtest) => {
                    const pg = PASSING_GRADES[subtest];
                    return (
                      <tr key={subtest}>
                        <td className="py-2 font-semibold text-navy-900">
                          {subtest} ({pg.fullQuestionCount})
                        </td>
                        <td className="py-2">
                          <strong>&ge; {pg.fullTarget}</strong> / {pg.fullMax}{" "}
                          <span className="text-xs text-slate-400">
                            ({pg.officialPercent})
                          </span>
                        </td>
                        <td className="py-2 font-semibold text-emerald-700">
                          &ge; {pg.miniTarget} / {pg.miniMax}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-4 text-center text-xs text-slate-400 border-t border-slate-200 bg-white">
        Simulasi CAT SKD CPNS 2026
      </footer>
    </div>
  );
}
