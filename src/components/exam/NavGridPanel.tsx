"use client";

import { useState } from "react";
import type { OptionKey, Question, Subtest } from "@/types/exam";

interface NavGridPanelProps {
  questions: Question[];
  currentIndex: number;
  answers: Record<number, OptionKey>;
  flagged: Record<number, boolean>;
  onJumpToQuestion: (index: number) => void;
}

export function NavGridPanel({
  questions,
  currentIndex,
  answers,
  flagged,
  onJumpToQuestion,
}: NavGridPanelProps) {
  const [subtestFilter, setSubtestFilter] = useState<"ALL" | Subtest>("ALL");

  const total = questions.length;
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const flaggedCount = questions.filter((q) => Boolean(flagged[q.id])).length;
  const unansweredCount = total - answeredCount;

  const availableSubtests = Array.from(
    new Set(questions.map((q) => q.subtest))
  );

  const visibleItems = questions
    .map((q, idx) => ({ q, idx }))
    .filter(
      ({ q }) => subtestFilter === "ALL" || q.subtest === subtestFilter
    );

  return (
    <aside className="lg:col-span-4 xl:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sticky lg:top-20">
      <h3 className="text-sm font-bold text-navy-900 mb-3 flex items-center justify-between">
        <span>Navigasi Soal</span>
        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
          {answeredCount} / {total}
        </span>
      </h3>

      {/* Filter Subtes Cepat untuk paket multi-subtes (15 / 110 soal) */}
      {availableSubtests.length > 1 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          <button
            type="button"
            onClick={() => setSubtestFilter("ALL")}
            className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
              subtestFilter === "ALL"
                ? "bg-navy-900 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Semua
          </button>
          {availableSubtests.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setSubtestFilter(st)}
              className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                subtestFilter === st
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      )}

      {/* Grid Nomor (scrollable dengan rapi saat 110 soal) */}
      <div className="grid grid-cols-5 gap-2 mb-5 max-h-[340px] overflow-y-auto p-1">
        {visibleItems.map(({ q, idx }) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = Boolean(answers[q.id]);
          const isFlagged = Boolean(flagged[q.id]);

          let colorClass =
            "bg-slate-100 text-slate-600 hover:bg-slate-200 border-slate-200";
          if (isFlagged) {
            colorClass =
              "bg-amber-400 text-navy-900 hover:bg-amber-500 border-amber-500";
          } else if (isAnswered) {
            colorClass =
              "bg-emerald-500 text-white hover:bg-emerald-600 border-emerald-600";
          }

          const ringClass = isCurrent
            ? "ring-2 ring-offset-2 ring-navy-800 scale-105 font-extrabold"
            : "font-semibold";

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJumpToQuestion(idx)}
              className={`h-9 rounded-xl border text-xs transition-all flex items-center justify-center cursor-pointer ${colorClass} ${ringClass}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Legenda Warna */}
      <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-emerald-500 inline-block" />
            <span>Terjawab</span>
          </div>
          <span className="font-bold text-slate-800">{answeredCount}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-amber-400 inline-block" />
            <span>Ragu-ragu</span>
          </div>
          <span className="font-bold text-slate-800">{flaggedCount}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-slate-200 inline-block" />
            <span>Belum Dijawab</span>
          </div>
          <span className="font-bold text-slate-800">{unansweredCount}</span>
        </div>
      </div>
    </aside>
  );
}
