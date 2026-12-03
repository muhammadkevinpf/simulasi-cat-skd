import { NextRequest, NextResponse } from "next/server";
import {
  getQuestionCacheStats,
  invalidateQuestionCache,
} from "@/lib/question-cache";
import { getBankSummary } from "@/lib/question-repository";

export const dynamic = "force-dynamic";

/**
 * Membersihkan server-side cache bank soal (mis. setelah update / seeding PostgreSQL).
 * Tambahkan ?warmup=true untuk langsung memuat ulang cache dari PostgreSQL.
 */
export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const shouldWarmup = searchParams.get("warmup") === "true";

  const { previousLoadedAt } = invalidateQuestionCache();

  if (shouldWarmup) {
    const summary = await getBankSummary();
    return NextResponse.json({
      invalidated: true,
      warmedUp: summary.connected,
      previousLoadedAt,
      totalQuestions: summary.totalQuestions,
      cache: getQuestionCacheStats(),
    });
  }

  return NextResponse.json({
    invalidated: true,
    warmedUp: false,
    previousLoadedAt,
    cache: getQuestionCacheStats(),
  });
}
