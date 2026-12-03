import { TKP_QUESTIONS_PART_1 } from "./tkp-questions-part1";
import { TKP_QUESTIONS_PART_2 } from "./tkp-questions-part2";
import type { SeedQuestion } from "./types";

/**
 * 45 Soal HOTS TKP (Tes Karakteristik Pribadi) - Kisi-Kisi SKD CPNS 2026
 */
export const TKP_QUESTIONS: SeedQuestion[] = [
  ...TKP_QUESTIONS_PART_1,
  ...TKP_QUESTIONS_PART_2,
];
