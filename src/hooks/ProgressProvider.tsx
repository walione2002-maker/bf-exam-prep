import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  TOTAL_CONCEPT_CHECKS,
  TOTAL_LESSON_MODULES,
  TOTAL_MOCK_EXAMS,
  TOTAL_PRACTICE_TASKS,
  TOTAL_QUIZ_QUESTIONS,
  TOTAL_TRAPS,
  VALID_CONCEPT_CHECK_IDS,
  VALID_LESSON_IDS,
  VALID_MOCK_IDS,
  VALID_QUIZ_IDS,
  VALID_TASK_IDS,
  VALID_TRAP_IDS,
} from '../data/syllabusManifest';
import type { ProgressState } from '../types';
import {
  clearRemoteUserData,
  fetchRemoteUserData,
  mergeProgressStates,
  queueRemoteSave,
} from '../utils/ipSync';
import { ProgressContext, type ProgressContextValue } from './useProgress';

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

function sameStringArray(a: string[] = [], b: string[] = []): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function sameScoreMap(
  a: Record<string, number> = {},
  b: Record<string, number> = {}
): boolean {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const k of keysA) {
    if (a[k] !== b[k]) return false;
  }
  return true;
}

function isProgressEqual(
  a: ProgressState,
  b: Partial<ProgressState>
): boolean {
  return (
    sameStringArray(a.completedLessons, b.completedLessons) &&
    sameStringArray(a.solvedConceptChecks, b.solvedConceptChecks) &&
    sameStringArray(a.solvedTraps, b.solvedTraps) &&
    sameStringArray(a.quizCorrectIds, b.quizCorrectIds) &&
    sameScoreMap(a.passedTasks, b.passedTasks) &&
    sameScoreMap(a.passedMocks, b.passedMocks)
  );
}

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
            solvedTraps: Array.isArray(parsed.solvedTraps)
              ? parsed.solvedTraps
              : [],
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

  const didResetRef = useRef(false);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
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
          if (!isProgressEqual(merged, remoteProg)) {
            queueRemoteSave({ progress: merged });
          }
          return isProgressEqual(merged, prev) ? prev : merged;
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

  const completedLessonSet = useMemo(
    () => new Set(progress.completedLessons),
    [progress.completedLessons]
  );

  const solvedConceptCheckSet = useMemo(
    () => new Set(progress.solvedConceptChecks ?? []),
    [progress.solvedConceptChecks]
  );

  const solvedTrapSet = useMemo(
    () => new Set(progress.solvedTraps),
    [progress.solvedTraps]
  );

  const readinessPercent = useMemo(() => {
    const lessonRatio =
      progress.completedLessons.filter((id) => VALID_LESSON_IDS.has(id)).length /
      TOTAL_LESSON_MODULES;
    const taskCount = Object.entries(progress.passedTasks).filter(
      ([id, s]) => VALID_TASK_IDS.has(id) && s >= 100
    ).length;
    const taskRatio = Math.min(1, taskCount / TOTAL_PRACTICE_TASKS);
    const conceptCheckCount = (progress.solvedConceptChecks ?? []).filter((id) =>
      VALID_CONCEPT_CHECK_IDS.has(id)
    ).length;
    const conceptRatio = Math.min(1, conceptCheckCount / TOTAL_CONCEPT_CHECKS);
    const trapCount = progress.solvedTraps.filter((id) =>
      VALID_TRAP_IDS.has(id)
    ).length;
    const trapRatio = Math.min(1, trapCount / TOTAL_TRAPS);
    const mockCount = Object.entries(progress.passedMocks).filter(
      ([id, s]) => VALID_MOCK_IDS.has(id) && s >= 60
    ).length;
    const mockRatio = Math.min(1, mockCount / TOTAL_MOCK_EXAMS);
    const quizCount = progress.quizCorrectIds.filter((id) =>
      VALID_QUIZ_IDS.has(id)
    ).length;
    const quizRatio = Math.min(1, quizCount / TOTAL_QUIZ_QUESTIONS);

    const score =
      lessonRatio * 0.2 +
      conceptRatio * 0.2 +
      taskRatio * 0.2 +
      trapRatio * 0.15 +
      mockRatio * 0.15 +
      quizRatio * 0.1;

    return Math.round(score * 100);
  }, [progress]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      completedLessonSet,
      solvedConceptCheckSet,
      solvedTrapSet,
      readinessPercent,
      toggleLessonComplete,
      recordTaskPass,
      recordConceptCheckPass,
      recordTrapSolved,
      recordMockScore,
      recordQuizCorrect,
      resetProgress,
    }),
    [
      progress,
      completedLessonSet,
      solvedConceptCheckSet,
      solvedTrapSet,
      readinessPercent,
      toggleLessonComplete,
      recordTaskPass,
      recordConceptCheckPass,
      recordTrapSolved,
      recordMockScore,
      recordQuizCorrect,
      resetProgress,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}
