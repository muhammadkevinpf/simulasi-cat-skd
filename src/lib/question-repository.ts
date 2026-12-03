import { getPool } from "@/lib/db";
import { prepareExamQuestions, shuffleArray } from "@/lib/exam-utils";
import {
  getOrLoadQuestionSnapshot,
  type CachedQuestionItem,
  type CacheStatus,
} from "@/lib/question-cache";
import type {
  BankDifficulty,
  BankSummary,
  ExamMode,
  OptionKey,
  OptionVisual,
  Question,
  QuestionBankInfo,
  QuestionOption,
  QuestionVisual,
  Subtest,
} from "@/types/exam";

const SUBTEST_ORDER: Subtest[] = ["TWK", "TIU", "TKP"];

interface FullQuestionRow {
  question_id: number;
  question_code: string;
  bank_code: string;
  subtest_code: Subtest;
  topic_name: string;
  prompt: string;
  question_visual: QuestionVisual | null;
  is_svg_options: boolean;
  explanation: string;
  option_key: OptionKey;
  label_text: string | null;
  option_visual: OptionVisual | null;
  points: number;
  is_correct: boolean;
}

/**
 * Memuat seluruh pool bank soal + metadata subtes & bank dari PostgreSQL dalam 1 kali trip.
 * Fungsi ini hanya dipanggil ketika server-side cache kosong (MISS) atau kedaluwarsa.
 */
async function loadFullBankSnapshotFromPostgres(): Promise<{
  items: CachedQuestionItem[];
  summary: BankSummary;
  subtestQuotas: Record<Subtest, number>;
}> {
  const pool = getPool();

  const [subtestsRes, banksRes, questionsRes] = await Promise.all([
    pool.query<{ code: Subtest; full_question_count: number }>(
      `SELECT code, full_question_count
       FROM subtests
       ORDER BY display_order ASC`
    ),
    pool.query<{
      code: string;
      name: string;
      description: string;
      difficulty: BankDifficulty;
      twk_count: string;
      tiu_count: string;
      tkp_count: string;
    }>(
      `SELECT
         qb.code,
         qb.name,
         qb.description,
         qb.difficulty,
         COUNT(q.id) FILTER (WHERE t.subtest_code = 'TWK')::text AS twk_count,
         COUNT(q.id) FILTER (WHERE t.subtest_code = 'TIU')::text AS tiu_count,
         COUNT(q.id) FILTER (WHERE t.subtest_code = 'TKP')::text AS tkp_count
       FROM question_banks qb
       LEFT JOIN questions q ON q.bank_id = qb.id
       LEFT JOIN topics t ON t.id = q.topic_id
       GROUP BY qb.id
       ORDER BY qb.display_order ASC`
    ),
    pool.query<FullQuestionRow>(
      `SELECT
         q.id AS question_id,
         q.code AS question_code,
         qb.code AS bank_code,
         t.subtest_code,
         t.name AS topic_name,
         q.prompt,
         q.visual_json AS question_visual,
         q.is_svg_options,
         q.explanation,
         o.option_key,
         o.label_text,
         o.visual_json AS option_visual,
         o.points,
         o.is_correct
       FROM questions q
       JOIN question_banks qb ON qb.id = q.bank_id
       JOIN topics t ON t.id = q.topic_id
       JOIN subtests s ON s.code = t.subtest_code
       JOIN question_options o ON o.question_id = q.id
       ORDER BY s.display_order ASC, q.code ASC, o.option_key ASC`
    ),
  ]);

  const subtestQuotas: Record<Subtest, number> = { TWK: 30, TIU: 35, TKP: 45 };
  for (const row of subtestsRes.rows) {
    subtestQuotas[row.code] = Number(row.full_question_count);
  }

  const banks: QuestionBankInfo[] = banksRes.rows.map((row) => {
    const twk = Number(row.twk_count);
    const tiu = Number(row.tiu_count);
    const tkp = Number(row.tkp_count);
    return {
      code: row.code,
      name: row.name,
      description: row.description,
      difficulty: row.difficulty,
      totalQuestions: twk + tiu + tkp,
      counts: { TWK: twk, TIU: tiu, TKP: tkp },
    };
  });

  const itemMap = new Map<number, CachedQuestionItem>();
  const counts: Record<Subtest, number> = { TWK: 0, TIU: 0, TKP: 0 };

  for (const row of questionsRes.rows) {
    let entry = itemMap.get(row.question_id);
    if (!entry) {
      counts[row.subtest_code] += 1;
      entry = {
        bankCode: row.bank_code,
        question: {
          id: row.question_id,
          code: row.question_code,
          subtest: row.subtest_code,
          topic: row.topic_name,
          text: row.prompt,
          visual: row.question_visual ?? undefined,
          isSvgOptions: row.is_svg_options,
          options: [],
          explanation: row.explanation,
        },
      };
      itemMap.set(row.question_id, entry);
    }

    const opt: QuestionOption = {
      key: row.option_key,
      text: row.label_text ?? undefined,
      visual: row.option_visual ?? undefined,
      points: row.points,
      isCorrect: row.is_correct,
    };
    entry.question.options.push(opt);

    if (row.subtest_code !== "TKP" && row.is_correct) {
      entry.question.answer = row.option_key;
    }
  }

  const summary: BankSummary = {
    connected: true,
    totalQuestions: counts.TWK + counts.TIU + counts.TKP,
    counts,
    banks,
  };

  return {
    items: Array.from(itemMap.values()),
    summary,
    subtestQuotas,
  };
}

export async function getBankSummary(): Promise<BankSummary> {
  try {
    const { snapshot } = await getOrLoadQuestionSnapshot(
      loadFullBankSnapshotFromPostgres
    );
    return snapshot.summary;
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal terhubung ke PostgreSQL";
    return {
      connected: false,
      totalQuestions: 0,
      counts: { TWK: 0, TIU: 0, TKP: 0 },
      banks: [],
      error: message,
    };
  }
}

/**
 * Mengambil paket soal acak dari server-side cache (0 query PostgreSQL saat HIT).
 * - Menyaring berdasarkan mode / bankCode
 * - Mengambil sampel acak sesuai kuota tiap subtes (30/35/45 atau 5/5/5)
 * - Mengacak urutan soal per subtes dan opsi jawaban A-E beserta pemetaan ulang kunci jawaban
 */
export async function getRandomizedExamQuestions(
  mode: ExamMode,
  bankCode?: string
): Promise<{
  questions: Question[];
  cacheStatus: CacheStatus;
  cachedAt: string;
}> {
  const { snapshot, cacheStatus } = await getOrLoadQuestionSnapshot(
    loadFullBankSnapshotFromPostgres
  );

  const isMini = mode === "MINI_15";
  const isSingleSubtest = mode === "TWK" || mode === "TIU" || mode === "TKP";
  const isSpecificBank = mode === "BANK" && Boolean(bankCode);

  const poolItems = isSpecificBank
    ? snapshot.items.filter((item) => item.bankCode === bankCode)
    : snapshot.items;

  const targetSubtests: Subtest[] = isSingleSubtest ? [mode] : SUBTEST_ORDER;
  const sampled: Question[] = [];

  for (const subtest of targetSubtests) {
    const candidates = poolItems
      .filter((item) => item.question.subtest === subtest)
      .map((item) => item.question);

    const quota = isMini ? 5 : snapshot.subtestQuotas[subtest];
    const picked = shuffleArray(candidates).slice(0, quota);
    sampled.push(...picked);
  }

  return {
    questions: prepareExamQuestions(sampled),
    cacheStatus,
    cachedAt: snapshot.loadedAt,
  };
}
