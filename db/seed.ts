import { config as loadEnv } from "dotenv";
import path from "path";
import { Pool } from "pg";
import { TWK_QUESTIONS } from "./seed-data/twk-questions";
import { TWK_QUESTIONS_BATCH_2 } from "./seed-data/twk-questions-batch2";
import { TWK_QUESTIONS_BATCH_3 } from "./seed-data/twk-questions-batch3";
import { TWK_QUESTIONS_BATCH_4 } from "./seed-data/twk-questions-batch4";
import { TIU_QUESTIONS } from "./seed-data/tiu-questions";
import { TIU_QUESTIONS_BATCH_2 } from "./seed-data/tiu-questions-batch2";
import { TIU_QUESTIONS_BATCH_3 } from "./seed-data/tiu-questions-batch3";
import { TIU_QUESTIONS_BATCH_4 } from "./seed-data/tiu-questions-batch4";
import { TKP_QUESTIONS } from "./seed-data/tkp-questions";
import { TKP_QUESTIONS_BATCH_2_PART_1 } from "./seed-data/tkp-questions-batch2-part1";
import { TKP_QUESTIONS_BATCH_2_PART_2 } from "./seed-data/tkp-questions-batch2-part2";
import { TKP_QUESTIONS_BATCH_3_PART_1 } from "./seed-data/tkp-questions-batch3-part1";
import { TKP_QUESTIONS_BATCH_3_PART_2 } from "./seed-data/tkp-questions-batch3-part2";
import { TKP_QUESTIONS_BATCH_4_PART_1 } from "./seed-data/tkp-questions-batch4-part1";
import { TKP_QUESTIONS_BATCH_4_PART_2 } from "./seed-data/tkp-questions-batch4-part2";
import type { SeedQuestion } from "./seed-data/types";

loadEnv({ path: path.resolve(process.cwd(), ".env.local") });
loadEnv();

const SUBTEST_SEEDS = [
  {
    code: "TWK",
    name: "Tes Wawasan Kebangsaan",
    scoringType: "BINARY",
    fullQuestionCount: 30,
    passingGradeFull: 65,
    maxScoreFull: 150,
    displayOrder: 1,
  },
  {
    code: "TIU",
    name: "Tes Intelegensia Umum",
    scoringType: "BINARY",
    fullQuestionCount: 35,
    passingGradeFull: 80,
    maxScoreFull: 175,
    displayOrder: 2,
  },
  {
    code: "TKP",
    name: "Tes Karakteristik Pribadi",
    scoringType: "SCALE",
    fullQuestionCount: 45,
    passingGradeFull: 166,
    maxScoreFull: 225,
    displayOrder: 3,
  },
] as const;

const BANK_SEEDS = [
  {
    code: "BANK_1",
    name: "Simulasi Bank Soal 1",
    description:
      "Paket dasar HOTS SKD CPNS 2026 mencakup Empat Konsensus Kebangsaan, silogisme, numerik cerita, figural matriks 3×3, dan BerAKHLAK.",
    difficulty: "STANDAR",
    displayOrder: 1,
  },
  {
    code: "BANK_2",
    name: "Simulasi Bank Soal 2",
    description:
      "Paket menengah dengan variasi kasus pelayanan publik, penalaran analitis, deret dua larik, figural analogi/matriks, dan literasi kebijakan.",
    difficulty: "MENENGAH",
    displayOrder: 2,
  },
  {
    code: "BANK_3",
    name: "Simulasi Bank Soal 3",
    description:
      "Paket tingkat sulit (HOTS lanjutan): konflik norma konstitusi, silogisme majemuk, aljabar & peluang komplemen, matriks pusat/rotasi bertingkat, serta dilema etis ASN berlapis.",
    difficulty: "SULIT",
    displayOrder: 3,
  },
  {
    code: "BANK_4",
    name: "Simulasi Bank Soal 4",
    description:
      "Paket HOTS + lanjutan (C5–C6): sengketa kewenangan konstitusional & geopolitik digital, silogisme biimplikasi/De Morgan, deret 3-larik & analitis 2D, matriks 3×3 non-sudut, serta krisis tata kelola AI & integritas ASN tingkat tinggi.",
    difficulty: "SULIT",
    displayOrder: 4,
  },
] as const;

type BankCode = (typeof BANK_SEEDS)[number]["code"];

interface SeedQuestionWithBank extends SeedQuestion {
  bankCode: BankCode;
}

function attachBank(
  questions: SeedQuestion[],
  bankCode: BankCode
): SeedQuestionWithBank[] {
  return questions.map((q) => ({ ...q, bankCode }));
}

function validateSeedQuestions(allQuestions: SeedQuestionWithBank[]) {
  const seenCodes = new Set<string>();
  const bankCounts: Record<string, { TWK: number; TIU: number; TKP: number }> =
    {};

  for (const b of BANK_SEEDS) {
    bankCounts[b.code] = { TWK: 0, TIU: 0, TKP: 0 };
  }

  for (const q of allQuestions) {
    if (seenCodes.has(q.code)) {
      throw new Error(`Kode soal duplikat ditemukan: ${q.code}`);
    }
    seenCodes.add(q.code);
    bankCounts[q.bankCode][q.subtest]++;

    if (q.options.length !== 5) {
      throw new Error(
        `Soal ${q.code} harus memiliki tepat 5 opsi (ditemukan ${q.options.length})`
      );
    }

    const keys = q.options
      .map((o) => o.key)
      .sort()
      .join("");
    if (keys !== "ABCDE") {
      throw new Error(
        `Opsi soal ${q.code} harus lengkap A-E (ditemukan ${keys})`
      );
    }

    const correctCount = q.options.filter((o) => o.isCorrect).length;
    if (correctCount !== 1) {
      throw new Error(
        `Soal ${q.code} harus memiliki tepat 1 opsi isCorrect=true (ditemukan ${correctCount})`
      );
    }

    if (q.subtest === "TKP") {
      const pts = q.options
        .map((o) => o.points)
        .sort((a, b) => a - b)
        .join(",");
      if (pts !== "1,2,3,4,5") {
        throw new Error(
          `Soal TKP ${q.code} harus memiliki bobot unik 1..5 (ditemukan ${pts})`
        );
      }
    } else {
      const pts = q.options
        .map((o) => o.points)
        .sort((a, b) => a - b)
        .join(",");
      if (pts !== "0,0,0,0,5") {
        throw new Error(
          `Soal ${q.subtest} ${q.code} harus memiliki 1 opsi bernilai 5 dan 4 opsi bernilai 0 (ditemukan ${pts})`
        );
      }
    }

    if (q.subtest === "TIU" && !q.explanation.includes("\n\nCara Cepat:")) {
      throw new Error(`Soal TIU ${q.code} belum memiliki bagian Cara Cepat`);
    }
  }

  for (const b of BANK_SEEDS) {
    const c = bankCounts[b.code];
    if (c.TWK !== 30 || c.TIU !== 35 || c.TKP !== 45) {
      throw new Error(
        `Komposisi ${b.code} tidak tepat 110 soal: TWK=${c.TWK}, TIU=${c.TIU}, TKP=${c.TKP}`
      );
    }
  }
}

export async function runSeed(existingPool?: Pool) {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl && !existingPool) {
    throw new Error(
      "DATABASE_URL belum diatur. Pastikan file .env.local berisi DATABASE_URL."
    );
  }

  const allQuestions: SeedQuestionWithBank[] = [
    ...attachBank(TWK_QUESTIONS, "BANK_1"),
    ...attachBank(TIU_QUESTIONS, "BANK_1"),
    ...attachBank(TKP_QUESTIONS, "BANK_1"),
    ...attachBank(TWK_QUESTIONS_BATCH_2, "BANK_2"),
    ...attachBank(TIU_QUESTIONS_BATCH_2, "BANK_2"),
    ...attachBank(TKP_QUESTIONS_BATCH_2_PART_1, "BANK_2"),
    ...attachBank(TKP_QUESTIONS_BATCH_2_PART_2, "BANK_2"),
    ...attachBank(TWK_QUESTIONS_BATCH_3, "BANK_3"),
    ...attachBank(TIU_QUESTIONS_BATCH_3, "BANK_3"),
    ...attachBank(TKP_QUESTIONS_BATCH_3_PART_1, "BANK_3"),
    ...attachBank(TKP_QUESTIONS_BATCH_3_PART_2, "BANK_3"),
    ...attachBank(TWK_QUESTIONS_BATCH_4, "BANK_4"),
    ...attachBank(TIU_QUESTIONS_BATCH_4, "BANK_4"),
    ...attachBank(TKP_QUESTIONS_BATCH_4_PART_1, "BANK_4"),
    ...attachBank(TKP_QUESTIONS_BATCH_4_PART_2, "BANK_4"),
  ];
  validateSeedQuestions(allQuestions);

  const pool = existingPool ?? new Pool({ connectionString: databaseUrl });
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // 1. Seed tabel subtests
    for (const st of SUBTEST_SEEDS) {
      await client.query(
        `INSERT INTO subtests (
          code, name, scoring_type, full_question_count,
          passing_grade_full, max_score_full, display_order
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (code) DO UPDATE SET
          name = EXCLUDED.name,
          scoring_type = EXCLUDED.scoring_type,
          full_question_count = EXCLUDED.full_question_count,
          passing_grade_full = EXCLUDED.passing_grade_full,
          max_score_full = EXCLUDED.max_score_full,
          display_order = EXCLUDED.display_order`,
        [
          st.code,
          st.name,
          st.scoringType,
          st.fullQuestionCount,
          st.passingGradeFull,
          st.maxScoreFull,
          st.displayOrder,
        ]
      );
    }

    // 2. Seed tabel question_banks
    const bankIdMap = new Map<string, number>();
    for (const bank of BANK_SEEDS) {
      const res = await client.query<{ id: number }>(
        `INSERT INTO question_banks (
          code, name, description, difficulty, display_order
        )
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (code) DO UPDATE SET
          name = EXCLUDED.name,
          description = EXCLUDED.description,
          difficulty = EXCLUDED.difficulty,
          display_order = EXCLUDED.display_order
        RETURNING id`,
        [
          bank.code,
          bank.name,
          bank.description,
          bank.difficulty,
          bank.displayOrder,
        ]
      );
      bankIdMap.set(bank.code, res.rows[0].id);
    }

    // 3. Seed tabel topics secara unik (normalisasi, tanpa duplikasi teks topik)
    const topicIdMap = new Map<string, number>();
    for (const q of allQuestions) {
      const mapKey = `${q.subtest}::${q.topic}`;
      if (!topicIdMap.has(mapKey)) {
        const res = await client.query<{ id: number }>(
          `INSERT INTO topics (subtest_code, name)
           VALUES ($1, $2)
           ON CONFLICT (subtest_code, name) DO UPDATE SET name = EXCLUDED.name
           RETURNING id`,
          [q.subtest, q.topic]
        );
        topicIdMap.set(mapKey, res.rows[0].id);
      }
    }

    // 4. Seed tabel questions & question_options secara idempoten
    for (const q of allQuestions) {
      const topicId = topicIdMap.get(`${q.subtest}::${q.topic}`)!;
      const bankId = bankIdMap.get(q.bankCode)!;
      const qRes = await client.query<{ id: number }>(
        `INSERT INTO questions (
          code, bank_id, topic_id, prompt, visual_json, is_svg_options, explanation
        )
        VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7)
        ON CONFLICT (code) DO UPDATE SET
          bank_id = EXCLUDED.bank_id,
          topic_id = EXCLUDED.topic_id,
          prompt = EXCLUDED.prompt,
          visual_json = EXCLUDED.visual_json,
          is_svg_options = EXCLUDED.is_svg_options,
          explanation = EXCLUDED.explanation,
          updated_at = NOW()
        RETURNING id`,
        [
          q.code,
          bankId,
          topicId,
          q.prompt,
          q.visual ? JSON.stringify(q.visual) : null,
          Boolean(q.isSvgOptions),
          q.explanation,
        ]
      );

      const questionId = qRes.rows[0].id;

      await client.query(
        `UPDATE question_options SET is_correct = FALSE WHERE question_id = $1`,
        [questionId]
      );

      for (const opt of q.options) {
        await client.query(
          `INSERT INTO question_options (
            question_id, option_key, label_text, visual_json, points, is_correct
          )
          VALUES ($1, $2, $3, $4::jsonb, $5, $6)
          ON CONFLICT (question_id, option_key) DO UPDATE SET
            label_text = EXCLUDED.label_text,
            visual_json = EXCLUDED.visual_json,
            points = EXCLUDED.points,
            is_correct = EXCLUDED.is_correct`,
          [
            questionId,
            opt.key,
            opt.text ?? null,
            opt.visual ? JSON.stringify(opt.visual) : null,
            opt.points,
            opt.isCorrect,
          ]
        );
      }
    }

    // Pastikan kolom bank_id menjadi NOT NULL setelah seluruh soal terpetakan
    await client.query(
      `ALTER TABLE questions ALTER COLUMN bank_id SET NOT NULL`
    );

    await client.query("COMMIT");

    const bankSummaryRes = await client.query<{
      bank_code: string;
      bank_name: string;
      difficulty: string;
      total: string;
    }>(
      `SELECT qb.code AS bank_code, qb.name AS bank_name, qb.difficulty, COUNT(q.id)::text AS total
       FROM question_banks qb
       LEFT JOIN questions q ON q.bank_id = qb.id
       GROUP BY qb.id
       ORDER BY qb.display_order`
    );

    const subtestSummaryRes = await client.query<{
      subtest_code: string;
      total: string;
    }>(
      `SELECT t.subtest_code, COUNT(q.id)::text AS total
       FROM questions q
       JOIN topics t ON t.id = q.topic_id
       JOIN subtests s ON s.code = t.subtest_code
       GROUP BY t.subtest_code, s.display_order
       ORDER BY s.display_order`
    );

    let grandTotal = 0;
    console.log("Seeding bank soal PostgreSQL selesai:");
    for (const row of bankSummaryRes.rows) {
      console.log(
        `  - ${row.bank_name} [${row.bank_code} | ${row.difficulty}]: ${row.total} soal`
      );
    }
    for (const row of subtestSummaryRes.rows) {
      grandTotal += Number(row.total);
      console.log(`  - Subtes ${row.subtest_code}: ${row.total} soal`);
    }
    console.log(`  - Total keseluruhan: ${grandTotal} soal`);
    console.log(`  - Total topik unik: ${topicIdMap.size}`);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
    if (!existingPool) {
      await pool.end();
    }
  }
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(__filename);

if (isDirectRun) {
  runSeed().catch((err) => {
    console.error("Gagal seeding database:", err);
    process.exit(1);
  });
}
