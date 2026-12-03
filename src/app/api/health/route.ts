import { NextResponse } from "next/server";
import { getQuestionCacheStats } from "@/lib/question-cache";
import { getBankSummary } from "@/lib/question-repository";

export const dynamic = "force-dynamic";

export async function GET() {
  const summary = await getBankSummary();
  const cache = getQuestionCacheStats();
  return NextResponse.json(
    {
      ...summary,
      cache,
    },
    {
      status: summary.connected ? 200 : 503,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
