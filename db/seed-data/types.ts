import type {
  OptionKey,
  OptionVisual,
  QuestionVisual,
  Subtest,
} from "../../src/types/exam";

export interface SeedOption {
  key: OptionKey;
  text?: string;
  visual?: OptionVisual;
  points: number;
  isCorrect: boolean;
}

export interface SeedQuestion {
  code: string;
  subtest: Subtest;
  topic: string;
  prompt: string;
  visual?: QuestionVisual;
  isSvgOptions?: boolean;
  options: SeedOption[];
  explanation: string;
}

export function makeBinaryOptions(
  items: { key: OptionKey; text?: string; visual?: OptionVisual }[],
  answer: OptionKey
): SeedOption[] {
  return items.map((item) => ({
    key: item.key,
    text: item.text,
    visual: item.visual,
    points: item.key === answer ? 5 : 0,
    isCorrect: item.key === answer,
  }));
}

export function makeTkpOptions(
  items: { key: OptionKey; text: string; points: 1 | 2 | 3 | 4 | 5 }[]
): SeedOption[] {
  return items.map((item) => ({
    key: item.key,
    text: item.text,
    points: item.points,
    isCorrect: item.points === 5,
  }));
}
