import { useMemo, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import { ExamTimer } from '../components/ExamTimer';
import { GlossaryText } from '../components/GlossaryText';
import { NumericalPracticeCard } from '../components/NumericalPracticeCard';
import { MOCK_EXAMS } from '../data/modules/mockExamsData';
import { useProgress } from '../hooks/useProgress';

interface MockFinalsViewProps {
  onOpenFormulaLab: () => void;
}

export function MockFinalsView({ onOpenFormulaLab }: MockFinalsViewProps) {
  const { progress, recordMockScore } = useProgress();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [questionScores, setQuestionScores] = useState<Record<string, number>>({});
  const [showPacing, setShowPacing] = useState(true);
  const [showRubric, setShowRubric] = useState(false);

  const exam = MOCK_EXAMS[selectedIdx];
  const bestScore = progress.passedMocks[exam.id];

  const liveAggregatePct = useMemo(() => {
    const earned = exam.questions.reduce((acc, q) => {
      const pct = questionScores[q.id] ?? 0;
      return acc + (pct / 100) * q.marks;
    }, 0);
    return Math.round((earned / exam.totalMarks) * 100);
  }, [exam, questionScores]);

  const handleQuestionVerify = (qId: string, pct: number) => {
    const nextScores = { ...questionScores, [qId]: pct };
    setQuestionScores(nextScores);
    const earned = exam.questions.reduce((acc, q) => {
      const qPct = nextScores[q.id] ?? 0;
      return acc + (qPct / 100) * q.marks;
    }, 0);
    const totalPct = Math.round((earned / exam.totalMarks) * 100);
    if (totalPct > 0) {
      recordMockScore(exam.id, totalPct);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      {/* Top Bar: Mock Exam Selector + 3-Hour (180m) Countdown Timer */}
      <div className="rounded-2xl border border-[#E6E1D6] dark:border-[#282E3D] bg-white dark:bg-[#181C25] p-4 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 w-full lg:w-auto">
          {MOCK_EXAMS.map((m, idx) => {
            const score = progress.passedMocks[m.id];
            const active = idx === selectedIdx;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`w-full sm:w-auto min-h-[44px] px-3.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-indigo-50 dark:bg-indigo-500/15 border-indigo-400 dark:border-indigo-500/50 text-[#1C1917] dark:text-white'
                    : 'bg-[#FBF9F5] dark:bg-[#13161E] border-[#E6E1D6] dark:border-[#282E3D] text-[#57534E] dark:text-[#A1A7B5] hover:text-[#1C1917] dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span>Paper {m.number}</span>
                  {m.id === 'mock-1-standard' && (
                    <span className="px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 font-mono text-[10px]">
                      CORE
                    </span>
                  )}
                  {m.id === 'mock-5-expected-core' && (
                    <span className="px-1.5 py-0.2 rounded bg-indigo-100 dark:bg-indigo-500/20 text-indigo-800 dark:text-indigo-300 font-mono text-[10px]">
                      EXPECTED A
                    </span>
                  )}
                  {m.id === 'mock-6-expected-hard' && (
                    <span className="px-1.5 py-0.2 rounded bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300 font-mono text-[10px]">
                      EXPECTED B
                    </span>
                  )}
                  {score !== undefined && (
                    <span className="px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-mono text-[10px]">
                      {score}%
                    </span>
                  )}
                </div>
                <div className="text-[11px] opacity-80 truncate sm:max-w-[200px]">
                  {m.title.replace(/^Mock Final \d:\s*/, '')}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-end">
          <button
            type="button"
            onClick={onOpenFormulaLab}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#13161E] border border-[#E6E1D6] dark:border-[#282E3D] text-xs font-semibold text-[#1C1917] dark:text-[#EAEDF3] cursor-pointer"
          >
            <BookOpenCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Formula Lab</span>
          </button>
          <ExamTimer key={exam.id} initialSeconds={exam.durationMinutes * 60} />
        </div>
      </div>

      {/* Desktop Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Independently Scrollable Sticky Blueprint, Pacing & Rubric */}
        <div className="lg:col-span-5 lg:sticky lg:top-16 lg:max-h-[calc(100dvh-5rem)] lg:overflow-y-auto lg:pr-1 space-y-4">
          <div className="rounded-xl border border-amber-200/80 dark:border-amber-500/25 border-t-4 border-t-amber-500 bg-white dark:bg-[#111520] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300">
                {exam.totalMarks} Marks · {exam.durationMinutes} Mins (3 Hours)
              </span>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-slate-500 dark:text-zinc-400">
                  Session: <strong className="text-cyan-700 dark:text-cyan-300">{liveAggregatePct}%</strong>
                </span>
                {bestScore !== undefined && (
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Best: {bestScore}%
                  </span>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-[#F4F4F5]">
                {exam.title}
              </h2>
              <p className="text-xs font-mono text-cyan-700 dark:text-cyan-300 mt-1">
                {exam.domain}
              </p>
            </div>

            <p className="text-[14.5px] text-slate-600 dark:text-zinc-300 leading-[1.7]">
              <GlossaryText text={exam.scenario} />
            </p>

            <div className="flex flex-wrap gap-1.5">
              {exam.topicsTested.map((t, i) => (
                <span
                  key={i}
                  className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Quick Question Jump Pills */}
            <div className="pt-2 border-t border-slate-100 dark:border-zinc-800/80 space-y-1.5">
              <div className="text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                Quick Jump to Question:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {exam.questions.map((q) => {
                  const qScore = questionScores[q.id];
                  const done = qScore !== undefined && qScore >= 100;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(`mockq_${q.id}`);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-mono font-semibold cursor-pointer transition-colors ${
                        done
                          ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-50 dark:bg-[#0B0E17] border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:border-amber-400'
                      }`}
                    >
                      <span>Q{q.number}</span>
                      <span className="text-[10px] opacity-75">({q.marks}m)</span>
                      {done && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Collapsible 3-Hour Pacing Guide */}
          <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowPacing((v) => !v)}
              aria-expanded={showPacing}
              className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-zinc-900/40"
            >
              <span className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-[#F4F4F5]">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span>3-Hour Time Pacing Guide</span>
              </span>
              {showPacing ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </button>
            {showPacing && (
              <div className="px-5 pb-4 pt-1 space-y-2 border-t border-slate-100 dark:border-zinc-800/80">
                {exam.pacingGuide.map((p, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between gap-2 text-xs p-2.5 rounded-lg bg-slate-50 dark:bg-[#0B0B0E] border border-slate-200 dark:border-zinc-800"
                  >
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                      {p.window}
                    </span>
                    <span className="text-slate-600 dark:text-zinc-300 text-right">
                      {p.target}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Collapsible Official Marking Rubric */}
          <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#111114] overflow-hidden">
            <button
              type="button"
              onClick={() => setShowRubric((v) => !v)}
              aria-expanded={showRubric}
              className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-zinc-900/40"
            >
              <span className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-[#F4F4F5]">
                <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Marking Rubric ({exam.totalMarks} Marks)</span>
              </span>
              {showRubric ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {showRubric && (
              <div className="px-5 pb-5 pt-2 space-y-3 border-t border-slate-100 dark:border-zinc-800/80">
                <div className="space-y-2.5">
                  {exam.questions.map((q) => (
                    <div
                      key={q.id}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0B0E] border border-slate-200 dark:border-zinc-800 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-zinc-100">
                        <span>
                          Q{q.number}: {q.topicTag}
                        </span>
                        <span className="font-mono text-emerald-700 dark:text-emerald-400">
                          {q.marks} pts
                        </span>
                      </div>
                      <ul className="space-y-0.5">
                        {q.rubricCriteria.map((c, ci) => (
                          <li
                            key={ci}
                            className="text-[11px] text-slate-600 dark:text-zinc-400 flex items-start gap-1.5"
                          >
                            <ShieldCheck className="w-3 h-3 text-cyan-600 dark:text-cyan-500 shrink-0 mt-0.5" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-500/30 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
                  <Award className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    Verify each question as you finish it. Passing ≥60% counts toward Exam Readiness!
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Full 5-Question Interactive Workspace */}
        <div className="lg:col-span-7 space-y-6">
          {exam.questions.map((q) => (
            <div key={q.id} id={`mockq_${q.id}`} className="scroll-mt-20">
              <NumericalPracticeCard
                id={q.id}
                title={q.title}
                sourceRef={q.topicTag}
                difficulty={`Q${q.number}`}
                marks={q.marks}
                prompt={q.prompt}
                givenTable={q.givenTable}
                parts={q.parts}
                hints={q.hints}
                manualFormula={q.manualFormula}
                solutionSteps={q.solutionSteps}
                bestScore={questionScores[q.id]}
                onPassScore={handleQuestionVerify}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
