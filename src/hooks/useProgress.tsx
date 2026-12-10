import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ProgressState } from '../types';

const STORAGE_KEY = 'bf_exam_progress_v1';

const DEFAULT_STATE: ProgressState = {
  version: 1,
  completedLessons: [],
  passedTasks: {},
  solvedTraps: [],
  passedMocks: {},
  quizCorrectIds: [],
};

export const VALID_LESSON_IDS = new Set([
  'tvm',
  'risk-return',
  'stocks-valuation',
  'cost-of-capital',
  'capital-budgeting',
  'fcf-tcja',
]);

export const TOTAL_LESSON_MODULES = VALID_LESSON_IDS.size;
export const TOTAL_PRACTICE_TASKS = 18; // 3 auto-graded numerical problems per module
export const TOTAL_TRAPS = 15;
export const TOTAL_MOCK_EXAMS = 4;
export const TOTAL_QUIZ_QUESTIONS = 40;

interface ProgressContextValue {
  progress: ProgressState;
  readinessPercent: number;
  toggleLessonComplete: (id: string) => void;
  recordTaskPass: (taskId: string, scorePct: number) => void;
  recordTrapSolved: (trapId: string) => void;
  recordMockScore: (examId: string, scorePct: number) => void;
  recordQuizCorrect: (questionIds: string[]) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProgressState>;
        if (parsed && parsed.version === 1) {
          return {
            version: 1,
            completedLessons: Array.isArray(parsed.completedLessons)
              ? parsed.completedLessons
              : [],
            passedTasks: parsed.passedTasks ?? {},
            solvedTraps: Array.isArray(parsed.solvedTraps) ? parsed.solvedTraps : [],
            passedMocks: parsed.passedMocks ?? {},
            quizCorrectIds: Array.isArray(parsed.quizCorrectIds)
              ? parsed.quizCorrectIds
              : [],
          };
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const toggleLessonComplete = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(id);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((x) => x !== id)
          : [...prev.completedLessons, id],
      };
    });
  }, []);

  const recordTaskPass = useCallback((taskId: string, scorePct: number) => {
    setProgress((prev) => {
      const best = Math.max(prev.passedTasks[taskId] ?? 0, scorePct);
      if (prev.passedTasks[taskId] === best) return prev;
      return {
        ...prev,
        passedTasks: { ...prev.passedTasks, [taskId]: best },
      };
    });
  }, []);

  const recordTrapSolved = useCallback((trapId: string) => {
    setProgress((prev) => {
      if (prev.solvedTraps.includes(trapId)) return prev;
      return {
        ...prev,
        solvedTraps: [...prev.solvedTraps, trapId],
      };
    });
  }, []);

  const recordMockScore = useCallback((examId: string, scorePct: number) => {
    setProgress((prev) => {
      const best = Math.max(prev.passedMocks[examId] ?? 0, scorePct);
      if (prev.passedMocks[examId] === best) return prev;
      return {
        ...prev,
        passedMocks: { ...prev.passedMocks, [examId]: best },
      };
    });
  }, []);

  const recordQuizCorrect = useCallback((questionIds: string[]) => {
    setProgress((prev) => {
      const merged = Array.from(new Set([...prev.quizCorrectIds, ...questionIds]));
      if (merged.length === prev.quizCorrectIds.length) return prev;
      return {
        ...prev,
        quizCorrectIds: merged,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE);
  }, []);

  const readinessPercent = useMemo(() => {
    const lessonRatio =
      progress.completedLessons.filter((id) => VALID_LESSON_IDS.has(id)).length /
      TOTAL_LESSON_MODULES;
    const taskCount = Object.values(progress.passedTasks).filter((s) => s >= 100).length;
    const taskRatio = Math.min(1, taskCount / TOTAL_PRACTICE_TASKS);
    const trapRatio = Math.min(1, progress.solvedTraps.length / TOTAL_TRAPS);
    const mockCount = Object.values(progress.passedMocks).filter((s) => s >= 60).length;
    const mockRatio = Math.min(1, mockCount / TOTAL_MOCK_EXAMS);
    const quizRatio = Math.min(1, progress.quizCorrectIds.length / TOTAL_QUIZ_QUESTIONS);

    const score =
      lessonRatio * 0.25 +
      taskRatio * 0.25 +
      trapRatio * 0.2 +
      mockRatio * 0.15 +
      quizRatio * 0.15;

    return Math.round(score * 100);
  }, [progress]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        readinessPercent,
        toggleLessonComplete,
        recordTaskPass,
        recordTrapSolved,
        recordMockScore,
        recordQuizCorrect,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
