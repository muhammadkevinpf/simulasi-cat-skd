interface FinishConfirmModalProps {
  isOpen: boolean;
  answeredCount: number;
  flaggedCount: number;
  unansweredCount: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function FinishConfirmModal({
  isOpen,
  answeredCount,
  flaggedCount,
  unansweredCount,
  onCancel,
  onConfirm,
}: FinishConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="finish-modal-title"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 font-bold text-lg">
            !
          </div>
          <div>
            <h3
              id="finish-modal-title"
              className="text-lg font-bold text-navy-900"
            >
              Akhiri Simulasi Ujian?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Pastikan Anda telah memeriksa kembali jawaban sebelum mengakhiri
              ujian.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-xs text-slate-500">Terjawab</div>
            <div className="text-lg font-extrabold text-emerald-600">
              {answeredCount}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Ragu-ragu</div>
            <div className="text-lg font-extrabold text-amber-500">
              {flaggedCount}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Kosong</div>
            <div className="text-lg font-extrabold text-slate-500">
              {unansweredCount}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-semibold transition-all cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-all shadow-sm cursor-pointer"
          >
            Ya, Selesai &amp; Lihat Nilai
          </button>
        </div>
      </div>
    </div>
  );
}
