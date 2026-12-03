import { NextRequest, NextResponse } from "next/server";
import { getRandomizedExamQuestions } from "@/lib/question-repository";
import type { ExamMode } from "@/types/exam";

export const dynamic = "force-dynamic";

const VALID_MODES = new Set<ExamMode>([
  "FULL_110",
  "MINI_15",
  "TWK",
  "TIU",
  "TKP",
  "BANK",
]);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawMode = (searchParams.get("mode") ?? "FULL_110").toUpperCase();
  const mode: ExamMode = VALID_MODES.has(rawMode as ExamMode)
    ? (rawMode as ExamMode)
    : "FULL_110";
  const bankCode = searchParams.get("bankCode")?.trim().toUpperCase();

  if (mode === "BANK" && (!bankCode || !/^[A-Z0-9_]+$/.test(bankCode))) {
    return NextResponse.json(
      { error: "Parameter bankCode tidak valid." },
      { status: 400 }
    );
  }

  try {
    const { questions, cacheStatus, cachedAt } =
      await getRandomizedExamQuestions(mode, bankCode);

    if (questions.length === 0) {
      return NextResponse.json(
        {
          error:
            mode === "BANK"
              ? `Bank soal "${bankCode}" tidak ditemukan atau belum berisi soal.`
              : "Bank soal di PostgreSQL masih kosong. Jalankan 'npm run db:setup' terlebih dahulu.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        mode,
        bankCode: mode === "BANK" ? bankCode : undefined,
        count: questions.length,
        cacheStatus,
        cachedAt,
        questions,
      },
      {
        headers: {
          "X-Cache": cacheStatus,
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Gagal mengambil soal dari database PostgreSQL.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
