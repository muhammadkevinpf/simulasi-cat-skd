import { PASSING_GRADES } from "@/data/passing-grades";
import type {
  ExamCalculationResult,
  OptionKey,
  Question,
  Subtest,
  SubtestScore,
} from "@/types/exam";

const OPTION_KEYS: OptionKey[] = ["A", "B", "C", "D", "E"];
const SUBTEST_ORDER: Subtest[] = ["TWK", "TIU", "TKP"];

export function formatTime(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safeSeconds / 3600);
  const m = Math.floor((safeSeconds % 3600) / 60);
  const s = safeSeconds % 60;

  if (h > 0) {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function getSubtestBadgeClass(subtest: Subtest): string {
  if (subtest === "TWK") return "bg-blue-600 text-white";
  if (subtest === "TIU") return "bg-indigo-600 text-white";
  return "bg-amber-500 text-navy-900";
}

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Selalu mengacak urutan soal di dalam masing-masing subtes (menjaga progres CAT TWK->TIU->TKP)
 * sekaligus mengacak urutan opsi jawaban A-E beserta pemetaan ulang kunci jawaban.
 */
export function prepareExamQuestions(questions: Question[]): Question[] {
  const grouped: Question[] = [];
  for (const subtest of SUBTEST_ORDER) {
    const subtestItems = questions.filter((q) => q.subtest === subtest);
    if (subtestItems.length > 0) {
      grouped.push(...shuffleArray(subtestItems));
    }
  }

  return grouped.map((q) => {
    const shuffledOpts = shuffleArray(q.options).map((opt, idx) => ({
      ...opt,
      key: OPTION_KEYS[idx],
    }));

    const correctOpt = shuffledOpts.find((o) => o.isCorrect);

    return {
      ...q,
      options: shuffledOpts,
      answer: q.subtest === "TKP" ? undefined : correctOpt?.key,
    };
  });
}

export function getPassingGradeTarget(
  subtest: Subtest,
  questionCount: number
): number {
  const pg = PASSING_GRADES[subtest];
  if (questionCount === pg.fullQuestionCount) {
    return pg.fullTarget;
  }
  if (questionCount === 5) {
    return pg.miniTarget;
  }
  const maxScore = questionCount * 5;
  return Math.ceil((pg.fullTarget / pg.fullMax) * maxScore);
}

export function calculateResults(
  questions: Question[],
  answers: Record<number, OptionKey>
): ExamCalculationResult {
  const buckets: Partial<
    Record<Subtest, { score: number; max: number; count: number }>
  > = {};
  let totalScore = 0;
  let maxTotalScore = 0;

  for (const q of questions) {
    if (!buckets[q.subtest]) {
      buckets[q.subtest] = { score: 0, max: 0, count: 0 };
    }
    const bucket = buckets[q.subtest]!;
    bucket.max += 5;
    bucket.count += 1;
    maxTotalScore += 5;

    const userKey = answers[q.id];
    if (!userKey) continue;

    const selectedOpt = q.options.find((o) => o.key === userKey);
    const earned = selectedOpt?.points ?? 0;
    bucket.score += earned;
    totalScore += earned;
  }

  const subtestScores: Partial<Record<Subtest, SubtestScore>> = {};
  let allPassed = true;

  for (const st of SUBTEST_ORDER) {
    const b = buckets[st];
    if (!b) continue;
    const target = getPassingGradeTarget(st, b.count);
    const passed = b.score >= target;
    if (!passed) {
      allPassed = false;
    }
    subtestScores[st] = {
      score: b.score,
      max: b.max,
      count: b.count,
      target,
      passed,
    };
  }

  return { subtestScores, totalScore, maxTotalScore, allPassed };
}
