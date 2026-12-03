export type Subtest = "TWK" | "TIU" | "TKP";

export type ExamMode = "FULL_110" | "MINI_15" | "TWK" | "TIU" | "TKP" | "BANK";

export type BankDifficulty = "STANDAR" | "MENENGAH" | "SULIT";

export type ScreenType = "home" | "exam" | "result";

export type OptionKey = "A" | "B" | "C" | "D" | "E";

export type DiscussionFilter = "ALL" | "WRONG" | Subtest;

export type DotPosition = "tl" | "tr" | "br" | "bl";

export type MatrixShape = "circle" | "square" | "triangle" | "diamond";

export type MatrixCount = 1 | 2 | 3;

export type MatrixStyle = "outline" | "striped" | "solid";

export interface SerialBoxSpec {
  angleDeg: number;
  dotPos: DotPosition;
  dotColor?: string;
  isQuestion?: boolean;
}

export interface MatrixCellSpec {
  shape: MatrixShape;
  count: MatrixCount;
  style: MatrixStyle;
}

export type QuestionVisual =
  | {
      type: "serial-sequence";
      items: SerialBoxSpec[];
    }
  | {
      type: "matrix-grid";
      rows: (MatrixCellSpec | null)[][];
    }
  | {
      type: "analogy-pair";
      leftA: MatrixCellSpec;
      leftB: MatrixCellSpec;
      rightA: MatrixCellSpec;
    };

export type OptionVisual =
  | {
      type: "serial-box";
      spec: SerialBoxSpec;
    }
  | {
      type: "matrix-option";
      spec: MatrixCellSpec;
    };

export interface QuestionOption {
  key: OptionKey;
  text?: string;
  visual?: OptionVisual;
  points: number;
  isCorrect: boolean;
}

export interface Question {
  id: number;
  code: string;
  subtest: Subtest;
  topic: string;
  text: string;
  visual?: QuestionVisual;
  isSvgOptions?: boolean;
  options: QuestionOption[];
  answer?: OptionKey;
  explanation: string;
}

export interface QuestionBankInfo {
  code: string;
  name: string;
  description: string;
  difficulty: BankDifficulty;
  totalQuestions: number;
  counts: Record<Subtest, number>;
}

export interface PassingGradeInfo {
  fullTarget: number;
  fullMax: number;
  fullQuestionCount: number;
  miniTarget: number;
  miniMax: number;
  official: string;
  officialPercent: string;
}

export interface SubtestScore {
  score: number;
  max: number;
  count: number;
  target: number;
  passed: boolean;
}

export interface ExamCalculationResult {
  subtestScores: Partial<Record<Subtest, SubtestScore>>;
  totalScore: number;
  maxTotalScore: number;
  allPassed: boolean;
}

export interface TryoutHistoryEntry {
  id: string;
  completedAt: string;
  mode: ExamMode;
  bankCode?: string;
  modeLabel: string;
  totalQuestions: number;
  answeredCount: number;
  totalScore: number;
  maxTotalScore: number;
  allPassed: boolean;
  timeRemainingSeconds: number;
  durationSeconds: number;
  shuffledQuestions?: boolean;
  shuffledOptions?: boolean;
  subtestScores: Partial<Record<Subtest, SubtestScore>>;
}

export interface BankSummary {
  connected: boolean;
  totalQuestions: number;
  counts: Record<Subtest, number>;
  banks: QuestionBankInfo[];
  error?: string;
}
