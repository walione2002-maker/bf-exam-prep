import { createContext, useContext } from 'react';
import type { ProgressState } from '../types';

export interface ProgressContextValue {
  progress: ProgressState;
  completedLessonSet: Set<string>;
  solvedConceptCheckSet: Set<string>;
  solvedTrapSet: Set<string>;
  readinessPercent: number;
  toggleLessonComplete: (id: string) => void;
  recordTaskPass: (taskId: string, scorePct: number) => void;
  recordConceptCheckPass: (checkId: string) => void;
  recordTrapSolved: (trapId: string) => void;
  recordMockScore: (examId: string, scorePct: number) => void;
  recordQuizCorrect: (questionIds: string[]) => void;
  resetProgress: () => void;
}

export const ProgressContext = createContext<ProgressContextValue | null>(null);

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
