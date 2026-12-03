import type { ExamMode, PassingGradeInfo, Subtest } from "@/types/exam";

export const PASSING_GRADES: Record<Subtest, PassingGradeInfo> = {
  TWK: {
    fullTarget: 65,
    fullMax: 150,
    fullQuestionCount: 30,
    miniTarget: 15,
    miniMax: 25,
    official: "65 / 150",
    officialPercent: "43,3%",
  },
  TIU: {
    fullTarget: 80,
    fullMax: 175,
    fullQuestionCount: 35,
    miniTarget: 15,
    miniMax: 25,
    official: "80 / 175",
    officialPercent: "45,7%",
  },
  TKP: {
    fullTarget: 166,
    fullMax: 225,
    fullQuestionCount: 45,
    miniTarget: 19,
    miniMax: 25,
    official: "166 / 225",
    officialPercent: "73,8%",
  },
};

export const EXAM_MODE_CONFIG: Record<
  ExamMode,
  {
    title: string;
    subtitle: string;
    durationMinutes: number;
    expectedQuestions: number;
  }
> = {
  FULL_110: {
    title: "Simulasi Penuh SKD CPNS (110 Soal)",
    subtitle:
      "Simulasi Penuh 110 Soal Acak Lintas Bank Soal SKD CPNS 2026 (KepmenPANRB No. 674/2026)",
    durationMinutes: 100,
    expectedQuestions: 110,
  },
  MINI_15: {
    title: "Simulasi Lengkap Mini (15 Soal)",
    subtitle: "Simulasi Lengkap Mini SKD CPNS 2026 (5 TWK, 5 TIU, 5 TKP)",
    durationMinutes: 15,
    expectedQuestions: 15,
  },
  TWK: {
    title: "Latihan Fokus TWK (30 Soal)",
    subtitle: "Latihan Fokus TWK — 30 Soal HOTS SKD CPNS 2026",
    durationMinutes: 30,
    expectedQuestions: 30,
  },
  TIU: {
    title: "Latihan Fokus TIU (35 Soal)",
    subtitle: "Latihan Fokus TIU — 35 Soal HOTS SKD CPNS 2026",
    durationMinutes: 30,
    expectedQuestions: 35,
  },
  TKP: {
    title: "Latihan Fokus TKP (45 Soal)",
    subtitle: "Latihan Fokus TKP — 45 Soal Skala 1–5 SKD CPNS 2026",
    durationMinutes: 40,
    expectedQuestions: 45,
  },
  BANK: {
    title: "Simulasi Bank Soal (110 Soal)",
    subtitle: "Simulasi Paket Bank Soal SKD CPNS 2026 (30 TWK, 35 TIU, 45 TKP)",
    durationMinutes: 100,
    expectedQuestions: 110,
  },
};
