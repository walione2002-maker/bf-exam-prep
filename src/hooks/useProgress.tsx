import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ALL_LESSON_MODULES } from '../data/lessonsRegistry';
import { MOCK_EXAMS } from '../data/modules/mockExamsData';
import { QUIZ_QUESTIONS } from '../data/modules/quizData';
import { TRAP_HUNTER_ITEMS } from '../data/modules/trapHunterData';
import type { ProgressState } from '../types';
import {
  clearRemoteUserData,
  fetchRemoteUserData,
  mergeProgressStates,
  queueRemoteSave,
  subscribeSyncStatus,
  type SyncStatus,
} from '../utils/ipSync';

const STORAGE_KEY = 'bf_exam_progress_v1';

const DEFAULT_STATE: ProgressState = {
  version: 1,
  completedLessons: [],
  passedTasks: {},
  solvedConceptChecks: [],
  solvedTraps: [],
  passedMocks: {},
  quizCorrectIds: [],
};

export const VALID_LESSON_IDS = new Set<string>(ALL_LESSON_MODULES.map((m) => m.id));

export const TOTAL_LESSON_MODULES = ALL_LESSON_MODULES.length;
export const TOTAL_PRACTICE_TASKS = ALL_LESSON_MODULES.reduce(
  (acc, m) => acc + m.practiceProblems.length,
  0
);
export const TOTAL_CONCEPT_CHECKS = ALL_LESSON_MODULES.reduce(
  (acc, m) => acc + (m.conceptSections?.length ?? 0) * 2,
  0
);
export const TOTAL_TRAPS = TRAP_HUNTER_ITEMS.length;
export const TOTAL_MOCK_EXAMS = MOCK_EXAMS.length;
export const TOTAL_QUIZ_QUESTIONS = QUIZ_QUESTIONS.length;

interface ProgressContextValue {
  progress: ProgressState;
  readinessPercent: number;
  syncStatus: SyncStatus;
  toggleLessonComplete: (id: string) => void;
  recordTaskPass: (taskId: string, scorePct: number) => void;
  recordConceptCheckPass: (checkId: string) => void;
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
            solvedConceptChecks: Array.isArray(parsed.solvedConceptChecks)
              ? parsed.solvedConceptChecks
              : [],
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

  const [syncStatus, setSyncStatus] = useState<SyncStatus>('loading');
  const didResetRef = useRef(false);

  useEffect(() => subscribeSyncStatus(setSyncStatus), []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    let active = true;
    void fetchRemoteUserData().then((res) => {
      if (!active || didResetRef.current) return;
      if (res.found && res.state?.progress) {
        const remoteProg = res.state.progress;
        setProgress((prev) => {
          const merged = mergeProgressStates(prev, remoteProg);
          if (JSON.stringify(merged) !== JSON.stringify(remoteProg)) {
            queueRemoteSave({ progress: merged });
          }
          return merged;
        });
      } else if (!res.offline) {
        setProgress((prev) => {
          const hasAnyLocal =
            prev.completedLessons.length > 0 ||
            Object.keys(prev.passedTasks).length > 0 ||
            (prev.solvedConceptChecks?.length ?? 0) > 0 ||
            prev.solvedTraps.length > 0 ||
            Object.keys(prev.passedMocks).length > 0 ||
            prev.quizCorrectIds.length > 0;
          if (hasAnyLocal) {
            queueRemoteSave({ progress: prev });
          }
          return prev;
        });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleLessonComplete = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(id);
      const next: ProgressState = {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((x) => x !== id)
          : [...prev.completedLessons, id],
      };
      queueRemoteSave({ progress: next });
      return next;
    });
  }, []);

  const recordTaskPass = useCallback((taskId: string, scorePct: number) => {
    setProgress((prev) => {
      const best = Math.max(prev.passedTasks[taskId] ?? 0, scorePct);
      if (prev.passedTasks[taskId] === best) return prev;
      const next: ProgressState = {
        ...prev,
        passedTasks: { ...prev.passedTasks, [taskId]: best },
      };
      queueRemoteSave({ progress: next });
      return next;
    });
  }, []);

  const recordConceptCheckPass = useCallback((checkId: string) => {
    setProgress((prev) => {
      const current = prev.solvedConceptChecks ?? [];
      if (current.includes(checkId)) return prev;
      const next: ProgressState = {
        ...prev,
        solvedConceptChecks: [...current, checkId],
      };
      queueRemoteSave({ progress: next });
      return next;
    });
  }, []);

  const recordTrapSolved = useCallback((trapId: string) => {
    setProgress((prev) => {
      if (prev.solvedTraps.includes(trapId)) return prev;
      const next: ProgressState = {
        ...prev,
        solvedTraps: [...prev.solvedTraps, trapId],
      };
      queueRemoteSave({ progress: next });
      return next;
    });
  }, []);

  const recordMockScore = useCallback((examId: string, scorePct: number) => {
    setProgress((prev) => {
      const best = Math.max(prev.passedMocks[examId] ?? 0, scorePct);
      if (prev.passedMocks[examId] === best) return prev;
      const next: ProgressState = {
        ...prev,
        passedMocks: { ...prev.passedMocks, [examId]: best },
      };
      queueRemoteSave({ progress: next });
      return next;
    });
  }, []);

  const recordQuizCorrect = useCallback((questionIds: string[]) => {
    setProgress((prev) => {
      const merged = Array.from(new Set([...prev.quizCorrectIds, ...questionIds]));
      if (merged.length === prev.quizCorrectIds.length) return prev;
      const next: ProgressState = {
        ...prev,
        quizCorrectIds: merged,
      };
      queueRemoteSave({ progress: next });
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    didResetRef.current = true;
    setProgress(DEFAULT_STATE);
    void clearRemoteUserData();
  }, []);

  const readinessPercent = useMemo(() => {
    const lessonRatio =
      progress.completedLessons.filter((id) => VALID_LESSON_IDS.has(id)).length /
      TOTAL_LESSON_MODULES;
    const taskCount = Object.values(progress.passedTasks).filter((s) => s >= 100).length;
    const taskRatio = Math.min(1, taskCount / TOTAL_PRACTICE_TASKS);
    const conceptCheckCount = (progress.solvedConceptChecks ?? []).length;
    const conceptRatio = Math.min(1, conceptCheckCount / TOTAL_CONCEPT_CHECKS);
    const trapRatio = Math.min(1, progress.solvedTraps.length / TOTAL_TRAPS);
    const mockCount = Object.values(progress.passedMocks).filter((s) => s >= 60).length;
    const mockRatio = Math.min(1, mockCount / TOTAL_MOCK_EXAMS);
    const quizRatio = Math.min(1, progress.quizCorrectIds.length / TOTAL_QUIZ_QUESTIONS);

    const score =
      lessonRatio * 0.2 +
      conceptRatio * 0.2 +
      taskRatio * 0.2 +
      trapRatio * 0.15 +
      mockRatio * 0.15 +
      quizRatio * 0.1;

    return Math.round(score * 100);
  }, [progress]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        readinessPercent,
        syncStatus,
        toggleLessonComplete,
        recordTaskPass,
        recordConceptCheckPass,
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
