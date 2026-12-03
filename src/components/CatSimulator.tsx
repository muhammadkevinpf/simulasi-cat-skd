"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { EXAM_MODE_CONFIG } from "@/data/passing-grades";
import { calculateResults } from "@/lib/exam-utils";
import {
  clearTryoutHistory,
  deleteTryoutHistoryEntry,
  getServerTryoutHistorySnapshot,
  getTryoutHistorySnapshot,
  saveTryoutHistoryEntry,
  subscribeTryoutHistory,
} from "@/lib/history-storage";
import type {
  BankSummary,
  DiscussionFilter,
  ExamMode,
  OptionKey,
  Question,
  QuestionBankInfo,
  ScreenType,
  TryoutHistoryEntry,
} from "@/types/exam";
import { HomeScreen } from "@/components/home/HomeScreen";
import { ExamScreen } from "@/components/exam/ExamScreen";
import { FinishConfirmModal } from "@/components/exam/FinishConfirmModal";
import { ResultScreen } from "@/components/result/ResultScreen";

interface CatSimulatorProps {
  initialBankSummary: BankSummary;
}

function resolveExamLabels(mode: ExamMode, bank?: QuestionBankInfo) {
  if (mode === "BANK" && bank) {
    return {
      title: `${bank.name} (${bank.totalQuestions} Soal)`,
      subtitle: `${bank.name} — SKD CPNS 2026 (${bank.counts.TWK} TWK, ${bank.counts.TIU} TIU, ${bank.counts.TKP} TKP)`,
    };
  }
  return {
    title: EXAM_MODE_CONFIG[mode].title,
    subtitle: EXAM_MODE_CONFIG[mode].subtitle,
  };
}

export function CatSimulator({ initialBankSummary }: CatSimulatorProps) {
  const [screen, setScreen] = useState<ScreenType>("home");
  const [mode, setMode] = useState<ExamMode>("FULL_110");
  const [selectedBank, setSelectedBank] = useState<QuestionBankInfo | undefined>(
    undefined
  );
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, OptionKey>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isFinishModalOpen, setIsFinishModalOpen] = useState<boolean>(false);
  const [discussionFilter, setDiscussionFilter] =
    useState<DiscussionFilter>("ALL");
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const history = useSyncExternalStore(
    subscribeTryoutHistory,
    getTryoutHistorySnapshot,
    getServerTryoutHistorySnapshot
  );

  // Ref untuk akses state terkini dari callback timer tanpa stale closure
  const timerSecondsRef = useRef<number>(0);
  const durationSecondsRef = useRef<number>(0);
  const questionsRef = useRef<Question[]>([]);
  const answersRef = useRef<Record<number, OptionKey>>({});
  const modeRef = useRef<ExamMode>("FULL_110");
  const selectedBankRef = useRef<QuestionBankInfo | undefined>(undefined);
  const hasSavedResultRef = useRef<boolean>(false);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const finishExam = useCallback(() => {
    setIsFinishModalOpen(false);
    setDiscussionFilter("ALL");

    if (!hasSavedResultRef.current && questionsRef.current.length > 0) {
      hasSavedResultRef.current = true;
      const activeQuestions = questionsRef.current;
      const activeAnswers = answersRef.current;
      const activeMode = modeRef.current;
      const activeBank = selectedBankRef.current;
      const result = calculateResults(activeQuestions, activeAnswers);
      const answeredCount = activeQuestions.filter((q) =>
        Boolean(activeAnswers[q.id])
      ).length;
      const labels = resolveExamLabels(activeMode, activeBank);

      const entry: TryoutHistoryEntry = {
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        completedAt: new Date().toISOString(),
        mode: activeMode,
        bankCode: activeBank?.code,
        modeLabel: labels.title,
        totalQuestions: activeQuestions.length,
        answeredCount,
        totalScore: result.totalScore,
        maxTotalScore: result.maxTotalScore,
        allPassed: result.allPassed,
        timeRemainingSeconds: timerSecondsRef.current,
        durationSeconds: durationSecondsRef.current,
        shuffledQuestions: true,
        shuffledOptions: true,
        subtestScores: result.subtestScores,
      };

      saveTryoutHistoryEntry(entry);
    }

    setScreen("result");
    scrollToTop();
  }, [scrollToTop]);

  // Countdown timer saat berada di layar ujian
  useEffect(() => {
    if (screen !== "exam") return;

    const interval = setInterval(() => {
      if (timerSecondsRef.current <= 1) {
        timerSecondsRef.current = 0;
        setTimerSeconds(0);
        clearInterval(interval);
        finishExam();
      } else {
        timerSecondsRef.current -= 1;
        setTimerSeconds(timerSecondsRef.current);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [screen, finishExam]);

  const handleStartExam = useCallback(
    async (selectedMode: ExamMode, bank?: QuestionBankInfo) => {
      const key =
        selectedMode === "BANK" && bank
          ? `BANK:${bank.code}`
          : selectedMode;
      setLoadingKey(key);
      setErrorMessage(null);

      try {
        const params = new URLSearchParams({ mode: selectedMode });
        if (selectedMode === "BANK" && bank) {
          params.set("bankCode", bank.code);
        }

        const res = await fetch(`/api/questions?${params.toString()}`, {
          cache: "no-store",
        });
        const payload = await res.json();

        if (!res.ok) {
          throw new Error(
            payload?.error || "Gagal memuat soal dari database."
          );
        }

        const loadedQuestions: Question[] = payload.questions;
        const initialSeconds =
          EXAM_MODE_CONFIG[selectedMode].durationMinutes * 60;

        modeRef.current = selectedMode;
        selectedBankRef.current = bank;
        questionsRef.current = loadedQuestions;
        answersRef.current = {};
        timerSecondsRef.current = initialSeconds;
        durationSecondsRef.current = initialSeconds;
        hasSavedResultRef.current = false;

        setMode(selectedMode);
        setSelectedBank(bank);
        setQuestions(loadedQuestions);
        setCurrentIndex(0);
        setAnswers({});
        setFlagged({});
        setTimerSeconds(initialSeconds);
        setIsFinishModalOpen(false);
        setDiscussionFilter("ALL");
        setScreen("exam");
        scrollToTop();
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat menghubungi database."
        );
      } finally {
        setLoadingKey(null);
      }
    },
    [scrollToTop]
  );

  const handleRetryExam = useCallback(() => {
    void handleStartExam(mode, selectedBank);
  }, [handleStartExam, mode, selectedBank]);

  const handleGoHome = useCallback(() => {
    setIsFinishModalOpen(false);
    setScreen("home");
    scrollToTop();
  }, [scrollToTop]);

  const handleSelectOption = useCallback(
    (key: OptionKey) => {
      const currentQuestion = questions[currentIndex];
      if (!currentQuestion) return;
      setAnswers((prev) => {
        const next = { ...prev, [currentQuestion.id]: key };
        answersRef.current = next;
        return next;
      });
    },
    [questions, currentIndex]
  );

  const handleToggleFlag = useCallback(() => {
    const currentQuestion = questions[currentIndex];
    if (!currentQuestion) return;
    setFlagged((prev) => {
      const next = { ...prev };
      if (next[currentQuestion.id]) {
        delete next[currentQuestion.id];
      } else {
        next[currentQuestion.id] = true;
      }
      return next;
    });
  }, [questions, currentIndex]);

  const handlePrevQuestion = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleSaveAndNext = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinishModalOpen(true);
    }
  }, [currentIndex, questions.length]);

  const handleJumpToQuestion = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const activeLabels = resolveExamLabels(mode, selectedBank);

  if (screen === "home") {
    return (
      <HomeScreen
        bankSummary={initialBankSummary}
        loadingKey={loadingKey}
        errorMessage={errorMessage}
        history={history}
        onStartExam={handleStartExam}
        onDeleteHistoryEntry={deleteTryoutHistoryEntry}
        onClearHistory={clearTryoutHistory}
      />
    );
  }

  if (screen === "result") {
    return (
      <ResultScreen
        examSubtitle={activeLabels.subtitle}
        questions={questions}
        answers={answers}
        timerSeconds={timerSeconds}
        discussionFilter={discussionFilter}
        onChangeDiscussionFilter={setDiscussionFilter}
        onRetry={handleRetryExam}
        onGoHome={handleGoHome}
      />
    );
  }

  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const flaggedCount = questions.filter((q) => Boolean(flagged[q.id])).length;
  const unansweredCount = questions.length - answeredCount;

  return (
    <>
      {questions.length > 0 && (
        <ExamScreen
          examTitle={activeLabels.title}
          questions={questions}
          currentIndex={currentIndex}
          answers={answers}
          flagged={flagged}
          timerSeconds={timerSeconds}
          onSelectOption={handleSelectOption}
          onToggleFlag={handleToggleFlag}
          onPrev={handlePrevQuestion}
          onSaveAndNext={handleSaveAndNext}
          onJumpToQuestion={handleJumpToQuestion}
          onOpenFinishModal={() => setIsFinishModalOpen(true)}
        />
      )}

      <FinishConfirmModal
        isOpen={isFinishModalOpen}
        answeredCount={answeredCount}
        flaggedCount={flaggedCount}
        unansweredCount={unansweredCount}
        onCancel={() => setIsFinishModalOpen(false)}
        onConfirm={finishExam}
      />
    </>
  );
}
